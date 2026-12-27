import Markdown from 'react-markdown'
import { Link } from 'react-router'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'

export const LINK = 'font-semibold text-[#5a2fb8] underline underline-offset-2 hover:text-ink'

/** Long text from src/content/*.md. Internal links ("/…") go through the router. */
export function Prose({ source }: { source: string }) {
  return (
    <div className="[&_li]:my-1.5 [&_p]:my-4 [&_strong]:font-extrabold [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6">
      <Markdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug]}
        components={{
          h2: ({ children, id }) => <h2 id={id} className="mb-3 mt-12 scroll-mt-6 font-display text-3xl font-bold leading-tight">{children}</h2>,
          h3: ({ children, id }) => <h3 id={id} className="mb-2 mt-8 scroll-mt-6 font-display text-xl font-bold">{children}</h3>,
          a: ({ href = '', children }) =>
            href.startsWith('/') ? <Link to={href} className={LINK}>{children}</Link> : <a href={href} className={LINK} rel="noreferrer">{children}</a>,
          table: ({ children }) => <div className="my-6 overflow-x-auto"><table className="w-full text-left text-base">{children}</table></div>,
          th: ({ children }) => <th className="border-b-2 border-ink py-2 pr-4 font-display text-lg font-bold">{children}</th>,
          td: ({ children }) => <td className="border-b border-ink/20 py-3 pr-4 align-top">{children}</td>,
          blockquote: ({ children }) => <blockquote className="border-2 border-ink bg-white px-5 text-lg first:mt-0">{children}</blockquote>,
          code: ({ children }) => <code className="rounded bg-ink/10 px-1.5 text-[0.9em]">{children}</code>,
        }}
      >
        {source}
      </Markdown>
    </div>
  )
}
