const STORAGE_KEY = 'last-human-company:save-v1';

const resolveWx = () => {
  if (typeof globalThis === 'undefined') {
    return undefined;
  }
  return globalThis.wx;
};

export const createWechatPlatform = () => ({
  name: 'wechat',
  nowSeed: () => Date.now(),
  saveGame: (state) => {
    const wx = resolveWx();
    wx?.setStorageSync?.(STORAGE_KEY, JSON.stringify(state));
  },
  loadGame: () => {
    try {
      const wx = resolveWx();
      const raw = wx?.getStorageSync?.(STORAGE_KEY);
      if (!raw) {
        return null;
      }
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },
  clearSavedGame: () => {
    const wx = resolveWx();
    wx?.removeStorageSync?.(STORAGE_KEY);
  },
});
