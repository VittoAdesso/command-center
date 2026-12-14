<script setup>
import { ref, watch, onMounted, nextTick } from 'vue'
import { usePageEnv } from '../../composables/usePageEnv'
import { useModuleScript } from '../../composables/useModuleScript'
import { getInfraGuide } from './guiaRegistry'

const props = defineProps({
  slug: { type: String, required: true },
})

const rootRef = ref(null)
const guide = ref(null)
const theme = ref('dark')
const showTopBtn = ref(false)

usePageEnv({
  title: 'Centro de Mando · Guía Técnica',
  htmlClass: ['mod-infra-guia', 'tw:scroll-smooth'],
})

async function loadGuide(slug) {
  const data = await getInfraGuide(slug)
  guide.value = data
  if (data?.title) {
    document.title = `${data.title} · Centro de Mando`
  }
  await nextTick()
  injectCopyButtons()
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

function injectCopyButtons() {
  const root = rootRef.value
  if (!root) return
  root.querySelectorAll('pre').forEach((pre) => {
    if (pre.querySelector('.infra-copy-btn')) return
    const code = pre.querySelector('code')
    if (!code) return

    pre.style.position = 'relative'
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'infra-copy-btn'
    btn.textContent = 'Copiar'
    btn.setAttribute('aria-label', 'Copiar código al portapapeles')
    btn.addEventListener('click', async () => {
      const text = code.textContent || ''
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text)
        } else {
          const ta = document.createElement('textarea')
          ta.value = text
          ta.style.position = 'fixed'
          ta.style.opacity = '0'
          document.body.appendChild(ta)
          ta.select()
          document.execCommand('copy')
          ta.remove()
        }
        btn.textContent = '✓ Copiado'
        btn.classList.add('copied')
        setTimeout(() => {
          btn.textContent = 'Copiar'
          btn.classList.remove('copied')
        }, 1800)
      } catch {
        btn.textContent = 'Error'
      }
    })
    pre.appendChild(btn)
  })
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  theme.value = localStorage.getItem('cm-theme') || localStorage.getItem('cm-index-theme') || 'dark'
})

watch(
  () => props.slug,
  (slug) => {
    loadGuide(slug)
  },
  { immediate: true },
)

useModuleScript(rootRef, ({ on }) => {
  on(
    window,
    'scroll',
    () => {
      showTopBtn.value = window.scrollY > 360
    },
    { passive: true },
  )
})
</script>

<template>
  <div ref="rootRef" class="infra-root">
    <!-- Topbar Unificada -->
    <header class="infra-topbar">
      <div class="infra-topbar-inner">
        <div class="infra-brand">
          <span class="infra-logo-icon" aria-hidden="true">📡</span>
          <span>Centro de Mando</span>
          <span v-if="guide" class="infra-badge-fam">{{ guide.badgeFam }}</span>
          <span class="infra-badge-ver">IMA Ibérica · DSI</span>
        </div>

        <button
          type="button"
          class="infra-theme-btn"
          :aria-label="theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
          @click="toggleTheme"
        >
          {{ theme === 'dark' ? '🌙' : '☀️' }}
        </button>
      </div>
    </header>

    <main v-if="guide" id="contenido" class="infra-wrap">
      <!-- Hero Unificado -->
      <header class="infra-hero">
        <p class="infra-eyebrow">{{ guide.eyebrow }}</p>
        <h1 v-html="guide.titleHtml" />
        <p v-if="guide.subtitle" class="infra-sub">{{ guide.subtitle }}</p>
        <nav v-if="guide.jumps?.length" class="infra-jumps" aria-label="Secciones de la guía">
          <a
            v-for="j in guide.jumps"
            :key="j.href"
            class="infra-jump"
            :href="j.href"
          >
            {{ j.label }}
          </a>
        </nav>
      </header>

      <!-- Secciones de contenido -->
      <div class="infra-content" v-html="guide.bodyHtml" />
    </main>

    <footer v-if="guide" class="infra-foot">
      <div class="infra-wrap infra-foot-bar">
        <div class="infra-foot-brand">
          <strong>Vittorio ADESSO</strong>
          <small>DSI · IA y Automatización | IMA Ibérica</small>
        </div>
        <span class="infra-foot-tag">Centro de Formación · {{ guide.title }}</span>
      </div>
    </footer>

    <!-- Volver arriba -->
    <button
      type="button"
      class="infra-top-btn"
      :class="{ show: showTopBtn }"
      aria-label="Volver arriba"
      @click="scrollToTop"
    >
      ↑
    </button>
  </div>
</template>

