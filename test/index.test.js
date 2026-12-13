import test from 'node:test';
import assert from 'node:assert';
import { add } from '../dist/index.js';

test('add', () => {
  assert.strictEqual(add(1, 1), 2);
});