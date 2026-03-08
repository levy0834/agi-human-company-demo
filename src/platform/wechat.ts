import type { GameState } from '../core/types';
import type { PlatformAdapter } from './types';

declare const wx: {
  setStorageSync?: (key: string, value: string) => void;
  getStorageSync?: (key: string) => string;
  removeStorageSync?: (key: string) => void;
} | undefined;

const STORAGE_KEY = 'last-human-company:save-v1';

export const createWechatPlatform = (): PlatformAdapter => ({
  name: 'wechat',
  nowSeed: () => Date.now(),
  saveGame: (state: GameState) => {
    wx?.setStorageSync?.(STORAGE_KEY, JSON.stringify(state));
  },
  loadGame: () => {
    try {
      const raw = wx?.getStorageSync?.(STORAGE_KEY);
      if (!raw) {
        return null;
      }
      return JSON.parse(raw) as GameState;
    } catch {
      return null;
    }
  },
  clearSavedGame: () => {
    wx?.removeStorageSync?.(STORAGE_KEY);
  },
});
