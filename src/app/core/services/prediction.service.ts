import { Injectable, signal } from '@angular/core';
import { Prediction } from '../models/prediction.model';
import { CustomPrediction, CardCondition } from '../models/custom-prediction.model';
import { Card } from '../models/card.model';

@Injectable({ providedIn: 'root' })
export class PredictionService {
  private customPredictionsSignal = signal<CustomPrediction[]>([]);

  readonly customPredictions = this.customPredictionsSignal.asReadonly();

  validatePrediction(
    prediction: Prediction,
    drawnCards: Card[],
    lastCard: Card | null
  ): boolean {
    switch (prediction.type) {
      case 'RED':
        return drawnCards.every((card) => card.color === 'red');

      case 'BLACK':
        return drawnCards.every((card) => card.color === 'black');

      case 'SUIT':
        return drawnCards.every((card) => card.suit === prediction.value);

      case 'VALUE':
        return drawnCards.every((card) => card.value === prediction.value);

      case 'EXACT_CARD':
        return (
          drawnCards.length === 1 &&
          drawnCards[0].suit === prediction.value.suit &&
          drawnCards[0].value === prediction.value.value
        );

      case 'PLUS':
        if (!lastCard) return false;
        return drawnCards.every((card) => card.value > lastCard.value);

      case 'MINUS':
        if (!lastCard) return false;
        return drawnCards.every((card) => card.value < lastCard.value);

      case 'PURPLE':
        const redCount = drawnCards.filter((card) => card.color === 'red').length;
        const blackCount = drawnCards.filter((card) => card.color === 'black').length;
        return redCount === prediction.value && blackCount === prediction.value;

      case 'CUSTOM':
        return this.validateCustomPrediction(
          prediction.value as CustomPrediction,
          drawnCards
        );

      default:
        return false;
    }
  }

  private validateCustomPrediction(custom: CustomPrediction, drawnCards: Card[]): boolean {
    const conditions = custom.cards;
    let cardIndex = 0;

    for (const condition of conditions) {
      const cardsToCheck = drawnCards.slice(
        cardIndex,
        cardIndex + (condition.number || 1)
      );

      if (!this.validateCardCondition(condition, cardsToCheck, custom.isOrderMatter)) {
        return false;
      }

      cardIndex += condition.number || 1;
    }

    return true;
  }

  private validateCardCondition(
    condition: CardCondition,
    cards: Card[],
    orderMatters: boolean
  ): boolean {
    const cardsToValidate = orderMatters ? cards : cards;

    return cardsToValidate.every((card) => {
      if (condition.sign.length > 0 && !condition.sign.includes(card.suit)) {
        return false;
      }

      if (condition.value && !condition.value.includes(card.value)) {
        return false;
      }

      if (condition.valueCondition) {
        return this.validateValueCondition(card.value, condition.valueCondition);
      }

      return true;
    });
  }

  private validateValueCondition(
    value: number,
    condition: { type: string; min?: number; max?: number; value?: number }
  ): boolean {
    switch (condition.type) {
      case 'greater_than':
        return value > (condition.value || 0);
      case 'less_than':
        return value < (condition.value || 0);
      case 'in_range':
        return value >= (condition.min || 0) && value <= (condition.max || 0);
      case 'out_of_range':
        return value < (condition.min || 0) || value > (condition.max || 0);
      default:
        return true;
    }
  }

  addCustomPrediction(prediction: CustomPrediction): void {
    this.customPredictionsSignal.update((predictions) => [...predictions, prediction]);
  }

  removeCustomPrediction(name: string): void {
    this.customPredictionsSignal.update((predictions) =>
      predictions.filter((p) => p.name !== name)
    );
  }

  getCardsToDrawCount(prediction: Prediction): number {
    return prediction.cardsToDrawCount;
  }
}
