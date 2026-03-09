import { test } from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('sum returns correct result for positive numbers', () => {
  assert.strictEqual(sum(2, 3), 5);
});

test('sum returns correct result for negative numbers', () => {
  assert.strictEqual(sum(-2, -3), -5);
});

test('sum returns correct result for mixed numbers', () => {
  assert.strictEqual(sum(-2, 3), 1);
});

test('sum returns 0 when both arguments are 0', () => {
  assert.strictEqual(sum(0, 0), 0);
});
