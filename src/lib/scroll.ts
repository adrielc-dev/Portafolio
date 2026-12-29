/**
 * Baja hasta una sección de la página y le pasa el foco, para que el teclado siga desde ahí.
 * Con `auto` decide el CSS: scroll suave, salvo que la persona haya pedido menos movimiento.
 */
export function scrollToSection(id: string, behavior: ScrollBehavior = 'auto'): boolean {
  const target = document.getElementById(id)
  if (!target) return false
  target.scrollIntoView({ behavior })
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
  return true
}

/*
 * Posición de scroll de cada entrada del historial, para volver al mismo lugar con atrás y adelante.
 * En una SPA el navegador intenta restaurarla antes de que React dibuje la página nueva, y según el
 * navegador termina arriba de todo o en un lugar cualquiera; por eso se guarda y se restaura a mano.
 */
const positions = new Map<string, number>()
let currentKey = ''
let tracking = false

/** Pasa a la entrada del historial `key` y devuelve la posición que tenía guardada, si ya se visitó. */
export function enterHistoryEntry(key: string): number | undefined {
  if (!tracking) {
    tracking = true
    history.scrollRestoration = 'manual'
    // Solo guarda un número: no afecta el rendimiento del scroll.
    window.addEventListener('scroll', () => positions.set(currentKey, window.scrollY), {
      passive: true,
    })
  }
  currentKey = key
  return positions.get(key)
}
