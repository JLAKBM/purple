import { Component, input, output, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Prediction } from '../../../../core/models/prediction.model';
import { PredictionService } from '../../../../core/services/prediction.service';
import { SuitConfig } from '../../../../core/models/card.model';

@Component({
  selector: 'app-prediction-panel',
  imports: [CommonModule, FormsModule],
  templateUrl: './prediction-panel.component.html',
  styleUrl: './prediction-panel.component.scss',
})
export class PredictionPanelComponent {
  isFirstDraw = input<boolean>(false);
  canPassTurn = input<boolean>(false);
  availableSuits = input<SuitConfig[]>([]);

  predictionSelected = output<Prediction>();
  passTurn = output<void>();
  createCustomPrediction = output<void>();

  private predictionService = inject(PredictionService);

  purpleNumberSignal = signal<number>(1);
  selectedSuitSignal = signal<string>('');
  selectedValueSignal = signal<number>(1);
  selectedCardSignal = signal<{ suit: string; value: number } | null>(null);

  readonly customPredictions = this.predictionService.customPredictions;

  selectPrediction(type: 'RED' | 'BLACK'): void {
    this.predictionSelected.emit({
      type,
      name: type === 'RED' ? 'Rouge' : 'Noir',
      cardsToDrawCount: 1,
    });
  }

  selectPlusOrMinus(type: 'PLUS' | 'MINUS'): void {
    if (this.isFirstDraw()) return;

    this.predictionSelected.emit({
      type,
      name: type === 'PLUS' ? 'Plus' : 'Moins',
      cardsToDrawCount: 1,
    });
  }

  selectSuitPrediction(): void {
    if (!this.selectedSuitSignal()) return;

    this.predictionSelected.emit({
      type: 'SUIT',
      name: `Signe: ${this.selectedSuitSignal()}`,
      cardsToDrawCount: 1,
      value: this.selectedSuitSignal(),
    });
  }

  selectValuePrediction(): void {
    this.predictionSelected.emit({
      type: 'VALUE',
      name: `Valeur: ${this.selectedValueSignal()}`,
      cardsToDrawCount: 1,
      value: this.selectedValueSignal(),
    });
  }

  selectExactCard(): void {
    if (!this.selectedCardSignal()) return;

    const card = this.selectedCardSignal()!;
    this.predictionSelected.emit({
      type: 'EXACT_CARD',
      name: `Carte exacte: ${card.value} de ${card.suit}`,
      cardsToDrawCount: 1,
      value: card,
    });
  }

  selectPurple(): void {
    const n = this.purpleNumberSignal();
    this.predictionSelected.emit({
      type: 'PURPLE',
      name: `Purple (${n}×2)`,
      cardsToDrawCount: n * 2,
      value: n,
    });
  }

  selectCustomPrediction(custom: any): void {
    const totalCards = custom.cards.reduce(
      (sum: number, c: any) => sum + (c.number || 1),
      0
    );

    this.predictionSelected.emit({
      type: 'CUSTOM',
      name: custom.name,
      cardsToDrawCount: totalCards,
      value: custom,
    });
  }

  onPassTurn(): void {
    this.passTurn.emit();
  }

  onCreateCustomPrediction(): void {
    this.createCustomPrediction.emit();
  }
}
