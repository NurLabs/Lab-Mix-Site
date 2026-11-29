import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import GithubSlugger from 'github-slugger'
import { Link } from 'react-router'

/** Renders our content markdown with the Lab Mix look. Internal links ("/…") go through the router. */
export function Prose({ source }: { source: string }) {
  return (
    <div className="text-[17px] leading-relaxed text-card-foreground [&_p]:my-3 [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:my-1 [&_strong]:font-semibold">
      <Markdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug]}
        components={{
          h2: ({ children, id }) => (
            <h2 id={id} className="mt-10 mb-3 flex scroll-mt-6 items-center gap-2.5 text-[26px] font-bold leading-tight">
              <span aria-hidden className="h-6 w-2.5 shrink-0 rounded-md border-2 border-ink bg-[var(--hue,var(--color-sun))]" />
              {children}
            </h2>
          ),
          h3: ({ children, id }) => <h3 id={id} className="mt-6 mb-2 scroll-mt-6 text-xl font-bold">{children}</h3>,
          a: ({ href = '', children }) =>
            href.startsWith('/') ? (
              <Link to={href} className="font-medium text-[#3b6fd8] underline">{children}</Link>
            ) : (
              <a href={href} className="font-medium text-[#3b6fd8] underline" target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{children}</a>
            ),
          table: ({ children }) => (
            <div className="my-4 overflow-x-auto rounded-2xl border-2 border-input">
              <table className="w-full border-separate border-spacing-0 text-[15px]">{children}</table>
            </div>
          ),
          th: ({ children }) => <th className="border-b-2 border-input bg-paper px-3 py-2.5 text-left font-heading text-base font-semibold">{children}</th>,
          td: ({ children }) => <td className="border-b-2 border-[#efe5cf] px-3 py-2.5 align-top first:font-semibold">{children}</td>,
          blockquote: ({ children }) => (
            <blockquote className="juicy my-4 rounded-2xl bg-paper px-5 py-1 italic">{children}</blockquote>
          ),
          code: ({ children }) => <code className="rounded bg-[#f1e8d4] px-1.5 py-0.5 text-[0.9em]">{children}</code>,
        }}
      >
        {source}
      </Markdown>
    </div>
  )
}

/** "## Heading" lines → chips that jump to each section (same ids rehype-slug makes). */
export function TocChips({ source }: { source: string }) {
  const slugger = new GithubSlugger()
  const heads = source.split('\n').filter((l) => l.startsWith('## ')).map((l) => l.slice(3).trim())
  return (
    <nav aria-label="On this page" className="my-5 flex flex-wrap gap-2">
      {heads.map((h) => (
        <a key={h} href={`#${slugger.slug(h)}`} className="rounded-full border-2 border-input bg-paper px-3 py-1 font-heading text-[15px] font-semibold text-ink no-underline hover:border-ink hover:bg-sun">
          {h}
        </a>
      ))}
    </nav>
  )
}
