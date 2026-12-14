<template>
  <div class="ssgg-comp-page">
    <!-- Topbar unificada -->
    <header class="ssgg-topbar no-print">
      <div class="ssgg-topbar-inner">
        <div class="tw:flex tw:items-center tw:gap-3 tw:min-w-0">
          <BackToHome />
          <span class="ssgg-pill">Guía 47 · SSGG</span>
          <h1 class="ssgg-topbar-title">Comparador de Decisiones SSGG</h1>
        </div>
        <div class="tw:flex tw:items-center tw:gap-2 tw:flex-wrap">
          <button type="button" class="ssgg-btn-ghost" @click="loadExample" title="Cargar ejemplo de la plantilla actual">
            Cargar ejemplo
          </button>
          <button type="button" class="ssgg-btn-ghost" @click="exportCsv">
            Exportar CSV
          </button>
          <button type="button" class="ssgg-btn-ghost" @click="exportJson">
            Guardar JSON
          </button>
          <button type="button" class="ssgg-btn-ghost" @click="triggerJsonImport">
            Importar JSON
          </button>
          <input
            ref="jsonInputRef"
            type="file"
            accept=".json,application/json"
            class="tw:hidden"
            @change="handleJsonImport"
          />
          <button type="button" class="ssgg-btn-ghost" @click="printPage">
            Imprimir
          </button>
          <button
            type="button"
            class="ssgg-btn-icon"
            :title="theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
            @click="toggleTheme"
          >
            {{ theme === 'dark' ? '☀️' : '🌙' }}
          </button>
        </div>
      </div>
    </header>

    <main class="ssgg-container">
      <!-- Intro / Plantilla y parámetros -->
      <section class="ssgg-card tw:mb-5">
        <div class="tw:flex tw:flex-wrap tw:items-start tw:justify-between tw:gap-4 tw:mb-4">
          <div>
            <span class="ssgg-eyebrow">Servicios Generales · Matriz de Decisión</span>
            <h2 class="ssgg-h2">Evaluación multicriterio, TCO y alertas contractuales</h2>
            <p class="ssgg-muted tw:mt-1">
              Compara ofertas de proveedores, pólizas de seguro o contratos de servicio ponderando coste total (TCO), calidad técnica y riesgos de renovación.
            </p>
          </div>
          <div class="tw:flex tw:items-center tw:gap-2 no-print">
            <button
              type="button"
              class="ssgg-btn-danger-outline"
              @click="resetAll"
            >
              {{ confirmReset ? '¿Confirmar reinicio?' : 'Reiniciar todo' }}
            </button>
          </div>
        </div>

        <div class="tw:grid tw:grid-cols-1 sm:tw:grid-cols-2 lg:tw:grid-cols-4 tw:gap-4">
          <label class="ssgg-field">
            <span class="ssgg-label">Plantilla de evaluación</span>
            <select v-model="state.tpl" class="ssgg-input" @change="onTemplateChange">
              <option value="general">Proveedores u ofertas</option>
              <option value="seguro">Pólizas de seguro</option>
              <option value="contrato">Contratos de servicio</option>
            </select>
          </label>

          <label class="ssgg-field">
            <span class="ssgg-label">Título de la decisión</span>
            <input
              v-model="state.title"
              type="text"
              class="ssgg-input"
              placeholder="Ej: Renovación limpieza sede central"
            />
          </label>

          <label class="ssgg-field">
            <span class="ssgg-label">Horizonte TCO (años)</span>
            <input
              v-model.number="state.hz"
              type="number"
              min="1"
              max="10"
              class="ssgg-input"
            />
          </label>

          <label class="ssgg-field">
            <span class="ssgg-label">Fecha inicio contrato</span>
            <input
              v-model="state.start"
              type="date"
              class="ssgg-input"
            />
          </label>
        </div>
      </section>

      <!-- KPIs rápidos / Ganador actual -->
      <section v-if="ranked.length" class="tw:grid tw:grid-cols-1 md:tw:grid-cols-3 tw:gap-4 tw:mb-5">
        <div class="ssgg-kpi ssgg-kpi-winner">
          <div class="ssgg-kpi-label">Opción mejor valorada</div>
          <div class="ssgg-kpi-value">{{ ranked[0].name }}</div>
          <div class="ssgg-kpi-sub">
            Puntuación: <strong>{{ ranked[0].score.toFixed(2) }} / 5.00</strong> · TCO {{ state.hz }}a:
            <strong>{{ formatCurrency(ranked[0].tco) }}</strong>
          </div>
        </div>
        <div class="ssgg-kpi">
          <div class="ssgg-kpi-label">Menor TCO a {{ state.hz }} años</div>
          <div class="ssgg-kpi-value">{{ lowestTcoOption.name }}</div>
          <div class="ssgg-kpi-sub">
            Total acumulado: <strong>{{ formatCurrency(lowestTcoOption.tco) }}</strong>
            <span v-if="tcoSpread > 0"> (ahorro de {{ formatCurrency(tcoSpread) }} frente a la más cara)</span>
          </div>
        </div>
        <div class="ssgg-kpi">
          <div class="ssgg-kpi-label">Alertas contractuales detectadas</div>
          <div class="ssgg-kpi-value">{{ alerts.length }}</div>
          <div class="ssgg-kpi-sub">
            {{ alerts.length === 0 ? 'Sin riesgos contractuales críticos' : 'Revisa permanencias, IPC o preavisos abajo' }}
          </div>
        </div>
      </section>

      <!-- Criterios y pesos -->
      <section class="ssgg-card tw:mb-5">
        <div class="tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3 tw:mb-4">
          <div>
            <h3 class="ssgg-h3">1. Criterios y pesos (0 a 10)</h3>
            <p class="ssgg-muted">Define qué importa más en esta adjudicación. El peso 0 desactiva el criterio.</p>
          </div>
          <button type="button" class="ssgg-btn-primary no-print" @click="addCriterion">
            + Añadir criterio
          </button>
        </div>

        <div class="tw:overflow-x-auto">
          <table class="ssgg-table">
            <thead>
              <tr>
                <th>Criterio</th>
                <th>Tipo de escala</th>
                <th style="width: 180px;">Peso (0–10)</th>
                <th class="no-print" style="width: 90px;">Acción</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(c, idx) in state.criteria" :key="c.id">
                <td>
                  <input v-model="c.name" type="text" class="ssgg-input ssgg-input-sm" />
                </td>
                <td>
                  <select v-model="c.type" class="ssgg-input ssgg-input-sm">
                    <option value="tco">Coste total (TCO auto)</option>
                    <option value="lower">Menor es mejor (ej. franquicia, plazo)</option>
                    <option value="higher">Mayor es mejor (ej. cobertura, SLA)</option>
                    <option value="score">Puntuación subjetiva (1 a 5)</option>
                  </select>
                </td>
                <td>
                  <div class="tw:flex tw:items-center tw:gap-2">
                    <input
                      v-model.number="c.w"
                      type="range"
                      min="0"
                      max="10"
                      step="1"
                      class="tw:w-full"
                    />
                    <span class="ssgg-mono ssgg-weight-badge">{{ c.w }}</span>
                  </div>
                </td>
                <td class="no-print">
                  <button
                    type="button"
                    class="ssgg-btn-xs-danger"
                    :disabled="state.criteria.length <= 1"
                    @click="removeCriterion(idx)"
                  >
                    Quitar
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Opciones / Ofertas -->
      <section class="ssgg-card tw:mb-5">
        <div class="tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3 tw:mb-4">
          <div>
            <h3 class="ssgg-h3">2. Opciones y condiciones económicas</h3>
            <p class="ssgg-muted">Introduce las condiciones de cada proveedor u oferta para calcular el TCO real y comparar.</p>
          </div>
          <button type="button" class="ssgg-btn-primary no-print" @click="addOption">
            + Añadir opción
          </button>
        </div>

        <div class="tw:grid tw:grid-cols-1 lg:tw:grid-cols-3 tw:gap-4">
          <article
            v-for="(o, oIdx) in state.options"
            :key="o.id"
            class="ssgg-option-card"
            :class="{ 'ssgg-option-winner': ranked[0] && ranked[0].id === o.id }"
          >
            <div class="tw:flex tw:items-center tw:justify-between tw:gap-2 tw:mb-3">
              <input
                v-model="o.name"
                type="text"
                class="ssgg-input ssgg-input-title"
                placeholder="Nombre del proveedor"
              />
              <button
                type="button"
                class="ssgg-btn-xs-danger no-print"
                :disabled="state.options.length <= 1"
                @click="removeOption(oIdx)"
              >
                ✕
              </button>
            </div>

            <div class="ssgg-tco-banner tw:mb-3">
              <span>TCO {{ state.hz }} años:</span>
              <strong class="ssgg-mono">{{ formatCurrency(calcTco(o)) }}</strong>
            </div>

            <div class="tw:grid tw:grid-cols-2 tw:gap-2.5 tw:mb-3">
              <label class="ssgg-field">
                <span class="ssgg-label-xs">Coste anual (€)</span>
                <input v-model.number="o.a" type="number" min="0" step="100" class="ssgg-input ssgg-input-sm" />
              </label>
              <label class="ssgg-field">
                <span class="ssgg-label-xs">Costes únicos (€)</span>
                <input v-model.number="o.u" type="number" min="0" step="50" class="ssgg-input ssgg-input-sm" />
              </label>
              <label class="ssgg-field">
                <span class="ssgg-label-xs">Subida anual (%)</span>
                <input v-model.number="o.i" type="number" min="0" max="50" step="0.5" class="ssgg-input ssgg-input-sm" />
              </label>
              <label class="ssgg-field">
                <span class="ssgg-label-xs">Duración (años)</span>
                <input v-model.number="o.d" type="number" min="0.5" max="15" step="0.5" class="ssgg-input ssgg-input-sm" />
              </label>
              <label class="ssgg-field">
                <span class="ssgg-label-xs">Preaviso (días)</span>
                <input v-model.number="o.p" type="number" min="0" max="365" step="5" class="ssgg-input ssgg-input-sm" />
              </label>
              <label class="ssgg-check-field">
                <input v-model="o.au" type="checkbox" />
                <span>Renovación auto</span>
              </label>
            </div>

            <div class="ssgg-divider" />

            <div class="tw:space-y-2">
              <div
                v-for="c in nonTcoCriteria"
                :key="c.id"
                class="tw:flex tw:items-center tw:justify-between tw:gap-2"
              >
                <span class="ssgg-label-xs tw:truncate" :title="c.name">{{ c.name }}</span>
                <input
                  v-if="c.type === 'score'"
                  v-model.number="o.v[c.id]"
                  type="number"
                  min="1"
                  max="5"
                  step="0.5"
                  class="ssgg-input ssgg-input-sm tw:w-20 tw:text-right"
                />
                <input
                  v-else
                  v-model.number="o.v[c.id]"
                  type="number"
                  step="any"
                  class="ssgg-input ssgg-input-sm tw:w-24 tw:text-right"
                />
              </div>
            </div>
          </article>
        </div>
      </section>

      <!-- Ranking y Análisis de Sensibilidad -->
      <div class="tw:grid tw:grid-cols-1 lg:tw:grid-cols-2 tw:gap-5 tw:mb-5">
        <section class="ssgg-card">
          <h3 class="ssgg-h3 tw:mb-3">3. Ranking ponderado (0 a 5)</h3>
          <div class="tw:space-y-3">
            <div
              v-for="(r, idx) in ranked"
              :key="r.id"
              class="ssgg-rank-row"
            >
              <div class="tw:flex tw:items-center tw:justify-between tw:mb-1">
                <div class="tw:flex tw:items-center tw:gap-2">
                  <span class="ssgg-rank-pos">#{{ idx + 1 }}</span>
                  <strong>{{ r.name }}</strong>
                </div>
                <span class="ssgg-mono tw:font-bold">{{ r.score.toFixed(2) }} / 5.00</span>
              </div>
              <div class="ssgg-bar-track">
                <div
                  class="ssgg-bar-fill"
                  :class="idx === 0 ? 'ssgg-bar-winner' : ''"
                  :style="{ width: `${Math.min(100, (r.score / 5) * 100)}%` }"
                />
              </div>
              <div class="ssgg-muted tw:text-xs tw:mt-1">
                TCO {{ state.hz }}a: {{ formatCurrency(r.tco) }} · Anual: {{ formatCurrency(r.a) }} · Subida: {{ r.i }}%
              </div>
            </div>
          </div>
        </section>

        <section class="ssgg-card">
          <h3 class="ssgg-h3 tw:mb-3">4. Análisis de sensibilidad</h3>
          <p class="ssgg-muted tw:mb-3">Comprueba si el ganador cambia al variar la importancia del precio.</p>
          <div class="tw:overflow-x-auto">
            <table class="ssgg-table">
              <thead>
                <tr>
                  <th>Escenario</th>
                  <th>Ganador</th>
                  <th>Puntuación</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="sc in sensitivityScenarios" :key="sc.label">
                  <td>{{ sc.label }}</td>
                  <td><strong>{{ sc.winner.name }}</strong></td>
                  <td class="ssgg-mono">{{ sc.winner.score.toFixed(2) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <!-- Alertas y Conclusión -->
      <div class="tw:grid tw:grid-cols-1 lg:tw:grid-cols-2 tw:gap-5">
        <section class="ssgg-card">
          <h3 class="ssgg-h3 tw:mb-3">5. Alertas contractuales</h3>
          <div v-if="alerts.length === 0" class="ssgg-empty-ok">
            ✅ No se han detectado alertas contractuales con los parámetros actuales.
          </div>
          <ul v-else class="tw:space-y-2">
            <li
              v-for="(al, idx) in alerts"
              :key="idx"
              class="ssgg-alert-item"
              :class="`ssgg-alert-${al.level}`"
            >
              <strong>{{ al.option }}:</strong> {{ al.text }}
            </li>
          </ul>
        </section>

        <section class="ssgg-card">
          <h3 class="ssgg-h3 tw:mb-3">6. Conclusión y acta de decisión</h3>
          <textarea
            v-model="state.concl"
            rows="5"
            class="ssgg-input"
            placeholder="Resume por qué se elige la oferta ganadora, condiciones negociadas o riesgos aceptados..."
          />
        </section>
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue';
import BackToHome from '../../components/BackToHome.vue';
import { usePageEnv } from '../../composables/usePageEnv';

usePageEnv({
  title: 'Comparador de Decisiones SSGG · Command Center',
});

const STORAGE_KEY = 'comp_ssgg_v1';

const PRESET_CRITERIA = {
  general: [
    { id: 'c_tco', name: 'Coste total (TCO)', type: 'tco', w: 8 },
    { id: 'c_cal', name: 'Calidad y solvencia técnica', type: 'score', w: 7 },
    { id: 'c_sla', name: 'Tiempo de respuesta / SLA', type: 'score', w: 6 },
    { id: 'c_flex', name: 'Flexibilidad contractual', type: 'score', w: 5 },
  ],
  seguro: [
    { id: 'c_tco', name: 'Prima total (TCO)', type: 'tco', w: 8 },
    { id: 'c_cob', name: 'Amplitud de coberturas', type: 'score', w: 9 },
    { id: 'c_fran', name: 'Franquicia (€)', type: 'lower', w: 6 },
    { id: 'c_sin', name: 'Agilidad en siniestros', type: 'score', w: 7 },
  ],
  contrato: [
    { id: 'c_tco', name: 'Coste total (TCO)', type: 'tco', w: 8 },
    { id: 'c_sla', name: 'Nivel de servicio (SLA %)', type: 'higher', w: 8 },
    { id: 'c_rep', name: 'Capacidad de respaldo / equipo', type: 'score', w: 6 },
    { id: 'c_sal', name: 'Facilidad de salida / resolución', type: 'score', w: 5 },
  ],
};

const PRESET_EXAMPLES = {
  general: {
    title: 'Comparativa servicio de mantenimiento integral',
    hz: 3,
    options: [
      { id: 'o1', name: 'Proveedor Alpha', a: 18500, u: 1200, i: 3, d: 2, p: 60, au: true, v: { c_cal: 4.5, c_sla: 4, c_flex: 3.5 } },
      { id: 'o2', name: 'Servicios Beta', a: 16800, u: 2500, i: 5.5, d: 4, p: 90, au: true, v: { c_cal: 3.5, c_sla: 3.5, c_flex: 2.5 } },
      { id: 'o3', name: 'Grupo Gamma', a: 19900, u: 0, i: 2, d: 1, p: 30, au: false, v: { c_cal: 4.5, c_sla: 4.5, c_flex: 5 } },
    ],
  },
  seguro: {
    title: 'Renovación póliza multirriesgo oficinas y almacén',
    hz: 3,
    options: [
      { id: 'o1', name: 'Aseguradora Norte', a: 6200, u: 0, i: 3, d: 1, p: 30, au: true, v: { c_cob: 4.5, c_fran: 300, c_sin: 4 } },
      { id: 'o2', name: 'Póliza Directa', a: 5400, u: 150, i: 4, d: 1, p: 60, au: true, v: { c_cob: 3.5, c_fran: 900, c_sin: 3 } },
      { id: 'o3', name: 'Mutua Global', a: 6900, u: 0, i: 2, d: 2, p: 30, au: false, v: { c_cob: 5, c_fran: 150, c_sin: 4.5 } },
    ],
  },
  contrato: {
    title: 'Contrato anual de limpieza y gestión de residuos',
    hz: 3,
    options: [
      { id: 'o1', name: 'Limpiezas Sol', a: 24000, u: 800, i: 3.5, d: 2, p: 60, au: true, v: { c_sla: 97, c_rep: 4, c_sal: 3.5 } },
      { id: 'o2', name: 'EcoClean Ibérica', a: 22500, u: 0, i: 6, d: 3, p: 90, au: true, v: { c_sla: 94, c_rep: 3.5, c_sal: 2.5 } },
      { id: 'o3', name: 'Facility Pro', a: 25800, u: 0, i: 2, d: 1, p: 30, au: false, v: { c_sla: 99, c_rep: 4.5, c_sal: 4.5 } },
    ],
  },
};

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function buildDefaultState(tpl = 'general') {
  const ex = PRESET_EXAMPLES[tpl] || PRESET_EXAMPLES.general;
  return {
    tpl,
    title: ex.title,
    hz: ex.hz,
    start: todayIso(),
    criteria: clone(PRESET_CRITERIA[tpl] || PRESET_CRITERIA.general),
    options: clone(ex.options),
    concl: '',
  };
}

const state = reactive(buildDefaultState('general'));
const theme = ref('dark');
const confirmReset = ref(false);
const jsonInputRef = ref(null);
let resetTimer = null;

onMounted(() => {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  theme.value = current === 'light' ? 'light' : 'dark';
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.criteria) && Array.isArray(parsed.options)) {
        Object.assign(state, parsed);
      }
    }
  } catch {
    // Ignorar almacenamiento corrupto
  }
});

