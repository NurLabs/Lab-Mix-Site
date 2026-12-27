import { Link, useLocation } from 'react-router'
import { MAIN_NAV } from '@/config/routes'
import { SITE, img } from '@/config/site'

/** Lies over the art at the top of every page. */
export function Header() {
  const { pathname } = useLocation()
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-4">
        <Link to="/" className="flex items-center gap-2.5 font-display text-2xl font-bold">
          <img src={img('apple-touch-icon.png')} alt="" width={40} height={40} className="rounded-xl" />
          {SITE.name}
        </Link>
        <nav aria-label="Main" className="flex flex-wrap gap-x-4 gap-y-1 font-display text-[15px] font-semibold sm:gap-x-7 sm:text-[17px]">
          {MAIN_NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              aria-current={pathname.startsWith(n.to) ? 'page' : undefined}
              className="py-1 first:max-sm:hidden decoration-sun decoration-[3px] underline-offset-[6px] hover:underline aria-[current]:underline"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
