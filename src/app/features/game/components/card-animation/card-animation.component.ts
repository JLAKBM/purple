import { Component, input, output, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Card } from '../../../../core/models/card.model';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { PulseDirective } from '../../../../shared/directives/pulse.directive';
import { cardSlideIn } from '../../../../shared/animations/card.animations';

@Component({
  selector: 'app-card-animation',
  imports: [CommonModule, CardComponent, PulseDirective],
  templateUrl: './card-animation.component.html',
  styleUrl: './card-animation.component.scss',
  animations: [cardSlideIn],
})
export class CardAnimationComponent {
  cards = input<Card[]>([]);
  animating = input<boolean>(false);

  animationComplete = output<void>();

  revealedCardsSignal = signal<boolean[]>([]);

  readonly reversedCards = computed(() => {
    return [...this.cards()].reverse();
  });

  constructor() {
    effect(() => {
      const cards = this.cards();
      if (cards.length > 0) {
        // Initialiser toutes les cartes comme non révélées
        this.revealedCardsSignal.set(new Array(cards.length).fill(false));

        // Révéler automatiquement toutes les cartes sauf la dernière
        setTimeout(() => {
          this.revealedCardsSignal.update((revealed) => {
            const newRevealed = [...revealed];
            for (let i = 0; i < cards.length - 1; i++) {
              newRevealed[i] = true;
            }
            return newRevealed;
          });
        }, 100);
      }
    });
  }

  onCardClick(index: number): void {
    const cards = this.cards();
    const isLastCard = index === cards.length - 1;

    if (isLastCard && !this.isCardRevealed(index)) {
      this.revealedCardsSignal.update((revealed) => {
        const newRevealed = [...revealed];
        newRevealed[index] = true;
        return newRevealed;
      });

      setTimeout(() => {
        this.animationComplete.emit();
      }, 500);
    }
  }

  isCardRevealed(index: number): boolean {
    return this.revealedCardsSignal()[index] || false;
  }

  isLastCardWaiting(index: number): boolean {
    const cards = this.cards();
    return index === cards.length - 1 && !this.isCardRevealed(index);
  }
}
