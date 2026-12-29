import type { Project, Screenshot } from '../../types'
import inicioPropietaria from '../../../assets/projects/mifr/inicio-propietaria.webp?shot'
import informeInscripciones from '../../../assets/projects/mifr/informe-inscripciones-oscuro.webp?shot'
import honorarios from '../../../assets/projects/mifr/honorarios.webp?shot'
import mapaOcupacion from '../../../assets/projects/mifr/mapa-ocupacion.webp?shot'
import celularInicioAlumna from '../../../assets/projects/mifr/celular-inicio-alumna.webp?phone'
import celularRutina from '../../../assets/projects/mifr/celular-rutina.webp?phone'
import celularClasesProfesora from '../../../assets/projects/mifr/celular-clases-profesora.webp?phone'

// Capturas de la demo local con datos de prueba: los nombres son ficticios.
const portada: Screenshot = {
  picture: inicioPropietaria,
  alt: 'Pantalla de inicio de la propietaria en MiFR, con las clases del día, los pagos para verificar y las cuotas que vencen hoy.',
  caption:
    'Inicio de la propietaria: Las clases del día, los pagos para verificar y las cuotas que vencen.',
}

export const mifr: Project = {
  slug: 'mifr',
  title: 'MiFR',
  tagline:
    'Sistema de gestión para un centro de entrenamiento: Alumnos, cuotas, asistencia y honorarios en un solo lugar.',
  description:
    'Caso de estudio de MiFR: Sistema web para gestionar un centro de entrenamiento real, hecho por un equipo de 7 personas con React, Node, Prisma y PostgreSQL. Mi rol: Análisis de requerimientos y frontend.',
  status: 'en-desarrollo',
  year: '2026',
  context: 'Seminario Integrador · Ingeniería en Sistemas de Información, UTN-FRC',
  team: 'Equipo de 7 personas',
  stack: [
    'React 19',
    'TypeScript',
    'Tailwind CSS',
    'shadcn/ui',
    'TanStack Query',
    'Node.js',
    'Express',
    'Prisma',
    'PostgreSQL',
    'Vitest',
    'Docker',
  ],
  links: [{ kind: 'repo', label: 'Repositorio', href: 'https://github.com/centro-fr/MiFR' }],
  cover: portada,
  ogImage: '/og/mifr.png',
  facts: [
    { label: 'Mi Rol', value: 'Análisis de requerimientos y frontend' },
    { label: 'Equipo', value: '7 personas' },
    { label: 'Duración', value: '3 meses, en sprints' },
    { label: 'Alcance', value: '39 historias de usuario en 12 épicas' },
    { label: 'Estado', value: 'En desarrollo, sin publicar' },
  ],
  caseStudy: {
    problem: [
      'MiFR es un sistema web para un centro de entrenamiento real de Perico, Jujuy, con entre 50 y 75 alumnos activos, cuatro o cinco profesoras, seis actividades grupales y entrenamiento personalizado.',
      'Toda la gestión vivía en papel, repartida en tres registros que no se comunicaban: El cuaderno de la dueña, los cuadernos de cada profesora y la tarjeta de asistencia de cada alumno.',
      'Eso generaba tres problemas. Las cuotas vencen de fecha a fecha y no un día fijo del mes, así que nadie veía a tiempo quién estaba atrasado. No había forma de detectar a quien dejaba de venir. Y los honorarios de las profesoras se calculaban a mano a fin de mes.',
    ],
    role: [
      'En el análisis, armé todas las historias de usuario del sistema, con sus criterios de aceptación, y organicé la documentación para trabajar con desarrollo guiado por especificaciones: Cada épica tiene su especificación funcional, su plan técnico y su lista de tareas.',
      'En el desarrollo, trabajé en el frontend durante todo el proyecto. Armé la estructura base de la SPA, el inicio de sesión con Google, los permisos y el menú de cada rol, y las pantallas de alumnos, planes, transferencias, honorarios, avisos, rutinas e informes. También migré la interfaz a shadcn/ui, me ocupé del diseño responsive y del modo oscuro, y fui integrando en la rama del frontend el trabajo del resto del equipo.',
      'Cuando una pantalla necesitaba datos que la API todavía no ofrecía, la construía contra mocks y después la adaptaba al contrato real del backend. Usé Claude Code como agente de desarrollo para acelerar la implementación y la revisión de código.',
    ],
    requirements: [
      'Inicio de sesión con Google y permisos por rol (propietaria, profesora, alumno y tutor), con varios roles en una misma cuenta.',
      'Actividades con cupos, horarios y profesoras asignadas, y una página pública con la grilla de clases.',
      'Pre-inscripción y alta de alumnos, con tutores para los menores de edad.',
      'Planes y precios con fecha de vigencia, sin perder el historial.',
      'Cuotas que vencen de fecha a fecha, con días de gracia y cobros en efectivo o por transferencia.',
      'Asistencia en un toque desde el celular, con ausencias automáticas y aviso de los alumnos que dejan de venir.',
      'Cálculo mensual de los honorarios y las suplencias de cada profesora, solo como referencia.',
      'Portal del alumno con el estado de su cuota, sus asistencias, rachas, insignias y ranking.',
    ],
    architecture: {
      summary:
        'Monorepo con pnpm: Una SPA en React y una API REST en Node. El navegador solo habla con el servidor web, que entrega el frontend y reenvía las llamadas a /api. Así el frontend y la API comparten origen y el navegador no necesita CORS.',
      tiers: [
        {
          name: 'Navegador',
          tech: 'SPA en React 19 + TypeScript',
          note: 'Tailwind CSS, shadcn/ui, TanStack Query',
        },
        {
          name: 'Servidor Web',
          tech: 'Nginx en Docker, Netlify al publicarlo',
          note: 'Entrega el frontend y reenvía /api',
        },
        { name: 'API REST', tech: 'Node.js 22 + Express', note: 'Zod, OpenAPI, JWT' },
        { name: 'Base de Datos', tech: 'PostgreSQL 16', note: 'Prisma ORM' },
      ],
      external: [{ name: 'Google', tech: 'Inicio de Sesión', note: 'La API valida la identidad' }],
    },
    decisions: [
      {
        title: 'Permisos como Unión de Roles',
        body: 'La dueña del centro también da clases, así que una persona puede tener varios roles. Sus permisos son la unión de esos roles y no tiene que cambiar de cuenta. Cada restricción de la interfaz tiene su control equivalente en la API.',
      },
      {
        title: 'Un Historial que No Se Pierde',
        body: 'Los alumnos se dan de baja de forma lógica y los precios se versionan por fecha de vigencia. Nunca se borran pagos ni asistencias, porque son la base de las cuotas y de los honorarios.',
      },
      {
        title: 'Un Contrato Validado de Punta a Punta',
        body: 'La API valida cada pedido con esquemas de Zod y genera la documentación OpenAPI a partir de esos mismos esquemas. En el frontend, los formularios usan React Hook Form con Zod.',
      },
      {
        title: 'Un Frontend que No Espera a la API',
        body: 'Con MSW, el frontend puede correr con datos simulados. Eso nos permitió avanzar las pantallas en paralelo con el backend y conectarlas cuando cada endpoint estaba listo.',
      },
      {
        title: 'Especificación Antes que Código',
        body: 'Cada épica tiene una especificación, un plan técnico y tareas verificables, todo trazable a las historias de usuario. Con siete personas trabajando en paralelo, eso ordenó el trabajo y nos permitió validar avances con la dueña del centro.',
      },
    ],
    artifacts: [
      {
        label: 'Historias de Usuario',
        description: 'Las 39 historias, agrupadas por épica, con sus criterios de aceptación.',
        href: 'https://github.com/centro-fr/MiFR/tree/main/docs/specs',
      },
      {
        label: 'Especificaciones por Épica',
        description:
          'Especificación funcional, plan técnico y tareas de cada una de las 12 épicas.',
        href: 'https://github.com/centro-fr/MiFR/tree/main/docs/sdd',
      },
      {
        label: 'Vista de Componentes',
        description: 'Capas de presentación, lógica de negocio y datos, hecha por el equipo.',
        href: 'https://github.com/centro-fr/MiFR/blob/main/docs/diagrams/enterprise_architect/vista_arquitectonica.jpg',
      },
      {
        label: 'Modelo de Datos',
        description: 'El diagrama entidad-relación de la base del sistema, hecho por el equipo.',
        href: 'https://github.com/centro-fr/MiFR/blob/main/docs/diagrams/enterprise_architect/DER.jpg',
      },
    ],
    screenshots: [
      portada,
      {
        picture: informeInscripciones,
        alt: 'Informe de inscripciones en modo oscuro, con un gráfico de barras que compara las altas de cada mes de 2025 y 2026.',
        caption:
          'Informe de inscripciones en modo oscuro: Las altas y bajas del año, comparadas con el anterior.',
      },
      {
        picture: honorarios,
        alt: 'Tabla de honorarios de noviembre con los alumnos a cargo, las suplencias y el total de cada profesora.',
        caption:
          'Honorarios del mes: Lo que corresponde a cada profesora por sus alumnos, con las suplencias.',
      },
      {
        picture: mapaOcupacion,
        alt: 'Mapa de calor de la ocupación semanal, con el porcentaje de cupos ocupados en cada franja horaria.',
        caption: 'Mapa de ocupación: Qué tan llena está cada franja horaria de la semana.',
      },
      {
        picture: celularInicioAlumna,
        alt: 'Inicio de una alumna en el celular, con la cuota al día, la próxima clase y su racha de asistencia.',
        caption: 'Portal del alumno: El estado de la cuota, la próxima clase y la racha.',
        frame: 'mobile',
      },
      {
        picture: celularRutina,
        alt: 'Rutina de una alumna en el celular, con la ilustración del ejercicio de peso muerto.',
        caption: 'La rutina que armó la profesora, con cada ejercicio ilustrado.',
        frame: 'mobile',
      },
      {
        picture: celularClasesProfesora,
        alt: 'Vista de una profesora en el celular, con los días de la semana y sus clases de hoy con la cantidad de inscriptos.',
        caption: 'Las clases de la semana de una profesora, con los inscriptos de cada una.',
        frame: 'mobile',
      },
    ],
    status: [
      'En desarrollo y todavía sin publicar. La demo local, con datos de prueba, ya recorre los paneles de la propietaria, la profesora y el alumno: Cobros, honorarios, informes, horarios, planes, rutinas y ranking.',
      'El backend del primer sprint tiene 100% de cobertura de tests, y la guía para publicarlo en Netlify, Render y Neon ya está escrita.',
    ],
    learnings: ['TODO: qué aprendiste en este proyecto (ver las preguntas de la Fase 3).'],
  },
}
