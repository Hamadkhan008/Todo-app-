import { useState, useEffect, useRef } from 'react'

/**
 * useLocalStorage
 * Behaves like useState, but reads its initial value from localStorage
 * and writes every update back to localStorage automatically.
 *
 * @param {string} key - localStorage key
 * @param {*} initialValue - used the first time (or if storage is empty/corrupt)
 */
export function useLocalStorage(key, initialValue) {
  const isFirstRender = useRef(true)

  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initialValue
    } catch (error) {
      // Corrupt JSON or storage unavailable (e.g. private browsing) — fall back gracefully.
      console.warn(`useLocalStorage: could not read key "${key}"`, error)
      return initialValue
    }
  })

  useEffect(() => {
    // Skip the very first run so we don't immediately rewrite what we just read.
    if (isFirstRender.current) {
      isFirstRender.current = false
    }
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.warn(`useLocalStorage: could not write key "${key}"`, error)
    }
  }, [key, value])

  return [value, setValue]
}
