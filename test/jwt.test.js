const test = require('node:test');
const assert = require('node:assert');
const { signToken, verifyToken } = require('../index');

test('JWT_SECRET mavjud', () => {
  assert.ok(process.env.JWT_SECRET, 'JWT_SECRET o\'rnatilmagan');
  // GitHub Actions jurnalida bu qiymat *** bo'lib ko'rinadi
  console.log('JWT_SECRET =', process.env.JWT_SECRET);
});

test('token yaratish va tekshirish', () => {
  const token = signToken({ userId: 1, role: 'student' });
  const data = verifyToken(token);
  assert.strictEqual(data.userId, 1);
  assert.strictEqual(data.role, 'student');
});

test("noto'g'ri token rad etiladi", () => {
  assert.throws(() => verifyToken('notogri.token.qiymat'));
});
