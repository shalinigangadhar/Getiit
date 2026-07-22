import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Plain Vite + React. No CSS framework — styling is hand-written plain CSS.
//
// `base` is '/' for local dev/preview. On GitHub Pages the app is served from a
// subpath (/<repo>/react/), so the deploy workflow sets VITE_BASE at build time.
// You never edit this by hand — CI derives it from the repository name.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
})
