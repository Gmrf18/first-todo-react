// React: estado compartido con useReducer + Context.
// El reducer es una funcion pura; los componentes despachan acciones.
import { createContext, useContext, useReducer } from 'react';

type Action =
  | { type: 'ADD'; title: string }
  | { type: 'REMOVE'; id: string };

function reducer(state: Card[], action: Action): Card[] {
  switch (action.type) {
    case 'ADD':
      return [...state, { id: crypto.randomUUID(), title: action.title }];
    case 'REMOVE':
      return state.filter((c) => c.id !== action.id);
  }
}

const BoardContext = createContext<{
  cards: Card[];
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function BoardProvider({ children }: { children: React.ReactNode }) {
  const [cards, dispatch] = useReducer(reducer, []);
  return (
    <BoardContext.Provider value={{ cards, dispatch }}>
      {children}
    </BoardContext.Provider>
  );
}

export const useBoard = () => useContext(BoardContext)!;
