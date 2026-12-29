/** Clases compartidas de botones y enlaces, para que todos se vean y se comporten igual. */
const base =
  'inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors'

export const btnPrimary = `${base} bg-accent text-on-accent hover:bg-accent/90`
export const btnSecondary = `${base} border border-line bg-surface text-ink hover:border-ink/40`
/** Enlace secundario sin borde ni padding horizontal, para que quede alineado con el texto. */
export const btnGhost =
  'inline-flex items-center gap-2 py-2.5 text-sm font-medium text-muted transition-colors hover:text-ink'

export const textLink =
  'font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent'

/** Atributos para enlaces que abren otro sitio */
export const external = { target: '_blank', rel: 'noreferrer' } as const
