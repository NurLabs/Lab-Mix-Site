import { img } from '@/config/site'
import { HELPERS } from '@/content/features'
import { Phone } from '@/ui/Phone'
import { FeatureList } from './FeatureList'

export function Help() {
  return (
    <section className="relative isolate mt-24 overflow-hidden border-y-4 border-black">
      <img src={img('story/stuck.webp')} alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover object-[70%_20%]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#100c22f2_35%,#100c2299)]" />
      <div className="wrap grid items-center gap-12 py-20 md:grid-cols-[minmax(0,1fr)_18rem]">
        <div>
          <h2 className="headline">Stuck? Cheat a little</h2>
          <p className="mb-8 mt-3 max-w-xl text-lg text-haze">You get free tools on every level, and more of them as you climb. Elixirs do more, and you buy them with gems you earn by playing.</p>
          <FeatureList items={HELPERS} className="sm:grid-cols-2" />
        </div>
        <Phone shot="shop" alt="The Shop with three elixirs for gems" className="mx-auto w-full max-w-[18rem]" />
      </div>
    </section>
  )
}
