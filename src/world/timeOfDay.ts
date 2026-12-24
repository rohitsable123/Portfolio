/**
 * Shared frame-synced day/night blend factor (0 = full lantern night, 1 = golden day).
 * Mutated once per frame inside Atmosphere's useFrame for zero React re-renders
 * and perfectly synchronized sky, sun arc, fog, lights, water, foliage & lamp transitions.
 */
export const timeState = {
  factor: 1, // starts in Day mode to match store default ('day')
};

const TRANSITION_DURATION_SEC = 2.4;

export function stepTimeOfDay(targetIsDay: boolean, delta: number, instant = false): number {
  const target = targetIsDay ? 1 : 0;
  if (instant) {
    timeState.factor = target;
    return target;
  }
  const step = Math.min(delta, 0.05) / TRANSITION_DURATION_SEC;
  if (timeState.factor < target) {
    timeState.factor = Math.min(target, timeState.factor + step);
  } else if (timeState.factor > target) {
    timeState.factor = Math.max(target, timeState.factor - step);
  }
  return timeState.factor;
}

/** Smooth cubic ease-in-out helper for natural twilight pacing */
export function smoothFactor(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/** Peak twilight bell curve (0 at full day/night, 1 at sunset/sunrise midpoint) */
export function duskBell(t: number): number {
  const s = Math.sin(Math.max(0, Math.min(1, t)) * Math.PI);
  return s * s;
}
