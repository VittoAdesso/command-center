<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { usePageEnv } from '../../composables/usePageEnv'
import { WebCADApp } from './WebCADEngine'

usePageEnv({
  title: 'WebCAD Studio — Diseño CAD 2D · Centro de Mando',
  htmlClass: ['mod-webcad'],
  bodyClass: [
    'tw-page',
    'tw:m-0',
    'tw:h-screen',
    'tw:w-screen',
    'tw:overflow-hidden',
    'tw:bg-[#090d16]',
    'tw:text-slate-200',
    'tw:font-cm-body',
  ],
})

const rootRef = ref(null)
let engine = null

onMounted(() => {
  engine = new WebCADApp(rootRef.value)
})

onUnmounted(() => {
  engine?.destroy()
  engine = null
})
</script>

<template>
  <div ref="rootRef" class="webcad-root tw:flex tw:h-screen tw:w-screen tw:flex-col tw:bg-[#090d16] tw:text-slate-200">
    <!-- TOP RIBBON / HEADER -->
    <header
      class="tw:z-20 tw:flex tw:h-12 tw:shrink-0 tw:items-center tw:justify-between tw:gap-2 tw:border-b tw:border-white/10 tw:bg-[#0f172a] tw:px-2 sm:tw:px-4"
    >
      <!-- Brand & Mobile Left Toggle -->
      <div class="tw:flex tw:items-center tw:gap-2">
        <button
          id="btn-toggle-tools"
          type="button"
          class="tw:cursor-pointer tw:rounded-lg tw:bg-[#1e293b] tw:p-2 tw:text-cyan-400 hover:tw:bg-[#334155] md:tw:hidden"
          title="Herramientas"
        >
          <svg class="tw:h-4 tw:w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div class="tw:flex tw:items-center tw:gap-2">
          <div
            class="tw:flex tw:h-7 tw:w-7 tw:items-center tw:justify-center tw:rounded-lg tw:bg-gradient-to-br tw:from-cyan-500 tw:to-indigo-600 tw:shadow-md tw:shadow-cyan-500/20"
          >
            <svg class="tw:h-4 tw:w-4 tw:text-white" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 21L21 3M3 3h6v6H3V3zm12 12h6v6h-6v-6z" />
            </svg>
          </div>
          <div class="tw:leading-tight">
            <span class="tw:font-cm-display tw:text-sm tw:font-bold tw:tracking-tight tw:text-white">WebCAD</span>
            <span
              class="tw:ml-1.5 tw:hidden tw:rounded tw:border tw:border-cyan-500/30 tw:bg-cyan-500/15 tw:px-1.5 tw:py-0.5 tw:font-cm-mono tw:text-[10px] tw:font-semibold tw:uppercase tw:tracking-wider tw:text-cyan-400 sm:tw:inline-block"
            >
              2D Studio
            </span>
          </div>
        </div>
      </div>

      <!-- Center File & History Actions -->
      <div class="tw:flex tw:items-center tw:gap-1 tw:overflow-x-auto tw:py-1 sm:tw:gap-1.5">
        <button
          type="button"
          class="tw:flex tw:cursor-pointer tw:items-center tw:gap-1.5 tw:rounded-lg tw:bg-[#1e293b] tw:px-2.5 tw:py-1.5 tw:text-xs tw:font-medium tw:text-slate-200 tw:transition hover:tw:bg-[#334155]"
          title="Nuevo plano en blanco"
          @click="engine?.newDrawing()"
        >
          <svg class="tw:h-3.5 tw:w-3.5 tw:text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span class="tw:hidden lg:tw:inline">Nuevo</span>
        </button>

        <button
          type="button"
          class="tw:flex tw:cursor-pointer tw:items-center tw:gap-1.5 tw:rounded-lg tw:bg-[#1e293b] tw:px-2.5 tw:py-1.5 tw:text-xs tw:font-medium tw:text-cyan-300 tw:transition hover:tw:bg-[#334155]"
          title="Cargar plano arquitectónico de ejemplo"
          @click="engine?.loadSamplePlan()"
        >
          <svg class="tw:h-3.5 tw:w-3.5 tw:text-cyan-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
          <span class="tw:hidden sm:tw:inline">Ejemplo</span>
        </button>

        <div class="tw:mx-0.5 tw:h-4 tw:w-px tw:bg-white/10" />

        <button
          id="btn-undo"
          type="button"
          class="tw:cursor-pointer tw:rounded-lg tw:bg-[#1e293b] tw:p-1.5 tw:text-slate-300 tw:transition hover:tw:bg-[#334155] disabled:tw:opacity-40"
          title="Deshacer (Ctrl+Z)"
          @click="engine?.undo()"
        >
          <svg class="tw:h-4 tw:w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
          </svg>
        </button>
        <button
          id="btn-redo"
          type="button"
          class="tw:cursor-pointer tw:rounded-lg tw:bg-[#1e293b] tw:p-1.5 tw:text-slate-300 tw:transition hover:tw:bg-[#334155] disabled:tw:opacity-40"
          title="Rehacer (Ctrl+Y)"
          @click="engine?.redo()"
        >
          <svg class="tw:h-4 tw:w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 10h-10a8 8 0 00-8 8v2M21 10l-6 6m6-6l-6-6" />
          </svg>
        </button>

        <div class="tw:mx-0.5 tw:h-4 tw:w-px tw:bg-white/10" />

        <label
          class="tw:flex tw:cursor-pointer tw:items-center tw:gap-1.5 tw:rounded-lg tw:bg-[#1e293b] tw:px-2.5 tw:py-1.5 tw:text-xs tw:font-medium tw:text-slate-200 tw:transition hover:tw:bg-[#334155]"
          title="Abrir archivo JSON"
        >
          <svg class="tw:h-3.5 tw:w-3.5 tw:text-amber-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
          </svg>
          <span class="tw:hidden xl:tw:inline">Abrir</span>
          <input id="file-import" type="file" accept=".json" class="tw:hidden">
        </label>

        <button
          type="button"
          class="tw:flex tw:cursor-pointer tw:items-center tw:gap-1.5 tw:rounded-lg tw:bg-[#1e293b] tw:px-2.5 tw:py-1.5 tw:text-xs tw:font-medium tw:text-slate-200 tw:transition hover:tw:bg-[#334155]"
          title="Guardar proyecto JSON"
          @click="engine?.exportJSON()"
        >
          <svg class="tw:h-3.5 tw:w-3.5 tw:text-emerald-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
          </svg>
          <span class="tw:hidden xl:tw:inline">Guardar</span>
        </button>

        <button
          type="button"
          class="tw:flex tw:cursor-pointer tw:items-center tw:gap-1.5 tw:rounded-lg tw:bg-cyan-600 tw:px-2.5 tw:py-1.5 tw:text-xs tw:font-semibold tw:text-white tw:shadow-sm tw:transition hover:tw:bg-cyan-500"
          title="Exportar archivo compatible con AutoCAD (.DXF)"
          @click="engine?.exportDXF()"
        >
          <svg class="tw:h-3.5 tw:w-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>DXF</span>
        </button>

        <button
          type="button"
          class="tw:hidden tw:cursor-pointer tw:items-center tw:gap-1 tw:rounded-lg tw:bg-[#1e293b] tw:px-2.5 tw:py-1.5 tw:text-xs tw:font-medium tw:text-slate-200 tw:transition hover:tw:bg-[#334155] sm:tw:flex"
          title="Exportar imagen PNG"
          @click="engine?.exportPNG()"
        >
          <span>PNG</span>
        </button>
      </div>

      <!-- Right Panel Toggle (Mobile/Tablet) -->
      <div class="tw:flex tw:items-center tw:gap-1.5">
        <button
          id="btn-toggle-props"
          type="button"
          class="tw:cursor-pointer tw:rounded-lg tw:bg-[#1e293b] tw:p-2 tw:text-amber-400 hover:tw:bg-[#334155] lg:tw:hidden"
          title="Capas y Propiedades"
        >
          <svg class="tw:h-4 tw:w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
        </button>
      </div>
    </header>

    <!-- MAIN WORKSPACE -->
    <div class="tw:relative tw:flex tw:flex-1 tw:overflow-hidden">
      <!-- LEFT TOOLBAR -->
      <aside
        id="left-toolbar"
        class="tw:fixed tw:inset-y-12 tw:left-0 tw:z-30 tw:flex tw:w-16 tw:-translate-x-full tw:flex-col tw:items-center tw:gap-1 tw:overflow-y-auto tw:border-r tw:border-white/10 tw:bg-[#0f172a] tw:py-2.5 tw:transition-transform sm:tw:w-20 md:tw:static md:tw:translate-x-0"
      >
        <span class="tw:mb-0.5 tw:font-cm-mono tw:text-[9px] tw:font-bold tw:uppercase tw:tracking-wider tw:text-slate-500">
          Dibujo
        </span>

        <button
          type="button"
          data-tool="select"
          class="tool-btn tw:flex tw:w-14 tw:cursor-pointer tw:flex-col tw:items-center tw:justify-center tw:gap-1 tw:rounded-xl tw:border tw:border-cyan-500/40 tw:bg-cyan-500/20 tw:py-2 tw:text-[10px] tw:font-medium tw:text-cyan-300 tw:transition sm:tw:w-16"
          title="Seleccionar / Pinzamientos (Esc)"
        >
          <svg class="tw:h-4 tw:w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5" />
          </svg>
          <span>Select</span>
        </button>

        <button
          type="button"
          data-tool="line"
          class="tool-btn tw:flex tw:w-14 tw:cursor-pointer tw:flex-col tw:items-center tw:justify-center tw:gap-1 tw:rounded-xl tw:border tw:border-transparent tw:py-2 tw:text-[10px] tw:font-medium tw:text-slate-300 tw:transition hover:tw:bg-[#1e293b] sm:tw:w-16"
          title="Línea (L)"
        >
          <svg class="tw:h-4 tw:w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <circle cx="5" cy="19" r="2" />
            <circle cx="19" cy="5" r="2" />
            <path stroke-linecap="round" d="M6.5 17.5l11-11" />
          </svg>
          <span>Línea</span>
        </button>

        <button
          type="button"
          data-tool="polyline"
          class="tool-btn tw:flex tw:w-14 tw:cursor-pointer tw:flex-col tw:items-center tw:justify-center tw:gap-1 tw:rounded-xl tw:border tw:border-transparent tw:py-2 tw:text-[10px] tw:font-medium tw:text-slate-300 tw:transition hover:tw:bg-[#1e293b] sm:tw:w-16"
          title="Polilínea (PL)"
        >
          <svg class="tw:h-4 tw:w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 17l5-10 6 8 5-9" />
            <circle cx="4" cy="17" r="1.5" />
            <circle cx="9" cy="7" r="1.5" />
            <circle cx="15" cy="15" r="1.5" />
            <circle cx="20" cy="6" r="1.5" />
          </svg>
          <span>Polilínea</span>
        </button>

        <button
          type="button"
          data-tool="rect"
          class="tool-btn tw:flex tw:w-14 tw:cursor-pointer tw:flex-col tw:items-center tw:justify-center tw:gap-1 tw:rounded-xl tw:border tw:border-transparent tw:py-2 tw:text-[10px] tw:font-medium tw:text-slate-300 tw:transition hover:tw:bg-[#1e293b] sm:tw:w-16"
          title="Rectángulo (REC)"
        >
          <svg class="tw:h-4 tw:w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <rect x="4" y="6" width="16" height="12" rx="1" />
          </svg>
          <span>Rectáng.</span>
        </button>

        <button
          type="button"
          data-tool="circle"
          class="tool-btn tw:flex tw:w-14 tw:cursor-pointer tw:flex-col tw:items-center tw:justify-center tw:gap-1 tw:rounded-xl tw:border tw:border-transparent tw:py-2 tw:text-[10px] tw:font-medium tw:text-slate-300 tw:transition hover:tw:bg-[#1e293b] sm:tw:w-16"
          title="Círculo Centro-Radio (C)"
        >
          <svg class="tw:h-4 tw:w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8" />
            <circle cx="12" cy="12" r="1" fill="currentColor" />
          </svg>
          <span>Círculo</span>
        </button>

        <button
          type="button"
          data-tool="arc"
          class="tool-btn tw:flex tw:w-14 tw:cursor-pointer tw:flex-col tw:items-center tw:justify-center tw:gap-1 tw:rounded-xl tw:border tw:border-transparent tw:py-2 tw:text-[10px] tw:font-medium tw:text-slate-300 tw:transition hover:tw:bg-[#1e293b] sm:tw:w-16"
          title="Arco 3 Puntos (A)"
        >
          <svg class="tw:h-4 tw:w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" d="M4 17a9 9 0 0116 0" />
            <circle cx="4" cy="17" r="1.5" />
            <circle cx="12" cy="8" r="1.5" />
            <circle cx="20" cy="17" r="1.5" />
          </svg>
          <span>Arco</span>
        </button>

        <button
          type="button"
          data-tool="dim"
          class="tool-btn tw:flex tw:w-14 tw:cursor-pointer tw:flex-col tw:items-center tw:justify-center tw:gap-1 tw:rounded-xl tw:border tw:border-transparent tw:py-2 tw:text-[10px] tw:font-medium tw:text-slate-300 tw:transition hover:tw:bg-[#1e293b] sm:tw:w-16"
          title="Cota Lineal / Alineada (DIM)"
        >
          <svg class="tw:h-4 tw:w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" d="M4 7v10M20 7v10M4 12h16M7 9l-3 3 3 3M17 9l3 3-3 3" />
          </svg>
          <span>Cota</span>
        </button>

        <button
          type="button"
          data-tool="text"
          class="tool-btn tw:flex tw:w-14 tw:cursor-pointer tw:flex-col tw:items-center tw:justify-center tw:gap-1 tw:rounded-xl tw:border tw:border-transparent tw:py-2 tw:text-[10px] tw:font-medium tw:text-slate-300 tw:transition hover:tw:bg-[#1e293b] sm:tw:w-16"
          title="Texto Técnico (T)"
        >
          <svg class="tw:h-4 tw:w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M12 6v13m-4 0h8" />
          </svg>
          <span>Texto</span>
        </button>

        <div class="tw:my-1 tw:h-px tw:w-10 tw:bg-white/10" />
        <span class="tw:mb-0.5 tw:font-cm-mono tw:text-[9px] tw:font-bold tw:uppercase tw:tracking-wider tw:text-slate-500">
          Modificar
        </span>

        <button
          type="button"
          data-tool="move"
          class="tool-btn tw:flex tw:w-14 tw:cursor-pointer tw:flex-col tw:items-center tw:justify-center tw:gap-1 tw:rounded-xl tw:border tw:border-transparent tw:py-2 tw:text-[10px] tw:font-medium tw:text-slate-300 tw:transition hover:tw:bg-[#1e293b] sm:tw:w-16"
          title="Desplazar / Mover (M)"
        >
          <svg class="tw:h-4 tw:w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20" />
          </svg>
          <span>Mover</span>
        </button>

        <button
          type="button"
          data-tool="copy"
          class="tool-btn tw:flex tw:w-14 tw:cursor-pointer tw:flex-col tw:items-center tw:justify-center tw:gap-1 tw:rounded-xl tw:border tw:border-transparent tw:py-2 tw:text-[10px] tw:font-medium tw:text-slate-300 tw:transition hover:tw:bg-[#1e293b] sm:tw:w-16"
          title="Copiar (CO)"
        >
          <svg class="tw:h-4 tw:w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <rect x="8" y="8" width="12" height="12" rx="2" />
            <path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2" />
          </svg>
          <span>Copiar</span>
        </button>

        <button
          type="button"
          data-tool="mirror"
          class="tool-btn tw:flex tw:w-14 tw:cursor-pointer tw:flex-col tw:items-center tw:justify-center tw:gap-1 tw:rounded-xl tw:border tw:border-transparent tw:py-2 tw:text-[10px] tw:font-medium tw:text-slate-300 tw:transition hover:tw:bg-[#1e293b] sm:tw:w-16"
          title="Simetría / Mirror (MI)"
        >
          <svg class="tw:h-4 tw:w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v18M8 7l-5 5 5 5V7zm8 0l5 5-5 5V7z" />
          </svg>
          <span>Simetría</span>
        </button>

        <button
          type="button"
          class="tw:flex tw:w-14 tw:cursor-pointer tw:flex-col tw:items-center tw:justify-center tw:gap-1 tw:rounded-xl tw:border tw:border-transparent tw:py-2 tw:text-[10px] tw:font-medium tw:text-rose-400 tw:transition hover:tw:bg-rose-500/15 sm:tw:w-16"
          title="Borrar selección (Supr / E)"
          @click="engine?.deleteSelected()"
        >
          <svg class="tw:h-4 tw:w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          <span>Borrar</span>
        </button>

        <div class="tw:my-1 tw:h-px tw:w-10 tw:bg-white/10" />
        <span class="tw:mb-0.5 tw:font-cm-mono tw:text-[9px] tw:font-bold tw:uppercase tw:tracking-wider tw:text-slate-500">
          Vista
        </span>

        <button
          type="button"
          data-tool="pan"
          class="tool-btn tw:flex tw:w-14 tw:cursor-pointer tw:flex-col tw:items-center tw:justify-center tw:gap-1 tw:rounded-xl tw:border tw:border-transparent tw:py-2 tw:text-[10px] tw:font-medium tw:text-slate-300 tw:transition hover:tw:bg-[#1e293b] sm:tw:w-16"
          title="Encuadre / Pan (Arrastrar rueda central)"
        >
          <svg class="tw:h-4 tw:w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
          </svg>
          <span>Encuadre</span>
        </button>

        <button
          type="button"
          class="tw:flex tw:w-14 tw:cursor-pointer tw:flex-col tw:items-center tw:justify-center tw:gap-1 tw:rounded-xl tw:border tw:border-transparent tw:py-2 tw:text-[10px] tw:font-medium tw:text-slate-300 tw:transition hover:tw:bg-[#1e293b] sm:tw:w-16"
          title="Zoom Extensión (ZE)"
          @click="engine?.zoomExtents()"
        >
          <svg class="tw:h-4 tw:w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
          </svg>
          <span>Extensión</span>
        </button>
      </aside>

      <!-- CENTER CAD VIEWPORT -->
      <main id="viewport-container" class="tw:relative tw:flex-1 tw:overflow-hidden tw:bg-[#0b0f19]">
        <canvas id="cad-canvas" class="tw:block tw:h-full tw:w-full tw:[cursor:none]" />

        <!-- Top-Left HUD -->
        <div class="tw:pointer-events-none tw:absolute tw:top-3 tw:left-3 tw:flex tw:max-w-[85%] tw:flex-col tw:gap-1.5 sm:tw:max-w-md">
          <div
            class="tw:inline-flex tw:items-center tw:gap-2 tw:rounded-xl tw:border tw:border-white/10 tw:bg-[#0f172a]/90 tw:px-3 tw:py-1.5 tw:shadow-lg tw:backdrop-blur-md"
          >
            <span class="tw:h-2 tw:w-2 tw:animate-pulse tw:rounded-full tw:bg-cyan-400" />
            <span id="hud-tool-name" class="tw:font-cm-display tw:text-xs tw:font-semibold tw:tracking-wide tw:text-white">
              SELECCIONAR
            </span>
            <span class="tw:text-slate-500">|</span>
            <span id="hud-tool-hint" class="tw:truncate tw:text-[11px] tw:text-slate-300">
              Haz clic o arrastra para seleccionar objetos
            </span>
          </div>
        </div>

        <!-- Top-Right Quick Zoom -->
        <div
          class="tw:absolute tw:top-3 tw:right-3 tw:flex tw:flex-col tw:gap-1.5 tw:rounded-xl tw:border tw:border-white/10 tw:bg-[#0f172a]/90 tw:p-1.5 tw:shadow-lg tw:backdrop-blur-md"
        >
          <button
            type="button"
            class="tw:flex tw:h-7 tw:w-7 tw:cursor-pointer tw:items-center tw:justify-center tw:rounded-lg tw:text-sm tw:font-bold tw:text-slate-200 hover:tw:bg-[#1e293b]"
            title="Acercar (+)"
            @click="engine?.zoomBy(1.25)"
          >
            +
          </button>
          <button
            type="button"
            class="tw:flex tw:h-7 tw:w-7 tw:cursor-pointer tw:items-center tw:justify-center tw:rounded-lg tw:text-sm tw:font-bold tw:text-slate-200 hover:tw:bg-[#1e293b]"
            title="Alejar (−)"
            @click="engine?.zoomBy(0.8)"
          >
            −
          </button>
          <button
            type="button"
            class="tw:flex tw:h-7 tw:w-7 tw:cursor-pointer tw:items-center tw:justify-center tw:rounded-lg tw:font-cm-mono tw:text-[10px] tw:font-bold tw:text-cyan-400 hover:tw:bg-[#1e293b]"
            title="Ajustar a pantalla"
            @click="engine?.zoomExtents()"
          >
            FIT
          </button>
        </div>

        <!-- Toast -->
        <div
          id="toast-banner"
          class="tw:hidden tw:absolute tw:bottom-4 tw:left-1/2 tw:z-40 tw:-translate-x-1/2 tw:rounded-xl tw:border tw:border-cyan-500/40 tw:bg-[#0f172a] tw:px-4 tw:py-2 tw:text-xs tw:font-medium tw:text-cyan-200 tw:shadow-xl"
        />

        <!-- Modal Texto -->
        <div
          id="text-modal"
          class="tw:hidden tw:absolute tw:inset-0 tw:z-50 tw:flex tw:items-center tw:justify-center tw:bg-black/60 tw:p-4 tw:backdrop-blur-xs"
        >
          <div class="tw:w-full tw:max-w-sm tw:rounded-2xl tw:border tw:border-white/15 tw:bg-[#0f172a] tw:p-5 tw:shadow-2xl">
            <h3 class="tw:m-0 tw:mb-1 tw:font-cm-display tw:text-sm tw:font-bold tw:text-white">
              Insertar Texto Técnico
            </h3>
            <p class="tw:m-0 tw:mb-3 tw:text-xs tw:text-slate-400">
              Escribe la anotación y la altura en unidades del plano.
            </p>
            <div class="tw:space-y-3">
              <div>
                <label class="tw:mb-1 tw:block tw:text-[11px] tw:font-medium tw:text-slate-300">Contenido del texto</label>
                <input
                  id="modal-text-content"
                  type="text"
                  placeholder="Ej. SALA DE JUNTAS"
                  class="tw:w-full tw:rounded-xl tw:border tw:border-white/10 tw:bg-[#090d16] tw:px-3 tw:py-2 tw:text-sm tw:text-white focus:tw:border-cyan-500 focus:tw:outline-none"
                >
              </div>
              <div>
                <label class="tw:mb-1 tw:block tw:text-[11px] tw:font-medium tw:text-slate-300">Altura de texto</label>
                <input
                  id="modal-text-height"
                  type="number"
                  value="18"
                  min="2"
                  max="500"
                  class="tw:w-full tw:rounded-xl tw:border tw:border-white/10 tw:bg-[#090d16] tw:px-3 tw:py-2 tw:font-cm-mono tw:text-sm tw:text-white focus:tw:border-cyan-500 focus:tw:outline-none"
                >
              </div>
            </div>
            <div class="tw:mt-5 tw:flex tw:justify-end tw:gap-2">
              <button
                type="button"
                class="tw:cursor-pointer tw:rounded-xl tw:bg-[#1e293b] tw:px-3.5 tw:py-1.5 tw:text-xs tw:font-medium tw:text-slate-300 hover:tw:bg-[#334155]"
                @click="engine?.closeTextModal()"
              >
                Cancelar
              </button>
              <button
                type="button"
                class="tw:cursor-pointer tw:rounded-xl tw:bg-cyan-600 tw:px-4 tw:py-1.5 tw:text-xs tw:font-semibold tw:text-white hover:tw:bg-cyan-500"
                @click="engine?.confirmTextModal()"
              >
                Insertar
              </button>
            </div>
          </div>
        </div>
      </main>

      <!-- RIGHT INSPECTOR PANEL -->
      <aside
        id="right-panel"
        class="tw:fixed tw:inset-y-12 tw:right-0 tw:z-30 tw:flex tw:w-72 tw:translate-x-full tw:flex-col tw:overflow-hidden tw:border-l tw:border-white/10 tw:bg-[#0f172a] tw:transition-transform lg:tw:static lg:tw:translate-x-0"
      >
        <!-- LAYERS -->
        <div class="tw:flex tw:min-h-0 tw:flex-1 tw:flex-col tw:border-b tw:border-white/10">
          <div class="tw:flex tw:items-center tw:justify-between tw:border-b tw:border-white/10 tw:bg-[#162033] tw:px-3.5 tw:py-2.5">
            <div class="tw:flex tw:items-center tw:gap-1.5">
              <svg class="tw:h-3.5 tw:w-3.5 tw:text-cyan-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <h2 class="tw:m-0 tw:font-cm-display tw:text-xs tw:font-bold tw:uppercase tw:tracking-wider tw:text-slate-200">
                Capas (Layers)
              </h2>
            </div>
            <button
              type="button"
              class="tw:cursor-pointer tw:rounded-lg tw:border tw:border-cyan-500/30 tw:bg-cyan-500/15 tw:px-2 tw:py-0.5 tw:text-[11px] tw:font-semibold tw:text-cyan-400 tw:transition hover:tw:bg-cyan-500/25"
              @click="engine?.toggleNewLayerForm()"
            >
              + Capa
            </button>
          </div>

          <div id="new-layer-form" class="tw:hidden tw:space-y-2 tw:border-b tw:border-white/10 tw:bg-[#090d16] tw:p-2.5">
            <div class="tw:flex tw:gap-1.5">
              <input
                id="new-layer-name"
                type="text"
                placeholder="Nombre de capa..."
                class="tw:flex-1 tw:rounded-lg tw:border tw:border-white/10 tw:bg-[#1e293b] tw:px-2.5 tw:py-1 tw:text-xs tw:text-white focus:tw:border-cyan-500 focus:tw:outline-none"
              >
              <input
                id="new-layer-color"
                type="color"
                value="#38bdf8"
                class="tw:h-7 tw:w-8 tw:cursor-pointer tw:rounded-lg tw:border tw:border-white/10 tw:bg-transparent"
              >
            </div>
            <div class="tw:flex tw:items-center tw:justify-between tw:gap-1.5">
              <select
                id="new-layer-linetype"
                class="tw:flex-1 tw:rounded-lg tw:border tw:border-white/10 tw:bg-[#1e293b] tw:px-2 tw:py-1 tw:text-xs tw:text-slate-200"
              >
                <option value="solid">Continua (Solid)</option>
                <option value="dashed">Discontinua (Dashed)</option>
                <option value="center">Eje (Center)</option>
              </select>
              <button
                type="button"
                class="tw:cursor-pointer tw:rounded-lg tw:bg-cyan-600 tw:px-3 tw:py-1 tw:text-xs tw:font-semibold tw:text-white hover:tw:bg-cyan-500"
                @click="engine?.createLayer()"
              >
                Crear
              </button>
            </div>
          </div>

          <div id="layers-list" class="tw:flex-1 tw:space-y-1 tw:overflow-y-auto tw:p-2" />
        </div>

        <!-- PROPERTIES -->
        <div class="tw:flex tw:h-[48%] tw:min-h-0 tw:flex-col">
          <div class="tw:flex tw:items-center tw:justify-between tw:border-b tw:border-white/10 tw:bg-[#162033] tw:px-3.5 tw:py-2.5">
            <div class="tw:flex tw:items-center tw:gap-1.5">
              <svg class="tw:h-3.5 tw:w-3.5 tw:text-amber-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <h2 class="tw:m-0 tw:font-cm-display tw:text-xs tw:font-bold tw:uppercase tw:tracking-wider tw:text-slate-200">
                Propiedades
              </h2>
            </div>
            <span
              id="selection-count-badge"
              class="tw:rounded-full tw:bg-[#1e293b] tw:px-2 tw:py-0.5 tw:font-cm-mono tw:text-[10px] tw:text-slate-300"
            >
              0 obj
            </span>
          </div>

          <div id="properties-content" class="tw:flex-1 tw:space-y-3 tw:overflow-y-auto tw:p-3 tw:text-xs" />
        </div>
      </aside>
    </div>

    <!-- BOTTOM COMMAND LINE & STATUS BAR -->
    <footer class="tw:z-20 tw:shrink-0 tw:border-t tw:border-white/10 tw:bg-[#0f172a]">
      <div class="tw:flex tw:flex-col tw:gap-0.5 tw:border-b tw:border-white/10 tw:bg-[#090d16] tw:px-3 tw:py-1.5">
        <div id="cmd-history" class="tw:truncate tw:font-cm-mono tw:text-[11px] tw:text-slate-400">
          WebCAD Studio listo. Escribe un comando (L, PL, REC, C, A, DIM, M, CO, MI, E) o coordenadas (ej. 100,50 o @50,0).
        </div>
        <div class="tw:flex tw:items-center tw:gap-2">
          <span id="cmd-prompt-label" class="tw:whitespace-nowrap tw:font-cm-mono tw:text-xs tw:font-bold tw:text-cyan-400">
            Comando:
          </span>
          <input
            id="cmd-input"
            type="text"
            autocomplete="off"
            spellcheck="false"
            placeholder="Escribe comando, distancia o coordenada X,Y y pulsa Enter..."
            class="tw:flex-1 tw:border-0 tw:bg-transparent tw:font-cm-mono tw:text-xs tw:text-white tw:placeholder:text-slate-600 focus:tw:outline-none"
          >
        </div>
      </div>

      <!-- Status Bar (con margen izquierdo para convivir con BackToHome flotante) -->
      <div
        class="tw:flex tw:h-10 tw:items-center tw:justify-between tw:gap-3 tw:overflow-x-auto tw:bg-[#0f172a] tw:pr-3 tw:pl-48 tw:font-cm-mono tw:text-[11px]"
      >
        <div class="tw:flex tw:shrink-0 tw:items-center tw:gap-3">
          <div class="tw:flex tw:items-center tw:gap-1.5 tw:rounded-md tw:border tw:border-white/10 tw:bg-[#090d16] tw:px-2.5 tw:py-0.5 tw:text-slate-300">
            <span class="tw:font-bold tw:text-rose-400">X:</span><span id="coord-x" class="tw:w-14 tw:text-right">0.00</span>
            <span class="tw:ml-1 tw:font-bold tw:text-emerald-400">Y:</span><span id="coord-y" class="tw:w-14 tw:text-right">0.00</span>
          </div>
          <span id="zoom-level-label" class="tw:hidden tw:text-slate-500 md:tw:inline">Zoom: 100%</span>
        </div>

        <div class="tw:flex tw:shrink-0 tw:items-center tw:gap-1.5">
          <button
            id="toggle-grid"
            type="button"
            title="Mostrar/Ocultar Rejilla (F7)"
            @click="engine?.toggleSetting('showGrid')"
          >
            REJILLA <span class="tw:hidden tw:text-[9px] tw:opacity-75 sm:tw:inline">[F7]</span>
          </button>
          <button
            id="toggle-grid-snap"
            type="button"
            title="Forzar Rejilla (F9)"
            @click="engine?.toggleSetting('gridSnap')"
          >
            FORZAR <span class="tw:hidden tw:text-[9px] tw:opacity-75 sm:tw:inline">[F9]</span>
          </button>
          <button
            id="toggle-ortho"
            type="button"
            title="Modo Ortogonal 90° (F8)"
            @click="engine?.toggleSetting('ortho')"
          >
            ORTO <span class="tw:hidden tw:text-[9px] tw:opacity-75 sm:tw:inline">[F8]</span>
          </button>
          <button
            id="toggle-osnap"
            type="button"
            title="Referencia a Objetos: Punto final, Medio, Centro (F3)"
            @click="engine?.toggleSetting('osnap')"
          >
            REFENT <span class="tw:hidden tw:text-[9px] tw:opacity-75 sm:tw:inline">[F3]</span>
          </button>
          <button
            id="toggle-dyn"
            type="button"
            title="Entrada Dinámica en Cursor (F12)"
            @click="engine?.toggleSetting('dynamicInput')"
          >
            DIN <span class="tw:text-[9px] tw:opacity-75">[F12]</span>
          </button>
        </div>
      </div>
    </footer>
  </div>
</template>

<style>
html.mod-webcad * {
  user-select: none;
  -webkit-user-select: none;
}
html.mod-webcad input,
html.mod-webcad select,
html.mod-webcad textarea {
  user-select: text;
  -webkit-user-select: text;
}
</style>
