import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'

/** A plain <details>: works without JavaScript, and a link to something inside opens it. */
export function Fold({ head, open, children }: { head: ReactNode; open?: boolean; children: ReactNode }) {
  return (
    <details open={open} className="group border-b-2 border-ink/15">
      <summary className="flex cursor-pointer list-none items-center gap-4 py-4 hover:text-[#5a2fb8] [&::-webkit-details-marker]:hidden">
        <div className="min-w-0 flex-1">{head}</div>
        <ChevronDown aria-hidden className="size-6 shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <div className="pb-6">{children}</div>
    </details>
  )
}
