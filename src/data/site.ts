/** Site-wide facts. Change them here; pages read from this file. */
export const SITE = {
  name: 'Lab Mix',
  tagline: 'Color Sort Experiment',
  developer: 'NurLabs',
  email: 'trav62031@gmail.com',
  url: 'https://nurlabs.github.io/Lab-Mix-Site',
  description: 'A colour sort puzzle game. Pour, sort and seal 200 levels of bubbling potions before the lab goes KA-BOOM.',
  playStatus: 'Coming soon to Google Play',
  privacyUpdated: '29 November 2026',
} as const

/** Public file under /public, prefixed with the deploy base path. */
export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`

export type RouteMeta = { path: string; title: string; description: string }
export const ROUTES: RouteMeta[] = [
  { path: '/', title: 'Lab Mix — Color Sort Experiment', description: SITE.description },
  { path: '/how-to-play', title: 'How to play · Lab Mix', description: 'Rules, controls, the stability fuse, stars, lab tools and tips for Lab Mix.' },
  { path: '/support', title: 'Support · Lab Mix', description: 'Get help with Lab Mix: sounds, vibration, progress, data and ads.' },
  { path: '/privacy', title: 'Privacy policy · Lab Mix', description: 'What Lab Mix does with information about you. Short version: very little.' },
]
