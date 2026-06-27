import React from 'react'
import { Sun, Moon, ListChecks } from 'lucide-react'
import ProgressBar from './ProgressBar'

/**
 * Header
 * Top banner: brand mark, light/dark toggle, and a glanceable progress ring
 * showing what fraction of all tasks are complete.
 */
export default function Header({ theme, onToggleTheme, completedCount, totalCount }) {
  return (
    <header className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white shadow-sm">
          <ListChecks size={20} />
        </span>
        <div>
          <h1 className="text-xl font-display font-bold leading-tight text-ink dark:text-ink-dark">
            Tasklist
          </h1>
          <p className="text-xs text-muted">
            {totalCount === 0 ? 'Nothing on the list yet' : `${completedCount} of ${totalCount} done`}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <ProgressBar completed={completedCount} total={totalCount} />
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border dark:border-border-dark text-ink dark:text-ink-dark hover:bg-surface dark:hover:bg-surface-dark hover:-translate-y-0.5 transition-all"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  )
}
