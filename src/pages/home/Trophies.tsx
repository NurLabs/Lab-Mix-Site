import { img } from '@/config/site'
import { TROPHIES } from '@/content/features'

export function Trophies() {
  return (
    <section className="wrap">
      <h2 className="headline">26 badges to collect</h2>
      <p className="mb-8 mt-3 max-w-xl text-lg text-haze">Earn them for clever solves, long streaks and one spectacular failure. Each one raises your player level.</p>
      <ul className="grid grid-cols-6 gap-2 sm:grid-cols-9 md:grid-cols-[repeat(13,minmax(0,1fr))]">
        {TROPHIES.map((name) => (
          <li key={name}><img src={img(`trophies/${name}.webp`)} alt="" width={144} height={144} loading="lazy" className="w-full rounded-[22%] border-[3px] border-black" /></li>
        ))}
      </ul>
    </section>
  )
}
