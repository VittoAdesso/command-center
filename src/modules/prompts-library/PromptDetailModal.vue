<script setup>
import { ref, computed, watch } from 'vue'
import { extractVariables, isPending, parsePromptSegments, resolvePromptText } from './promptsUtils'

const props = defineProps({
  prompt: { type: Object, default: null },
  isFavorite: { type: Boolean, default: false },
  allPrompts: { type: Array, default: () => [] },
})

const emit = defineEmits([
  'close',
  'copy',
  'toggleFavorite',
  'openRelated',
  'edit',
  'clone',
  'delete',
])

const activeLang = ref('es')
const varValues = ref({})

const availableLangs = computed(() => {
  if (!props.prompt?.prompts) return ['es']
  const keys = Object.keys(props.prompt.prompts).filter((k) => props.prompt.prompts[k])
  return keys.length ? keys : ['es']
})

const currentPromptText = computed(() => {
  if (!props.prompt?.prompts) return ''
  return (
    props.prompt.prompts[activeLang.value] ||
    Object.values(props.prompt.prompts).find(Boolean) ||
    ''
  )
})

const variables = computed(() => extractVariables(currentPromptText.value))
const segments = computed(() => parsePromptSegments(currentPromptText.value, varValues.value))
const pending = computed(() => (props.prompt ? isPending(props.prompt) : false))

const relatedList = computed(() => {
  if (!props.prompt?.relatedPrompts?.length) return []
  return props.prompt.relatedPrompts
    .map((id) => props.allPrompts.find((p) => p.id === id))
    .filter(Boolean)
})

watch(
  () => props.prompt,
  (next) => {
    varValues.value = {}
    if (next?.prompts) {
      const firstNonEmpty = Object.keys(next.prompts).find((k) => next.prompts[k])
      activeLang.value = firstNonEmpty || 'es'
    } else {
      activeLang.value = 'es'
    }
  },
  { immediate: true },
)

function handleCopyResolved() {
  const text = resolvePromptText(currentPromptText.value, varValues.value)
  if (!text) return
  emit('copy', text)
}
</script>

