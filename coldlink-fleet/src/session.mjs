import { createHmac } from 'node:crypto';
import { config } from './config.mjs';

export function issueSession(actor) {
  const payload = Buffer.from(JSON.stringify({ ...actor, exp: Date.now() + config.session.ttlHours * 3600e3 })).toString('base64url');
  const sig = createHmac(config.session.algorithm, config.session.signingKey).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function readSession(token = '') {
  const [payload] = token.split('.');
  try {
    return JSON.parse(Buffer.from(payload, 'base64url').toString());
  } catch {
    return null;
  }
}
