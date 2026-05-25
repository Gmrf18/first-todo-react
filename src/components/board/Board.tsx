import { BoardProvider, useBoard } from '../../store/boardStore';
import Column from './Column';
import './board.css';

// Lee el estado global del store y renderiza una columna por cada lista.
function BoardView() {
  const { board } = useBoard();
  return (
    <div className="board">
      {board.map((column) => (
        <Column key={column.id} column={column} columns={board} />
      ))}
    </div>
  );
}

// Componente raiz de la island: envuelve la vista con el provider de estado.
// Este es el componente que se hidrata en el cliente (client:load).
export default function Board() {
  return (
    <BoardProvider>
      <BoardView />
    </BoardProvider>
  );
}
