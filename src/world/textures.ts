import * as THREE from 'three';

/**
 * Lightweight cached procedural CanvasTexture generators for authentic
 * ancient Indian architectural materials (zero external image 404s).
 */
const textureCache = new Map<string, THREE.CanvasTexture>();

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function finalize(key: string, canvas: HTMLCanvasElement, repeatX = 1, repeatY = 1): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

/** Warm dressed sandstone ashlar block masonry with subtle carved horizontal band */
export function getSandstoneTexture(variant: 'warm' | 'red' | 'dark' = 'warm', rx = 2, ry = 2): THREE.CanvasTexture {
  const key = `sandstone-${variant}-${rx}-${ry}`;
  if (textureCache.has(key)) return textureCache.get(key)!;

  const [c, ctx] = makeCanvas(256, 256);
  const base =
    variant === 'red' ? '#b06444' : variant === 'dark' ? '#916e4e' : '#c8a378';
  const alt =
    variant === 'red' ? '#a05739' : variant === 'dark' ? '#816042' : '#bc966a';
  const mortar =
    variant === 'red' ? '#703824' : variant === 'dark' ? '#58412b' : '#8a6c49';

  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 256);

  const rows = 8;
  const rh = 256 / rows;
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * 32;
    const cols = 4;
    const cw = 256 / cols;
    for (let k = -1; k <= cols; k++) {
      const shade = ((r * 7 + k * 13) & 3) * 0.035;
      ctx.fillStyle = (r + k) % 2 === 0 ? base : alt;
      ctx.fillRect(k * cw + offset + 2, r * rh + 2, cw - 4, rh - 4);
      // subtle weathering tint
      ctx.fillStyle = `rgba(60,38,20,${shade})`;
      ctx.fillRect(k * cw + offset + 2, r * rh + 2, cw - 4, rh - 4);
    }
    ctx.fillStyle = mortar;
    ctx.fillRect(0, r * rh, 256, 2);
  }

  // Fine stone grain speckles
  for (let i = 0; i < 650; i++) {
    const x = (i * 73) % 256;
    const y = (i * 137) % 256;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,244,225,0.08)' : 'rgba(65,40,20,0.09)';
    ctx.fillRect(x, y, 2, 2);
  }

  return finalize(key, c, rx, ry);
}

/** Warm cream carved marble with soft natural veining */
export function getMarbleTexture(rx = 2, ry = 2): THREE.CanvasTexture {
  const key = `marble-${rx}-${ry}`;
  if (textureCache.has(key)) return textureCache.get(key)!;

  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#ece3d2';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(165, 145, 118, 0.28)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 10; i++) {
    ctx.beginPath();
    ctx.moveTo(0, i * 26);
    ctx.bezierCurveTo(85, i * 26 + 18, 170, i * 26 - 14, 256, i * 26 + 8);
    ctx.stroke();
  }
  // Subtle geometric border tile
  ctx.strokeStyle = 'rgba(140, 120, 92, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(4, 4, 248, 248);
  ctx.strokeRect(128, 4, 124, 124);
  ctx.strokeRect(4, 128, 124, 124);

  return finalize(key, c, rx, ry);
}

/** Courtyard flagstone sandstone paving */
export function getFlagstoneTexture(rx = 4, ry = 4): THREE.CanvasTexture {
  const key = `flagstone-${rx}-${ry}`;
  if (textureCache.has(key)) return textureCache.get(key)!;

  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#b4946e';
  ctx.fillRect(0, 0, 256, 256);

  const tiles = 4;
  const s = 256 / tiles;
  const tones = ['#c5a47d', '#ba9971', '#cfa87e', '#b5936a'];
  for (let y = 0; y < tiles; y++) {
    for (let x = 0; x < tiles; x++) {
      ctx.fillStyle = tones[(x * 3 + y * 5) % tones.length];
      ctx.fillRect(x * s + 2, y * s + 2, s - 4, s - 4);
      ctx.strokeStyle = 'rgba(92, 68, 42, 0.35)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x * s + 1, y * s + 1, s - 2, s - 2);
    }
  }
  // Inner decorative geometric diamond motif hint
  ctx.strokeStyle = 'rgba(110, 78, 44, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(128, 18);
  ctx.lineTo(238, 128);
  ctx.lineTo(128, 238);
  ctx.lineTo(18, 128);
  ctx.closePath();
  ctx.stroke();

  return finalize(key, c, rx, ry);
}

