import type { ExperienceContent } from '../types'

export const experience: ExperienceContent = {
  title: 'Experiencia',
  intro: 'Mi experiencia profesional hasta hoy.',
  items: [
    {
      id: 'loteria',
      role: 'Desarrollador Full Stack',
      company: 'Lotería de Córdoba',
      location: 'Córdoba, Argentina',
      start: 'Ago. 2024',
      end: 'Nov. 2024',
      startIso: '2024-08',
      endIso: '2024-11',
      type: 'Pasantía',
      summary:
        'Formé parte del equipo que hizo la reingeniería de sistemas de la empresa, con aplicaciones web nuevas accesibles desde internet.',
      highlights: [
        'Desarrollé aplicaciones web full stack y responsive, para escritorio y celular, con React y Django REST Framework.',
        'Diseñé esquemas de bases de datos relacionales en Oracle, con modelos, relaciones y restricciones pensadas para la integridad y el rendimiento.',
        'Desarrollé y documenté APIs REST con OpenAPI/Swagger para integrar sistemas internos y externos.',
        'Desplegué aplicaciones con Docker y CI/CD en GitHub Actions, con ramas separadas de desarrollo y producción.',
        'Trabajé con metodologías ágiles en Jira y participé en las revisiones de código del equipo.',
      ],
      stack: [
        'React',
        'Django REST Framework',
        'Oracle',
        'Docker',
        'Docker Compose',
        'GitHub Actions',
      ],
    },
  ],
}