<style>
html.mod-infra-guia {
  --bg: var(--cm-bg);
  --bg-elev: var(--cm-bg-elev);
  --bg-card: var(--cm-bg-card);
  --border: var(--cm-border);
  --border-soft: var(--cm-border-soft);
  --text: var(--cm-text);
  --text-dim: var(--cm-text-dim);
  --text-faint: var(--cm-text-faint);
  --accent: var(--cm-accent);
  --accent-soft: var(--cm-accent-soft);
  --teal: var(--cm-teal);
  --teal-soft: var(--cm-teal-soft);
  --shadow: var(--cm-shadow);
  scroll-behavior: smooth;
}

html.mod-infra-guia body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: 'Manrope', system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
}

html.mod-infra-guia *,
html.mod-infra-guia *::before,
html.mod-infra-guia *::after {
  box-sizing: border-box;
}

/* Topbar */
.infra-topbar {
  position: sticky;
  top: 0;
  z-index: 40;
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  background: color-mix(in srgb, var(--bg) 85%, transparent);
  border-bottom: 1px solid var(--border-soft);
}
.infra-topbar::before {
  content: '';
  display: block;
  height: 3px;
  background: linear-gradient(90deg, var(--teal), var(--accent), #a855f7);
}
.infra-topbar-inner {
  max-width: 1080px;
  margin: 0 auto;
  padding: 12px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.infra-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 800;
  font-size: 17px;
  color: var(--text);
  flex-wrap: wrap;
}
.infra-badge-fam {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10.5px;
  font-weight: 600;
  color: var(--text-dim);
  background: var(--bg-elev);
  border: 1px solid var(--border-soft);
  padding: 2px 9px;
  border-radius: 999px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.infra-badge-ver {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10.5px;
  font-weight: 700;
  color: var(--teal);
  background: var(--teal-soft);
  padding: 2px 9px;
  border-radius: 999px;
}
.infra-theme-btn {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  border: 1px solid var(--border-soft);
  background: var(--bg-card);
  color: var(--text);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  transition: transform 0.15s ease, border-color 0.15s ease;
}
.infra-theme-btn:hover {
  border-color: var(--accent);
  transform: scale(1.06);
}

/* Container */
.infra-wrap {
  max-width: 1080px;
  margin: 0 auto;
  padding: 28px 24px 64px;
}

/* Hero */
.infra-hero {
  margin-bottom: 26px;
  padding: clamp(24px, 4vw, 44px);
  border-radius: 20px;
  border: 1px solid var(--border-soft);
  background: linear-gradient(135deg, var(--accent-soft), var(--bg-card) 68%);
  box-shadow: var(--shadow);
}
.infra-eyebrow {
  margin: 0 0 8px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--teal);
}
.infra-hero h1 {
  margin: 0 0 12px;
  font-family: 'Bricolage Grotesque', sans-serif;
  font-size: clamp(28px, 4.2vw, 46px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--text);
}
.infra-hero h1 span {
  color: var(--accent);
}
.infra-sub {
  margin: 0;
  max-width: 72ch;
  color: var(--text-dim);
  font-size: 16px;
}
.infra-jumps {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
}
.infra-jump {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid var(--border-soft);
  background: var(--bg-elev);
  color: var(--text-dim);
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.15s ease;
}
.infra-jump:hover {
  border-color: var(--accent);
  color: var(--text);
  background: var(--accent-soft);
}

/* Sections & Content */
.infra-content section {
  margin-block: 20px;
  padding: clamp(20px, 2.5vw, 30px);
  border-radius: 16px;
  border: 1px solid var(--border-soft);
  background: var(--bg-card);
  box-shadow: var(--shadow);
  scroll-margin-top: 84px;
}
.infra-content h2 {
  margin: 0 0 14px;
  font-family: 'Bricolage Grotesque', sans-serif;
  font-size: clamp(20px, 2.2vw, 25px);
  font-weight: 700;
  line-height: 1.2;
  color: var(--text);
}
.infra-content h3 {
  margin: 16px 0 8px;
  font-family: 'Bricolage Grotesque', sans-serif;
  font-size: 17px;
  font-weight: 700;
  color: var(--text);
}
.infra-content p,
.infra-content li,
.infra-content dd {
  color: var(--text-dim);
  max-width: 78ch;
}
.infra-content strong,
.infra-content b,
.infra-content dt {
  color: var(--text);
}
.infra-content a {
  color: var(--teal);
  text-underline-offset: 3px;
}
.infra-content a:hover {
  color: var(--accent);
}
.infra-content ul,
.infra-content ol {
  margin: 8px 0;
  padding-left: 22px;
}
.infra-content li + li {
  margin-top: 6px;
}
.infra-content li small {
  display: block;
  color: var(--text-faint);
  font-size: 13px;
}

/* Concept & Card Grids (.concepts, .grid, .roles, .pair) */
.infra-content .concepts,
.infra-content .grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin: 12px 0 4px;
}
.infra-content .concepts > div,
.infra-content .grid > .card {
  border: 1px solid var(--border-soft);
  border-top: 3px solid var(--accent);
  background: var(--bg-elev);
  border-radius: 12px;
  padding: 15px 16px;
  min-width: 0;
  overflow-wrap: anywhere;
}
.infra-content .card {
  border: 1px solid var(--border-soft);
  background: var(--bg-elev);
  border-radius: 12px;
  padding: 16px 18px;
  min-width: 0;
}
.infra-content dt {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 700;
  font-size: 15.5px;
  margin-bottom: 4px;
}
.infra-content dd {
  margin: 0;
  font-size: 14px;
  line-height: 1.55;
}
.infra-content .roles,
.infra-content .pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 10px;
}
.infra-content .roles > div,
.infra-content .pair > article,
.infra-content .pair > section {
  margin: 0;
  padding: 16px;
  border: 1px solid var(--border-soft);
  border-radius: 12px;
  background: var(--bg-elev);
  min-width: 0;
}
.infra-content .roles h3,
.infra-content .pair h3 {
  margin-top: 0;
}

