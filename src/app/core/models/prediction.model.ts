export type PredictionType =
  | 'RED'
  | 'BLACK'
  | 'SUIT'
  | 'VALUE'
  | 'EXACT_CARD'
  | 'PLUS'
  | 'MINUS'
  | 'PURPLE'
  | 'CUSTOM';

export interface Prediction {
  type: PredictionType;
  name: string;
  cardsToDrawCount: number;
  value?: any;
}

export interface PredictionResult {
  success: boolean;
  drawnCards: any[];
  predictionName: string;
  playerName: string;
}
