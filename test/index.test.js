const test = require('node:test');
const assert = require('node:assert');
const { sum, multiply } = require('../index');

test('sum 2 + 3 = 5', () => {
  assert.strictEqual(sum(2, 3), 5);
});

test('multiply 4 * 5 = 20', () => {
  assert.strictEqual(multiply(4, 5), 20);
});
