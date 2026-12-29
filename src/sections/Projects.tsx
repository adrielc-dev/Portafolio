import { Link } from 'react-router'
import { projects, site } from '../data'
import type { Project } from '../data/types'
import { Icon } from '../components/Icon'
import { Picture } from '../components/Picture'
import { Section } from '../components/Section'
import { btnPrimary, btnSecondary, external } from '../components/ui'
import { projectPath } from '../lib/seo'

function ProjectCard({ project }: { project: Project }) {
  const t = site.ui.projects
  const role = project.facts.find((f) => f.label === t.role)
  const team = project.facts.find((f) => f.label === t.team)
  return (
    <article className="overflow-hidden rounded-xl border border-line bg-surface">
      {project.cover && (
        <Link
          to={projectPath(project.slug)}
          tabIndex={-1}
          aria-hidden="true"
          className="block border-b border-line bg-accent-soft p-3 sm:p-5"
        >
          <Picture
            picture={project.cover.picture}
            alt=""
            sizes="(min-width: 1152px) 50rem, (min-width: 1024px) 70vw, 100vw"
            className="w-full rounded-md shadow-sm ring-1 ring-line"
          />
        </Link>
      )}

      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
          <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">
            {t.status[project.status]}
          </span>
          <span>{project.context}</span>
        </div>

        <h3 className="mt-4 text-2xl font-semibold tracking-tight">
          <Link to={projectPath(project.slug)} className="hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 max-w-prose text-lg leading-snug text-pretty">{project.tagline}</p>

        <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
          {role && (
            <div>
              <dt className="text-muted">{role.label}</dt>
              <dd className="mt-0.5 font-medium">{role.value}</dd>
            </div>
          )}
          {team && (
            <div>
              <dt className="text-muted">{team.label}</dt>
              <dd className="mt-0.5 font-medium">{team.value}</dd>
            </div>
          )}
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={projectPath(project.slug)} className={btnPrimary}>
            {t.caseStudy}
          </Link>
          {project.links.map((link) => (
            <a key={link.href} href={link.href} className={btnSecondary} {...external}>
              <Icon name={link.kind === 'repo' ? 'github' : 'external'} className="size-4" />
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  const t = site.ui.projects
  return (
    <Section id="proyectos" title={t.title} intro={t.intro}>
      <div className="space-y-8">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  )
}
