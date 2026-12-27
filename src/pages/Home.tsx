import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router'
import { FlaskConical, BookOpen, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Wordmark } from '@/components/Wordmark'
import { Slideshow, PhoneFrame } from '@/components/Slideshow'
import { GAMEPLAY, LABS, COMIC } from '@/data/slides'
import { LATEST } from '@/data/releases'
import { SITE, asset } from '@/data/site'

const BUBBLES = [
  [6, 18, 14, -2, 20], [18, 10, 11, -7, -15], [31, 26, 18, -11, 30], [47, 12, 12, -4, -20],
  [62, 22, 16, -9, 25], [76, 9, 10, -1, -10], [88, 16, 15, -6, 15], [95, 28, 20, -14, -30],
]

const STATS = [
  ['200', 'levels to solve', '#e2466f'],
  ['8', 'themed labs', '#2f8de0'],
  ['10', 'worlds to unlock', '#a35cf0'],
  ['0', 'sign-ups needed', '#1fae63'],
]

const STEPS = [
  ['👆', 'Pick a tube', 'Tap any tube and it lifts up, ready to pour.', 'var(--color-sky)'],
  ['🫗', 'Pour it', 'Tap another tube. Liquid only lands on the same colour or in an empty tube.', 'var(--color-orange)'],
  ['🍾', 'Cork it', 'Fill a tube with one colour and it pops a cork. Sort them all before the fuse burns down!', 'var(--color-mint)'],
]

const FEATURES = [
  ['🧪', 'Silky pours', 'Tubes glide, tilt and pour with real-looking liquid. Tap as fast as you like.'],
  ['⭐', 'Three-star chase', 'Beat the fuse in few moves for ★★★, and replay any level to do better.'],
  ['❓', 'Fresh twists', 'Corked tubes, mystery layers, a slim tube and a single spare tube keep later labs surprising.'],
  ['👾', 'Boss levels', 'Every 10th level, a grumpy mixture dares you to sort it, for a gem prize.'],
  ['💡', 'Help when stuck', 'Undo, hints and an extra half tube, so a tricky board never ends your run.'],
  ['🧴', 'Elixirs', 'Finish a tube, sort the whole board or freeze the fuse. Earn gems by playing and trade them in the Shop.'],
  ['💥', 'A proper KA-BOOM', 'Let the fuse run out and watch the lab go up in an anime explosion.'],
  ['🎓', 'Learn as you play', 'The professor shows you around on level 1, and new tools unlock along the way.'],
  ['📅', 'Something new daily', 'A puzzle that is the same for everyone, three quests that pay gems, and a streak to keep.'],
  ['🎨', 'Make it yours', 'Unlock worlds with your stars, each with its own glass and juice colours.'],
  ['🏆', '26 achievements', 'Collect badges, earn points and raise your player level.'],
  ['🗺️', 'A map worth climbing', 'Eight painted labs, each with a story panel waiting halfway up.'],
  ['👁️', 'Colour symbols', 'Switch on a shape for every colour, great for colour-blind players.'],
  ['🌍', '22 languages', 'The game follows your phone, or pick your own language in Settings.'],
  ['📴', 'Plays offline', 'No account and no sign-in. Your progress is saved on your phone.'],
]

function Section({ id, title, sub, children }: { id?: string; title: string; sub?: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-4 px-5 py-12 text-center">
      <h2 className="mb-1.5 text-[clamp(30px,5vw,42px)] font-bold leading-tight">{title}</h2>
      {sub && <p className="mx-auto mb-7 max-w-xl text-lilac">{sub}</p>}
      {children}
    </section>
  )
}