watch(
  state,
  (val) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(val));
    } catch {
      // Ignorar errores de cuota
    }
  },
  { deep: true }
);

function toggleTheme() {
  const next = theme.value === 'dark' ? 'light' : 'dark';
  theme.value = next;
  document.documentElement.setAttribute('data-theme', next);
  document.documentElement.classList.toggle('dark', next === 'dark');
  localStorage.setItem('cm-theme', next);
  localStorage.setItem('cm-index-theme', next);
}

function onTemplateChange() {
  loadExample();
}

function loadExample() {
  const fresh = buildDefaultState(state.tpl);
  Object.assign(state, fresh);
}

function resetAll() {
  if (!confirmReset.value) {
    confirmReset.value = true;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      confirmReset.value = false;
    }, 3000);
    return;
  }
  confirmReset.value = false;
  clearTimeout(resetTimer);
  const fresh = buildDefaultState('general');
  Object.assign(state, fresh);
}

function addCriterion() {
  const id = `c_${Date.now()}`;
  state.criteria.push({ id, name: 'Nuevo criterio', type: 'score', w: 5 });
  state.options.forEach((o) => {
    if (!o.v) o.v = {};
    o.v[id] = 3;
  });
}

function removeCriterion(idx) {
  if (state.criteria.length <= 1) return;
  const [removed] = state.criteria.splice(idx, 1);
  if (removed) {
    state.options.forEach((o) => {
      if (o.v && removed.id in o.v) delete o.v[removed.id];
    });
  }
}

