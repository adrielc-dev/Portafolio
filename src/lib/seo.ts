import { projects, site } from '../data'

export interface PageHead {
  title: string
  description: string
  /** Ruta absoluta dentro del sitio, p. ej. `/proyectos/mifr/` */
  path: string
  image: string
  type: 'website' | 'article' | 'profile'
  noindex?: boolean
  /** Datos estructurados (schema.org) que se publican como JSON-LD */
  jsonLd?: Record<string, unknown>
}

export const projectPath = (slug: string) => `/proyectos/${slug}/`

/** Quién soy, en el formato que entienden los buscadores. */
function personJsonLd(): Record<string, unknown> {
  const { person, url } = site
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    url: `${url}/`,
    jobTitle: person.role.split(' · '),
    email: `mailto:${person.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Córdoba',
      addressCountry: 'AR',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Universidad Tecnológica Nacional, Facultad Regional Córdoba',
    },
    sameAs: [person.linkedin, person.github],
  }
}

/** Devuelve los metadatos de cada ruta. Lo usan el prerender y la navegación en el cliente. */
export function getHead(pathname: string): PageHead {
  const clean = pathname.endsWith('/') ? pathname : `${pathname}/`

  if (clean === '/') {
    return { ...site.seo.home, path: '/', type: 'profile', jsonLd: personJsonLd() }
  }

  const match = /^\/proyectos\/([^/]+)\/$/.exec(clean)
  const project = match ? projects.find((p) => p.slug === match[1]) : undefined
  if (project) {
    return {
      title: `${project.title} · Caso de Estudio · ${site.person.name}`,
      description: project.description,
      path: projectPath(project.slug),
      image: project.ogImage ?? site.seo.home.image,
      type: 'article',
    }
  }

  return {
    ...site.seo.notFound,
    path: '/404.html',
    image: site.seo.home.image,
    type: 'website',
    noindex: true,
  }
}
