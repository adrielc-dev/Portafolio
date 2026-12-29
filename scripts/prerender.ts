/**
 * Prerenderizado estático.
 *
 * 1. `vite build` genera el bundle del navegador en dist/client.
 * 2. `vite build --ssr` genera una versión del sitio que corre en Node en dist/server.
 * 3. Este script renderiza cada ruta a HTML, le inyecta sus metadatos (título,
 *    descripción, Open Graph, canonical) y lo guarda como archivo estático.
 *    También genera sitemap.xml.
 *
 * En el navegador, entry-client.tsx hidrata ese HTML y la app sigue funcionando como SPA.
 */
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

interface PageHead {
  title: string
  description: string
  path: string
  image: string
  type: string
  noindex?: boolean
  jsonLd?: Record<string, unknown>
}

interface ServerEntry {
  render: (url: string) => Promise<string>
  getHead: (pathname: string) => PageHead
  site: { url: string; locale: string; person: { name: string } }
  projects: { slug: string }[]
}

const root = resolve(import.meta.dirname, '..')
const clientDir = join(root, 'dist/client')
const serverDir = join(root, 'dist/server')

const server = (await import(pathToFileURL(join(serverDir, 'entry-server.js')).href)) as ServerEntry
const template = await readFile(join(clientDir, 'index.html'), 'utf8')
const manifest = JSON.parse(
  await readFile(join(clientDir, '.vite/manifest.json'), 'utf8'),
) as Record<string, { file: string; imports?: string[] }>

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Chunks JS que necesita una ruta lazy, para precargarlos y que la hidratación no espere. */
function preloadsFor(src: string): string[] {
  const seen = new Set<string>()
  const walk = (key: string) => {
    const chunk = manifest[key]
    if (!chunk || seen.has(chunk.file)) return
    seen.add(chunk.file)
    chunk.imports?.forEach(walk)
  }
  walk(src)
  return [...seen].map((f) => `<link rel="modulepreload" href="/${f}" />`)
}

// La fuente principal se precarga para que el texto no cambie de tipografía al cargar.
const fontFiles = (await readdir(join(clientDir, 'assets'))).filter((f) =>
  /^ibm-plex-sans-latin-wght-normal.*\.woff2$/.test(f),
)
const fontPreload = fontFiles.map(
  (f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`,
)

function headTags(head: PageHead, extra: string[] = []): string {
  const { site } = server
  const url = site.url + head.path
  const image = site.url + head.image
  return [
    `<title>${escape(head.title)}</title>`,
    `<meta name="description" content="${escape(head.description)}" />`,
    head.noindex
      ? '<meta name="robots" content="noindex" />'
      : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${head.type}" />`,
    `<meta property="og:site_name" content="${escape(site.person.name)}" />`,
    `<meta property="og:locale" content="${site.locale}" />`,
    `<meta property="og:title" content="${escape(head.title)}" />`,
    `<meta property="og:description" content="${escape(head.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escape(head.title)}" />`,
    `<meta name="twitter:description" content="${escape(head.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    ...(head.jsonLd
      ? [
          // `<` escapado para que el JSON no pueda cerrar el <script>.
          `<script type="application/ld+json">${JSON.stringify(head.jsonLd).replace(/</g, '\\u003c')}</script>`,
        ]
      : []),
    ...fontPreload,
    ...extra,
  ].join('\n    ')
}

interface Page {
  url: string
  file: string
  extra?: string[]
  sitemap: boolean
}

const pages: Page[] = [
  { url: '/', file: 'index.html', sitemap: true },
  ...server.projects.map((p) => ({
    url: `/proyectos/${p.slug}/`,
    file: `proyectos/${p.slug}/index.html`,
    extra: preloadsFor('src/pages/ProjectPage.tsx'),
    sitemap: true,
  })),
  // GitHub Pages sirve 404.html para cualquier ruta inexistente.
  { url: '/404', file: '404.html', sitemap: false },
]

for (const page of pages) {
  const html = await server.render(page.url)
  const head = server.getHead(page.url)
  const out = template
    .replace('<!--app-head-->', headTags(head, page.extra))
    .replace('<!--app-html-->', html)
  const dest = join(clientDir, page.file)
  await mkdir(dirname(dest), { recursive: true })
  await writeFile(dest, out)
  console.log(`  ✓ ${page.url.padEnd(28)} → dist/client/${page.file}`)
}

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .filter((p) => p.sitemap)
  .map((p) => `  <url><loc>${server.site.url}${p.url}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n')}
</urlset>
`
await writeFile(join(clientDir, 'sitemap.xml'), sitemap)
console.log('  ✓ sitemap.xml')

// Avisa del contenido pendiente: los `TODO:` no se publican, pero no hay que olvidarlos.
const dataDir = join(root, 'src/data')
for (const file of await readdir(dataDir, { recursive: true })) {
  if (!file.endsWith('.ts')) continue
  const lines = (await readFile(join(dataDir, file), 'utf8')).split('\n')
  lines.forEach((line, i) => {
    if (/['"`]TODO:/.test(line)) console.warn(`  ! pendiente en src/data/${file}:${i + 1}`)
  })
}

// El manifest solo sirve para este script; no se publica.
await rm(join(clientDir, '.vite'), { recursive: true, force: true })
