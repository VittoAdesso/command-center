export class WebCADApp {
  constructor(root = document) {
    this.root = root || document;
    this._cleanups = [];
    this.canvas = this.el('cad-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.container = this.el('viewport-container');

    // Estado de la cámara (Sistema cartesiano: X derecha, Y arriba)
    this.panX = 0;
    this.panY = 0;
    this.zoom = 1.2;

    // Ayudas de precisión
    this.settings = {
      showGrid: true,
      gridSnap: false,
      gridSpacing: 10,
      ortho: false,
      osnap: true,
      dynamicInput: true
    };

    // Capas (Layers)
    this.layers = [
      { id: '0', name: '0 (General)', color: '#f8fafc', lineType: 'solid', visible: true, locked: false },
      { id: 'walls', name: 'Muros', color: '#38bdf8', lineType: 'solid', visible: true, locked: false },
      { id: 'doors', name: 'Carpintería', color: '#34d399', lineType: 'solid', visible: true, locked: false },
      { id: 'axes', name: 'Ejes', color: '#fb7185', lineType: 'center', visible: true, locked: false },
      { id: 'dims', name: 'Cotas', color: '#fbbf24', lineType: 'solid', visible: true, locked: false },
      { id: 'furniture', name: 'Mobiliario', color: '#c084fc', lineType: 'dashed', visible: true, locked: false }
    ];
    this.activeLayerId = 'walls';

    // Entidades del dibujo e historial Undo/Redo
    this.entities = [];
    this.selectedIds = new Set();
    this.undoStack = [];
    this.redoStack = [];

    // Estado de herramientas e interacción
    this.activeTool = 'select';
    this.tempPoints = [];
    this.mouseScreen = { x: 0, y: 0 };
    this.mouseWorld = { x: 0, y: 0 };
    this.snappedPoint = null; // { x, y, type, label }
    this.isPanning = false;
    this.panStart = { x: 0, y: 0 };
    this.selectionBox = null; // { startScreen, endScreen }
    this.activeGrip = null; // { entityId, gripKey, origEntity }
    this.pendingTextPos = null;

    // Soporte táctil (pinch-to-zoom / pan con 2 dedos)
    this.lastTouchDist = null;
    this.lastTouchCenter = null;

    this.init();
  }

  el(id) {
    return this.root.querySelector('#' + id);
  }

  onWin(evt, fn, opts) {
    window.addEventListener(evt, fn, opts);
    this._cleanups.push(() => window.removeEventListener(evt, fn, opts));
  }

  destroy() {
    clearTimeout(this.toastTimer);
    this._cleanups.forEach(fn => fn());
    this._cleanups = [];
  }

  init() {
    this.bindEvents();
    this.resizeCanvas();
    this.loadSamplePlan(false);
    this.renderLayersUI();
    this.renderPropertiesUI();
    this.updateStatusButtons();
    this.requestRender();
  }

  // ==========================================
  // CONVERSIÓN DE COORDENADAS (MUNDO <-> PANTALLA)
  // ==========================================
  worldToScreen(wx, wy) {
    return {
      x: this.panX + wx * this.zoom,
      y: this.panY - wy * this.zoom
    };
  }

  screenToWorld(sx, sy) {
    return {
      x: (sx - this.panX) / this.zoom,
      y: (this.panY - sy) / this.zoom
    };
  }

  resizeCanvas() {
    const rect = this.container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = rect.width * dpr;
    this.canvas.height = rect.height * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (this.panX === 0 && this.panY === 0) {
      this.panX = rect.width * 0.25;
      this.panY = rect.height * 0.75;
    }
    this.requestRender();
  }

  // ==========================================
  // HISTORIAL UNDO / REDO
  // ==========================================
  saveState() {
    this.undoStack.push(JSON.stringify(this.entities));
    if (this.undoStack.length > 50) this.undoStack.shift();
    this.redoStack = [];
    this.updateHistoryButtons();
  }

  undo() {
    if (this.undoStack.length === 0) return;
    this.redoStack.push(JSON.stringify(this.entities));
    this.entities = JSON.parse(this.undoStack.pop());
    this.selectedIds.clear();
    this.cancelCurrentAction();
    this.updateHistoryButtons();
    this.renderPropertiesUI();
    this.logCommand('Deshacer realizado.');
    this.requestRender();
  }

  redo() {
    if (this.redoStack.length === 0) return;
    this.undoStack.push(JSON.stringify(this.entities));
    this.entities = JSON.parse(this.redoStack.pop());
    this.selectedIds.clear();
    this.cancelCurrentAction();
    this.updateHistoryButtons();
    this.renderPropertiesUI();
    this.logCommand('Rehacer realizado.');
    this.requestRender();
  }

  updateHistoryButtons() {
    this.el('btn-undo').disabled = this.undoStack.length === 0;
    this.el('btn-redo').disabled = this.redoStack.length === 0;
  }

  // ==========================================
  // GESTIÓN DE HERRAMIENTAS Y COMANDOS
  // ==========================================
  setTool(toolName) {
    this.activeTool = toolName;
    this.tempPoints = [];
    this.activeGrip = null;
    this.selectionBox = null;

    // Actualizar botones de barra izquierda
    this.root.querySelectorAll('.tool-btn').forEach(btn => {
      const isMatch = btn.dataset.tool === toolName;
      btn.className = isMatch
        ? 'tool-btn tw:w-14 sm:tw:w-16 tw:py-2 tw:rounded-xl tw:flex tw:flex-col tw:items-center tw:justify-center tw:gap-1 tw:text-[10px] tw:font-medium tw:transition tw:bg-cyan-500/20 tw:text-cyan-300 tw:border tw:border-cyan-500/40 tw:cursor-pointer'
        : 'tool-btn tw:w-14 sm:tw:w-16 tw:py-2 tw:rounded-xl tw:flex tw:flex-col tw:items-center tw:justify-center tw:gap-1 tw:text-[10px] tw:font-medium tw:text-slate-300 hover:tw:bg-[#262932] tw:border tw:border-transparent tw:transition tw:cursor-pointer';
    });

    const toolInfo = {
      select: ['SELECCIONAR', 'Clic en objeto o arrastra ventana (Azul: contenido, Verde: captura)'],
      line: ['LÍNEA (LINE)', 'Especifica primer punto o escribe X,Y'],
      polyline: ['POLILÍNEA (PLINE)', 'Especifica punto inicial (Enter o Esc para terminar)'],
      rect: ['RECTÁNGULO (RECT)', 'Especifica primera esquina'],
      circle: ['CÍRCULO (CIRCLE)', 'Especifica centro del círculo'],
      arc: ['ARCO 3 PUNTOS (ARC)', 'Especifica punto inicial del arco'],
      dim: ['COTA LINEAL (DIM)', 'Especifica primer punto de origen de extensión'],
      text: ['TEXTO (TEXT)', 'Haz clic en el punto de inserción del texto'],
      move: ['DESPLAZAR (MOVE)', this.selectedIds.size ? 'Especifica punto base de desplazamiento' : 'Selecciona objetos primero o haz clic en uno'],
      copy: ['COPIAR (COPY)', this.selectedIds.size ? 'Especifica punto base para copiar' : 'Selecciona objetos primero'],
      mirror: ['SIMETRÍA (MIRROR)', this.selectedIds.size ? 'Especifica primer punto de línea de simetría' : 'Selecciona objetos primero'],
      pan: ['ENCUADRE (PAN)', 'Arrastra para desplazar la vista']
    };

    const [title, hint] = toolInfo[toolName] || [toolName.toUpperCase(), ''];
    this.el('hud-tool-name').textContent = title;
    this.el('hud-tool-hint').textContent = hint;
    this.el('cmd-prompt-label').textContent = `${title}:`;
    this.requestRender();
  }

  cancelCurrentAction() {
    if (this.tempPoints.length > 0 || this.activeGrip) {
      this.tempPoints = [];
      this.activeGrip = null;
      this.logCommand('*Cancelado*');
      this.setTool(this.activeTool);
    } else if (this.activeTool !== 'select') {
      this.setTool('select');
    } else {
      this.selectedIds.clear();
      this.renderPropertiesUI();
    }
    this.requestRender();
  }

  logCommand(msg) {
    this.el('cmd-history').textContent = msg;
  }

  showToast(msg) {
    const el = this.el('toast-banner');
    el.textContent = msg;
    el.classList.remove('tw:hidden');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => el.classList.add('tw:hidden'), 2600);
  }

  // ==========================================
  // PROCESADOR DE LÍNEA DE COMANDOS (CLI)
  // ==========================================
  handleCommandInput(raw) {
    const input = raw.trim();
    if (!input) {
      // Enter vacío finaliza polilínea o línea en curso
      if (this.activeTool === 'polyline' && this.tempPoints.length >= 2) {
        this.finishPolyline();
      } else if (this.activeTool === 'line' && this.tempPoints.length > 0) {
        this.tempPoints = [];
        this.setTool('line');
      }
      return;
    }

    const upper = input.toUpperCase();

    // 1. Verificar si es coordenada absoluta (ej. 100,50) o relativa (ej. @50,0)
    const coordMatch = input.match(/^(@)?(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
    if (coordMatch) {
      const isRel = Boolean(coordMatch[1]);
      const valX = parseFloat(coordMatch[2]);
      const valY = parseFloat(coordMatch[3]);
      let targetPt = { x: valX, y: valY };
      if (isRel && this.tempPoints.length > 0) {
        const last = this.tempPoints[this.tempPoints.length - 1];
        targetPt = { x: last.x + valX, y: last.y + valY };
      }
      this.logCommand(`Punto ingresado: (${targetPt.x.toFixed(2)}, ${targetPt.y.toFixed(2)})`);
      this.handleCanvasClickPoint(targetPt);
      return;
    }

    // 2. Entrada directa de distancia (ej. mover ratón en una dirección, escribir "120" y Enter)
    if (/^\d+(?:\.\d+)?$/.test(input) && this.tempPoints.length > 0) {
      const dist = parseFloat(input);
      const base = this.tempPoints[this.tempPoints.length - 1];
      if (this.activeTool === 'circle') {
        this.saveState();
        this.entities.push({
          id: this.uid(),
          type: 'circle',
          layerId: this.activeLayerId,
          color: 'BYLAYER',
          lineType: 'BYLAYER',
          cx: base.x,
          cy: base.y,
          r: dist
        });
        this.tempPoints = [];
        this.logCommand(`Círculo creado con radio ${dist}`);
        this.setTool('circle');
        this.requestRender();
        return;
      } else {
        const dx = this.mouseWorld.x - base.x;
        const dy = this.mouseWorld.y - base.y;
        const len = Math.hypot(dx, dy);
        const dirX = len > 0.0001 ? dx / len : 1;
        const dirY = len > 0.0001 ? dy / len : 0;
        const targetPt = { x: base.x + dirX * dist, y: base.y + dirY * dist };
        this.logCommand(`Distancia directa: ${dist}`);
        this.handleCanvasClickPoint(targetPt);
        return;
      }
    }

    // 3. Alias de comandos (Español e Inglés)
    const aliases = {
      L: 'line', LINE: 'line', LINEA: 'line',
      PL: 'polyline', PLINE: 'polyline', POLILINEA: 'polyline',
      REC: 'rect', RECT: 'rect', RECTANGULO: 'rect',
      C: 'circle', CIRCLE: 'circle', CIRCULO: 'circle',
      A: 'arc', ARC: 'arc', ARCO: 'arc',
      DIM: 'dim', D: 'dim', COTA: 'dim', ACOTAR: 'dim',
      T: 'text', TEXT: 'text', TEXTO: 'text',
      M: 'move', MOVE: 'move', DESPLAZA: 'move', MOVER: 'move',
      CO: 'copy', CP: 'copy', COPY: 'copy', COPIA: 'copy', COPIAR: 'copy',
      MI: 'mirror', MIRROR: 'mirror', SIMETRIA: 'mirror',
      E: 'erase', ERASE: 'erase', DEL: 'erase', BORRA: 'erase', BORRAR: 'erase',
      ZE: 'zoom_extents', Z: 'zoom_extents', ZOOM: 'zoom_extents',
      U: 'undo', UNDO: 'undo', DESHACER: 'undo',
      ESC: 'select', SELECT: 'select'
    };

    const cmd = aliases[upper];
    if (cmd === 'erase') {
      this.deleteSelected();
    } else if (cmd === 'zoom_extents') {
      this.zoomExtents();
    } else if (cmd === 'undo') {
      this.undo();
    } else if (cmd) {
      this.setTool(cmd);
      this.logCommand(`Comando activo: ${upper}`);
    } else {
      this.logCommand(`Comando desconocido: "${input}". Prueba: L, PL, REC, C, A, DIM, M, CO, MI, E, ZE.`);
    }
  }

  // ==========================================
  // CÁLCULO DE PRECISIÓN: OSNAP, ORTO Y REJILLA
  // ==========================================
  computeEffectivePoint(rawWorld) {
    let pt = { x: rawWorld.x, y: rawWorld.y };
    this.snappedPoint = null;

    // 1. OSNAP (Referencia a objetos)
    if (this.settings.osnap) {
      const snap = this.findNearestOsnap(this.mouseScreen.x, this.mouseScreen.y);
      if (snap) {
        this.snappedPoint = snap;
        return { x: snap.x, y: snap.y };
      }
    }

    // 2. Modo ORTO (F8) cuando hay un punto base activo
    if (this.settings.ortho && (this.tempPoints.length > 0 || this.activeGrip)) {
      const base = this.activeGrip
        ? this.activeGrip.basePoint
        : this.tempPoints[this.tempPoints.length - 1];
      const dx = Math.abs(pt.x - base.x);
      const dy = Math.abs(pt.y - base.y);
      if (dx >= dy) {
        pt.y = base.y;
      } else {
        pt.x = base.x;
      }
    }

    // 3. Forzar a rejilla (Grid Snap F9)
    if (this.settings.gridSnap) {
      const step = this.getAdaptiveGridStep();
      pt.x = Math.round(pt.x / step) * step;
      pt.y = Math.round(pt.y / step) * step;
    }

    return pt;
  }

  findNearestOsnap(screenX, screenY) {
    const thresholdPx = 14;
    let best = null;
    let bestDist = thresholdPx;

    const candidates = [];
    for (const ent of this.entities) {
      const layer = this.getLayer(ent.layerId);
      if (!layer || !layer.visible) continue;

      if (ent.type === 'line' || ent.type === 'dim') {
        candidates.push({ x: ent.x1, y: ent.y1, type: 'endpoint', label: 'Punto final' });
        candidates.push({ x: ent.x2, y: ent.y2, type: 'endpoint', label: 'Punto final' });
        candidates.push({ x: (ent.x1 + ent.x2) / 2, y: (ent.y1 + ent.y2) / 2, type: 'midpoint', label: 'Punto medio' });
      } else if (ent.type === 'rect') {
        const pts = [
          { x: ent.x1, y: ent.y1 },
          { x: ent.x2, y: ent.y1 },
          { x: ent.x2, y: ent.y2 },
          { x: ent.x1, y: ent.y2 }
        ];
        pts.forEach((p, idx) => {
          candidates.push({ x: p.x, y: p.y, type: 'endpoint', label: 'Esquina' });
          const next = pts[(idx + 1) % 4];
          candidates.push({ x: (p.x + next.x) / 2, y: (p.y + next.y) / 2, type: 'midpoint', label: 'Punto medio' });
        });
        candidates.push({ x: (ent.x1 + ent.x2) / 2, y: (ent.y1 + ent.y2) / 2, type: 'center', label: 'Centro' });
      } else if (ent.type === 'circle') {
        candidates.push({ x: ent.cx, y: ent.cy, type: 'center', label: 'Centro' });
        candidates.push({ x: ent.cx + ent.r, y: ent.cy, type: 'quadrant', label: 'Cuadrante' });
        candidates.push({ x: ent.cx - ent.r, y: ent.cy, type: 'quadrant', label: 'Cuadrante' });
        candidates.push({ x: ent.cx, y: ent.cy + ent.r, type: 'quadrant', label: 'Cuadrante' });
        candidates.push({ x: ent.cx, y: ent.cy - ent.r, type: 'quadrant', label: 'Cuadrante' });
      } else if (ent.type === 'arc') {
        const arc = this.computeArcFrom3Points(ent.p1, ent.p2, ent.p3);
        candidates.push({ x: ent.p1.x, y: ent.p1.y, type: 'endpoint', label: 'Punto final' });
        candidates.push({ x: ent.p3.x, y: ent.p3.y, type: 'endpoint', label: 'Punto final' });
        candidates.push({ x: ent.p2.x, y: ent.p2.y, type: 'midpoint', label: 'Punto medio' });
        if (arc) candidates.push({ x: arc.cx, y: arc.cy, type: 'center', label: 'Centro' });
      } else if (ent.type === 'polyline') {
        for (let i = 0; i < ent.points.length; i++) {
          const p = ent.points[i];
          candidates.push({ x: p.x, y: p.y, type: 'endpoint', label: 'Vértice' });
          if (i < ent.points.length - 1) {
            const n = ent.points[i + 1];
            candidates.push({ x: (p.x + n.x) / 2, y: (p.y + n.y) / 2, type: 'midpoint', label: 'Punto medio' });
          }
        }
      } else if (ent.type === 'text') {
        candidates.push({ x: ent.x, y: ent.y, type: 'endpoint', label: 'Inserción' });
      }
    }

    for (const c of candidates) {
      const s = this.worldToScreen(c.x, c.y);
      const d = Math.hypot(s.x - screenX, s.y - screenY);
      if (d < bestDist) {
        bestDist = d;
        best = c;
      }
    }
    return best;
  }

  // ==========================================
  // INTERACCIÓN CON LIENZO (RATÓN Y TÁCTIL)
  // ==========================================
  bindEvents() {
    this.onWin('resize', () => this.resizeCanvas());

    // Botones de herramientas
    this.root.querySelectorAll('.tool-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.setTool(btn.dataset.tool);
        this.el('left-toolbar').classList.add('tw:-translate-x-full');
      });
    });

    // Toggles paneles móviles
    this.el('btn-toggle-tools').addEventListener('click', () => {
      this.el('left-toolbar').classList.toggle('tw:-translate-x-full');
    });
    this.el('btn-toggle-props').addEventListener('click', () => {
      this.el('right-panel').classList.toggle('tw:translate-x-full');
    });

    // Línea de comandos
    const cmdInput = this.el('cmd-input');
    cmdInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.handleCommandInput(cmdInput.value);
        cmdInput.value = '';
      } else if (e.key === 'Escape') {
        cmdInput.value = '';
        this.cancelCurrentAction();
      }
    });

    // Importar archivo JSON
    this.el('file-import').addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const data = JSON.parse(ev.target.result);
          if (Array.isArray(data.entities)) {
            this.saveState();
            this.entities = data.entities;
            if (Array.isArray(data.layers)) this.layers = data.layers;
            this.selectedIds.clear();
            this.renderLayersUI();
            this.renderPropertiesUI();
            this.zoomExtents();
            this.showToast('Plano cargado correctamente');
          }
        } catch (err) {
          this.showToast('Error: archivo JSON no válido');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    // Atajos de teclado globales
    this.onWin('keydown', e => {
      const tag = document.activeElement.tagName;
      const isTyping = tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA';

      if (e.key === 'Escape') {
        this.closeTextModal();
        this.cancelCurrentAction();
        return;
      }
      if (e.key === 'F3') { e.preventDefault(); this.toggleSetting('osnap'); return; }
      if (e.key === 'F7') { e.preventDefault(); this.toggleSetting('showGrid'); return; }
      if (e.key === 'F8') { e.preventDefault(); this.toggleSetting('ortho'); return; }
      if (e.key === 'F9') { e.preventDefault(); this.toggleSetting('gridSnap'); return; }
      if (e.key === 'F12') { e.preventDefault(); this.toggleSetting('dynamicInput'); return; }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        this.undo();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        this.redo();
        return;
      }

      if (!isTyping) {
        if (e.key === 'Delete' || e.key === 'Backspace') {
          e.preventDefault();
          this.deleteSelected();
        } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          cmdInput.focus();
        }
      }
    });

    // Eventos de ratón en el canvas
    this.canvas.addEventListener('mousedown', e => this.onMouseDown(e));
    this.onWin('mousemove', e => this.onMouseMove(e));
    this.onWin('mouseup', e => this.onMouseUp(e));
    this.canvas.addEventListener('wheel', e => this.onWheel(e), { passive: false });
    this.canvas.addEventListener('contextmenu', e => {
      e.preventDefault();
      if (this.activeTool === 'polyline' && this.tempPoints.length >= 2) {
        this.finishPolyline();
      } else {
        this.cancelCurrentAction();
      }
    });

    // Eventos táctiles
    this.canvas.addEventListener('touchstart', e => this.onTouchStart(e), { passive: false });
    this.canvas.addEventListener('touchmove', e => this.onTouchMove(e), { passive: false });
    this.canvas.addEventListener('touchend', e => this.onTouchEnd(e));

    // Delegación en panel de capas
    const layersList = this.el('layers-list');
    layersList?.addEventListener('click', e => {
      const btn = e.target.closest('[data-layer-action]');
      if (!btn) return;
      const action = btn.dataset.layerAction;
      const id = btn.dataset.layerId;
      if (action === 'activate') this.setActiveLayer(id);
      else if (action === 'visible' || action === 'locked') this.toggleLayerProp(id, action);
    });

    // Delegación en inspector de propiedades
    const propsEl = this.el('properties-content');
    propsEl?.addEventListener('click', e => {
      const btn = e.target.closest('[data-prop-action="delete-selected"]');
      if (btn) this.deleteSelected();
    });
    propsEl?.addEventListener('change', e => {
      const target = e.target;
      const action = target.dataset.propAction;
      if (action === 'bulk-layer') this.bulkChangeLayer(target.value);
      else if (action === 'entity-layer') this.updateEntityLayer(target.dataset.entId, target.value);
      else if (action === 'entity-field') this.updateEntityField(target.dataset.entId, target.dataset.field, target.value);
      else if (action === 'entity-text') this.updateEntityText(target.dataset.entId, target.value);
    });
  }

  getCanvasCoords(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  onMouseDown(e) {
    const pos = this.getCanvasCoords(e.clientX, e.clientY);
    this.mouseScreen = pos;

    // Botón central o herramienta Pan -> Encuadre
    if (e.button === 1 || (e.button === 0 && this.activeTool === 'pan')) {
      this.isPanning = true;
      this.panStart = { x: e.clientX - this.panX, y: e.clientY - this.panY };
      return;
    }

    if (e.button !== 0) return;

    const rawWorld = this.screenToWorld(pos.x, pos.y);
    const effWorld = this.computeEffectivePoint(rawWorld);
    this.mouseWorld = effWorld;

    // Si estamos editando un pinzamiento (Grip)
    if (this.activeGrip) {
      this.commitGripEdit(effWorld);
      return;
    }

    // Herramienta Seleccionar
    if (this.activeTool === 'select') {
      // 1. Verificar si hizo clic en un pinzamiento (Grip) azul de un objeto seleccionado
      const hitGrip = this.findGripAt(pos.x, pos.y);
      if (hitGrip) {
        const orig = JSON.parse(JSON.stringify(this.entities.find(en => en.id === hitGrip.entityId)));
        this.activeGrip = { ...hitGrip, origEntity: orig };
        this.el('hud-tool-hint').textContent = 'Estirando pinzamiento... Haz clic para fijar';
        this.requestRender();
        return;
      }

      // 2. Verificar si hizo clic sobre una entidad
      const hitEnt = this.findEntityAt(pos.x, pos.y);
      if (hitEnt) {
        if (e.shiftKey) {
          if (this.selectedIds.has(hitEnt.id)) this.selectedIds.delete(hitEnt.id);
          else this.selectedIds.add(hitEnt.id);
        } else if (!this.selectedIds.has(hitEnt.id)) {
          this.selectedIds.clear();
          this.selectedIds.add(hitEnt.id);
        }
        this.renderPropertiesUI();
        this.requestRender();
        return;
      }

      // 3. Iniciar caja de selección (Ventana Azul vs Captura Verde)
      if (!e.shiftKey) {
        this.selectedIds.clear();
        this.renderPropertiesUI();
      }
      this.selectionBox = {
        startScreen: { x: pos.x, y: pos.y },
        endScreen: { x: pos.x, y: pos.y }
      };
      this.requestRender();
      return;
    }

    // Resto de herramientas de dibujo y modificación
    this.handleCanvasClickPoint(effWorld);
  }

  onMouseMove(e) {
    const pos = this.getCanvasCoords(e.clientX, e.clientY);
    this.mouseScreen = pos;

    if (this.isPanning) {
      this.panX = e.clientX - this.panStart.x;
      this.panY = e.clientY - this.panStart.y;
      this.requestRender();
      return;
    }

    const rawWorld = this.screenToWorld(pos.x, pos.y);
    const effWorld = this.computeEffectivePoint(rawWorld);
    this.mouseWorld = effWorld;

    // Actualizar coordenadas en la barra de estado
    this.el('coord-x').textContent = effWorld.x.toFixed(2);
    this.el('coord-y').textContent = effWorld.y.toFixed(2);

    if (this.selectionBox) {
      this.selectionBox.endScreen = { x: pos.x, y: pos.y };
    }

    this.requestRender();
  }

  onMouseUp(e) {
    if (this.isPanning) {
      this.isPanning = false;
      return;
    }

    if (this.selectionBox) {
      this.applySelectionBox(this.selectionBox);
      this.selectionBox = null;
      this.renderPropertiesUI();
      this.requestRender();
    }
  }

  onWheel(e) {
    e.preventDefault();
    const pos = this.getCanvasCoords(e.clientX, e.clientY);
    const worldBefore = this.screenToWorld(pos.x, pos.y);
    const factor = e.deltaY < 0 ? 1.15 : 0.87;
    this.zoom = Math.min(Math.max(this.zoom * factor, 0.02), 200);
    this.panX = pos.x - worldBefore.x * this.zoom;
    this.panY = pos.y + worldBefore.y * this.zoom;
    this.el('zoom-level-label').textContent = `Zoom: ${Math.round(this.zoom * 100)}%`;
    this.requestRender();
  }

  // Eventos táctiles móviles
  onTouchStart(e) {
    if (e.touches.length === 1) {
      const t = e.touches[0];
      const pos = this.getCanvasCoords(t.clientX, t.clientY);
      this.mouseScreen = pos;
      const eff = this.computeEffectivePoint(this.screenToWorld(pos.x, pos.y));
      this.mouseWorld = eff;
      if (this.activeTool === 'pan') {
        this.isPanning = true;
        this.panStart = { x: t.clientX - this.panX, y: t.clientY - this.panY };
      } else {
        this.onMouseDown({ button: 0, clientX: t.clientX, clientY: t.clientY, shiftKey: false });
      }
    } else if (e.touches.length === 2) {
      e.preventDefault();
      this.isPanning = false;
      this.selectionBox = null;
      const [t1, t2] = e.touches;
      this.lastTouchDist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      this.lastTouchCenter = { x: (t1.clientX + t2.clientX) / 2, y: (t1.clientY + t2.clientY) / 2 };
    }
  }

  onTouchMove(e) {
    if (e.touches.length === 1) {
      const t = e.touches[0];
      this.onMouseMove({ clientX: t.clientX, clientY: t.clientY });
    } else if (e.touches.length === 2 && this.lastTouchDist) {
      e.preventDefault();
      const [t1, t2] = e.touches;
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const center = { x: (t1.clientX + t2.clientX) / 2, y: (t1.clientY + t2.clientY) / 2 };
      const pos = this.getCanvasCoords(center.x, center.y);
      const worldBefore = this.screenToWorld(pos.x, pos.y);

      const scale = dist / this.lastTouchDist;
      this.zoom = Math.min(Math.max(this.zoom * scale, 0.02), 200);
      this.panX = pos.x - worldBefore.x * this.zoom + (center.x - this.lastTouchCenter.x);
      this.panY = pos.y + worldBefore.y * this.zoom + (center.y - this.lastTouchCenter.y);

      this.lastTouchDist = dist;
      this.lastTouchCenter = center;
      this.requestRender();
    }
  }

  onTouchEnd(e) {
    this.lastTouchDist = null;
    this.onMouseUp(e);
  }

  // ==========================================
  // LÓGICA DE CREACIÓN Y MODIFICACIÓN DE ENTIDADES
  // ==========================================
  handleCanvasClickPoint(pt) {
    const layer = this.getLayer(this.activeLayerId);
    if (layer && layer.locked && ['line', 'polyline', 'rect', 'circle', 'arc', 'dim', 'text'].includes(this.activeTool)) {
      this.showToast(`La capa "${layer.name}" está bloqueada`);
      return;
    }

    switch (this.activeTool) {
      case 'line': {
        if (this.tempPoints.length === 0) {
          this.tempPoints.push(pt);
          this.el('hud-tool-hint').textContent = 'Especifica punto siguiente (Esc para finalizar)';
        } else {
          const p1 = this.tempPoints[0];
          if (Math.hypot(pt.x - p1.x, pt.y - p1.y) > 0.0001) {
            this.saveState();
            this.entities.push({
              id: this.uid(),
              type: 'line',
              layerId: this.activeLayerId,
              color: 'BYLAYER',
              lineType: 'BYLAYER',
              x1: p1.x, y1: p1.y,
              x2: pt.x, y2: pt.y
            });
            this.tempPoints = [pt]; // Encadenar líneas como en AutoCAD
          }
        }
        break;
      }

      case 'polyline': {
        this.tempPoints.push(pt);
        this.el('hud-tool-hint').textContent = `Vértice ${this.tempPoints.length} fijado. Clic siguiente o Enter para cerrar`;
        break;
      }

      case 'rect': {
        if (this.tempPoints.length === 0) {
          this.tempPoints.push(pt);
          this.el('hud-tool-hint').textContent = 'Especifica esquina opuesta del rectángulo';
        } else {
          const p1 = this.tempPoints[0];
          this.saveState();
          this.entities.push({
            id: this.uid(),
            type: 'rect',
            layerId: this.activeLayerId,
            color: 'BYLAYER',
            lineType: 'BYLAYER',
            x1: p1.x, y1: p1.y,
            x2: pt.x, y2: pt.y
          });
          this.tempPoints = [];
          this.setTool('rect');
        }
        break;
      }

      case 'circle': {
        if (this.tempPoints.length === 0) {
          this.tempPoints.push(pt);
          this.el('hud-tool-hint').textContent = 'Especifica radio del círculo o escribe un valor';
        } else {
          const c = this.tempPoints[0];
          const r = Math.hypot(pt.x - c.x, pt.y - c.y);
          if (r > 0.0001) {
            this.saveState();
            this.entities.push({
              id: this.uid(),
              type: 'circle',
              layerId: this.activeLayerId,
              color: 'BYLAYER',
              lineType: 'BYLAYER',
              cx: c.x, cy: c.y, r
            });
          }
          this.tempPoints = [];
          this.setTool('circle');
        }
        break;
      }

      case 'arc': {
        this.tempPoints.push(pt);
        if (this.tempPoints.length === 1) {
          this.el('hud-tool-hint').textContent = 'Especifica segundo punto del arco';
        } else if (this.tempPoints.length === 2) {
          this.el('hud-tool-hint').textContent = 'Especifica punto final del arco';
        } else if (this.tempPoints.length === 3) {
          const [p1, p2, p3] = this.tempPoints;
          this.saveState();
          this.entities.push({
            id: this.uid(),
            type: 'arc',
            layerId: this.activeLayerId,
            color: 'BYLAYER',
            lineType: 'BYLAYER',
            p1, p2, p3
          });
          this.tempPoints = [];
          this.setTool('arc');
        }
        break;
      }

      case 'dim': {
        if (this.tempPoints.length === 0) {
          this.tempPoints.push(pt);
          this.el('hud-tool-hint').textContent = 'Especifica segundo punto a acotar';
        } else if (this.tempPoints.length === 1) {
          this.tempPoints.push(pt);
          this.el('hud-tool-hint').textContent = 'Especifica ubicación de la línea de cota';
        } else {
          const [p1, p2] = this.tempPoints;
          const offset = this.computeDimOffset(p1, p2, pt);
          this.saveState();
          this.entities.push({
            id: this.uid(),
            type: 'dim',
            layerId: 'dims',
            color: 'BYLAYER',
            lineType: 'BYLAYER',
            x1: p1.x, y1: p1.y,
            x2: p2.x, y2: p2.y,
            offset
          });
          this.tempPoints = [];
          this.setTool('dim');
        }
        break;
      }

      case 'text': {
        this.pendingTextPos = pt;
        this.el('modal-text-content').value = '';
        this.el('text-modal').classList.remove('tw:hidden');
        setTimeout(() => this.el('modal-text-content').focus(), 50);
        break;
      }

      case 'move':
      case 'copy': {
        if (this.selectedIds.size === 0) {
          const hit = this.findEntityAt(this.mouseScreen.x, this.mouseScreen.y);
          if (hit) {
            this.selectedIds.add(hit.id);
            this.renderPropertiesUI();
            this.el('hud-tool-hint').textContent = 'Especifica punto base';
          }
          break;
        }
        if (this.tempPoints.length === 0) {
          this.tempPoints.push(pt);
          this.el('hud-tool-hint').textContent = 'Especifica segundo punto de desplazamiento';
        } else {
          const base = this.tempPoints[0];
          const dx = pt.x - base.x;
          const dy = pt.y - base.y;
          this.saveState();
          if (this.activeTool === 'move') {
            this.entities.forEach(ent => {
              if (this.selectedIds.has(ent.id) && !this.isEntityLocked(ent)) {
                this.translateEntity(ent, dx, dy);
              }
            });
            this.tempPoints = [];
            this.setTool('select');
          } else {
            const clones = [];
            this.entities.forEach(ent => {
              if (this.selectedIds.has(ent.id)) {
                const copy = JSON.parse(JSON.stringify(ent));
                copy.id = this.uid();
                this.translateEntity(copy, dx, dy);
                clones.push(copy);
              }
            });
            this.entities.push(...clones);
            this.logCommand(`${clones.length} objeto(s) copiado(s).`);
          }
          this.renderPropertiesUI();
        }
        break;
      }

      case 'mirror': {
        if (this.selectedIds.size === 0) {
          const hit = this.findEntityAt(this.mouseScreen.x, this.mouseScreen.y);
          if (hit) {
            this.selectedIds.add(hit.id);
            this.renderPropertiesUI();
          }
          break;
        }
        if (this.tempPoints.length === 0) {
          this.tempPoints.push(pt);
          this.el('hud-tool-hint').textContent = 'Especifica segundo punto del eje de simetría';
        } else {
          const p1 = this.tempPoints[0];
          this.saveState();
          const mirrored = [];
          this.entities.forEach(ent => {
            if (this.selectedIds.has(ent.id)) {
              const clone = this.mirrorEntity(ent, p1, pt);
              mirrored.push(clone);
            }
          });
          this.entities.push(...mirrored);
          this.tempPoints = [];
          this.setTool('select');
          this.logCommand(`Simetría aplicada a ${mirrored.length} objeto(s).`);
        }
        break;
      }
    }
    this.requestRender();
  }

  finishPolyline() {
    if (this.tempPoints.length >= 2) {
      this.saveState();
      this.entities.push({
        id: this.uid(),
        type: 'polyline',
        layerId: this.activeLayerId,
        color: 'BYLAYER',
        lineType: 'BYLAYER',
        points: [...this.tempPoints],
        closed: false
      });
      this.logCommand(`Polilínea creada (${this.tempPoints.length} vértices).`);
    }
    this.tempPoints = [];
    this.setTool('polyline');
    this.requestRender();
  }

  closeTextModal() {
    this.el('text-modal').classList.add('tw:hidden');
    this.pendingTextPos = null;
  }

  confirmTextModal() {
    const content = this.el('modal-text-content').value.trim();
    const height = Math.max(2, parseFloat(this.el('modal-text-height').value) || 18);
    if (content && this.pendingTextPos) {
      this.saveState();
      this.entities.push({
        id: this.uid(),
        type: 'text',
        layerId: this.activeLayerId,
        color: 'BYLAYER',
        lineType: 'BYLAYER',
        x: this.pendingTextPos.x,
        y: this.pendingTextPos.y,
        content,
        height
      });
      this.logCommand(`Texto insertado: "${content}"`);
    }
    this.closeTextModal();
    this.requestRender();
  }

  deleteSelected() {
    if (this.selectedIds.size === 0) {
      this.showToast('Selecciona uno o más objetos para borrar');
      return;
    }
    this.saveState();
    const before = this.entities.length;
    this.entities = this.entities.filter(ent => !this.selectedIds.has(ent.id) || this.isEntityLocked(ent));
    const deleted = before - this.entities.length;
    this.selectedIds.clear();
    this.renderPropertiesUI();
    this.logCommand(`${deleted} objeto(s) borrado(s).`);
    this.requestRender();
  }

  // ==========================================
  // TRANSFORMACIONES GEOMÉTRICAS
  // ==========================================
  translateEntity(ent, dx, dy) {
    if (ent.type === 'line' || ent.type === 'rect' || ent.type === 'dim') {
      ent.x1 += dx; ent.y1 += dy;
      ent.x2 += dx; ent.y2 += dy;
    } else if (ent.type === 'circle') {
      ent.cx += dx; ent.cy += dy;
    } else if (ent.type === 'arc') {
      ent.p1 = { x: ent.p1.x + dx, y: ent.p1.y + dy };
      ent.p2 = { x: ent.p2.x + dx, y: ent.p2.y + dy };
      ent.p3 = { x: ent.p3.x + dx, y: ent.p3.y + dy };
    } else if (ent.type === 'polyline') {
      ent.points = ent.points.map(p => ({ x: p.x + dx, y: p.y + dy }));
    } else if (ent.type === 'text') {
      ent.x += dx; ent.y += dy;
    }
  }

  mirrorPoint(pt, a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const lenSq = dx * dx + dy * dy;
    if (lenSq < 1e-8) return { ...pt };
    const t = ((pt.x - a.x) * dx + (pt.y - a.y) * dy) / lenSq;
    const hx = a.x + t * dx;
    const hy = a.y + t * dy;
    return { x: 2 * hx - pt.x, y: 2 * hy - pt.y };
  }

  mirrorEntity(ent, a, b) {
    const clone = JSON.parse(JSON.stringify(ent));
    clone.id = this.uid();
    if (clone.type === 'line' || clone.type === 'rect' || clone.type === 'dim') {
      const p1 = this.mirrorPoint({ x: clone.x1, y: clone.y1 }, a, b);
      const p2 = this.mirrorPoint({ x: clone.x2, y: clone.y2 }, a, b);
      clone.x1 = p1.x; clone.y1 = p1.y;
      clone.x2 = p2.x; clone.y2 = p2.y;
      if (clone.type === 'dim') clone.offset = -clone.offset;
    } else if (clone.type === 'circle') {
      const c = this.mirrorPoint({ x: clone.cx, y: clone.cy }, a, b);
      clone.cx = c.x; clone.cy = c.y;
    } else if (clone.type === 'arc') {
      clone.p1 = this.mirrorPoint(clone.p1, a, b);
      clone.p2 = this.mirrorPoint(clone.p2, a, b);
      clone.p3 = this.mirrorPoint(clone.p3, a, b);
    } else if (clone.type === 'polyline') {
      clone.points = clone.points.map(p => this.mirrorPoint(p, a, b));
    } else if (clone.type === 'text') {
      const p = this.mirrorPoint({ x: clone.x, y: clone.y }, a, b);
      clone.x = p.x; clone.y = p.y;
    }
    return clone;
  }

  computeArcFrom3Points(p1, p2, p3) {
    const D = 2 * (p1.x * (p2.y - p3.y) + p2.x * (p3.y - p1.y) + p3.x * (p1.y - p2.y));
    if (Math.abs(D) < 1e-5) return null;
    const p1Sq = p1.x * p1.x + p1.y * p1.y;
    const p2Sq = p2.x * p2.x + p2.y * p2.y;
    const p3Sq = p3.x * p3.x + p3.y * p3.y;
    const cx = (p1Sq * (p2.y - p3.y) + p2Sq * (p3.y - p1.y) + p3Sq * (p1.y - p2.y)) / D;
    const cy = (p1Sq * (p3.x - p2.x) + p2Sq * (p1.x - p3.x) + p3Sq * (p2.x - p1.x)) / D;
    const r = Math.hypot(p1.x - cx, p1.y - cy);
    const startAngle = Math.atan2(p1.y - cy, p1.x - cx);
    const endAngle = Math.atan2(p3.y - cy, p3.x - cx);
    const cross = (p2.x - p1.x) * (p3.y - p1.y) - (p2.y - p1.y) * (p3.x - p1.x);
    const ccwWorld = cross > 0;
    return { cx, cy, r, startAngle, endAngle, ccwWorld };
  }

  computeDimOffset(p1, p2, cursorPt) {
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.hypot(dx, dy);
    if (len < 1e-5) return 20;
    // Normal a la izquierda del vector p1->p2
    const nx = -dy / len;
    const ny = dx / len;
    return (cursorPt.x - p1.x) * nx + (cursorPt.y - p1.y) * ny;
  }

  // ==========================================
  // PINZAMIENTOS (GRIPS) Y SELECCIÓN
  // ==========================================
  getEntityGrips(ent) {
    if (ent.type === 'line') {
      return [
        { key: 'p1', x: ent.x1, y: ent.y1 },
        { key: 'mid', x: (ent.x1 + ent.x2) / 2, y: (ent.y1 + ent.y2) / 2 },
        { key: 'p2', x: ent.x2, y: ent.y2 }
      ];
    } else if (ent.type === 'rect') {
      return [
        { key: 'c1', x: ent.x1, y: ent.y1 },
        { key: 'c2', x: ent.x2, y: ent.y1 },
        { key: 'c3', x: ent.x2, y: ent.y2 },
        { key: 'c4', x: ent.x1, y: ent.y2 }
      ];
    } else if (ent.type === 'circle') {
      return [
        { key: 'center', x: ent.cx, y: ent.cy },
        { key: 'r_right', x: ent.cx + ent.r, y: ent.cy },
        { key: 'r_top', x: ent.cx, y: ent.cy + ent.r }
      ];
    } else if (ent.type === 'arc') {
      return [
        { key: 'p1', x: ent.p1.x, y: ent.p1.y },
        { key: 'p2', x: ent.p2.x, y: ent.p2.y },
        { key: 'p3', x: ent.p3.x, y: ent.p3.y }
      ];
    } else if (ent.type === 'polyline') {
      return ent.points.map((p, idx) => ({ key: `v_${idx}`, x: p.x, y: p.y }));
    } else if (ent.type === 'dim') {
      return [
        { key: 'p1', x: ent.x1, y: ent.y1 },
        { key: 'p2', x: ent.x2, y: ent.y2 }
      ];
    } else if (ent.type === 'text') {
      return [{ key: 'pos', x: ent.x, y: ent.y }];
    }
    return [];
  }

  findGripAt(screenX, screenY) {
    for (const ent of this.entities) {
      if (!this.selectedIds.has(ent.id) || this.isEntityLocked(ent)) continue;
      const grips = this.getEntityGrips(ent);
      for (const g of grips) {
        const s = this.worldToScreen(g.x, g.y);
        if (Math.abs(s.x - screenX) <= 7 && Math.abs(s.y - screenY) <= 7) {
          return { entityId: ent.id, gripKey: g.key, basePoint: { x: g.x, y: g.y } };
        }
      }
    }
    return null;
  }

  applyGripTransform(ent, gripKey, newPt, origEnt) {
    if (ent.type === 'line' || ent.type === 'dim') {
      if (gripKey === 'p1') { ent.x1 = newPt.x; ent.y1 = newPt.y; }
      else if (gripKey === 'p2') { ent.x2 = newPt.x; ent.y2 = newPt.y; }
      else if (gripKey === 'mid') {
        const origMidX = (origEnt.x1 + origEnt.x2) / 2;
        const origMidY = (origEnt.y1 + origEnt.y2) / 2;
        const dx = newPt.x - origMidX;
        const dy = newPt.y - origMidY;
        ent.x1 = origEnt.x1 + dx; ent.y1 = origEnt.y1 + dy;
        ent.x2 = origEnt.x2 + dx; ent.y2 = origEnt.y2 + dy;
      }
    } else if (ent.type === 'rect') {
      if (gripKey === 'c1') { ent.x1 = newPt.x; ent.y1 = newPt.y; }
      if (gripKey === 'c2') { ent.x2 = newPt.x; ent.y1 = newPt.y; }
      if (gripKey === 'c3') { ent.x2 = newPt.x; ent.y2 = newPt.y; }
      if (gripKey === 'c4') { ent.x1 = newPt.x; ent.y2 = newPt.y; }
    } else if (ent.type === 'circle') {
      if (gripKey === 'center') { ent.cx = newPt.x; ent.cy = newPt.y; }
      else { ent.r = Math.max(0.1, Math.hypot(newPt.x - ent.cx, newPt.y - ent.cy)); }
    } else if (ent.type === 'arc') {
      if (gripKey === 'p1') ent.p1 = { ...newPt };
      if (gripKey === 'p2') ent.p2 = { ...newPt };
      if (gripKey === 'p3') ent.p3 = { ...newPt };
    } else if (ent.type === 'polyline') {
      const idx = parseInt(gripKey.split('_')[1], 10);
      if (!isNaN(idx)) ent.points[idx] = { ...newPt };
    } else if (ent.type === 'text') {
      ent.x = newPt.x; ent.y = newPt.y;
    }
  }

  commitGripEdit(targetWorld) {
    if (!this.activeGrip) return;
    const ent = this.entities.find(e => e.id === this.activeGrip.entityId);
    if (ent) {
      this.saveState();
      this.applyGripTransform(ent, this.activeGrip.gripKey, targetWorld, this.activeGrip.origEntity);
      this.renderPropertiesUI();
    }
    this.activeGrip = null;
    this.setTool('select');
    this.requestRender();
  }

  // Hit testing en pantalla
  distToSegmentScreen(px, py, x1, y1, x2, y2) {
    const l2 = (x2 - x1) ** 2 + (y2 - y1) ** 2;
    if (l2 === 0) return Math.hypot(px - x1, py - y1);
    let t = ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / l2;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (x1 + t * (x2 - x1)), py - (y1 + t * (y2 - y1)));
  }

  findEntityAt(sx, sy) {
    const tol = 8;
    for (let i = this.entities.length - 1; i >= 0; i--) {
      const ent = this.entities[i];
      const layer = this.getLayer(ent.layerId);
      if (!layer || !layer.visible) continue;

      if (ent.type === 'line' || ent.type === 'dim') {
        const a = this.worldToScreen(ent.x1, ent.y1);
        const b = this.worldToScreen(ent.x2, ent.y2);
        if (this.distToSegmentScreen(sx, sy, a.x, a.y, b.x, b.y) <= tol) return ent;
      } else if (ent.type === 'rect') {
        const p1 = this.worldToScreen(ent.x1, ent.y1);
        const p2 = this.worldToScreen(ent.x2, ent.y1);
        const p3 = this.worldToScreen(ent.x2, ent.y2);
        const p4 = this.worldToScreen(ent.x1, ent.y2);
        const edges = [[p1, p2], [p2, p3], [p3, p4], [p4, p1]];
        if (edges.some(([a, b]) => this.distToSegmentScreen(sx, sy, a.x, a.y, b.x, b.y) <= tol)) return ent;
      } else if (ent.type === 'circle') {
        const c = this.worldToScreen(ent.cx, ent.cy);
        const sr = ent.r * this.zoom;
        if (Math.abs(Math.hypot(sx - c.x, sy - c.y) - sr) <= tol) return ent;
      } else if (ent.type === 'arc') {
        const arc = this.computeArcFrom3Points(ent.p1, ent.p2, ent.p3);
        if (arc) {
          const c = this.worldToScreen(arc.cx, arc.cy);
          const sr = arc.r * this.zoom;
          if (Math.abs(Math.hypot(sx - c.x, sy - c.y) - sr) <= tol) return ent;
        }
      } else if (ent.type === 'polyline') {
        for (let j = 0; j < ent.points.length - 1; j++) {
          const a = this.worldToScreen(ent.points[j].x, ent.points[j].y);
          const b = this.worldToScreen(ent.points[j + 1].x, ent.points[j + 1].y);
          if (this.distToSegmentScreen(sx, sy, a.x, a.y, b.x, b.y) <= tol) return ent;
        }
      } else if (ent.type === 'text') {
        const p = this.worldToScreen(ent.x, ent.y);
        const w = Math.max(40, ent.content.length * ent.height * this.zoom * 0.6);
        const h = Math.max(16, ent.height * this.zoom);
        if (sx >= p.x - 5 && sx <= p.x + w + 5 && sy >= p.y - h - 5 && sy <= p.y + 5) return ent;
      }
    }
    return null;
  }

  getEntityBoundsWorld(ent) {
    if (ent.type === 'line' || ent.type === 'rect' || ent.type === 'dim') {
      return {
        minX: Math.min(ent.x1, ent.x2), maxX: Math.max(ent.x1, ent.x2),
        minY: Math.min(ent.y1, ent.y2), maxY: Math.max(ent.y1, ent.y2)
      };
    } else if (ent.type === 'circle') {
      return {
        minX: ent.cx - ent.r, maxX: ent.cx + ent.r,
        minY: ent.cy - ent.r, maxY: ent.cy + ent.r
      };
    } else if (ent.type === 'arc') {
      const xs = [ent.p1.x, ent.p2.x, ent.p3.x];
      const ys = [ent.p1.y, ent.p2.y, ent.p3.y];
      return { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
    } else if (ent.type === 'polyline') {
      const xs = ent.points.map(p => p.x);
      const ys = ent.points.map(p => p.y);
      return { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
    } else if (ent.type === 'text') {
      return { minX: ent.x, maxX: ent.x + ent.content.length * ent.height * 0.5, minY: ent.y, maxY: ent.y + ent.height };
    }
    return { minX: 0, maxX: 0, minY: 0, maxY: 0 };
  }

  applySelectionBox(box) {
    const isWindow = box.endScreen.x >= box.startScreen.x; // Izquierda a derecha = Ventana (Azul)
    const w1 = this.screenToWorld(box.startScreen.x, box.startScreen.y);
    const w2 = this.screenToWorld(box.endScreen.x, box.endScreen.y);
    const selMinX = Math.min(w1.x, w2.x), selMaxX = Math.max(w1.x, w2.x);
    const selMinY = Math.min(w1.y, w2.y), selMaxY = Math.max(w1.y, w2.y);

    if (Math.abs(box.endScreen.x - box.startScreen.x) < 4 && Math.abs(box.endScreen.y - box.startScreen.y) < 4) return;

    for (const ent of this.entities) {
      const layer = this.getLayer(ent.layerId);
      if (!layer || !layer.visible) continue;
      const b = this.getEntityBoundsWorld(ent);
      if (isWindow) {
        // Completamente dentro
        if (b.minX >= selMinX && b.maxX <= selMaxX && b.minY >= selMinY && b.maxY <= selMaxY) {
          this.selectedIds.add(ent.id);
        }
      } else {
        // Captura / Intersección
        const overlaps = !(b.maxX < selMinX || b.minX > selMaxX || b.maxY < selMinY || b.minY > selMaxY);
        if (overlaps) this.selectedIds.add(ent.id);
      }
    }
  }

  // ==========================================
  // RENDERIZADO DEL LIENZO CAD
  // ==========================================
  requestRender() {
    if (!this.renderQueued) {
      this.renderQueued = true;
      requestAnimationFrame(() => {
        this.renderQueued = false;
        this.render();
      });
    }
  }

  getAdaptiveGridStep() {
    const targetPx = 28;
    const rawStep = targetPx / this.zoom;
    const pow10 = Math.pow(10, Math.floor(Math.log10(rawStep)));
    const norm = rawStep / pow10;
    if (norm < 2) return pow10;
    if (norm < 5) return 2 * pow10;
    return 5 * pow10;
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width / (window.devicePixelRatio || 1);
    const h = this.canvas.height / (window.devicePixelRatio || 1);

    // Fondo oscuro CAD clásico
    ctx.fillStyle = '#111317';
    ctx.fillRect(0, 0, w, h);

    // 1. Rejilla y ejes cartesianos
    if (this.settings.showGrid) {
      this.drawGridAndAxes(ctx, w, h);
    }

    // 2. Entidades guardadas
    for (const ent of this.entities) {
      const layer = this.getLayer(ent.layerId);
      if (!layer || !layer.visible) continue;

      // Si se está arrastrando un pinzamiento sobre esta entidad, dibujar vista previa transformada
      let renderEnt = ent;
      if (this.activeGrip && this.activeGrip.entityId === ent.id) {
        renderEnt = JSON.parse(JSON.stringify(this.activeGrip.origEntity));
        this.applyGripTransform(renderEnt, this.activeGrip.gripKey, this.mouseWorld, this.activeGrip.origEntity);
      }

      const isSelected = this.selectedIds.has(ent.id);
      this.drawEntity(ctx, renderEnt, layer, isSelected);
    }

    // 3. Vista previa en vivo de la herramienta activa
    this.drawLivePreview(ctx);

    // 4. Pinzamientos (Grips) de entidades seleccionadas
    if (this.activeTool === 'select') {
      this.drawSelectionGrips(ctx);
    }

    // 5. Caja de selección (Ventana Azul / Captura Verde)
    if (this.selectionBox) {
      this.drawSelectionBox(ctx, this.selectionBox);
    }

    // 6. Marcador OSNAP (Referencia a objetos)
    if (this.snappedPoint) {
      this.drawOsnapMarker(ctx, this.snappedPoint);
    }

    // 7. Retícula / Cursor CAD (Crosshair) y Entrada Dinámica
    this.drawCadCrosshair(ctx, w, h);
  }

  drawGridAndAxes(ctx, w, h) {
    const step = this.getAdaptiveGridStep();
    const majorStep = step * 5;
    const topLeft = this.screenToWorld(0, 0);
    const bottomRight = this.screenToWorld(w, h);

    const startX = Math.floor(topLeft.x / step) * step;
    const endX = Math.ceil(bottomRight.x / step) * step;
    const startY = Math.floor(bottomRight.y / step) * step;
    const endY = Math.ceil(topLeft.y / step) * step;

    ctx.lineWidth = 1;

    for (let x = startX; x <= endX; x += step) {
      const sx = Math.round(this.worldToScreen(x, 0).x) + 0.5;
      const isMajor = Math.abs(Math.round(x / step) % 5) === 0;
      ctx.strokeStyle = isMajor ? '#22262f' : '#181b22';
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      ctx.lineTo(sx, h);
      ctx.stroke();
    }

    for (let y = startY; y <= endY; y += step) {
      const sy = Math.round(this.worldToScreen(0, y).y) + 0.5;
      const isMajor = Math.abs(Math.round(y / step) % 5) === 0;
      ctx.strokeStyle = isMajor ? '#22262f' : '#181b22';
      ctx.beginPath();
      ctx.moveTo(0, sy);
      ctx.lineTo(w, sy);
      ctx.stroke();
    }

    // Ejes de origen X (Rojo) e Y (Verde)
    const origin = this.worldToScreen(0, 0);
    ctx.lineWidth = 1.4;
    // Eje Y
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
    ctx.beginPath();
    ctx.moveTo(origin.x, 0);
    ctx.lineTo(origin.x, h);
    ctx.stroke();
    // Eje X
    ctx.strokeStyle = 'rgba(244, 63, 94, 0.45)';
    ctx.beginPath();
    ctx.moveTo(0, origin.y);
    ctx.lineTo(w, origin.y);
    ctx.stroke();
  }

  applyStrokeStyle(ctx, color, lineType, isSelected, isPreview = false) {
    ctx.strokeStyle = isSelected ? '#38bdf8' : color;
    ctx.lineWidth = isSelected ? 2.2 : 1.5;

    if (isPreview) {
      ctx.setLineDash([5, 4]);
    } else if (lineType === 'dashed') {
      ctx.setLineDash([8, 5]);
    } else if (lineType === 'center') {
      ctx.setLineDash([14, 4, 3, 4]);
    } else {
      ctx.setLineDash([]);
    }
  }

  drawEntity(ctx, ent, layer, isSelected, isPreview = false) {
    const color = ent.color === 'BYLAYER' ? layer.color : ent.color;
    const lineType = ent.lineType === 'BYLAYER' ? layer.lineType : ent.lineType;

    ctx.save();
    this.applyStrokeStyle(ctx, color, lineType, isSelected, isPreview);

    if (ent.type === 'line') {
      const a = this.worldToScreen(ent.x1, ent.y1);
      const b = this.worldToScreen(ent.x2, ent.y2);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    } else if (ent.type === 'rect') {
      const a = this.worldToScreen(ent.x1, ent.y1);
      const b = this.worldToScreen(ent.x2, ent.y2);
      ctx.beginPath();
      ctx.rect(Math.min(a.x, b.x), Math.min(a.y, b.y), Math.abs(b.x - a.x), Math.abs(b.y - a.y));
      ctx.stroke();
    } else if (ent.type === 'circle') {
      const c = this.worldToScreen(ent.cx, ent.cy);
      ctx.beginPath();
      ctx.arc(c.x, c.y, ent.r * this.zoom, 0, Math.PI * 2);
      ctx.stroke();
    } else if (ent.type === 'arc') {
      const arc = this.computeArcFrom3Points(ent.p1, ent.p2, ent.p3);
      if (arc) {
        const c = this.worldToScreen(arc.cx, arc.cy);
        ctx.beginPath();
        ctx.arc(c.x, c.y, arc.r * this.zoom, -arc.startAngle, -arc.endAngle, !arc.ccwWorld);
        ctx.stroke();
      } else {
        const a = this.worldToScreen(ent.p1.x, ent.p1.y);
        const b = this.worldToScreen(ent.p3.x, ent.p3.y);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    } else if (ent.type === 'polyline') {
      if (ent.points.length > 0) {
        ctx.beginPath();
        const first = this.worldToScreen(ent.points[0].x, ent.points[0].y);
        ctx.moveTo(first.x, first.y);
        for (let i = 1; i < ent.points.length; i++) {
          const pt = this.worldToScreen(ent.points[i].x, ent.points[i].y);
          ctx.lineTo(pt.x, pt.y);
        }
        if (ent.closed) ctx.closePath();
        ctx.stroke();
      }
    } else if (ent.type === 'dim') {
      this.drawDimensionEntity(ctx, ent, isSelected ? '#38bdf8' : color);
    } else if (ent.type === 'text') {
      const p = this.worldToScreen(ent.x, ent.y);
      const fontSize = Math.max(9, ent.height * this.zoom);
      ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
      ctx.fillStyle = isSelected ? '#38bdf8' : color;
      ctx.fillText(ent.content, p.x, p.y);
    }

    ctx.restore();
  }

  drawDimensionEntity(ctx, ent, color) {
    const dx = ent.x2 - ent.x1;
    const dy = ent.y2 - ent.y1;
    const dist = Math.hypot(dx, dy);
    if (dist < 0.001) return;

    const nx = -dy / dist;
    const ny = dx / dist;
    const off = ent.offset || 20;

    const d1 = { x: ent.x1 + nx * off, y: ent.y1 + ny * off };
    const d2 = { x: ent.x2 + nx * off, y: ent.y2 + ny * off };

    const sP1 = this.worldToScreen(ent.x1, ent.y1);
    const sP2 = this.worldToScreen(ent.x2, ent.y2);
    const sD1 = this.worldToScreen(d1.x, d1.y);
    const sD2 = this.worldToScreen(d2.x, d2.y);

    ctx.setLineDash([]);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 1.1;

    // Líneas de extensión
    ctx.beginPath();
    ctx.moveTo(sP1.x, sP1.y);
    ctx.lineTo(sD1.x, sD1.y);
    ctx.moveTo(sP2.x, sP2.y);
    ctx.lineTo(sD2.x, sD2.y);
    // Línea de cota principal
    ctx.moveTo(sD1.x, sD1.y);
    ctx.lineTo(sD2.x, sD2.y);
    ctx.stroke();

    // Ticks arquitectónicos en extremos
    const angle = Math.atan2(sD2.y - sD1.y, sD2.x - sD1.x);
    [sD1, sD2].forEach(pt => {
      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(angle + Math.PI / 4);
      ctx.beginPath();
      ctx.moveTo(-4, 0);
      ctx.lineTo(4, 0);
      ctx.stroke();
      ctx.restore();
    });

    // Texto de medición
    const midX = (sD1.x + sD2.x) / 2;
    const midY = (sD1.y + sD2.y) / 2;
    ctx.save();
    ctx.translate(midX, midY);
    let textAngle = angle;
    if (textAngle > Math.PI / 2 || textAngle < -Math.PI / 2) textAngle += Math.PI;
    ctx.rotate(textAngle);
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#111317';
    const label = dist.toFixed(2);
    const tw = ctx.measureText(label).width;
    ctx.fillRect(-tw / 2 - 3, -13, tw + 6, 14);
    ctx.fillStyle = color;
    ctx.fillText(label, 0, -3);
    ctx.restore();
  }

  drawLivePreview(ctx) {
    const layer = this.getLayer(this.activeLayerId) || this.layers[0];
    const cur = this.mouseWorld;

    if (this.activeTool === 'line' && this.tempPoints.length === 1) {
      const p1 = this.tempPoints[0];
      this.drawEntity(ctx, { type: 'line', x1: p1.x, y1: p1.y, x2: cur.x, y2: cur.y, color: 'BYLAYER', lineType: 'BYLAYER' }, layer, false, true);
    } else if (this.activeTool === 'polyline' && this.tempPoints.length >= 1) {
      this.drawEntity(ctx, { type: 'polyline', points: [...this.tempPoints, cur], color: 'BYLAYER', lineType: 'BYLAYER' }, layer, false, true);
    } else if (this.activeTool === 'rect' && this.tempPoints.length === 1) {
      const p1 = this.tempPoints[0];
      this.drawEntity(ctx, { type: 'rect', x1: p1.x, y1: p1.y, x2: cur.x, y2: cur.y, color: 'BYLAYER', lineType: 'BYLAYER' }, layer, false, true);
    } else if (this.activeTool === 'circle' && this.tempPoints.length === 1) {
      const c = this.tempPoints[0];
      const r = Math.hypot(cur.x - c.x, cur.y - c.y);
      this.drawEntity(ctx, { type: 'circle', cx: c.x, cy: c.y, r, color: 'BYLAYER', lineType: 'BYLAYER' }, layer, false, true);
    } else if (this.activeTool === 'arc') {
      if (this.tempPoints.length === 1) {
        const p1 = this.tempPoints[0];
        this.drawEntity(ctx, { type: 'line', x1: p1.x, y1: p1.y, x2: cur.x, y2: cur.y, color: 'BYLAYER', lineType: 'BYLAYER' }, layer, false, true);
      } else if (this.tempPoints.length === 2) {
        const [p1, p2] = this.tempPoints;
        this.drawEntity(ctx, { type: 'arc', p1, p2, p3: cur, color: 'BYLAYER', lineType: 'BYLAYER' }, layer, false, true);
      }
    } else if (this.activeTool === 'dim') {
      if (this.tempPoints.length === 1) {
        const p1 = this.tempPoints[0];
        this.drawEntity(ctx, { type: 'line', x1: p1.x, y1: p1.y, x2: cur.x, y2: cur.y, color: '#fbbf24', lineType: 'dashed' }, layer, false, true);
      } else if (this.tempPoints.length === 2) {
        const [p1, p2] = this.tempPoints;
        const offset = this.computeDimOffset(p1, p2, cur);
        this.drawEntity(ctx, { type: 'dim', x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, offset, color: '#fbbf24', lineType: 'solid' }, layer, false, true);
      }
    } else if ((this.activeTool === 'move' || this.activeTool === 'copy') && this.tempPoints.length === 1) {
      const base = this.tempPoints[0];
      const dx = cur.x - base.x;
      const dy = cur.y - base.y;
      this.entities.forEach(ent => {
        if (this.selectedIds.has(ent.id)) {
          const ghost = JSON.parse(JSON.stringify(ent));
          this.translateEntity(ghost, dx, dy);
          this.drawEntity(ctx, ghost, this.getLayer(ent.layerId) || layer, false, true);
        }
      });
    } else if (this.activeTool === 'mirror' && this.tempPoints.length === 1) {
      const p1 = this.tempPoints[0];
      this.drawEntity(ctx, { type: 'line', x1: p1.x, y1: p1.y, x2: cur.x, y2: cur.y, color: '#38bdf8', lineType: 'center' }, layer, false, true);
      this.entities.forEach(ent => {
        if (this.selectedIds.has(ent.id)) {
          const ghost = this.mirrorEntity(ent, p1, cur);
          this.drawEntity(ctx, ghost, this.getLayer(ent.layerId) || layer, false, true);
        }
      });
    }
  }

  drawSelectionGrips(ctx) {
    ctx.save();
    ctx.setLineDash([]);
    for (const ent of this.entities) {
      if (!this.selectedIds.has(ent.id)) continue;
      const grips = this.getEntityGrips(ent);
      for (const g of grips) {
        const s = this.worldToScreen(g.x, g.y);
        const isHot = this.activeGrip && this.activeGrip.entityId === ent.id && this.activeGrip.gripKey === g.key;
        ctx.fillStyle = isHot ? '#ef4444' : '#2563eb';
        ctx.strokeStyle = '#93c5fd';
        ctx.lineWidth = 1.2;
        ctx.fillRect(s.x - 4, s.y - 4, 8, 8);
        ctx.strokeRect(s.x - 4, s.y - 4, 8, 8);
      }
    }
    ctx.restore();
  }

  drawSelectionBox(ctx, box) {
    const isWindow = box.endScreen.x >= box.startScreen.x;
    const x = Math.min(box.startScreen.x, box.endScreen.x);
    const y = Math.min(box.startScreen.y, box.endScreen.y);
    const w = Math.abs(box.endScreen.x - box.startScreen.x);
    const h = Math.abs(box.endScreen.y - box.startScreen.y);

    ctx.save();
    if (isWindow) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
      ctx.strokeStyle = '#38bdf8';
      ctx.setLineDash([]);
    } else {
      ctx.fillStyle = 'rgba(52, 211, 153, 0.14)';
      ctx.strokeStyle = '#34d399';
      ctx.setLineDash([5, 4]);
    }
    ctx.lineWidth = 1.2;
    ctx.fillRect(x, y, w, h);
    ctx.strokeRect(x, y, w, h);
    ctx.restore();
  }

  drawOsnapMarker(ctx, snap) {
    const s = this.worldToScreen(snap.x, snap.y);
    ctx.save();
    ctx.setLineDash([]);
    ctx.lineWidth = 2;

    if (snap.type === 'endpoint') {
      ctx.strokeStyle = '#22c55e';
      ctx.strokeRect(s.x - 6, s.y - 6, 12, 12);
    } else if (snap.type === 'midpoint') {
      ctx.strokeStyle = '#06b6d4';
      ctx.beginPath();
      ctx.moveTo(s.x, s.y - 7);
      ctx.lineTo(s.x + 6, s.y + 5);
      ctx.lineTo(s.x - 6, s.y + 5);
      ctx.closePath();
      ctx.stroke();
    } else if (snap.type === 'center') {
      ctx.strokeStyle = '#eab308';
      ctx.beginPath();
      ctx.arc(s.x, s.y, 6, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.strokeStyle = '#ec4899';
      ctx.beginPath();
      ctx.moveTo(s.x, s.y - 7);
      ctx.lineTo(s.x + 7, s.y);
      ctx.lineTo(s.x, s.y + 7);
      ctx.lineTo(s.x - 7, s.y);
      ctx.closePath();
      ctx.stroke();
    }

    // Etiqueta pequeña OSNAP
    ctx.font = '600 10px "Inter", sans-serif';
    ctx.fillStyle = 'rgba(17, 19, 23, 0.85)';
    const w = ctx.measureText(snap.label).width;
    ctx.fillRect(s.x + 10, s.y - 16, w + 8, 16);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(snap.label, s.x + 14, s.y - 5);
    ctx.restore();
  }

  drawCadCrosshair(ctx, w, h) {
    const pos = this.snappedPoint
      ? this.worldToScreen(this.snappedPoint.x, this.snappedPoint.y)
      : this.mouseScreen;

    ctx.save();
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.65)';
    ctx.lineWidth = 1;

    const arm = 24;
    ctx.beginPath();
    ctx.moveTo(pos.x - arm, pos.y);
    ctx.lineTo(pos.x + arm, pos.y);
    ctx.moveTo(pos.x, pos.y - arm);
    ctx.lineTo(pos.x, pos.y + arm);
    ctx.stroke();

    // Pickbox central estilo AutoCAD
    ctx.strokeRect(pos.x - 4, pos.y - 4, 8, 8);

    // Entrada dinámica (HUD flotante junto al cursor cuando se dibuja)
    if (this.settings.dynamicInput && this.tempPoints.length > 0) {
      const base = this.tempPoints[this.tempPoints.length - 1];
      const dx = this.mouseWorld.x - base.x;
      const dy = this.mouseWorld.y - base.y;
      const dist = Math.hypot(dx, dy);
      let deg = (Math.atan2(dy, dx) * 180) / Math.PI;
      if (deg < 0) deg += 360;

      const hudText = `L: ${dist.toFixed(2)}   ∠ ${deg.toFixed(1)}°`;
      ctx.font = '600 11px "JetBrains Mono", monospace';
      const tw = ctx.measureText(hudText).width;
      const bx = pos.x + 16;
      const by = pos.y + 14;
      ctx.fillStyle = 'rgba(24, 27, 34, 0.92)';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1;
      ctx.fillRect(bx, by, tw + 12, 20);
      ctx.strokeRect(bx, by, tw + 12, 20);
      ctx.fillStyle = '#7dd3fc';
      ctx.fillText(hudText, bx + 6, by + 14);
    }

    ctx.restore();
  }

  // ==========================================
  // CAPAS (LAYERS) Y PROPIEDADES UI
  // ==========================================
  getLayer(id) {
    return this.layers.find(l => l.id === id) || this.layers[0];
  }

  isEntityLocked(ent) {
    const l = this.getLayer(ent.layerId);
    return l ? l.locked : false;
  }

  toggleNewLayerForm() {
    this.el('new-layer-form').classList.toggle('tw:hidden');
  }

  createLayer() {
    const nameInput = this.el('new-layer-name');
    const name = nameInput.value.trim();
    if (!name) return;
    const color = this.el('new-layer-color').value;
    const lineType = this.el('new-layer-linetype').value;
    const id = 'layer_' + Date.now();
    this.layers.push({ id, name, color, lineType, visible: true, locked: false });
    this.activeLayerId = id;
    nameInput.value = '';
    this.el('new-layer-form').classList.add('tw:hidden');
    this.renderLayersUI();
    this.showToast(`Capa "${name}" creada y activada`);
  }

  renderLayersUI() {
    const list = this.el('layers-list');
    if (!list) return;
    list.innerHTML = '';

    this.layers.forEach(layer => {
      const isActive = layer.id === this.activeLayerId;
      const row = document.createElement('div');
      row.className = `tw:px-2.5 tw:py-1.5 tw:rounded-xl tw:flex tw:items-center tw:justify-between tw:gap-2 tw:cursor-pointer tw:transition tw:border ${
        isActive
          ? 'tw:bg-cyan-500/15 tw:border-cyan-500/40 tw:text-white'
          : 'tw:bg-[#20232b]/70 tw:border-transparent hover:tw:bg-[#262a34] tw:text-slate-300'
      }`;

      row.innerHTML = `
        <div class="tw:flex tw:items-center tw:gap-2 tw:min-w-0 tw:flex-1" data-layer-action="activate" data-layer-id="${layer.id}">
          <span class="tw:w-3 tw:h-3 tw:rounded-sm tw:shrink-0 tw:border tw:border-white/20" style="background:${layer.color}"></span>
          <span class="tw:text-xs tw:font-medium tw:truncate">${layer.name}</span>
        </div>
        <div class="tw:flex tw:items-center tw:gap-1 tw:shrink-0">
          <button type="button" data-layer-action="visible" data-layer-id="${layer.id}" class="tw:p-1 tw:rounded tw:cursor-pointer hover:tw:bg-white/10 ${layer.visible ? 'tw:text-cyan-400' : 'tw:text-slate-600'}" title="Visibilidad">
            <svg class="tw:w-3.5 tw:h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              ${layer.visible
                ? '<path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>'
                : '<path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>'}
            </svg>
          </button>
          <button type="button" data-layer-action="locked" data-layer-id="${layer.id}" class="tw:p-1 tw:rounded tw:cursor-pointer hover:tw:bg-white/10 ${layer.locked ? 'tw:text-amber-400' : 'tw:text-slate-600'}" title="Bloquear capa">
            <svg class="tw:w-3.5 tw:h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              ${layer.locked
                ? '<path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>'
                : '<path stroke-linecap="round" stroke-linejoin="round" d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z"/>'}
            </svg>
          </button>
        </div>
      `;
      list.appendChild(row);
    });
  }

  setActiveLayer(id) {
    this.activeLayerId = id;
    // Si hay objetos seleccionados, moverlos a esta capa
    if (this.selectedIds.size > 0) {
      this.saveState();
      this.entities.forEach(ent => {
        if (this.selectedIds.has(ent.id)) ent.layerId = id;
      });
      this.renderPropertiesUI();
    }
    this.renderLayersUI();
    this.requestRender();
  }

  toggleLayerProp(id, prop) {
    const layer = this.getLayer(id);
    if (layer) {
      layer[prop] = !layer[prop];
      this.renderLayersUI();
      this.requestRender();
    }
  }

  renderPropertiesUI() {
    const badge = this.el('selection-count-badge');
    const container = this.el('properties-content');
    if (!badge || !container) return;
    const count = this.selectedIds.size;
    badge.textContent = `${count} obj`;

    if (count === 0) {
      container.innerHTML = `
        <div class="tw:text-slate-500 tw:text-center tw:py-8">
          Ningún objeto seleccionado.<br/>
          <span class="tw:text-[11px] tw:text-slate-600">Haz clic sobre una entidad para inspeccionar o editar sus cotas.</span>
        </div>
      `;
      return;
    }

    if (count > 1) {
      const layerOptions = this.layers.map(l => `<option value="${l.id}">${l.name}</option>`).join('');
      container.innerHTML = `
        <div class="tw:p-2.5 tw:rounded-xl tw:bg-[#20232b] tw:border tw:border-[#2f3440] tw:space-y-2.5">
          <div class="tw:font-semibold tw:text-cyan-400">Selección múltiple (${count} objetos)</div>
          <div>
            <label class="tw:block tw:text-[11px] tw:text-slate-400 tw:mb-1">Asignar Capa</label>
            <select data-prop-action="bulk-layer" class="tw:w-full tw:px-2 tw:py-1.5 tw:rounded-lg tw:bg-[#14161b] tw:border tw:border-[#2f3440] tw:text-xs tw:text-white">
              <option value="">-- Seleccionar capa --</option>
              ${layerOptions}
            </select>
          </div>
          <button type="button" data-prop-action="delete-selected" class="tw:w-full tw:py-1.5 tw:rounded-lg tw:bg-rose-500/20 hover:tw:bg-rose-500/30 tw:text-rose-300 tw:border tw:border-rose-500/40 tw:font-semibold tw:transition tw:cursor-pointer">
            Eliminar selección
          </button>
        </div>
      `;
      return;
    }

    // 1 único objeto seleccionado -> Inspector detallado
    const id = Array.from(this.selectedIds)[0];
    const ent = this.entities.find(e => e.id === id);
    if (!ent) return;

    const typeLabels = {
      line: 'Línea', polyline: 'Polilínea', rect: 'Rectángulo',
      circle: 'Círculo', arc: 'Arco', dim: 'Cota Lineal', text: 'Texto'
    };

    const layerOptions = this.layers.map(l =>
      `<option value="${l.id}" ${l.id === ent.layerId ? 'selected' : ''}>${l.name}</option>`
    ).join('');

    let geomHTML = '';
    let metricsHTML = '';

    if (ent.type === 'line') {
      const len = Math.hypot(ent.x2 - ent.x1, ent.y2 - ent.y1);
      const ang = ((Math.atan2(ent.y2 - ent.y1, ent.x2 - ent.x1) * 180) / Math.PI + 360) % 360;
      geomHTML = `
        <div class="tw:grid tw:grid-cols-2 tw:gap-2">
          <div><label class="tw:text-[10px] tw:text-slate-400">Inicio X</label><input type="number" step="0.1" value="${ent.x1.toFixed(2)}" data-prop-action="entity-field" data-ent-id="${ent.id}" data-field="x1" class="tw:w-full tw:px-2 tw:py-1 tw:rounded-lg tw:bg-[#14161b] tw:border tw:border-[#2f3440] tw:font-cm-mono tw:text-white"/></div>
          <div><label class="tw:text-[10px] tw:text-slate-400">Inicio Y</label><input type="number" step="0.1" value="${ent.y1.toFixed(2)}" data-prop-action="entity-field" data-ent-id="${ent.id}" data-field="y1" class="tw:w-full tw:px-2 tw:py-1 tw:rounded-lg tw:bg-[#14161b] tw:border tw:border-[#2f3440] tw:font-cm-mono tw:text-white"/></div>
          <div><label class="tw:text-[10px] tw:text-slate-400">Fin X</label><input type="number" step="0.1" value="${ent.x2.toFixed(2)}" data-prop-action="entity-field" data-ent-id="${ent.id}" data-field="x2" class="tw:w-full tw:px-2 tw:py-1 tw:rounded-lg tw:bg-[#14161b] tw:border tw:border-[#2f3440] tw:font-cm-mono tw:text-white"/></div>
          <div><label class="tw:text-[10px] tw:text-slate-400">Fin Y</label><input type="number" step="0.1" value="${ent.y2.toFixed(2)}" data-prop-action="entity-field" data-ent-id="${ent.id}" data-field="y2" class="tw:w-full tw:px-2 tw:py-1 tw:rounded-lg tw:bg-[#14161b] tw:border tw:border-[#2f3440] tw:font-cm-mono tw:text-white"/></div>
        </div>
      `;
      metricsHTML = `
        <div class="tw:flex tw:justify-between"><span>Longitud:</span><span class="tw:font-cm-mono tw:text-cyan-300">${len.toFixed(2)}</span></div>
        <div class="tw:flex tw:justify-between"><span>Ángulo:</span><span class="tw:font-cm-mono tw:text-cyan-300">${ang.toFixed(2)}°</span></div>
      `;
    } else if (ent.type === 'rect') {
      const w = Math.abs(ent.x2 - ent.x1);
      const h = Math.abs(ent.y2 - ent.y1);
      metricsHTML = `
        <div class="tw:flex tw:justify-between"><span>Ancho × Alto:</span><span class="tw:font-cm-mono tw:text-cyan-300">${w.toFixed(2)} × ${h.toFixed(2)}</span></div>
        <div class="tw:flex tw:justify-between"><span>Área:</span><span class="tw:font-cm-mono tw:text-emerald-300">${(w * h).toFixed(2)}</span></div>
        <div class="tw:flex tw:justify-between"><span>Perímetro:</span><span class="tw:font-cm-mono tw:text-slate-300">${(2 * (w + h)).toFixed(2)}</span></div>
      `;
    } else if (ent.type === 'circle') {
      geomHTML = `
        <div class="tw:grid tw:grid-cols-2 tw:gap-2">
          <div><label class="tw:text-[10px] tw:text-slate-400">Centro X</label><input type="number" step="0.1" value="${ent.cx.toFixed(2)}" data-prop-action="entity-field" data-ent-id="${ent.id}" data-field="cx" class="tw:w-full tw:px-2 tw:py-1 tw:rounded-lg tw:bg-[#14161b] tw:border tw:border-[#2f3440] tw:font-cm-mono tw:text-white"/></div>
          <div><label class="tw:text-[10px] tw:text-slate-400">Centro Y</label><input type="number" step="0.1" value="${ent.cy.toFixed(2)}" data-prop-action="entity-field" data-ent-id="${ent.id}" data-field="cy" class="tw:w-full tw:px-2 tw:py-1 tw:rounded-lg tw:bg-[#14161b] tw:border tw:border-[#2f3440] tw:font-cm-mono tw:text-white"/></div>
          <div class="tw:col-span-2"><label class="tw:text-[10px] tw:text-slate-400">Radio</label><input type="number" step="0.1" min="0.1" value="${ent.r.toFixed(2)}" data-prop-action="entity-field" data-ent-id="${ent.id}" data-field="r" class="tw:w-full tw:px-2 tw:py-1 tw:rounded-lg tw:bg-[#14161b] tw:border tw:border-[#2f3440] tw:font-cm-mono tw:text-white"/></div>
        </div>
      `;
      metricsHTML = `
        <div class="tw:flex tw:justify-between"><span>Diámetro:</span><span class="tw:font-cm-mono tw:text-cyan-300">${(ent.r * 2).toFixed(2)}</span></div>
        <div class="tw:flex tw:justify-between"><span>Área:</span><span class="tw:font-cm-mono tw:text-emerald-300">${(Math.PI * ent.r * ent.r).toFixed(2)}</span></div>
        <div class="tw:flex tw:justify-between"><span>Circunferencia:</span><span class="tw:font-cm-mono tw:text-slate-300">${(2 * Math.PI * ent.r).toFixed(2)}</span></div>
      `;
    } else if (ent.type === 'text') {
      geomHTML = `
        <div class="tw:space-y-2">
          <div><label class="tw:text-[10px] tw:text-slate-400">Texto</label><input type="text" value="${ent.content}" data-prop-action="entity-text" data-ent-id="${ent.id}" class="tw:w-full tw:px-2 tw:py-1 tw:rounded-lg tw:bg-[#14161b] tw:border tw:border-[#2f3440] tw:text-white"/></div>
          <div><label class="tw:text-[10px] tw:text-slate-400">Altura</label><input type="number" step="1" min="2" value="${ent.height}" data-prop-action="entity-field" data-ent-id="${ent.id}" data-field="height" class="tw:w-full tw:px-2 tw:py-1 tw:rounded-lg tw:bg-[#14161b] tw:border tw:border-[#2f3440] tw:font-cm-mono tw:text-white"/></div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="tw:space-y-3">
        <div class="tw:px-2.5 tw:py-1.5 tw:rounded-xl tw:bg-[#222630] tw:border tw:border-[#303542] tw:flex tw:items-center tw:justify-between">
          <span class="tw:font-bold tw:text-white">${typeLabels[ent.type] || ent.type}</span>
          <span class="tw:text-[10px] tw:font-cm-mono tw:text-slate-400">#${ent.id.slice(-4)}</span>
        </div>

        <div>
          <label class="tw:block tw:text-[10px] tw:font-semibold tw:uppercase tw:tracking-wider tw:text-slate-400 tw:mb-1">Capa</label>
          <select data-prop-action="entity-layer" data-ent-id="${ent.id}" class="tw:w-full tw:px-2.5 tw:py-1.5 tw:rounded-xl tw:bg-[#14161b] tw:border tw:border-[#2f3440] tw:text-xs tw:text-white">
            ${layerOptions}
          </select>
        </div>

        ${geomHTML ? `<div><label class="tw:block tw:text-[10px] tw:font-semibold tw:uppercase tw:tracking-wider tw:text-slate-400 tw:mb-1">Geometría</label>${geomHTML}</div>` : ''}

        ${metricsHTML ? `<div class="tw:p-2.5 tw:rounded-xl tw:bg-[#14161b] tw:border tw:border-[#282c36] tw:space-y-1 tw:text-[11px] tw:text-slate-300">${metricsHTML}</div>` : ''}
      </div>
    `;
  }

  updateEntityField(id, field, rawVal) {
    const val = parseFloat(rawVal);
    if (isNaN(val)) return;
    const ent = this.entities.find(e => e.id === id);
    if (!ent) return;
    this.saveState();
    ent[field] = val;
    this.renderPropertiesUI();
    this.requestRender();
  }

  updateEntityText(id, val) {
    const ent = this.entities.find(e => e.id === id);
    if (!ent || !val.trim()) return;
    this.saveState();
    ent.content = val.trim();
    this.requestRender();
  }

  updateEntityLayer(id, layerId) {
    const ent = this.entities.find(e => e.id === id);
    if (!ent) return;
    this.saveState();
    ent.layerId = layerId;
    this.requestRender();
  }

  bulkChangeLayer(layerId) {
    if (!layerId) return;
    this.saveState();
    this.entities.forEach(ent => {
      if (this.selectedIds.has(ent.id)) ent.layerId = layerId;
    });
    this.renderPropertiesUI();
    this.requestRender();
  }

  // ==========================================
  // AJUSTES DE PRECISIÓN Y NAVEGACIÓN
  // ==========================================
  toggleSetting(key) {
    this.settings[key] = !this.settings[key];
    this.updateStatusButtons();
    this.requestRender();
  }

  updateStatusButtons() {
    const activeStyles = {
      cyan: 'tw:bg-cyan-500/20 tw:text-cyan-300 tw:border-cyan-500/40',
      amber: 'tw:bg-amber-500/20 tw:text-amber-300 tw:border-amber-500/40',
      emerald: 'tw:bg-emerald-500/20 tw:text-emerald-300 tw:border-emerald-500/40'
    };
    const map = {
      'toggle-grid': ['showGrid', 'cyan'],
      'toggle-grid-snap': ['gridSnap', 'amber'],
      'toggle-ortho': ['ortho', 'cyan'],
      'toggle-osnap': ['osnap', 'emerald'],
      'toggle-dyn': ['dynamicInput', 'cyan']
    };
    for (const [btnId, [key, color]] of Object.entries(map)) {
      const btn = this.el(btnId);
      if (!btn) continue;
      const active = this.settings[key];
      const dynCls = btnId === 'toggle-dyn' ? 'tw:hidden sm:tw:inline-block' : '';
      btn.className = active
        ? `tw:px-2 tw:py-0.5 tw:rounded-md tw:font-semibold tw:transition tw:border tw:cursor-pointer ${activeStyles[color]} ${dynCls}`
        : `tw:px-2 tw:py-0.5 tw:rounded-md tw:font-semibold tw:transition tw:bg-[#252830] tw:text-slate-400 tw:border tw:border-transparent tw:cursor-pointer ${dynCls}`;
    }
  }

  zoomBy(factor) {
    const w = this.canvas.width / (window.devicePixelRatio || 1);
    const h = this.canvas.height / (window.devicePixelRatio || 1);
    const centerWorld = this.screenToWorld(w / 2, h / 2);
    this.zoom = Math.min(Math.max(this.zoom * factor, 0.02), 200);
    this.panX = w / 2 - centerWorld.x * this.zoom;
    this.panY = h / 2 + centerWorld.y * this.zoom;
    this.el('zoom-level-label').textContent = `Zoom: ${Math.round(this.zoom * 100)}%`;
    this.requestRender();
  }

  zoomExtents() {
    const w = this.canvas.width / (window.devicePixelRatio || 1);
    const h = this.canvas.height / (window.devicePixelRatio || 1);

    if (this.entities.length === 0) {
      this.zoom = 1.2;
      this.panX = w * 0.25;
      this.panY = h * 0.75;
      this.requestRender();
      return;
    }

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    this.entities.forEach(ent => {
      const b = this.getEntityBoundsWorld(ent);
      minX = Math.min(minX, b.minX);
      maxX = Math.max(maxX, b.maxX);
      minY = Math.min(minY, b.minY);
      maxY = Math.max(maxY, b.maxY);
    });

    const bw = Math.max(10, maxX - minX);
    const bh = Math.max(10, maxY - minY);
    const margin = 0.78;
    this.zoom = Math.min((w * margin) / bw, (h * margin) / bh);
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    this.panX = w / 2 - cx * this.zoom;
    this.panY = h / 2 + cy * this.zoom;
    this.el('zoom-level-label').textContent = `Zoom: ${Math.round(this.zoom * 100)}%`;
    this.requestRender();
  }

  // ==========================================
  // PLANO ARQUITECTÓNICO DE EJEMPLO Y EXPORTACIÓN
  // ==========================================
  newDrawing() {
    this.saveState();
    this.entities = [];
    this.selectedIds.clear();
    this.renderPropertiesUI();
    this.zoomExtents();
    this.logCommand('Nuevo dibujo iniciado.');
  }

  loadSamplePlan(recordUndo = true) {
    if (recordUndo) this.saveState();
    this.entities = [
      // Perímetro de muros exteriores (600 x 420)
      { id: 'e1', type: 'rect', layerId: 'walls', color: 'BYLAYER', lineType: 'BYLAYER', x1: 0, y1: 0, x2: 600, y2: 420 },
      { id: 'e2', type: 'rect', layerId: 'walls', color: 'BYLAYER', lineType: 'BYLAYER', x1: 15, y1: 15, x2: 585, y2: 405 },

      // Tabique divisorio interior
      { id: 'e3', type: 'line', layerId: 'walls', color: 'BYLAYER', lineType: 'BYLAYER', x1: 360, y1: 15, x2: 360, y2: 260 },
      { id: 'e4', type: 'line', layerId: 'walls', color: 'BYLAYER', lineType: 'BYLAYER', x1: 372, y1: 15, x2: 372, y2: 260 },
      { id: 'e5', type: 'line', layerId: 'walls', color: 'BYLAYER', lineType: 'BYLAYER', x1: 360, y1: 260, x2: 372, y2: 260 },

      // Puerta de acceso principal y arco de abatimiento
      { id: 'e6', type: 'line', layerId: 'doors', color: 'BYLAYER', lineType: 'BYLAYER', x1: 60, y1: 15, x2: 60, y2: 105 },
      { id: 'e7', type: 'arc', layerId: 'doors', color: 'BYLAYER', lineType: 'BYLAYER', p1: { x: 60, y: 105 }, p2: { x: 123, y: 78 }, p3: { x: 150, y: 15 } },

      // Puerta interior habitación
      { id: 'e8', type: 'line', layerId: 'doors', color: 'BYLAYER', lineType: 'BYLAYER', x1: 372, y1: 260, x2: 452, y2: 260 },
      { id: 'e9', type: 'arc', layerId: 'doors', color: 'BYLAYER', lineType: 'BYLAYER', p1: { x: 452, y: 260 }, p2: { x: 428, y: 316 }, p3: { x: 372, y: 340 } },

      // Mobiliario: Mesa de juntas y sillas
      { id: 'e10', type: 'rect', layerId: 'furniture', color: 'BYLAYER', lineType: 'BYLAYER', x1: 100, y1: 210, x2: 260, y2: 310 },
      { id: 'e11', type: 'circle', layerId: 'furniture', color: 'BYLAYER', lineType: 'BYLAYER', cx: 140, cy: 332, r: 14 },
      { id: 'e12', type: 'circle', layerId: 'furniture', color: 'BYLAYER', lineType: 'BYLAYER', cx: 220, cy: 332, r: 14 },
      { id: 'e13', type: 'circle', layerId: 'furniture', color: 'BYLAYER', lineType: 'BYLAYER', cx: 140, cy: 188, r: 14 },
      { id: 'e14', type: 'circle', layerId: 'furniture', color: 'BYLAYER', lineType: 'BYLAYER', cx: 220, cy: 188, r: 14 },

      // Estación de trabajo despacho
      { id: 'e15', type: 'rect', layerId: 'furniture', color: 'BYLAYER', lineType: 'BYLAYER', x1: 430, y1: 60, x2: 550, y2: 130 },
      { id: 'e16', type: 'circle', layerId: 'furniture', color: 'BYLAYER', lineType: 'BYLAYER', cx: 490, cy: 155, r: 16 },

      // Ejes estructurales
      { id: 'e17', type: 'line', layerId: 'axes', color: 'BYLAYER', lineType: 'BYLAYER', x1: -25, y1: 210, x2: 625, y2: 210 },
      { id: 'e18', type: 'line', layerId: 'axes', color: 'BYLAYER', lineType: 'BYLAYER', x1: 366, y1: -25, x2: 366, y2: 445 },

      // Cotas
      { id: 'e19', type: 'dim', layerId: 'dims', color: 'BYLAYER', lineType: 'BYLAYER', x1: 0, y1: 420, x2: 600, y2: 420, offset: 35 },
      { id: 'e20', type: 'dim', layerId: 'dims', color: 'BYLAYER', lineType: 'BYLAYER', x1: 600, y1: 0, x2: 600, y2: 420, offset: -35 },
      { id: 'e21', type: 'dim', layerId: 'dims', color: 'BYLAYER', lineType: 'BYLAYER', x1: 0, y1: 0, x2: 360, y2: 0, offset: -30 },

      // Etiquetas de espacios
      { id: 'e22', type: 'text', layerId: '0', color: 'BYLAYER', lineType: 'BYLAYER', x: 115, y: 255, content: 'SALA PRINCIPAL', height: 14 },
      { id: 'e23', type: 'text', layerId: '0', color: 'BYLAYER', lineType: 'BYLAYER', x: 435, y: 90, content: 'DESPACHO', height: 13 }
    ];
    this.selectedIds.clear();
    this.renderPropertiesUI();
    setTimeout(() => this.zoomExtents(), 30);
    this.logCommand('Plano arquitectónico de ejemplo cargado.');
  }

  exportJSON() {
    const payload = JSON.stringify({ app: 'WebCAD Studio', layers: this.layers, entities: this.entities }, null, 2);
    this.downloadFile(payload, 'plano_webcad.json', 'application/json');
    this.showToast('Proyecto guardado en JSON');
  }

  exportPNG() {
    const link = document.createElement('a');
    link.download = 'plano_webcad.png';
    link.href = this.canvas.toDataURL('image/png');
    link.click();
    this.showToast('Imagen PNG exportada');
  }

  // Generador real de archivo ASCII DXF (AutoCAD Drawing Exchange Format)
  exportDXF() {
    const lines = ['0', 'SECTION', '2', 'ENTITIES'];

    const addLine = (layer, x1, y1, x2, y2) => {
      lines.push('0', 'LINE', '8', layer, '10', x1.toFixed(4), '20', y1.toFixed(4), '30', '0.0', '11', x2.toFixed(4), '21', y2.toFixed(4), '31', '0.0');
    };

    for (const ent of this.entities) {
      const lName = ent.layerId || '0';
      if (ent.type === 'line' || ent.type === 'dim') {
        addLine(lName, ent.x1, ent.y1, ent.x2, ent.y2);
      } else if (ent.type === 'rect') {
        addLine(lName, ent.x1, ent.y1, ent.x2, ent.y1);
        addLine(lName, ent.x2, ent.y1, ent.x2, ent.y2);
        addLine(lName, ent.x2, ent.y2, ent.x1, ent.y2);
        addLine(lName, ent.x1, ent.y2, ent.x1, ent.y1);
      } else if (ent.type === 'circle') {
        lines.push('0', 'CIRCLE', '8', lName, '10', ent.cx.toFixed(4), '20', ent.cy.toFixed(4), '30', '0.0', '40', ent.r.toFixed(4));
      } else if (ent.type === 'arc') {
        const arc = this.computeArcFrom3Points(ent.p1, ent.p2, ent.p3);
        if (arc) {
          let startDeg = (arc.startAngle * 180) / Math.PI;
          let endDeg = (arc.endAngle * 180) / Math.PI;
          if (!arc.ccwWorld) [startDeg, endDeg] = [endDeg, startDeg];
          lines.push('0', 'ARC', '8', lName, '10', arc.cx.toFixed(4), '20', arc.cy.toFixed(4), '30', '0.0', '40', arc.r.toFixed(4), '50', startDeg.toFixed(4), '51', endDeg.toFixed(4));
        }
      } else if (ent.type === 'polyline') {
        for (let i = 0; i < ent.points.length - 1; i++) {
          addLine(lName, ent.points[i].x, ent.points[i].y, ent.points[i + 1].x, ent.points[i + 1].y);
        }
      } else if (ent.type === 'text') {
        lines.push('0', 'TEXT', '8', lName, '10', ent.x.toFixed(4), '20', ent.y.toFixed(4), '30', '0.0', '40', ent.height.toFixed(2), '1', ent.content);
      }
    }

    lines.push('0', 'ENDSEC', '0', 'EOF');
    this.downloadFile(lines.join('\n'), 'plano_webcad.dxf', 'application/dxf');
    this.showToast('Archivo AutoCAD .DXF exportado');
  }

  downloadFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  uid() {
    return Math.random().toString(36).substring(2, 10);
  }
}
