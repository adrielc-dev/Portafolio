import { useEffect } from 'react'
import { site } from '../data'
import { Icon } from './Icon'

/** La barra del navegador en el celular toma el color de fondo del tema que se ve, no el del sistema. */
function syncThemeColor() {
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--c-bg').trim()
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((m) => m.setAttribute('content', bg))
}

/**
 * Cambia de tema de una sola vez: con las transiciones de color apagadas, para que botones y
 * enlaces no se queden medio segundo con el color del tema anterior mientras el fondo ya cambió.
 */
function applyTheme(dark: boolean) {
  const root = document.documentElement
  root.classList.add('theme-switching')
  root.classList.toggle('dark', dark)
  syncThemeColor()
  // Recién cuando los estilos nuevos ya están calculados se vuelven a prender las transiciones.
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')))
}

/**
 * El tema inicial lo aplica un script inline en index.html antes de pintar,
 * así no hay parpadeo. Este botón solo lo alterna y guarda la elección.
 * Los dos íconos se renderizan siempre y CSS muestra el que corresponde,
 * para que el HTML prerenderizado coincida con el del cliente.
 */
export function ThemeToggle() {
  // Si la persona nunca eligió un tema, la página sigue al sistema también cuando este cambia
  // (por ejemplo, el modo oscuro automático al atardecer).
  useEffect(() => {
    const query = matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => {
      let stored: string | null = null
      try {
        stored = localStorage.getItem('theme')
      } catch {
        /* sin acceso a localStorage: se sigue al sistema */
      }
      if (!stored) applyTheme(e.matches)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const toggle = () => {
    const dark = !document.documentElement.classList.contains('dark')
    const change = () => {
      applyTheme(dark)
      try {
        localStorage.setItem('theme', dark ? 'dark' : 'light')
      } catch {
        /* modo privado: no se guarda, pero el cambio se aplica igual */
      }
    }
    // Fundido corto entre los dos temas donde el navegador lo permite, salvo con menos movimiento.
    if (
      'startViewTransition' in document &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      document.startViewTransition(change)
    else change()
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={site.ui.toggleTheme}
      title={site.ui.toggleTheme}
      className="inline-flex size-10 items-center justify-center rounded-md text-muted transition-colors hover:text-ink"
    >
      <Icon name="moon" className="size-[18px] dark:hidden" />
      <Icon name="sun" className="hidden size-[18px] dark:block" />
    </button>
  )
}
