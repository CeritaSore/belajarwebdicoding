import { test } from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

test('should return sum of two positive numbers', () => {
  assert.strictEqual(sum(2, 3), 5);
  assert.strictEqual(sum(10, 20), 30);
  assert.strictEqual(sum(0, 0), 0);
});

test('should return 0 when first argument is not a number', () => {
  assert.strictEqual(sum('5', 3), 0);
  assert.strictEqual(sum(null, 3), 0);
  assert.strictEqual(sum(undefined, 3), 0);
  assert.strictEqual(sum({}, 3), 0);
});

test('should return 0 when second argument is not a number', () => {
  assert.strictEqual(sum(5, '3'), 0);
  assert.strictEqual(sum(5, null), 0);
  assert.strictEqual(sum(5, undefined), 0);
  assert.strictEqual(sum(5, {}), 0);
});

test('should return 0 when both arguments are not numbers', () => {
  assert.strictEqual(sum('5', '3'), 0);
  assert.strictEqual(sum(null, null), 0);
});

test('should return 0 when first argument is negative', () => {
  assert.strictEqual(sum(-5, 3), 0);
  assert.strictEqual(sum(-10, 10), 0);
});

test('should return 0 when second argument is negative', () => {
  assert.strictEqual(sum(5, -3), 0);
  assert.strictEqual(sum(10, -10), 0);
});

test('should return 0 when both arguments are negative', () => {
  assert.strictEqual(sum(-5, -3), 0);
});
