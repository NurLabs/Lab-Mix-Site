import { useState } from 'react'
import { img } from '@/config/site'
import { LABS } from '@/content/labs'

/** Eight painted strips, side by side (stacked on phones). The chosen one opens. */
export function LabGallery() {
  const [open, setOpen] = useState(0)
  return (
    <div className="flex h-[52rem] flex-col gap-1.5 bg-black py-1.5 md:h-[38rem] md:flex-row md:px-1.5">
      {LABS.map((lab, i) => (
        <button
          key={lab.name}
          type="button"
          aria-expanded={open === i}
          onClick={() => setOpen(i)}
          className="group relative min-h-0 min-w-0 flex-1 cursor-pointer overflow-hidden text-left transition-[flex-grow] duration-500 ease-out focus-visible:z-10 aria-expanded:flex-[7]"
        >
          <img src={img(`labs/${lab.art}.webp`)} alt="" loading="lazy" className="absolute inset-0 size-full object-cover brightness-75 transition-[filter] duration-300 group-hover:brightness-100 group-aria-expanded:brightness-100" />
          <span className="absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap font-display text-lg font-bold [text-shadow:0_2px_6px_#000,0_0_2px_#000] group-aria-expanded:hidden md:bottom-5 md:left-1/2 md:top-auto md:-translate-x-1/2 md:translate-y-0 md:rotate-180 md:[writing-mode:vertical-rl]">
            {lab.name}
          </span>
          <span className="absolute inset-x-0 bottom-0 hidden bg-[linear-gradient(transparent,#000c_45%)] px-6 pb-6 pt-24 group-aria-expanded:block">
            <span className="block font-display text-4xl font-bold leading-tight">{lab.name}</span>
            <span className="block font-display text-lg font-semibold text-sun">Levels {lab.levels}</span>
            <span className="mt-1 block max-w-md">{lab.twist}</span>
          </span>
        </button>
      ))}
    </div>
  )
}
