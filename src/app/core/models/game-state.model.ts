import { Card, SuitConfig } from './card.model';
import { Player } from './player.model';

export interface DrawHistory {
  id: string;
  playerId: string;
  playerName: string;
  predictionName: string;
  cards: Card[];
  success: boolean;
  timestamp: number;
}

export interface FailureSeparator {
  id: string;
  playerName: string;
  globalCounter: number;
  timestamp: number;
}

export interface GameConfig {
  suits: SuitConfig[];
  players: string[];
}

export interface GameState {
  config: GameConfig;
  players: Player[];
  currentPlayerIndex: number;
  successCounter: number;
  globalCounter: number;
  drawHistory: (DrawHistory | FailureSeparator)[];
  isActive: boolean;
}
