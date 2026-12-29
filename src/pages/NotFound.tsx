import { Link } from 'react-router'
import { site } from '../data'
import { Icon } from '../components/Icon'
import { SectionLink } from '../components/SectionLink'
import { btnSecondary, textLink } from '../components/ui'

export default function NotFound() {
  const t = site.ui.notFound
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-5 py-24 sm:px-8">
      <p className="font-mono text-sm text-accent tabular-nums">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{t.title}</h1>
      <p className="mt-4 max-w-prose text-muted">{t.body}</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link to="/" className={btnSecondary}>
          <Icon name="arrowLeft" className="size-4" />
          {t.back}
        </Link>
        <SectionLink section="proyectos" className={`${textLink} text-sm`}>
          {t.projects}
        </SectionLink>
      </div>
    </section>
  )
}
