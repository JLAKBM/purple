export interface Suit {
  name: string;
  color: 'red' | 'black';
  cardCount: number;
}

export interface Card {
  id: string;
  suit: string;
  value: number;
  color: 'red' | 'black';
}

export interface SuitConfig {
  name: string;
  color: 'red' | 'black';
  cardCount: number;
}
