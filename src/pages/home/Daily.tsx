import { DAILY } from '@/content/features'
import { Phone } from '@/ui/Phone'
import { FeatureList } from './FeatureList'

export function Daily() {
  return (
    <section className="border-b-4 border-black bg-sun text-ink">
      <div className="wrap grid items-center gap-12 py-20 md:grid-cols-[18rem_minmax(0,1fr)] lg:gap-20">
        <Phone shot="daily" alt="The Daily page with today's puzzle, three quests and the gem jar" className="mx-auto w-full max-w-[18rem] max-md:order-last" />
        <div>
          <h2 className="headline mb-8">Something new every day</h2>
          <FeatureList items={DAILY} className="lg:grid-cols-2" />
        </div>
      </div>
    </section>
  )
}
