import { getStore } from '@netlify/blobs';
import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import review from '../../src/data/forum.json' with { type: 'json' };
import examples from '../../src/data/examples.json' with { type: 'json' };
const intakeKey = 'moderation/pending-v1';
const decisionKey = (id) => 'moderation/decisions-v1/' + id;
const canReference = (id, lang) => [...examples, ...review.answers].some(
  (item) => item.id === id && item.lang === lang && !review.hidden.includes(id) && !Object.hasOwn(review.duplicates, id),
);
const disposition = (row, reviewDecision) => {
  if (row.status === 'withdrawn') return 'withdrawn';
  const {status, canonicalId, audit} = reviewDecision || {};
  if (typeof audit?.reviewer !== 'string' || !audit.reviewer.trim() ||
      typeof audit.reason !== 'string' || !audit.reason.trim() ||
      !Number.isFinite(audit.at) || audit.at < row.at) return 'pending';
  if (status === 'rejected') return 'rejected';
  if (status === 'duplicate' && canReference(canonicalId, row.lang)) return 'duplicate';
  if (status === 'approved' && canReference(canonicalId, row.lang) &&
      review.answers.some((item) => item.id === canonicalId && item.lang === row.lang)) return 'approved';
  return 'pending';
};
export const config = {
  path: '/api/forum',
  rateLimit: { windowLimit: 25, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
const hash = (x) => createHash('sha256').update(x).digest('hex');
const random = () => randomBytes(24).toString('hex');
const derive = (pw, salt) =>
  promisify(scrypt)(pw, salt, 64, { N: 32768, r: 8, p: 3, maxmem: 67108864 });
const cookie = '__Host-bvforum';
const fail = (code = 400) => {
  throw new Error('invalid', { cause: code });
};
const fold = (s) =>
  s
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, '');
const bad = (s) =>
  /[@<>]|\p{Cf}|https?:|www\.|(?:\d[\s./+-]*){8}|(?:connard|salope|fuck you|klootzak)/iu.test(
    s,
  );
const json = (body, status = 200, token) =>
  Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex',
      ...(token !== undefined
        ? {
            'Set-Cookie':
              cookie +
              '=' +
              token +
              '; Max-Age=' +
              (token ? 604800 : 0) +
              '; Path=/; Secure; HttpOnly; SameSite=Strict',
          }
        : {}),
    },
  });