function addOption() {
  const id = `o_${Date.now()}`;
  const v = {};
  state.criteria.forEach((c) => {
    if (c.type !== 'tco') v[c.id] = c.type === 'score' ? 3 : 0;
  });
  state.options.push({
    id,
    name: `Opción ${state.options.length + 1}`,
    a: 10000,
    u: 0,
    i: 2,
    d: 1,
    p: 30,
    au: false,
    v,
  });
}

function removeOption(idx) {
  if (state.options.length <= 1) return;
  state.options.splice(idx, 1);
}

const nonTcoCriteria = computed(() => state.criteria.filter((c) => c.type !== 'tco'));

function calcTco(o) {
  const years = Math.max(1, Number(state.hz) || 1);
  const annual = Number(o.a) || 0;
  const once = Number(o.u) || 0;
  const inc = (Number(o.i) || 0) / 100;
  let total = once;
  for (let y = 0; y < years; y += 1) {
    total += annual * Math.pow(1 + inc, y);
  }
  return total;
}

function computeScores(weightList) {
  const tcos = state.options.map((o) => calcTco(o));
  const minTco = Math.min(...tcos);

  const bounds = {};
  state.criteria.forEach((c) => {
    if (c.type === 'higher' || c.type === 'lower') {
      const vals = state.options.map((o) => Number(o.v?.[c.id] ?? 0));
      bounds[c.id] = { mn: Math.min(...vals), mx: Math.max(...vals) };
    }
  });

  const totalWeight = weightList.reduce((acc, w) => acc + Math.max(0, Number(w) || 0), 0) || 1;

  return state.options
    .map((o, oIdx) => {
      let weightedSum = 0;
      state.criteria.forEach((c, cIdx) => {
        const w = Math.max(0, Number(weightList[cIdx]) || 0);
        if (w === 0) return;

        let s = 0;
        if (c.type === 'tco') {
          const val = tcos[oIdx];
          if (val <= 0 && minTco <= 0) s = 5;
          else if (val <= 0) s = 5;
          else s = Math.min(5, (5 * minTco) / val);
        } else if (c.type === 'score') {
          s = Math.max(0, Math.min(5, Number(o.v?.[c.id] ?? 0)));
        } else {
          const val = Number(o.v?.[c.id] ?? 0);
          const { mn, mx } = bounds[c.id];
          if (mx === mn) {
            s = 5;
          } else if (c.type === 'higher') {
            s = 1 + (4 * (val - mn)) / (mx - mn);
          } else {
            s = 1 + (4 * (mx - val)) / (mx - mn);
          }
        }
        weightedSum += s * w;
      });

      return {
        ...o,
        tco: tcos[oIdx],
        score: weightedSum / totalWeight,
      };
    })
    .sort((a, b) => b.score - a.score);
}

