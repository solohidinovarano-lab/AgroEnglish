/**
 * Deterministic Mulberry32 PRNG for reproducible tests and daily seeds.
 */
export interface SeededRng {
  next: () => number;
  int: (minInclusive: number, maxExclusive: number) => number;
  pick: <T>(arr: readonly T[]) => T;
  shuffle: <T>(arr: readonly T[]) => T[];
}

export function hashStringSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function createSeededRng(seedInput: number | string): SeededRng {
  let state = typeof seedInput === 'number' ? seedInput >>> 0 : hashStringSeed(seedInput);
  if (state === 0) state = 123456789;

  const next = (): number => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const int = (minInclusive: number, maxExclusive: number): number => {
    if (maxExclusive <= minInclusive) return minInclusive;
    return Math.floor(next() * (maxExclusive - minInclusive)) + minInclusive;
  };

  const pick = <T>(arr: readonly T[]): T => {
    const idx = int(0, arr.length);
    return arr[idx]!;
  };

  const shuffle = <T>(arr: readonly T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = int(0, i + 1);
      const tmp = copy[i]!;
      copy[i] = copy[j]!;
      copy[j] = tmp;
    }
    return copy;
  };

  return { next, int, pick, shuffle };
}
