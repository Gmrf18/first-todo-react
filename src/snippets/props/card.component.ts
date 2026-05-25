// Angular: las props entran con @Input() (o la funcion input() en signals)
// y los eventos salen con @Output() EventEmitter.
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  template: `
    <li class="card">
      <span>{{ title }}</span>
      <button (click)="remove.emit()">x</button>
    </li>
  `,
})
export class CardComponent {
  @Input({ required: true }) title!: string;
  @Output() remove = new EventEmitter<void>();
}

// Uso por el padre (template):
// <app-card [title]="card.title" (remove)="onRemove(card.id)" />
