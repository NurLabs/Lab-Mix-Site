import { Route, Routes } from 'react-router'
import { Layout } from '@/components/Layout'
import { Home } from '@/pages/Home'
import { HowToPlay } from '@/pages/HowToPlay'
import { Support } from '@/pages/Support'
import { Privacy } from '@/pages/Privacy'
import { Terms } from '@/pages/Terms'
import { WhatsNew } from '@/pages/WhatsNew'
import { NotFound } from '@/pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="how-to-play" element={<HowToPlay />} />
        <Route path="whats-new" element={<WhatsNew />} />
        <Route path="support" element={<Support />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
