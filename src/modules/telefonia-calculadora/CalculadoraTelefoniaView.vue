<script setup>
import { ref, computed, onMounted } from 'vue'
import { usePageEnv } from '../../composables/usePageEnv'

usePageEnv({
  title: 'Calculadora de capacidad de telefonía · Centro de Mando',
  htmlClass: ['tw:scroll-smooth'],
  bodyClass: [
    'tw-page',
    'theme-cm',
    'tw:m-0',
    'tw:min-h-screen',
    'tw:bg-cm-bg',
    'tw:text-cm-text',
    'tw:font-cm-body',
    'tw:antialiased',
  ],
})

const theme = ref('dark')

onMounted(() => {
  theme.value = localStorage.getItem('cm-theme') || localStorage.getItem('cm-index-theme') || 'dark'
})

function toggleTheme() {
  const next = theme.value === 'dark' ? 'light' : 'dark'
  theme.value = next
  document.documentElement.setAttribute('data-theme', next)
  document.body.setAttribute('data-theme', next)
  if (next === 'dark') document.documentElement.classList.add('dark')
  else document.documentElement.classList.remove('dark')
  localStorage.setItem('cm-theme', next)
  localStorage.setItem('cm-index-theme', next)
}

// ── Funciones matemáticas Erlang B / C ──────────────────────────────────────
function erlB(E, m) {
  let b = 1
  for (let k = 1; k <= m; k++) {
    b = (E * b) / (k + E * b)
  }
  return b
}

function chB(E, g) {
  if (E <= 0) return 0
  let m = 1
  while (erlB(E, m) > g && m < 5000) m++
  return m
}

function erlC(E, m) {
  if (m <= E) return 1
  const b = erlB(E, m)
  return b / (1 - (E / m) * (1 - b))
}

function serviceLevel(E, m, T, A) {
  if (m <= E) return 0
  return 1 - erlC(E, m) * Math.exp((-(m - E) * T) / A)
}

function fmt(n, digits = 1) {
  if (!Number.isFinite(n)) return '0'
  return n.toLocaleString('es-ES', { maximumFractionDigits: digits })
}

function pos(v, fallback = 0) {
  const n = Number(v)
  return Number.isFinite(n) && n >= 0 ? n : fallback
}

// ── 1. Troncales (Erlang B) ─────────────────────────────────────────────────
const tc = ref(350)
const td = ref(180)
const tg = ref(0.01)
const tm = ref(20)

const trunkRes = computed(() => {
  const calls = pos(tc.value, 0)
  const dur = Math.max(1, pos(td.value, 1))
  const g = Number(tg.value) || 0.01
  const margin = pos(tm.value, 0) / 100
  const E = (calls * dur) / 3600
  const Em = E * (1 + margin)
  const minCh = chB(E, g)
  const marginCh = chB(Em, g)
  const blocking = marginCh > 0 ? erlB(Em, marginCh) : 0

  const scenarios = [0.2, 0.5, 1].map((pct) => {
    const e2 = E * (1 + pct)
    return {
      label: `+${Math.round(pct * 100)} % de tráfico`,
      erlangs: e2,
      channels: chB(e2, g),
    }
  })

  return { E, Em, g, minCh, marginCh, blocking, scenarios }
})

// ── 2. Agentes Contact Center (Erlang C) ────────────────────────────────────
const ac = ref(100)
const ad = ref(240)
const asPct = ref(80)
const atSec = ref(20)
const ahPct = ref(30)

const agentRes = computed(() => {
  const calls = pos(ac.value, 0)
  const dur = Math.max(1, pos(ad.value, 1))
  const s = Math.min(99, Math.max(1, pos(asPct.value, 80))) / 100
  const t = Math.max(1, pos(atSec.value, 20))
  const h = Math.min(90, pos(ahPct.value, 0)) / 100
  const E = (calls * dur) / 3600

  if (E <= 0) {
    return { E: 0, m: 0, plan: 0, slv: 0, asa: 0, occ: 0 }
  }

  let m = Math.floor(E) + 1
  while (serviceLevel(E, m, t, dur) < s && m < 5000) m++

  const pw = erlC(E, m)
  const asa = (pw * dur) / (m - E)
  const slv = serviceLevel(E, m, t, dur)
  const occ = E / m
  const plan = Math.ceil(m / (1 - h))

  return { E, m, plan, slv, asa, occ }
})

