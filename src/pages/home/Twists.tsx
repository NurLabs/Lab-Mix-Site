import { img } from '@/config/site'
import { TWISTS } from '@/content/features'

/** A comic page: two rows of uneven panels, each with a piece of the real game. */
const WIDTHS = ['md:col-span-5', 'md:col-span-7', 'md:col-span-7', 'md:col-span-5']

export function Twists() {
  return (
    <section id="features" className="wrap scroll-mt-4 pt-24">
      <h2 className="headline max-w-3xl">Just when you've got it, the lab changes the rules</h2>
      <div className="mt-10 grid gap-3 md:grid-cols-12">
        {TWISTS.map((t, i) => (
          <article key={t.name} className={`panel flex flex-col bg-paper text-ink ${WIDTHS[i]}`}>
            <img src={img(`shots/${t.shot}.jpg`)} alt={t.alt} loading="lazy" className="h-80 w-full border-b-4 border-black object-cover sm:h-[27rem]" style={{ objectPosition: t.focus }} />
            <div className="px-5 py-4">
              <h3 className="font-display text-2xl font-bold">{t.name}</h3>
              <p className="font-display font-semibold text-[#5a2fb8]">{t.when}</p>
              <p className="mt-1">{t.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
