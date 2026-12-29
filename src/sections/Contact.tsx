import { contact, site } from '../data'
import { Icon } from '../components/Icon'
import { Section } from '../components/Section'
import { btnPrimary, btnSecondary, external, textLink } from '../components/ui'

export function Contact() {
  const { person } = site
  return (
    <Section id="contacto" title={contact.title}>
      <p className="max-w-[28ch] text-2xl leading-snug font-medium tracking-tight text-pretty sm:text-3xl">
        {contact.body}
      </p>
      <p className="mt-6">
        <a href={`mailto:${person.email}`} className={textLink}>
          {person.email}
        </a>
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={`mailto:${person.email}`} className={btnPrimary}>
          <Icon name="mail" className="size-4" />
          {contact.emailLabel}
        </a>
        <a href={person.linkedin} className={btnSecondary} {...external}>
          <Icon name="linkedin" className="size-4" />
          {contact.linkedinLabel}
        </a>
        <a href={person.github} className={btnSecondary} {...external}>
          <Icon name="github" className="size-4" />
          {contact.githubLabel}
        </a>
        <a href={person.cvPath} download className={btnSecondary}>
          <Icon name="download" className="size-4" />
          {site.ui.downloadCv}
        </a>
      </div>
    </Section>
  )
}
