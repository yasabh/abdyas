// Same behaviour and storage key as the use-dark-mode package the Gatsby blog used:
// a saved choice wins, else the system setting; sets body.dark-mode / body.light-mode.
import * as React from "react"

const KEY = "dark-mode"

export default function useDarkMode() {
  // Start in light, like the server render, then switch after hydration.
  const [value, setValue] = React.useState(false)

  React.useEffect(() => {
    let initial = window.matchMedia("(prefers-color-scheme: dark)").matches
    try {
      const saved = localStorage.getItem(KEY)
      if (saved !== null) initial = JSON.parse(saved) === true
    } catch {}
    setValue(initial)
  }, [])

  React.useEffect(() => {
    document.body.classList.toggle("dark-mode", value)
    document.body.classList.toggle("light-mode", !value)
  }, [value])

  const toggle = React.useCallback(() => {
    setValue(v => {
      try {
        localStorage.setItem(KEY, JSON.stringify(!v))
      } catch {}
      return !v
    })
  }, [])

  return { value, toggle }
}
