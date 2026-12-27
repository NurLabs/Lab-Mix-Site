import { useEffect, useRef } from 'react'
import { ArrowRight, RotateCcw, Undo2 } from 'lucide-react'
import { animatePour, animateWrong } from './animate'
import { JUICE } from './juice'
import { BOARDS, type Tube } from './rules'
import { TubeGlass } from './TubeGlass'
import { useDemo } from './useDemo'

const describe = (tube: Tube) => (tube.length ? `${tube.map((c) => JUICE[c].name).reverse().join(', ')}, from the top` : 'empty')

/** Three small boards to play in the browser. */
export function Demo() {
  const game = useDemo()
  const tubes = useRef<(HTMLButtonElement | null)[]>([])
  const { last } = game

  useEffect(() => {
    const from = last && tubes.current[last.from]
    const to = last && tubes.current[last.to]
    if (!from || !to) return
    if (last.kind === 'pour') animatePour(from, to)
    else animateWrong(to)
  }, [last])

  return (
    <div>
      <div key={game.level} className="flex flex-wrap justify-center gap-x-[clamp(0.4rem,2vw,1.4rem)] gap-y-10 pt-6 [--tube-w:clamp(2.5rem,11vw,3.9rem)]">
        {game.board.map((tube, i) => (
          <button
            key={i}
            ref={(el) => { tubes.current[i] = el }}
            type="button"
            onClick={() => game.tap(i)}
            aria-pressed={game.held === i}
            aria-label={`Tube ${i + 1}: ${describe(tube)}`}
            className="group cursor-pointer touch-manipulation rounded-b-full px-1"
          >
            {/* Only the glass moves, and it lets taps through: the button stays where the player expects it. */}
            <span className="pointer-events-none relative block transition-transform duration-150 group-aria-pressed:-translate-y-3.5"><TubeGlass tube={tube} /></span>
          </button>
        ))}
      </div>
      <div className="mt-8 flex min-h-16 flex-wrap items-center justify-center gap-4">
        {game.solved ? (
          <button type="button" onClick={game.next} className="chunky">
            {game.level + 1 < BOARDS.length ? 'Next board' : 'Play again'} <ArrowRight aria-hidden className="size-5" />
          </button>
        ) : (
          <>
            <button type="button" onClick={game.undo} disabled={!game.history.length} className="chunky chunky-dark"><Undo2 aria-hidden className="size-5" /> Undo</button>
            <button type="button" onClick={game.restart} disabled={!game.history.length} className="chunky chunky-dark"><RotateCcw aria-hidden className="size-5" /> Restart</button>
          </>
        )}
      </div>
      <p aria-live="polite" className="mt-3 text-center font-display text-lg font-semibold">
        {game.solved ? `Sorted in ${game.history.length} pours!` : `Board ${game.level + 1} of ${BOARDS.length}`}
      </p>
    </div>
  )
}
