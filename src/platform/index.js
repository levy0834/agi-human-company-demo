import { createBrowserPlatform } from './browser.js';
import { createWechatPlatform } from './wechat.js';

export const createPlatform = () => {
  if (typeof window !== 'undefined' && typeof window.wx !== 'undefined') {
    return createWechatPlatform();
  }

  return createBrowserPlatform();
};
