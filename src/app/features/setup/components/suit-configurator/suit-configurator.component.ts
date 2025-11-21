import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SuitConfig } from '../../../../core/models/card.model';

@Component({
  selector: 'app-suit-configurator',
  imports: [CommonModule, FormsModule],
  templateUrl: './suit-configurator.component.html',
  styleUrl: './suit-configurator.component.scss',
})
export class SuitConfiguratorComponent {
  suits = input.required<SuitConfig[]>();

  suitsChanged = output<SuitConfig[]>();
  removeSuit = output<number>();

  onSuitChange(): void {
    this.suitsChanged.emit(this.suits());
  }

  onRemoveSuit(index: number): void {
    this.removeSuit.emit(index);
  }

  updateSuitName(index: number, name: string): void {
    const updatedSuits = [...this.suits()];
    updatedSuits[index] = { ...updatedSuits[index], name };
    this.suitsChanged.emit(updatedSuits);
  }

  updateSuitColor(index: number, color: 'red' | 'black'): void {
    const updatedSuits = [...this.suits()];
    updatedSuits[index] = { ...updatedSuits[index], color };
    this.suitsChanged.emit(updatedSuits);
  }

  updateSuitCardCount(index: number, cardCount: number): void {
    const updatedSuits = [...this.suits()];
    updatedSuits[index] = { ...updatedSuits[index], cardCount };
    this.suitsChanged.emit(updatedSuits);
  }
}