const ranked = computed(() => computeScores(state.criteria.map((c) => c.w)));

const lowestTcoOption = computed(() => {
  if (!ranked.value.length) return { name: '-', tco: 0 };
  return [...ranked.value].sort((a, b) => a.tco - b.tco)[0];
});

const tcoSpread = computed(() => {
  if (ranked.value.length < 2) return 0;
  const tcos = ranked.value.map((r) => r.tco);
  return Math.max(...tcos) - Math.min(...tcos);
});

const sensitivityScenarios = computed(() => {
  const baseWeights = state.criteria.map((c) => c.w);
  const equalWeights = state.criteria.map(() => 5);
  const priceDoubleWeights = state.criteria.map((c) => (c.type === 'tco' ? c.w * 2 : c.w));
  const priceOnlyWeights = state.criteria.map((c) => (c.type === 'tco' ? 10 : 0));

  const scenarios = [
    { label: 'Tus pesos actuales', weights: baseWeights },
    { label: 'Todos los criterios con el mismo peso', weights: equalWeights },
    { label: 'El precio (TCO) pesa el doble', weights: priceDoubleWeights },
    { label: 'Solo cuenta el precio (TCO)', weights: priceOnlyWeights },
  ];

  return scenarios.map((sc) => {
    const res = computeScores(sc.weights);
    return { label: sc.label, winner: res[0] || { name: '-', score: 0 } };
  });
});

