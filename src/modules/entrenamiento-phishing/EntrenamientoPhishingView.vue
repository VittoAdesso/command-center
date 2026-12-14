<script setup>
import { ref, computed, onMounted } from 'vue'
import { usePageEnv } from '../../composables/usePageEnv'
import { PHISHING_CASES, SIX_CHECKS } from './phishingData'

usePageEnv({
  title: '¿Phishing o legítimo? Entrena tu ojo · Centro de Mando',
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

const STORAGE_KEY = 'phishing_v1'
const theme = ref('dark')
const bestScore = ref(null)

// 'intro' | 'playing' | 'end'
const phase = ref('intro')
const queue = ref([])
const idx = ref(0)
const okCount = ref(0)
const inspectedCount = ref(0)
const missed = ref([])
const inspectedCurrent = ref(false)
const answer = ref(null)

onMounted(() => {
  theme.value = localStorage.getItem('cm-theme') || localStorage.getItem('cm-index-theme') || 'dark'
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved !== null) bestScore.value = Number(saved)
  } catch {
    // ignore
  }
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

function shuffle(arr) {
  const copy = arr.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

const currentMail = computed(() => queue.value[idx.value] || null)

const isCorrect = computed(() => {
  if (answer.value === null || !currentMail.value) return false
  return answer.value === currentMail.value.ph
})

const endRank = computed(() => {
  const total = PHISHING_CASES.length
  if (okCount.value >= total) return 'Ojo de halcón'
  if (okCount.value >= total - 2) return 'Muy bien'
  if (okCount.value >= total - 4) return 'Atención'
  return 'A repasar'
})

function startGame() {
  queue.value = shuffle(PHISHING_CASES)
  idx.value = 0
  okCount.value = 0
  inspectedCount.value = 0
  missed.value = []
  inspectedCurrent.value = false
  answer.value = null
  phase.value = 'playing'
}

function inspectMail() {
  inspectedCurrent.value = true
}

function submitAnswer(val) {
  if (!currentMail.value || answer.value !== null) return
  answer.value = val
  if (inspectedCurrent.value) inspectedCount.value++
  if (val === currentMail.value.ph) {
    okCount.value++
  } else {
    missed.value.push(currentMail.value)
  }
}

function nextMail() {
  if (idx.value + 1 < queue.value.length) {
    idx.value++
    inspectedCurrent.value = false
    answer.value = null
  } else {
    if (bestScore.value === null || okCount.value > bestScore.value) {
      bestScore.value = okCount.value
      try {
        localStorage.setItem(STORAGE_KEY, String(okCount.value))
      } catch {
        // ignore
      }
    }
    phase.value = 'end'
  }
}
</script>

<template>
  <div class="tw:min-h-screen tw:bg-cm-bg tw:text-cm-text">
    <!-- Topbar -->
    <header
      class="tw:sticky tw:top-0 tw:z-30 tw:border-b tw:border-cm-border-soft tw:backdrop-blur-xl tw:[background:color-mix(in_srgb,var(--cm-bg)_85%,transparent)]"
    >
      <div class="tw:mx-auto tw:flex tw:max-w-4xl tw:items-center tw:justify-between tw:px-4 tw:py-3 sm:tw:px-6">
        <div class="tw:flex tw:items-center tw:gap-2.5">
          <span class="tw:text-lg" aria-hidden="true">📡</span>
          <span class="tw:font-cm-display tw:text-base tw:font-extrabold tw:text-cm-text">Centro de Mando</span>
          <span
            class="tw:rounded-full tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-2.5 tw:py-0.5 tw:font-cm-mono tw:text-[10.5px] tw:font-semibold tw:text-cm-dim"
          >
            CIBERSEGURIDAD · PHISHING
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

    <main class="tw:mx-auto tw:max-w-3xl tw:space-y-5 tw:px-4 tw:py-8 sm:tw:px-6">
      <!-- INTRO -->
      <template v-if="phase === 'intro'">
        <section class="tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-6 sm:tw:p-8">
          <p class="tw:m-0 tw:mb-2 tw:font-cm-mono tw:text-xs tw:font-bold tw:uppercase tw:tracking-wider tw:text-rose-400">
            Entrenamiento Interactivo · Seguridad Digital
          </p>
          <h1 class="tw:m-0 tw:font-cm-display tw:text-2xl tw:font-extrabold tw:tracking-tight tw:text-cm-text sm:tw:text-4xl">
            ¿Phishing o <span class="tw:text-cm-accent">legítimo</span>?
          </h1>
          <p class="tw:m-0 tw:mt-2 tw:text-sm tw:text-cm-dim">
            Entrena tu ojo con correos ficticios. Decide si son seguros o una trampa.
          </p>
        </section>

        <section class="tw:space-y-4 tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-6">
          <h2 class="tw:m-0 tw:font-cm-display tw:text-lg tw:font-bold tw:text-cm-text">Cómo se juega</h2>
          <ul class="tw:m-0 tw:space-y-2 tw:pl-5 tw:text-sm tw:text-cm-dim">
            <li>Verás {{ PHISHING_CASES.length }} correos en orden aleatorio. Algunos son legítimos y otros son phishing.</li>
            <li>
              Pulsa <strong class="tw:text-cm-text">Inspeccionar</strong> para ver lo que revelaría tu cliente de correo: dirección real del remitente, destino real del enlace y nombre real del adjunto.
            </li>
            <li>Después decide. Al final verás qué pistas había en cada caso.</li>
          </ul>
          <p class="tw:m-0 tw:text-xs tw:text-cm-faint">
            Todos los correos y direcciones son ficticios. Tu empresa simulada es <code>empresa.com</code> y los dominios falsos terminan en <code>.example</code>.
          </p>
          <p v-if="bestScore !== null" class="tw:m-0 tw:font-cm-mono tw:text-xs tw:text-cm-teal">
            Tu mejor resultado guardado: <strong>{{ bestScore }}</strong> de {{ PHISHING_CASES.length }}.
          </p>

          <div>
            <button
              type="button"
              class="tw:cursor-pointer tw:rounded-xl tw:bg-cm-accent tw:px-5 tw:py-2.5 tw:font-cm-mono tw:text-sm tw:font-semibold tw:text-white hover:tw:opacity-90"
              @click="startGame"
            >
              Empezar entrenamiento →
            </button>
          </div>
        </section>
      </template>

      <!-- PLAYING -->
      <template v-else-if="phase === 'playing' && currentMail">
        <!-- HUD -->
        <div class="tw:flex tw:items-center tw:justify-between tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:px-4 tw:py-2.5 tw:font-cm-mono tw:text-xs tw:font-semibold">
          <span>Correo {{ idx + 1 }} de {{ PHISHING_CASES.length }}</span>
          <span class="tw:text-cm-teal">Aciertos: {{ okCount }}</span>
        </div>

        <!-- Email Card -->
        <div class="tw:overflow-hidden tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:shadow-md">
          <div class="tw:border-b tw:border-cm-border-soft tw:bg-cm-elev tw:px-5 tw:py-3.5">
            <div class="tw:font-cm-display tw:text-sm tw:font-bold tw:text-cm-text">De: {{ currentMail.de }}</div>
            <div class="tw:mt-0.5 tw:text-xs tw:text-cm-dim">Asunto: {{ currentMail.as }}</div>
          </div>

          <div class="tw:space-y-3 tw:p-5 tw:text-sm tw:leading-relaxed tw:text-cm-dim">
            <p v-for="(line, i) in currentMail.c" :key="i" class="tw:m-0">{{ line }}</p>

            <div v-if="currentMail.bt" class="tw:pt-1">
              <span class="tw:inline-block tw:rounded-lg tw:bg-cm-accent tw:px-4 tw:py-2 tw:text-xs tw:font-semibold tw:text-white">
                {{ currentMail.bt }}
              </span>
            </div>

            <div v-if="currentMail.adj" class="tw:pt-1">
              <span class="tw:inline-flex tw:items-center tw:gap-1.5 tw:rounded-lg tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-1.5 tw:font-cm-mono tw:text-xs tw:text-cm-text">
                📎 Adjunto: {{ currentMail.adj[0] }}
              </span>
            </div>

            <!-- Inspection Panel -->
            <div
              v-if="inspectedCurrent || answer !== null"
              class="tw:mt-3 tw:space-y-1 tw:rounded-xl tw:border tw:border-amber-500/30 tw:border-l-4 tw:border-l-amber-400 tw:bg-amber-500/10 tw:p-3.5 tw:font-cm-mono tw:text-xs tw:break-all tw:text-cm-text"
            >
              <div class="tw:font-bold tw:text-amber-400">Inspección técnica</div>
              <div>Dirección real del remitente: <strong>{{ currentMail.dir }}</strong></div>
              <div v-if="currentMail.bt">El enlace lleva a: <strong>{{ currentMail.url }}</strong></div>
              <div v-if="currentMail.adj">Nombre real del adjunto: <strong>{{ currentMail.adj[1] }}</strong></div>
            </div>
          </div>
        </div>

        <!-- Decision Controls -->
        <div v-if="answer === null" class="tw:flex tw:flex-wrap tw:gap-2.5">
          <button
            type="button"
            :disabled="inspectedCurrent"
            class="tw:cursor-pointer tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:px-4 tw:py-2.5 tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-cm-text hover:tw:border-amber-400 disabled:tw:opacity-50"
            @click="inspectMail"
          >
            🔍 {{ inspectedCurrent ? 'Inspeccionado' : 'Inspeccionar' }}
          </button>
          <button
            type="button"
            class="tw:cursor-pointer tw:rounded-xl tw:border tw:border-emerald-500/40 tw:bg-emerald-500/10 tw:px-4 tw:py-2.5 tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-emerald-400 hover:tw:bg-emerald-500/20"
            @click="submitAnswer(0)"
          >
            ✓ Es legítimo
          </button>
          <button
            type="button"
            class="tw:cursor-pointer tw:rounded-xl tw:border tw:border-rose-500/40 tw:bg-rose-500/10 tw:px-4 tw:py-2.5 tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-rose-400 hover:tw:bg-rose-500/20"
            @click="submitAnswer(1)"
          >
            ⚠ Es phishing
          </button>
        </div>

        <!-- Feedback -->
        <template v-else>
          <div
            :class="[
              'tw:rounded-xl tw:border tw:px-4 tw:py-3 tw:text-sm tw:font-semibold',
              isCorrect
                ? 'tw:border-emerald-500/40 tw:bg-emerald-500/15 tw:text-emerald-400'
                : 'tw:border-rose-500/40 tw:bg-rose-500/15 tw:text-rose-400',
            ]"
          >
            {{ isCorrect ? 'Correcto. ' : 'Incorrecto. ' }}
            {{ currentMail.ph ? 'Era phishing.' : 'Era un correo legítimo.' }}
            <span v-if="!isCorrect && currentMail.ph"> Habrías caído en la trampa.</span>
            <span v-if="!isCorrect && !currentMail.ph"> Desconfiar de todo también tiene coste: ante la duda, verifica por otro canal.</span>
          </div>

          <div class="tw:space-y-2.5 tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-5">
            <h2 class="tw:m-0 tw:font-cm-display tw:text-base tw:font-bold tw:text-cm-text">Las pistas</h2>
            <ul class="tw:m-0 tw:space-y-1.5 tw:pl-5 tw:text-sm">
              <li
                v-for="(clue, cIdx) in currentMail.p"
                :key="cIdx"
                :class="clue[0] ? 'tw:text-emerald-400' : 'tw:text-rose-400'"
              >
                <span class="tw:text-cm-dim">{{ clue[1] }}</span>
              </li>
            </ul>
            <p v-if="currentMail.t" class="tw:m-0 tw:pt-1 tw:text-xs tw:text-cm-faint">
              {{ currentMail.t }}
            </p>
          </div>

          <div>
            <button
              type="button"
              class="tw:cursor-pointer tw:rounded-xl tw:bg-cm-accent tw:px-5 tw:py-2.5 tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-white hover:tw:opacity-90"
              @click="nextMail"
            >
              {{ idx + 1 < PHISHING_CASES.length ? 'Siguiente correo →' : 'Ver resultado →' }}
            </button>
          </div>
        </template>
      </template>

      <!-- END -->
      <template v-else-if="phase === 'end'">
        <section class="tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-6">
          <div class="tw:font-cm-display tw:text-4xl tw:font-extrabold tw:text-cm-accent">
            {{ okCount }} de {{ PHISHING_CASES.length }}
          </div>
          <div class="tw:mt-1 tw:font-cm-display tw:text-lg tw:font-bold tw:text-cm-text">{{ endRank }}</div>
          <p class="tw:m-0 tw:mt-1 tw:text-xs tw:text-cm-dim">
            Inspeccionaste el correo antes de decidir en {{ inspectedCount }} de {{ PHISHING_CASES.length }} casos.
          </p>
        </section>

        <section v-if="missed.length" class="tw:space-y-2 tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-5">
          <h2 class="tw:m-0 tw:font-cm-display tw:text-base tw:font-bold tw:text-rose-400">Los que fallaste</h2>
          <ul class="tw:m-0 tw:space-y-1.5 tw:pl-5 tw:text-xs tw:text-cm-dim">
            <li v-for="(m, i) in missed" :key="i">
              <strong class="tw:text-cm-text">{{ m.as }}:</strong> {{ m.p[0][1] }}
            </li>
          </ul>
        </section>

        <section class="tw:space-y-2 tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-5">
          <h2 class="tw:m-0 tw:font-cm-display tw:text-base tw:font-bold tw:text-cm-text">
            Antes de pulsar, revisa estas seis cosas
          </h2>
          <ul class="tw:m-0 tw:space-y-1.5 tw:pl-5 tw:text-xs tw:text-cm-dim">
            <li v-for="([label, text], i) in SIX_CHECKS" :key="i">
              <strong class="tw:text-cm-text">{{ label }}:</strong> {{ text }}
            </li>
          </ul>
        </section>

        <section class="tw:space-y-2 tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-5">
          <h2 class="tw:m-0 tw:font-cm-display tw:text-base tw:font-bold tw:text-cm-text">Si dudas</h2>
          <ul class="tw:m-0 tw:space-y-1.5 tw:pl-5 tw:text-xs tw:text-cm-dim">
            <li>No pulses, no abras adjuntos y no respondas.</li>
            <li>Verifica por otro canal: una llamada o un mensaje por Teams, o entra al servicio escribiendo tú la dirección.</li>
            <li>Reporta el correo según el procedimiento de tu empresa y bórralo.</li>
            <li>Si ya pulsaste o introdujiste datos, avisa enseguida a Seguridad y cambia tu contraseña.</li>
          </ul>
        </section>

        <div>
          <button
            type="button"
            class="tw:cursor-pointer tw:rounded-xl tw:bg-cm-accent tw:px-5 tw:py-2.5 tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-white hover:tw:opacity-90"
            @click="startGame"
          >
            Jugar de nuevo ↻
          </button>
        </div>
      </template>
    </main>
  </div>
</template>
