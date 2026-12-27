const LETTERS = [['L', '#ff6b8b'], ['a', '#ffa83a'], ['b', '#ffd84a'], [' ', ''], ['M', '#64b5ff'], ['i', '#c38bff'], ['x', '#5ee39a']] as const

/** The game's rainbow logotype with its ink outline and yellow ribbon. */
export function Wordmark() {
  return (
    <h1 aria-label="Lab Mix: Color Sort Experiment" className="w-fit text-center font-display font-bold">
      <span aria-hidden className="block whitespace-pre text-[clamp(5rem,13vw,10rem)] leading-[0.9] [-webkit-text-stroke:0.13em_#14102b] [paint-order:stroke_fill] [text-shadow:0_0.07em_0_#14102b]">
        {LETTERS.map(([letter, color], i) => <span key={i} style={{ color }}>{letter}</span>)}
      </span>
      <span aria-hidden className="mt-4 inline-block rounded-full border-4 border-[#14102b] bg-sun px-5 py-0.5 text-[clamp(0.95rem,2vw,1.35rem)] tracking-[0.12em] text-ink">
        COLOR SORT EXPERIMENT
      </span>
    </h1>
  )
}
