import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { NOT_FOUND_TITLE, ROUTES } from '@/config/routes'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout() {
  const { pathname, hash, key } = useLocation()
  // New page: start at the top (or at the #section the link points to).
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash, key])
  // Keep the tab title in step with client-side navigation (prerendered pages already have it).
  useEffect(() => {
    document.title = ROUTES.find((r) => r.path === (pathname.replace(/\/$/, '') || '/'))?.title ?? NOT_FOUND_TITLE
  }, [pathname])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-sun focus:px-3 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  )
}
