import { Injectable, signal, computed } from '@angular/core';
import { PlayerStats, LeaderboardEntry } from '../models/statistics.model';
import { GlobalStats } from '../models/statistics.model';

@Injectable({ providedIn: 'root' })
export class StatisticsService {
  private playerStatsSignal = signal<Map<string, PlayerStats>>(new Map());
  private globalStatsSignal = signal<GlobalStats>({
    totalCardsDrawn: 0,
    deckUsedCount: 0,
    globalCounterHistory: [],
    currentGlobalCounterRecord: 0,
  });

  readonly playerStats = this.playerStatsSignal.asReadonly();
  readonly globalStats = this.globalStatsSignal.asReadonly();

  readonly leaderboard = computed(() => {
    const stats = Array.from(this.playerStatsSignal().values());
    const sorted = stats.sort((a, b) => b.totalCardsDrawn - a.totalCardsDrawn);

    return sorted.map((stat, index) => ({
      position: index + 1,
      ...stat,
    })) as LeaderboardEntry[];
  });

  initializePlayer(playerName: string): void {
    this.playerStatsSignal.update((stats) => {
      const newStats = new Map(stats);
      newStats.set(playerName, {
        name: playerName,
        totalCardsDrawn: 0,
        bestStreak: 0,
        successCount: 0,
        failureCount: 0,
        successRate: 0,
      });
      return newStats;
    });
  }

  updatePlayerStats(
    playerName: string,
    success: boolean,
    cardsCount: number,
    currentStreak: number
  ): void {
    this.playerStatsSignal.update((stats) => {
      const newStats = new Map(stats);
      const playerStat = newStats.get(playerName);

      if (playerStat) {
        playerStat.totalCardsDrawn += cardsCount;
        playerStat.bestStreak = Math.max(playerStat.bestStreak, currentStreak);

        if (success) {
          playerStat.successCount++;
        } else {
          playerStat.failureCount++;
        }

        const total = playerStat.successCount + playerStat.failureCount;
        playerStat.successRate = total > 0 ? (playerStat.successCount / total) * 100 : 0;

        newStats.set(playerName, { ...playerStat });
      }

      return newStats;
    });

    this.globalStatsSignal.update((stats) => ({
      ...stats,
      totalCardsDrawn: stats.totalCardsDrawn + cardsCount,
    }));
  }

  incrementGlobalCounter(count: number, currentValue: number): void {
    this.globalStatsSignal.update((stats) => ({
      ...stats,
      currentGlobalCounterRecord: Math.max(stats.currentGlobalCounterRecord, currentValue),
    }));
  }

  resetGlobalCounter(value: number): void {
    this.globalStatsSignal.update((stats) => ({
      ...stats,
      globalCounterHistory: [...stats.globalCounterHistory, value],
    }));
  }

  updateDeckCount(count: number): void {
    this.globalStatsSignal.update((stats) => ({
      ...stats,
      deckUsedCount: count,
    }));
  }

  getPlayerBestStreak(playerName: string): number {
    return this.playerStatsSignal().get(playerName)?.bestStreak || 0;
  }

  reset(): void {
    this.playerStatsSignal.set(new Map());
    this.globalStatsSignal.set({
      totalCardsDrawn: 0,
      deckUsedCount: 0,
      globalCounterHistory: [],
      currentGlobalCounterRecord: 0,
    });
  }
}
