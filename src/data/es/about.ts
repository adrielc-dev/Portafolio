import type { AboutContent } from '../types'
import photo from '../../assets/img/adriel.jpg?portrait'

export const about: AboutContent = {
  title: 'Sobre Mí',
  paragraphs: [
    'Soy Analista Desarrollador Universitario de Sistemas de Información por la UTN Facultad Regional Córdoba, donde también estudio Ingeniería en Sistemas de Información.',
    'Trabajo en las dos puntas de un proyecto. Del lado del análisis, relevo requerimientos, escribo historias de usuario y modelo procesos y datos con UML y BPMN. Del lado del desarrollo, construyo APIs REST, diseño bases de datos relacionales y armo frontends con React y TypeScript. También preparo, limpio y transformo datos con Pandas y procesos ETL, y automatizo flujos de trabajo con n8n.',
    'En MiFR escribí las 39 historias de usuario con las que trabajó un equipo de 7 personas, y fui integrando en la rama del frontend el trabajo del resto. En Lotería de Córdoba trabajé con Scrum en Jira y participé de las revisiones de código del equipo.',
  ],
  photo: {
    picture: photo,
    alt: 'Retrato de Adriel Coria, con anteojos y un suéter oscuro, sobre fondo blanco.',
  },
}
