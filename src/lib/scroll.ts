/**
 * Baja hasta una sección de la página y le pasa el foco, para que el teclado siga desde ahí.
 * Con `auto` decide el CSS: scroll suave, salvo que la persona haya pedido menos movimiento.
 */
function scrollToSection(id: string, behavior: ScrollBehavior = 'auto'): boolean {
  const target = document.getElementById(id)
  if (!target) return false
  target.scrollIntoView({ behavior })
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
  return true
}

/** Activa los enlaces a secciones (SectionLink) y los enlaces compartidos como /#contacto. */
export function initSectionLinks() {
  // Al llegar desde otra página se salta directo: animar el scroll pasando por contenido que no se
  // eligió se ve como un error. Después se limpia la dirección, para que al recargar la página
  // arranque desde arriba.
  if (location.hash && scrollToSection(decodeURIComponent(location.hash.slice(1)), 'instant'))
    history.replaceState(history.state, '', location.pathname + location.search)

  document.addEventListener('click', (e) => {
    // Ctrl/Cmd + clic, clic del medio, etc.: que el navegador haga lo de siempre.
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
      return
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[data-section]')
    // Desde otra página, el enlace navega normalmente a /#seccion.
    if (!link?.dataset.section || location.pathname !== '/') return
    if (scrollToSection(link.dataset.section)) e.preventDefault()
  })
}
