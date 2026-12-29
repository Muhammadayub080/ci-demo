const jwt = require('jsonwebtoken');

function sum(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

function subtract(a, b) {
  return a - b;
}

function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET topilmadi');
  return secret;
}

function signToken(payload) {
  return jwt.sign(payload, getSecret(), { expiresIn: '1h' });
}

function verifyToken(token) {
  return jwt.verify(token, getSecret());
}

module.exports = { sum, multiply, subtract, signToken, verifyToken };
