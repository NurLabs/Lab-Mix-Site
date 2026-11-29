import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The site is served from https://nurlabs.github.io/Lab-Mix-Site/ (override with BASE_PATH, e.g. "/" for a custom domain).
const base = process.env.BASE_PATH ?? '/Lab-Mix-Site/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  // One small app (React + router + markdown); a single ~180 kB gzip bundle is fine.
  build: { chunkSizeWarningLimit: 700 },
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
})
