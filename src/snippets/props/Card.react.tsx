// React: las props son los argumentos de la funcion del componente.
// El tipado se hace con una interface; el padre pasa los valores como atributos.
interface CardProps {
  title: string;
  onRemove: () => void;
}

export function Card({ title, onRemove }: CardProps) {
  return (
    <li className="card">
      <span>{title}</span>
      <button onClick={onRemove}>x</button>
    </li>
  );
}

// Uso por el padre:
// <Card title="Aprender Astro" onRemove={() => remove(card.id)} />