/** Traditional ribbed terracotta roof tile pattern */
export function getTerracottaTexture(rx = 2, ry = 2): THREE.CanvasTexture {
  const key = `terracotta-${rx}-${ry}`;
  if (textureCache.has(key)) return textureCache.get(key)!;

  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#9d4c32';
  ctx.fillRect(0, 0, 256, 256);

  const cols = 12;
  const cw = 256 / cols;
  for (let i = 0; i < cols; i++) {
    const grad = ctx.createLinearGradient(i * cw, 0, (i + 1) * cw, 0);
    grad.addColorStop(0, '#78341f');
    grad.addColorStop(0.5, '#b85c3e');
    grad.addColorStop(1, '#78341f');
    ctx.fillStyle = grad;
    ctx.fillRect(i * cw, 0, cw, 256);
  }
  for (let y = 0; y < 256; y += 32) {
    ctx.fillStyle = 'rgba(55, 22, 12, 0.36)';
    ctx.fillRect(0, y, 256, 3);
  }

  return finalize(key, c, rx, ry);
}

/** Carved dark teak wood texture for traditional doors & pillars */
export function getWoodTexture(rx = 1, ry = 1): THREE.CanvasTexture {
  const key = `wood-${rx}-${ry}`;
  if (textureCache.has(key)) return textureCache.get(key)!;

  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#5a3822';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 48; i++) {
    const x = i * 5.4;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(35,18,8,0.28)' : 'rgba(130,86,52,0.18)';
    ctx.fillRect(x, 0, 3, 256);
  }
  ctx.strokeStyle = '#3b2212';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 236, 236);
  ctx.strokeRect(128, 10, 118, 236);

  return finalize(key, c, rx, ry);
}

/** Framed high-contrast exhibition plate texture for Shilpa Mandap project displays */
export function getProjectPlateTexture(
  title: string,
  category: string,
  badge?: string,
  accentHex = '#b45309'
): THREE.CanvasTexture {
  const key = `plate-${title}-${badge ?? ''}`;
  if (textureCache.has(key)) return textureCache.get(key)!;

  const [c, ctx] = makeCanvas(512, 320);

  // Warm parchment-ivory museum plate inside sandstone frame
  ctx.fillStyle = '#f6efe2';
  ctx.fillRect(0, 0, 512, 320);

  // Fine double bronze border
  ctx.strokeStyle = '#8b6339';
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 12, 488, 296);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, 464, 272);

  // Subtle top accent band
  ctx.fillStyle = accentHex;
  ctx.fillRect(24, 24, 464, 14);

  // Category eyebrow
  ctx.fillStyle = '#7c5c3e';
  ctx.font = '600 18px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(category.toUpperCase(), 256, 98);

  // Main title
  ctx.fillStyle = '#2c1e12';
  ctx.font = '700 42px "Space Grotesk", system-ui, sans-serif';
  ctx.fillText(title, 256, 162);

  // Decorative divider
  ctx.fillStyle = '#b48b5c';
  ctx.fillRect(186, 186, 140, 3);

  // Badge or action hint
  if (badge) {
    ctx.fillStyle = '#065f46';
    ctx.font = '700 21px Inter, system-ui, sans-serif';
    ctx.fillText(`★ ${badge}`, 256, 232);
  } else {
    ctx.fillStyle = '#6e563c';
    ctx.font = '500 20px Inter, system-ui, sans-serif';
    ctx.fillText('Click plaque to inspect project', 256, 232);
  }

  return finalize(key, c, 1, 1);
}

/** Carved stone stele plate texture for Vidya Kendra / Gurukul */
export function getSteleTexture(title: string, subtitle: string, value?: string): THREE.CanvasTexture {
  const key = `stele-${title}-${subtitle}-${value ?? ''}`;
  if (textureCache.has(key)) return textureCache.get(key)!;

  const [c, ctx] = makeCanvas(256, 320);
  ctx.fillStyle = '#e5d4b7';
  ctx.fillRect(0, 0, 256, 320);

  ctx.strokeStyle = '#7c5a38';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 236, 300);

  ctx.fillStyle = '#8b5e34';
  ctx.font = '600 18px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(subtitle.toUpperCase(), 128, 72);

  ctx.fillStyle = '#2a1c10';
  ctx.font = '700 28px "Space Grotesk", system-ui, sans-serif';
  // Simple wrap if long
  const words = title.split(' ');
  let line = '';
  let y = 132;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (test.length > 13 && line) {
      ctx.fillText(line, 128, y);
      line = w;
      y += 34;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, 128, y);

  if (value) {
    ctx.fillStyle = '#9a3412';
    ctx.font = '700 38px "Space Grotesk", system-ui, sans-serif';
    ctx.fillText(value, 128, 258);
  }

  return finalize(key, c, 1, 1);
}
