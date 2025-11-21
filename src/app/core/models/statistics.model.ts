export interface PlayerStats {
  name: string;
  totalCardsDrawn: number;
  bestStreak: number;
  successCount: number;
  failureCount: number;
  successRate: number;
}

export interface GlobalStats {
  totalCardsDrawn: number;
  deckUsedCount: number;
  globalCounterHistory: number[];
  currentGlobalCounterRecord: number;
}

export interface LeaderboardEntry {
  position: number;
  name: string;
  totalCardsDrawn: number;
  bestStreak: number;
  successCount: number;
  failureCount: number;
  successRate: number;
}
