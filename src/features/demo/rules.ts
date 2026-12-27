/** The rules of the playable demo, without any UI. A tube is a list of colours, bottom first. */
export type Tube = readonly number[]
export type Board = readonly Tube[]

export const CAPACITY = 4

/** Easy, medium, tricky. scripts/check-demo.ts proves that each one can be solved. */
export const BOARDS: Board[] = [
  [[0, 2, 1, 1], [0, 0, 1, 2], [2, 0, 2, 1], [], []],
  [[1, 1, 1, 0], [3, 3, 2, 2], [1, 3, 2, 3], [0, 0, 2, 0], [], []],
  [[4, 1, 4, 0], [1, 1, 0, 3], [4, 0, 2, 2], [4, 2, 1, 3], [2, 3, 3, 0], [], []],
]

export const isFinished = (tube: Tube) => tube.length === CAPACITY && tube.every((c) => c === tube[0])
export const isSolved = (board: Board) => board.every((t) => !t.length || isFinished(t))

/** How many layers would move: all matching ones on top, as many as fit. 0 = not allowed. */
export function pourAmount(board: Board, from: number, to: number): number {
  const source = board[from]
  const target = board[to]
  const color = source.at(-1)
  if (from === to || color === undefined || isFinished(source)) return 0
  if (target.length && target.at(-1) !== color) return 0
  const other = source.findLastIndex((c) => c !== color)
  return Math.min(source.length - 1 - other, CAPACITY - target.length)
}

/** The board after a pour, or null when the pour isn't allowed. */
export function pour(board: Board, from: number, to: number): Board | null {
  const amount = pourAmount(board, from, to)
  if (!amount) return null
  const layers = board[from].slice(-amount)
  return board.map((t, i) => (i === from ? t.slice(0, -amount) : i === to ? [...t, ...layers] : t))
}
