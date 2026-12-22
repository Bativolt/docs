import { getStore } from '@netlify/blobs';
import { createHash } from 'node:crypto';
export const config = {
  path: '/api/report-review',
  rateLimit: { windowLimit: 6, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
const response = (status, body = {}) =>
  Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex',
    },
  });
const max = 4500000;
export async function handle(req, storage) {
  if (req.method !== 'POST') return response(405);
  if (
    req.headers.get('origin') !== 'https://docs.bativolt.com' ||
    new URL(req.url).hostname !== 'docs.bativolt.com'
  )
    return response(403);
  const token = req.headers.get('x-removal-token');
  if (!/^[a-f0-9]{64}$/.test(token || '')) return response(400);
  const id = createHash('sha256').update(token).digest('hex');
  const key = 'pending/' + id + '.pdf';
  try {
    if (req.headers.get('x-action') === 'withdraw') {
      await storage().delete(key);
      return response(200, { removed: true });
    }
    if (
      req.headers.get('x-action') !== 'submit' ||
      req.headers.get('x-consent') !== 'redacted-review-v1'
    )
      return response(403);
    if (req.headers.get('content-type') !== 'application/pdf')
      return response(415);
    if (Number(req.headers.get('content-length')) > max) return response(413);
    const bytes = await req.arrayBuffer();
    if (bytes.byteLength > max) return response(413);
    const b = Buffer.from(bytes);
    if (
      !b.subarray(0, 5).equals(Buffer.from('%PDF-')) ||
      !b.subarray(-1024).includes('%%EOF')
    )
      return response(415);
    const at = Date.now();
    const result = await storage().set(key, bytes, {
      onlyIfNew: true,
      metadata: {
        consent: 'redacted-review-v1',
        received: at,
        expire: at + 6 * 86400000,
      },
    });
    return result.modified
      ? response(201, { received: true, id: id.slice(0, 16) })
      : response(409);
  } catch {
    return response(503);
  }
}
export default (req) =>
  handle(req, () =>
    getStore({ name: 'private-report-review', consistency: 'strong' }),
  );
