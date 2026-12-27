import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Mail } from 'lucide-react'
import { Page } from '@/components/Page'
import { Button } from '@/components/ui/button'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { SITE } from '@/data/site'

const FAQ: { q: string; a: ReactNode }[] = [
  { q: "I don't hear any sounds", a: <>Check <b>Settings → Sound effects</b> in the game and turn up your phone's <b>media</b> volume (not the ringer volume).</> },
  { q: "I don't feel vibration", a: <>Check <b>Settings → Vibration</b> in the game, and make sure vibration isn't turned off for the whole phone. Also update to the latest version: 1.0.2 fixed vibration on many phones.</> },
  { q: 'I lost my progress', a: <>Progress is saved on your phone, and we don't keep a copy, so we can't restore it. If you made a <b>save file</b>, open it in <b>Settings → Save file</b>. If Android backup was on, reinstalling the game may bring it back from your own Google backup.</> },
  { q: 'How do I delete my data?', a: <>Uninstall the game, or go to <i>Android Settings → Apps → Lab Mix → Storage → Clear data</i>. We don't store any of your data ourselves. See the <Link className="text-[#3b6fd8] underline" to="/privacy">privacy policy</Link>.</> },
  { q: 'The game is slow on my phone', a: <>Update to the latest version, which is lighter and adjusts itself on slower phones. You can also turn off <b>Settings → Visual effects</b>. Still slow? Email us your phone's model.</> },
  { q: 'How do I change the language?', a: <>Open <b>Settings → Language</b> in the game and pick one of 22, or keep <b>Same as phone</b>. Yours isn't there, or a translation reads oddly? Email us.</> },
  { q: 'Why is a button locked?', a: <>Some things unlock as you play: <b>Undo</b> at level 2, <b>Trophies</b> at 5, <b>Daily Experiment</b> at 10, <b>Customize</b> at 15 and <b>Hint</b> at 20. Tap a locked button to see its level.</> },
  { q: 'How do I update the game?', a: <>When Google Play has a newer version for your phone, the game tells you on the home screen: tap <b>Update</b>. You can also update from the game's page on Google Play. Your progress stays.</> },
  { q: 'How do I get new worlds?', a: <>Reach level 15, open the <b>Shop</b> on the home screen, pick the <b>Customize</b> tab, tap a world and unlock them with the stars you earn. Spending stars there doesn't lower your stars on the map.</> },
  { q: 'How do I stop personalised ads?', a: <>In <i>Android Settings → Google → Ads</i> (or <i>Privacy → Ads</i>) you can delete your advertising ID or opt out of personalised ads.</> },
  { q: 'How do I unlock the next lab?', a: <>Collect 45 of the 75 stars in the current lab (60%) and clear its last level. Replay any level from the map to improve its stars. See <Link className="text-[#3b6fd8] underline" to="/how-to-play#labs-and-the-level-map">How to play</Link>.</> },
  { q: 'The lab keeps going KA-BOOM!', a: <>Keep one tube empty for as long as you can, and build on colours that already have two or three layers together. <b>Undo</b> rewinds up to 5 pours and <b>Hint</b> shows a good next move. After a KA-BOOM, <b>Continue</b> keeps your board with extra time.</> },
]

export function Support() {
  return (
    <Page emoji="💬" hue="#5aa9ff" title="Support" subtitle="Stuck, found a bug, or have an idea? We're here to help.">
      <div className="juicy my-5 flex flex-wrap items-center justify-between gap-4 rounded-[20px] bg-[linear-gradient(135deg,#5aa9ff,#8d6bff)] p-5 text-white">
        <p className="m-0 max-w-md text-base">
          <b className="block font-heading text-[22px]">Email us</b>
          Tell us what happened and which level you were on. In the game, <b>Settings → Feedback</b> fills in your app version for you. We usually reply within a few days.
        </p>
        <Button asChild variant="sun" size="chunky"><a href={`mailto:${SITE.email}`}><Mail /> {SITE.email}</a></Button>
      </div>
      <h2 className="mt-8 mb-3 flex items-center gap-2.5 text-[26px] font-bold">
        <span aria-hidden className="h-6 w-2.5 rounded-md border-2 border-ink bg-sky" /> Common questions
      </h2>
      <Accordion type="single" collapsible className="flex flex-col gap-3">
        {FAQ.map((f) => (
          <AccordionItem key={f.q} value={f.q} className="juicy overflow-hidden rounded-2xl border-b-[3px]! bg-white last:border-b-[3px]">
            <AccordionTrigger className="px-4 py-3.5 font-heading text-lg font-semibold hover:no-underline data-[state=open]:bg-paper">{f.q}</AccordionTrigger>
            <AccordionContent className="px-4 pt-3 text-base leading-relaxed">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Page>
  )
}
