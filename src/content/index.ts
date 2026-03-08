import type { GameContent } from '../core/types';
import { events } from './events';
import { growths } from './growths';
import { projects } from './projects';

export const gameContent: GameContent = {
  projects,
  events,
  growths,
};

export const contentStats = {
  projects: projects.length,
  events: events.length,
  growths: growths.length,
};
