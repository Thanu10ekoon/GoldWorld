const test = require('node:test');
const assert = require('node:assert/strict');
const { hashPassword, comparePassword } = require('../src/utils/password');

test('hashPassword creates a verifiable hash', async () => {
  const password = 'GoldWorld123!';
  const hash = await hashPassword(password);
  assert.ok(hash.length > 0, 'hash should not be empty');

  const matches = await comparePassword(password, hash);
  assert.equal(matches, true, 'password should validate against hash');

  const mismatched = await comparePassword('wrong-password', hash);
  assert.equal(mismatched, false, 'incorrect password must fail');
});
