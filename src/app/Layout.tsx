import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { useEffect } from 'react'
import { cn } from '@/lib/utils'
import { ROUTES, SITE, asset } from '@/data/site'

const YEAR = new Date().getFullYear()

const NAV = [
  { to: '/how-to-play', label: 'How to play' },
  { to: '/whats-new', label: "What's new" },
  { to: '/support', label: 'Support' },
  { to: '/privacy', label: 'Privacy' },
]

export function Layout() {
  const { pathname, hash } = useLocation()
  // New page: start at the top (or at the #section the link points to).
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  // Keep the tab title in step with client-side navigation (prerendered pages already have it).
  useEffect(() => {
    const route = ROUTES.find((r) => r.path === (pathname.replace(/\/$/, '') || '/'))
    document.title = route?.title ?? `KA-BOOM! Page not found · ${SITE.name}`
  }, [pathname])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-sun focus:px-3 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <header className="relative z-10 mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4">
        <Link to="/" className="flex items-center gap-2.5 font-heading text-2xl font-bold text-white">
          <img src={asset('img/icon.png')} alt="" width={38} height={38} className="rounded-[10px] shadow-[0_0_0_2px_var(--ink),0_3px_0_2px_var(--ink)]" />
          {SITE.name}
        </Link>
        <nav aria-label="Main" className="flex flex-wrap gap-x-5 gap-y-1">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                cn(
                  'font-heading font-semibold text-white/85 decoration-sun decoration-[3px] underline-offset-[6px] hover:text-white',
                  isActive && 'text-white underline',
                )
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main id="main">
        <Outlet />
      </main>
      <footer className="px-4 pb-10 pt-10 text-center text-sm text-lilac">
        <nav aria-label="Footer" className="mb-2 flex flex-wrap justify-center gap-x-5 gap-y-1 font-heading font-semibold">
          <Link to="/" className="hover:text-white">Lab Mix</Link>
          {[...NAV, { to: '/terms', label: 'Terms' }].map((n) => <Link key={n.to} to={n.to} className="hover:text-white">{n.label}</Link>)}
        </nav>
        <p>
          © {YEAR} {SITE.developer} ·{' '}
          <a href={`mailto:${SITE.email}`} className="underline hover:text-white">{SITE.email}</a>
        </p>
      </footer>
    </>
  )
}
