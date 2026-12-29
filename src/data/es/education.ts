import type { EducationContent } from '../types'

export const education: EducationContent = {
  title: 'Educación y Cursos',
  degrees: [
    {
      title: 'Analista Desarrollador Universitario de Sistemas de Información',
      institution: 'UTN · Facultad Regional Córdoba',
      period: '2019 – 2026',
      note: 'Título intermedio de Ingeniería en Sistemas de Información.',
    },
    {
      title: 'Ingeniería en Sistemas de Información',
      institution: 'UTN · Facultad Regional Córdoba',
      period: '2019 – 2027',
      note: 'Tesis en curso.',
    },
  ],
  coursesTitle: 'Cursos',
  courses: [
    { name: 'Microservicios con Spring Cloud', provider: 'Udemy' },
    { name: 'Docker y Kubernetes', provider: 'Udemy' },
    { name: 'Spring Boot 3 y APIs REST', provider: 'Udemy' },
    { name: 'React y Spring Boot', provider: 'Udemy' },
    { name: 'Programación Orientada a Objetos en Python', provider: 'Udemy' },
  ],
  languagesTitle: 'Idiomas',
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'Intermedio' },
  ],
}
