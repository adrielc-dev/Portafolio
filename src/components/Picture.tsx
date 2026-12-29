import type { Picture as PictureData } from '../data/types'

interface PictureProps {
  picture: PictureData
  alt: string
  /** Ancho con el que se muestra, para que el navegador elija el archivo justo */
  sizes: string
  /** Solo la imagen principal de la página se carga con prioridad */
  priority?: boolean
  className?: string
}

/** `<picture>` con AVIF y WebP en varios anchos, y `width`/`height` explícitos para no mover el layout. */
export function Picture({ picture, alt, sizes, priority = false, className }: PictureProps) {
  return (
    <picture>
      {Object.entries(picture.sources).map(([format, srcSet]) => (
        <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
      ))}
      <img
        src={picture.img.src}
        width={picture.img.w}
        height={picture.img.h}
        alt={alt}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={className}
      />
    </picture>
  )
}
