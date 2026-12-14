<template>
  <div class="ssgg-venc-page">
    <!-- Topbar unificada -->
    <header class="ssgg-topbar no-print">
      <div class="ssgg-topbar-inner">
        <div class="tw:flex tw:items-center tw:gap-3 tw:min-w-0">
          <BackToHome />
          <span class="ssgg-pill">Guía 48 · SSGG</span>
          <h1 class="ssgg-topbar-title">Panel de Vencimientos SSGG</h1>
        </div>
        <div class="tw:flex tw:items-center tw:gap-2 tw:flex-wrap">
          <button type="button" class="ssgg-btn-ghost" @click="loadSamples">
            Cargar ejemplo
          </button>
          <button type="button" class="ssgg-btn-ghost" @click="exportCsv">
            Exportar CSV
          </button>
          <button type="button" class="ssgg-btn-ghost" @click="triggerCsvImport">
            Importar CSV
          </button>
          <input
            ref="csvInputRef"
            type="file"
            accept=".csv,text/csv"
            class="tw:hidden"
            @change="handleCsvImport"
          />
          <button type="button" class="ssgg-btn-ghost" @click="printPage">
            Imprimir
          </button>
          <button type="button" class="ssgg-btn-danger-outline" @click="clearAll">
            {{ confirmClear ? '¿Vaciar todo?' : 'Vaciar todo' }}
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
      <!-- KPIs filtrables por estado -->
      <section class="tw:grid tw:grid-cols-2 lg:tw:grid-cols-4 tw:gap-4 tw:mb-5">
        <button
          type="button"
          class="ssgg-kpi-btn"
          :class="{ 'ssgg-kpi-active': filterStatus === '' }"
          @click="filterStatus = ''"
        >
          <span class="ssgg-kpi-label">Total registros</span>
          <span class="ssgg-kpi-num">{{ items.length }}</span>
          <span class="ssgg-kpi-sub">Ver todos</span>
        </button>

        <button
          type="button"
          class="ssgg-kpi-btn ssgg-kpi-r"
          :class="{ 'ssgg-kpi-active': filterStatus === 'r' }"
          @click="filterStatus = filterStatus === 'r' ? '' : 'r'"
        >
          <span class="ssgg-kpi-label">Vencidos</span>
          <span class="ssgg-kpi-num">{{ counts.r }}</span>
          <span class="ssgg-kpi-sub">Requieren acción</span>
        </button>

        <button
          type="button"
          class="ssgg-kpi-btn ssgg-kpi-o"
          :class="{ 'ssgg-kpi-active': filterStatus === 'o' }"
          @click="filterStatus = filterStatus === 'o' ? '' : 'o'"
        >
          <span class="ssgg-kpi-label">Próximos</span>
          <span class="ssgg-kpi-num">{{ counts.o }}</span>
          <span class="ssgg-kpi-sub">Dentro de preaviso</span>
        </button>

        <button
          type="button"
          class="ssgg-kpi-btn ssgg-kpi-g"
          :class="{ 'ssgg-kpi-active': filterStatus === 'g' }"
          @click="filterStatus = filterStatus === 'g' ? '' : 'g'"
        >
          <span class="ssgg-kpi-label">En plazo</span>
          <span class="ssgg-kpi-num">{{ counts.g }}</span>
          <span class="ssgg-kpi-sub">Al día</span>
        </button>
      </section>

      <!-- Formulario de alta / edición -->
      <section class="ssgg-card tw:mb-5 no-print">
        <div class="tw:flex tw:items-center tw:justify-between tw:gap-2 tw:mb-3">
          <h2 class="ssgg-h3">{{ editingId ? 'Editar vencimiento' : 'Nuevo vencimiento' }}</h2>
          <button v-if="editingId" type="button" class="ssgg-btn-ghost" @click="cancelEdit">
            Cancelar edición
          </button>
        </div>

        <form class="tw:grid tw:grid-cols-1 sm:tw:grid-cols-2 lg:tw:grid-cols-4 tw:gap-3" @submit.prevent="saveForm">
          <label class="ssgg-field">
            <span class="ssgg-label">Categoría</span>
            <select v-model="form.cat" class="ssgg-input" required>
              <option v-for="cat in CATEGORIES" :key="cat" :value="cat">{{ cat }}</option>
            </select>
          </label>

          <label class="ssgg-field">
            <span class="ssgg-label">Elemento / Obligación *</span>
            <input v-model.trim="form.name" type="text" class="ssgg-input" placeholder="Ej: ITV Furgoneta 4821-KLM" required />
          </label>

          <label class="ssgg-field">
            <span class="ssgg-label">Responsable</span>
            <input v-model.trim="form.resp" type="text" class="ssgg-input" placeholder="Nombre o área" />
          </label>

          <label class="ssgg-field">
            <span class="ssgg-label">Proveedor / Entidad</span>
            <input v-model.trim="form.prov" type="text" class="ssgg-input" placeholder="Empresa o organismo" />
          </label>

          <label class="ssgg-field">
            <span class="ssgg-label">Fecha de vencimiento *</span>
            <input v-model="form.date" type="date" class="ssgg-input" required />
          </label>

          <label class="ssgg-field">
            <span class="ssgg-label">Aviso previo (días)</span>
            <input v-model.number="form.warn" type="number" min="0" max="365" class="ssgg-input" />
          </label>

          <label class="ssgg-field">
            <span class="ssgg-label">Periodicidad (meses)</span>
            <input v-model.number="form.per" type="number" min="0" max="120" class="ssgg-input" />
          </label>

          <label class="ssgg-field">
            <span class="ssgg-label">Notas</span>
            <input v-model.trim="form.notes" type="text" class="ssgg-input" placeholder="Nº póliza, contacto, observaciones" />
          </label>

          <div class="sm:tw:col-span-2 lg:tw:col-span-4 tw:flex tw:justify-end tw:pt-1">
            <button type="submit" class="ssgg-btn-primary">
              {{ editingId ? 'Guardar cambios' : '+ Añadir vencimiento' }}
            </button>
          </div>
        </form>
      </section>

      <!-- Filtros y tabla -->
      <section class="ssgg-card">
        <div class="tw:grid tw:grid-cols-1 sm:tw:grid-cols-3 tw:gap-3 tw:mb-4 no-print">
          <input
            v-model.trim="searchQuery"
            type="search"
            class="ssgg-input"
            placeholder="Buscar por elemento, responsable, proveedor o notas..."
          />
          <select v-model="filterCategory" class="ssgg-input">
            <option value="">Todas las categorías</option>
            <option v-for="cat in availableCategories" :key="cat" :value="cat">{{ cat }}</option>
          </select>
          <select v-model="filterStatus" class="ssgg-input">
            <option value="">Todos los estados</option>
            <option value="r">Vencidos</option>
            <option value="o">Próximos</option>
            <option value="g">En plazo</option>
          </select>
        </div>

        <div v-if="filteredItems.length === 0" class="ssgg-empty">
          No hay vencimientos que coincidan con los filtros actuales. Puedes añadir uno arriba o pulsar <strong>Cargar ejemplo</strong>.
        </div>

        <div v-else class="tw:overflow-x-auto">
          <table class="ssgg-table">
            <thead>
              <tr>
                <th>Estado</th>
                <th>Vencimiento</th>
                <th>Categoría</th>
                <th>Elemento</th>
                <th>Responsable / Proveedor</th>
                <th>Periodicidad</th>
                <th class="no-print">Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in filteredItems" :key="item.id">
                <td>
                  <span class="ssgg-status-badge" :class="`ssgg-badge-${item.status}`">
                    {{ statusLabel(item.status, item.days) }}
                  </span>
                </td>
                <td class="ssgg-mono tw:whitespace-nowrap">{{ item.date }}</td>
                <td>{{ item.cat }}</td>
                <td>
                  <div class="tw:font-semibold">{{ item.name }}</div>
                  <div v-if="item.notes" class="ssgg-muted tw:text-xs">{{ item.notes }}</div>
                </td>
                <td>
                  <div>{{ item.resp || '—' }}</div>
                  <div v-if="item.prov" class="ssgg-muted tw:text-xs">{{ item.prov }}</div>
                </td>
                <td class="ssgg-mono">{{ item.per > 0 ? `${item.per}m` : 'Único' }}</td>
                <td class="no-print">
                  <div class="tw:flex tw:items-center tw:gap-1.5">
                    <button
                      v-if="item.per > 0"
                      type="button"
                      class="ssgg-btn-xs-ok"
                      title="Avanzar fecha según periodicidad"
                      @click="renewItem(item.id)"
                    >
                      Renovar
                    </button>
                    <button type="button" class="ssgg-btn-xs" @click="startEdit(item)">
                      Editar
                    </button>
                    <button type="button" class="ssgg-btn-xs-danger" @click="deleteItem(item.id)">
                      {{ pendingDeleteId === item.id ? '¿Seguro?' : 'Borrar' }}
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue';
import BackToHome from '../../components/BackToHome.vue';
import { usePageEnv } from '../../composables/usePageEnv';

