// Password hashing with Node's built-in crypto.scrypt (no extra package).
// Stored format: "<salt in hex>:<hash in hex>" = 32 + 1 + 128 = 161 characters.
const crypto = require('crypto');
const { promisify } = require('util');

const scrypt = promisify(crypto.scrypt);
const KEY_LENGTH = 64; // bytes

async function hashPassword(password) {
  // A new random salt for every password, so equal passwords get different hashes.
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = await scrypt(password, salt, KEY_LENGTH);
  return salt + ':' + hash.toString('hex');
}

async function verifyPassword(password, stored) {
  const [salt, hashHex] = String(stored).split(':');
  if (!salt || !hashHex) return false;

  const expected = Buffer.from(hashHex, 'hex');
  const actual = await scrypt(password, salt, expected.length);
  // timingSafeEqual takes the same time whether the first or last byte differs.
  return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
}

module.exports = { hashPassword, verifyPassword };
