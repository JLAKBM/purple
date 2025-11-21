import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardCondition } from '../../../../core/models/custom-prediction.model';

@Component({
  selector: 'app-card-condition-builder',
  imports: [CommonModule, FormsModule],
  templateUrl: './card-condition-builder.component.html',
  styleUrl: './card-condition-builder.component.scss',
})
export class CardConditionBuilderComponent {
  condition = input.required<CardCondition>();
  index = input.required<number>();

  conditionChanged = output<{ index: number; condition: CardCondition }>();
  removeCondition = output<number>();

  onConditionChange(): void {
    this.conditionChanged.emit({ index: this.index(), condition: this.condition() });
  }

  onRemove(): void {
    this.removeCondition.emit(this.index());
  }

  updateNumber(value: string): void {
    const condition = { ...this.condition() };
    condition.number = value === 'null' ? null : parseInt(value);
    this.conditionChanged.emit({ index: this.index(), condition });
  }

  updateSign(sign: string, checked: boolean): void {
    const condition = { ...this.condition() };
    if (checked) {
      condition.sign = [...condition.sign, sign];
    } else {
      condition.sign = condition.sign.filter((s) => s !== sign);
    }
    this.conditionChanged.emit({ index: this.index(), condition });
  }
}
