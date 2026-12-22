import { handle } from '../netlify/functions/report-review.mjs';
import { purge } from '../netlify/functions/purge-reports.mjs';
import assert from 'node:assert/strict';
const db = new Map();
const fake = {
  async set(k, b, o) {
    if (db.has(k)) return { modified: false };
    db.set(k, { metadata: o.metadata, bytes: b });
    return { modified: true };
  },
  async delete(k) {
    db.delete(k);
  },
  async *list() {
    yield { blobs: [...db.keys()].map((key) => ({ key })) };
  },
  async getMetadata(k) {
    return db.get(k);
  },
};
const origin = 'https://docs.bativolt.com';
const request = (headers = {}, body = '%PDF-1.4\n%%EOF') =>
  handle(
    new Request(origin + '/api/report-review', {
      method: 'POST',
      headers: {
        origin,
        'x-removal-token': 'd'.repeat(64),
        'x-consent': 'redacted-review-v1',
        'x-action': 'submit',
        'content-type': 'application/pdf',
        ...headers,
      },
      body,
    }),
    () => fake,
  );
assert.equal(
  (await handle(new Request(origin + '/api/report-review'), () => fake)).status,
  405,
);
assert.equal((await request({ 'x-consent': '' })).status, 403);
assert.equal((await request({ origin: 'https://example.com' })).status, 403);
assert.equal((await request({}, 'not a PDF')).status, 415);
assert.equal((await request({}, 'a'.repeat(4500001))).status, 413);
assert.equal(db.size, 0);
assert.equal((await request()).status, 201);
assert.equal((await request()).status, 409);
await request({ 'x-action': 'withdraw', 'x-removal-token': 'e'.repeat(64) });
assert.equal(db.size, 1);
await request({ 'x-action': 'withdraw' });
assert.equal(db.size, 0);
await request();
await purge(fake, Date.now() + 86400000);
assert.equal(db.size, 1);
await purge(fake, Date.now() + 7 * 86400000);
assert.equal(db.size, 0);
console.log('Consent, origin, type, size, withdrawal, retention OK');
