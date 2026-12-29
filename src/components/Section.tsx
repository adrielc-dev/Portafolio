import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title: string
  intro?: string
  children: ReactNode
}

/**
 * Sección de la página principal. En escritorio el título ocupa una columna angosta a la
 * izquierda y el contenido va a la derecha, como en un documento de especificación.
 */
export function Section({ id, title, intro, children }: SectionProps) {
  const headingId = `${id}-titulo`
  return (
    // El margen de scroll negativo compensa el padding de arriba: al llegar desde la barra, el título
    // queda a 6rem del borde (2rem debajo de la barra), justo donde después se queda fijo (lg:top-24).
    <section
      id={id}
      aria-labelledby={headingId}
      className="-scroll-mt-12 border-t border-line md:-scroll-mt-16"
    >
      <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-8 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-[14rem_1fr]">
        <header className="lg:sticky lg:top-24 lg:self-start">
          <h2 id={headingId} className="text-2xl font-semibold tracking-tight text-balance">
            {title}
          </h2>
          {intro && <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{intro}</p>}
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}
