import { Injectable } from '@angular/core';
import { GameState } from '../models/game-state.model';
import { GlobalStats } from '../models/statistics.model';

@Injectable({ providedIn: 'root' })
export class StorageService {
  private readonly GAME_STATE_KEY = 'purple_game_state';
  private readonly STATISTICS_KEY = 'purple_statistics';

  saveGame(gameState: GameState): void {
    try {
      localStorage.setItem(this.GAME_STATE_KEY, JSON.stringify(gameState));
    } catch (error) {
      console.error('Failed to save game state:', error);
    }
  }

  loadGame(): GameState | null {
    try {
      const data = localStorage.getItem(this.GAME_STATE_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Failed to load game state:', error);
      return null;
    }
  }

  saveStatistics(stats: GlobalStats): void {
    try {
      localStorage.setItem(this.STATISTICS_KEY, JSON.stringify(stats));
    } catch (error) {
      console.error('Failed to save statistics:', error);
    }
  }

  loadStatistics(): GlobalStats | null {
    try {
      const data = localStorage.getItem(this.STATISTICS_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Failed to load statistics:', error);
      return null;
    }
  }

  clearStorage(): void {
    try {
      localStorage.removeItem(this.GAME_STATE_KEY);
      localStorage.removeItem(this.STATISTICS_KEY);
    } catch (error) {
      console.error('Failed to clear storage:', error);
    }
  }

  exportData(): string {
    const gameState = this.loadGame();
    const statistics = this.loadStatistics();

    return JSON.stringify(
      {
        gameState,
        statistics,
        exportDate: new Date().toISOString(),
      },
      null,
      2
    );
  }

  importData(json: string): void {
    try {
      const data = JSON.parse(json);

      if (data.gameState) {
        this.saveGame(data.gameState);
      }

      if (data.statistics) {
        this.saveStatistics(data.statistics);
      }
    } catch (error) {
      console.error('Failed to import data:', error);
      throw new Error('Invalid import data format');
    }
  }
}
