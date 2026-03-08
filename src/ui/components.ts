import { renderDelta, resourceLabel } from '../core/engine';
import type { GameState, GrowthCard, ProjectCard, Resources, TurnResolution } from '../core/types';

const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value));

const resourceTone = (value: number): 'low' | 'medium' | 'high' => {
  if (value <= 35) {
    return 'low';
  }
  if (value <= 80) {
    return 'medium';
  }
  return 'high';
};

const renderResourceCard = (name: keyof Resources, value: number): string => {
  const tone = resourceTone(value);
  const percent = clamp(Math.round((value / 180) * 100), 2, 100);

  return `
    <article class="resource-card tone-${tone}">
      <div class="resource-label">${resourceLabel(name)}</div>
      <div class="resource-value">${value}</div>
      <div class="resource-meter">
        <span style="width:${percent}%"></span>
      </div>
    </article>
  `;
};

export const renderResourcePanel = (resources: Resources): string => {
  return `
    <section class="resource-grid">
      ${renderResourceCard('cash', resources.cash)}
      ${renderResourceCard('compute', resources.compute)}
      ${renderResourceCard('morale', resources.morale)}
      ${renderResourceCard('humanity', resources.humanity)}
    </section>
  `;
};

const cardDeltaBlock = (title: string, deltaText: string): string => {
  return `
    <div class="delta-block">
      <span>${title}</span>
      <strong>${deltaText}</strong>
    </div>
  `;
};

const projectButton = (project: ProjectCard): string => {
  return `
    <article class="choice-card">
      <div class="choice-tag">${project.tag}</div>
      <h3>${project.title}</h3>
      <p>${project.summary}</p>
      ${cardDeltaBlock('即时变化', renderDelta(project.effects))}
      ${cardDeltaBlock('季度结算', renderDelta(project.settlement))}
      <button class="btn btn-primary" data-action="pick-project" data-id="${project.id}">执行项目</button>
    </article>
  `;
};

const growthButton = (growth: GrowthCard): string => {
  const modifierText = growth.modifier
    ? [
        growth.modifier.quarterlyBonus ? `季度修正：${renderDelta(growth.modifier.quarterlyBonus)}` : '',
        growth.modifier.projectBonus ? `项目加成：${renderDelta(growth.modifier.projectBonus)}` : '',
        growth.modifier.eventShield ? `事件护盾：-${growth.modifier.eventShield} 负面` : '',
      ]
        .filter(Boolean)
        .join(' | ')
    : '无长期修正';

  return `
    <article class="choice-card">
      <div class="choice-tag">成长</div>
      <h3>${growth.title}</h3>
      <p>${growth.description}</p>
      ${cardDeltaBlock('即时变化', renderDelta(growth.immediate))}
      <div class="muted-note">${modifierText}</div>
      <button class="btn btn-secondary" data-action="pick-growth" data-id="${growth.id}">锁定成长</button>
    </article>
  `;
};

export const renderProjectChoices = (state: GameState): string => {
  const cards = state.projectOptions.map((project) => projectButton(project)).join('');
  return `
    <section class="panel">
      <div class="panel-header">
        <h2>Q${state.quarter}/${state.maxQuarters} · 项目选择</h2>
        <p>每季先选项目，再触发随机事件并自动结算资源。</p>
      </div>
      <div class="choice-grid">${cards}</div>
    </section>
  `;
};

export const renderGrowthChoices = (state: GameState): string => {
  const cards = state.growthOptions.map((growth) => growthButton(growth)).join('');
  return `
    <section class="panel">
      <div class="panel-header">
        <h2>Q${state.quarter}/${state.maxQuarters} · 成长选择</h2>
        <p>事件与结算已生效，选择本季组织升级方向。</p>
      </div>
      <div class="choice-grid">${cards}</div>
    </section>
  `;
};

const resolutionLine = (title: string, value: string): string => {
  return `
    <div class="digest-line">
      <span>${title}</span>
      <strong>${value}</strong>
    </div>
  `;
};

