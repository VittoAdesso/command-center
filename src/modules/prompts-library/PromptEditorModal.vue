<script setup>
import { reactive, watch } from 'vue'
import { NEEDS } from './promptsData'

const props = defineProps({
  open: { type: Boolean, default: false },
  initialData: { type: Object, default: null },
})

const emit = defineEmits(['close', 'save'])

const form = reactive({
  id: null,
  title: '',
  description: '',
  need: NEEDS[0],
  primaryTool: 'Microsoft 365 Copilot',
  level: 'Intermedio',
  frequency: 'Bajo demanda',
  audience: 'Técnico',
  chatContext: 'Nuevo',
  riskLevel: 'Bajo',
  tagsText: '',
  promptText: '',
})

watch(
  () => [props.open, props.initialData],
  ([isOpen]) => {
    if (!isOpen) return
    const src = props.initialData || {}
    form.id = src.id || null
    form.title = src.title || ''
    form.description = src.description || ''
    form.need = src.need || NEEDS[0]
    form.primaryTool = src.primaryTool || 'Microsoft 365 Copilot'
    form.level = src.level || 'Intermedio'
    form.frequency = src.frequency || 'Bajo demanda'
    form.audience = src.audience || 'Técnico'
    form.chatContext = src.chatContext || 'Nuevo'
    form.riskLevel = src.riskLevel || 'Bajo'
    form.tagsText = Array.isArray(src.tags) ? src.tags.join(', ') : ''
    form.promptText = src.prompts?.es || ''
  },
  { immediate: true },
)

function handleSubmit() {
  if (!form.title.trim()) return
  const tags = form.tagsText
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)

  emit('save', {
    id: form.id,
    title: form.title.trim(),
    description: form.description.trim(),
    need: form.need,
    primaryTool: form.primaryTool.trim() || 'Microsoft 365 Copilot',
    level: form.level,
    frequency: form.frequency,
    audience: form.audience,
    chatContext: form.chatContext,
    riskLevel: form.riskLevel,
    tags,
    prompts: { es: form.promptText.trim() },
    migrationStatus: form.promptText.trim() ? 'ready' : 'pending',
    personal: true,
  })
}
</script>

<template>
  <div
    v-if="open"
    class="tw:fixed tw:inset-0 tw:z-50 tw:flex tw:items-center tw:justify-center tw:bg-slate-950/70 tw:p-3 tw:backdrop-blur-sm sm:tw:p-6"
    @click.self="emit('close')"
  >
    <div
      class="tw:flex tw:max-h-[92vh] tw:w-full tw:max-w-3xl tw:flex-col tw:overflow-hidden tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:text-cm-text tw:shadow-2xl"
    >
      <div
        class="tw:flex tw:items-center tw:justify-between tw:gap-3 tw:border-b tw:border-cm-border-soft tw:bg-cm-card tw:px-5 tw:py-4"
      >
        <h2 class="tw:m-0 tw:font-cm-display tw:text-lg tw:font-bold tw:text-cm-text">
          {{ form.id ? 'Editar prompt personal' : 'Añadir prompt personal' }}
        </h2>
        <button
          type="button"
          aria-label="Cerrar"
          class="tw:flex tw:h-8 tw:w-8 tw:cursor-pointer tw:items-center tw:justify-center tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:text-cm-dim hover:tw:text-cm-text"
          @click="emit('close')"
        >
          ✕
        </button>
      </div>

      <form class="tw:grid tw:grid-cols-1 tw:gap-4 tw:overflow-y-auto tw:p-5 tw:text-sm sm:tw:grid-cols-2 sm:tw:p-6" @submit.prevent="handleSubmit">
        <div class="sm:tw:col-span-2">
          <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-cm-dim">
            Título *
          </label>
          <input
            v-model="form.title"
            type="text"
            required
            placeholder="Ej. Auditoría rápida de flujo Power Automate"
            class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:px-3.5 tw:py-2 tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
          >
        </div>

        <div class="sm:tw:col-span-2">
          <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-cm-dim">
            Descripción breve
          </label>
          <input
            v-model="form.description"
            type="text"
            placeholder="Qué resuelve este prompt y cuándo utilizarlo"
            class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:px-3.5 tw:py-2 tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
          >
        </div>

        <div>
          <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-cm-dim">
            Intención operativa
          </label>
          <select
            v-model="form.need"
            class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:px-3 tw:py-2 tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
          >
            <option v-for="n in NEEDS" :key="n" :value="n">{{ n }}</option>
          </select>
        </div>

        <div>
          <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-cm-dim">
            Herramienta principal
          </label>
          <input
            v-model="form.primaryTool"
            type="text"
            class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:px-3.5 tw:py-2 tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
          >
        </div>

        <div>
          <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-cm-dim">
            Nivel
          </label>
          <select
            v-model="form.level"
            class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:px-3 tw:py-2 tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
          >
            <option>Básico</option>
            <option>Intermedio</option>
            <option>Avanzado</option>
          </select>
        </div>

        <div>
          <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-cm-dim">
            Nivel de riesgo
          </label>
          <select
            v-model="form.riskLevel"
            class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:px-3 tw:py-2 tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
          >
            <option>Bajo</option>
            <option>Medio</option>
            <option>Alto</option>
          </select>
        </div>

        <div class="sm:tw:col-span-2">
          <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-cm-dim">
            Etiquetas (separadas por coma)
          </label>
          <input
            v-model="form.tagsText"
            type="text"
            placeholder="Copilot, PowerShell, Auditoría"
            class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:px-3.5 tw:py-2 tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
          >
        </div>

        <div class="sm:tw:col-span-2">
          <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-cm-dim">
            Texto del prompt (usa 【VARIABLE】 para campos rellenables)
          </label>
          <textarea
            v-model="form.promptText"
            rows="7"
            placeholder="Actúa como... Contexto: 【PEGA CONTEXTO】"
            class="tw:w-full tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-3.5 tw:font-cm-mono tw:text-xs tw:leading-relaxed tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
          />
        </div>

        <div class="tw:flex tw:justify-end tw:gap-2 tw:pt-2 sm:tw:col-span-2">
          <button
            type="button"
            class="tw:cursor-pointer tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:px-4 tw:py-2 tw:text-xs tw:font-semibold tw:text-cm-dim hover:tw:text-cm-text"
            @click="emit('close')"
          >
            Cancelar
          </button>
          <button
            type="submit"
            class="tw:cursor-pointer tw:rounded-xl tw:bg-cm-accent tw:px-5 tw:py-2 tw:text-xs tw:font-semibold tw:text-white hover:tw:opacity-90"
          >
            Guardar prompt
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
