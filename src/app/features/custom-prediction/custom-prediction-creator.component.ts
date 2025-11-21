import { Component, output, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CustomPrediction, CardCondition } from '../../core/models/custom-prediction.model';
import { PredictionService } from '../../core/services/prediction.service';
import { ModalComponent } from '../../shared/components/modal/modal.component';
import { CardConditionBuilderComponent } from './components/card-condition-builder/card-condition-builder.component';

@Component({
  selector: 'app-custom-prediction-creator',
  imports: [CommonModule, FormsModule, ModalComponent, CardConditionBuilderComponent],
  templateUrl: './custom-prediction-creator.component.html',
  styleUrl: './custom-prediction-creator.component.scss',
})
export class CustomPredictionCreatorComponent {
  isOpen = signal<boolean>(true);

  predictionCreated = output<void>();
  cancelled = output<void>();

  private predictionService = inject(PredictionService);

  nameSignal = signal<string>('');
  isOrderMatterSignal = signal<boolean>(false);
  cardConditionsSignal = signal<CardCondition[]>([
    { number: 1, sign: [], value: null },
  ]);

  addCondition(): void {
    this.cardConditionsSignal.update((conditions) => [
      ...conditions,
      { number: 1, sign: [], value: null },
    ]);
  }

  removeCondition(index: number): void {
    this.cardConditionsSignal.update((conditions) =>
      conditions.filter((_, i) => i !== index)
    );
  }

  onConditionChanged(event: { index: number; condition: CardCondition }): void {
    this.cardConditionsSignal.update((conditions) => {
      const newConditions = [...conditions];
      newConditions[event.index] = event.condition;
      return newConditions;
    });
  }

  createPrediction(): void {
    const prediction: CustomPrediction = {
      name: this.nameSignal(),
      isOrderMatter: this.isOrderMatterSignal(),
      cards: this.cardConditionsSignal(),
    };

    this.predictionService.addCustomPrediction(prediction);
    this.predictionCreated.emit();
  }

  cancel(): void {
    this.cancelled.emit();
  }
}
