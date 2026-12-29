import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

// Vercel informa el dominio de producción en cada build. De ahí salen las URLs canónicas, el
// sitemap y las imágenes para redes: si cambia el dominio, no hay que tocar el código.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL

export default defineConfig({
  site: domain ? `https://${domain}` : 'http://localhost:4321',
  trailingSlash: 'always',
  // Al apuntar a un enlace interno, su página se descarga antes del clic.
  prefetch: { prefetchAll: true },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
})
