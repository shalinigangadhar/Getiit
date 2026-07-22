import { useEffect, useState } from 'react'
import './ThemeToggle.css'

/** ThemeToggle — flips light/dark and persists the choice. */
export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('getiit-theme') } catch { return null }
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme) {
      root.setAttribute('data-theme', theme)
      try { localStorage.setItem('getiit-theme', theme) } catch {}
    }
  }, [theme])

  const toggle = () => {
    const current =
      theme ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    setTheme(current === 'dark' ? 'light' : 'dark')
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggle} aria-label="Toggle dark mode" title="Toggle theme">
      <span className="theme-toggle__icon" aria-hidden="true" />
    </button>
  )
}
