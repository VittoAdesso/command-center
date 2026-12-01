/**
 * Utilidades puras de normalización, búsqueda, variables y portapapeles
 * para la Biblioteca Maestra de Prompts.
 */

export function asArray(v) {
  return Array.isArray(v) ? v : v === undefined || v === null || v === '' ? [] : [v]
}

export function asObject(v) {
  return v && typeof v === 'object' && !Array.isArray(v) ? v : {}
}

export function normalizeText(value = '') {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es')
    .replace(/\s+/g, ' ')
    .trim()
}

export function normalizeRecord(raw = {}) {
  const r = raw && typeof raw === 'object' ? raw : {}
  const languages = asArray(r.languages)
    .filter(Boolean)
    .map((x) => String(x).toUpperCase())
  const prompts = asObject(r.prompts)

  return {
    id: String(
      r.id ||
        'USR-' +
          Date.now().toString(36).toUpperCase() +
          Math.random().toString(36).slice(2, 6).toUpperCase(),
    ),
    title: String(r.title || 'Sin título'),
    description: String(r.description || ''),
    need: String(r.need || 'Preparar y planificar'),
    primaryTool: String(r.primaryTool || 'Sin herramienta'),
    level: String(r.level || 'Intermedio'),
    frequency: String(r.frequency || 'Bajo demanda'),
    audience: String(r.audience || 'Todos'),
    languages: languages.length ? languages : ['ES'],
    chatContext: String(r.chatContext || 'Independiente'),
    inputRequirements: asArray(r.inputRequirements).filter(Boolean).map(String),
    riskLevel: String(r.riskLevel || 'Bajo'),
    prompts,
    prerequisites: asArray(r.prerequisites).filter(Boolean).map(String),
    placeholders: asArray(r.placeholders).filter(Boolean).map(String),
    steps: asObject(r.steps),
    limits: asArray(r.limits).filter(Boolean).map(String),
    source: String(r.source || 'Personal'),
    historicalReference: String(r.historicalReference || ''),
    status: String(r.status || 'Principal'),
    relatedPrompts: asArray(r.relatedPrompts).filter(Boolean).map(String),
    variants: asArray(r.variants).filter(Boolean).map(String),
    daily: Boolean(r.daily),
    utility: Boolean(r.utility),
    migrationStatus: String(r.migrationStatus || 'ready'),
    tags: asArray(r.tags).filter(Boolean).map(String),
    requiresConfirmation: Boolean(r.requiresConfirmation),
    requiresCurrentData: Boolean(r.requiresCurrentData),
    personal: Boolean(r.personal),
  }
}

export function isPending(record) {
  return (
    record.migrationStatus === 'pending' ||
    !Object.values(asObject(record.prompts)).some(Boolean)
  )
}

/**
 * Extrae variables encerradas entre 【...】 dentro de un texto de prompt.
 */
export function extractVariables(promptText = '') {
  const matches = [...String(promptText).matchAll(/【([^】]+)】/g)]
  return [...new Set(matches.map((m) => m[1].trim()))]
}

/**
 * Divide el texto del prompt en segmentos planos y variables resaltables,
 * aplicando valores sustituidos cuando el usuario los rellena.
 */
export function parsePromptSegments(promptText = '', varValues = {}) {
  const regex = /【([^】]+)】/g
  const segments = []
  let lastIndex = 0
  let match

  while ((match = regex.exec(promptText)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: 'text', text: promptText.slice(lastIndex, match.index) })
    }
    const key = match[1].trim()
    const custom = varValues[key]?.trim()
    segments.push({
      type: 'var',
      key,
      text: custom ? custom : `【${key}】`,
      filled: Boolean(custom),
    })
    lastIndex = regex.lastIndex
  }

  if (lastIndex < promptText.length) {
    segments.push({ type: 'text', text: promptText.slice(lastIndex) })
  }

  return segments
}

export function resolvePromptText(promptText = '', varValues = {}) {
  return String(promptText).replace(/【([^】]+)】/g, (full, name) => {
    const val = varValues[name.trim()]?.trim()
    return val ? val : full
  })
}

export async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text)
    return true
  }
  const ta = document.createElement('textarea')
  ta.value = text
  ta.style.position = 'fixed'
  ta.style.opacity = '0'
  document.body.appendChild(ta)
  ta.select()
  const ok = document.execCommand('copy')
  ta.remove()
  if (!ok) throw new Error('Clipboard fallback failed')
  return true
}

export function downloadJson(data, filename) {
  const content = JSON.stringify(data, null, 2)
  const blob = new Blob([content], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
