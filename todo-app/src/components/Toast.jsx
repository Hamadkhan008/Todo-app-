import React from 'react'
import { CheckCircle2, XCircle, Info, X } from 'lucide-react'
import { useToast } from '../hooks/useToast'
import { cx } from '../utils/helpers'

const ICONS = {
  success: CheckCircle2,
  error: XCircle,
  info: Info,
}

const ACCENTS = {
  success: 'border-success text-success',
  error: 'border-danger text-danger',
  info: 'border-accent text-accent',
}

/**
 * Toast
 * Fixed-position stack of transient notifications, driven entirely by ToastContext.
 * Mount this once near the root of the app.
 */
export default function Toast() {
  const { toasts, dismissToast } = useToast()

  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-[calc(100%-2rem)] max-w-sm">
      {toasts.map((toast) => {
        const Icon = ICONS[toast.type] || Info
        return (
          <div
            key={toast.id}
            role="status"
            className={cx(
              'flex items-start gap-3 rounded-xl border-l-4 bg-surface dark:bg-surface-dark shadow-lg px-4 py-3 animate-toast-in',
              ACCENTS[toast.type] || ACCENTS.info
            )}
          >
            <Icon size={18} className="mt-0.5 shrink-0" />
            <p className="flex-1 text-sm text-ink dark:text-ink-dark">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-muted hover:text-ink dark:hover:text-ink-dark transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        )
      })}
    </div>
  )
}
