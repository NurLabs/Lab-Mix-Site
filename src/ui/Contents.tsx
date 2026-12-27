import GithubSlugger from 'github-slugger'

/** Links to the sections of a page. */
export function Contents({ links }: { links: { id: string; label: string }[] }) {
  return (
    <nav aria-label="On this page">
      <ul className="flex flex-wrap gap-x-5 gap-y-1.5 font-display font-semibold lg:flex-col">
        {links.map((l) => <li key={l.id}><a href={`#${l.id}`} className="hover:text-[#5a2fb8] hover:underline">{l.label}</a></li>)}
      </ul>
    </nav>
  )
}

/** The "## Heading" lines of a markdown text (same ids as rehype-slug makes). */
export function MarkdownContents({ source }: { source: string }) {
  const slugger = new GithubSlugger()
  const labels = source.split('\n').filter((l) => l.startsWith('## ')).map((l) => l.slice(3).trim())
  return <Contents links={labels.map((label) => ({ id: slugger.slug(label), label }))} />
}
