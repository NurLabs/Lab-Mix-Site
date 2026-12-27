import { SITE } from './site'

export type RouteMeta = { path: string; title: string; description: string }

/** Every page. Drives the router, the tab titles, the prerendered files and the sitemap. */
export const ROUTES = [
  { path: '/', title: `${SITE.name}: ${SITE.tagline}`, description: SITE.description },
  { path: '/how-to-play', title: 'How to play · Lab Mix', description: 'Rules, controls, the stability fuse, stars, lab tools and tips for Lab Mix.' },
  { path: '/whats-new', title: "What's new · Lab Mix", description: 'Release notes for every version of Lab Mix: new features, improvements and fixes.' },
  { path: '/support', title: 'Support · Lab Mix', description: 'Get help with Lab Mix: sounds, vibration, progress, data and ads.' },
  { path: '/privacy', title: 'Privacy policy · Lab Mix', description: 'What Lab Mix does with information about you. Short version: very little.' },
  { path: '/terms', title: 'Terms of use · Lab Mix', description: 'The rules for using Lab Mix, in plain words.' },
] as const satisfies RouteMeta[]

export type RoutePath = (typeof ROUTES)[number]['path']
export const NOT_FOUND_TITLE = `KA-BOOM! Page not found · ${SITE.name}`

export const MAIN_NAV = [
  { to: '/#labs', label: 'Labs' },
  { to: '/#features', label: 'Features' },
  { to: '/how-to-play', label: 'How to play' },
  { to: '/whats-new', label: "What's new" },
  { to: '/support', label: 'Support' },
]
export const LEGAL_NAV = [
  { to: '/privacy', label: 'Privacy policy' },
  { to: '/terms', label: 'Terms of use' },
]
