import { RELEASES, type Release } from '@/content/releases'
import { Contents } from '@/ui/Contents'
import { DocPage } from '@/ui/DocPage'
import { Fold } from '@/ui/Fold'

const GROUPS = [
  { key: 'added', label: 'New' },
  { key: 'improved', label: 'Better' },
  { key: 'fixed', label: 'Fixed' },
] as const

function Version({ release, open }: { release: Release; open: boolean }) {
  return (
    <Fold
      open={open}
      head={
        <>
          <p className="font-semibold text-[#5a2fb8]">Version {release.version}, {release.date}</p>
          <h2 className="font-display text-2xl font-bold leading-tight sm:text-3xl">{release.title}</h2>
        </>
      }
    >
      {/* The id sits inside, so a link to #v1.0.2 opens that version. */}
      <div id={`v${release.version}`} className="scroll-mt-32">
        <p className="text-lg">{release.intro}</p>
        {GROUPS.map(({ key, label }) => release[key] && (
          <section key={key} className="mt-5">
            <h3 className="font-display text-xl font-bold">{label}</h3>
            <ul className="mt-1 list-disc pl-6">
              {release[key].map((item) => <li key={item} className="my-1.5">{item}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </Fold>
  )
}

export function WhatsNew() {
  return (
    <DocPage art="prof" focus="50% 20%" title="What's new" subtitle="Every version of Lab Mix, newest first." aside={<Contents links={RELEASES.map((r) => ({ id: `v${r.version}`, label: `${r.version}: ${r.title}` }))} />}>
      {RELEASES.map((r, i) => <Version key={r.version} release={r} open={i === 0} />)}
    </DocPage>
  )
}
