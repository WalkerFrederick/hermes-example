const { test } = require('node:test');
const assert = require('node:assert/strict');
const { pickActivity, averageRating } = require('./activity-picker');

test('first and last activities are reachable', () => {
  const original = Math.random;
  try {
    Math.random = () => 0;
    assert.equal(pickActivity(['first', 'last']), 'first');
    Math.random = () => 0.999999;
    assert.equal(pickActivity(['first', 'last']), 'last');
  } finally { Math.random = original; }
});

test('single activity is selected', () => {
  assert.equal(pickActivity(['only']), 'only');
});

test('empty activities throw', () => {
  assert.throws(() => pickActivity([]), RangeError);
});

test('ratings average numbers and numeric strings', () => {
  assert.equal(averageRating([4, 5, 3]), 4);
  assert.equal(averageRating(['4', '5', '3']), 4);
});

test('empty ratings throw', () => {
  assert.throws(() => averageRating([]), RangeError);
});

test('invalid ratings throw', () => {
  for (const invalid of ['', ' ', 'nope', NaN, Infinity, null, true, {}, []]) {
    assert.throws(() => averageRating([invalid]), TypeError);
  }
});
