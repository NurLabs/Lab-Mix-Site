import { createHash } from 'node:crypto'
import { globSync, readFileSync } from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The site is served from https://nurlabs.github.io/Lab-Mix-Site/ (override with BASE_PATH, e.g. "/" for a custom domain).
const base = process.env.BASE_PATH ?? '/Lab-Mix-Site/'

// Fingerprint of every picture, so its address changes when the picture does (no stale browser copies).
const publicDir = path.resolve(import.meta.dirname, 'public')
const imageVersions = Object.fromEntries(
  globSync('img/**/*.{jpg,png}', { cwd: publicDir }).sort().map((file) => [
    file.split(path.sep).join('/'),
    createHash('sha256').update(readFileSync(path.join(publicDir, file))).digest('hex').slice(0, 8),
  ]),
)

export default defineConfig({
  base,
  define: { __IMAGE_VERSIONS__: JSON.stringify(imageVersions) },
  plugins: [react(), tailwindcss()],
  // One small app (React + router + markdown); a single ~180 kB gzip bundle is fine.
  build: { chunkSizeWarningLimit: 700 },
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
})
