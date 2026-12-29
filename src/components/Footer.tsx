import { site } from '../data'
import { Icon } from './Icon'

export function Footer() {
  const { person } = site
  const links = [
    { href: `mailto:${person.email}`, label: 'Email', icon: 'mail' as const },
    { href: person.linkedin, label: 'LinkedIn', icon: 'linkedin' as const },
    { href: person.github, label: 'GitHub', icon: 'github' as const },
  ]

  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl justify-items-center gap-6 px-5 py-10 text-sm text-muted sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:px-8">
        <p className="sm:col-start-2">
          © {__BUILD_YEAR__} {person.name}
        </p>
        <ul className="flex gap-2 sm:col-start-3 sm:justify-self-end">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                aria-label={l.label}
                title={l.label}
                className="inline-flex size-10 items-center justify-center rounded-md transition-colors hover:text-ink"
                {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <Icon name={l.icon} className="size-[18px]" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
