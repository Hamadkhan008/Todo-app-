import React, { useState } from 'react'
import { Plus } from 'lucide-react'
import { cx } from '../utils/helpers'

const PRIORITIES = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
]

/**
 * TodoForm
 * Captures everything needed to create a task. Pressing Enter while the
 * text field is focused submits the form (native browser behaviour) —
 * that's the "Enter to add tasks" shortcut.
 */
export default function TodoForm({ onAdd }) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('medium')
  const [dueDate, setDueDate] = useState('')
  const [category, setCategory] = useState('')
  const [isInvalid, setIsInvalid] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const trimmed = text.trim()

    if (!trimmed) {
      // Empty submissions are rejected — nudge the user with a quick shake instead.
      setIsInvalid(true)
      setTimeout(() => setIsInvalid(false), 400)
      return
    }

    onAdd({ text: trimmed, priority, dueDate, category: category.trim() })
    setText('')
    setDueDate('')
    setCategory('')
    setPriority('medium')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cx(
        'rounded-2xl border border-border dark:border-border-dark bg-surface dark:bg-surface-dark p-3 shadow-sm transition-all',
        isInvalid && 'animate-shake border-danger'
      )}
    >
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="What needs to get done?"
          aria-label="New task description"
          className="flex-1 bg-transparent text-sm text-ink dark:text-ink-dark placeholder:text-muted focus:outline-none"
        />
        <button
          type="submit"
          className="flex items-center gap-1.5 rounded-xl bg-accent hover:bg-accent-hover active:scale-95 px-4 py-2 text-sm font-medium text-white transition-all"
        >
          <Plus size={16} />
          Add
        </button>
      </div>

      {/* Secondary fields: priority, due date, category */}
      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border dark:border-border-dark pt-3">
        <select
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
          aria-label="Priority"
          className="rounded-lg border border-border dark:border-border-dark bg-canvas dark:bg-canvas-dark px-2.5 py-1.5 text-xs text-ink dark:text-ink-dark focus:border-accent"
        >
          {PRIORITIES.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label} priority
            </option>
          ))}
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
          aria-label="Due date"
          className="rounded-lg border border-border dark:border-border-dark bg-canvas dark:bg-canvas-dark px-2.5 py-1.5 text-xs text-ink dark:text-ink-dark focus:border-accent"
        />

        <input
          type="text"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          placeholder="Category / tag"
          aria-label="Category"
          className="w-32 rounded-lg border border-border dark:border-border-dark bg-canvas dark:bg-canvas-dark px-2.5 py-1.5 text-xs text-ink dark:text-ink-dark placeholder:text-muted focus:border-accent"
        />
      </div>
    </form>
  )
}
