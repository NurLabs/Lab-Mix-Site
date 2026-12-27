import { Link } from 'react-router'
import { EXTRAS } from '@/content/features'
import { FeatureList } from './FeatureList'

export function Extras() {
  return (
    <section className="wrap grid gap-14 py-24 lg:grid-cols-[minmax(0,1fr)_24rem]">
      <div>
        <h2 className="headline mb-8">Made to be easy to live with</h2>
        <FeatureList items={EXTRAS} className="sm:grid-cols-2 [&_dd]:text-haze" />
      </div>
      <div className="panel self-start bg-paper p-6 text-ink">
        <h2 className="font-display text-2xl font-bold">What it costs</h2>
        <p className="mt-3">Lab Mix is free. All 200 levels can be played without paying.</p>
        <p className="mt-3">It shows small banner ads, and you can choose to watch a video for an extra undo, hint, tube or moves.</p>
        <p className="mt-3">Gem packs, a starter pack and removing the banners are optional purchases.</p>
        <p className="mt-4 flex gap-5 font-semibold text-[#5a2fb8] underline underline-offset-2"><Link to="/privacy">Privacy policy</Link><Link to="/terms">Terms of use</Link></p>
      </div>
    </section>
  )
}
