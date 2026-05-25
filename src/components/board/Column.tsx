import type { Column as ColumnType, Board } from '../../types/board';
import Card from './Card';
import AddCardForm from './AddCardForm';

// Recibe la columna y el tablero completo via PROPS para poder
// ofrecer los botones de "mover a otra columna".
interface ColumnProps {
  column: ColumnType;
  columns: Board;
}

export default function Column({ column, columns }: ColumnProps) {
  return (
    <section className="column">
      <header className="column-header">
        <h2>{column.title}</h2>
        <span className="count">{column.cards.length}</span>
      </header>

      <ul className="card-list">
        {column.cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            columnId={column.id}
            columns={columns}
          />
        ))}
      </ul>

      <AddCardForm columnId={column.id} />
    </section>
  );
}
