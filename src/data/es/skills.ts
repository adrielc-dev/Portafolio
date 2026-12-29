import type { SkillsContent } from '../types'

/**
 * Las tecnologías de cada proyecto publicado, agrupadas por área. Cada una tiene que poder
 * verificarse en el repo del proyecto. La pasantía no va acá porque no es un proyecto propio:
 * su stack está en Experiencia. Lo que conozco pero no muestro en un proyecto va en `also`.
 */
export const skills: SkillsContent = {
  title: 'Habilidades',
  intro: 'Las tecnologías que usé en cada proyecto.',
  projects: [
    {
      slug: 'mifr',
      groups: [
        {
          title: 'Frontend',
          items: [
            'React 19',
            'TypeScript',
            'Tailwind CSS',
            'shadcn/ui',
            'TanStack Query',
            'React Hook Form',
            'Zod',
            'MSW',
            'Diseño Responsive',
          ],
        },
        {
          title: 'Análisis',
          items: ['Historias de Usuario', 'Criterios de Aceptación', 'Especificación por Épicas'],
        },
        {
          title: 'Testing y Trabajo en Equipo',
          items: [
            'Vitest',
            'Testing Library',
            'Git y Pull Requests',
            'Scrum',
            'Trello',
            'Claude Code',
          ],
        },
        {
          title: 'Resto del Stack del Equipo',
          items: ['Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Docker'],
        },
      ],
    },
  ],
  alsoTitle: 'También Trabajé con',
  also: [
    'Java',
    'Spring Boot',
    'Spring Cloud',
    'Spring Data JPA',
    'Hibernate',
    'Python',
    'Pandas',
    'Procesos ETL/ELT',
    'Django REST Framework',
    'NestJS',
    'C#',
    'Oracle',
    'MySQL',
    'SQL Server',
    'MongoDB',
    'SQLite',
    'Supabase',
    'TypeORM',
    'OpenAPI/Swagger',
    'GitHub Actions',
    'Kubernetes',
    'JUnit 5',
    'Mockito',
    'Jest',
    'Cypress',
    'Playwright',
    'UML',
    'BPMN',
    'Jira',
    'Sass',
    'Postman',
    'n8n',
    'Linux',
  ],
}
