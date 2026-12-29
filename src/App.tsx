import { lazy } from 'react'
import { Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

// Los casos de estudio van en un chunk aparte: el inicio no descarga su código.
const ProjectPage = lazy(() => import('./pages/ProjectPage'))

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="proyectos/:slug" element={<ProjectPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
