import {
  createContext,
  useContext,
  useReducer,
  type ReactNode,
} from 'react';
import type { Board, BoardAction } from '../types/board';
import { initialBoard } from '../data/initialBoard';

// Patron de manejo de estado en React: useReducer + Context.
// El reducer es una funcion pura: (estado, accion) -> nuevo estado.
function boardReducer(state: Board, action: BoardAction): Board {
  switch (action.type) {
    case 'ADD_CARD':
      return state.map((column) =>
        column.id === action.columnId
          ? {
              ...column,
              cards: [
                ...column.cards,
                { id: crypto.randomUUID(), title: action.title },
              ],
            }
          : column
      );

    case 'REMOVE_CARD':
      return state.map((column) =>
        column.id === action.columnId
          ? {
              ...column,
              cards: column.cards.filter((card) => card.id !== action.cardId),
            }
          : column
      );

    case 'MOVE_CARD': {
      const source = state.find((c) => c.id === action.fromColumnId);
      const moving = source?.cards.find((c) => c.id === action.cardId);
      if (!moving) return state;

      return state.map((column) => {
        if (column.id === action.fromColumnId) {
          return {
            ...column,
            cards: column.cards.filter((c) => c.id !== action.cardId),
          };
        }
        if (column.id === action.toColumnId) {
          return { ...column, cards: [...column.cards, moving] };
        }
        return column;
      });
    }

    default:
      return state;
  }
}

interface BoardContextValue {
  board: Board;
  dispatch: React.Dispatch<BoardAction>;
}

const BoardContext = createContext<BoardContextValue | null>(null);

export function BoardProvider({ children }: { children: ReactNode }) {
  const [board, dispatch] = useReducer(boardReducer, initialBoard);
  return (
    <BoardContext.Provider value={{ board, dispatch }}>
      {children}
    </BoardContext.Provider>
  );
}

// Hook personalizado: encapsula el acceso al contexto y valida el uso.
export function useBoard(): BoardContextValue {
  const ctx = useContext(BoardContext);
  if (!ctx) {
    throw new Error('useBoard debe usarse dentro de <BoardProvider>');
  }
  return ctx;
}
