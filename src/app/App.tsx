import type { ComponentType } from 'react'
import { Route, Routes } from 'react-router'
import { ROUTES, type RoutePath } from '@/config/routes'
import { Home } from '@/pages/home/Home'
import { HowToPlay } from '@/pages/HowToPlay'
import { NotFound } from '@/pages/NotFound'
import { Privacy } from '@/pages/Privacy'
import { Support } from '@/pages/Support'
import { Terms } from '@/pages/Terms'
import { WhatsNew } from '@/pages/WhatsNew'
import { Layout } from './Layout'

/** The type makes sure every entry in ROUTES has a page. */
const PAGES: Record<RoutePath, ComponentType> = {
  '/': Home,
  '/how-to-play': HowToPlay,
  '/whats-new': WhatsNew,
  '/support': Support,
  '/privacy': Privacy,
  '/terms': Terms,
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {ROUTES.map(({ path }) => {
          const Page = PAGES[path]
          return <Route key={path} path={path} element={<Page />} />
        })}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
