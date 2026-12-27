/** Site-wide facts. Change them here; pages read from this file. */
export const SITE = {
  name: 'Lab Mix',
  tagline: 'Color Sort Experiment',
  studio: 'NurLabs',
  url: 'https://nurlabs.github.io/Lab-Mix-Site',
  description: 'A colour sort puzzle game with a comic story. Pour, sort and cork 200 levels of bubbling potions before the lab goes KA-BOOM.',
  /** The game's Google Play page. While it is null, the site says "Coming soon". */
  playUrl: null as string | null,
  privacyUpdated: '27 December 2026',
  termsUpdated: '27 December 2026',
}

declare const __IMAGE_VERSIONS__: Record<string, string>

/** Picture in public/img, with the deploy base path and a version that changes with the file. */
export const img = (name: string) => {
  const file = `img/${name}`
  const version = __IMAGE_VERSIONS__[file]
  return `${import.meta.env.BASE_URL}${file}${version ? `?v=${version}` : ''}`
}
