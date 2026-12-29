import { useState, type MouseEvent, type ReactNode } from 'react'
import { useParams } from 'react-router'
import { contact, projects, site } from '../data'
import type { ArchitectureTier, CaseStudy, Screenshot } from '../data/types'
import { Icon } from '../components/Icon'
import { Lightbox, type LightboxTarget } from '../components/Lightbox'
import { SectionLink } from '../components/SectionLink'
import { Picture } from '../components/Picture'
import { Section } from '../components/Section'
import { TechList } from '../components/TechList'
import { btnPrimary, btnSecondary, external, textLink } from '../components/ui'
import NotFound from './NotFound'

/**
 * Un texto que empieza con `TODO:` es contenido que falta. En `pnpm dev` se ve resaltado
 * para no olvidarlo; en el sitio publicado no se muestra.
 */
const isTodo = (text: string) => text.startsWith('TODO:')
const visible = (texts: string[]) =>
  import.meta.env.DEV ? texts : texts.filter((text) => !isTodo(text))

function Paragraphs({ texts }: { texts: string[] }) {
  return (
    <div className="max-w-prose space-y-5 text-[1.0625rem] leading-relaxed text-pretty">
      {texts.map((text) =>
        isTodo(text) ? (
          <p key={text} className="rounded-md border border-dashed border-accent p-4 text-accent">
            {text}
          </p>
        ) : (
          <p key={text}>{text}</p>
        ),
      )}
    </div>
  )
}

function TierBox({ tier, dashed = false }: { tier: ArchitectureTier; dashed?: boolean }) {
  return (
    <div
      className={`rounded-lg border bg-surface px-5 py-4 ${dashed ? 'border-dashed border-ink/30' : 'border-line'}`}
    >
      <p className="text-xs font-medium tracking-wide text-muted uppercase">{tier.name}</p>
      <p className="mt-1 font-semibold">{tier.tech}</p>
      {tier.note && <p className="mt-1 text-sm text-muted">{tier.note}</p>}
    </div>
  )
}

