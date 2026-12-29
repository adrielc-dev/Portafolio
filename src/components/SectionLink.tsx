import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { scrollToSection } from '../lib/scroll'

interface SectionLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  /** id de la sección de la página principal */
  section: string
}

/**
 * Enlace a una sección de la página principal. A diferencia de `<a href="#seccion">`, no deja
 * el `#seccion` en la dirección: si no, al recargar la página el navegador vuelve a esa sección.
 * El `href` real se mantiene para abrir en otra pestaña y para cuando no hay JavaScript.
 */
export function SectionLink({ section, onClick, ...rest }: SectionLinkProps) {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    // Ctrl/Cmd + clic, clic del medio, etc.: que el navegador haga lo de siempre.
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
      return
    e.preventDefault()
    if (pathname === '/') scrollToSection(section)
    else void navigate('/', { state: { section } })
  }

  return <a href={`/#${section}`} onClick={handleClick} {...rest} />
}
