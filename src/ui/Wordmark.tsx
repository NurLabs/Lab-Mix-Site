const LETTERS = [
  ['L', '#ff6b8b'], ['a', '#ffa83a'], ['b', '#ffd84a'], [' ', ''], ['M', '#64b5ff'], ['i', '#c38bff'], ['x', '#5ee39a'],
] as const

/** The rainbow "Lab Mix" logotype with an ink outline and a gentle bob. */
export function Wordmark({ as: Tag = 'h1' }: { as?: 'h1' | 'div' }) {
  return (
    <div>
      <Tag aria-label="Lab Mix" className="m-0 whitespace-nowrap font-heading text-[clamp(56px,11vw,104px)] font-bold leading-[0.95] tracking-wide">
        {LETTERS.map(([ch, color], i) =>
          ch === ' ' ? (
            <span key={i} className="inline-block w-[0.28em]" />
          ) : (
            <span key={i} aria-hidden className="ink-outline inline-block animate-[bob_3.2s_ease-in-out_infinite]" style={{ color, animationDelay: `${i * 0.1}s` }}>
              {ch}
            </span>
          ),
        )}
      </Tag>
      <div className="juicy mt-4 inline-block rounded-full bg-sun px-5 py-1 font-heading text-[clamp(14px,2.4vw,19px)] font-bold tracking-[2px] text-ink">
        COLOR SORT EXPERIMENT
      </div>
    </div>
  )
}
