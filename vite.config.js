import { copyFile, mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { PROJECTS } from './src/data/content.js'

// The host serves files as they are, with no fallback to index.html, so each
// project page needs a real dist/projects/<slug>/index.html. The app reads the
// path and renders the right project.
function projectPages() {
  let outDir
  return {
    name: 'project-pages',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      for (const { slug } of PROJECTS.filter((p) => p.slug)) {
        const dir = resolve(outDir, 'projects', slug)
        await mkdir(dir, { recursive: true })
        await copyFile(resolve(outDir, 'index.html'), resolve(dir, 'index.html'))
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), projectPages()],
})
