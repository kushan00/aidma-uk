import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // One bundle (~200 kB gzipped) keeps page changes instant; React, GSAP and the router make up most of it.
    chunkSizeWarningLimit: 800,
  },
})
