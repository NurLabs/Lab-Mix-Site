import { Link } from 'react-router'
import { img } from '@/config/site'
import { LATEST } from '@/content/releases'
import { StoreButton } from '@/ui/StoreButton'
import { Wordmark } from '@/ui/Wordmark'

/** Two comic panels: the lab with the title, and Pip bursting in on the right (above the title on phones). */
export function Hero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden border-b-4 border-black md:justify-center">
      <img src={img('story/lab.webp')} alt="" className="absolute inset-0 -z-20 size-full object-cover object-left" />
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,#100c22d9,#100c2266)]" />
      <div className="absolute inset-0 -z-10 bg-black [clip-path:polygon(0_0,100%_0,100%_52%,0_60%)] md:[clip-path:polygon(60.5%_0,100%_0,100%_100%,49.5%_100%)]">
        <img
          src={img('story/hero.webp')}
          alt="Pip, the new intern, grins and swings a glowing green test tube"
          fetchPriority="high"
          className="size-full object-cover object-[50%_10%] [clip-path:polygon(0_0,100%_0,100%_51%,0_59%)] md:ml-auto md:w-[51%] md:object-[50%_15%] md:[clip-path:polygon(22.5%_0,100%_0,100%_100%,1%_100%)]"
        />
        <div className="absolute inset-x-0 top-0 h-32 bg-[linear-gradient(#100c22cc,transparent)]" />
      </div>
      <div className="wrap pb-12 pt-[58svh] md:py-28">
        <div className="max-w-[34rem] md:max-w-[min(34rem,46vw)]">
          <Wordmark />
          <p className="my-6 text-lg sm:text-xl">
            The professor has run off to a meeting and left you, the new intern, in charge of the lab. Sort every potion into its own tube before the fuse burns down.
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
            <a href="#play" className="chunky">Try a level here</a>
            <StoreButton />
          </div>
          <p className="mt-6">
            <Link to="/whats-new" className="font-semibold underline decoration-sun decoration-2 underline-offset-4">New in {LATEST.version}: {LATEST.title}</Link>
          </p>
        </div>
      </div>
    </section>
  )
}
