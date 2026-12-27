import { SITE } from '@/config/site'
import source from '@/content/privacy.md?raw'
import { MarkdownContents } from '@/ui/Contents'
import { DocPage } from '@/ui/DocPage'
import { EmailButton } from '@/ui/EmailButton'
import { Prose } from '@/ui/Markdown'

const GLANCE = [
  ['No account', 'There is no sign-in and no profile.'],
  ['Your progress stays with you', 'We never receive your levels, stars or settings.'],
  ['Ads by Google AdMob', 'AdMob uses your advertising ID to show and measure ads.'],
]

export function Privacy() {
  return (
    <DocPage art="run" title="Privacy policy" subtitle="What Lab Mix does with information about you. Short version: very little." aside={<MarkdownContents source={source} />}>
      <p className="font-semibold">Effective date: {SITE.privacyUpdated}</p>
      <dl className="my-6 border-2 border-ink bg-white px-5 py-2">
        {GLANCE.map(([name, text]) => (
          <div key={name} className="py-2"><dt className="font-display text-lg font-bold">{name}</dt><dd>{text}</dd></div>
        ))}
      </dl>
      <Prose source={source} />
      <div className="mt-6"><EmailButton /></div>
    </DocPage>
  )
}
