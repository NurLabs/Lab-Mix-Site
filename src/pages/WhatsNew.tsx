import { Page } from '@/components/Page'
import { RELEASES, type Release } from '@/data/releases'

const GROUPS = [
  { key: 'added', label: 'New', color: 'var(--color-mint)' },
  { key: 'improved', label: 'Better', color: 'var(--color-sky)' },
  { key: 'fixed', label: 'Fixed', color: 'var(--color-orange)' },
] as const

function ReleaseCard({ release, latest }: { release: Release; latest: boolean }) {
  return (
    <article id={`v${release.version}`} className="juicy scroll-mt-6 rounded-[20px] bg-white px-5 py-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <span className="rounded-full border-2 border-ink bg-[var(--hue)] px-3 font-heading text-lg font-bold text-ink">{release.version}</span>
        {latest && <span className="rounded-full border-2 border-ink bg-sun px-2.5 font-heading text-sm font-bold text-ink">Latest</span>}
        <span className="text-sm text-muted-foreground">{release.date}</span>
      </div>
      <h2 className="mt-3 text-[26px] font-bold leading-tight">{release.title}</h2>
      <p className="mt-1 mb-0 text-muted-foreground">{release.intro}</p>
      {GROUPS.map((g) => {
        const items = release[g.key]
        return items ? (
          <section key={g.key} className="mt-4">
            <h3 className="inline-block rounded-lg border-2 border-ink px-2.5 text-base font-bold text-ink" style={{ background: g.color }}>{g.label}</h3>
            <ul className="mt-2 mb-0 list-disc pl-6 text-[17px] leading-relaxed">
              {items.map((item) => <li key={item} className="my-1">{item}</li>)}
            </ul>
          </section>
        ) : null
      })}
    </article>
  )
}

export function WhatsNew() {
  return (
    <Page emoji="🎉" hue="#ffd43b" title="What's new" subtitle="Every version of Lab Mix, newest first.">
      <nav aria-label="Versions" className="my-5 flex flex-wrap gap-2">
        {RELEASES.map((r) => (
          <a key={r.version} href={`#v${r.version}`} className="rounded-full border-2 border-input bg-paper px-3 py-1 font-heading text-[15px] font-semibold text-ink no-underline hover:border-ink hover:bg-sun">
            {r.version}
          </a>
        ))}
      </nav>
      <div className="flex flex-col gap-6">
        {RELEASES.map((r, i) => <ReleaseCard key={r.version} release={r} latest={i === 0} />)}
      </div>
    </Page>
  )
}
