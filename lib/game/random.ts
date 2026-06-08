export type RandomSource = () => number;

export function hashSeed(input: string) {
  let hash = 2166136261;

  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}

export function createSeededRandom(seed: string | number): RandomSource {
  let state = typeof seed === "number" ? seed >>> 0 : hashSeed(seed);

  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);

    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function randomInt(random: RandomSource, min: number, max: number) {
  return Math.floor(random() * (max - min + 1)) + min;
}

export function choice<T>(items: T[], random: RandomSource = Math.random) {
  if (items.length === 0) {
    throw new Error("Cannot choose from an empty array.");
  }

  return items[randomInt(random, 0, items.length - 1)];
}

export function weightedChoice<T>(
  items: T[],
  weight: (item: T) => number,
  random: RandomSource = Math.random,
) {
  if (items.length === 0) {
    throw new Error("Cannot choose from an empty array.");
  }

  const total = items.reduce((sum, item) => sum + Math.max(weight(item), 0), 0);

  if (total <= 0) {
    return choice(items, random);
  }

  let ticket = random() * total;

  for (const item of items) {
    ticket -= Math.max(weight(item), 0);

    if (ticket <= 0) {
      return item;
    }
  }

  return items.at(-1) as T;
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function poisson(lambda: number, random: RandomSource = Math.random) {
  const limit = Math.exp(-lambda);
  let value = 0;
  let product = 1;

  do {
    value += 1;
    product *= random();
  } while (product > limit);

  return value - 1;
}

export function createId(prefix: string, random: RandomSource = Math.random) {
  const part = Math.floor(random() * Number.MAX_SAFE_INTEGER).toString(36);
  return `${prefix}_${part}`;
}
