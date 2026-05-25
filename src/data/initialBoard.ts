import type { Board } from '../types/board';

// Estado inicial del tablero. En una app real vendria de una API.
export const initialBoard: Board = [
  {
    id: 'todo',
    title: 'Por hacer',
    cards: [
      { id: 'c1', title: 'Aprender islands de Astro' },
      { id: 'c2', title: 'Comparar props en React/Angular/Vue' },
    ],
  },
  {
    id: 'doing',
    title: 'En progreso',
    cards: [{ id: 'c3', title: 'Implementar el reducer del tablero' }],
  },
  {
    id: 'done',
    title: 'Hecho',
    cards: [{ id: 'c4', title: 'Configurar el proyecto Astro' }],
  },
];
