import source from '@/content/terms.md?raw'
import { Page } from '@/components/Page'
import { Prose } from '@/components/Markdown'
import { SITE } from '@/data/site'

export function Terms() {
  return (
    <Page emoji="📜" hue="#ff9a5c" title="Terms of use" subtitle="The rules for using Lab Mix, in plain words.">
      <p className="mt-3 inline-block self-start rounded-full bg-paper px-3 py-1 text-sm text-muted-foreground">Effective date: {SITE.termsUpdated}</p>
      <Prose source={source} />
    </Page>
  )
}
