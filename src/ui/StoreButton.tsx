import { SITE } from '@/config/site'

/** Links to Google Play once the game is out; until then it says so in plain text. */
export function StoreButton() {
  if (SITE.playUrl) return <a href={SITE.playUrl} className="chunky">Get it on Google Play</a>
  return <p className="font-display text-lg font-semibold">Coming soon to Google Play</p>
}
