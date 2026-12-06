import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';
const { parseAndValidateClaims } = mod;

test('edge-ts-jwt-es256-verifier', () => {
  const tok = Buffer.from('{"alg":"HS256"}').toString('base64url') + '.' + Buffer.from('{"sub":"1"}').toString('base64url') + '.s';
  assert.equal(parseAndValidateClaims(tok).claims.sub, '1');
});