async function change(store, key, fn) {
  for (let i = 0; i < 5; i++) {
    const previous = await store.getWithMetadata(key, { type: 'json' });
    const value = fn(previous?.data);
    const saved = await store.setJSON(
      key,
      value,
      previous ? { onlyIfMatch: previous.etag } : { onlyIfNew: true },
    );
    if (saved.modified) return value;
  }
  fail(409);
}
export async function serve(req, store) {
  try {
    const post = req.method === 'POST';
    if (!post && req.method !== 'GET') fail(405);
    if (
      post &&
      (req.headers.get('origin') !== new URL(req.url).origin ||
        req.headers.get('content-type')?.split(';')[0] !== 'application/json')
    )
      fail(403);
    const raw = post ? await req.text() : '{}';
    if (raw.length > 4096) fail(413);
    const b = JSON.parse(raw);
    if (!b || typeof b !== 'object') fail();
    const { action, email, password, name, pro, text, parent, lang, id } = b;
    const now = Date.now();
    let token;
    let [, key, secret] =
      req.headers
        .get('cookie')
        ?.match(
          /(?:^|; )__Host-bvforum=([0-9a-f]{64})\.([0-9a-f]{48})(?:;|$)/,
        ) || [];
    const account = key ? 'accounts/' + key : null;
    let user = account ? await store.get(account, { type: 'json' }) : null;
    if (!user || user.expires <= now || user.session !== hash(secret))
      user = null;
    if (post && ['signup', 'login'].includes(action)) {
      if (
        typeof email !== 'string' ||
        email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        typeof password !== 'string' ||
        password.length < 15 ||
        password.length > 160
      )
        fail();
      key = hash(email.toLowerCase().trim());
      const path = 'accounts/' + key,
        existing = await store.get(path, { type: 'json' });
      const salt = existing?.salt || random(),
        digest = await derive(password, salt);
      const code = random();
      const session = { session: hash(code), expires: now + 604800000 };
      if (action === 'signup') {
        if (
          b.accept !== 'v1' ||
          typeof pro !== 'boolean' ||
          typeof name !== 'string' ||
          !/^[\p{L}\p{N} _-]{2,32}$/u.test(name) ||
          fold(name).length < 2 ||
          bad(name) ||
          /bativolt|admin|moderator|moderateur|support/.test(fold(name))
        )
          fail();
        user = {
          profile: { id: random(), name, pro },
          salt,
          digest: digest.toString('hex'),
          terms: 'v1',
          since: now,
          ...session,
        };
        if (!(await store.setJSON(path, user, { onlyIfNew: true })).modified)
          fail(409);
      } else {
        if (
          !existing ||
          !timingSafeEqual(digest, Buffer.from(existing.digest, 'hex'))
        )
          fail(401);
        user = await change(store, path, (u) =>
          u?.digest === existing.digest ? { ...u, ...session } : fail(401),
        );
      }
      token = key + '.' + code;
    } else if (post) {
      if (!user) fail(401);
      const uid = user.profile.id;
      if (action === 'logout' || action === 'erase') {
        await change(store, account, (u) =>
          u?.session === user.session
            ? { ...u, session: null, expires: 0 }
            : fail(401),
        );
        if (action === 'erase') {
          const mine = ((await store.get(intakeKey, {type:'json'})) || []).filter((r) => r.owner === uid);
          await change(store, intakeKey, (rows = []) => rows.filter((r) => r.owner !== uid));
          await Promise.all(mine.map((r) => store.delete(decisionKey(r.id))));
          // Historical data remains untouched except for an authenticated
          // request by its owner to erase their existing account and posts.
          await change(store, 'posts', (rows = []) => {
            const removed = rows
              .filter((r) => r.author.id === uid)
              .map((r) => r.id);
            return rows.filter(
              (r) => !removed.includes(r.id) && !removed.includes(r.parent),
            );
          });
          await store.delete(account);
        }
        user = null;
        token = '';
      } else if (action === 'remove') {
        await change(store, intakeKey, (rows = []) => {
          if (!rows.some((r) => r.id === id && r.owner === uid && r.status === 'pending')) fail(403);
          return rows.map((r) =>
            r.id === id ? { id: r.id, owner: uid, lang: r.lang, at: r.at, status: 'withdrawn' } : r,
          );
        });
      } else if (action === 'post') {
        if (
          typeof text !== 'string' ||
          text.trim().length < 12 ||
          text.length > 1100 ||
          bad(text) ||
          !['fr', 'nl', 'en'].includes(lang) ||
          b.accept !== 'v1' ||
          (parent != null && (typeof parent !== 'string' || !canReference(parent, lang)))
        ) fail();
        await change(store, intakeKey, (rows = []) => {
          const own = rows.filter((r) => r.owner === uid);
          if (own.some((r) => r.status === 'pending' && r.parent === (parent || null) && fold(r.text) === fold(text))) fail(409);
          if (rows.length >= 3000 || own.some((r) => now - r.at < 15000)) fail(429);
          return [{
            id: random(),
            owner: uid,
            parent: parent || null,
            lang,
            text: text.trim(),
            terms: 'v1',
            status: 'pending',
            at: now,
          }, ...rows];
        });
      } else fail();
    }
    // The site is sourced exclusively from checked-in editorial records.
    // Do not serve legacy or queued content, even if a status was edited.
    const ownership = user
      ? ((await store.get(intakeKey, { type: 'json' })) || [])
          .filter((row) => row.owner === user.profile.id).slice(0, 30)
      : [];
    const mine = await Promise.all(ownership.map(async (row) => {
      const decision = row.status === 'withdrawn' ? null : await store.get(decisionKey(row.id), {type:'json'});
      const status = disposition(row, decision);
      return {
        id: row.id, lang: row.lang, at: row.at, status,
        ...(['approved','duplicate'].includes(status) ? { canonicalId: decision.canonicalId } : {}),
      };
    }));
    return json({ readOnly: false, viewer: user?.profile || null, posts: [], mine }, 200, token);
  } catch (e) {
    return json(
      {},
      e instanceof SyntaxError
        ? 400
        : Number.isInteger(e.cause) && e.cause >= 400 && e.cause <= 599
          ? e.cause
          : 503,
    );
  }
}
export default function forum(req) {
  // Activate this only after the authorised moderator workflow is verified.
  if (process.env.BATIVOLT_FORUM_INTAKE !== 'private') {
    if (req.method === 'GET') return json({ readOnly: true, viewer: null, posts: [], mine: [] });
    if (req.method === 'POST') return json({ readOnly: true, error: 'read_only' }, 403);
    return json({ readOnly: true }, 405);
  }
  return serve(req, getStore({ name: 'bv-forum-v1', consistency: 'strong' }));
}
