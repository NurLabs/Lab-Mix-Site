import source from '@/content/privacy.md?raw'
import { Page } from '@/components/Page'
import { Prose } from '@/components/Markdown'
import { SITE } from '@/data/site'

const GLANCE = [
  ['🙅', 'No account', 'No sign-in, no profile, nothing to hack.'],
  ['📱', 'Progress stays on your phone', 'Levels, stars and settings never leave your device.'],
  ['📺', 'Ads by Google AdMob', 'AdMob uses your advertising ID to show and measure ads.'],
]

export function Privacy() {
  return (
    <Page emoji="🔒" hue="#c38bff" title="Privacy policy" subtitle="What Lab Mix does with information about you. Short version: very little.">
      <p className="mt-3 inline-block self-start rounded-full bg-paper px-3 py-1 text-sm text-muted-foreground">Effective date: {SITE.privacyUpdated}</p>
      <div className="my-5 grid gap-3 sm:grid-cols-2">
        {GLANCE.map(([i, t, d]) => (
          <div key={t} className="juicy rounded-2xl bg-paper px-4 py-3">
            <span aria-hidden className="text-2xl">{i}</span>
            <b className="block font-heading text-[17px]">{t}</b>
            <span className="text-sm text-muted-foreground">{d}</span>
          </div>
        ))}
        <div className="juicy rounded-2xl bg-paper px-4 py-3">
          <span aria-hidden className="text-2xl">✉️</span>
          <b className="block font-heading text-[17px]">Questions?</b>
          <a className="text-sm text-[#3b6fd8] underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </div>
      <Prose source={source} />
    </Page>
  )
}
