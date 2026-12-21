import { getStore } from '@netlify/blobs';
import { topics } from '../../src/components/searchTopics.mjs';
export const config = {
  path: '/api/search-feedback',
  rateLimit: { windowLimit: 12, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
const result = (status) =>
  Response.json(
    { ok: status === 200 },
    {
      status,
      headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
    },
  );
export async function collect(req, open) {
  if (req.method !== 'POST') return result(405);
  if (req.headers.get('origin') !== new URL(req.url).origin) return result(403);
  if (req.headers.get('content-type') !== 'application/json')
    return result(415);
  const raw = await req.text();
  if (raw.length > 128) return result(400);
  let event;
  try {
    event = JSON.parse(raw);
  } catch {
    return result(400);
  }
  if (!event || Object.keys(event).sort().join() !== 'lang,topic,value')
    return result(400);
  const { lang, topic, value } = event;
  if (
    !['fr', 'nl', 'en'].includes(lang) ||
    !topics.some(([k]) => k === topic) ||
    !['helpful', 'improve', 'missing'].includes(value)
  )
    return result(400);
  try {
    const store = open(),
      key = lang + '/' + new Date().toISOString().slice(0, 7);
    for (let i = 0; i < 5; i++) {
      const prior = await store.getWithMetadata(key, { type: 'json' });
      const data = prior?.data ?? {};
      const counts = (data[topic] ??= { helpful: 0, improve: 0, missing: 0 });
      counts[value]++;
      const saved = await store.setJSON(
        key,
        data,
        prior ? { onlyIfMatch: prior.etag } : { onlyIfNew: true },
      );
      if (saved.modified) return result(200);
    }
  } catch {
    return result(503);
  }
  return result(503);
}
export default (req) =>
  collect(req, () =>
    getStore({ name: 'bv-search-feedback', consistency: 'strong' }),
  );
