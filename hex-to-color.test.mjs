import test from 'node:test';
import assert from 'node:assert/strict';
import { hexToColor } from './hex-to-color.mjs';

test('exact names, case and short forms', () => {
  assert.equal(hexToColor('#FF0000'), 'red');
  assert.equal(hexToColor(' #F00 '), 'red');
  assert.equal(hexToColor('#FfFfFf'), 'white');
  assert.equal(hexToColor('#00000000'), 'transparent');
});

test('aliases resolve to the first matching name', () => {
  assert.equal(hexToColor('#00ffff'), 'aqua');
  assert.equal(hexToColor('#ff00ff'), 'fuchsia');
  assert.equal(hexToColor('#808080'), 'gray');
});

test('no exact match returns literal black', () => {
  assert.equal(hexToColor('#123456'), 'black');
  assert.equal(hexToColor('#AbCdEf'), 'black');
  assert.equal(hexToColor('#12345678'), 'black');
  assert.equal(hexToColor('#ff000080'), 'black');
});

test('rejects non-hex or malformed input', () => {
  for (const value of [null, 42, '', 'red', '#ggg', '#12345', '123456', 'rgb(1,2,3)', '#ff000']) {
    assert.throws(() => hexToColor(value), TypeError);
  }
});
