import type { ReactNode } from 'react'
import { img } from '@/config/site'

type Props = {
  title: string
  subtitle: string
  /** Painted panel behind the title (public/img/story) and the part of it to keep in view. */
  art: string
  focus?: string
  /** Column beside the text on wide screens, above it on small ones. */
  aside: ReactNode
  children: ReactNode
}

/** Reading page: a comic panel with the title, then the text on paper. */
export function DocPage({ title, subtitle, art, focus = '50% 30%', aside, children }: Props) {
  return (
    <>
      <header className="relative isolate flex min-h-[22rem] items-end border-b-4 border-black sm:min-h-[26rem]">
        <img src={img(`story/${art}.webp`)} alt="" className="absolute inset-0 -z-20 size-full object-cover" style={{ objectPosition: focus }} />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(#100c22cc,#100c2200_40%,#100c22e6)]" />
        <div className="wrap pb-8 pt-36">
          <h1 className="headline">{title}</h1>
          <p className="mt-2 max-w-xl text-lg">{subtitle}</p>
        </div>
      </header>
      <div className="bg-paper text-ink">
        <div className="wrap grid gap-10 py-10 sm:py-14 lg:grid-cols-[15rem_minmax(0,46rem)] lg:gap-16">
          <aside className="-m-2 p-2 lg:sticky lg:top-8 lg:max-h-[calc(100vh-4rem)] lg:self-start lg:overflow-y-auto">{aside}</aside>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </>
  )
}
