// Every board of the playable demo must be solvable.
import { BOARDS, isSolved, pour, type Board } from '../src/features/demo/rules.ts'

function fewestPours(start: Board): number {
  const key = (b: Board) => b.map((t) => t.join('')).sort().join('|')
  const seen = new Set([key(start)])
  for (let step = 0, boards = [start]; boards.length; step++) {
    if (boards.some(isSolved)) return step
    const next: Board[] = []
    for (const board of boards)
      for (const from of board.keys())
        for (const to of board.keys()) {
          const after = pour(board, from, to)
          if (!after || seen.has(key(after))) continue
          seen.add(key(after))
          next.push(after)
        }
    boards = next
  }
  return -1
}

BOARDS.forEach((board, i) => {
  const pours = fewestPours(board)
  if (pours < 0) throw new Error(`Demo board ${i + 1} can't be solved`)
  console.log(`demo board ${i + 1}: solvable in ${pours} pours`)
})
