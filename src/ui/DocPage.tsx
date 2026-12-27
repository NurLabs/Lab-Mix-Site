import type { CSSProperties, ReactNode } from 'react'
import { Card } from '@/components/ui/card'

/** Coloured page header (emoji badge + title) followed by the cream content card. */
export function Page({ emoji, hue, title, subtitle, children }: { emoji: string; hue: string; title: string; subtitle: string; children: ReactNode }) {
  return (
    <div style={{ '--hue': hue } as CSSProperties}>
      <div className="mx-auto max-w-3xl px-5 pb-7 pt-1 text-center">
        <span aria-hidden className="juicy-deep inline-grid size-[74px] -rotate-4 place-items-center rounded-[22px] bg-[var(--hue)] text-4xl">
          {emoji}
        </span>
        <h1 className="mt-4 mb-1 text-[clamp(32px,6vw,46px)] font-bold leading-tight">{title}</h1>
        <p className="mx-auto max-w-xl text-lilac">{subtitle}</p>
      </div>
      <Card className="juicy-deep mx-2.5 max-w-3xl gap-0 rounded-[22px] px-5 pb-8 pt-3 text-card-foreground ring-0 sm:mx-auto sm:px-9">
        {children}
      </Card>
    </div>
  )
}
