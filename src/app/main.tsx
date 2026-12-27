import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import '@/styles/index.css'
import App from './App'
import { ROUTES } from '@/config/routes'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'
const app = (
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>
)
const root = document.getElementById('root')!
// Built pages are prerendered (scripts/prerender.ts): hydrate them. `npm run dev` renders from scratch.
const here = location.pathname.slice(basename === '/' ? 0 : basename.length).replace(/\/$/, '') || '/'
const prerendered = ROUTES.some((r) => r.path === here)
if (root.firstElementChild && prerendered) hydrateRoot(root, app)
else {
  root.textContent = ''
  createRoot(root).render(app)
}
