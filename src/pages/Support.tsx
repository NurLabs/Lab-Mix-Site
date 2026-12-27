import { FAQ } from '@/content/faq'
import { DocPage } from '@/ui/DocPage'
import { EmailButton } from '@/ui/EmailButton'
import { Fold } from '@/ui/Fold'

const Contact = () => (
  <>
    <h2 className="font-display text-2xl font-bold">Write to us</h2>
    <p className="mb-5 mt-2">Tell us what happened and on which level. In the game, <b>Settings → Feedback</b> adds your app version for you.</p>
    <EmailButton />
    <p className="mt-5">We usually reply within a few days.</p>
  </>
)

export function Support() {
  return (
    <DocPage art="stuck" title="Support" subtitle="Stuck, found a bug, or have an idea? Start here." aside={<Contact />}>
      {FAQ.map((f) => (
        <Fold key={f.q} head={<h2 className="font-display text-xl font-semibold">{f.q}</h2>}><p>{f.a}</p></Fold>
      ))}
    </DocPage>
  )
}
