import { ChevronDown } from 'lucide-react'
import { Page } from '@/components/Page'
import { RELEASES, type Release } from '@/data/releases'

const GROUPS = [
  { key: 'added', label: 'New', color: 'var(--color-mint)' },
  { key: 'improved', label: 'Better', color: 'var(--color-sky)' },
  { key: 'fixed', label: 'Fixed', color: 'var(--color-orange)' },
] as const

/** Versions listed on the page; the ones before them fold into "Older versions". */
const RECENT = 5

const FOLD = 'juicy overflow-hidden rounded-[20px] bg-white'
const FOLD_HEAD = 'flex cursor-pointer list-none items-center gap-3 px-5 py-4 hover:bg-paper [&::-webkit-details-marker]:hidden'
const Chevron = ({ className }: { className: string }) => (
  <ChevronDown aria-hidden className={`ml-auto size-6 shrink-0 text-ink transition-transform motion-reduce:transition-none ${className}`} />
)

/**
 * One version. A plain <details>: works without JavaScript, the browser skips laying out
 * closed ones, and a link to #v1.0.2 opens that version by itself.
 */
function ReleaseFold({ release, latest = false }: { release: Release; latest?: boolean }) {
  return (
    <details open={latest} className={`group/release ${FOLD}`}>
      <summary className={FOLD_HEAD}>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="rounded-full border-2 border-ink bg-[var(--hue)] px-3 font-heading text-lg font-bold text-ink">{release.version}</span>
            {latest && <span className="rounded-full border-2 border-ink bg-sun px-2.5 font-heading text-sm font-bold text-ink">Latest</span>}
            <span className="text-sm text-muted-foreground">{release.date}</span>
          </div>
          <h2 className="mt-2 mb-0 text-[22px] font-bold leading-tight">{release.title}</h2>
        </div>
        <Chevron className="group-open/release:rotate-180" />
      </summary>
      <div id={`v${release.version}`} className="scroll-mt-28 px-5 pb-5">
        <p className="m-0 text-muted-foreground">{release.intro}</p>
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
      </div>
    </details>
  )
}

export function WhatsNew() {
  const older = RELEASES.slice(RECENT)
  return (
    <Page emoji="🎉" hue="#ffd43b" title="What's new" subtitle="Every version of Lab Mix, newest first.">
      <div className="my-5 flex flex-col gap-4">
        {RELEASES.slice(0, RECENT).map((r, i) => <ReleaseFold key={r.version} release={r} latest={i === 0} />)}
        {older.length > 0 && (
          <details className="group/older">
            <summary className={`${FOLD} ${FOLD_HEAD} font-heading text-lg font-bold text-ink`}>
              Older versions ({older.length})
              <Chevron className="group-open/older:rotate-180" />
            </summary>
            <div className="mt-4 flex flex-col gap-4">
              {older.map((r) => <ReleaseFold key={r.version} release={r} />)}
            </div>
          </details>
        )}
      </div>
    </Page>
  )
}
