# Portafolio

Portafolio personal de Adriel Coria, analista desarrollador universitario de sistemas de información y estudiante de Ingeniería en Sistemas de Información.

## Stack

Astro, TypeScript (estricto) y Tailwind CSS 4. Es un sitio estático, sin backend, pensado para publicarse en Vercel.

## Cómo correrlo

Requiere Node 24 y pnpm (`corepack enable`).

```bash
pnpm install
pnpm dev        # desarrollo en http://localhost:4321
pnpm build      # build de producción en dist
pnpm preview    # sirve dist en http://localhost:4321
pnpm lint && pnpm typecheck && pnpm format:check
```

## Cómo está organizado

- `src/pages/`: una página por archivo. `proyectos/[slug].astro` genera el caso de estudio de cada proyecto.
- `src/sections/`: las secciones de la página principal.
- `src/components/`: los componentes compartidos.
- `src/data/`: todos los textos del sitio.

Astro genera HTML puro. El único JavaScript que llega al navegador es el del menú del celular, el cambio de tema, el zoom de las capturas, los enlaces a secciones y la precarga de páginas. Cada uno es un `<script>` dentro de su componente, sin frameworks.

## Cómo agregar un proyecto

1. Crear `src/data/es/projects/<slug>.ts` exportando un objeto `Project` (ver [`src/data/types.ts`](src/data/types.ts)).
2. Sumarlo al array de [`src/data/es/projects/index.ts`](src/data/es/projects/index.ts).
3. Sumar sus tecnologías, agrupadas por área, en [`src/data/es/skills.ts`](src/data/es/skills.ts).
4. Opcional: una imagen para compartir de 1200×630 en `public/og/<slug>.png`, indicada en `ogImage`.

La página `/proyectos/<slug>/` y su entrada en el sitemap se generan solas en el próximo build.

## Imágenes

[`Picture.astro`](src/components/Picture.astro) genera cada imagen en AVIF y WebP, en varios anchos. El `preset` indica qué es: `portrait` (retrato), `shot` (captura de escritorio) o `phone` (captura de celular).

```astro
<Picture image={foto} alt="…" preset="portrait" sizes="15rem" />
```

Las imágenes para compartir en redes (`public/og/*.png`) son archivos estáticos. Si cambia el nombre, el título o un proyecto, hay que regenerarlas.

## Contenido e idiomas

Todos los textos están en `src/data/es/`. Los componentes no tienen texto escrito a mano. Para sumar inglés hay que crear `src/data/en/` con la misma forma.

Un texto que empieza con `TODO:` es contenido pendiente: en `pnpm dev` se ve resaltado, en el sitio publicado no aparece y `pnpm build` lo avisa.

## Deploy

Vercel detecta Astro y publica cada push a `main`. Las URLs canónicas, el sitemap y las imágenes para redes salen del dominio que informa Vercel en el build (`VERCEL_PROJECT_PRODUCTION_URL`), así que cambiar de dominio no requiere tocar el código.

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) corre lint, formato, chequeo de tipos y build en cada push a `main` y en cada pull request.
