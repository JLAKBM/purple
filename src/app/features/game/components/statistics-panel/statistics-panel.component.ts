import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatisticsService } from '../../../../core/services/statistics.service';
import { DeckService } from '../../../../core/services/deck.service';
import { CounterDisplayComponent } from '../../../../shared/components/counter-display/counter-display.component';
import { PercentagePipe } from '../../../../shared/pipes/percentage.pipe';

@Component({
  selector: 'app-statistics-panel',
  imports: [CommonModule, CounterDisplayComponent, PercentagePipe],
  templateUrl: './statistics-panel.component.html',
  styleUrl: './statistics-panel.component.scss',
})
export class StatisticsPanelComponent {
  private statisticsService = inject(StatisticsService);
  private deckService = inject(DeckService);

  readonly leaderboard = this.statisticsService.leaderboard;
  readonly globalStats = this.statisticsService.globalStats;
  readonly deckUsedCount = this.deckService.deckUsedCount;
}
