export interface Mech {
  id: 'player1' | 'player2';
  name: string;
  color: string;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  isDefending: boolean;
  attackCooldown: number;
  moveCooldown: number;
  facing: 'left' | 'right';
}

export interface GameState {
  player1: Mech;
  player2: Mech;
  gameOver: boolean;
  winner: 'player1' | 'player2' | null;
  messages: string[];
}

export type Action = 'moveLeft' | 'moveRight' | 'attack' | 'defend';
