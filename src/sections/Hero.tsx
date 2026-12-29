import { hero, site } from '../data'
import { Icon } from '../components/Icon'
import { SectionLink } from '../components/SectionLink'
import { btnGhost, btnPrimary, btnSecondary, external } from '../components/ui'

export function Hero() {
  const { person } = site
  return (
    <section aria-labelledby="hero-titulo" className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="pt-20 pb-20 sm:pt-28 sm:pb-28">
        <h1
          id="hero-titulo"
          className="text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl"
        >
          {person.name}
        </h1>
        <p className="mt-4 space-y-2 text-lg leading-snug font-medium text-accent sm:space-y-1 sm:text-xl">
          {person.role.split(' · ').map((part) => (
            <span key={part} className="block">
              {part}
            </span>
          ))}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <SectionLink section="proyectos" className={btnPrimary}>
            {hero.actions.projects}
          </SectionLink>
          <a href={person.cvPath} download className={btnSecondary}>
            <Icon name="download" className="size-4" />
            {hero.actions.cv}
          </a>
          <span className="flex gap-x-6 sm:ml-3">
            <a href={person.github} className={btnGhost} {...external}>
              <Icon name="github" className="size-4" />
              {hero.actions.github}
            </a>
            <a href={person.linkedin} className={btnGhost} {...external}>
              <Icon name="linkedin" className="size-4" />
              {hero.actions.linkedin}
            </a>
          </span>
        </div>
      </div>
    </section>
  )
}
