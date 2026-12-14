<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { usePageEnv } from '../../composables/usePageEnv'
import { MASTER, BACKLOG, NEEDS, GOV } from './promptsData'
import {
  normalizeText,
  normalizeRecord,
  isPending,
  copyToClipboard,
  downloadJson,
} from './promptsUtils'
import PromptDetailModal from './PromptDetailModal.vue'
import PromptEditorModal from './PromptEditorModal.vue'

usePageEnv({
  title: 'Biblioteca Maestra de Prompts · Centro de Mando',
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

const STORAGE_KEYS = {
  personal: 'biblio_personales_v1_1',
  favorites: 'biblio_favoritos_v1_1',
}

const BASE_CATALOG = MASTER.map(normalizeRecord)

// ── Estado reactivo ──────────────────────────────────────────────────────────
const theme = ref('dark')
const personalPrompts = ref([])
const favorites = ref(new Set())
const view = ref('all') // all | favorites | daily | utility | personal | backlog | help
const mobileNavOpen = ref(false)

const searchQuery = ref('')
const selectedNeed = ref('')
const filterTool = ref('')
const filterLevel = ref('')
const filterRisk = ref('')
const readyOnly = ref(false)
const sortBy = ref('default')
const layout = ref('grid') // grid | list

const selectedPrompt = ref(null)
const editorOpen = ref(false)
const editorInitialData = ref(null)
const dataModalOpen = ref(false)
const importMode = ref('merge')
const confirmModal = ref({ open: false, title: '', message: '', onAccept: null })

const toastMsg = ref('')
const toastVisible = ref(false)
let toastTimer = null
const searchInputRef = ref(null)
const fileInputRef = ref(null)

// ── Ciclo de vida y teclado ──────────────────────────────────────────────────
onMounted(() => {
  const savedTheme = localStorage.getItem('cm-theme') || localStorage.getItem('cm-index-theme') || 'dark'
  theme.value = savedTheme

  try {
    const rawPersonal = JSON.parse(localStorage.getItem(STORAGE_KEYS.personal) || '[]')
    if (Array.isArray(rawPersonal)) {
      personalPrompts.value = rawPersonal.map((x) => normalizeRecord({ ...x, personal: true }))
    }
  } catch {
    personalPrompts.value = []
  }

  try {
    const rawFav = JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites) || '[]')
    if (Array.isArray(rawFav)) {
      favorites.value = new Set(rawFav.map(String))
    }
  } catch {
    favorites.value = new Set()
  }

  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  clearTimeout(toastTimer)
})

function handleKeydown(e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    searchInputRef.value?.focus()
  } else if (e.key === 'Escape') {
    selectedPrompt.value = null
    editorOpen.value = false
    dataModalOpen.value = false
    confirmModal.value.open = false
    mobileNavOpen.value = false
  }
}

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

function showToast(msg) {
  toastMsg.value = msg
  toastVisible.value = true
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastVisible.value = false
  }, 2400)
}

function persistState() {
  try {
    localStorage.setItem(STORAGE_KEYS.personal, JSON.stringify(personalPrompts.value))
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify([...favorites.value]))
  } catch {
    // ignore storage quota errors
  }
}

// ── Colecciones derivadas ────────────────────────────────────────────────────
const allPrompts = computed(() => BASE_CATALOG.concat(personalPrompts.value))

const stats = computed(() => {
  const list = allPrompts.value
  const ready = list.filter((p) => !isPending(p)).length
  return {
    total: list.length,
    ready,
    pending: list.length - ready,
    favorites: favorites.value.size,
    personal: personalPrompts.value.length,
    daily: list.filter((p) => p.daily).length,
    utility: list.filter((p) => p.utility).length,
  }
})

const navItems = computed(() => [
  { id: 'all', label: 'Catálogo completo', icon: '📚', count: stats.value.total },
  { id: 'favorites', label: 'Favoritos', icon: '★', count: stats.value.favorites },
  { id: 'daily', label: 'Uso diario', icon: '⚡', count: stats.value.daily },
  { id: 'utility', label: 'Utilidades', icon: '🛠️', count: stats.value.utility },
  { id: 'personal', label: 'Mis prompts', icon: '✨', count: stats.value.personal },
  { id: 'backlog', label: 'Backlog', icon: '🗂️', count: BACKLOG.length },
  { id: 'help', label: 'Gobernanza DSI', icon: '🛡️', count: GOV.length },
])

const uniqueTools = computed(() =>
  [...new Set(allPrompts.value.map((p) => p.primaryTool).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, 'es'),
  ),
)

const levelRank = { Básico: 1, Intermedio: 2, Avanzado: 3 }

