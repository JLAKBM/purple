import { Injectable, signal, computed } from '@angular/core';
import { Card, SuitConfig } from '../models/card.model';
import { shuffle } from '../utils/array.utils';

@Injectable({ providedIn: 'root' })
export class DeckService {
  private deckSignal = signal<Card[]>([]);
  private tableCardsSignal = signal<Card[]>([]);
  private deckCountSignal = signal<number>(0);

  readonly deck = this.deckSignal.asReadonly();
  readonly remainingCards = computed(() => this.deckSignal().length);
  readonly tableCards = this.tableCardsSignal.asReadonly();
  readonly lastCard = computed(() => {
    const cards = this.tableCardsSignal();
    return cards.length > 0 ? cards[cards.length - 1] : null;
  });
  readonly deckUsedCount = this.deckCountSignal.asReadonly();

  createDeck(config: SuitConfig[]): void {
    const cards: Card[] = [];

    config.forEach((suit) => {
      for (let value = 1; value <= suit.cardCount; value++) {
        cards.push({
          id: `${suit.name}-${value}`,
          suit: suit.name,
          value,
          color: suit.color,
        });
      }
    });

    this.deckSignal.set(shuffle(cards));
    this.tableCardsSignal.set([]);
    this.deckCountSignal.set(1);
  }

  drawCards(count: number): Card[] {
    const currentDeck = this.deckSignal();
    const drawnCards: Card[] = [];

    for (let i = 0; i < count; i++) {
      if (currentDeck.length === 0) {
        this.reshuffleDeck();
      }

      const card = currentDeck.shift();
      if (card) {
        drawnCards.push(card);
      }
    }

    this.deckSignal.set([...currentDeck]);
    this.tableCardsSignal.update((cards) => [...cards, ...drawnCards]);

    return drawnCards;
  }

  private reshuffleDeck(): void {
    const tableCards = this.tableCardsSignal();
    const shuffledCards = shuffle(tableCards);
    this.deckSignal.set(shuffledCards);
    this.tableCardsSignal.set([]);
    this.deckCountSignal.update((count) => count + 1);
  }

  resetDeck(): void {
    this.deckSignal.set([]);
    this.tableCardsSignal.set([]);
    this.deckCountSignal.set(0);
  }
}
