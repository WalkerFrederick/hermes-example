import { namedColors } from './named-colors.mjs';

// First CSS name wins for aliased values: '#00ffff' → 'aqua', not 'cyan'.
const BY_HEX = new Map();
for (const [name, hex] of Object.entries(namedColors)) {
  if (!BY_HEX.has(hex)) BY_HEX.set(hex, name);
}

function invalid() {
  throw new TypeError('Expected a #hex color string');
}

/** Return the CSS color name for a hex value, or 'black' when there is no exact named match.
 * Accepts #rgb, #rgba, #rrggbb and #rrggbbaa (case-insensitive); short forms expand first.
 * Aliases resolve to the first matching name. No rgb()/rgba() fallback.
 */
export function hexToColor(input) {
  if (typeof input !== 'string') invalid();
  let color = input.trim().toLowerCase();
  if (/^#[0-9a-f]{3,4}$/.test(color)) color = '#' + color.slice(1).replace(/[0-9a-f]/g, '$&$&');
  if (!/^#[0-9a-f]{6}(?:[0-9a-f]{2})?$/.test(color)) invalid();
  return BY_HEX.get(color) ?? 'black';
}
