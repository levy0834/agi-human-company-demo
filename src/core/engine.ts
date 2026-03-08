import type {
  Ending,
  GameContent,
  GameModifiers,
  GameState,
  GrowthModifier,
  ResourceDelta,
  ResourceKey,
  Resources,
  TurnResolution,
} from './types';
import { normalizeSeed, pickUnique, pickWeighted } from './random';

const RESOURCE_KEYS: ResourceKey[] = ['cash', 'compute', 'morale', 'humanity'];

const STARTING_RESOURCES: Resources = {
  cash: 120,
  compute: 85,
  morale: 78,
  humanity: 72,
};

const BASE_SETTLEMENT: Resources = {
  cash: -14,
  compute: 2,
  morale: -6,
  humanity: -5,
};

const EMPTY_RESOURCES: Resources = {
  cash: 0,
  compute: 0,
  morale: 0,
  humanity: 0,
};

const PROJECT_CHOICES_PER_QUARTER = 3;
const GROWTH_CHOICES_PER_QUARTER = 3;

const defaultModifiers = (): GameModifiers => ({
  quarterlyBonus: { ...EMPTY_RESOURCES },
  projectBonus: { ...EMPTY_RESOURCES },
  eventShield: 0,
});

const toResources = (delta?: ResourceDelta): Resources => ({
  cash: delta?.cash ?? 0,
  compute: delta?.compute ?? 0,
  morale: delta?.morale ?? 0,
  humanity: delta?.humanity ?? 0,
});

const addResources = (base: Resources, delta: ResourceDelta): Resources => {
  const normalized = toResources(delta);
  return {
    cash: base.cash + normalized.cash,
    compute: base.compute + normalized.compute,
    morale: base.morale + normalized.morale,
    humanity: base.humanity + normalized.humanity,
  };
};

const addTwoDeltas = (a: ResourceDelta, b: ResourceDelta): Resources => {
  const left = toResources(a);
  const right = toResources(b);
  return {
    cash: left.cash + right.cash,
    compute: left.compute + right.compute,
    morale: left.morale + right.morale,
    humanity: left.humanity + right.humanity,
  };
};

const applyShield = (effects: ResourceDelta, shield: number): Resources => {
  const normalized = toResources(effects);
  if (shield <= 0) {
    return normalized;
  }

  const mitigated: Resources = { ...normalized };
  for (const key of RESOURCE_KEYS) {
    if (mitigated[key] < 0) {
      mitigated[key] = Math.min(0, mitigated[key] + shield);
    }
  }
  return mitigated;
};

const withOptions = (state: GameState, content: GameContent): GameState => {
  const pickedProjects = pickUnique(content.projects, PROJECT_CHOICES_PER_QUARTER, state.seed);
  return {
    ...state,
    seed: pickedProjects.seed,
    projectOptions: pickedProjects.picked,
    growthOptions: [],
  };
};

const readFailureReason = (resources: Resources): string | undefined => {
  if (resources.cash <= 0) {
    return '资金链断裂：公司现金流见底。';
  }
  if (resources.compute <= 0) {
    return '算力池离线：核心模型无法继续训练。';
  }
  if (resources.morale <= 0) {
    return '团队士气崩溃：关键员工集体离开。';
  }
  if (resources.humanity <= 0) {
    return '人味归零：公司完全异化为冷酷自动机。';
  }
  return undefined;
};

const computeEnding = (resources: Resources): Ending => {
  const score = resources.cash + resources.compute + resources.morale + resources.humanity * 2;

  if (resources.humanity >= 85 && resources.cash >= 140) {
    return {
      id: 'ending-symbiosis',
      title: '共生董事会',
      description: '你证明了效率和人性可以共同增长，公司成为人机共创的新范式。',
      score,
    };
  }

  if (resources.cash >= 200 && resources.humanity < 45) {
    return {
      id: 'ending-cold-empire',
      title: '全自动帝国',
      description: '财务数据刷新纪录，但公司不再像“人类公司”。',
      score,
    };
  }

  if (resources.morale >= 95) {
    return {
      id: 'ending-studio',
      title: '霓虹工作室',
      description: '团队凝聚力超乎预期，创新速度稳定而持久。',
      score,
    };
  }

  if (resources.compute >= 170) {
    return {
      id: 'ending-singularity-office',
      title: '云端奇点办公室',
      description: '你用极致算力撬动新市场，代价是组织日益机器化。',
      score,
    };
  }

  return {
    id: 'ending-survival',
    title: '艰难存续',
    description: '公司撑到了终局。你保住了火种，下一轮竞争才刚开始。',
    score,
  };
};

const applyModifier = (base: GameModifiers, modifier?: GrowthModifier): GameModifiers => {
  if (!modifier) {
    return base;
  }

  return {
    quarterlyBonus: addTwoDeltas(base.quarterlyBonus, modifier.quarterlyBonus ?? EMPTY_RESOURCES),
    projectBonus: addTwoDeltas(base.projectBonus, modifier.projectBonus ?? EMPTY_RESOURCES),
    eventShield: Math.max(0, base.eventShield + (modifier.eventShield ?? 0)),
  };
};

