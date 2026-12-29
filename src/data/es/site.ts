import type { SiteContent } from '../types'

export const site: SiteContent = {
  url: 'https://adrielc-dev.github.io',
  lang: 'es',
  locale: 'es_AR',
  person: {
    name: 'Adriel Coria',
    role: 'Analista Desarrollador Universitario de Sistemas de Información · Estudiante de Ingeniería en Sistemas de Información',
    location: 'Córdoba, Argentina',
    email: 'coriadriel021@gmail.com',
    linkedin: 'https://linkedin.com/in/adriel-coria',
    github: 'https://github.com/adrielc-dev',
    cvPath: '/CV-Adriel-Coria.pdf',
  },
  nav: [
    { id: 'sobre-mi', label: 'Sobre Mí' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'experiencia', label: 'Experiencia' },
    { id: 'habilidades', label: 'Habilidades' },
    { id: 'educacion', label: 'Educación' },
    { id: 'contacto', label: 'Contacto' },
  ],
  seo: {
    home: {
      title: 'Adriel Coria · Analista Desarrollador Universitario de Sistemas de Información',
      description:
        'Portafolio de Adriel Coria, analista desarrollador de sistemas y estudiante de Ingeniería en Sistemas de Información en Córdoba, Argentina: Proyectos, experiencia, formación y contacto.',
      image: '/og/home.png',
    },
    notFound: {
      title: 'Página No Encontrada · Adriel Coria',
      description: 'La página que buscás no existe o cambió de dirección.',
    },
  },
  ui: {
    skipToContent: 'Saltar al Contenido',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    mainNav: 'Navegación principal',
    toggleTheme: 'Cambiar entre modo claro y oscuro',
    downloadCv: 'Descargar CV',
    notFound: {
      title: 'Esta página no existe',
      body: 'Puede que el enlace esté mal escrito o que la página haya cambiado de dirección.',
      back: 'Volver al Inicio',
      projects: 'Ver Mis Proyectos',
    },
    projects: {
      title: 'Proyectos',
      intro:
        'Cada proyecto tiene un caso de estudio con mi rol, las decisiones técnicas y capturas.',
      caseStudy: 'Ver Caso de Estudio',
      status: { 'en-desarrollo': 'En Desarrollo', terminado: 'Terminado' },
      role: 'Mi Rol',
      team: 'Equipo',
    },
    caseStudy: {
      back: 'Todos los Proyectos',
      sections: {
        problem: 'El Problema',
        role: 'Mi Rol',
        requirements: 'Qué Tenía que Hacer',
        architecture: 'Arquitectura',
        decisions: 'Decisiones Técnicas',
        screenshots: 'Capturas',
        artifacts: 'Documentación',
        status: 'Estado Actual',
        learnings: 'Qué Aprendí',
      },
      external: 'Servicio Externo',
      viewFull: 'Ver la imagen completa',
      closeImage: 'Cerrar la imagen',
      contactTitle: '¿Querés saber más de este proyecto?',
      contactBody: 'Te cuento con gusto cómo lo hicimos. Escribime por email o por LinkedIn.',
    },
    stackLabel: 'Tecnologías',
  },
}
