import { getStore } from '@netlify/blobs';
export const config = { schedule: '17 * * * *' };
export async function purge(store, now) {
  for await (const page of store.list({ prefix: 'pending/', paginate: true })) {
    for (const { key } of page.blobs) {
      const m = await store.getMetadata(key);
      if (
        m &&
        (!Number.isFinite(m.metadata?.expire) || m.metadata.expire <= now)
      )
        await store.delete(key);
    }
  }
}
export default async function run() {
  await purge(
    getStore({ name: 'private-report-review', consistency: 'strong' }),
    Date.now(),
  );
}
