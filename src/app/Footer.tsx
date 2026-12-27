import { Link } from 'react-router'
import { LEGAL_NAV, MAIN_NAV } from '@/config/routes'
import { SITE } from '@/config/site'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t-4 border-black bg-[#0b0919]">
      <div className="wrap flex flex-col gap-6 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-xl font-bold">{SITE.name}</p>
          <p className="text-haze">© {YEAR} {SITE.studio}. All rights reserved.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 font-semibold text-haze">
          {[...MAIN_NAV, ...LEGAL_NAV].map((n) => <Link key={n.to} to={n.to} className="hover:text-white">{n.label}</Link>)}
        </nav>
      </div>
    </footer>
  )
}
