/**
 * Shared terrain elevation helper for the Ancient Indian River-Valley Civilisation.
 * Guarantees crisp level courtyard foundations beneath every monument, a proud northern
 * acropolis ridge for Vijay Mandap, a tranquil southern river channel, and distant hills.
 */

export function hash2(x: number, z: number): number {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function noise2(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

export function fbm(x: number, z: number, octaves = 4): number {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    val += amp * noise2(x * freq, z * freq);
    freq *= 2.02;
    amp *= 0.5;
  }
  return val;
}

function smoothRectBlend(
  x: number,
  z: number,
  cx: number,
  cz: number,
  hw: number,
  hd: number,
  feather: number
): number {
  const dx = Math.max(0, Math.abs(x - cx) - hw);
  const dz = Math.max(0, Math.abs(z - cz) - hd);
  const d = Math.hypot(dx, dz);
  if (d >= feather) return 0;
  const t = 1 - d / feather;
  return t * t * (3 - 2 * t);
}

/** Center Z line of the winding river flowing across the southern valley */
export function getRiverCenterZ(x: number): number {
  return 21.8 + Math.sin(x * 0.085) * 2.2 + Math.cos(x * 0.045) * 1.1;
}

export const RIVER_HALF_WIDTH = 3.8;
export const RIVER_WATER_Y = -0.85;

/** Exact courtyard zones kept flat & clear of random trees */
export const MONUMENT_PADS: {
  cx: number;
  cz: number;
  hw: number;
  hd: number;
  y: number;
}[] = [
  { cx: 0, cz: -2.0, hw: 7.2, hd: 6.8, y: 0.0 }, // Central Baoli Stepwell Plaza
  { cx: 0, cz: 10.6, hw: 6.4, hd: 4.5, y: 0.0 }, // Rajya Dwar
  { cx: -16.5, cz: -2.0, hw: 7.4, hd: 6.4, y: 0.25 }, // Shilpa Mandap
  { cx: 16.5, cz: -2.0, hw: 7.2, hd: 6.4, y: 0.25 }, // Vidya Kendra
  { cx: -12.5, cz: -17.5, hw: 6.8, hd: 6.2, y: 0.65 }, // Gurukul
  { cx: 6.5, cz: -19.5, hw: 8.0, hd: 6.8, y: 2.15 }, // Vijay Mandap Acropolis
  { cx: 12.6, cz: 13.0, hw: 5.5, hd: 4.6, y: 0.15 }, // Sampark Dwar
];

export function isInsideMonumentPad(x: number, z: number, extraPad = 1.4): boolean {
  for (const p of MONUMENT_PADS) {
    if (Math.abs(x - p.cx) < p.hw + extraPad && Math.abs(z - p.cz) < p.hd + extraPad) {
      return true;
    }
  }
  return false;
}

/** Smooth grounded ancient river-valley terrain height */
export function getTerrainHeight(x: number, z: number): number {
  let h = (fbm(x * 0.055 + 3.1, z * 0.055 - 1.7, 3) - 0.45) * 1.4;

  // Softly blend flat monument terrace foundations
  for (const p of MONUMENT_PADS) {
    const w = smoothRectBlend(x, z, p.cx, p.cz, p.hw, p.hd, 5.2);
    if (w > 0) {
      h = h * (1 - w) + p.y * w;
    }
  }

  // Southern approach road pad south of bridge
  const southRoad = smoothRectBlend(x, z, 0, 29.0, 4.5, 5.0, 4.0);
  if (southRoad > 0) {
    h = h * (1 - southRoad) + 0.05 * southRoad;
  }

  // Carve winding southern river channel
  const riverZ = getRiverCenterZ(x);
  const rd = Math.abs(z - riverZ);
  if (rd < RIVER_HALF_WIDTH + 2.6) {
    const rt = 1 - Math.max(0, (rd - 1.6) / (RIVER_HALF_WIDTH + 1.0));
    const depth = rt * rt * (3 - 2 * rt) * 1.75;
    h = Math.min(h, 0.05 - depth);
  }

  // Gentle distant foothill rise beyond the city valley
  const distFromCenter = Math.hypot(x * 0.85, z + 2);
  if (distFromCenter > 34) {
    const mt = (distFromCenter - 34) / 30;
    const ridgeNoise = fbm(x * 0.045, z * 0.045, 4);
    h += mt * mt * (5.5 + ridgeNoise * 13.5);
  }

  return h;
}
