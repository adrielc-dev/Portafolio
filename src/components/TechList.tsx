import { site } from '../data'

/** Tecnologías como texto corrido separado por puntos: más liviano que una fila de etiquetas. */
export function TechList({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul
      aria-label={site.ui.stackLabel}
      className={`flex flex-wrap gap-y-1 text-sm text-muted ${className}`}
    >
      {items.map((item) => (
        <li
          key={item}
          className="after:mx-2 after:text-line after:content-['·'] last:after:content-none"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
