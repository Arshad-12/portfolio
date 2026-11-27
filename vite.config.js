import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' makes asset paths relative, so the site works from any
// GitHub Pages sub-path (e.g. /portfolio/) without hard-coding the repo name.
export default defineConfig({ base: './', plugins: [react()] })
