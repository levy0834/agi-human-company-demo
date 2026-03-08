import { createBrowserPlatform } from './browser';
import type { PlatformAdapter } from './types';
import { createWechatPlatform } from './wechat';

interface WindowWithWX extends Window {
  wx?: object;
}

export const createPlatform = (): PlatformAdapter => {
  if (typeof window !== 'undefined' && 'wx' in (window as WindowWithWX)) {
    return createWechatPlatform();
  }

  return createBrowserPlatform();
};
