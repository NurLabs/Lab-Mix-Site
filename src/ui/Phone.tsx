import { img } from '@/config/site'

/** A game screenshot (public/img/shots) in a phone. */
export function Phone({ shot, alt, className = '' }: { shot: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[2.2rem] border-[7px] border-black bg-black ${className}`}>
      <img src={img(`shots/${shot}.jpg`)} alt={alt} width={600} height={1298} loading="lazy" className="block w-full rounded-[1.75rem]" />
    </div>
  )
}
