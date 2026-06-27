import React from 'react'
import { cx } from '../utils/helpers'

const FILTERS = ['All', 'Active', 'Completed']

/**
 * FilterBar
 * Lets the user narrow the visible list to all tasks, only active ones,
 * or only completed ones.
 */
export default function FilterBar({ activeFilter, onChange }) {
  return (
    <div role="tablist" aria-label="Filter tasks" className="flex gap-1 rounded-xl bg-surface dark:bg-surface-dark border border-border dark:border-border-dark p-1">
      {FILTERS.map((filter) => {
        const isActive = activeFilter === filter
        return (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(filter)}
            className={cx(
              'flex-1 rounded-lg px-3 py-1.5 text-sm font-medium transition-all',
              isActive
                ? 'bg-accent text-white shadow-sm'
                : 'text-muted hover:text-ink dark:hover:text-ink-dark hover:bg-canvas dark:hover:bg-canvas-dark'
            )}
          >
            {filter}
          </button>
        )
      })}
    </div>
  )
}
