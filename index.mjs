export function parseAndValidateClaims(token, nowSec = Math.floor(Date.now() / 1000), skewSec = 30) {
  const [h, p] = token.split('.');
  const header = JSON.parse(Buffer.from(h, 'base64url').toString('utf8'));
  if (!header.alg || header.alg.toLowerCase() === 'none') throw new Error('alg:none rejected');
  const claims = JSON.parse(Buffer.from(p, 'base64url').toString('utf8'));
  if (claims.exp && claims.exp + skewSec < nowSec) throw new Error('token expired');
  return { header, claims };
}
