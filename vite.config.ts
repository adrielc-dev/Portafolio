import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { imagetools, type TransformFactory } from 'vite-imagetools'

/**
 * Atajos para importar imágenes ya optimizadas:
 *   import foto from './foto.jpg?portrait'   → retrato en varios anchos
 *   import captura from './panel.png?shot'   → captura de escritorio en varios anchos
 *   import celular from './app.png?phone'    → captura de celular en varios anchos
 * Cada import devuelve un objeto `Picture` (ver src/data/types.ts) con AVIF y WebP.
 *
 * `quality` es la calidad del WebP. AVIF usa otra escala: con la misma calidad pesa más que el
 * WebP, y con 45 se ve igual de nítido (texto de capturas incluido) y pesa un 20–45 % menos.
 */
const presets: Record<string, Record<string, string>> = {
  portrait: {
    w: '320;480;640;960',
    format: 'avif;webp',
    quality: '72',
    avifQuality: '45',
    as: 'picture',
  },
  shot: {
    w: '640;960;1280;1920',
    format: 'avif;webp',
    quality: '70',
    avifQuality: '45',
    as: 'picture',
  },
  phone: { w: '320;480;780', format: 'avif;webp', quality: '70', avifQuality: '45', as: 'picture' },
}

/** Directiva propia `avifQuality`: reemplaza la calidad solo en la salida AVIF. */
const avifQuality: TransformFactory<{ avifQuality: string; format: string }> = (config, ctx) => {
  if (config.format !== 'avif' || !config.avifQuality) return
  ctx.useParam('avifQuality')
  const quality = Number(config.avifQuality)
  return (state, image) => {
    state.transforms.quality = quality
    return image.avif({ quality })
  }
}

export default defineConfig({
  // El año del © se fija al compilar. Con `new Date()` en el componente, el HTML prerenderizado
  // y el navegador podrían no coincidir al cambiar el año, y React fallaría al hidratar.
  define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
  plugins: [
    react(),
    tailwindcss(),
    imagetools({
      // Va después de las transformaciones de fábrica para pisar la calidad del formato.
      extendTransforms: (builtins) => [...builtins, avifQuality],
      defaultDirectives: (url) => {
        for (const [name, directives] of Object.entries(presets)) {
          if (url.searchParams.has(name)) return new URLSearchParams(directives)
        }
        return new URLSearchParams()
      },
    }),
  ],
  build: {
    // Las fuentes e imágenes se sirven como archivos aparte, nunca inline en el JS.
    assetsInlineLimit: 0,
    // El prerender usa el manifest para precargar el chunk de cada ruta.
    manifest: true,
  },
})
