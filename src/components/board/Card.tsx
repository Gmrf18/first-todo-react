import type { Card as CardType, Column } from '../../types/board';
import { useBoard } from '../../store/boardStore';

// Patron de PROPS: el componente recibe datos del padre y no maneja estado propio.
interface CardProps {
  card: CardType;
  columnId: string;
  columns: Column[];
}

export default function Card({ card, columnId, columns }: CardProps) {
  const { dispatch } = useBoard();

  return (
    <li className="card">
      <span className="card-title">{card.title}</span>
      <div className="card-actions">
        {columns
          .filter((c) => c.id !== columnId)
          .map((target) => (
            <button
              key={target.id}
              title={`Mover a ${target.title}`}
              onClick={() =>
                dispatch({
                  type: 'MOVE_CARD',
                  cardId: card.id,
                  fromColumnId: columnId,
                  toColumnId: target.id,
                })
              }
            >
              {target.title}
            </button>
          ))}
        <button
          className="danger"
          title="Eliminar"
          onClick={() =>
            dispatch({ type: 'REMOVE_CARD', columnId, cardId: card.id })
          }
        >
          x
        </button>
      </div>
    </li>
  );
}
