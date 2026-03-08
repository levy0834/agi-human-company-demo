import type { GameState } from '../core/types';
import type { PlatformAdapter } from './types';

const STORAGE_KEY = 'last-human-company:save-v1';

const hasStorage = (): boolean => typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';

export const createBrowserPlatform = (): PlatformAdapter => ({
  name: 'browser',
  nowSeed: () => Date.now(),
  saveGame: (state: GameState) => {
    if (!hasStorage()) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  },
  loadGame: () => {
    if (!hasStorage()) {
      return null;
    }

    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }

    try {
      const parsed = JSON.parse(raw) as GameState;
      if (parsed && typeof parsed === 'object' && 'quarter' in parsed && 'resources' in parsed) {
        return parsed;
      }
      return null;
    } catch {
      return null;
    }
  },
  clearSavedGame: () => {
    if (!hasStorage()) {
      return;
    }

    window.localStorage.removeItem(STORAGE_KEY);
  },
});
