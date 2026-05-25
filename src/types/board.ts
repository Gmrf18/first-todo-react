// Modelo de dominio del tablero tipo Trello.
// Estos tipos se comparten entre el store y los componentes.

export interface Card {
  id: string;
  title: string;
}

export interface Column {
  id: string;
  title: string;
  cards: Card[];
}

export type Board = Column[];

// Acciones que el reducer sabe manejar (manejo de estado centralizado).
export type BoardAction =
  | { type: 'ADD_CARD'; columnId: string; title: string }
  | { type: 'REMOVE_CARD'; columnId: string; cardId: string }
  | { type: 'MOVE_CARD'; cardId: string; fromColumnId: string; toColumnId: string };
