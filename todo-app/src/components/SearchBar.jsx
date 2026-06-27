import React, { forwardRef } from 'react'
import { Search, X } from 'lucide-react'

/**
 * SearchBar
 * Free-text search across task titles and categories. Exposes its input
 * ref upward so the "/" keyboard shortcut (wired up in App) can focus it.
 */
const SearchBar = forwardRef(function SearchBar({ value, onChange }, ref) {
  return (
    <div className="relative flex-1">
      <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
      <input
        ref={ref}
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search tasks…  (press / to focus)"
        aria-label="Search tasks"
        className="w-full rounded-xl border border-border dark:border-border-dark bg-surface dark:bg-surface-dark py-2.5 pl-9 pr-9 text-sm text-ink dark:text-ink-dark placeholder:text-muted focus:border-accent transition-colors"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink dark:hover:text-ink-dark transition-colors"
        >
          <X size={16} />
        </button>
      )}
    </div>
  )
})

export default SearchBar
