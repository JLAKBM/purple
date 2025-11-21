import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-player-configurator',
  imports: [CommonModule, FormsModule],
  templateUrl: './player-configurator.component.html',
  styleUrl: './player-configurator.component.scss',
})
export class PlayerConfiguratorComponent {
  players = input.required<string[]>();

  playersChanged = output<string[]>();
  removePlayer = output<number>();

  updatePlayerName(index: number, name: string): void {
    const updatedPlayers = [...this.players()];
    updatedPlayers[index] = name;
    this.playersChanged.emit(updatedPlayers);
  }

  onRemovePlayer(index: number): void {
    this.removePlayer.emit(index);
  }
}
