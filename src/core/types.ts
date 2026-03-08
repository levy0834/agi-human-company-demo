export type ResourceKey = 'cash' | 'compute' | 'morale' | 'humanity';

export type Resources = Record<ResourceKey, number>;

export type ResourceDelta = Partial<Resources>;

export interface ProjectCard {
  id: string;
  title: string;
  summary: string;
  effects: ResourceDelta;
  settlement: ResourceDelta;
  tag: string;
}

export interface EventCard {
  id: string;
  title: string;
  description: string;
  effects: ResourceDelta;
  weight: number;
}

export interface GrowthModifier {
  quarterlyBonus?: ResourceDelta;
  projectBonus?: ResourceDelta;
  eventShield?: number;
}

export interface GrowthCard {
  id: string;
  title: string;
  description: string;
  immediate: ResourceDelta;
  modifier?: GrowthModifier;
}

export interface GameContent {
  projects: readonly ProjectCard[];
  events: readonly EventCard[];
  growths: readonly GrowthCard[];
}

export interface GameModifiers {
  quarterlyBonus: Resources;
  projectBonus: Resources;
  eventShield: number;
}

export interface TurnResolution {
  quarter: number;
  project: ProjectCard;
  projectApplied: Resources;
  event: EventCard;
  eventApplied: Resources;
  settlementApplied: Resources;
  growth?: GrowthCard;
  growthApplied?: Resources;
  resourcesAfterSettlement: Resources;
  resourcesAfterGrowth?: Resources;
}

export interface Ending {
  id: string;
  title: string;
  description: string;
  score: number;
}

export type GameStatus = 'in_progress' | 'failed' | 'won';

export type TurnPhase = 'project' | 'growth' | 'ended';

export interface GameState {
  seed: number;
  quarter: number;
  maxQuarters: number;
  phase: TurnPhase;
  status: GameStatus;
  resources: Resources;
  modifiers: GameModifiers;
  projectOptions: ProjectCard[];
  growthOptions: GrowthCard[];
  history: TurnResolution[];
  latestResolution?: TurnResolution;
  failureReason?: string;
  ending?: Ending;
}