export function Home() {
  return (
    <div className="relative overflow-x-clip">
      {/* rising bubbles */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {BUBBLES.map(([x, s, t, d, w], i) => (
          <i
            key={i}
            className="absolute -bottom-10 rounded-full border-2 border-white/25 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,.35),rgba(255,255,255,.04)_60%)] animate-[rise_linear_infinite]"
            style={{ left: `${x}%`, width: s, height: s, animationDuration: `${t}s`, animationDelay: `${d}s`, '--w': `${w}px` } as CSSProperties}
          />
        ))}
      </div>

      {/* hero */}
      <section className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 pb-10 pt-2 text-center md:grid-cols-[1.1fr_.9fr] md:text-left">
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-[40vw] -top-64 -z-10 h-[1200px] animate-[spin-slow_120s_linear_infinite] opacity-50 [background:repeating-conic-gradient(from_0deg_at_50%_50%,rgba(255,255,255,.05)_0deg_9deg,transparent_9deg_18deg)] [mask-image:radial-gradient(circle_at_50%_50%,#000_0_25%,transparent_60%)]"
        />
        <div className="min-w-0">
          <Badge className="juicy mb-2.5 h-auto rounded-full bg-sun px-3.5 py-1 font-heading text-[15px] font-bold text-ink">{SITE.playStatus}</Badge>
          <Link to="/whats-new" className="mb-5 block font-heading font-semibold text-[#e6e3ff] underline decoration-sun decoration-2 underline-offset-4 hover:text-white">New in {LATEST.version}: {LATEST.title}</Link>
          <Wordmark />
          <p className="mx-auto my-6 max-w-lg text-[19px] text-[#e6e3ff] md:mx-0">
            The professor has rushed off to a big meeting and left Pip, the brand-new intern, in charge of the lab. Sort every bubbling potion into its
            own tube before the fuse runs out, or it all goes <strong className="whitespace-nowrap">KA-BOOM!</strong>
          </p>
          <div className="flex flex-wrap justify-center gap-3.5 md:justify-start">
            <Button asChild variant="mint" size="chunky"><a href="#labs"><FlaskConical /> Explore the labs</a></Button>
            <Button asChild variant="sun" size="chunky"><Link to="/how-to-play"><BookOpen /> How to play</Link></Button>
          </div>
        </div>
        <div className="min-w-0">
          <Slideshow items={GAMEPLAY} label="Gameplay screenshots" itemClass="basis-[240px]" render={(s) => (
            <figure className="m-0 text-center">
              <PhoneFrame src={asset(s.src)} alt={s.alt} />
              <figcaption className="mt-3 font-heading text-[17px] font-semibold text-[#e6e3ff]">{s.caption}</figcaption>
            </figure>
          )} />
        </div>
      </section>

      {/* stats */}
      <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3.5 px-5 sm:grid-cols-4">
        {STATS.map(([n, label, color]) => (
          <Card key={label} className="juicy-deep items-center gap-0 rounded-[18px] py-3.5 ring-0">
            <b className="font-heading text-4xl leading-tight" style={{ color }}>{n}</b>
            <span className="text-[15px] text-muted-foreground">{label}</span>
          </Card>
        ))}
      </div>

      <Section title="Easy to learn, hard to master" sub="Three steps. Two hundred ways to get them wrong.">
        <div className="grid gap-8 text-left md:grid-cols-3 md:gap-5">
          {STEPS.map(([ico, title, text, c], i) => (
            <Card key={title} className="juicy-deep relative overflow-visible rounded-[22px] px-5 pb-5 pt-7 ring-0">
              <span className="juicy absolute -top-5 left-4 grid size-10 place-items-center rounded-full font-heading text-xl font-bold text-ink" style={{ background: c }}>{i + 1}</span>
              <span aria-hidden className="absolute right-4 top-3 text-3xl">{ico}</span>
              <h3 className="text-[22px] font-bold">{title}</h3>
              <p className="m-0 text-base text-muted-foreground">{text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="labs" title="Eight labs to explore" sub="Every lab has its own look and its own trick. Collect 45 of a lab's 75 stars to clear the clouds and open the next one.">
        <Slideshow items={LABS} label="The eight labs" delay={3800} itemClass="basis-[300px]" render={(lab, _a, i) => (
          <figure className="juicy-deep relative m-0 h-[460px] overflow-hidden rounded-[26px] text-left" style={{ background: lab.bg }}>
            <img src={asset(lab.src)} alt={`${lab.name} level map`} loading="lazy" className="absolute inset-0 size-full object-cover object-[50%_62%]" />
            <figcaption className="absolute inset-x-0 bottom-0 grid gap-0.5 px-4.5 pb-4 pt-16 text-white" style={{ background: `linear-gradient(transparent, color-mix(in srgb, ${lab.bg} 70%, #000) 55%)` }}>
              <span className="justify-self-start rounded-full border-2 border-ink px-2.5 font-heading text-[13px] font-bold uppercase tracking-wide text-ink" style={{ background: lab.color }}>Lab {i + 1}</span>
              <strong className="font-heading text-[26px]">{lab.name}</strong>
              <span className="font-heading text-[15px] font-semibold" style={{ color: lab.color }}>Levels {lab.levels}</span>
              <span className="text-sm leading-snug text-[#e8e6ff]">{lab.note}</span>
            </figcaption>
          </figure>
        )} />
      </Section>

      <Section title="A manhwa story" sub="Meet Prof. Fizzwick and Pip, and find out why the lab is about to blow.">
        <Slideshow items={COMIC} label="Story comic panels" delay={5200} itemClass="basis-[min(360px,78vw)]" render={(s, _a, i) => (
          <figure className="m-0 text-center">
            <div className={`overflow-hidden rounded-[10px] border-4 border-ink bg-white shadow-[0_8px_0_#0b0b19] ${i % 2 ? 'rotate-1' : '-rotate-1'}`}>
              <img src={asset(s.src)} alt={s.alt} loading="lazy" className="block w-full" />
            </div>
            <figcaption className="mt-4 inline-block rounded-md border-2 border-ink bg-paper px-3.5 py-1.5 font-heading font-semibold text-ink">{s.caption}</figcaption>
          </figure>
        )} />
      </Section>

      <Section title="Why you'll love it">
        <div className="mt-6 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(([ico, title, text]) => (
            <Card key={title} className="juicy-deep gap-1 rounded-[18px] px-4.5 py-4 ring-0 transition-transform hover:-translate-y-1 hover:-rotate-[0.4deg]">
              <h3 className="text-xl font-bold"><span aria-hidden>{ico}</span> {title}</h3>
              <p className="m-0 text-[15px] text-muted-foreground">{text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <section className="mx-auto max-w-3xl px-5 pb-6">
        <div className="juicy-deep rounded-[28px] bg-[linear-gradient(135deg,#5b4bd6,#9b4bd6_60%,#d64b9b)] px-6 py-8 text-center">
          <h2 className="mb-1.5 text-[32px] font-bold">The lab opens soon</h2>
          <p className="mx-auto mb-5 max-w-md text-[#f3eaff]">Lab Mix is coming to Google Play. Questions or ideas before launch? We'd love to hear them.</p>
          <Button asChild variant="sun" size="chunky"><Link to="/support"><Mail /> Get in touch</Link></Button>
        </div>
        <Card className="juicy-deep mt-7 block rounded-[18px] px-5 py-4 text-left text-base ring-0">
          <CardContent className="p-0">
            <strong>Free to play.</strong> Lab Mix shows small banner ads and offers optional videos you can choose to watch for an extra undo, hint, tube or moves.
            Gems, a starter pack and removing the banners can be bought; all of them are optional. See the <Link to="/privacy" className="font-medium text-[#3b6fd8] underline">privacy policy</Link> and the <Link to="/terms" className="font-medium text-[#3b6fd8] underline">terms of use</Link>.
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
