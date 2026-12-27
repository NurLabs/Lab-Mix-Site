import { SITE } from '@/config/site'
import source from '@/content/terms.md?raw'
import { MarkdownContents } from '@/ui/Contents'
import { DocPage } from '@/ui/DocPage'
import { Prose } from '@/ui/Markdown'

export function Terms() {
  return (
    <DocPage art="phone" focus="50% 60%" title="Terms of use" subtitle="The rules for using Lab Mix, in plain words." aside={<MarkdownContents source={source} />}>
      <p className="font-semibold">Effective date: {SITE.termsUpdated}</p>
      <Prose source={source} />
    </DocPage>
  )
}