/* Flow diagrams (telefonia-arquitectura-pro) */
.infra-content .flow {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  margin: 12px 0;
}
.infra-content .flow span {
  border: 1px solid var(--border);
  background: var(--accent-soft);
  color: var(--text);
  border-radius: 10px;
  padding: 6px 12px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 12.5px;
  font-weight: 600;
}
.infra-content .flow i {
  font-style: normal;
  color: var(--teal);
  font-weight: 700;
}

/* Callouts & Practice (.nota, .note, details.nota) */
.infra-content .nota,
.infra-content .note {
  margin-top: 14px;
  padding: 13px 16px;
  border-left: 3px solid var(--accent);
  background: var(--accent-soft);
  border-radius: 10px;
  font-size: 14.5px;
  color: var(--text);
}
.infra-content details.nota summary {
  cursor: pointer;
  color: var(--text);
}

/* Code & Pre */
.infra-content code {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.88em;
  background: var(--bg-elev);
  border: 1px solid var(--border-soft);
  color: var(--teal);
  padding: 1px 6px;
  border-radius: 6px;
  overflow-wrap: anywhere;
}
.infra-content kbd {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.84em;
  background: var(--bg-elev);
  border: 1px solid var(--border);
  border-bottom-width: 2px;
  color: var(--text);
  padding: 1px 6px;
  border-radius: 6px;
  white-space: nowrap;
}
.infra-content pre {
  position: relative;
  background: var(--bg-elev);
  border: 1px solid var(--border-soft);
  border-radius: 12px;
  padding: 14px 16px;
  padding-right: 84px;
  margin: 10px 0;
  overflow-x: auto;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.infra-content pre code {
  background: transparent;
  border: 0;
  padding: 0;
  color: var(--text);
  font-size: 13px;
  line-height: 1.6;
}
.infra-copy-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 4px 10px;
  border-radius: 8px;
  border: 1px solid var(--border-soft);
  background: var(--bg-card);
  color: var(--text-dim);
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}
.infra-copy-btn:hover {
  border-color: var(--accent);
  color: var(--text);
}
.infra-copy-btn.copied {
  border-color: var(--teal);
  color: var(--teal);
}

/* Tables */
.infra-content .scroll {
  overflow-x: auto;
  max-width: 100%;
  border: 1px solid var(--border-soft);
  border-radius: 12px;
  margin: 12px 0;
}
.infra-content table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}
.infra-content th,
.infra-content td {
  text-align: left;
  padding: 10px 14px;
  border-bottom: 1px solid var(--border-soft);
  vertical-align: top;
}
.infra-content thead th {
  background: var(--bg-elev);
  font-family: 'JetBrains Mono', monospace;
  font-size: 11.5px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--text-faint);
}
.infra-content tbody th {
  font-weight: 600;
  color: var(--text);
}
.infra-content caption {
  text-align: left;
  padding: 10px 14px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  color: var(--text-faint);
}

/* Footer */
.infra-foot {
  border-top: 1px solid var(--border-soft);
  background: var(--bg-elev);
}
.infra-foot-bar {
  padding: 20px 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.infra-foot-brand {
  display: grid;
  font-size: 13.5px;
}
.infra-foot-brand small,
.infra-foot-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 11.5px;
  color: var(--text-faint);
}

/* Top button */
.infra-top-btn {
  position: fixed;
  right: 22px;
  bottom: 22px;
  z-index: 40;
  width: 42px;
  height: 42px;
  border-radius: 999px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  color: var(--accent);
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow);
  opacity: 0;
  visibility: hidden;
  transform: translateY(8px);
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.infra-top-btn.show {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

@media (max-width: 900px) {
  .infra-content .concepts,
  .infra-content .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 640px) {
  .infra-content .concepts,
  .infra-content .grid,
  .infra-content .roles,
  .infra-content .pair {
    grid-template-columns: minmax(0, 1fr);
  }
  .infra-wrap {
    padding: 18px 16px 56px;
  }
}
</style>