// ── 3. Ancho de banda de voz ────────────────────────────────────────────────
const bc = ref('64')
const bp = ref(20)
const bo = ref(58)
const bn = ref(26)
const bm = ref(20)

const bwRes = computed(() => {
  const rate = bc.value === '8' ? 8 : 64
  const p = Math.max(1, pos(bp.value, 20))
  const ov = pos(bo.value, 58)
  const n = pos(bn.value, 0)
  const mg = pos(bm.value, 0) / 100

  const pay = (rate * 1000 * (p / 1000)) / 8
  const pkts = 1000 / p
  const kb = ((pay + ov) * 8 * pkts) / 1000
  const tot = kb * n
  const totMargin = tot * (1 + mg)

  return { n, pkts, kb, tot, totMargin }
})

function syncChannelsFromTrunks() {
  bn.value = trunkRes.value.marginCh
}

function printSummary() {
  window.print()
}
</script>

<template>
  <div class="tw:min-h-screen tw:bg-cm-bg tw:text-cm-text">
    <!-- Topbar -->
    <header
      class="tw:sticky tw:top-0 tw:z-30 tw:border-b tw:border-cm-border-soft tw:backdrop-blur-xl tw:[background:color-mix(in_srgb,var(--cm-bg)_85%,transparent)] tw:print:hidden"
    >
      <div class="tw:mx-auto tw:flex tw:max-w-5xl tw:items-center tw:justify-between tw:px-4 tw:py-3 sm:tw:px-6">
        <div class="tw:flex tw:items-center tw:gap-2.5">
          <span class="tw:text-lg" aria-hidden="true">📡</span>
          <span class="tw:font-cm-display tw:text-base tw:font-extrabold tw:text-cm-text">Centro de Mando</span>
          <span
            class="tw:rounded-full tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-2.5 tw:py-0.5 tw:font-cm-mono tw:text-[10.5px] tw:font-semibold tw:text-cm-dim"
          >
            TELEFONÍA · VOIP
          </span>
        </div>

        <button
          type="button"
          class="tw:flex tw:h-9 tw:w-9 tw:cursor-pointer tw:items-center tw:justify-center tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:text-base tw:text-cm-text hover:tw:border-cm-accent"
          :aria-label="theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
          @click="toggleTheme"
        >
          {{ theme === 'dark' ? '🌙' : '☀️' }}
        </button>
      </div>
    </header>

    <main class="tw:mx-auto tw:max-w-5xl tw:space-y-6 tw:px-4 tw:py-8 sm:tw:px-6">
      <!-- Hero -->
      <section class="tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-6 sm:tw:p-8">
        <p class="tw:m-0 tw:mb-2 tw:font-cm-mono tw:text-xs tw:font-bold tw:uppercase tw:tracking-wider tw:text-cm-teal">
          Herramienta Interactiva · Telefonía &amp; Contact Center
        </p>
        <h1 class="tw:m-0 tw:font-cm-display tw:text-2xl tw:font-extrabold tw:tracking-tight tw:text-cm-text sm:tw:text-4xl">
          Calculadora de capacidad de <span class="tw:text-cm-accent">telefonía</span>
        </h1>
        <p class="tw:m-0 tw:mt-2 tw:max-w-2xl tw:text-sm tw:leading-relaxed tw:text-cm-dim">
          Dimensiona troncales SIP (Erlang B), agentes de contact center (Erlang C) y ancho de banda por códec en tiempo real.
        </p>
      </section>

      <!-- 1. Troncales Erlang B -->
      <section class="tw:space-y-4 tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-5 sm:tw:p-6">
        <div>
          <h2 class="tw:m-0 tw:font-cm-display tw:text-lg tw:font-bold tw:text-cm-text">
            1. Troncales: cuántos canales hacen falta
          </h2>
          <p class="tw:m-0 tw:mt-1 tw:text-xs tw:text-cm-dim">
            Erlang B: calcula los canales necesarios para no superar el porcentaje máximo de llamadas bloqueadas.
          </p>
        </div>

        <div class="tw:grid tw:grid-cols-1 tw:gap-3 sm:tw:grid-cols-2 lg:tw:grid-cols-4">
          <div>
            <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Llamadas en la hora cargada</label>
            <input
              v-model.number="tc"
              type="number"
              min="0"
              class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-2 tw:font-cm-mono tw:text-sm tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
            >
          </div>
          <div>
            <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Duración media (segundos)</label>
            <input
              v-model.number="td"
              type="number"
              min="1"
              class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-2 tw:font-cm-mono tw:text-sm tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
            >
          </div>
          <div>
            <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Grado de servicio (bloqueo máx.)</label>
            <select
              v-model.number="tg"
              class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-2 tw:font-cm-mono tw:text-sm tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
            >
              <option :value="0.005">0,5 %</option>
              <option :value="0.01">1 %</option>
              <option :value="0.02">2 %</option>
              <option :value="0.05">5 %</option>
            </select>
          </div>
          <div>
            <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Margen de crecimiento (%)</label>
            <input
              v-model.number="tm"
              type="number"
              min="0"
              class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-2 tw:font-cm-mono tw:text-sm tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
            >
          </div>
        </div>

        <div class="tw:grid tw:grid-cols-2 tw:gap-3 sm:tw:grid-cols-4">
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-3.5">
            <strong class="tw:block tw:font-cm-display tw:text-2xl tw:font-extrabold tw:text-cm-accent">{{ fmt(trunkRes.E, 2) }}</strong>
            <span class="tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Tráfico hora cargada (Erlangs)</span>
          </div>
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-3.5">
            <strong class="tw:block tw:font-cm-display tw:text-2xl tw:font-extrabold tw:text-cm-accent">{{ trunkRes.minCh }}</strong>
            <span class="tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Canales mínimos</span>
          </div>
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-3.5">
            <strong class="tw:block tw:font-cm-display tw:text-2xl tw:font-extrabold tw:text-cm-teal">{{ trunkRes.marginCh }}</strong>
            <span class="tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Canales con margen</span>
          </div>
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-3.5">
            <strong class="tw:block tw:font-cm-display tw:text-2xl tw:font-extrabold tw:text-cm-text">{{ fmt(trunkRes.blocking * 100, 2) }} %</strong>
            <span class="tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Bloqueo esperado</span>
          </div>
        </div>

        <div class="tw:overflow-x-auto tw:rounded-xl tw:border tw:border-cm-border-soft">
          <table class="tw:w-full tw:border-collapse tw:text-left tw:text-xs sm:tw:text-sm">
            <thead>
              <tr class="tw:border-b tw:border-cm-border-soft tw:bg-cm-elev tw:font-cm-mono tw:text-[11px] tw:uppercase tw:text-cm-faint">
                <th class="tw:px-4 tw:py-2.5">Escenario</th>
                <th class="tw:px-4 tw:py-2.5">Erlangs</th>
                <th class="tw:px-4 tw:py-2.5">Canales</th>
              </tr>
            </thead>
            <tbody class="tw:divide-y tw:divide-cm-border-soft">
              <tr v-for="row in trunkRes.scenarios" :key="row.label">
                <td class="tw:px-4 tw:py-2 tw:text-cm-dim">{{ row.label }}</td>
                <td class="tw:px-4 tw:py-2 tw:font-cm-mono tw:text-cm-text">{{ fmt(row.erlangs, 2) }}</td>
                <td class="tw:px-4 tw:py-2 tw:font-cm-mono tw:font-bold tw:text-cm-accent">{{ row.channels }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="tw:rounded-xl tw:border-l-4 tw:border-l-cm-accent tw:bg-cm-accent-soft tw:px-4 tw:py-3 tw:text-xs tw:leading-relaxed tw:text-cm-dim">
          Erlangs = llamadas en la hora cargada × duración media (s) / 3600. Erlang B tiende a infravalorar si hay reintentos y con marcadores predictivos. Calcula siempre sobre la hora más cargada, no sobre la media del día.
        </div>
      </section>

      <!-- 2. Agentes Contact Center (Erlang C) -->
      <section class="tw:space-y-4 tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-5 sm:tw:p-6">
        <div>
          <h2 class="tw:m-0 tw:font-cm-display tw:text-lg tw:font-bold tw:text-cm-text">
            2. Agentes del contact center
          </h2>
          <p class="tw:m-0 tw:mt-1 tw:text-xs tw:text-cm-dim">
            Erlang C: calcula los agentes necesarios para cumplir un nivel de servicio (p. ej. 80 % de llamadas atendidas en 20 s).
          </p>
        </div>

        <div class="tw:grid tw:grid-cols-1 tw:gap-3 sm:tw:grid-cols-2 lg:tw:grid-cols-5">
          <div>
            <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Llamadas por hora</label>
            <input
              v-model.number="ac"
              type="number"
              min="0"
              class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-2 tw:font-cm-mono tw:text-sm tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
            >
          </div>
          <div>
            <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Gestión media (s)</label>
            <input
              v-model.number="ad"
              type="number"
              min="1"
              class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-2 tw:font-cm-mono tw:text-sm tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
            >
          </div>
          <div>
            <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Nivel de servicio (%)</label>
            <input
              v-model.number="asPct"
              type="number"
              min="1"
              max="99"
              class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-2 tw:font-cm-mono tw:text-sm tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
            >
          </div>
          <div>
            <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Atendidas en (s)</label>
            <input
              v-model.number="atSec"
              type="number"
              min="1"
              class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-2 tw:font-cm-mono tw:text-sm tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
            >
          </div>
          <div>
            <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Pérdida prod. (%)</label>
            <input
              v-model.number="ahPct"
              type="number"
              min="0"
              max="90"
              class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-2 tw:font-cm-mono tw:text-sm tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
            >
          </div>
        </div>

        <div class="tw:grid tw:grid-cols-2 tw:gap-3 sm:tw:grid-cols-3 lg:tw:grid-cols-6">
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-3">
            <strong class="tw:block tw:font-cm-display tw:text-xl tw:font-extrabold tw:text-cm-accent">{{ fmt(agentRes.E, 2) }}</strong>
            <span class="tw:font-cm-mono tw:text-[10.5px] tw:text-cm-dim">Tráfico (Erlangs)</span>
          </div>
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-3">
            <strong class="tw:block tw:font-cm-display tw:text-xl tw:font-extrabold tw:text-cm-accent">{{ agentRes.m }}</strong>
            <span class="tw:font-cm-mono tw:text-[10.5px] tw:text-cm-dim">Agentes conectados</span>
          </div>
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-3">
            <strong class="tw:block tw:font-cm-display tw:text-xl tw:font-extrabold tw:text-cm-teal">{{ agentRes.plan }}</strong>
            <span class="tw:font-cm-mono tw:text-[10.5px] tw:text-cm-dim">Agentes a planificar</span>
          </div>
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-3">
            <strong class="tw:block tw:font-cm-display tw:text-xl tw:font-extrabold tw:text-cm-text">{{ fmt(agentRes.slv * 100, 1) }} %</strong>
            <span class="tw:font-cm-mono tw:text-[10.5px] tw:text-cm-dim">Nivel logrado</span>
          </div>
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-3">
            <strong class="tw:block tw:font-cm-display tw:text-xl tw:font-extrabold tw:text-cm-text">{{ fmt(agentRes.asa, 1) }} s</strong>
            <span class="tw:font-cm-mono tw:text-[10.5px] tw:text-cm-dim">Espera media</span>
          </div>
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-3">
            <strong
              class="tw:block tw:font-cm-display tw:text-xl tw:font-extrabold"
              :class="agentRes.occ > 0.9 ? 'tw:text-amber-400' : 'tw:text-cm-text'"
            >
              {{ fmt(agentRes.occ * 100, 0) }} %
            </strong>
            <span class="tw:font-cm-mono tw:text-[10.5px] tw:text-cm-dim">Ocupación</span>
          </div>
        </div>

        <div
          v-if="agentRes.E > 0"
          class="tw:rounded-xl tw:border-l-4 tw:border-l-cm-accent tw:bg-cm-accent-soft tw:px-4 tw:py-3 tw:text-xs tw:leading-relaxed tw:text-cm-dim"
        >
          Erlang C supone que nadie abandona la cola, por lo que tiende a sobredimensionar si hay abandonos. Los agentes a planificar añaden la pérdida de horas productivas (descansos, formación, ausencias). Una ocupación superior al 85–90 % suele ser difícil de sostener.
          <strong v-if="agentRes.occ > 0.9" class="tw:text-amber-400"> Ocupación muy alta.</strong>
        </div>
      </section>

      <!-- 3. Ancho de banda de voz -->
      <section class="tw:space-y-4 tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-5 sm:tw:p-6">
        <div class="tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-2">
          <div>
            <h2 class="tw:m-0 tw:font-cm-display tw:text-lg tw:font-bold tw:text-cm-text">
              3. Ancho de banda de voz
            </h2>
            <p class="tw:m-0 tw:mt-1 tw:text-xs tw:text-cm-dim">
              Consumo por llamada simultánea y por sentido, según códec, paquetización y cabeceras.
            </p>
          </div>
          <button
            type="button"
            class="tw:cursor-pointer tw:rounded-xl tw:border tw:border-cm-border tw:bg-cm-accent-soft tw:px-3.5 tw:py-2 tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-cm-text hover:tw:bg-cm-accent hover:tw:text-white"
            @click="syncChannelsFromTrunks"
          >
            Usar los canales del cálculo 1 ({{ trunkRes.marginCh }})
          </button>
        </div>

        <div class="tw:grid tw:grid-cols-1 tw:gap-3 sm:tw:grid-cols-2 lg:tw:grid-cols-5">
          <div>
            <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Códec</label>
            <select
              v-model="bc"
              class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-2 tw:font-cm-mono tw:text-sm tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
            >
              <option value="64">G.711 (64 kbps)</option>
              <option value="64w">G.722 (64 kbps)</option>
              <option value="8">G.729 (8 kbps)</option>
            </select>
          </div>
          <div>
            <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Paquetización (ms)</label>
            <select
              v-model.number="bp"
              class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-2 tw:font-cm-mono tw:text-sm tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
            >
              <option :value="20">20</option>
              <option :value="30">30</option>
              <option :value="40">40</option>
            </select>
          </div>
          <div>
            <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Cabeceras</label>
            <select
              v-model.number="bo"
              class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-2 tw:font-cm-mono tw:text-sm tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
            >
              <option :value="58">Ethernet (58 bytes)</option>
              <option :value="40">Solo IP, UDP y RTP (40 bytes)</option>
              <option :value="122">Ethernet con VPN IPsec (122 bytes)</option>
            </select>
          </div>
          <div>
            <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Llamadas simultáneas</label>
            <input
              v-model.number="bn"
              type="number"
              min="0"
              class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-2 tw:font-cm-mono tw:text-sm tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
            >
          </div>
          <div>
            <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Margen (%)</label>
            <input
              v-model.number="bm"
              type="number"
              min="0"
              class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-2 tw:font-cm-mono tw:text-sm tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
            >
          </div>
        </div>

        <div class="tw:grid tw:grid-cols-2 tw:gap-3 sm:tw:grid-cols-4">
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-3.5">
            <strong class="tw:block tw:font-cm-display tw:text-2xl tw:font-extrabold tw:text-cm-accent">{{ fmt(bwRes.kb, 1) }}</strong>
            <span class="tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">kbps por llamada y sentido</span>
          </div>
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-3.5">
            <strong class="tw:block tw:font-cm-display tw:text-2xl tw:font-extrabold tw:text-cm-text">{{ fmt(bwRes.tot / 1000, 2) }}</strong>
            <span class="tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Total {{ bwRes.n }} llamadas (Mbps)</span>
          </div>
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-3.5">
            <strong class="tw:block tw:font-cm-display tw:text-2xl tw:font-extrabold tw:text-cm-teal">{{ fmt(bwRes.totMargin / 1000, 2) }}</strong>
            <span class="tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Total con margen (Mbps)</span>
          </div>
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-3.5">
            <strong class="tw:block tw:font-cm-display tw:text-2xl tw:font-extrabold tw:text-cm-text">{{ fmt(bwRes.pkts, 0) }}</strong>
            <span class="tw:font-cm-mono tw:text-[11px] tw:text-cm-dim">Paquetes/s por llamada</span>
          </div>
        </div>

        <div class="tw:rounded-xl tw:border-l-4 tw:border-l-cm-accent tw:bg-cm-accent-soft tw:px-4 tw:py-3 tw:text-xs tw:leading-relaxed tw:text-cm-dim">
          Cálculo: (carga útil + cabeceras) × 8 × paquetes por segundo. Con G.711 a 20 ms y Ethernet resulta unos 87 kbps por llamada, y con G.729 unos 31 kbps. El audio de ida y el de vuelta ocupan cada uno ese ancho de banda; la señalización SIP y otros servicios necesitan capacidad aparte.
        </div>
      </section>

      <!-- 4. Resumen -->
      <section class="tw:space-y-4 tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-5 sm:tw:p-6">
        <div class="tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-2">
          <h2 class="tw:m-0 tw:font-cm-display tw:text-lg tw:font-bold tw:text-cm-text">Resumen ejecutivo</h2>
          <button
            type="button"
            class="tw:cursor-pointer tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3.5 tw:py-2 tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-cm-text hover:tw:border-cm-accent tw:print:hidden"
            @click="printSummary"
          >
            🖨️ Imprimir
          </button>
        </div>

        <div class="tw:space-y-1.5 tw:text-sm tw:text-cm-dim">
          <p class="tw:m-0">
            Troncales: unos <strong class="tw:text-cm-text">{{ trunkRes.marginCh }}</strong> canales
            ({{ fmt(trunkRes.E, 1) }} Erlangs, {{ fmt(trunkRes.Em, 1) }} con margen) con un bloqueo máximo de {{ fmt(trunkRes.g * 100, 1) }} %.
          </p>
          <p class="tw:m-0">
            Agentes: <strong class="tw:text-cm-text">{{ agentRes.m }}</strong> conectados y
            <strong class="tw:text-cm-text">{{ agentRes.plan }}</strong> a planificar.
          </p>
          <p class="tw:m-0">
            Ancho de banda: <strong class="tw:text-cm-text">{{ fmt(bwRes.totMargin / 1000, 2) }} Mbps</strong> con margen para voz, a
            {{ fmt(bwRes.kb, 1) }} kbps por llamada y sentido.
          </p>
        </div>

        <div class="tw:rounded-xl tw:border tw:border-amber-500/30 tw:border-l-4 tw:border-l-amber-400 tw:bg-amber-500/10 tw:px-4 tw:py-3 tw:text-xs tw:leading-relaxed tw:text-cm-dim">
          Son estimaciones. Los resultados dependen de que los datos de entrada (hora cargada, duración, picos) sean reales. Confírmalos con las estadísticas de tu central y con los requisitos de tu operador y fabricante.
        </div>
      </section>
    </main>
  </div>
</template>
