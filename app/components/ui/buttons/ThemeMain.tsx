"use client"

import * as React from "react"

type Mode = "light" | "dark"

const SunIcon = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.3" />
    <path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"
      stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
)

const MoonIcon = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M13.6 10.1A5.9 5.9 0 0 1 5.9 2.4a5.9 5.9 0 1 0 7.7 7.7Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
  </svg>
)

function applyTheme(mode: Mode) {
  document.documentElement.classList.toggle("dark", mode === "dark")
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
  return () => observer.disconnect()
}

const getMode = (): Mode => (document.documentElement.classList.contains("dark") ? "dark" : "light")

/** State light/dark mode, berlaku untuk seluruh website */
export function useThemeMode(theme: Mode) {
  const mode = React.useSyncExternalStore(subscribe, getMode, () => theme)

  React.useEffect(() => {
    let saved: string | null = null
    try {
      saved = localStorage.getItem("theme")
    } catch {}
    applyTheme(saved === "dark" || saved === "light" ? saved : theme)
  }, [theme])

  const setMode = React.useCallback((value: React.SetStateAction<Mode>) => {
    const next = typeof value === "function" ? value(getMode()) : value
    applyTheme(next)
    try {
      localStorage.setItem("theme", next)
    } catch {}
  }, [])

  return [mode, setMode] as const
}

interface ThemeMainProps {
  mode: Mode
  setMode: React.Dispatch<React.SetStateAction<Mode>>
}

export default function ThemeMain({ mode, setMode }: ThemeMainProps) {
  return (
    <button
      type="button"
      className="sh-theme"
      aria-label={mode === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => setMode((m) => (m === "dark" ? "light" : "dark"))}
    >
      {mode === "dark" ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}