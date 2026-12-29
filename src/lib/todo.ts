/** Un texto que empieza con `TODO:` es contenido que falta. */
export const isTodo = (text: string) => text.startsWith('TODO:')

/**
 * En `pnpm dev` el contenido pendiente se ve resaltado, para no olvidarlo. En el sitio publicado
 * no se muestra, y el build lo avisa.
 */
export function visible(texts: string[], where: string): string[] {
  if (import.meta.env.DEV) return texts
  const ready = texts.filter((text) => !isTodo(text))
  if (ready.length < texts.length) console.warn(`  ! contenido pendiente en ${where}`)
  return ready
}