function addYearsMonthsDays(isoDate, yearsFloat, subtractDays = 0) {
  if (!isoDate) return null;
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3) return null;
  const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  const wholeYears = Math.floor(yearsFloat);
  const extraMonths = Math.round((yearsFloat - wholeYears) * 12);
  dt.setUTCFullYear(dt.getUTCFullYear() + wholeYears);
  dt.setUTCMonth(dt.getUTCMonth() + extraMonths);
  dt.setUTCDate(dt.getUTCDate() - subtractDays);
  return dt.toISOString().slice(0, 10);
}

const alerts = computed(() => {
  const list = [];
  const hz = Number(state.hz) || 1;
  state.options.forEach((o) => {
    if (o.au && o.p > 0) {
      const limit = addYearsMonthsDays(state.start, Number(o.d) || 1, Number(o.p) || 0);
      list.push({
        option: o.name,
        level: 'warn',
        text: `Renovación automática activa con preaviso de ${o.p} días${limit ? ` (fecha límite estimada: ${limit})` : ''}.`,
      });
    }
    if (Number(o.d) > hz) {
      list.push({
        option: o.name,
        level: 'danger',
        text: `La duración del contrato (${o.d} años) supera tu horizonte de análisis (${hz} años).`,
      });
    }
    if (Number(o.i) >= 5) {
      list.push({
        option: o.name,
        level: 'danger',
        text: `Subida anual elevada (${o.i}%). Negociar tope de revisión o IPC.`,
      });
    }
    if (Number(o.u) > 0) {
      list.push({
        option: o.name,
        level: 'info',
        text: `Incluye costes únicos iniciales de ${formatCurrency(o.u)}.`,
      });
    }
  });
  return list;
});

