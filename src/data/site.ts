/** Site-wide facts. Change them here; pages read from this file. */
export const SITE = {
  name: 'Lab Mix',
  tagline: 'Color Sort Experiment',
  developer: 'NurLabs',
  email: 'shahbaazalam78@gmail.com',
  url: 'https://nurlabs.github.io/Lab-Mix-Site',
  description: 'A colour sort puzzle game. Pour, sort and seal 200 levels of bubbling potions before the lab goes KA-BOOM.',
  playStatus: 'Coming soon to Google Play',
  privacyUpdated: '27 December 2026',
  termsUpdated: '27 December 2026',
} as const

declare const __IMAGE_VERSIONS__: Record<string, string>

/** Public file under /public, with the deploy base path and, for pictures, a version that changes with the file. */
export const asset = (p: string) => {
  const file = p.replace(/^\//, '')
  const version = __IMAGE_VERSIONS__[file]
  return `${import.meta.env.BASE_URL}${file}${version ? `?v=${version}` : ''}`
}

export type RouteMeta = { path: string; title: string; description: string }
export const ROUTES: RouteMeta[] = [
  { path: '/', title: 'Lab Mix — Color Sort Experiment', description: SITE.description },
  { path: '/how-to-play', title: 'How to play · Lab Mix', description: 'Rules, controls, the stability fuse, stars, lab tools and tips for Lab Mix.' },
  { path: '/whats-new', title: "What's new · Lab Mix", description: 'Release notes for every version of Lab Mix: new features, improvements and fixes.' },
  { path: '/support', title: 'Support · Lab Mix', description: 'Get help with Lab Mix: sounds, vibration, progress, data and ads.' },
  { path: '/privacy', title: 'Privacy policy · Lab Mix', description: 'What Lab Mix does with information about you. Short version: very little.' },
  { path: '/terms', title: 'Terms of use · Lab Mix', description: 'The rules for using Lab Mix, in plain words.' },
]
