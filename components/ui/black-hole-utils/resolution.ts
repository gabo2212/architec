/** Backing-store cap. devicePixelRatio 2 plus a fullscreen laptop is a 1440p+ ray march. */
export const MAX_DEVICE_PIXEL_RATIO = 1.25;
export const MAX_LONG_EDGE = 1280;

/** Bloom chain resolution relative to the capped scene target. */
export const BLOOM_SCALE = 0.25;

export function cappedBackingStore(
  cssWidth: number,
  cssHeight: number,
  devicePixelRatio: number,
): readonly [number, number] {
  const dpr = Math.min(MAX_DEVICE_PIXEL_RATIO, Math.max(1, devicePixelRatio || 1));
  let width = Math.max(1, Math.round(cssWidth * dpr));
  let height = Math.max(1, Math.round(cssHeight * dpr));
  const longEdge = Math.max(width, height);
  if (longEdge > MAX_LONG_EDGE) {
    const scale = MAX_LONG_EDGE / longEdge;
    width = Math.max(1, Math.round(width * scale));
    height = Math.max(1, Math.round(height * scale));
  }
  return [width, height];
}
