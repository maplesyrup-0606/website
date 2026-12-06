import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Transcript from './components/Transcript.jsx'
import ProjectPage from './components/ProjectPage.jsx'
import PageTransition from './components/PageTransition.jsx'
import { PROJECTS } from './data/content'

const path = window.location.pathname.replace(/\/+$/, '')
const projectSlug = path.match(/^\/projects\/([^/]+)$/)?.[1]

let page
if (path === '/unofficial-transcript') {
  document.title = 'Unofficial Transcript'
  page = <Transcript />
} else if (projectSlug) {
  page = <ProjectPage project={PROJECTS.find((p) => p.slug === projectSlug)} />
} else {
  page = <App />
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {page}
    <PageTransition />
  </StrictMode>,
)