function formatCurrency(val) {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val || 0);
}

function exportCsv() {
  const sep = ';';
  const headers = ['Opcion', 'Puntuacion_5', `TCO_${state.hz}a`, 'Anual', 'Unicos', 'Subida_%', 'Duracion_a', 'Preaviso_d', 'Renov_Auto'];
  const rows = ranked.value.map((r) => [
    `"${String(r.name).replace(/"/g, '""')}"`,
    r.score.toFixed(2),
    Math.round(r.tco),
    r.a,
    r.u,
    r.i,
    r.d,
    r.p,
    r.au ? 'SI' : 'NO',
  ]);
  const csv = '\ufeff' + [headers.join(sep), ...rows.map((r) => r.join(sep))].join('\n');
  downloadBlob(csv, 'comparador-ssgg.csv', 'text/csv;charset=utf-8;');
}

function exportJson() {
  downloadBlob(JSON.stringify(state, null, 2), 'comparador-ssgg.json', 'application/json');
}

function triggerJsonImport() {
  jsonInputRef.value?.click();
}

function handleJsonImport(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ''));
      if (parsed && Array.isArray(parsed.criteria) && Array.isArray(parsed.options)) {
        Object.assign(state, parsed);
      }
    } catch {
      // Ignorar JSON inválido
    }
    e.target.value = '';
  };
  reader.readAsText(file);
}