usePageEnv({
  title: 'Panel de Vencimientos SSGG · Command Center',
});

const STORAGE_KEY = 'ssgg_vencimientos_v1';

const CATEGORIES = [
  'Flota',
  'Edificio e instalaciones',
  'Seguridad y emergencias',
  'Seguros',
  'Contratos y proveedores',
  'Licencias y permisos',
  'Limpieza',
  'Otros',
];

const items = ref([]);
const theme = ref('dark');
const searchQuery = ref('');
const filterCategory = ref('');
const filterStatus = ref('');
const editingId = ref(null);
const pendingDeleteId = ref(null);
const confirmClear = ref(false);
const csvInputRef = ref(null);

let deleteTimer = null;
let clearTimer = null;

const form = reactive({
  cat: CATEGORIES[0],
  name: '',
  resp: '',
  prov: '',
  date: todayIso(),
  warn: 30,
  per: 12,
  notes: '',
});

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function addDaysIso(offsetDays) {
  const now = new Date();
  const utc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + offsetDays);
  return new Date(utc).toISOString().slice(0, 10);
}

function buildSampleItems() {
  return [
    { id: 's1', cat: 'Flota', name: 'ITV Furgoneta 4821-KLM', resp: 'Logística', prov: 'ITV Sur', date: addDaysIso(-4), warn: 30, per: 12, notes: 'Pasar revisión urgente' },
    { id: 's2', cat: 'Seguridad y emergencias', name: 'Revisión extintores y BIEs', resp: 'PRL / SSGG', prov: 'ExtinSegur', date: addDaysIso(12), warn: 30, per: 12, notes: 'Edificio central y nave B' },
    { id: 's3', cat: 'Seguros', name: 'Póliza Responsabilidad Civil', resp: 'Finanzas / SSGG', prov: 'Aseguradora Norte', date: addDaysIso(25), warn: 45, per: 12, notes: 'Preaviso de 30 días' },
    { id: 's4', cat: 'Edificio e instalaciones', name: 'Mantenimiento climatización (RITE)', resp: 'Mantenimiento', prov: 'ClimaPro', date: addDaysIso(42), warn: 30, per: 6, notes: 'Cambio filtros y revisión' },
    { id: 's5', cat: 'Contratos y proveedores', name: 'Contrato servicio de limpieza', resp: 'SSGG', prov: 'Limpiezas Sol', date: addDaysIso(75), warn: 60, per: 12, notes: 'Valorar IPC antes de renovar' },
    { id: 's6', cat: 'Licencias y permisos', name: 'Licencia actividad almacén', resp: 'Legal / SSGG', prov: 'Ayuntamiento', date: addDaysIso(140), warn: 60, per: 24, notes: 'Tasa municipal anual' },
    { id: 's7', cat: 'Limpieza', name: 'Desinfección y control de plagas (DDD)', resp: 'SSGG', prov: 'BioControl', date: addDaysIso(18), warn: 20, per: 3, notes: 'Certificado trimestral' },
    { id: 's8', cat: 'Flota', name: 'Seguro flota vehículos comerciales', resp: 'Logística', prov: 'Mutua Global', date: addDaysIso(95), warn: 45, per: 12, notes: '6 vehículos incluidos' },
  ];
}

