import {getStore} from '@netlify/blobs';
export const config={schedule:'@daily'};
export async function prune(store, days, now=new Date()) {
  const cutoff=new Date(now);
  cutoff.setUTCDate(cutoff.getUTCDate()-days);
  const limit=cutoff.toISOString().slice(0,10);
  let removed=0;
  for await (const {blobs=[]} of store.list({paginate:true})) {
    for (const {key} of blobs) {
      if(/^\d{4}-\d{2}-\d{2}\//.test(key)&&key.slice(0,10)<limit) {
        await store.delete(key);
        removed++;
      }
    }
  }
  return removed;
}
export default async function cleanup() {
  // This stays off as long as collection has never been authorised.
  // Once activated, keep retention enabled even if voting is paused.
  if(process.env.BATIVOLT_FEEDBACK_RETENTION!=='enabled') return new Response(null,{status:204});
  await prune(getStore('search-private-examples-v1'),30);
  await prune(getStore('search-vote-totals-v1'),90);
  return new Response(null,{status:204});
}