function downloadBlob(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function printPage() {
  window.print();
}
</script>

<style scoped>
.ssgg-comp-page {
  min-height: 100vh;
  background: var(--cm-bg);
  color: var(--cm-text);
  font-family: 'Manrope', system-ui, sans-serif;
  padding-bottom: 4rem;
}

.ssgg-topbar {
  position: sticky;
  top: 0;
  z-index: 40;
  background: color-mix(in srgb, var(--cm-bg) 88%, transparent);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--cm-border-soft);
}

.ssgg-topbar-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0.75rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.ssgg-topbar-title {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-size: 1.05rem;
  font-weight: 700;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ssgg-pill {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  background: rgba(16, 185, 129, 0.14);
  color: #10b981;
  border: 1px solid rgba(16, 185, 129, 0.28);
  white-space: nowrap;
}

.ssgg-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 1.5rem 1.25rem 0;
}

.ssgg-card {
  background: var(--cm-bg-card);
  border: 1px solid var(--cm-border);
  border-radius: 16px;
  padding: 1.25rem;
}

.ssgg-eyebrow {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #10b981;
  font-weight: 600;
}

.ssgg-h2 {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-size: 1.45rem;
  font-weight: 700;
  margin: 0.2rem 0 0;
}

.ssgg-h3 {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-size: 1.1rem;
  font-weight: 700;
  margin: 0;
}

.ssgg-muted {
  color: var(--cm-dim);
  font-size: 0.88rem;
}

.ssgg-mono {
  font-family: 'JetBrains Mono', monospace;
}

.ssgg-field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.ssgg-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--cm-dim);
}

.ssgg-label-xs {
  font-size: 0.75rem;
  color: var(--cm-dim);
}

.ssgg-input {
  width: 100%;
  background: var(--cm-bg-elev);
  color: var(--cm-text);
  border: 1px solid var(--cm-border);
  border-radius: 10px;
  padding: 0.5rem 0.7rem;
  font-size: 0.88rem;
  outline: none;
}

.ssgg-input:focus {
  border-color: #10b981;
}

.ssgg-input-sm {
  padding: 0.35rem 0.55rem;
  font-size: 0.82rem;
}

.ssgg-input-title {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 700;
  font-size: 1rem;
}

.ssgg-check-field {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8rem;
  color: var(--cm-text);
  padding-top: 1.25rem;
  cursor: pointer;
}

.ssgg-kpi {
  background: var(--cm-bg-card);
  border: 1px solid var(--cm-border);
  border-radius: 14px;
  padding: 1rem 1.15rem;
}

