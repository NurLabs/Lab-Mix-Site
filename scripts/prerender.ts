// Writes a real HTML file for every route (dist/<route>/index.html + dist/404.html),
// with its own <title>, description, canonical and social tags, plus sitemap.xml and robots.txt.
// Runs after `vite build` (client) and `vite build --ssr src/app/entry-server.tsx --outDir dist-ssr`.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const base = process.env.BASE_PATH ?? '/Lab-Mix-Site/'
const server = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const { render, ROUTES, SITE, NOT_FOUND_TITLE } = server as {
  render: (url: string) => string
  ROUTES: { path: string; title: string; description: string }[]
  NOT_FOUND_TITLE: string
  SITE: { url: string; name: string; description: string }
}
const template = readFileSync(path.join(dist, 'index.html'), 'utf8')
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function page(url: string, title: string, description: string, canonical: boolean) {
  const full = SITE.url + (url === '/' ? '/' : url + '/')
  const image = `${SITE.url}/img/logo-card.jpg`
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    canonical ? `<link rel="canonical" href="${full}" />` : '<meta name="robots" content="noindex" />',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${full}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join('\n    ')
  return template.replace('<!--head-->', head).replace('<!--app-->', render(url))
}

for (const r of ROUTES) {
  const dir = r.path === '/' ? dist : path.join(dist, r.path)
  mkdirSync(dir, { recursive: true })
  writeFileSync(path.join(dir, 'index.html'), page(r.path, r.title, r.description, true))
  console.log('prerendered', r.path)
}
writeFileSync(path.join(dist, '404.html'), page('/404', NOT_FOUND_TITLE, SITE.description, false))
writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${ROUTES.map((r) => `  <url><loc>${SITE.url}${r.path === '/' ? '/' : r.path + '/'}</loc></url>`).join('\n')}\n</urlset>\n`,
)
writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`)
writeFileSync(path.join(dist, '.nojekyll'), '')
rmSync(path.resolve('dist-ssr'), { recursive: true, force: true })
console.log('base', base, '→ done')
