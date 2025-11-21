import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Player } from '../../../../core/models/player.model';
import { CounterDisplayComponent } from '../../../../shared/components/counter-display/counter-display.component';
import { PlayerBadgeComponent } from '../../../../shared/components/player-badge/player-badge.component';

@Component({
  selector: 'app-game-header',
  imports: [CommonModule, CounterDisplayComponent, PlayerBadgeComponent],
  templateUrl: './game-header.component.html',
  styleUrl: './game-header.component.scss',
})
export class GameHeaderComponent {
  currentPlayer = input.required<Player>();
  successCounter = input.required<number>();
  globalCounter = input.required<number>();
  deckRemaining = input<number>(0);
}
