import assert from 'node:assert/strict';
import { serve } from '../netlify/functions/forum.mjs';
const db = new Map();
const store = {
  get: async (k) => db.get(k)?.data,
  getWithMetadata: async (k) => db.get(k),
  delete: async (k) => db.delete(k),
  setJSON: async (k, data, options) => {
    const etag = db.get(k)?.etag;
    if (options.onlyIfNew ? etag : options.onlyIfMatch !== etag)
      return { modified: false };
    db.set(k, { data, etag: (etag || 0) + 1 });
    return { modified: true };
  },
};
const origin = 'https://docs.bativolt.com';
async function call(body, cookie = '', status = 200, from = origin) {
  const r = await serve(
    new Request(origin + '/api/forum', {
      method: body ? 'POST' : 'GET',
      headers: { cookie, origin: from, 'content-type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    }),
    store,
  );
  assert.equal(r.status, status);
  const data = await r.json();
  assert.doesNotMatch(JSON.stringify(data), /example.org|digest|session|salt/);
  return { ...data, cookie: r.headers.get('set-cookie')?.split(';')[0] };
}
const a = {
  action: 'signup',
  email: 'test@example.org',
  name: 'Tester',
  password: 'very long test phrase',
  pro: true,
  accept: 'v1',
};
await call({ ...a, accept: false }, '', 400);
await call(a, '', 403, 'https://evil.example');
const author = await call(a);
assert.equal(author.viewer.pro, true);
const post = {
  action: 'post',
  text: 'Question concernant une ampoule',
  lang: 'fr',
  accept: 'v1',
};
const q = (await call(post, author.cookie)).posts[0];
await call({ ...post, action: 'remove', id: q.id }, '', 401);
const b = await call({ ...a, email: 'b@example.org', pro: false, name: 'Two' });
await call({ action: 'remove', id: q.id }, b.cookie, 403);
await call({ ...post, text: 'hello@example.org' }, b.cookie, 400);
await call(
  { ...post, text: 'Réponse concernant une lampe', parent: q.id },
  b.cookie,
);
assert.equal((await call()).posts.length, 2);
await call({ action: 'erase' }, b.cookie);
await call({ action: 'logout' }, author.cookie);
assert.equal((await call(null, author.cookie)).viewer, null);
const c = await call({ ...a, action: 'login' });
await call({ action: 'erase' }, c.cookie);
assert.equal((await call()).posts.length, 0);
console.log('Forum OK');
