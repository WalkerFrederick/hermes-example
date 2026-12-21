import { namedColors } from './named-colors.mjs';

function invalid() {
  throw new TypeError('Expected a named color, #hex, rgb() or rgba() with in-range channels');
}

function channel(token, max) {
  if (!/^[+]?(?:\d*\.)?\d+%?$/.test(token)) invalid();
  const ratio = token.endsWith('%') ? Number(token.slice(0, -1)) / 100 : Number(token) / max;
  if (ratio > 1) invalid();
  return Math.round(ratio * 255).toString(16).padStart(2, '0');
}

/** Normalize named colors, hex and RGB(A) to lowercase #rrggbb[aa].
 * Throws TypeError instead of clamping or resolving contextual CSS expressions.
 */
export function colorToHex(input) {
  if (typeof input !== 'string') invalid();
  const color = input.trim().toLowerCase();
  if (Object.hasOwn(namedColors, color)) return namedColors[color];
  if (/^#[0-9a-f]{3,4}$/.test(color)) return color.replace(/[0-9a-f]/g, '$&$&');
  if (/^#[0-9a-f]{6}(?:[0-9a-f]{2})?$/.test(color)) return color;

  const match = /^rgba?\(([^()]*)\)$/.exec(color);
  if (!match) invalid();
  const values = match[1];
  let rgb, alpha;
  if (values.includes(',')) {
    const parts = values.split(',').map(s => s.trim());
    if (parts.length === 4) alpha = parts.pop();
    if (parts.some(s => s.endsWith('%') !== parts[0].endsWith('%'))) invalid();
    rgb = parts;
  } else {
    const parts = values.split('/');
    if (parts.length > 2) invalid();
    rgb = parts[0].trim().split(/\s+/);
    alpha = parts[1]?.trim();
  }
  if (rgb.length !== 3) invalid();
  const hex = rgb.map(s => channel(s, 255)).join('');
  return '#' + hex + (alpha === undefined ? '' : channel(alpha, 1));
}
