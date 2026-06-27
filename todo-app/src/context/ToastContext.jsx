import React, { createContext, useCallback, useState } from 'react'

export const ToastContext = createContext(null)

let nextId = 1

/**
 * ToastProvider
 * Wraps the app and exposes a `showToast(message, type)` function (via useToast)
 * to any descendant component. Toasts auto-dismiss after a few seconds.
 */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismissToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback((message, type = 'info') => {
    const id = nextId++
    setToasts((current) => [...current, { id, message, type }])
    // Auto-dismiss so the queue never piles up.
    setTimeout(() => dismissToast(id), 3200)
  }, [dismissToast])

  return (
    <ToastContext.Provider value={{ toasts, showToast, dismissToast }}>
      {children}
    </ToastContext.Provider>
  )
}
