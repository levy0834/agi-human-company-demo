import type { GameState } from '../core/types';

export interface PlatformAdapter {
  name: 'browser' | 'wechat';
  nowSeed(): number;
  saveGame(state: GameState): void;
  loadGame(): GameState | null;
  clearSavedGame(): void;
}
