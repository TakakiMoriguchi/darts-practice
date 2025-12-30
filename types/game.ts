// Common types
export type GameMode = 'countUp' | 'zeroOne' | 'cricket';

export interface ThrowScore {
  value: number;
  multiplier?: 1 | 2 | 3; // Single, Double, Triple (mainly for future use)
}

// Count Up types
export interface CountUpRound {
  roundNumber: number;
  throws: number[];
  total: number;
}

export interface CountUpState {
  currentRound: number;
  totalRounds: number;
  rounds: CountUpRound[];
  totalScore: number;
  gameCompleted: boolean;
}

// 01 Game types
export type ZeroOneVariant = 301 | 501 | 701;

export interface ZeroOneRound {
  roundNumber: number;
  throws: number[];
  total: number;
  busted: boolean;
}

export interface ZeroOneState {
  variant: ZeroOneVariant;
  currentRound: number;
  rounds: ZeroOneRound[];
  remainingScore: number;
  gameCompleted: boolean;
}

// Cricket types
export type CricketNumber = 15 | 16 | 17 | 18 | 19 | 20 | 25; // 25 = BULL

export interface CricketHits {
  15: number;
  16: number;
  17: number;
  18: number;
  19: number;
  20: number;
  25: number; // BULL
}

export interface CricketRound {
  roundNumber: number;
  throws: Array<{ number: CricketNumber; multiplier: 1 | 2 | 3 }>;
}

export interface CricketState {
  currentRound: number;
  rounds: CricketRound[];
  hits: CricketHits;
  gameCompleted: boolean;
}

// Common game state
export interface GameState {
  mode: GameMode;
  countUp?: CountUpState;
  zeroOne?: ZeroOneState;
  cricket?: CricketState;
}
