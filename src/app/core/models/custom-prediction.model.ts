export interface ValueCondition {
  type: 'greater_than' | 'less_than' | 'in_range' | 'out_of_range';
  min?: number;
  max?: number;
  value?: number;
}

export interface CardCondition {
  number: number | null;
  sign: string[];
  value: number[] | null;
  valueCondition?: ValueCondition;
}

export interface CustomPrediction {
  name: string;
  isOrderMatter: boolean;
  cards: CardCondition[];
}
