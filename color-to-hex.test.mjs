import test from 'node:test';
import assert from 'node:assert/strict';
import { colorToHex } from './color-to-hex.mjs';

test('named colors and transparency', () => {
  assert.equal(colorToHex(' ReBeccAPurple '), '#663399');
  assert.equal(colorToHex('aliceblue'), '#f0f8ff');
  assert.equal(colorToHex('transparent'), '#00000000');
});

test('expands short hex and preserves explicit alpha', () => {
  for (const [input, expected] of [['#F0b','#ff00bb'], ['#AbC3','#aabbcc33'], ['#12AC09','#12ac09'], ['#00AAbbFF','#00aabbff']]) {
    assert.equal(colorToHex(input), expected);
  }
});

test('comma and space RGB, percentages and alpha', () => {
  assert.equal(colorToHex('rgb(255, 0, 16)'), '#ff0010');
  assert.equal(colorToHex('rgb(100% 50% 0% / .5)'), '#ff800080');
  assert.equal(colorToHex('rgba(1,2,3,25%)'), '#01020340');
});

test('rejects invalid, out-of-range, or unsupported values', () => {
  for (const value of [null, 42, '', '#ggg', '#12345', '123', 'constructor', 'rgb(,1,2)', 'rgb(1 2)', 'rgb(1,2 3)', 'rgb(256 0 0)', 'rgb(-1 2 3)', 'rgba(0,0,0,1.2)', 'rgb(1 2 3 / )','rgb(0 0 0 / 0 / 1)']) {
    assert.throws(() => colorToHex(value), TypeError);
  }
});
