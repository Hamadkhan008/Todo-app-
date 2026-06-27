import React, { useState } from 'react'
import { ClipboardList } from 'lucide-react'
import TodoItem from './TodoItem'

/**
 * TodoList
 * Renders the currently visible (filtered + searched) tasks, wiring up
 * native HTML5 drag-and-drop so the user can reorder tasks by dragging
 * the handle on the left of each row.
 */
export default function TodoList({ tasks, allTasksEmpty, onToggle, onDelete, onSaveEdit, onReorder }) {
  const [draggedId, setDraggedId] = useState(null)
  const [dragOverId, setDragOverId] = useState(null)

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-border dark:border-border-dark py-14 text-center animate-fade-in">
        <ClipboardList size={32} className="text-muted" />
        <p className="font-medium text-ink dark:text-ink-dark">
          {allTasksEmpty ? 'Your list is empty' : 'No tasks match'}
        </p>
        <p className="max-w-xs text-sm text-muted">
          {allTasksEmpty
            ? 'Add your first task above to get started.'
            : 'Try a different search term or filter.'}
        </p>
      </div>
    )
  }

  function handleDragStart(id) {
    setDraggedId(id)
  }

  function handleDragOver(event, id) {
    event.preventDefault()
    if (id !== draggedId) setDragOverId(id)
  }

  function handleDrop(id) {
    if (draggedId && draggedId !== id) {
      onReorder(draggedId, id)
    }
    setDraggedId(null)
    setDragOverId(null)
  }

  function handleDragEnd() {
    setDraggedId(null)
    setDragOverId(null)
  }

  return (
    <ul className="flex flex-col gap-2 scroll-thin">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onSaveEdit={onSaveEdit}
          dragProps={{
            onDragStart: () => handleDragStart(task.id),
            onDragOver: (event) => handleDragOver(event, task.id),
            onDrop: () => handleDrop(task.id),
            onDragEnd: handleDragEnd,
            'data-is-dragging': draggedId === task.id,
            'data-is-drag-over': dragOverId === task.id && draggedId !== task.id,
          }}
        />
      ))}
    </ul>
  )
}
