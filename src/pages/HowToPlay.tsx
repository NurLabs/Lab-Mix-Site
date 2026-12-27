import source from '@/content/how-to-play.md?raw'
import { MarkdownContents } from '@/ui/Contents'
import { DocPage } from '@/ui/DocPage'
import { Prose } from '@/ui/Markdown'
import { Phone } from '@/ui/Phone'

// The screenshots go right after "Controls", before the detailed rules.
const at = source.indexOf('## Pouring rules')
const SHOTS = [
  { shot: 'pour', alt: 'A tube tilting and pouring into another tube' },
  { shot: 'mystery', alt: 'A level with hidden question-mark layers' },
  { shot: 'win', alt: 'The Sorted! card with three stars' },
]

export function HowToPlay() {
  return (
    <DocPage art="point" focus="50% 25%" title="How to play" subtitle="Everything you need to keep the lab in one piece." aside={<MarkdownContents source={source} />}>
      <Prose source={source.slice(0, at)} />
      <div className="my-8 grid grid-cols-3 gap-3 sm:gap-5">
        {SHOTS.map((s) => <Phone key={s.shot} {...s} className="max-sm:rounded-2xl max-sm:border-4 max-sm:[&_img]:rounded-xl" />)}
      </div>
      <Prose source={source.slice(at)} />
    </DocPage>
  )
}