export const renderLatestResolution = (resolution?: TurnResolution): string => {
  if (!resolution) {
    return '';
  }

  return `
    <section class="panel panel-digest">
      <div class="panel-header">
        <h2>本季回顾</h2>
        <p>你刚刚完成了一个季度循环。</p>
      </div>
      <div class="digest-grid">
        ${resolutionLine('项目', `${resolution.project.title} (${renderDelta(resolution.projectApplied)})`)}
        ${resolutionLine('事件', `${resolution.event.title} (${renderDelta(resolution.eventApplied)})`)}
        ${resolutionLine('结算', renderDelta(resolution.settlementApplied))}
        ${
          resolution.growth
            ? resolutionLine('成长', `${resolution.growth.title} (${renderDelta(resolution.growthApplied ?? {})})`)
            : ''
        }
      </div>
    </section>
  `;
};

const historyItem = (row: TurnResolution): string => {
  const growthPart = row.growth ? `，成长：${row.growth.title}` : '';
  return `
    <li>
      <strong>Q${row.quarter}</strong>
      <span>项目：${row.project.title}，事件：${row.event.title}${growthPart}</span>
    </li>
  `;
};

export const renderHistory = (history: TurnResolution[]): string => {
  if (history.length === 0) {
    return `
      <section class="panel panel-history">
        <h2>季度日志</h2>
        <p class="muted-note">开局后将记录每个季度的关键决策。</p>
      </section>
    `;
  }

  const recent = [...history].reverse().slice(0, 8).map((row) => historyItem(row)).join('');
  return `
    <section class="panel panel-history">
      <h2>季度日志（最近 8 条）</h2>
      <ul class="history-list">${recent}</ul>
    </section>
  `;
};

export const renderTopBar = (): string => {
  return `
    <header class="top-bar">
      <div>
        <p class="eyebrow">LAST HUMAN COMPANY · H5 PROTOTYPE</p>
        <h1>最后的人类公司</h1>
        <p class="subtitle">在 AI 产业高压周期里，保住现金、算力、士气与人味。</p>
      </div>
      <div class="top-actions">
        <button class="btn btn-ghost" data-action="restart">新开局</button>
      </div>
    </header>
  `;
};

export const renderFooterHint = (): string => {
  return `
    <footer class="footer-hint">
      <p>操作流：项目选择 → 随机事件 → 资源结算 → 成长选择</p>
      <p>失败条件：任一资源 ≤ 0</p>
    </footer>
  `;
};

export const renderFailView = (state: GameState): string => {
  return `
    <section class="panel ending-panel">
      <h2>公司崩盘</h2>
      <p>${state.failureReason ?? '关键资源耗尽。'}</p>
      <div class="score-line">终局资源：${renderDelta(state.resources)}</div>
      <button class="btn btn-primary" data-action="restart">立即重开</button>
    </section>
  `;
};

export const renderWinView = (state: GameState): string => {
  const endingTitle = state.ending?.title ?? '未知结局';
  const endingDescription = state.ending?.description ?? '你完成了本轮经营。';
  const score = state.ending?.score ?? 0;

  return `
    <section class="panel ending-panel">
      <h2>${endingTitle}</h2>
      <p>${endingDescription}</p>
      <div class="score-line">结局评分：${score}</div>
      <div class="score-line">终局资源：${renderDelta(state.resources)}</div>
      <button class="btn btn-primary" data-action="restart">再开一局</button>
    </section>
  `;
};

export const renderStatusTag = (state: GameState): string => {
  if (state.status === 'failed') {
    return '<span class="status-tag is-failed">失败</span>';
  }
  if (state.status === 'won') {
    return '<span class="status-tag is-won">通关</span>';
  }
  if (state.phase === 'growth') {
    return '<span class="status-tag is-growth">待选成长</span>';
  }
  return '<span class="status-tag is-project">待选项目</span>';
};

export const renderQuarterCounter = (state: GameState): string => {
  const value = state.status === 'in_progress' ? state.quarter : state.maxQuarters;
  return `Q${value}/${state.maxQuarters}`;
};
