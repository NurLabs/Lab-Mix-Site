import { img } from '@/config/site'
import { StoreButton } from '@/ui/StoreButton'

export function Finale() {
  return (
    <section className="relative isolate border-t-4 border-black">
      <img src={img('story/boom.webp')} alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(#100c2200,#100c22b3)]" />
      <div className="wrap flex min-h-[30rem] flex-col items-start justify-end gap-5 py-12">
        <h2 className="headline max-w-2xl [text-shadow:0_3px_16px_#000]">The professor is back by lunch. Try not to blow anything up</h2>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-5"><StoreButton /><a href="#play" className="chunky">Play the demo</a></div>
      </div>
    </section>
  )
}
