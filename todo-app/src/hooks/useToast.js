import { useContext } from 'react'
import { ToastContext } from '../context/ToastContext'

/**
 * useToast
 * Returns { toasts, showToast, dismissToast }. Call showToast(message, type)
 * from anywhere inside <ToastProvider> to surface a notification.
 * type is one of: 'success' | 'error' | 'info'
 */
export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}
