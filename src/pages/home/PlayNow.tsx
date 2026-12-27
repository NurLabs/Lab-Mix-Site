import { Link } from 'react-router'
import { img } from '@/config/site'
import { Demo } from '@/features/demo/Demo'

export function PlayNow() {
  return (
    <section id="play" className="wrap grid scroll-mt-4 items-center gap-10 pt-24 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-16">
      <div>
        <h2 className="headline">Go on, pour something</h2>
        <p className="mt-4 text-lg">Tap a tube to pick it up, then tap another to pour. Juice only lands on its own colour or in an empty tube. Fill a tube with one colour to cork it.</p>
        <p className="mt-4 text-haze">
          In the game, a fuse burns and every pour counts. Solve it fast and in few moves for three stars. <Link to="/how-to-play" className="font-semibold text-white underline underline-offset-4">All the rules</Link>
        </p>
      </div>
      <div className="panel bg-cover bg-center px-3 pb-6 pt-10 sm:px-6" style={{ backgroundImage: `linear-gradient(#100c2266,#100c2299), url(${img('worlds/stars.webp')})` }}>
        <Demo />
      </div>
    </section>
  )
}
