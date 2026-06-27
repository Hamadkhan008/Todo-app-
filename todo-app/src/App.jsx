import React, { useEffect, useMemo, useRef, useState } from 'react'
import Header from './components/Header'
import TodoForm from './components/TodoForm'
import SearchBar from './components/SearchBar'
import FilterBar from './components/FilterBar'
import TodoList from './components/TodoList'
import Footer from './components/Footer'
import Toast from './components/Toast'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useTheme } from './hooks/useTheme'
import { useToast } from './hooks/useToast'
import { generateId, exportTasksAsJson, sanitizeImportedTasks } from './utils/helpers'

export default function App() {
  const [tasks, setTasks] = useLocalStorage('todo-tasks', [])
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [theme, toggleTheme] = useTheme()
  const { showToast } = useToast()
  const searchInputRef = useRef(null)

  // --- Keyboard shortcut: "/" focuses the search bar from anywhere ---
  useEffect(() => {
    function handleKeyDown(event) {
      const activeTag = document.activeElement?.tagName
      const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT'
      if (event.key === '/' && !isTyping) {
        event.preventDefault()
        searchInputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // --- Derived counts & visible list ---
  const activeCount = tasks.filter((task) => !task.completed).length
  const completedCount = tasks.length - activeCount

  const visibleTasks = useMemo(() => {
    let list = tasks
    if (filter === 'Active') list = list.filter((task) => !task.completed)
    if (filter === 'Completed') list = list.filter((task) => task.completed)

    const query = search.trim().toLowerCase()
    if (query) {
      list = list.filter(
        (task) =>
          task.text.toLowerCase().includes(query) ||
          task.category.toLowerCase().includes(query)
      )
    }
    return list
  }, [tasks, filter, search])

  // --- Task actions ---
  function addTask({ text, priority, dueDate, category }) {
    const newTask = {
      id: generateId(),
      text,
      completed: false,
      priority,
      dueDate,
      category,
      createdAt: Date.now(),
    }
    setTasks((current) => [newTask, ...current])
    showToast('Task added', 'success')
  }

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
    )
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id))
    showToast('Task deleted', 'info')
  }

  function saveEdit(id, newText) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, text: newText } : task))
    )
    showToast('Task updated', 'success')
  }

  function clearCompleted() {
    const removed = completedCount
    setTasks((current) => current.filter((task) => !task.completed))
    showToast(`Cleared ${removed} completed task${removed === 1 ? '' : 's'}`, 'info')
  }

  function reorderTasks(draggedId, targetId) {
    setTasks((current) => {
      const next = [...current]
      const fromIndex = next.findIndex((task) => task.id === draggedId)
      const toIndex = next.findIndex((task) => task.id === targetId)
      if (fromIndex === -1 || toIndex === -1) return current
      const [moved] = next.splice(fromIndex, 1)
      next.splice(toIndex, 0, moved)
      return next
    })
  }

  function handleExport() {
    exportTasksAsJson(tasks)
    showToast('Tasks exported', 'success')
  }

  function handleImportFile(file) {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result)
        const imported = sanitizeImportedTasks(parsed).map((task) => ({
          ...task,
          id: generateId(), // avoid id collisions with existing tasks
        }))
        if (imported.length === 0) {
          showToast('No valid tasks found in that file', 'error')
          return
        }
        setTasks((current) => [...imported, ...current])
        showToast(`Imported ${imported.length} task${imported.length === 1 ? '' : 's'}`, 'success')
      } catch (error) {
        showToast('Could not read that file as task JSON', 'error')
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="min-h-screen px-4 py-8 sm:py-12">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-5">
        <Header
          theme={theme}
          onToggleTheme={toggleTheme}
          completedCount={completedCount}
          totalCount={tasks.length}
        />

        <TodoForm onAdd={addTask} />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchBar ref={searchInputRef} value={search} onChange={setSearch} />
          <FilterBar activeFilter={filter} onChange={setFilter} />
        </div>

        <TodoList
          tasks={visibleTasks}
          allTasksEmpty={tasks.length === 0}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onSaveEdit={saveEdit}
          onReorder={reorderTasks}
        />

        <Footer
          totalCount={tasks.length}
          activeCount={activeCount}
          completedCount={completedCount}
          onClearCompleted={clearCompleted}
          onExport={handleExport}
          onImportFile={handleImportFile}
        />
      </div>

      <Toast />
    </div>
  )
}
