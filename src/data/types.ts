/**
 * Tipos del contenido del sitio. Todos los textos viven en `src/data/<idioma>/`
 * y los componentes solo los leen: para sumar `/en/` alcanza con crear
 * `src/data/en/` con la misma forma.
 */

/** Imagen procesada por vite-imagetools (`?shot`, `?portrait`): un `<picture>` con AVIF y WebP. */
export interface Picture {
  sources: Record<string, string>
  img: { src: string; w: number; h: number }
}

export interface NavItem {
  /** id de la sección en la página principal */
  id: string
  label: string
}

export interface SiteContent {
  /** URL pública, sin barra final */
  url: string
  lang: string
  locale: string
  person: {
    name: string
    role: string
    location: string
    email: string
    linkedin: string
    github: string
    cvPath: string
  }
  nav: NavItem[]
  seo: {
    home: { title: string; description: string; image: string }
    notFound: { title: string; description: string }
  }
  ui: {
    skipToContent: string
    openMenu: string
    closeMenu: string
    mainNav: string
    toggleTheme: string
    downloadCv: string
    notFound: { title: string; body: string; back: string; projects: string }
    projects: {
      title: string
      intro: string
      caseStudy: string
      status: Record<ProjectStatus, string>
      role: string
      team: string
    }
    caseStudy: {
      back: string
      sections: {
        problem: string
        role: string
        requirements: string
        architecture: string
        decisions: string
        screenshots: string
        artifacts: string
        status: string
        learnings: string
      }
      external: string
      viewFull: string
      closeImage: string
      contactTitle: string
      contactBody: string
    }
    /** aria-label de las listas de tecnologías */
    stackLabel: string
  }
}

export interface HeroContent {
  actions: {
    projects: string
    cv: string
    github: string
    linkedin: string
  }
}

export interface AboutContent {
  title: string
  paragraphs: string[]
  photo: { picture: Picture; alt: string }
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  location: string
  start: string
  end: string
  /** Fechas en formato ISO para <time dateTime> */
  startIso: string
  endIso: string
  type: string
  summary: string
  highlights: string[]
  stack: string[]
}

export interface ExperienceContent {
  title: string
  intro: string
  items: ExperienceItem[]
}

/** Tecnologías de un proyecto, agrupadas por área. */
export interface SkillGroup {
  title: string
  items: string[]
}

export interface ProjectSkills {
  /** slug del proyecto en `projects`: de ahí salen el nombre y la descripción */
  slug: string
  groups: SkillGroup[]
}

export interface SkillsContent {
  title: string
  intro: string
  projects: ProjectSkills[]
  alsoTitle: string
  also: string[]
}

export interface EducationItem {
  title: string
  institution: string
  period: string
  note?: string
}

export interface EducationContent {
  title: string
  degrees: EducationItem[]
  coursesTitle: string
  courses: { name: string; provider: string }[]
  languagesTitle: string
  languages: { name: string; level: string }[]
}

export interface ContactContent {
  title: string
  body: string
  emailLabel: string
  linkedinLabel: string
  githubLabel: string
}

export type ProjectStatus = 'en-desarrollo' | 'terminado'

export interface Screenshot {
  picture: Picture
  alt: string
  caption: string
  /** `mobile` se muestra más angosta, como un teléfono */
  frame?: 'desktop' | 'mobile'
}

/** Una capa del diagrama de arquitectura, de arriba (cliente) hacia abajo (datos). */
export interface ArchitectureTier {
  name: string
  tech: string
  note?: string
}

export interface CaseStudy {
  problem: string[]
  role: string[]
  requirements: string[]
  architecture: {
    summary: string
    tiers: ArchitectureTier[]
    /** Servicios externos que se conectan de costado (p. ej. Google) */
    external?: ArchitectureTier[]
  }
  decisions: { title: string; body: string }[]
  /** Documentación del proyecto que vale la pena abrir (en el repo) */
  artifacts?: { label: string; description: string; href: string }[]
  screenshots: Screenshot[]
  status: string[]
  learnings: string[]
}

export interface Project {
  slug: string
  title: string
  /** Una línea: el problema que resuelve */
  tagline: string
  /** Para la meta description de la página del proyecto */
  description: string
  status: ProjectStatus
  year: string
  context: string
  team: string
  stack: string[]
  links: { kind: 'repo' | 'demo'; label: string; href: string }[]
  cover?: Screenshot
  /** Imagen para compartir en redes (1200×630), relativa a /public */
  ogImage?: string
  facts: { label: string; value: string }[]
  caseStudy: CaseStudy
}
