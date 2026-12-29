# adrielc-dev.github.io

Portafolio personal de Adriel Coria, analista desarrollador universitario de sistemas de información y estudiante de Ingeniería en Sistemas de Información.
Publicado en <https://adrielc-dev.github.io>.

## Stack

React 19, Vite, TypeScript (estricto), Tailwind CSS 4 y React Router. No tiene backend: es un sitio estático prerenderizado y publicado en GitHub Pages.

## Cómo correrlo

Requiere Node 22.18 o superior y pnpm (`corepack enable`).

```bash
pnpm install
pnpm dev        # desarrollo en http://localhost:5173
pnpm build      # build de producción + prerender en dist/client
pnpm preview    # sirve dist/client en http://localhost:4173
pnpm lint && pnpm typecheck && pnpm format:check
```

## Cómo funciona el prerender

`pnpm build` hace tres pasos:

1. `vite build` genera el bundle del navegador en `dist/client`.
2. `vite build --ssr src/entry-server.tsx` genera una versión del sitio que corre en Node.
3. [`scripts/prerender.ts`](scripts/prerender.ts) renderiza cada ruta (`/`, `/proyectos/<slug>/` y `404.html`) a un archivo HTML con su título, descripción y etiquetas Open Graph, y genera `sitemap.xml`.

En el navegador, React hidrata ese HTML. Así el contenido se ve sin JavaScript, las vistas previas de LinkedIn muestran los datos de cada página y los links directos no dan 404 en GitHub Pages.

## Cómo agregar un proyecto

1. Crear `src/data/es/projects/<slug>.ts` exportando un objeto `Project` (ver [`src/data/types.ts`](src/data/types.ts)).
2. Sumarlo al array de [`src/data/es/projects/index.ts`](src/data/es/projects/index.ts).
3. Sumar sus tecnologías, agrupadas por área, en [`src/data/es/skills.ts`](src/data/es/skills.ts).
4. Opcional: una imagen para compartir de 1200×630 en `public/og/<slug>.png`, indicada en `ogImage`.

La página `/proyectos/<slug>/` y su entrada en el sitemap se generan solas en el próximo build.

## Imágenes

Las imágenes se importan con un preset y salen optimizadas en AVIF y WebP, en varios anchos:

```ts
import foto from './foto.jpg?portrait' // retrato
import panel from './panel.png?shot' // captura de escritorio
import app from './app.png?phone' // captura de celular
```

Los presets están en [`vite.config.ts`](vite.config.ts). AVIF usa una calidad propia (`avifQuality`), porque con la misma calidad que WebP pesaba más.

Las imágenes para compartir en redes (`public/og/*.png`) son archivos estáticos. Si cambia el nombre, el título o un proyecto, hay que regenerarlas.

## Contenido e idiomas

Todos los textos están en `src/data/es/`. Los componentes no tienen texto escrito a mano. Para sumar inglés hay que crear `src/data/en/` con la misma forma.

Un texto que empieza con `TODO:` es contenido pendiente: en `pnpm dev` se ve resaltado, en el sitio publicado no aparece y `pnpm build` lo avisa.

## Deploy

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) corre en cada push a `main`: lint, formato, chequeo de tipos, build y publicación en GitHub Pages. En el repo hay que elegir **Settings → Pages → Source: GitHub Actions**.
