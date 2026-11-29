import source from '@/content/how-to-play.md?raw'
import { Page } from '@/components/Page'
import { Prose, TocChips } from '@/components/Markdown'
import { Slideshow, PhoneFrame } from '@/components/Slideshow'
import { GAMEPLAY } from '@/data/slides'
import { asset } from '@/data/site'

// Show the screenshots right after "Controls", before the detailed rules.
const [intro, rest] = (() => {
  const at = source.indexOf('## Pouring rules')
  return at < 0 ? [source, ''] : [source.slice(0, at), source.slice(at)]
})()

export function HowToPlay() {
  return (
    <Page emoji="🧪" hue="#3ddc84" title="How to play" subtitle="Everything you need to keep the lab from going KA-BOOM.">
      <TocChips source={source} />
      <Prose source={intro} />
      <div className="-mx-5 my-4 border-y-[3px] border-ink bg-[linear-gradient(#24224a,#14152b)] py-3 sm:-mx-9">
        <Slideshow items={GAMEPLAY} label="Gameplay screenshots" delay={0} itemClass="basis-[220px]" render={(s) => (
          <figure className="m-0 text-center">
            <PhoneFrame src={asset(s.src)} alt={s.alt} />
            <figcaption className="mt-3 font-heading font-semibold text-[#e6e3ff]">{s.caption}</figcaption>
          </figure>
        )} />
      </div>
      <Prose source={rest} />
    </Page>
  )
}