const filteredPrompts = computed(() => {
  let list = allPrompts.value

  if (view.value === 'favorites') list = list.filter((p) => favorites.value.has(p.id))
  else if (view.value === 'daily') list = list.filter((p) => p.daily)
  else if (view.value === 'utility') list = list.filter((p) => p.utility)
  else if (view.value === 'personal') list = list.filter((p) => p.personal)

  if (readyOnly.value) list = list.filter((p) => !isPending(p))
  if (selectedNeed.value) list = list.filter((p) => p.need === selectedNeed.value)
  if (filterTool.value) list = list.filter((p) => p.primaryTool === filterTool.value)
  if (filterLevel.value) list = list.filter((p) => p.level === filterLevel.value)
  if (filterRisk.value) list = list.filter((p) => p.riskLevel === filterRisk.value)

  const q = normalizeText(searchQuery.value)
  if (q) {
    list = list.filter((p) => {
      const hay = normalizeText(
        [p.id, p.title, p.description, p.primaryTool, p.need, ...(p.tags || [])].join(' '),
      )
      return hay.includes(q)
    })
  }

  if (sortBy.value === 'ready') {
    list = [...list].sort((a, b) => Number(isPending(a)) - Number(isPending(b)))
  } else if (sortBy.value === 'title') {
    list = [...list].sort((a, b) => a.title.localeCompare(b.title, 'es'))
  } else if (sortBy.value === 'level') {
    list = [...list].sort((a, b) => (levelRank[a.level] || 9) - (levelRank[b.level] || 9))
  }

  return list
})

const hasActiveFilters = computed(() =>
  Boolean(
    searchQuery.value ||
      selectedNeed.value ||
      filterTool.value ||
      filterLevel.value ||
      filterRisk.value ||
      readyOnly.value,
  ),
)

// ── Acciones ─────────────────────────────────────────────────────────────────
function selectView(id) {
  view.value = id
  mobileNavOpen.value = false
}

function clearFilters() {
  searchQuery.value = ''
  selectedNeed.value = ''
  filterTool.value = ''
  filterLevel.value = ''
  filterRisk.value = ''
  readyOnly.value = false
}

function openPromptById(id) {
  const found = allPrompts.value.find((p) => p.id === id)
  if (found) selectedPrompt.value = found
}

function toggleFavorite(id) {
  const next = new Set(favorites.value)
  if (next.has(id)) {
    next.delete(id)
    showToast('Eliminado de favoritos')
  } else {
    next.add(id)
    showToast('★ Guardado en favoritos')
  }
  favorites.value = next
  persistState()
}

async function handleCopyText(text) {
  try {
    await copyToClipboard(text)
    showToast('✓ Copiado al portapapeles')
  } catch {
    showToast('No se pudo copiar automáticamente')
  }
}

function quickCopyPrompt(prompt) {
  const txt = prompt.prompts?.es || Object.values(prompt.prompts || {}).find(Boolean)
  if (!txt) {
    selectedPrompt.value = prompt
    return
  }
  handleCopyText(txt)
}

function copyGovSystemBlock() {
  const block = GOV.map(([k, v]) => `- ${k}: ${v}`).join('\n')
  handleCopyText(`[REGLAS DE GOBERNANZA DSI]\n${block}`)
}

function openCreateEditor(prefill = null) {
  editorInitialData.value = prefill
  editorOpen.value = true
}

function handleSavePrompt(payload) {
  if (payload.id) {
    const idx = personalPrompts.value.findIndex((p) => p.id === payload.id)
    if (idx !== -1) {
      personalPrompts.value[idx] = normalizeRecord({ ...personalPrompts.value[idx], ...payload, personal: true })
      showToast('Prompt actualizado')
    }
  } else {
    const created = normalizeRecord({ ...payload, personal: true })
    personalPrompts.value.unshift(created)
    showToast('✓ Prompt guardado en Mis prompts')
  }
  persistState()
  editorOpen.value = false
  if (selectedPrompt.value && selectedPrompt.value.id === payload.id) {
    selectedPrompt.value = personalPrompts.value.find((p) => p.id === payload.id) || null
  }
}

function cloneToPersonal(prompt) {
  selectedPrompt.value = null
  openCreateEditor({
    ...prompt,
    id: null,
    title: `${prompt.title} (Personalizado)`,
  })
}

function requestDeletePrompt(prompt) {
  confirmModal.value = {
    open: true,
    title: 'Eliminar prompt personal',
    message: `¿Seguro que quieres eliminar "${prompt.title}" de tus prompts guardados? Esta acción no se puede deshacer.`,
    onAccept: () => {
      personalPrompts.value = personalPrompts.value.filter((p) => p.id !== prompt.id)
      const nextFav = new Set(favorites.value)
      nextFav.delete(prompt.id)
      favorites.value = nextFav
      persistState()
      selectedPrompt.value = null
      confirmModal.value.open = false
      showToast('Prompt eliminado')
    },
  }
}

function exportPersonalData() {
  downloadJson(
    {
      exportedAt: new Date().toISOString(),
      personal: personalPrompts.value,
      favorites: [...favorites.value],
    },
    'biblioteca-prompts-backup.json',
  )
  showToast('✓ Respaldo JSON descargado')
}