<template>
  <div
    v-if="prompt"
    class="tw:fixed tw:inset-0 tw:z-50 tw:flex tw:items-center tw:justify-center tw:bg-slate-950/70 tw:p-3 tw:backdrop-blur-sm sm:tw:p-6"
    @click.self="emit('close')"
  >
    <div
      class="tw:flex tw:max-h-[92vh] tw:w-full tw:max-w-4xl tw:flex-col tw:overflow-hidden tw:rounded-2xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:text-cm-text tw:shadow-2xl"
    >
      <!-- Header -->
      <div
        class="tw:flex tw:items-start tw:justify-between tw:gap-3 tw:border-b tw:border-cm-border-soft tw:bg-cm-card tw:px-5 tw:py-4"
      >
        <div class="tw:min-w-0">
          <div class="tw:flex tw:flex-wrap tw:items-center tw:gap-2">
            <span
              class="tw:rounded-md tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-2 tw:py-0.5 tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-cm-dim"
            >
              {{ prompt.id }}
            </span>
            <span
              :class="[
                'tw:rounded-full tw:px-2.5 tw:py-0.5 tw:font-cm-mono tw:text-[11px] tw:font-semibold',
                pending
                  ? 'tw:border tw:border-amber-500/30 tw:bg-amber-500/10 tw:text-amber-400'
                  : 'tw:border tw:border-emerald-500/30 tw:bg-emerald-500/10 tw:text-emerald-400',
              ]"
            >
              {{ pending ? 'Pendiente de redacción' : 'Operativo' }}
            </span>
            <span
              v-if="prompt.personal"
              class="tw:rounded-full tw:border tw:border-indigo-500/30 tw:bg-indigo-500/15 tw:px-2.5 tw:py-0.5 tw:font-cm-mono tw:text-[11px] tw:font-semibold tw:text-cm-accent"
            >
              Personal
            </span>
          </div>
          <h2 class="tw:m-0 tw:mt-1.5 tw:font-cm-display tw:text-lg tw:font-bold tw:text-cm-text sm:tw:text-xl">
            {{ prompt.title }}
          </h2>
        </div>

        <div class="tw:flex tw:shrink-0 tw:items-center tw:gap-2">
          <button
            type="button"
            class="tw:flex tw:h-9 tw:w-9 tw:cursor-pointer tw:items-center tw:justify-center tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:text-base tw:transition-colors hover:tw:border-cm-accent"
            :class="isFavorite ? 'tw:text-amber-400' : 'tw:text-cm-dim'"
            :title="isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'"
            @click="emit('toggleFavorite', prompt.id)"
          >
            {{ isFavorite ? '★' : '☆' }}
          </button>
          <button
            type="button"
            aria-label="Cerrar"
            class="tw:flex tw:h-9 tw:w-9 tw:cursor-pointer tw:items-center tw:justify-center tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:text-sm tw:text-cm-dim tw:transition-colors hover:tw:border-cm-accent hover:tw:text-cm-text"
            @click="emit('close')"
          >
            ✕
          </button>
        </div>
      </div>

      <!-- Body -->
      <div class="tw:space-y-5 tw:overflow-y-auto tw:p-5 tw:text-sm sm:tw:p-6">
        <p class="tw:m-0 tw:leading-relaxed tw:text-cm-dim">{{ prompt.description }}</p>

        <!-- Metadatos -->
        <div class="tw:grid tw:grid-cols-2 tw:gap-2.5 sm:tw:grid-cols-3 lg:tw:grid-cols-6">
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-2.5">
            <div class="tw:font-cm-mono tw:text-[10px] tw:uppercase tw:text-cm-faint">Intención</div>
            <div class="tw:mt-0.5 tw:text-xs tw:font-semibold tw:text-cm-text">{{ prompt.need }}</div>
          </div>
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-2.5">
            <div class="tw:font-cm-mono tw:text-[10px] tw:uppercase tw:text-cm-faint">Herramienta</div>
            <div class="tw:mt-0.5 tw:text-xs tw:font-semibold tw:text-cm-text">{{ prompt.primaryTool }}</div>
          </div>
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-2.5">
            <div class="tw:font-cm-mono tw:text-[10px] tw:uppercase tw:text-cm-faint">Nivel</div>
            <div class="tw:mt-0.5 tw:text-xs tw:font-semibold tw:text-cm-text">{{ prompt.level }}</div>
          </div>
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-2.5">
            <div class="tw:font-cm-mono tw:text-[10px] tw:uppercase tw:text-cm-faint">Frecuencia</div>
            <div class="tw:mt-0.5 tw:text-xs tw:font-semibold tw:text-cm-text">{{ prompt.frequency }}</div>
          </div>
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-2.5">
            <div class="tw:font-cm-mono tw:text-[10px] tw:uppercase tw:text-cm-faint">Chat</div>
            <div class="tw:mt-0.5 tw:text-xs tw:font-semibold tw:text-cm-text">{{ prompt.chatContext }}</div>
          </div>
          <div class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-2.5">
            <div class="tw:font-cm-mono tw:text-[10px] tw:uppercase tw:text-cm-faint">Riesgo</div>
            <div class="tw:mt-0.5 tw:text-xs tw:font-semibold tw:text-cm-text">{{ prompt.riskLevel }}</div>
          </div>
        </div>

        <!-- Requisitos previos -->
        <div
          v-if="prompt.prerequisites?.length"
          class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-4"
        >
          <div class="tw:mb-2 tw:font-cm-mono tw:text-[11px] tw:font-bold tw:uppercase tw:text-cm-teal">
            Requisitos previos
          </div>
          <ul class="tw:m-0 tw:space-y-1 tw:pl-5 tw:text-xs tw:text-cm-dim">
            <li v-for="(req, idx) in prompt.prerequisites" :key="idx">{{ req }}</li>
          </ul>
        </div>

        <!-- Variables interactivas -->
        <div
          v-if="variables.length && !pending"
          class="tw:rounded-xl tw:border tw:border-cm-border tw:bg-cm-accent-soft tw:p-4"
        >
          <div class="tw:mb-2.5 tw:flex tw:items-center tw:justify-between">
            <span class="tw:font-cm-mono tw:text-xs tw:font-bold tw:text-cm-text">
              Variables interactivas ({{ variables.length }})
            </span>
            <button
              type="button"
              class="tw:cursor-pointer tw:font-cm-mono tw:text-[11px] tw:text-cm-accent hover:tw:underline"
              @click="varValues = {}"
            >
              Limpiar valores
            </button>
          </div>
          <div class="tw:grid tw:grid-cols-1 tw:gap-2.5 sm:tw:grid-cols-2">
            <div v-for="v in variables" :key="v">
              <label class="tw:mb-1 tw:block tw:font-cm-mono tw:text-[11px] tw:font-semibold tw:text-cm-dim">
                {{ v }}
              </label>
              <input
                v-model="varValues[v]"
                type="text"
                :placeholder="`Valor para ${v}…`"
                class="tw:w-full tw:rounded-lg tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-1.5 tw:text-xs tw:text-cm-text focus:tw:border-cm-accent focus:tw:outline-none"
              >
            </div>
          </div>
        </div>

        <!-- Bloque de Prompt -->
        <div class="tw:overflow-hidden tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card">
          <div
            class="tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-2 tw:border-b tw:border-cm-border-soft tw:bg-cm-elev tw:px-4 tw:py-2.5"
          >
            <div class="tw:flex tw:items-center tw:gap-2">
              <span class="tw:font-cm-mono tw:text-xs tw:font-bold tw:text-cm-text">Prompt</span>
              <div v-if="availableLangs.length > 1" class="tw:flex tw:gap-1">
                <button
                  v-for="lg in availableLangs"
                  :key="lg"
                  type="button"
                  :class="[
                    'tw:cursor-pointer tw:rounded tw:px-2 tw:py-0.5 tw:font-cm-mono tw:text-[10px] tw:uppercase',
                    activeLang === lg
                      ? 'tw:bg-cm-accent tw:text-white'
                      : 'tw:bg-cm-card tw:text-cm-dim',
                  ]"
                  @click="activeLang = lg"
                >
                  {{ lg }}
                </button>
              </div>
            </div>

            <button
              v-if="!pending"
              type="button"
              class="tw:inline-flex tw:cursor-pointer tw:items-center tw:gap-1.5 tw:rounded-lg tw:bg-cm-accent tw:px-3 tw:py-1.5 tw:font-cm-mono tw:text-xs tw:font-semibold tw:text-white tw:transition hover:tw:opacity-90"
              @click="handleCopyResolved"
            >
              <span>📋 Copiar prompt</span>
            </button>
          </div>

          <div
            v-if="!pending"
            class="tw:max-h-[360px] tw:overflow-y-auto tw:p-4 tw:font-cm-mono tw:text-xs tw:leading-relaxed tw:whitespace-pre-wrap tw:text-cm-text"
          >
            <template v-for="(seg, idx) in segments" :key="idx">
              <span v-if="seg.type === 'text'">{{ seg.text }}</span>
              <span
                v-else
                :class="[
                  'tw:rounded tw:px-1.5 tw:py-0.5 tw:font-semibold',
                  seg.filled
                    ? 'tw:border tw:border-emerald-500/40 tw:bg-emerald-500/15 tw:text-emerald-400'
                    : 'tw:border tw:border-dashed tw:border-cm-accent tw:bg-cm-accent-soft tw:text-cm-accent',
                ]"
              >{{ seg.text }}</span>
            </template>
          </div>

          <div v-else class="tw:p-6 tw:text-center tw:text-xs tw:text-cm-dim">
            Este prompt está catalogado como pendiente de redacción. Puedes clonarlo como plantilla personal para redactarlo ahora.
          </div>
        </div>

        <!-- Pasos de ejecución -->
        <div
          v-if="Object.keys(prompt.steps || {}).length"
          class="tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-card tw:p-4"
        >
          <div class="tw:mb-2 tw:font-cm-mono tw:text-[11px] tw:font-bold tw:uppercase tw:text-cm-accent">
            Flujo de uso recomendado
          </div>
          <dl class="tw:m-0 tw:space-y-2 tw:text-xs">
            <div v-for="(desc, stepTitle) in prompt.steps" :key="stepTitle">
              <dt class="tw:font-semibold tw:text-cm-text">{{ stepTitle }}</dt>
              <dd class="tw:m-0 tw:mt-0.5 tw:text-cm-dim">{{ desc }}</dd>
            </div>
          </dl>
        </div>

        <!-- Límites -->
        <div
          v-if="prompt.limits?.length"
          class="tw:rounded-xl tw:border tw:border-amber-500/25 tw:bg-amber-500/10 tw:p-4"
        >
          <div class="tw:mb-1.5 tw:font-cm-mono tw:text-[11px] tw:font-bold tw:uppercase tw:text-amber-400">
            Consideraciones y límites
          </div>
          <ul class="tw:m-0 tw:space-y-1 tw:pl-5 tw:text-xs tw:text-cm-dim">
            <li v-for="(lim, idx) in prompt.limits" :key="idx">{{ lim }}</li>
          </ul>
        </div>

        <!-- Relacionados -->
        <div v-if="relatedList.length" class="tw:space-y-2">
          <div class="tw:font-cm-mono tw:text-[11px] tw:font-bold tw:uppercase tw:text-cm-faint">
            Prompts relacionados
          </div>
          <div class="tw:flex tw:flex-wrap tw:gap-2">
            <button
              v-for="rel in relatedList"
              :key="rel.id"
              type="button"
              class="tw:cursor-pointer tw:rounded-lg tw:border tw:border-cm-border-soft tw:bg-cm-card tw:px-3 tw:py-1.5 tw:text-xs tw:text-cm-text tw:transition hover:tw:border-cm-accent"
              @click="emit('openRelated', rel)"
            >
              <span class="tw:font-cm-mono tw:text-cm-accent">{{ rel.id }}</span> · {{ rel.title }}
            </button>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div
        class="tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-2 tw:border-t tw:border-cm-border-soft tw:bg-cm-card tw:px-5 tw:py-3"
      >
        <div class="tw:flex tw:flex-wrap tw:gap-1.5">
          <span
            v-for="tag in prompt.tags"
            :key="tag"
            class="tw:rounded-md tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-2 tw:py-0.5 tw:font-cm-mono tw:text-[11px] tw:text-cm-faint"
          >
            #{{ tag }}
          </span>
        </div>

        <div class="tw:flex tw:items-center tw:gap-2">
          <button
            v-if="prompt.personal"
            type="button"
            class="tw:cursor-pointer tw:rounded-xl tw:border tw:border-rose-500/30 tw:bg-rose-500/10 tw:px-3 tw:py-1.5 tw:text-xs tw:font-semibold tw:text-rose-400 hover:tw:bg-rose-500/20"
            @click="emit('delete', prompt)"
          >
            Eliminar
          </button>
          <button
            v-if="prompt.personal"
            type="button"
            class="tw:cursor-pointer tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-1.5 tw:text-xs tw:font-semibold tw:text-cm-text hover:tw:border-cm-accent"
            @click="emit('edit', prompt)"
          >
            Editar
          </button>
          <button
            v-else
            type="button"
            class="tw:cursor-pointer tw:rounded-xl tw:border tw:border-cm-border-soft tw:bg-cm-elev tw:px-3 tw:py-1.5 tw:text-xs tw:font-semibold tw:text-cm-text hover:tw:border-cm-accent"
            @click="emit('clone', prompt)"
          >
            Clonar a Mis Prompts
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
