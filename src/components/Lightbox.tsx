import { useLayoutEffect, useRef, type MouseEvent } from 'react'
import { site } from '../data'
import type { Screenshot } from '../data/types'
import { Icon } from './Icon'

/** La captura abierta y la miniatura desde la que se abrió (de ahí sale y ahí vuelve). */
export interface LightboxTarget {
  shot: Screenshot
  origin: HTMLImageElement
}

const OPEN = { duration: 450, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' }
const CLOSE = { duration: 300, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Transformación que lleva la imagen grande al lugar y tamaño exactos de la miniatura.
 * Si alguna de las dos no tiene tamaño (no debería pasar), no hay animación.
 */
function fromOrigin(origin: HTMLImageElement, img: HTMLImageElement): string | null {
  const a = origin.getBoundingClientRect()
  const b = img.getBoundingClientRect()
  if (!a.width || !b.width || !a.height || !b.height) return null
  return `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`
}

/** Oculta la miniatura mientras la imagen está abierta: es un elemento del DOM, no estado de React. */
function hideThumbnail(img: HTMLImageElement, hidden: boolean) {
  img.style.visibility = hidden ? 'hidden' : ''
}

interface LightboxProps {
  target: LightboxTarget | null
  onClosed: () => void
}

/**
 * Captura en grande sobre la página desenfocada. Es un <dialog> modal: el navegador atrapa el foco,
 * lo cierra con Escape y, al cerrar, devuelve el foco a la miniatura.
 */
export function Lightbox({ target, onClosed }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const closing = useRef(false)

  // Al abrir, la imagen sale desde la miniatura y crece hasta su lugar. La miniatura se oculta
  // mientras tanto, para que se vea que es la misma imagen que se levanta de la página.
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    const img = imgRef.current
    if (!target || !dialog || !img) return
    closing.current = false
    if (!dialog.open) dialog.showModal()
    hideThumbnail(target.origin, true)
    const from = reducedMotion() ? null : fromOrigin(target.origin, img)
    if (from) img.animate([{ transform: from }, { transform: 'none' }], OPEN)
  }, [target])

  const close = () => {
    const dialog = dialogRef.current
    const img = imgRef.current
    if (!target || !dialog || !img || closing.current) return
    closing.current = true
    const finish = () => {
      hideThumbnail(target.origin, false)
      dialog.classList.remove('is-closing')
      dialog.close()
      onClosed()
    }
    const to = reducedMotion() ? null : fromOrigin(target.origin, img)
    if (!to) return finish()
    // Vuelve a la miniatura mientras el fondo recupera la nitidez.
    dialog.classList.add('is-closing')
    img.animate([{ transform: 'none' }, { transform: to }], {
      ...CLOSE,
      fill: 'forwards',
    }).onfinish = finish
  }

  // Tocar cualquier lugar que no sea la imagen la cierra (la X también es "afuera").
  const onClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target !== imgRef.current) close()
  }

  const shot = target?.shot
  const mobile = shot?.frame === 'mobile'
  // Mientras baja la versión grande se ve la de la miniatura, que ya está en caché.
  const placeholder = target?.origin.currentSrc
  // El tamaño sale de las proporciones conocidas y no de la imagen cargada: así ya se puede medir
  // (y animar desde la miniatura) en el mismo instante en que se abre, aunque todavía esté bajando.
  const size = shot && {
    aspectRatio: `${shot.picture.img.w} / ${shot.picture.img.h}`,
    width: `min(100%, 100rem, calc((100dvh - 9rem) * ${shot.picture.img.w / shot.picture.img.h}))`,
  }

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={shot?.caption}
      onClick={onClick}
      onCancel={(e) => {
        // Escape: se cierra con la misma animación que con un toque afuera.
        e.preventDefault()
        close()
      }}
    >
      {shot && (
        <div className="flex h-full cursor-zoom-out flex-col items-center justify-center gap-4 px-4 py-16 sm:px-8">
          {/* `contents`: la imagen se ubica como si el <picture> no estuviera, y su tope de ancho es el del panel. */}
          <picture className="contents">
            {Object.entries(shot.picture.sources).map(([format, srcSet]) => (
              <source
                key={format}
                type={`image/${format}`}
                srcSet={srcSet}
                sizes={mobile ? '26rem' : '(min-width: 1740px) 1600px, 92vw'}
              />
            ))}
            <img
              ref={imgRef}
              src={shot.picture.img.src}
              width={shot.picture.img.w}
              height={shot.picture.img.h}
              alt={shot.alt}
              decoding="async"
              style={{
                ...size,
                backgroundImage: placeholder ? `url("${placeholder}")` : undefined,
              }}
              className={`lightbox-img h-auto cursor-default shadow-2xl ring-1 ring-line ${
                mobile ? 'rounded-[1.5rem]' : 'rounded-lg'
              }`}
            />
          </picture>
          <p className="lightbox-fade max-w-prose text-center text-sm leading-relaxed text-ink">
            {shot.caption}
          </p>
          <button
            type="button"
            aria-label={site.ui.caseStudy.closeImage}
            className="lightbox-fade absolute top-3 right-3 inline-flex size-10 cursor-pointer items-center justify-center rounded-full bg-surface/80 text-muted ring-1 ring-line transition-colors hover:text-ink sm:top-5 sm:right-5"
          >
            <Icon name="close" />
          </button>
        </div>
      )}
    </dialog>
  )
}