onMounted(() => {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  theme.value = current === 'light' ? 'light' : 'dark';
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        items.value = parsed;
        return;
      }
    }
  } catch {
    // Ignorar error
  }
  items.value = buildSampleItems();
});

watch(
  items,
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

function calcDaysAndStatus(item) {
  const now = new Date();
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const parts = String(item.date || '').split('-').map(Number);
  if (parts.length !== 3) return { days: 0, status: 'g' };
  const targetUtc = Date.UTC(parts[0], parts[1] - 1, parts[2]);
  const days = Math.round((targetUtc - todayUtc) / 86400000);
  const warn = Number(item.warn ?? 30);
  const status = days < 0 ? 'r' : days <= warn ? 'o' : 'g';
  return { days, status };
}

const enrichedItems = computed(() =>
  items.value
    .map((it) => {
      const { days, status } = calcDaysAndStatus(it);
      return { ...it, days, status };
    })
    .sort((a, b) => String(a.date).localeCompare(String(b.date)))
);

const counts = computed(() => {
  const c = { r: 0, o: 0, g: 0 };
  enrichedItems.value.forEach((it) => {
    if (it.status in c) c[it.status] += 1;
  });
  return c;
});

const availableCategories = computed(() => {
  const set = new Set(items.value.map((i) => i.cat).filter(Boolean));
  return [...set].sort();
});

const filteredItems = computed(() => {
  const q = searchQuery.value.toLowerCase();
  return enrichedItems.value.filter((it) => {
    if (filterCategory.value && it.cat !== filterCategory.value) return false;
    if (filterStatus.value && it.status !== filterStatus.value) return false;
    if (q) {
      const hay = `${it.name} ${it.resp} ${it.prov} ${it.notes}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
});

function statusLabel(status, days) {
  if (status === 'r') return `Vencido (${Math.abs(days)}d)`;
  if (status === 'o') return days === 0 ? 'Hoy' : `En ${days}d`;
  return `En ${days}d`;
}

function saveForm() {
  if (!form.name || !form.date) return;
  const payload = {
    id: editingId.value || `v_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    cat: form.cat,
    name: form.name,
    resp: form.resp,
    prov: form.prov,
    date: form.date,
    warn: Math.max(0, Number(form.warn) || 0),
    per: Math.max(0, Number(form.per) || 0),
    notes: form.notes,
  };
  if (editingId.value) {
    const idx = items.value.findIndex((i) => i.id === editingId.value);
    if (idx !== -1) items.value[idx] = payload;
  } else {
    items.value.push(payload);
  }
  cancelEdit();
}

function startEdit(item) {
  editingId.value = item.id;
  form.cat = item.cat;
  form.name = item.name;
  form.resp = item.resp;
  form.prov = item.prov;
  form.date = item.date;
  form.warn = item.warn;
  form.per = item.per;
  form.notes = item.notes;
}

function cancelEdit() {
  editingId.value = null;
  form.cat = CATEGORIES[0];
  form.name = '';
  form.resp = '';
  form.prov = '';
  form.date = todayIso();
  form.warn = 30;
  form.per = 12;
  form.notes = '';
}

function renewItem(id) {
  const idx = items.value.findIndex((i) => i.id === id);
  if (idx === -1) return;
  const item = items.value[idx];
  const per = Number(item.per) || 0;
  if (per <= 0) return;

  const [y, m, d] = item.date.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1 + per, 1));
  const lastDay = new Date(Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth() + 1, 0)).getUTCDate();
  dt.setUTCDate(Math.min(d, lastDay));
  items.value[idx] = { ...item, date: dt.toISOString().slice(0, 10) };
}

function deleteItem(id) {
  if (pendingDeleteId.value !== id) {
    pendingDeleteId.value = id;
    clearTimeout(deleteTimer);
    deleteTimer = setTimeout(() => {
      pendingDeleteId.value = null;
    }, 3000);
    return;
  }
  pendingDeleteId.value = null;
  clearTimeout(deleteTimer);
  items.value = items.value.filter((i) => i.id !== id);
}

function loadSamples() {
  items.value = buildSampleItems();
}

function clearAll() {
  if (!confirmClear.value) {
    confirmClear.value = true;
    clearTimeout(clearTimer);
    clearTimer = setTimeout(() => {
      confirmClear.value = false;
    }, 3000);
    return;
  }
  confirmClear.value = false;
  clearTimeout(clearTimer);
  items.value = [];
}

function exportCsv() {
  const sep = ';';
  const headers = ['Categoria', 'Elemento', 'Responsable', 'Proveedor', 'Vencimiento', 'Aviso_dias', 'Periodicidad_meses', 'Notas'];
  const esc = (v) => `"${String(v || '').replace(/"/g, '""')}"`;
  const rows = enrichedItems.value.map((it) => [
    esc(it.cat),
    esc(it.name),
    esc(it.resp),
    esc(it.prov),
    it.date,
    it.warn,
    it.per,
    esc(it.notes),
  ]);
  const csv = '\ufeff' + [headers.join(sep), ...rows.map((r) => r.join(sep))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'vencimientos-ssgg.csv';
  a.click();
  URL.revokeObjectURL(url);
}

function triggerCsvImport() {
  csvInputRef.value?.click();
}

function handleCsvImport(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const text = String(reader.result || '').replace(/^\ufeff/, '');
    const lines = text.split(/\r?\n/).filter((l) => l.trim());
    if (lines.length < 2) {
      e.target.value = '';
      return;
    }
    const sep = lines[0].includes(';') ? ';' : ',';
    const imported = [];
    for (let i = 1; i < lines.length; i += 1) {
      const cols = lines[i].split(sep).map((c) => c.replace(/^"|"$/g, '').replace(/""/g, '"').trim());
      if (cols.length < 5 || !/^\d{4}-\d{2}-\d{2}$/.test(cols[4])) continue;
      imported.push({
        id: `imp_${Date.now()}_${i}`,
        cat: cols[0] || 'Otros',
        name: cols[1] || 'Sin nombre',
        resp: cols[2] || '',
        prov: cols[3] || '',
        date: cols[4],
        warn: Math.max(0, Number(cols[5]) || 30),
        per: Math.max(0, Number(cols[6]) || 12),
        notes: cols[7] || '',
      });
    }
    if (imported.length) {
      items.value = [...items.value, ...imported];
    }
    e.target.value = '';
  };
  reader.readAsText(file);
}

function printPage() {
  window.print();
}
</script>

<style scoped>
.ssgg-venc-page {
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

.ssgg-h3 {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-size: 1.1rem;
  font-weight: 700;
  margin: 0;
}

.ssgg-muted {
  color: var(--cm-dim);
}

.ssgg-mono {
  font-family: 'JetBrains Mono', monospace;
}

.ssgg-kpi-btn {
  text-align: left;
  background: var(--cm-bg-card);
  border: 1px solid var(--cm-border);
  border-radius: 14px;
  padding: 1rem 1.15rem;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  cursor: pointer;
  color: var(--cm-text);
  transition: border-color 0.15s ease, transform 0.15s ease;
}

.ssgg-kpi-btn:hover {
  transform: translateY(-1px);
  border-color: #10b981;
}

.ssgg-kpi-active {
  border-color: #10b981;
  box-shadow: 0 0 0 1px rgba(16, 185, 129, 0.35);
}

.ssgg-kpi-r .ssgg-kpi-num { color: #ef4444; }
.ssgg-kpi-o .ssgg-kpi-num { color: #f59e0b; }
.ssgg-kpi-g .ssgg-kpi-num { color: #10b981; }

.ssgg-kpi-label {
  font-size: 0.74rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--cm-dim);
  font-weight: 600;
}

.ssgg-kpi-num {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-size: 1.65rem;
  font-weight: 700;
}

.ssgg-kpi-sub {
  font-size: 0.78rem;
  color: var(--cm-dim);
}

.ssgg-field {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.ssgg-label {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--cm-dim);
}

.ssgg-input {
  width: 100%;
  background: var(--cm-bg-elev);
  color: var(--cm-text);
  border: 1px solid var(--cm-border);
  border-radius: 10px;
  padding: 0.5rem 0.7rem;
  font-size: 0.86rem;
  outline: none;
}

.ssgg-input:focus {
  border-color: #10b981;
}

.ssgg-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.86rem;
}

.ssgg-table th,
.ssgg-table td {
  text-align: left;
  padding: 0.65rem;
  border-bottom: 1px solid var(--cm-border-soft);
  vertical-align: middle;
}

.ssgg-table th {
  font-size: 0.74rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--cm-dim);
}

.ssgg-status-badge {
  display: inline-block;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  font-weight: 700;
  padding: 0.22rem 0.55rem;
  border-radius: 999px;
  white-space: nowrap;
}

.ssgg-badge-r {
  background: rgba(239, 68, 68, 0.14);
  color: #ef4444;
  border: 1px solid rgba(239, 68, 68, 0.3);
}

.ssgg-badge-o {
  background: rgba(245, 158, 11, 0.14);
  color: #f59e0b;
  border: 1px solid rgba(245, 158, 11, 0.3);
}

.ssgg-badge-g {
  background: rgba(16, 185, 129, 0.14);
  color: #10b981;
  border: 1px solid rgba(16, 185, 129, 0.3);
}

.ssgg-empty {
  text-align: center;
  padding: 2rem 1rem;
  color: var(--cm-dim);
  font-size: 0.9rem;
}

.ssgg-btn-primary,
.ssgg-btn-ghost,
.ssgg-btn-icon,
.ssgg-btn-danger-outline,
.ssgg-btn-xs,
.ssgg-btn-xs-ok,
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
  padding: 0.5rem 0.95rem;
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

.ssgg-btn-xs {
  background: var(--cm-bg-elev);
  color: var(--cm-text);
  border-color: var(--cm-border);
  padding: 0.25rem 0.55rem;
  font-size: 0.75rem;
}

.ssgg-btn-xs-ok {
  background: rgba(16, 185, 129, 0.14);
  color: #10b981;
  padding: 0.25rem 0.55rem;
  font-size: 0.75rem;
}

.ssgg-btn-xs-danger {
  background: rgba(239, 68, 68, 0.14);
  color: #ef4444;
  padding: 0.25rem 0.55rem;
  font-size: 0.75rem;
}

@media print {
  .no-print {
    display: none !important;
  }
  .ssgg-venc-page {
    background: #fff;
    color: #000;
  }
}
</style>
