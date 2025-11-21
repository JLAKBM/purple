export interface Player {
  name: string;
  personalCounter: number;
  totalCardsDrawn: number;
  bestStreak: number;
  successCount: number;
  failureCount: number;
}

export interface PlayerStats {
  name: string;
  totalCardsDrawn: number;
  bestStreak: number;
  successCount: number;
  failureCount: number;
  successRate: number;
}