const replaceLatestHistory = (history: TurnResolution[], update: TurnResolution): TurnResolution[] => {
  if (history.length === 0) {
    return [update];
  }
  return [...history.slice(0, -1), update];
};

export const createGame = (content: GameContent, seed = Date.now()): GameState => {
  const normalizedSeed = normalizeSeed(seed);
  const baseState: GameState = {
    seed: normalizedSeed,
    quarter: 1,
    maxQuarters: 12,
    phase: 'project',
    status: 'in_progress',
    resources: { ...STARTING_RESOURCES },
    modifiers: defaultModifiers(),
    projectOptions: [],
    growthOptions: [],
    history: [],
  };

  return withOptions(baseState, content);
};

export const pickProject = (state: GameState, content: GameContent, projectId: string): GameState => {
  if (state.status !== 'in_progress' || state.phase !== 'project') {
    return state;
  }

  const project = state.projectOptions.find((item) => item.id === projectId);
  if (!project) {
    return state;
  }

  const projectApplied = addTwoDeltas(project.effects, state.modifiers.projectBonus);
  const afterProject = addResources(state.resources, projectApplied);

  const randomEvent = pickWeighted(content.events, state.seed);
  const event = randomEvent.picked;
  const eventApplied = applyShield(event.effects, state.modifiers.eventShield);
  const afterEvent = addResources(afterProject, eventApplied);

  const settlementApplied = addTwoDeltas(
    addTwoDeltas(BASE_SETTLEMENT, project.settlement),
    state.modifiers.quarterlyBonus,
  );
  const afterSettlement = addResources(afterEvent, settlementApplied);

  const baseResolution: TurnResolution = {
    quarter: state.quarter,
    project,
    projectApplied,
    event,
    eventApplied,
    settlementApplied,
    resourcesAfterSettlement: afterSettlement,
  };

  const failureReason = readFailureReason(afterSettlement);
  if (failureReason) {
    return {
      ...state,
      seed: randomEvent.seed,
      resources: afterSettlement,
      phase: 'ended',
      status: 'failed',
      latestResolution: baseResolution,
      history: [...state.history, baseResolution],
      failureReason,
      growthOptions: [],
      projectOptions: [],
    };
  }

  const growthRoll = pickUnique(content.growths, GROWTH_CHOICES_PER_QUARTER, randomEvent.seed);

  return {
    ...state,
    seed: growthRoll.seed,
    resources: afterSettlement,
    phase: 'growth',
    growthOptions: growthRoll.picked,
    latestResolution: baseResolution,
    history: [...state.history, baseResolution],
  };
};

export const pickGrowth = (state: GameState, content: GameContent, growthId: string): GameState => {
  if (state.status !== 'in_progress' || state.phase !== 'growth') {
    return state;
  }

  const growth = state.growthOptions.find((item) => item.id === growthId);
  if (!growth) {
    return state;
  }

  const growthApplied = toResources(growth.immediate);
  const afterGrowth = addResources(state.resources, growthApplied);
  const updatedModifiers = applyModifier(state.modifiers, growth.modifier);

  const currentResolution = state.latestResolution;
  const updatedResolution: TurnResolution | undefined = currentResolution
    ? {
        ...currentResolution,
        growth,
        growthApplied,
        resourcesAfterGrowth: afterGrowth,
      }
    : undefined;

  const updatedHistory = updatedResolution ? replaceLatestHistory(state.history, updatedResolution) : state.history;

  const failureReason = readFailureReason(afterGrowth);
  if (failureReason) {
    return {
      ...state,
      resources: afterGrowth,
      modifiers: updatedModifiers,
      phase: 'ended',
      status: 'failed',
      failureReason,
      latestResolution: updatedResolution,
      history: updatedHistory,
      projectOptions: [],
      growthOptions: [],
    };
  }

  if (state.quarter >= state.maxQuarters) {
    return {
      ...state,
      resources: afterGrowth,
      modifiers: updatedModifiers,
      phase: 'ended',
      status: 'won',
      ending: computeEnding(afterGrowth),
      latestResolution: updatedResolution,
      history: updatedHistory,
      projectOptions: [],
      growthOptions: [],
    };
  }

  const nextQuarterState: GameState = {
    ...state,
    quarter: state.quarter + 1,
    resources: afterGrowth,
    modifiers: updatedModifiers,
    phase: 'project',
    latestResolution: updatedResolution,
    history: updatedHistory,
    growthOptions: [],
  };

  return withOptions(nextQuarterState, content);
};

export const renderDelta = (delta: ResourceDelta): string => {
  const normalized = toResources(delta);
  return RESOURCE_KEYS.map((key) => `${resourceLabel(key)} ${formatSigned(normalized[key])}`).join(' / ');
};

export const resourceLabel = (key: ResourceKey): string => {
  switch (key) {
    case 'cash':
      return '现金';
    case 'compute':
      return '算力';
    case 'morale':
      return '士气';
    case 'humanity':
      return '人味';
    default:
      return key;
  }
};

export const formatSigned = (value: number): string => {
  return value > 0 ? `+${value}` : `${value}`;
};

export const asResources = toResources;
export const zeroResources = EMPTY_RESOURCES;
