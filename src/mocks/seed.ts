/**
 * Deterministic pseudo-random source for fixtures.
 *
 * Fixtures must be reproducible: with `Math.random()` the demo reshuffles on
 * every refresh, charts jump between renders and screenshots cannot be
 * compared. ESLint blocks `Math.random()` under src/mocks for this reason.
 */

/** mulberry32 — small, fast, good enough for fixture data. */
export function createRng(seed: number) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Rng = ReturnType<typeof createRng>;

export const int = (rng: Rng, min: number, max: number) =>
  Math.floor(rng() * (max - min + 1)) + min;

export const pick = <T>(rng: Rng, items: readonly T[]): T =>
  items[Math.floor(rng() * items.length)];

/** `count` distinct items, or all of them when count exceeds the pool. */
export function pickMany<T>(rng: Rng, items: readonly T[], count: number): T[] {
  const pool = [...items];
  const result: T[] = [];
  const total = Math.min(count, pool.length);
  for (let i = 0; i < total; i += 1) {
    result.push(pool.splice(Math.floor(rng() * pool.length), 1)[0]);
  }
  return result;
}

export const chance = (rng: Rng, probability: number) => rng() < probability;

/**
 * Fixed clock for the demo. The mockups are dated October–November 2026, so
 * "recent" data is generated relative to this date rather than to today.
 */
export const REFERENCE_DATE = new Date("2026-11-29T00:00:00.000Z");

/** ISO timestamp `days` before the reference date. */
export function daysBefore(days: number): string {
  const date = new Date(REFERENCE_DATE);
  date.setUTCDate(date.getUTCDate() - days);
  return date.toISOString();
}

/** ISO timestamp `days` after the reference date. */
export function daysAfter(days: number): string {
  return daysBefore(-days);
}
