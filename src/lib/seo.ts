import { site } from '../data'

export const projectPath = (slug: string) => `/proyectos/${slug}/`

/** Quién soy, en el formato que entienden los buscadores (schema.org). */
export function personJsonLd(url: string): Record<string, unknown> {
  const { person } = site
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    url,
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
