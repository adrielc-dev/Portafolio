import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { site } from '../data'
import { Icon } from './Icon'
import { SectionLink } from './SectionLink'
import { ThemeToggle } from './ThemeToggle'

const iconButton =
  'inline-flex size-10 items-center justify-center rounded-md text-muted transition-colors hover:text-ink'

export function Navbar() {
  // El menú del celular es un <dialog> modal: el navegador ya atrapa el foco adentro, lo cierra con
  // Escape, deja inactiva la página de atrás y, al cerrarlo, devuelve el foco al botón que lo abrió.
  const menuRef = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  const openMenu = () => {
    menuRef.current?.showModal()
    setOpen(true)
  }
  const closeMenu = () => menuRef.current?.close()

  // Si la ventana se agranda hasta mostrar la barra completa, el menú se cierra solo.
  useEffect(() => {
    const wide = matchMedia('(min-width: 48rem)')
    const onChange = () => {
      if (wide.matches) menuRef.current?.close()
    }
    wide.addEventListener('change', onChange)
    return () => wide.removeEventListener('change', onChange)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md supports-[not(backdrop-filter:blur(0))]:bg-bg">
      <div className="mx-auto flex h-16 max-w-6xl items-center px-5 sm:px-8">
        <button
          type="button"
          className={`${iconButton} -ml-2.5 md:hidden`}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={site.ui.openMenu}
          onClick={openMenu}
        >
          <Icon name="menu" />
        </button>

        <nav aria-label={site.ui.mainNav} className="hidden md:block">
          <ul className="-ml-3 flex items-center gap-1">
            {site.nav.map((item) => (
              <li key={item.id}>
                <SectionLink
                  section={item.id}
                  className="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="-mr-2.5 ml-auto flex items-center">
          <ThemeToggle />
        </div>
      </div>

      <dialog
        ref={menuRef}
        id="menu-mobile"
        aria-label={site.ui.mainNav}
        className="drawer"
        onClose={() => setOpen(false)}
        // Un toque fuera del panel (sobre el fondo oscurecido) cierra el menú.
        onClick={(e) => {
          if (e.target === e.currentTarget) closeMenu()
        }}
      >
        <div className="flex h-full flex-col">
          {/* Misma altura y posición que la barra: la X aparece donde estaba el botón de menú. */}
          <div className="flex h-16 shrink-0 items-center border-b border-line px-5 sm:px-8">
            <button
              type="button"
              className={`${iconButton} -ml-2.5`}
              aria-label={site.ui.closeMenu}
              onClick={closeMenu}
            >
              <Icon name="close" />
            </button>
          </div>
          {/* El nombre ya lo tiene el <dialog>: repetirlo acá haría que el lector de pantalla lo lea dos veces. */}
          <nav className="overflow-y-auto">
            <ul className="px-5 py-4 sm:px-8">
              {site.nav.map((item, i) => (
                <li key={item.id} className="drawer-item" style={{ '--i': i } as CSSProperties}>
                  <SectionLink
                    section={item.id}
                    onClick={closeMenu}
                    className="block py-3 text-lg text-ink transition-colors hover:text-accent"
                  >
                    {item.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>
    </header>
  )
}
