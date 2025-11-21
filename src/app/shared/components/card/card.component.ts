import { Component, input, output, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Card } from '../../../core/models/card.model';
import { CardColorPipe } from '../../pipes/card-color.pipe';
import { cardFlipAnimation } from '../../animations/card.animations';

@Component({
  selector: 'app-card',
  imports: [CommonModule, CardColorPipe],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
  animations: [cardFlipAnimation],
})
export class CardComponent {
  card = input.required<Card>();
  faceUp = input<boolean>(false);
  clickable = input<boolean>(false);

  cardClicked = output<void>();

  readonly colorClass = computed(() =>
    this.card().color === 'red' ? 'text-red-600' : 'text-gray-900'
  );

  onClick(): void {
    if (this.clickable()) {
      this.cardClicked.emit();
    }
  }
}
