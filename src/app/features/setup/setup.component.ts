import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GameService } from '../../core/services/game.service';
import { SuitConfig } from '../../core/models/card.model';
import { SuitConfiguratorComponent } from './components/suit-configurator/suit-configurator.component';
import { PlayerConfiguratorComponent } from './components/player-configurator/player-configurator.component';

@Component({
  selector: 'app-setup',
  imports: [CommonModule, FormsModule, SuitConfiguratorComponent, PlayerConfiguratorComponent],
  templateUrl: './setup.component.html',
  styleUrl: './setup.component.scss',
})
export class SetupComponent {
  private router = inject(Router);
  private gameService = inject(GameService);

  suitsSignal = signal<SuitConfig[]>([
    { name: 'Cœur', color: 'red', cardCount: 13 },
    { name: 'Carreau', color: 'red', cardCount: 13 },
    { name: 'Trèfle', color: 'black', cardCount: 13 },
    { name: 'Pique', color: 'black', cardCount: 13 },
  ]);

  playersSignal = signal<string[]>(['Joueur 1', 'Joueur 2']);

  readonly totalCards = computed(() => {
    return this.suitsSignal().reduce((sum, suit) => sum + suit.cardCount, 0);
  });

  readonly isValidConfig = computed(() => {
    const suits = this.suitsSignal();
    const players = this.playersSignal();
    const total = this.totalCards();

    const hasValidSuits = suits.length >= 2 && suits.every((s) => s.name && s.cardCount > 0);
    const hasValidPlayers =
      players.length >= 2 && players.every((p) => p.trim().length > 0);
    const hasEnoughCards = total >= 32;

    return hasValidSuits && hasValidPlayers && hasEnoughCards;
  });

  addSuit(): void {
    this.suitsSignal.update((suits) => [
      ...suits,
      { name: `Signe ${suits.length + 1}`, color: 'red', cardCount: 8 },
    ]);
  }

  removeSuit(index: number): void {
    this.suitsSignal.update((suits) => suits.filter((_, i) => i !== index));
  }

  onSuitsChanged(suits: SuitConfig[]): void {
    this.suitsSignal.set(suits);
  }

  addPlayer(): void {
    const current = this.playersSignal();
    this.playersSignal.update((players) => [
      ...players,
      `Joueur ${players.length + 1}`,
    ]);
  }

  removePlayer(index: number): void {
    this.playersSignal.update((players) => players.filter((_, i) => i !== index));
  }

  onPlayersChanged(players: string[]): void {
    this.playersSignal.set(players);
  }

  startGame(): void {
    if (!this.isValidConfig()) {
      return;
    }

    this.gameService.initGame({
      suits: this.suitsSignal(),
      players: this.playersSignal(),
    });

    this.router.navigate(['/game']);
  }
}
