import { createGame, pickGrowth, pickProject } from '../core/engine';
import type { GameState } from '../core/types';
import { contentStats, gameContent } from '../content';
import { createPlatform } from '../platform';
import {
  renderFailView,
  renderFooterHint,
  renderGrowthChoices,
  renderHistory,
  renderLatestResolution,
  renderProjectChoices,
  renderQuarterCounter,
  renderResourcePanel,
  renderStatusTag,
  renderTopBar,
  renderWinView,
} from './components';

const canUseSavedState = (candidate: GameState | null): candidate is GameState => {
  if (!candidate) {
    return false;
  }
  return candidate.status === 'in_progress' && Array.isArray(candidate.history) && typeof candidate.quarter === 'number';
};

export const mountApp = (root: HTMLElement): void => {
  const platform = createPlatform();
  const recovered = platform.loadGame();
  let state: GameState = canUseSavedState(recovered)
    ? recovered
    : createGame(gameContent, platform.nowSeed());

  const syncStorage = (): void => {
    if (state.status === 'in_progress') {
      platform.saveGame(state);
    } else {
      platform.clearSavedGame();
    }
  };

  const renderMainPanel = (): string => {
    if (state.status === 'failed') {
      return renderFailView(state);
    }
    if (state.status === 'won') {
      return renderWinView(state);
    }

    if (state.phase === 'project') {
      return `${renderProjectChoices(state)}${renderLatestResolution(state.latestResolution)}`;
    }

    return `${renderLatestResolution(state.latestResolution)}${renderGrowthChoices(state)}`;
  };

  const render = (): void => {
    syncStorage();

    root.innerHTML = `
      <main class="app-shell">
        ${renderTopBar()}
        <section class="meta-strip">
          <div class="meta-item">阶段：${renderStatusTag(state)}</div>
          <div class="meta-item">季度：<strong>${renderQuarterCounter(state)}</strong></div>
          <div class="meta-item">内容池：项目 ${contentStats.projects} / 事件 ${contentStats.events} / 成长 ${contentStats.growths}</div>
        </section>
        ${renderResourcePanel(state.resources)}
        ${renderMainPanel()}
        ${renderHistory(state.history)}
        ${renderFooterHint()}
      </main>
    `;
  };

  const restart = (): void => {
    state = createGame(gameContent, platform.nowSeed());
    render();
  };

  root.addEventListener('click', (event: MouseEvent) => {
    const target = event.target as HTMLElement;
    const actionNode = target.closest<HTMLElement>('[data-action]');
    if (!actionNode) {
      return;
    }

    const action = actionNode.dataset.action;
    const id = actionNode.dataset.id;

    if (action === 'restart') {
      restart();
      return;
    }

    if (action === 'pick-project' && id) {
      state = pickProject(state, gameContent, id);
      render();
      return;
    }

    if (action === 'pick-growth' && id) {
      state = pickGrowth(state, gameContent, id);
      render();
    }
  });

  render();
};
