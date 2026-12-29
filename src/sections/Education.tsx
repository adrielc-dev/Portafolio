import { education } from '../data'
import { Section } from '../components/Section'

export function Education() {
  return (
    <Section id="educacion" title={education.title}>
      <ul className="space-y-8">
        {education.degrees.map((d) => (
          <li key={d.title} className="grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-x-8">
            <h3 className="text-lg font-semibold tracking-tight text-balance">{d.title}</h3>
            <p className="text-sm text-muted tabular-nums sm:row-span-2 sm:pt-1 sm:text-right">
              {d.period}
            </p>
            <p className="text-muted">{d.institution}</p>
            {d.note && <p className="mt-1 text-sm">{d.note}</p>}
          </li>
        ))}
      </ul>

      <div className="mt-14 grid gap-10 sm:grid-cols-[1fr_14rem]">
        <div>
          <h3 className="text-sm font-semibold">{education.coursesTitle}</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {education.courses.map((c) => (
              <li key={c.name} className="flex items-baseline justify-between gap-4 py-3">
                <span>{c.name}</span>
                <span className="shrink-0 text-sm text-muted">{c.provider}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold">{education.languagesTitle}</h3>
          <dl className="mt-4 divide-y divide-line border-y border-line">
            {education.languages.map((l) => (
              <div key={l.name} className="flex items-baseline justify-between gap-4 py-3">
                <dt>{l.name}</dt>
                <dd className="text-sm text-muted">{l.level}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}
