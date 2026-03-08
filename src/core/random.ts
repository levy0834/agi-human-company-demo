export interface SeededValue {
  seed: number;
  value: number;
}

const LCG_A = 1664525;
const LCG_C = 1013904223;
const LCG_M = 0x100000000;

export const normalizeSeed = (seed: number): number => {
  if (!Number.isFinite(seed)) {
    return 1;
  }
  const normalized = Math.abs(Math.floor(seed)) % LCG_M;
  return normalized === 0 ? 1 : normalized;
};

export const nextRandom = (seed: number): SeededValue => {
  const nextSeed = (LCG_A * normalizeSeed(seed) + LCG_C) % LCG_M;
  return {
    seed: nextSeed,
    value: nextSeed / LCG_M,
  };
};

export const pickUnique = <T>(items: readonly T[], count: number, seed: number): { picked: T[]; seed: number } => {
  if (items.length === 0 || count <= 0) {
    return { picked: [], seed: normalizeSeed(seed) };
  }

  const pool = [...items];
  let currentSeed = normalizeSeed(seed);
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const roll = nextRandom(currentSeed);
    currentSeed = roll.seed;
    const swapWith = Math.floor(roll.value * (i + 1));
    [pool[i], pool[swapWith]] = [pool[swapWith], pool[i]];
  }

  return {
    picked: pool.slice(0, Math.min(count, pool.length)),
    seed: currentSeed,
  };
};

export const pickWeighted = <T extends { weight: number }>(items: readonly T[], seed: number): { picked: T; seed: number } => {
  if (items.length === 0) {
    throw new Error('Cannot pick weighted item from empty list');
  }

  const positiveWeightItems = items.filter((item) => item.weight > 0);
  const source = positiveWeightItems.length > 0 ? positiveWeightItems : items;
  const total = source.reduce((sum, item) => sum + item.weight, 0);

  if (total <= 0) {
    return { picked: source[0], seed: normalizeSeed(seed) };
  }

  const roll = nextRandom(seed);
  const threshold = roll.value * total;
  let cursor = 0;

  for (const item of source) {
    cursor += item.weight;
    if (threshold <= cursor) {
      return { picked: item, seed: roll.seed };
    }
  }

  return { picked: source[source.length - 1], seed: roll.seed };
};
