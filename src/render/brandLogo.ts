/**
 * GREEN TURF logo image, shared by the 3D scene (pitch centre, LED boards). Loads BRAND.logoPath once.
 * Resolves to null if the file is missing, so callers draw the text-only lockup instead; nothing throws.
 * (GREEN TURF modification — not part of the original Open Clutch XI source.)
 */
import { BRAND } from '../brand';

/** GREEN is drawn in this green, TURF in white, everywhere in the game. */
export const BRAND_GREEN = '#22c55e';
export const BRAND_WHITE = '#ffffff';

export function brandLogoUrl(): string {
  const base = import.meta.env?.BASE_URL ?? './';
  return `${base}${BRAND.logoPath}`;
}

let cached: Promise<HTMLImageElement | null> | null = null;

export function loadBrandLogo(): Promise<HTMLImageElement | null> {
  if (cached) return cached;
  cached = new Promise((resolve) => {
    if (typeof Image === 'undefined') {
      resolve(null);
      return;
    }
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img.naturalWidth > 0 && img.naturalHeight > 0 ? img : null);
    img.onerror = () => resolve(null);
    img.src = brandLogoUrl();
  });
  return cached;
}

const FONT_STACK = '"Inter Variable", Inter, "Segoe UI", Helvetica, Arial, sans-serif';

/**
 * Draws [logo] GREEN TURF (…) centred in a box. `segs` are [text, colour] words drawn left to right.
 * The whole lockup shrinks to fit `maxW`. `outline` adds a dark edge so the white/green text reads on grass.
 */
export function drawLockup(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  maxW: number,
  h: number,
  segs: readonly (readonly [string, string])[],
  logo: HTMLImageElement | null,
  outline: boolean,
): void {
  let fs = h * 0.6;
  const setFont = () => (ctx.font = `italic 900 ${fs}px ${FONT_STACK}`);
  setFont();
  const space = ctx.measureText(' ').width;
  const textW = () => segs.reduce((w, s, i) => w + ctx.measureText(s[0]).width + (i ? space : 0), 0);
  const aspect = logo ? logo.naturalWidth / logo.naturalHeight : 0;
  let logoH = h * 0.92;
  let logoW = logo ? Math.min(logoH * aspect, h * 1.6) : 0;
  let gap = logo ? h * 0.14 : 0;
  let total = logoW + gap + textW();
  if (total > maxW) {
    const k = maxW / total;
    fs *= k;
    logoH *= k;
    logoW *= k;
    gap *= k;
    setFont();
    total = logoW + gap + textW();
  }
  let x = cx - total / 2;
  if (logo) {
    ctx.save();
    if (outline) {
      ctx.shadowColor = 'rgba(0,0,0,0.55)';
      ctx.shadowBlur = h * 0.08;
    }
    ctx.drawImage(logo, x, cy - logoH / 2, logoW, logoH);
    ctx.restore();
    x += logoW + gap;
  }
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  segs.forEach(([word, colour], i) => {
    if (i) x += space;
    const y = cy + fs * 0.04;
    if (outline) {
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.6)';
      ctx.shadowBlur = fs * 0.18;
      ctx.lineWidth = fs * 0.14;
      ctx.strokeStyle = 'rgba(4,22,10,0.9)';
      ctx.strokeText(word, x, y);
      ctx.restore();
    }
    ctx.fillStyle = colour;
    ctx.fillText(word, x, y);
    x += ctx.measureText(word).width;
  });
}
