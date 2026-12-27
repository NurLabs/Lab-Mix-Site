import { useReducer } from 'react'
import { BOARDS, isFinished, isSolved, pour, type Board } from './rules'

type State = {
  level: number
  board: Board
  history: Board[]
  held: number | null
  /** The last tap, for the animation: a pour, or a pour that isn't allowed. */
  last: { kind: 'pour' | 'wrong'; from: number; to: number; id: number } | null
}
type Action = { type: 'tap'; tube: number } | { type: 'undo' } | { type: 'open'; level: number }

const open = (level: number): State => ({ level, board: BOARDS[level], history: [], held: null, last: null })

function tap(state: State, tube: number): State {
  const { board, held, last } = state
  if (held === null) return board[tube].length && !isFinished(board[tube]) ? { ...state, held: tube } : state
  if (held === tube) return { ...state, held: null }
  const next = pour(board, held, tube)
  const event = { from: held, to: tube, id: (last?.id ?? 0) + 1 }
  if (!next) return { ...state, held: null, last: { kind: 'wrong', ...event } }
  return { ...state, board: next, history: [...state.history, board], held: null, last: { kind: 'pour', ...event } }
}

function reduce(state: State, action: Action): State {
  if (action.type === 'open') return open(action.level)
  if (action.type === 'tap') return tap(state, action.tube)
  const before = state.history.at(-1)
  return before ? { ...state, board: before, history: state.history.slice(0, -1), held: null, last: null } : state
}

export function useDemo() {
  const [state, dispatch] = useReducer(reduce, 0, open)
  return {
    ...state,
    solved: isSolved(state.board),
    tap: (tube: number) => dispatch({ type: 'tap', tube }),
    undo: () => dispatch({ type: 'undo' }),
    restart: () => dispatch({ type: 'open', level: state.level }),
    next: () => dispatch({ type: 'open', level: (state.level + 1) % BOARDS.length }),
  }
}
