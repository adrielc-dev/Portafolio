import { about } from '../data'
import { Picture } from '../components/Picture'
import { Section } from '../components/Section'

export function About() {
  return (
    <Section id="sobre-mi" title={about.title}>
      <div className="grid gap-10 md:grid-cols-[1fr_15rem] md:gap-12">
        <div className="max-w-prose space-y-5 text-[1.0625rem] leading-relaxed">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>

        <Picture
          picture={about.photo.picture}
          alt={about.photo.alt}
          sizes="(min-width: 768px) 15rem, 16rem"
          className="mx-auto block aspect-[4/5] w-64 rounded-lg border border-line object-cover md:order-none md:w-full dark:brightness-90"
        />
      </div>
    </Section>
  )
}
