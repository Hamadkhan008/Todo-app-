/** @type {import('tailwindcss').Config} */
export default {
  // Dark mode is toggled by adding/removing the "dark" class on <html>
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Light mode tokens
        canvas: '#FAFAF8',
        surface: '#FFFFFF',
        ink: '#1F2937',
        muted: '#6B7280',
        border: '#E5E7EB',
        // Brand / accent
        accent: {
          DEFAULT: '#6366F1',
          hover: '#4F46E5',
          soft: '#EEF2FF',
        },
        // Status colors used for priority + state
        success: { DEFAULT: '#10B981', soft: '#ECFDF5' },
        warning: { DEFAULT: '#F59E0B', soft: '#FFFBEB' },
        danger: { DEFAULT: '#EF4444', soft: '#FEF2F2' },
        // Dark mode surfaces (referenced via dark: variants)
        'canvas-dark': '#0B1120',
        'surface-dark': '#161E2E',
        'ink-dark': '#E2E8F0',
        'border-dark': '#2A3447',
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(-4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          '0%': { opacity: '0', transform: 'translateX(16px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateX(0) scale(1)' },
        },
        'collapse-out': {
          '0%': { opacity: '1', maxHeight: '120px' },
          '100%': { opacity: '0', maxHeight: '0px' },
        },
        'pop': {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.08)' },
          '100%': { transform: 'scale(1)' },
        },
        'toast-in': {
          '0%': { opacity: '0', transform: 'translateY(12px) scale(0.95)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'shake': {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-6px)' },
          '40%': { transform: 'translateX(6px)' },
          '60%': { transform: 'translateX(-4px)' },
          '80%': { transform: 'translateX(4px)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.25s ease-out',
        'slide-in': 'slide-in 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'collapse-out': 'collapse-out 0.25s ease-in forwards',
        'pop': 'pop 0.25s ease-out',
        'toast-in': 'toast-in 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
        'shake': 'shake 0.4s ease-in-out',
      },
    },
  },
  plugins: [],
}