.ssgg-kpi-winner {
  border-color: rgba(16, 185, 129, 0.5);
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), var(--cm-bg-card));
}

.ssgg-kpi-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--cm-dim);
  font-weight: 600;
}

.ssgg-kpi-value {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-size: 1.35rem;
  font-weight: 700;
  margin: 0.25rem 0;
}

.ssgg-kpi-sub {
  font-size: 0.82rem;
  color: var(--cm-dim);
}

.ssgg-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.86rem;
}

.ssgg-table th,
.ssgg-table td {
  text-align: left;
  padding: 0.55rem 0.65rem;
  border-bottom: 1px solid var(--cm-border-soft);
}

.ssgg-table th {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--cm-dim);
}

.ssgg-weight-badge {
  min-width: 1.8rem;
  text-align: center;
  font-weight: 700;
  font-size: 0.85rem;
}

.ssgg-option-card {
  background: var(--cm-bg-elev);
  border: 1px solid var(--cm-border);
  border-radius: 14px;
  padding: 1rem;
}

.ssgg-option-winner {
  border-color: rgba(16, 185, 129, 0.55);
  box-shadow: 0 0 0 1px rgba(16, 185, 129, 0.25);
}

.ssgg-tco-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 0.75rem;
  border-radius: 10px;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.25);
  font-size: 0.85rem;
}

.ssgg-divider {
  height: 1px;
  background: var(--cm-border-soft);
  margin: 0.75rem 0;
}

.ssgg-rank-row {
  padding: 0.65rem 0.8rem;
  border-radius: 12px;
  background: var(--cm-bg-elev);
  border: 1px solid var(--cm-border-soft);
}

.ssgg-rank-pos {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.15rem 0.45rem;
  border-radius: 6px;
  background: var(--cm-bg-card);
  border: 1px solid var(--cm-border);
}

.ssgg-bar-track {
  height: 8px;
  border-radius: 999px;
  background: var(--cm-border-soft);
  overflow: hidden;
}

.ssgg-bar-fill {
  height: 100%;
  border-radius: 999px;
  background: #64748b;
  transition: width 0.25s ease;
}

.ssgg-bar-winner {
  background: #10b981;
}

.ssgg-empty-ok {
  padding: 0.9rem 1rem;
  border-radius: 12px;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.25);
  font-size: 0.88rem;
}

.ssgg-alert-item {
  padding: 0.65rem 0.85rem;
  border-radius: 10px;
  font-size: 0.85rem;
  border-left: 3px solid;
  background: var(--cm-bg-elev);
}

.ssgg-alert-danger {
  border-color: #ef4444;
}

.ssgg-alert-warn {
  border-color: #f59e0b;
}

.ssgg-alert-info {
  border-color: #3b82f6;
}

.ssgg-btn-primary,
.ssgg-btn-ghost,
.ssgg-btn-icon,
.ssgg-btn-danger-outline,
.ssgg-btn-xs-danger {
  border-radius: 9px;
  font-weight: 600;
  font-size: 0.82rem;
  cursor: pointer;
  transition: all 0.15s ease;
  border: 1px solid transparent;
}

.ssgg-btn-primary {
  background: #10b981;
  color: #052e16;
  padding: 0.45rem 0.85rem;
}

.ssgg-btn-primary:hover {
  filter: brightness(1.08);
}

.ssgg-btn-ghost {
  background: var(--cm-bg-elev);
  color: var(--cm-text);
  border-color: var(--cm-border);
  padding: 0.4rem 0.75rem;
}

.ssgg-btn-ghost:hover {
  border-color: #10b981;
}

.ssgg-btn-icon {
  background: var(--cm-bg-elev);
  color: var(--cm-text);
  border-color: var(--cm-border);
  padding: 0.4rem 0.65rem;
}

.ssgg-btn-danger-outline {
  background: transparent;
  color: #ef4444;
  border-color: rgba(239, 68, 68, 0.4);
  padding: 0.4rem 0.75rem;
}

.ssgg-btn-xs-danger {
  background: rgba(239, 68, 68, 0.12);
  color: #ef4444;
  padding: 0.25rem 0.55rem;
  font-size: 0.76rem;
}

.ssgg-btn-xs-danger:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

@media print {
  .no-print {
    display: none !important;
  }
  .ssgg-comp-page {
    background: #fff;
    color: #000;
  }
}
</style>
