import { useEffect, useLayoutEffect } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router'
import { site } from '../data'
import { enterHistoryEntry, scrollToSection } from '../lib/scroll'
import { getHead } from '../lib/seo'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

export function Layout() {
  const { pathname, hash, state, key } = useLocation()
  const navigationType = useNavigationType()

  // En la navegación del lado del cliente el <head> no se regenera: actualizamos el título y la descripción.
  useEffect(() => {
    const head = getHead(pathname)
    document.title = head.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', head.description)
  }, [pathname])

  // Layout effect: la posición se ajusta antes de pintar la página nueva, así nunca se ve un cuadro
  // de la página nueva en la posición de scroll de la anterior.
  useLayoutEffect(() => {
    const saved = enterHistoryEntry(key)

    // La sección a la que hay que bajar: la pide un SectionLink desde otra página, o viene en un
    // enlace compartido como /#contacto. Como es otra página, se salta directo: animar el scroll
    // pasando por contenido que no se eligió se ve como un error.
    const requested = (state as { section?: string } | null)?.section
    const section = requested ?? (hash ? decodeURIComponent(hash.slice(1)) : '')
    if (section && scrollToSection(section, 'instant')) {
      // Se limpia de la dirección y del historial: así, al recargar, la página arranca desde arriba.
      const current = window.history.state as Record<string, unknown> | null
      window.history.replaceState({ ...current, usr: null }, '', pathname)
    } else if (navigationType === 'POP' && saved !== undefined) {
      // Atrás o adelante: vuelve a donde estaba.
      window.scrollTo({ top: saved, behavior: 'instant' })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [key, pathname, hash, state, navigationType])

  return (
    <>
      <a
        href="#contenido"
        className="sr-only z-60 rounded-md bg-accent px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {site.ui.skipToContent}
      </a>
      <Navbar />
      <main id="contenido" tabIndex={-1} className="pt-16 outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
