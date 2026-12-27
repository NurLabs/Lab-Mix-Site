import { CAPACITY } from './rules'

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** The moving part of a tube's button. */
const glassOf = (button: HTMLElement) => button.firstElementChild as HTMLElement

/** Carries a tube over its target, tips it, and brings it back. Taps keep working meanwhile. */
export function animatePour(source: HTMLElement, target: HTMLElement) {
  if (calm()) return
  const a = source.getBoundingClientRect()
  const b = target.getBoundingClientRect()
  const side = b.left >= a.left ? 1 : -1
  const angle = (side * 62 * Math.PI) / 180
  // Where the middle of the tube has to be so that its tipped mouth hangs just above the target.
  const dx = b.left + b.width / 2 - (Math.sin(angle) * a.height) / 2 - (a.left + a.width / 2)
  const dy = b.top - a.height / CAPACITY + (Math.cos(angle) * a.height) / 2 - (a.top + a.height / 2)
  const over = `translate(${dx}px, ${dy}px) rotate(${angle}rad)`
  const glass = glassOf(source)
  glass.style.zIndex = '10'
  const flight = glass.animate(
    [{ transform: 'translateY(-14px)' }, { transform: over, offset: 0.36 }, { transform: over, offset: 0.66 }, { transform: 'none' }],
    { duration: 760, easing: 'ease-in-out' },
  )
  flight.onfinish = flight.oncancel = () => { glass.style.zIndex = '' }
}

export function animateWrong(tube: HTMLElement) {
  if (calm()) return
  glassOf(tube).animate([0, -5, 5, -3, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 220 })
}
