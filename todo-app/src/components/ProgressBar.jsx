import React from 'react'

const RADIUS = 22
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

/**
 * ProgressBar
 * A small circular progress ring used in the header. Encodes the same
 * information as a linear progress bar (% of tasks completed) but doubles
 * as the page's signature visual mark.
 */
export default function ProgressBar({ completed, total }) {
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100)
  const offset = CIRCUMFERENCE * (1 - percent / 100)
  const isDone = total > 0 && completed === total

  return (
    <div className="relative h-14 w-14 shrink-0" title={`${percent}% complete`}>
      <svg viewBox="0 0 56 56" className="h-14 w-14 -rotate-90">
        {/* Track */}
        <circle
          cx="28"
          cy="28"
          r={RADIUS}
          fill="none"
          strokeWidth="5"
          className="text-border dark:text-border-dark"
          stroke="currentColor"
        />
        {/* Progress */}
        <circle
          cx="28"
          cy="28"
          r={RADIUS}
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          stroke="currentColor"
          className={isDone ? 'text-success' : 'text-accent'}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.4s ease, color 0.3s ease' }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-mono font-medium text-ink dark:text-ink-dark">
        {percent}%
      </span>
    </div>
  )
}
