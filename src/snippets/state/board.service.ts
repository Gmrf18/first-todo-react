// Angular: estado compartido con un servicio inyectable + signals.
// El servicio es singleton (providedIn: 'root') y expone signals de solo lectura.
import { Injectable, signal, computed } from '@angular/core';

interface Card {
  id: string;
  title: string;
}

@Injectable({ providedIn: 'root' })
export class BoardService {
  private readonly _cards = signal<Card[]>([]);

  // Lectura publica derivada (equivalente a un selector).
  readonly cards = this._cards.asReadonly();
  readonly count = computed(() => this._cards().length);

  add(title: string): void {
    this._cards.update((cards) => [
      ...cards,
      { id: crypto.randomUUID(), title },
    ]);
  }

  remove(id: string): void {
    this._cards.update((cards) => cards.filter((c) => c.id !== id));
  }
}

// Uso en un componente:
//   private board = inject(BoardService);
//   cards = this.board.cards;   // en template: @for (c of cards(); ...)
