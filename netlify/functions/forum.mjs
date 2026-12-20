import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import review from '../../src/data/forum.json' with { type: 'json' };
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
        await change(store, 'posts', (rows = []) => {
          if (!rows.some((r) => r.id === id && r.author.id === uid)) fail(403);
          return rows.filter((r) => r.id !== id && r.parent !== id);
        });
      } else if (action === 'post') {
        if (
          typeof text !== 'string' ||
          text.trim().length < 12 ||
          text.length > 1100 ||
          bad(text) ||
          !['fr', 'nl', 'en'].includes(lang) ||
          b.accept !== 'v1'
        )
          fail();
        await change(store, 'posts', (rows = []) => {
          if (
            parent &&
            ![
              'lampe-qui-clignote',
              'mise-en-conformite-appartement-bruxelles',
              'schema-electriques-absents',
            ].includes(parent) &&
            !rows.some(
              (r) =>
                r.id === parent &&
                !r.parent &&
                r.lang === lang &&
                !review.hidden.includes(r.id) &&
                !review.duplicates[r.id],
            )
          )
            fail();
          if (
            rows.some(
              (r) =>
                r.parent === (parent || null) && fold(r.text) === fold(text),
            )
          )
            fail(409);
          if (
            rows.length >= 3000 ||
            rows.some((r) => r.author.id === uid && now - r.at < 15000)
          )
            fail(429);
          return [
            {
              id: random(),
              author: user.profile,
              text: text.trim(),
              parent: parent || null,
              lang,
              at: now,
            },
            ...rows,
          ];
        });
      } else fail();
    }
    const rows = (await store.get('posts', { type: 'json' })) || [];
    const visible = rows.filter(
      (r) => !review.hidden.includes(r.id) && !review.hidden.includes(r.parent),
    );
    const posts = visible.map((r) => {
      const answer = review.answers.find((a) => a.id === r.id);
      return {
        ...r,
        text: answer?.question || r.text,
        ...(review.duplicates[r.id]
          ? { duplicate: review.duplicates[r.id], text: '' }
          : {}),
      };
    });
    return json({ viewer: user?.profile || null, posts }, 200, token);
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
// Public launch gate: the editorial examples remain available on the static
// page. Until submission and approval are separated, never load the live store
// here, even for reads. The existing data is left intact.
export default function publicForum(req) {
  if (req.method === 'GET') return json({ readOnly: true, viewer: null, posts: [] });
  if (req.method === 'POST') return json({ readOnly: true, error: 'read_only' }, 403);
  return json({ readOnly: true }, 405);
}
