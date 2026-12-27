import { useState } from 'react'
import { Star } from 'lucide-react'
import { img } from '@/config/site'
import { WORLDS } from '@/content/worlds'
import { TubeGlass } from '@/features/demo/TubeGlass'

const SAMPLE = [[3, 2, 1, 0], [1, 4, 0, 2], [4, 3, 2, 1], [4, 4, 4, 4]]
/** The Lab has no painting of its own. */
const LAB_BACKDROP = 'radial-gradient(circle at 50% 35%, #4a4190, #15132e 75%)'

/** Try on a world: the backdrop behind a few tubes, and a thumbnail for each one. */
export function WorldPicker() {
  const [chosen, setChosen] = useState(2)
  const world = WORLDS[chosen]
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_13rem]">
      <div className="panel relative isolate flex min-h-[30rem] flex-col justify-between bg-cover bg-center p-6 sm:min-h-[36rem]" style={{ backgroundImage: world.art ? `url(${img(`worlds/${world.art}.webp`)})` : LAB_BACKDROP }}>
        <div aria-hidden className="flex flex-1 items-center justify-center gap-[clamp(0.6rem,3vw,1.8rem)] [--tube-w:clamp(2.8rem,8vw,4.2rem)]">
          {SAMPLE.map((tube, i) => <TubeGlass key={i} tube={tube} />)}
        </div>
        <div aria-live="polite" className="-m-6 mt-6 bg-[linear-gradient(transparent,#000c_50%)] px-6 pb-5 pt-14">
          <p className="font-display text-4xl font-bold leading-tight">{world.name}</p>
          <p className="flex flex-wrap items-center gap-x-4">
            {world.line}
            <span className="inline-flex items-center gap-1.5 font-display font-semibold text-sun">
              {world.stars ? <>{world.stars} <Star aria-label="stars" className="size-4 fill-current" /></> : 'Yours from the start'}
            </span>
          </p>
        </div>
      </div>
      <div className="grid grid-cols-5 content-start gap-2 lg:grid-cols-2">
        {WORLDS.map((w, i) => (
          <button
            key={w.name}
            type="button"
            aria-label={w.name}
            aria-pressed={i === chosen}
            onClick={() => setChosen(i)}
            className="aspect-[3/4] cursor-pointer overflow-hidden border-4 border-black hover:brightness-125 aria-pressed:border-sun"
            style={{ background: LAB_BACKDROP }}
          >
            {w.art && <img src={img(`worlds/${w.art}-thumb.webp`)} alt="" loading="lazy" className="size-full object-cover" />}
          </button>
        ))}
      </div>
    </div>
  )
}
