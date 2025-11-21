import { Component, input, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DrawHistory, FailureSeparator } from '../../../../core/models/game-state.model';
import { CardComponent } from '../../../../shared/components/card/card.component';

@Component({
  selector: 'app-card-history',
  imports: [CommonModule, CardComponent],
  templateUrl: './card-history.component.html',
  styleUrl: './card-history.component.scss',
})
export class CardHistoryComponent {
  history = input<(DrawHistory | FailureSeparator)[]>([]);

  isCollapsedSignal = signal<boolean>(false);

  readonly reversedHistory = computed(() => {
    return [...this.history()].reverse();
  });

  isDrawHistory(item: DrawHistory | FailureSeparator): item is DrawHistory {
    return 'cards' in item;
  }

  isFailureSeparator(item: DrawHistory | FailureSeparator): item is FailureSeparator {
    return 'globalCounter' in item && !('cards' in item);
  }

  toggleCollapse(): void {
    this.isCollapsedSignal.update(collapsed => !collapsed);
  }
}
