import assert from 'node:assert/strict';
import { test } from 'node:test';
import { remainingSlots } from './packet.js';

test('returns unused slots', () => {
  assert.equal(remainingSlots(5, 2), 3);
});

test('clamps an overbooked packet to zero', () => {
  assert.equal(remainingSlots(2, 5), 0, 'overbooked packets must clamp at zero');
});
