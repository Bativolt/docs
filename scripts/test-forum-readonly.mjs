import assert from 'node:assert/strict';
import publicForum from '../netlify/functions/forum.mjs';
const route = 'https://example.test/api/forum';
const anon = await publicForum(new Request(route));
assert.equal(anon.status, 200);
assert.equal(anon.headers.get('x-robots-tag'), 'noindex');
assert.deepEqual(await anon.json(), { readOnly: true, viewer: null, posts: [] });
for (const action of ['signup', 'login', 'post', 'erase']) {
  const response = await publicForum(new Request(route, {
    method: 'POST', headers: {'Content-Type': 'application/json', Origin:'https://example.test'},
    body: JSON.stringify({action})
  }));
  assert.equal(response.status, 403, action);
  assert.deepEqual(await response.json(), {readOnly: true, error:'read_only'});
}
console.log('Anonymous forum is read-only; public writes do not touch storage');
