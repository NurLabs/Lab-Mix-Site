import { CAPACITY, isFinished, type Tube } from './rules'
import { JUICE } from './juice'
import './tube.css'

/** A glass tube with its layers. Layers rise and drain with CSS; a finished tube gets a cork. */
export function TubeGlass({ tube }: { tube: Tube }) {
  return (
    <span className="tube" data-corked={isFinished(tube) || undefined}>
      <span className="tube-cork" />
      <span className="tube-glass">
        {Array.from({ length: CAPACITY }, (_, i) => (
          <span key={i} className="tube-layer" data-full={i < tube.length || undefined} style={i < tube.length ? { backgroundColor: JUICE[tube[i]].color } : undefined} />
        ))}
      </span>
    </span>
  )
}