function handleImportFile(e) {
  const file = e.target.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || '{}'))
      const incoming = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed.personal)
          ? parsed.personal
          : []
      const normalized = incoming.map((x) => normalizeRecord({ ...x, personal: true }))

      if (importMode.value === 'replace') {
        personalPrompts.value = normalized
      } else {
        const existingIds = new Set(personalPrompts.value.map((p) => p.id))
        const toAdd = normalized.filter((p) => !existingIds.has(p.id))
        personalPrompts.value = personalPrompts.value.concat(toAdd)
      }

      if (Array.isArray(parsed.favorites)) {
        const mergedFavs = new Set(favorites.value)
        parsed.favorites.forEach((id) => mergedFavs.add(String(id)))
        favorites.value = mergedFavs
      }

      persistState()
      dataModalOpen.value = false
      showToast(`✓ Importados ${normalized.length} prompts`)
    } catch {
      showToast('El archivo JSON no tiene un formato válido')
    } finally {
      e.target.value = ''
    }
  }
  reader.readAsText(file)
}
</script>

<template>
  <div class="tw:min-h-screen tw:flex tw:flex-col tw:bg-cm-bg tw:text-cm-text">
    <!-- Topbar Sticky -->
    <header
      class="tw:sticky tw:top-0 tw:z-30 tw:border-b tw:border-cm-border-soft tw:backdrop-blur-xl tw:[background:color-mix(in_srgb,var(--cm-bg)_85%,transparent)]"
    >
      <div class="tw:mx-auto tw:flex tw:max-w-[1520px] tw:flex-wrap tw:items-center tw:gap-3 tw:px-4 tw:py-3 sm:tw:px-6">
        <!-- Identidad + botón menú móvil -->
        <div class="tw:flex tw:items-center tw:gap-3">
          <button
            type="button"
            class="tw:flex tw:h-9 tw:w-9 tw:cursor-pointer tw:items-center tw:justify-center tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:text-cm-dim lg:tw:hidden"
            aria-label="Abrir navegación"
            @click="mobileNavOpen = !mobileNavOpen"
          >
            ☰
          </button>
          <div
            class="tw:flex tw:h-9 tw:w-9 tw:shrink-0 tw:items-center tw:justify-center tw:rounded-xl tw:bg-cm-accent tw:text-lg tw:text-white tw:shadow-sm"
          >
            🤖
          </div>
          <div>
            <div class="tw:flex tw:items-center tw:gap-2">
              <span class="tw:font-cm-display tw:text-base tw:font-extrabold tw:tracking-tight tw:text-cm-text">
                Biblioteca Maestra
              </span>
              <span
                class="tw:rounded-full tw:border tw:border-cm-border tw:bg-cm-accent-soft tw:px-2 tw:py-0.5 tw:font-cm-mono tw:text-[10.5px] tw:font-semibold tw:text-cm-accent"
              >
              </span>
            </div>
            <p class="tw:m-0 tw:font-cm-mono tw:text-[10.5px] tw:text-cm-faint">
              DSI · Catálogo operativo de Prompts
            </p>
            <br>
            <strong>Created by: Vittorio ADESSO</strong>
          </div>
        </div>

        <!-- Buscador Ctrl + K -->
        <div class="tw:relative tw:order-3 tw:w-full tw:min-w-[220px] tw:flex-1 md:tw:order-2 md:tw:w-auto">
          <div class="tw:pointer-events-none tw:absolute tw:inset-y-0 tw:left-0 tw:flex tw:items-center tw:pl-3.5 tw:text-cm-faint">
            🔍
          </div>
          <input
            ref="searchInputRef"
            v-model="searchQuery"
            type="search"
            placeholder="¿Qué necesitas hacer? Busca por problema, herramienta, tag o ID (Ctrl + K)…"
            class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:py-2 tw:pr-20 tw:pl-10 tw:text-sm tw:text-cm-text tw:placeholder:text-cm-faint focus:tw:border-cm-accent focus:tw:outline-none"
          >
          <div class="tw:absolute tw:inset-y-0 tw:right-2 tw:flex tw:items-center tw:gap-1.5">
            <button
              v-if="searchQuery"
              type="button"
              class="tw:cursor-pointer tw:rounded-md tw:px-1.5 tw:py-0.5 tw:text-xs tw:text-cm-dim hover:tw:text-cm-text"
              @click="searchQuery = ''"
            >
              ✕
            </button>
            <kbd
              class="tw:hidden tw:rounded tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-1.5 tw:py-0.5 tw:font-cm-mono tw:text-[10.5px] tw:text-cm-faint sm:tw:inline-block"
            >
              Ctrl K
            </kbd>
          </div>
        </div>

        <!-- Acciones -->
        <div class="tw:order-2 tw:ml-auto tw:flex tw:items-center tw:gap-2 md:tw:order-3 md:tw:ml-0">
          <button
            type="button"
            :class="[
              'tw:inline-flex tw:cursor-pointer tw:items-center tw:gap-1.5 tw:rounded-xl tw:border tw:px-3 tw:py-2 tw:font-cm-mono tw:text-xs tw:font-semibold tw:transition',
              readyOnly
                ? 'tw:border-emerald-500/40 tw:bg-emerald-500/15 tw:text-emerald-400'
                : 'tw:border-cm-border-soft tw:bg-cm-card tw:text-cm-dim hover:tw:text-cm-text',
            ]"
            @click="readyOnly = !readyOnly"
          >
            <span
              :class="[
                'tw:h-2 tw:w-2 tw:rounded-full',
                readyOnly ? 'tw:bg-emerald-400' : 'tw:bg-cm-faint',
              ]"
            />
            <span class="tw:hidden sm:tw:inline">Solo listos</span>
          </button>

          <button
            type="button"
            class="tw:cursor-pointer tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:px-3 tw:py-2 tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-cm-dim hover:tw:border-cm-accent hover:tw:text-cm-text"
            title="Importar / Exportar respaldo JSON"
            @click="dataModalOpen = true"
          >
            ⇅ JSON
          </button>

          <button
            type="button"
            class="tw:flex tw:h-9 tw:w-9 tw:cursor-pointer tw:items-center tw:justify-center tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:text-base hover:tw:border-cm-accent"
            aria-label="Cambiar tema"
            @click="toggleTheme"
          >
            {{ theme === 'dark' ? '🌙' : '☀️' }}
          </button>

          <button
            type="button"
            class="tw:inline-flex tw:cursor-pointer tw:items-center tw:gap-1 tw:rounded-xl tw:bg-cm-accent tw:px-3.5 tw:py-2 tw:text-xs tw:font-semibold tw:text-white tw:shadow-sm hover:tw:opacity-90"
            @click="openCreateEditor(null)"
          >
            <span>＋ Añadir</span>
          </button>
        </div>
      </div>
    </header>

    <!-- Layout Principal -->
    <div class="tw:mx-auto tw:grid tw:w-full tw:max-w-[1520px] tw:flex-1 tw:grid-cols-1 tw:items-start tw:gap-6 tw:px-4 tw:py-6 sm:tw:px-6 lg:tw:grid-cols-[260px_1fr]">
      <!-- Sidebar Desktop / Mobile Drawer -->
      <aside
        :class="[
          'tw:space-y-4 lg:tw:sticky lg:tw:top-[76px] lg:tw:block',
          mobileNavOpen ? 'tw:block' : 'tw:hidden',
        ]"
      >
        <nav class="tw:space-y-1 tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-2.5">
          <button
            v-for="item in navItems"
            :key="item.id"
            type="button"
            :class="[
              'tw:flex tw:w-full tw:cursor-pointer tw:items-center tw:justify-between tw:rounded-xl tw:px-3 tw:py-2.5 tw:text-left tw:text-xs tw:font-semibold tw:transition',
              view === item.id
                ? 'tw:bg-cm-accent-soft tw:text-cm-text tw:border tw:border-cm-border'
                : 'tw:border tw:border-transparent tw:text-cm-dim hover:tw:bg-cm-elev hover:tw:text-cm-text',
            ]"
            @click="selectView(item.id)"
          >
            <span class="tw:flex tw:items-center tw:gap-2">
              <span>{{ item.icon }}</span>
              <span>{{ item.label }}</span>
            </span>
            <span class="tw:rounded-md tw:bg-cm-elev tw:px-1.5 tw:py-0.5 tw:font-cm-mono tw:text-[10.5px] tw:text-cm-faint">
              {{ item.count }}
            </span>
          </button>
        </nav>

        <!-- Panel de Métricas -->
        <div class="tw:space-y-3 tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-4">
          <div class="tw:flex tw:items-center justify-between">
            <span class="tw:font-cm-mono tw:text-[10.5px] tw:font-bold tw:uppercase tw:tracking-wider tw:text-cm-faint">
              Estado del Catálogo
            </span>
          </div>
          <div class="tw:grid tw:grid-cols-2 tw:gap-2">
            <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-2.5">
              <div class="tw:font-cm-display tw:text-lg tw:font-bold tw:text-cm-text">{{ stats.total }}</div>
              <div class="tw:font-cm-mono tw:text-[10px] tw:text-cm-faint">Total</div>
            </div>
            <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-2.5">
              <div class="tw:font-cm-display tw:text-lg tw:font-bold tw:text-emerald-400">{{ stats.ready }}</div>
              <div class="tw:font-cm-mono tw:text-[10px] tw:text-cm-faint">Operativos</div>
            </div>
            <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-2.5">
              <div class="tw:font-cm-display tw:text-lg tw:font-bold tw:text-amber-400">{{ stats.pending }}</div>
              <div class="tw:font-cm-mono tw:text-[10px] tw:text-cm-faint">Pendientes</div>
            </div>
            <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-2.5">
              <div class="tw:font-cm-display tw:text-lg tw:font-bold tw:text-cm-accent">{{ stats.personal }}</div>
              <div class="tw:font-cm-mono tw:text-[10px] tw:text-cm-faint">Propios</div>
            </div>
          </div>
        </div>
      </aside>

      <!-- Área de contenido -->
      <main class="tw:min-w-0 tw:space-y-5">
        <!-- Hero de necesidades -->
        <section
          v-if="view !== 'backlog' && view !== 'help'"
          class="tw:relative tw:overflow-hidden tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-5 sm:tw:p-6"
        >
          <div class="tw:flex tw:flex-col tw:justify-between tw:gap-3 sm:tw:flex-row sm:tw:items-center">
            <div>
              <h1 class="tw:m-0 tw:font-cm-display tw:text-xl tw:font-extrabold tw:tracking-tight tw:text-cm-text sm:tw:text-2xl">
                ¿Qué necesitas hacer?
              </h1>
              <p class="tw:m-0 tw:mt-1 tw:text-sm tw:text-cm-dim">
                Selecciona una intención operativa y refina por herramienta, nivel o nivel de riesgo.
              </p>
            </div>
            <button
              type="button"
              class="tw:inline-flex tw:shrink-0 tw:cursor-pointer tw:items-center tw:gap-2 tw:self-start tw:rounded-xl tw:border tw:border-cm-border tw:bg-cm-accent-soft tw:px-3.5 tw:py-2 tw:text-xs tw:font-semibold tw:text-cm-text tw:transition hover:tw:border-cm-accent sm:tw:self-center"
              @click="openPromptById('COP-001')"
            >
              <span>📡 Radar Semanal Copilot &amp; IA</span>
              <span class="tw:rounded tw:bg-cm-accent tw:px-1.5 tw:py-0.5 tw:font-cm-mono tw:text-[10px] tw:text-white">
                NUEVO
              </span>
            </button>
          </div>

          <div class="tw:mt-4 tw:flex tw:flex-wrap tw:gap-2">
            <button
              type="button"
              :class="[
                'tw:cursor-pointer tw:rounded-xl tw:border tw:px-3 tw:py-1.5 tw:font-cm-mono tw:text-xs tw:font-semibold tw:transition',
                !selectedNeed
                  ? 'tw:border-cm-accent tw:bg-cm-accent tw:text-white'
                  : 'tw:border-cm-border-soft tw:bg-cm-elev tw:text-cm-dim hover:tw:text-cm-text',
              ]"
              @click="selectedNeed = ''"
            >
              Todas las intenciones
            </button>
            <button
              v-for="n in NEEDS"
              :key="n"
              type="button"
              :class="[
                'tw:cursor-pointer tw:rounded-xl tw:border tw:px-3 tw:py-1.5 tw:font-cm-mono tw:text-xs tw:font-semibold tw:transition',
                selectedNeed === n
                  ? 'tw:border-cm-accent tw:bg-cm-accent tw:text-white'
                  : 'tw:border-cm-border-soft tw:bg-cm-elev tw:text-cm-dim hover:tw:text-cm-text',
              ]"
              @click="selectedNeed = selectedNeed === n ? '' : n"
            >
              {{ n }}
            </button>
          </div>
        </section>

        <!-- Vista Catálogo / Subvistas de prompts -->
        <section v-if="view !== 'backlog' && view !== 'help'" class="tw:space-y-4">
          <!-- Barra de filtros multifaceta -->
          <div class="tw:space-y-3 tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-4">
            <div class="tw:grid tw:grid-cols-1 tw:gap-2.5 sm:tw:grid-cols-3">
              <select
                v-model="filterTool"
                class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-2 tw:text-xs tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
              >
                <option value="">Todas las herramientas</option>
                <option v-for="t in uniqueTools" :key="t" :value="t">{{ t }}</option>
              </select>

              <select
                v-model="filterLevel"
                class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-2 tw:text-xs tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
              >
                <option value="">Todos los niveles</option>
                <option value="Básico">Básico</option>
                <option value="Intermedio">Intermedio</option>
                <option value="Avanzado">Avanzado</option>
              </select>

              <select
                v-model="filterRisk"
                class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-2 tw:text-xs tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
              >
                <option value="">Todos los riesgos</option>
                <option value="Bajo">Riesgo Bajo</option>
                <option value="Medio">Riesgo Medio</option>
                <option value="Alto">Riesgo Alto</option>
              </select>
            </div>

            <div class="tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-2 tw:border-t tw:border-cm-border-soft tw:pt-3 tw:text-xs">
              <div class="tw:font-cm-mono tw:text-cm-dim">
                Mostrando <strong class="tw:text-cm-text">{{ filteredPrompts.length }}</strong> de {{ allPrompts.length }} prompts
              </div>

              <div class="tw:flex tw:items-center tw:gap-2">
                <select
                  v-model="sortBy"
                  class="tw:rounded-lg tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-2.5 tw:py-1.5 tw:text-xs tw:text-cm-text focus:tw:outline-none"
                >
                  <option value="default">Relevancia / Catálogo</option>
                  <option value="ready">Operativos primero</option>
                  <option value="title">Título (A → Z)</option>
                  <option value="level">Nivel (Básico → Avanzado)</option>
                </select>

                <div class="tw:inline-flex tw:rounded-lg tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-0.5">
                  <button
                    type="button"
                    :class="[
                      'tw:cursor-pointer tw:rounded-md tw:px-2.5 tw:py-1 tw:text-xs',
                      layout === 'grid' ? 'tw:bg-cm-accent tw:text-white' : 'tw:text-cm-dim',
                    ]"
                    title="Vista tarjetas"
                    @click="layout = 'grid'"
                  >
                    ▦
                  </button>
                  <button
                    type="button"
                    :class="[
                      'tw:cursor-pointer tw:rounded-md tw:px-2.5 tw:py-1 tw:text-xs',
                      layout === 'list' ? 'tw:bg-cm-accent tw:text-white' : 'tw:text-cm-dim',
                    ]"
                    title="Vista lista compacta"
                    @click="layout = 'list'"
                  >
                    ☰
                  </button>
                </div>

                <button
                  v-if="hasActiveFilters"
                  type="button"
                  class="tw:cursor-pointer tw:rounded-lg tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-2.5 tw:py-1.5 tw:text-xs tw:font-medium tw:text-cm-accent hover:tw:border-cm-accent"
                  @click="clearFilters"
                >
                  Limpiar
                </button>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div
            v-if="filteredPrompts.length === 0"
            class="tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-10 tw:text-center"
          >
            <div class="tw:mb-2 tw:text-3xl">🔍</div>
            <h3 class="tw:m-0 tw:font-cm-display tw:text-lg tw:font-bold tw:text-cm-text">
              Sin coincidencias
            </h3>
            <p class="tw:m-0 tw:mt-1 tw:text-xs tw:text-cm-dim">
              Prueba limpiando alguno de los filtros activos o cambiando el término de búsqueda.
            </p>
          </div>

          <!-- Grid / List de Prompts -->
          <div
            v-else
            :class="
              layout === 'grid'
                ? 'tw:grid tw:grid-cols-1 tw:gap-4 md:tw:grid-cols-2 xl:tw:grid-cols-3'
                : 'tw:flex tw:flex-col tw:gap-2.5'
            "
          >
            <article
              v-for="p in filteredPrompts"
              :key="p.id"
              :class="[
                'tw:group tw:flex tw:cursor-pointer tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:transition-all tw:duration-200 hover:tw:-translate-y-0.5 hover:tw:border-cm-accent',
                layout === 'grid'
                  ? 'tw:flex-col tw:p-5'
                  : 'tw:flex-col tw:justify-between tw:gap-3 tw:p-4 sm:tw:flex-row sm:tw:items-center',
              ]"
              @click="selectedPrompt = p"
            >
              <div class="tw:flex tw:flex-1 tw:flex-col">
                <div class="tw:flex tw:items-center tw:justify-between tw:gap-2">
                  <div class="tw:flex tw:items-center tw:gap-1.5">
                    <span class="tw:rounded-md tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-2 tw:py-0.5 tw:font-cm-mono tw:text-[10.5px] tw:font-semibold tw:text-cm-dim">
                      {{ p.id }}
                    </span>
                    <span
                      :class="[
                        'tw:rounded-full tw:px-2 tw:py-0.5 tw:font-cm-mono tw:text-[10px] tw:font-semibold',
                        isPending(p)
                          ? 'tw:bg-amber-500/10 tw:text-amber-400'
                          : 'tw:bg-emerald-500/10 tw:text-emerald-400',
                      ]"
                    >
                      {{ isPending(p) ? 'Pendiente' : 'Listo' }}
                    </span>
                  </div>

                  <button
                    type="button"
                    class="tw:cursor-pointer tw:text-base tw:transition hover:tw:scale-110"
                    :class="favorites.has(p.id) ? 'tw:text-amber-400' : 'tw:text-cm-faint hover:tw:text-amber-400'"
                    :aria-label="favorites.has(p.id) ? 'Quitar favorito' : 'Marcar favorito'"
                    @click.stop="toggleFavorite(p.id)"
                  >
                    {{ favorites.has(p.id) ? '★' : '☆' }}
                  </button>
                </div>

                <h3 class="tw:m-0 tw:mt-3 tw:font-cm-display tw:text-base tw:font-bold tw:text-cm-text group-hover:tw:text-cm-accent">
                  {{ p.title }}
                </h3>
                <p class="tw:m-0 tw:mt-1.5 tw:line-clamp-2 tw:text-xs tw:leading-relaxed tw:text-cm-dim">
                  {{ p.description }}
                </p>

                <div class="tw:mt-3 tw:flex tw:flex-wrap tw:gap-1.5">
                  <span class="tw:rounded-md tw:bg-cm-accent-soft tw:px-2 tw:py-0.5 tw:font-cm-mono tw:text-[10px] tw:font-medium tw:text-cm-accent">
                    {{ p.primaryTool }}
                  </span>
                  <span class="tw:rounded-md tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-2 tw:py-0.5 tw:font-cm-mono tw:text-[10px] tw:text-cm-faint">
                    {{ p.level }}
                  </span>
                  <span
                    v-if="p.daily"
                    class="tw:rounded-md tw:bg-cm-teal-soft tw:px-2 tw:py-0.5 tw:font-cm-mono tw:text-[10px] tw:font-semibold tw:text-cm-teal"
                  >
                    Diario
                  </span>
                </div>
              </div>

              <div
                :class="
                  layout === 'grid'
                    ? 'tw:mt-4 tw:flex tw:items-center tw:justify-between tw:border-t tw:border-cm-border-soft tw:pt-3'
                    : 'tw:flex tw:shrink-0 tw:items-center tw:gap-2'
                "
              >
                <span class="tw:font-cm-mono tw:text-[10.5px] tw:text-cm-faint">{{ p.need }}</span>
                <button
                  v-if="!isPending(p)"
                  type="button"
                  class="tw:cursor-pointer tw:rounded-lg tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-2.5 tw:py-1 tw:font-cm-mono tw:text-[11px] tw:font-semibold tw:text-cm-text hover:tw:border-cm-accent hover:tw:text-cm-accent"
                  @click.stop="quickCopyPrompt(p)"
                >
                  📋 Copiar
                </button>
              </div>
            </article>
          </div>
        </section>

        <!-- Vista Backlog -->
        <section v-else-if="view === 'backlog'" class="tw:space-y-4">
          <div class="tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-5">
            <h2 class="tw:m-0 tw:font-cm-display tw:text-lg tw:font-bold tw:text-cm-text">
              Backlog de Capacidades y Prompts
            </h2>
            <p class="tw:m-0 tw:mt-1 tw:text-xs tw:text-cm-dim">
              Iniciativas identificadas pendientes de redacción. Puedes promover cualquiera directamente a un nuevo prompt personal.
            </p>
          </div>
          <div class="tw:grid tw:grid-cols-1 tw:gap-4 sm:tw:grid-cols-2 lg:tw:grid-cols-3">
            <div
              v-for="(b, idx) in BACKLOG"
              :key="idx"
              class="tw:flex tw:flex-col tw:justify-between tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-5"
            >
              <div>
                <span class="tw:font-cm-mono tw:text-[10.5px] tw:font-semibold tw:text-cm-teal">
                  IDEA #0{{ idx + 1 }}
                </span>
                <h3 class="tw:m-0 tw:mt-1.5 tw:font-cm-display tw:text-base tw:font-bold tw:text-cm-text">
                  {{ b.title }}
                </h3>
                <p class="tw:m-0 tw:mt-1.5 tw:text-xs tw:leading-relaxed tw:text-cm-dim">
                  {{ b.objective }}
                </p>
              </div>
              <button
                type="button"
                class="tw:mt-4 tw:cursor-pointer tw:self-start tw:rounded-xl tw:border tw:border-cm-border tw:bg-cm-accent-soft tw:px-3 tw:py-1.5 tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-cm-accent hover:tw:bg-cm-accent hover:tw:text-white"
                @click="openCreateEditor({ title: b.title, description: b.objective })"
              >
                Promover a prompt →
              </button>
            </div>
          </div>
        </section>

        <!-- Vista Gobernanza DSI -->
        <section v-else-if="view === 'help'" class="tw:space-y-4">
          <div class="tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3 tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-5">
            <div>
              <h2 class="tw:m-0 tw:font-cm-display tw:text-lg tw:font-bold tw:text-cm-text">
                Gobernanza Global de Prompts DSI
              </h2>
              <p class="tw:m-0 tw:mt-1 tw:text-xs tw:text-cm-dim">
                Principios de seguridad, rigor factual y control de calidad aplicables a todas las interacciones con IA.
              </p>
            </div>
            <button
              type="button"
              class="tw:cursor-pointer tw:rounded-xl tw:bg-cm-accent tw:px-3.5 tw:py-2 tw:text-xs tw:font-semibold tw:text-white hover:tw:opacity-90"
              @click="copyGovSystemBlock"
            >
              Copiar bloque de reglas para System Prompt
            </button>
          </div>

          <div class="tw:grid tw:grid-cols-1 tw:gap-4 sm:tw:grid-cols-2 lg:tw:grid-cols-4">
            <div
              v-for="([rule, desc], idx) in GOV"
              :key="idx"
              class="tw:rounded-2xl tw:border tw:border-cm-border-soft tw:border-t-2 tw:border-t-cm-accent tw:bg-cm-card tw:p-4"
            >
              <div class="tw:font-cm-mono tw:text-xs tw:font-bold tw:text-cm-accent">{{ rule }}</div>
              <p class="tw:m-0 tw:mt-1.5 tw:text-xs tw:leading-relaxed tw:text-cm-dim">{{ desc }}</p>
            </div>
          </div>
        </section>
      </main>
    </div>

    <!-- Modal Detalle -->
    <PromptDetailModal
      :prompt="selectedPrompt"
      :is-favorite="selectedPrompt ? favorites.has(selectedPrompt.id) : false"
      :all-prompts="allPrompts"
      @close="selectedPrompt = null"
      @copy="handleCopyText"
      @toggle-favorite="toggleFavorite"
      @open-related="selectedPrompt = $event"
      @edit="openCreateEditor($event)"
      @clone="cloneToPersonal"
      @delete="requestDeletePrompt"
    />

    <!-- Modal Editor -->
    <PromptEditorModal
      :open="editorOpen"
      :initial-data="editorInitialData"
      @close="editorOpen = false"
      @save="handleSavePrompt"
    />

    <!-- Modal Gestión JSON -->
    <div
      v-if="dataModalOpen"
      class="tw:fixed tw:inset-0 tw:z-50 tw:flex tw:items-center tw:justify-center tw:bg-slate-950/70 tw:p-4 tw:backdrop-blur-sm"
      @click.self="dataModalOpen = false"
    >
      <div class="tw:w-full tw:max-w-lg tw:space-y-4 tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-6 tw:shadow-2xl">
        <div class="tw:flex tw:items-center tw:justify-between">
          <h3 class="tw:m-0 tw:font-cm-display tw:text-lg tw:font-bold tw:text-cm-text">
            Importar y Exportar Datos
          </h3>
          <button
            type="button"
            class="tw:cursor-pointer tw:text-cm-dim hover:tw:text-cm-text"
            @click="dataModalOpen = false"
          >
            ✕
          </button>
        </div>

        <div class="tw:space-y-3 tw:text-xs tw:text-cm-dim">
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-4">
            <div class="tw:font-semibold tw:text-cm-text">Exportar respaldo JSON</div>
            <p class="tw:m-0 tw:mt-1">Descarga tus prompts personales y lista de favoritos en un archivo JSON.</p>
            <button
              type="button"
              class="tw:mt-3 tw:cursor-pointer tw:rounded-xl tw:bg-cm-accent tw:px-3.5 tw:py-2 tw:font-semibold tw:text-white"
              @click="exportPersonalData"
            >
              Descargar backup JSON
            </button>
          </div>

          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-4">
            <div class="tw:font-semibold tw:text-cm-text">Importar archivo JSON</div>
            <div class="tw:mt-2 tw:flex tw:gap-3">
              <label class="tw:flex tw:items-center tw:gap-1.5">
                <input v-model="importMode" type="radio" value="merge"> Combinar con existentes
              </label>
              <label class="tw:flex tw:items-center tw:gap-1.5">
                <input v-model="importMode" type="radio" value="replace"> Reemplazar personales
              </label>
            </div>
            <button
              type="button"
              class="tw:mt-3 tw:cursor-pointer tw:rounded-xl tw:border tw:border-cm-border tw:bg-cm-elev tw:px-3.5 tw:py-2 tw:font-semibold tw:text-cm-text hover:tw:border-cm-accent"
              @click="fileInputRef?.click()"
            >
              Seleccionar archivo .json
            </button>
            <input ref="fileInputRef" type="file" accept=".json,application/json" hidden @change="handleImportFile">
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Confirmación -->
    <div
      v-if="confirmModal.open"
      class="tw:fixed tw:inset-0 tw:z-50 tw:flex tw:items-center tw:justify-center tw:bg-slate-950/70 tw:p-4 tw:backdrop-blur-sm"
    >
      <div class="tw:w-full tw:max-w-md tw:space-y-4 tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:p-6 tw:shadow-2xl">
        <h3 class="tw:m-0 tw:font-cm-display tw:text-base tw:font-bold tw:text-cm-text">{{ confirmModal.title }}</h3>
        <p class="tw:m-0 tw:text-xs tw:leading-relaxed tw:text-cm-dim">{{ confirmModal.message }}</p>
        <div class="tw:flex tw:justify-end tw:gap-2">
          <button
            type="button"
            class="tw:cursor-pointer tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:px-4 tw:py-2 tw:text-xs tw:font-semibold tw:text-cm-dim"
            @click="confirmModal.open = false"
          >
            Cancelar
          </button>
          <button
            type="button"
            class="tw:cursor-pointer tw:rounded-xl tw:bg-rose-600 tw:px-4 tw:py-2 tw:text-xs tw:font-semibold tw:text-white"
            @click="confirmModal.onAccept?.()"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <div
      v-if="toastVisible"
      class="tw:fixed tw:right-5 tw:bottom-5 tw:z-50 tw:rounded-xl tw:border tw:border-cm-border tw:bg-cm-elev tw:px-4 tw:py-2.5 tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-cm-text tw:shadow-xl"
    >
      {{ toastMsg }}
    </div>
  </div>
</template>
