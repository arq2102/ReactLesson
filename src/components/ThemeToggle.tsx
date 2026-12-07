import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

export default function ThemeToggle() {
  // Начальную тему уже выставил скрипт в index.html
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const isDark = theme === 'dark'

  function toggleTheme() {
    const next: Theme = isDark ? 'light' : 'dark'
    setTheme(next)
    // Сохраняем только явный выбор, иначе сайт следует настройке системы
    localStorage.setItem('theme', next)
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Тёмная тема"
      aria-pressed={isDark}
      onClick={toggleTheme}
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  )
}
