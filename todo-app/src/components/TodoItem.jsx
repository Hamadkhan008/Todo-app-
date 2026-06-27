import React, { useState, useRef, useEffect } from 'react'
import { GripVertical, Pencil, Trash2, Check, X, CalendarDays, Tag } from 'lucide-react'
import ConfirmDialog from './ConfirmDialog'
import { cx, formatDueDate, isOverdue } from '../utils/helpers'

const PRIORITY_DOT = {
  high: 'bg-danger',
  medium: 'bg-warning',
  low: 'bg-success',
}

/**
 * TodoItem
 * Renders one task. Handles its own "editing" and "confirm delete" local
 * state, and reports finished actions (toggle / save / delete) up to TodoList.
 *
 * Drag-and-drop is wired through plain HTML5 DnD events passed in as props,
 * so reordering logic itself lives in the parent that owns the task array.
 */
export default function TodoItem({
  task,
  onToggle,
  onDelete,
  onSaveEdit,
  dragProps,
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [draftText, setDraftText] = useState(task.text)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isEditing) inputRef.current?.focus()
  }, [isEditing])

  function startEdit() {
    setDraftText(task.text)
    setIsEditing(true)
  }

  function saveEdit() {
    const trimmed = draftText.trim()
    if (trimmed.length === 0) {
      // Don't allow editing a task down to an empty string — just revert.
      setIsEditing(false)
      setDraftText(task.text)
      return
    }
    onSaveEdit(task.id, trimmed)
    setIsEditing(false)
  }

  function handleEditKeyDown(event) {
    if (event.key === 'Enter') saveEdit()
    if (event.key === 'Escape') {
      setDraftText(task.text)
      setIsEditing(false)
    }
  }

  const overdue = isOverdue(task.dueDate, task.completed)

  return (
    <li
      draggable
      {...dragProps}
      className={cx(
        'group flex items-start gap-3 rounded-xl border border-border dark:border-border-dark bg-surface dark:bg-surface-dark p-3 shadow-sm transition-all animate-slide-in',
        'hover:shadow-md hover:-translate-y-0.5',
        dragProps?.['data-is-dragging'] && 'is-dragging',
        dragProps?.['data-is-drag-over'] && 'drag-over'
      )}
    >
      {/* Drag handle */}
      <button
        type="button"
        aria-label="Drag to reorder"
        className="mt-0.5 cursor-grab text-muted opacity-0 group-hover:opacity-100 transition-opacity active:cursor-grabbing"
        tabIndex={-1}
      >
        <GripVertical size={16} />
      </button>

      {/* Complete checkbox */}
      <button
        type="button"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? 'Mark task as active' : 'Mark task as complete'}
        className={cx(
          'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all',
          task.completed
            ? 'border-success bg-success text-white animate-pop'
            : 'border-border dark:border-border-dark hover:border-accent'
        )}
      >
        {task.completed && <Check size={12} strokeWidth={3} />}
      </button>

      {/* Main content */}
      <div className="min-w-0 flex-1">
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={draftText}
            onChange={(event) => setDraftText(event.target.value)}
            onKeyDown={handleEditKeyDown}
            onBlur={saveEdit}
            className="w-full rounded-lg border border-accent bg-canvas dark:bg-canvas-dark px-2 py-1 text-sm text-ink dark:text-ink-dark focus:outline-none"
          />
        ) : (
          <p
            onDoubleClick={startEdit}
            className={cx(
              'text-sm text-ink dark:text-ink-dark break-words transition-colors',
              task.completed && 'text-muted line-through'
            )}
          >
            {task.text}
          </p>
        )}

        {/* Badges: priority, due date, category */}
        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-[11px] font-mono text-muted">
            <span className={cx('h-2 w-2 rounded-full', PRIORITY_DOT[task.priority])} />
            {task.priority}
          </span>

          {task.dueDate && (
            <span
              className={cx(
                'flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-mono',
                overdue ? 'bg-danger-soft text-danger' : 'bg-canvas dark:bg-canvas-dark text-muted'
              )}
            >
              <CalendarDays size={11} />
              {formatDueDate(task.dueDate)}
            </span>
          )}

          {task.category && (
            <span className="flex items-center gap-1 rounded-md bg-accent-soft px-1.5 py-0.5 text-[11px] font-medium text-accent dark:bg-accent/20">
              <Tag size={11} />
              {task.category}
            </span>
          )}
        </div>
      </div>

      {/* Row actions */}
      <div className="flex shrink-0 items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
        <button
          type="button"
          onClick={startEdit}
          aria-label="Edit task"
          className="rounded-lg p-1.5 text-muted hover:bg-canvas dark:hover:bg-canvas-dark hover:text-accent transition-colors"
        >
          <Pencil size={15} />
        </button>
        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          aria-label="Delete task"
          className="rounded-lg p-1.5 text-muted hover:bg-danger-soft hover:text-danger transition-colors"
        >
          <Trash2 size={15} />
        </button>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete this task?"
        message="This can't be undone. The task will be removed permanently."
        confirmLabel="Delete"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false)
          onDelete(task.id)
        }}
      />
    </li>
  )
}
