import { useEffect } from 'react'
import { useLocalStorage } from './useLocalStorage'

/**
 * useTheme
 * Tracks 'light' | 'dark', persists the choice, and keeps the <html> element's
 * "dark" class in sync so Tailwind's `dark:` variants take effect.
 * Falls back to the user's OS preference the very first time the app is opened.
 */
export function useTheme() {
  const prefersDark = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches

  const [theme, setTheme] = useLocalStorage('todo-theme', prefersDark ? 'dark' : 'light')

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [theme])

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))

  return [theme, toggleTheme]
}
