import { useState, type SyntheticEvent } from 'react';
import { useBoard } from '../../store/boardStore';

// Patron de ESTADO LOCAL: el input se controla con useState;
// al enviar, se despacha una accion al store global.
export default function AddCardForm({ columnId }: { columnId: string }) {
  const [title, setTitle] = useState('');
  const { dispatch } = useBoard();

  function handleSubmit(event: SyntheticEvent) {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    dispatch({ type: 'ADD_CARD', columnId, title: trimmed });
    setTitle('');
  }

  return (
    <form className="add-card" onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Nueva tarjeta..."
        aria-label="Titulo de la tarjeta"
      />
      <button type="submit">+</button>
    </form>
  );
}
