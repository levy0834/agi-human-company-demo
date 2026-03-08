import { events } from './events.js';
import { growths } from './growths.js';
import { projects } from './projects.js';

export const gameContent = {
  projects,
  events,
  growths,
};

export const contentStats = {
  projects: projects.length,
  events: events.length,
  growths: growths.length,
};
