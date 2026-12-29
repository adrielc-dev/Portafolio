import { Link } from 'react-router'
import { projects, site, skills } from '../data'
import { Section } from '../components/Section'
import { textLink } from '../components/ui'
import { projectPath } from '../lib/seo'

/** Una vista previa por proyecto: nombre, descripción y sus tecnologías agrupadas por área. */
export function Skills() {
  return (
    <Section id="habilidades" title={skills.title} intro={skills.intro}>
      <div className="grid gap-6">
        {skills.projects.map(({ slug, groups }) => {
          const project = projects.find((p) => p.slug === slug)
          if (!project) return null
          return (
            <article
              key={slug}
              aria-labelledby={`habilidades-${slug}`}
              className="rounded-xl border border-line bg-surface p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h3 id={`habilidades-${slug}`} className="text-xl font-semibold tracking-tight">
                  {project.title}
                </h3>
                <Link to={projectPath(slug)} className={`${textLink} text-sm`}>
                  {site.ui.projects.caseStudy}
                </Link>
              </div>
              <p className="mt-2 max-w-prose text-pretty text-muted">{project.tagline}</p>

              <dl className="mt-6 grid gap-5 border-t border-line pt-6">
                {groups.map((group) => (
                  <div key={group.title} className="grid gap-2 sm:grid-cols-[12rem_1fr] sm:gap-4">
                    <dt className="text-sm font-medium sm:pt-0.5">{group.title}</dt>
                    <dd>
                      <ul className="flex flex-wrap gap-2" aria-label={group.title}>
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="rounded-md border border-line px-2 py-0.5 text-sm text-muted"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          )
        })}
      </div>

      <div className="mt-10">
        <h3 className="text-sm font-semibold">{skills.alsoTitle}</h3>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-muted">
          {skills.also.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
