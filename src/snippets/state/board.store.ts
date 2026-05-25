// Vue 3: store compartido con Pinia (patron estandar para estado global).
// state = datos, getters = derivados, actions = mutaciones.
import { defineStore } from 'pinia';

interface Card {
  id: string;
  title: string;
}

export const useBoardStore = defineStore('board', {
  state: () => ({
    cards: [] as Card[],
  }),
  getters: {
    count: (state) => state.cards.length,
  },
  actions: {
    add(title: string) {
      this.cards.push({ id: crypto.randomUUID(), title });
    },
    remove(id: string) {
      this.cards = this.cards.filter((c) => c.id !== id);
    },
  },
});

// Uso en un componente:
//   const board = useBoardStore();
//   board.add('Nueva tarjeta');   // en template: v-for="c in board.cards"
