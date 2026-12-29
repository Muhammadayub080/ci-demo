const test = require('node:test');
const assert = require('node:assert');
const { sum, multiply, subtract } = require('../index');

test('sum 2 + 3 = 5', () => {
  assert.strictEqual(sum(2, 3), 6);
});

test('multiply 4 * 5 = 20', () => {
  assert.strictEqual(multiply(4, 5), 20);
});

test('subtract 10 - 4 = 6', () => {
  assert.strictEqual(subtract(10, 4), 6);
});
