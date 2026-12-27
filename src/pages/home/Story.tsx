import { img } from '@/config/site'
import { COMIC } from '@/content/features'

export function Story() {
  return (
    <section className="bg-paper py-20 text-ink">
      <div className="wrap">
        <h2 className="headline">Meet Pip. It's day one, and it's not going well</h2>
        <p className="mt-3 max-w-xl text-lg">The game opens with a comic about Professor Fizzwick, his new intern and a very unstable lab. A new panel waits in every lab you reach.</p>
      </div>
      <div tabIndex={0} role="region" aria-label="The opening comic" className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[max(1.25rem,calc((100vw-76rem)/2+1.25rem))] pb-4 [scroll-padding-inline:1.25rem]">
        {COMIC.map((c) => (
          <img key={c.page} src={img(`comic/${c.page}.jpg`)} alt={c.alt} loading="lazy" className="panel h-[min(36rem,75svh)] w-auto max-w-none shrink-0 snap-center" />
        ))}
      </div>
    </section>
  )
}
