import React, { useRef, useState } from 'react'
import { Trash2, Download, Upload } from 'lucide-react'
import ConfirmDialog from './ConfirmDialog'

/**
 * Footer
 * Shows live counters, lets the user clear every completed task at once
 * (behind a confirmation), and import/export the task list as JSON.
 */
export default function Footer({
  totalCount,
  activeCount,
  completedCount,
  onClearCompleted,
  onExport,
  onImportFile,
}) {
  const [confirmOpen, setConfirmOpen] = useState(false)
  const fileInputRef = useRef(null)

  function handleFileChosen(event) {
    const file = event.target.files?.[0]
    if (file) onImportFile(file)
    // Reset so choosing the same file again still fires onChange.
    event.target.value = ''
  }

  return (
    <footer className="flex flex-col gap-3 border-t border-border dark:border-border-dark pt-4 text-sm sm:flex-row sm:items-center sm:justify-between">
      <p className="font-mono text-xs text-muted">
        {totalCount} total · {activeCount} active · {completedCount} completed
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onExport}
          disabled={totalCount === 0}
          className="flex items-center gap-1.5 rounded-lg border border-border dark:border-border-dark px-3 py-1.5 text-xs font-medium text-ink dark:text-ink-dark hover:bg-surface dark:hover:bg-surface-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <Download size={14} />
          Export
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-1.5 rounded-lg border border-border dark:border-border-dark px-3 py-1.5 text-xs font-medium text-ink dark:text-ink-dark hover:bg-surface dark:hover:bg-surface-dark transition-colors"
        >
          <Upload size={14} />
          Import
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          onChange={handleFileChosen}
          className="hidden"
        />

        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          disabled={completedCount === 0}
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-danger hover:bg-danger-soft disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <Trash2 size={14} />
          Clear completed
        </button>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Clear completed tasks?"
        message={`This will permanently remove ${completedCount} completed task${completedCount === 1 ? '' : 's'}.`}
        confirmLabel="Clear"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false)
          onClearCompleted()
        }}
      />
    </footer>
  )
}