/** Las capas del sistema de arriba hacia abajo, con los servicios externos al costado. */
function Architecture({ architecture }: { architecture: CaseStudy['architecture'] }) {
  return (
    <>
      <Paragraphs texts={[architecture.summary]} />
      <div className="mt-10 grid gap-8 sm:grid-cols-[minmax(0,22rem)_minmax(0,14rem)] sm:items-center sm:gap-10">
        <ol className="grid">
          {architecture.tiers.map((tier, i) => (
            <li key={tier.name}>
              {i > 0 && (
                <div aria-hidden="true" className="flex h-8 justify-center">
                  <span className="w-px bg-accent/60" />
                </div>
              )}
              <TierBox tier={tier} />
            </li>
          ))}
        </ol>
        {architecture.external && (
          <div>
            <p className="mb-2 text-xs text-muted">{site.ui.caseStudy.external}</p>
            <ul className="grid gap-4">
              {architecture.external.map((tier) => (
                <li key={tier.name}>
                  <TierBox tier={tier} dashed />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  )
}

type OpenShot = (target: LightboxTarget) => void

/**
 * Miniatura que abre la captura en grande. El `href` real a la imagen queda para Ctrl/Cmd + clic
 * (abrir en otra pestaña) y para cuando no hay JavaScript.
 */
function ZoomLink({
  shot,
  onOpen,
  className,
  children,
}: {
  shot: Screenshot
  onOpen: OpenShot
  className: string
  children: ReactNode
}) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const origin = e.currentTarget.querySelector('img')
    if (!origin) return
    e.preventDefault()
    onOpen({ shot, origin })
  }
  return (
    <a
      href={shot.picture.img.src}
      aria-label={`${site.ui.caseStudy.viewFull}: ${shot.caption}`}
      aria-haspopup="dialog"
      onClick={handleClick}
      className={`cursor-zoom-in ${className}`}
    >
      {children}
    </a>
  )
}

function Shot({ shot, onOpen }: { shot: Screenshot; onOpen: OpenShot }) {
  const mobile = shot.frame === 'mobile'
  return (
    <figure>
      <ZoomLink
        shot={shot}
        onOpen={onOpen}
        className={`block overflow-hidden ring-1 ring-line transition-shadow hover:ring-ink/30 ${
          mobile
            ? 'mx-auto max-w-[17rem] rounded-[1.75rem] border-[6px] border-ink/85'
            : 'rounded-lg'
        }`}
      >
        <Picture
          picture={shot.picture}
          alt={shot.alt}
          sizes={mobile ? '17rem' : '(min-width: 1152px) 50rem, (min-width: 1024px) 70vw, 100vw'}
          className="w-full"
        />
      </ZoomLink>
      <figcaption
        className={`mt-3 text-sm leading-relaxed text-muted ${mobile ? 'mx-auto max-w-[17rem]' : ''}`}
      >
        {shot.caption}
      </figcaption>
    </figure>
  )
}

export default function ProjectPage() {
  const { slug } = useParams()
  const [zoomed, setZoomed] = useState<LightboxTarget | null>(null)
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <NotFound />

  const t = site.ui.caseStudy
  const s = t.sections
  const cs = project.caseStudy
  const desktopShots = cs.screenshots.filter(
    (shot) => shot.frame !== 'mobile' && shot !== project.cover,
  )
  const mobileShots = cs.screenshots.filter((shot) => shot.frame === 'mobile')
  const learnings = visible(cs.learnings)

  return (
    <article>
      <header className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 md:pt-16">
        <SectionLink
          section="proyectos"
          className="inline-flex items-center gap-2 py-2 text-sm text-muted transition-colors hover:text-ink"
        >
          <Icon name="arrowLeft" className="size-4" />
          {t.back}
        </SectionLink>

        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
          <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">
            {site.ui.projects.status[project.status]}
          </span>
          <span>{project.context}</span>
        </div>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{project.title}</h1>
        <p className="mt-4 max-w-[40ch] text-xl leading-snug text-pretty sm:text-2xl">
          {project.tagline}
        </p>

        <dl className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {project.facts.map((fact) => (
            <div
              key={fact.label}
              className="bg-surface px-5 py-4 sm:last:odd:col-span-2 lg:last:odd:col-span-1"
            >
              <dt className="text-sm text-muted">{fact.label}</dt>
              <dd className="mt-1 font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <TechList items={project.stack} className="mt-6" />

        {project.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a key={link.href} href={link.href} className={btnSecondary} {...external}>
                <Icon name={link.kind === 'repo' ? 'github' : 'external'} className="size-4" />
                {link.label}
              </a>
            ))}
          </div>
        )}

        {project.cover && (
          <figure className="mt-14">
            <div className="rounded-xl border border-line bg-accent-soft p-3 sm:p-5">
              <ZoomLink shot={project.cover} onOpen={setZoomed} className="block rounded-md">
                <Picture
                  picture={project.cover.picture}
                  alt={project.cover.alt}
                  sizes="(min-width: 1152px) 70rem, 100vw"
                  priority
                  className="w-full rounded-md shadow-sm ring-1 ring-line"
                />
              </ZoomLink>
            </div>
            <figcaption className="mt-3 text-sm text-muted">{project.cover.caption}</figcaption>
          </figure>
        )}
      </header>

      <Section id="problema" title={s.problem}>
        <Paragraphs texts={cs.problem} />
      </Section>

      <Section id="rol" title={s.role}>
        <Paragraphs texts={cs.role} />
      </Section>

      <Section id="requerimientos" title={s.requirements}>
        <ul className="grid max-w-prose gap-3">
          {cs.requirements.map((req) => (
            <li key={req} className="flex gap-3 leading-relaxed">
              <span
                aria-hidden="true"
                className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent"
              />
              {req}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="arquitectura" title={s.architecture}>
        <Architecture architecture={cs.architecture} />
      </Section>

      <Section id="decisiones" title={s.decisions}>
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
          {cs.decisions.map((d) => (
            <div key={d.title} className="border-t-2 border-accent pt-4">
              <h3 className="font-semibold">{d.title}</h3>
              <p className="mt-2 leading-relaxed text-pretty text-muted">{d.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {cs.screenshots.length > 0 && (
        <Section id="capturas" title={s.screenshots}>
          <div className="grid gap-12">
            {desktopShots.map((shot) => (
              <Shot key={shot.caption} shot={shot} onOpen={setZoomed} />
            ))}
            {mobileShots.length > 0 && (
              <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
                {mobileShots.map((shot) => (
                  <Shot key={shot.caption} shot={shot} onOpen={setZoomed} />
                ))}
              </div>
            )}
          </div>
        </Section>
      )}

      {cs.artifacts && cs.artifacts.length > 0 && (
        <Section id="documentacion" title={s.artifacts}>
          <ul className="grid gap-4 sm:grid-cols-2">
            {cs.artifacts.map((a) => (
              <li key={a.href}>
                <a
                  href={a.href}
                  {...external}
                  className="group flex h-full flex-col rounded-lg border border-line bg-surface p-5 transition-colors hover:border-ink/40"
                >
                  <span className="flex items-center justify-between gap-3 font-semibold">
                    {a.label}
                    <Icon
                      name="external"
                      className="size-4 shrink-0 text-muted transition-colors group-hover:text-ink"
                    />
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-muted">{a.description}</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="estado" title={s.status}>
        <Paragraphs texts={cs.status} />
      </Section>

      {learnings.length > 0 && (
        <Section id="aprendizajes" title={s.learnings}>
          <Paragraphs texts={learnings} />
        </Section>
      )}

      <Section id="mas-info" title={t.contactTitle}>
        <p className="max-w-prose text-[1.0625rem] leading-relaxed">{t.contactBody}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={`mailto:${site.person.email}`} className={btnPrimary}>
            <Icon name="mail" className="size-4" />
            {contact.emailLabel}
          </a>
          <a href={site.person.linkedin} className={btnSecondary} {...external}>
            <Icon name="linkedin" className="size-4" />
            {contact.linkedinLabel}
          </a>
          <SectionLink section="proyectos" className={`${textLink} ml-2 text-sm`}>
            {t.back}
          </SectionLink>
        </div>
      </Section>

      <Lightbox target={zoomed} onClosed={() => setZoomed(null)} />
    </article>
  )
}
