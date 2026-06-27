# Tasklist — a modern React to‑do app

A responsive to‑do list built with React 18, Hooks, and Tailwind CSS. Tasks persist
in `localStorage`, so your list survives a page refresh — no backend required.

## Features

**Core**
- Add, edit (double‑click a task, or use the pencil icon), delete, and toggle tasks complete/incomplete
- Persists to `localStorage` automatically
- Filter by All / Active / Completed
- Live search across task text and categories
- Task counters (total, active, completed) and a "Clear completed" action
- Empty‑state messaging when the list (or a filtered view) has nothing to show
- Confirmation dialog before any destructive action (delete task, clear completed)
- Empty‑task submissions are rejected with a shake animation instead of being silently ignored

**Bonus**
- Drag‑and‑drop reordering (drag the grip handle on the left of a task)
- Priorities (Low / Medium / High) with colored indicators
- Due dates, with an automatic "overdue" highlight for incomplete tasks
- Categories / tags
- A circular progress ring showing % of tasks completed
- Toast notifications for add / edit / delete / import / export actions
- Keyboard shortcuts: `Enter` submits the add‑task form; `/` jumps focus to search; `Esc` cancels an in‑progress edit
- Import / export your task list as JSON
- Light / dark mode toggle (persisted, and defaults to your OS preference on first visit)

## Tech stack

- React 18 (functional components + Hooks only — `useState`, `useEffect`, `useMemo`, `useContext`, `useRef`)
- Vite (dev server + build tooling)
- Tailwind CSS (utility classes, `dark:` variants, custom design tokens)
- [lucide-react](https://lucide.dev/) for icons
- No backend, no external state library — `localStorage` is the only persistence layer

## Getting started

Requires [Node.js](https://nodejs.org/) 18 or newer.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

There's nothing else to configure — open the dev server URL and start adding tasks.

## Project structure

```
todo-app/
├── index.html              # Vite entry HTML
├── package.json
├── tailwind.config.js      # Design tokens: colors, fonts, animation keyframes
├── postcss.config.js
├── vite.config.js
└── src/
    ├── main.jsx             # React root, wraps <App /> in <ToastProvider>
    ├── App.jsx               # Top-level state: tasks, filter, search, handlers
    ├── index.css             # Tailwind layers, fonts, focus rings, reduced-motion
    ├── components/
    │   ├── Header.jsx         # Brand, theme toggle, progress ring
    │   ├── ProgressBar.jsx    # Circular completion ring (used in Header)
    │   ├── TodoForm.jsx       # Add-task form (text, priority, due date, category)
    │   ├── SearchBar.jsx      # Search input (forwardRef for the "/" shortcut)
    │   ├── FilterBar.jsx      # All / Active / Completed tabs
    │   ├── TodoList.jsx       # Renders tasks, owns drag-and-drop state, empty state
    │   ├── TodoItem.jsx       # One task row: edit, complete, badges, delete
    │   ├── ConfirmDialog.jsx  # Reusable "are you sure?" modal
    │   ├── Toast.jsx          # Renders the active toast queue
    │   └── Footer.jsx         # Counters, clear completed, import/export JSON
    ├── context/
    │   └── ToastContext.jsx   # Toast queue provider, consumed via useToast()
    ├── hooks/
    │   ├── useLocalStorage.js # Generic useState <-> localStorage sync
    │   ├── useTheme.js        # Light/dark mode, persisted + OS-aware default
    │   └── useToast.js        # Convenience hook for ToastContext
    └── utils/
        └── helpers.js         # id generation, date formatting, JSON import/export
```

## Notes on a few design decisions

- **Drag-and-drop** uses native HTML5 drag events (no extra dependency). Dragging
  works against whatever list is currently visible (filtered/searched), and
  reorders the underlying task array relative to the drop target.
- **Import** assigns each imported task a fresh id to avoid collisions with
  existing tasks, and merges imported tasks into your current list rather than
  replacing it. Invalid or non-task JSON is rejected with a toast, not a crash.
- **Dark mode** is applied via a `dark` class on `<html>`, toggled by
  `useTheme`, so every component just uses Tailwind's `dark:` variants.
