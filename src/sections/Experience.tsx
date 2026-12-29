import { experience } from '../data'
import { Section } from '../components/Section'
import { TechList } from '../components/TechList'

export function Experience() {
  return (
    <Section id="experiencia" title={experience.title} intro={experience.intro}>
      <ol className="relative ml-1 border-l border-line">
        {experience.items.map((item) => (
          <li key={item.id} className="relative pb-2 pl-8">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[5px] size-[9px] rounded-full bg-accent ring-4 ring-bg"
            />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
              <span>
                <time dateTime={item.startIso}>{item.start}</time> –{' '}
                <time dateTime={item.endIso}>{item.end}</time>
              </span>
              <span aria-hidden="true">·</span>
              <span>{item.type}</span>
            </div>
            <h3 className="mt-3 text-xl font-semibold tracking-tight">{item.role}</h3>
            <p className="mt-0.5 text-muted">
              {item.company}, {item.location}
            </p>
            <p className="mt-5 max-w-prose leading-relaxed">{item.summary}</p>
            <ul className="mt-5 max-w-prose space-y-3 leading-relaxed">
              {item.highlights.map((h) => (
                <li key={h.slice(0, 24)} className="relative pl-5">
                  <span
                    aria-hidden="true"
                    className="absolute top-[0.7em] left-0 h-px w-2.5 bg-accent"
                  />
                  {h}
                </li>
              ))}
            </ul>
            <TechList items={item.stack} className="mt-6" />
          </li>
        ))}
      </ol>
    </Section>
  )
}
