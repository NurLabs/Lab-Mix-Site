import { useEffect, useState, type ReactNode } from 'react'
import Autoplay from 'embla-carousel-autoplay'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel'
import { cn } from '@/lib/utils'

type Props<T> = {
  items: T[]
  label: string
  /** ms between slides; 0 = no autoplay. Always off for "reduce motion". */
  delay?: number
  /** Tailwind basis class for each slide, e.g. "basis-[240px]". */
  itemClass: string
  render: (item: T, active: boolean, index: number) => ReactNode
}

/**
 * shadcn Carousel (Embla) with looping, centred slides, dots and a gentle autoplay.
 * Autoplay pauses while hovered or after the visitor swipes / taps an arrow, then carries on.
 */
export function Slideshow<T>({ items, label, delay = 4200, itemClass, render }: Props<T>) {
  const [api, setApi] = useState<CarouselApi>()
  const [selected, setSelected] = useState(0)
  const [autoplay] = useState(() => Autoplay({ delay: delay || 4200, stopOnInteraction: false, stopOnMouseEnter: true, playOnInit: false }))

  useEffect(() => {
    if (!api) return
    const onSelect = () => setSelected(api.selectedScrollSnap())
    onSelect()
    api.on('select', onSelect).on('reInit', onSelect)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (delay && !reduce) autoplay.play()
    return () => { api.off('select', onSelect).off('reInit', onSelect) }
  }, [api, delay, autoplay])

  return (
    <Carousel
      setApi={setApi}
      opts={{ align: 'center', loop: true }}
      plugins={[autoplay]}
      aria-roledescription="carousel"
      aria-label={label}
      className="relative mx-auto w-full"
    >
      <CarouselContent className="py-5">
        {items.map((item, i) => (
          <CarouselItem
            key={i}
            aria-label={`${i + 1} of ${items.length}`}
            className={cn(itemClass, 'cursor-pointer')}
            onClick={() => i !== selected && api?.scrollTo(i)}
          >
            {/* Scale an inner box, never the slide: Embla measures slides, and a scaled slide breaks its loop maths. */}
            <div className={cn('transition-[opacity,scale] duration-300', i === selected ? 'scale-100 opacity-100' : 'scale-[0.88] opacity-55')}>
              {render(item, i === selected, i)}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious variant="sun" size="icon-chunky" className="left-1 top-[44%] sm:left-[max(4px,calc(50%-230px))]" />
      <CarouselNext variant="sun" size="icon-chunky" className="right-1 top-[44%] sm:right-[max(4px,calc(50%-230px))]" />
      <div role="group" aria-label="Choose slide" className="mt-1 flex justify-center gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Slide ${i + 1}`}
            aria-current={i === selected}
            onClick={() => api?.scrollTo(i)}
            className={cn('h-3 rounded-full border-2 border-ink transition-all', i === selected ? 'w-8 bg-sun' : 'w-3 bg-white/35 hover:bg-white/60')}
          />
        ))}
      </div>
    </Carousel>
  )
}

/** Phone-shaped frame for app screenshots. */
export function PhoneFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative rounded-[34px] border-[3px] border-ink bg-[linear-gradient(145deg,#3a3670,#12112a)] p-2 shadow-[0_8px_0_#0b0b19,0_20px_40px_rgba(0,0,0,.35)]">
      <span className="absolute left-1/2 top-3.5 z-10 h-[7px] w-14 -translate-x-1/2 rounded-full bg-[#0b0b19]/80" />
      <img src={src} alt={alt} loading="lazy" className="block aspect-[390/844] w-full rounded-[26px] object-cover" />
    </div>
  )
}
