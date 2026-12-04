import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Sub-path the site is served from. GitHub Pages serves it at /aidma-uk/ (set by the deploy workflow);
  // local dev and a custom-domain host use the root.
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  build: {
    // One bundle (~200 kB gzipped) keeps page changes instant; React, GSAP and the router make up most of it.
    chunkSizeWarningLimit: 800,
  },
})
