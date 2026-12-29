import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import '@fontsource-variable/ibm-plex-sans/wght.css'
import './styles/index.css'
import { App } from './App'

const container = document.getElementById('root')
if (!container) throw new Error('Falta el elemento #root en index.html')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// En producción el HTML ya viene prerenderizado y solo se hidrata. En `pnpm dev`, #root solo tiene
// el comentario <!--app-html--> (ningún elemento) y se renderiza desde cero.
if (container.firstElementChild) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
