import assert from 'node:assert/strict';
import publicForum, { serve } from '../netlify/functions/forum.mjs';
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
const intake = 'moderation/pending-v1';
const legacy = {data:[{id:'legacy', author:{id:'unrelated'}, text:'historical private fixture'}], etag:1};
db.set('posts', legacy);
const submission = await call(post, author.cookie);
assert.deepEqual(submission.posts, []);
const q = submission.mine[0];
assert.equal(q.status, 'pending');
assert.deepEqual(Object.keys(q).sort(), ['at','id','lang','status']);
assert.equal(db.get(intake).data[0].text, post.text);
assert.deepEqual((await call()).posts, []);
assert.deepEqual((await call()).mine, []);
assert.deepEqual(db.get('posts'), legacy);
await call({ action:'remove', id:q.id }, '', 401);
const b = await call({ ...a, email:'b@example.org', pro:false, name:'Two' });
await call({ action:'remove', id:q.id }, b.cookie, 403);
assert.deepEqual((await call(null,b.cookie)).mine, []);
await call({ ...post, text:'hello@example.org' }, b.cookie, 400);
await call({ ...post, parent:q.id }, b.cookie, 400);
const reply = await call({ ...post, parent:'lampe-qui-clignote', text:'Retour au sujet de la lampe' }, b.cookie);
const rb = reply.mine[0];
assert.equal(rb.status, 'pending');
for (const [status,canonicalId,expected] of [
  ['approved','unknown-editorial-id','pending'],
  ['duplicate','lampe-qui-clignote','duplicate'],
  ['rejected',null,'rejected'],
]) {
  db.set('moderation/decisions-v1/'+rb.id,{data:{status,canonicalId,audit:{reviewer:'operator-fixture',reason:'unit test',at:rb.at+1}},etag:1});
  const mine=(await call(null,b.cookie)).mine[0];
  assert.equal(mine.status,expected);
  assert.ok(!('audit' in mine) && !('text' in mine));
  assert.deepEqual((await call()).mine,[]);
}
await call({ action:'remove', id:q.id }, author.cookie);
assert.equal((await call(null,author.cookie)).mine[0].status,'withdrawn');
assert.ok(!('text' in db.get(intake).data.find(r=>r.id===q.id)));
await call({ action:'erase' }, b.cookie);
assert.ok(!db.get(intake).data.some(r=>r.id===rb.id));
assert.ok(!db.has('moderation/decisions-v1/'+rb.id));
await call({ action:'logout' }, author.cookie);
assert.equal((await call(null, author.cookie)).viewer,null);
const c=await call({ ...a, action:'login' });
await call({ action:'erase' }, c.cookie);
assert.equal(db.get(intake).data.length,0);
assert.deepEqual(db.get('posts').data, legacy.data);
assert.deepEqual((await call()).posts,[]);
delete process.env.BATIVOLT_FORUM_INTAKE;
const off=await publicForum(new Request(origin+'/api/forum'));
assert.deepEqual(await off.json(), {readOnly:true,viewer:null,posts:[],mine:[]});
const denied=await publicForum(new Request(origin+'/api/forum',{method:'POST'}));
assert.equal(denied.status,403);
console.log('Private moderation: anonymous, owners, withdrawal, rejection, duplicate, default gate and legacy preservation OK');
