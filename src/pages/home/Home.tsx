import { LabGallery } from '@/features/labs/LabGallery'
import { WorldPicker } from '@/features/worlds/WorldPicker'
import { Daily } from './Daily'
import { Extras } from './Extras'
import { Finale } from './Finale'
import { Help } from './Help'
import { Hero } from './Hero'
import { PlayNow } from './PlayNow'
import { Story } from './Story'
import { Trophies } from './Trophies'
import { Twists } from './Twists'

export function Home() {
  return (
    <>
      <Hero />
      <PlayNow />
      <section id="labs" className="scroll-mt-4 pt-24">
        <div className="wrap mb-8">
          <h2 className="headline">200 levels in eight painted labs</h2>
          <p className="mt-3 max-w-xl text-lg text-haze">Each lab adds a new way to go wrong. Earn 45 of a lab's 75 stars and clear its last level to open the next one.</p>
        </div>
        <LabGallery />
      </section>
      <Twists />
      <Help />
      <Daily />
      <Story />
      <section className="wrap py-24">
        <h2 className="headline">Spend stars on new worlds</h2>
        <p className="mb-8 mt-3 max-w-xl text-lg text-haze">Ten worlds, each with its own backdrop, glass and juice. Mix pieces from the ones you own. Spending stars never closes a lab.</p>
        <WorldPicker />
      </section>
      <Trophies />
      <Extras />
      <Finale />
    </>
  )
}
