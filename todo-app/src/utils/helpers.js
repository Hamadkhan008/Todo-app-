/**
 * utils/helpers.js
 * Small, framework-free helper functions shared across components.
 */

/** Generate a reasonably unique id for a new task. */
export function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

/** Join class names, skipping any falsy values. Lighter than pulling in a library. */
export function cx(...classes) {
  return classes.filter(Boolean).join(' ')
}

/** Format an ISO date string ("2026-07-01") into a short human-readable label. */
export function formatDueDate(isoDate) {
  if (!isoDate) return ''
  const date = new Date(`${isoDate}T00:00:00`)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

/** True when the given ISO date string is strictly before today (and the task isn't done). */
export function isOverdue(isoDate, completed) {
  if (!isoDate || completed) return false
  const due = new Date(`${isoDate}T23:59:59`)
  return due.getTime() < Date.now()
}

/** Trigger a browser download of the current task list as a formatted JSON file. */
export function exportTasksAsJson(tasks) {
  const payload = JSON.stringify(tasks, null, 2)
  const blob = new Blob([payload], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  const stamp = new Date().toISOString().slice(0, 10)
  link.href = url
  link.download = `tasks-${stamp}.json`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * Validate and normalize a parsed JSON value coming from an imported file.
 * Returns a clean array of task objects, or throws a descriptive error.
 */
export function sanitizeImportedTasks(raw) {
  if (!Array.isArray(raw)) {
    throw new Error('That file does not contain a list of tasks.')
  }
  return raw.map((item) => ({
    id: typeof item.id === 'string' ? item.id : generateId(),
    text: typeof item.text === 'string' ? item.text.trim() : '',
    completed: Boolean(item.completed),
    priority: ['low', 'medium', 'high'].includes(item.priority) ? item.priority : 'medium',
    dueDate: typeof item.dueDate === 'string' ? item.dueDate : '',
    category: typeof item.category === 'string' ? item.category.trim() : '',
    createdAt: typeof item.createdAt === 'number' ? item.createdAt : Date.now(),
  })).filter((task) => task.text.length > 0)
}

/** Priority metadata used for badges, dots, and sort weighting. */
export const PRIORITY_META = {
  high: { label: 'High', weight: 3 },
  medium: { label: 'Medium', weight: 2 },
  low: { label: 'Low', weight: 1 },
}
