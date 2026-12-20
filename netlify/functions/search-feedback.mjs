import {getStore} from '@netlify/blobs';
import {randomUUID} from 'node:crypto';
import {feedbackLocales, topicIds} from '../../src/components/feedbackTopics.mjs';
export const config = {
  path: '/api/search-feedback',
  rateLimit: {windowLimit: 75, windowSize: 60, aggregateBy: ['domain']},
};
const votes = ['up','down'];
const unknown = ['no-result','other-guide'];
const reply = (body,status=200) => Response.json(body,{status,headers:{
  'Cache-Control':'no-store','X-Robots-Tag':'noindex'
}});
const sensitive = /@|https?:\/\/|www\.|(?:[0-9][\s.+/()-]*){7}|[\u0000-\u001f]/iu;
const only = (b,fields) => Object.keys(b).length===fields.length && fields.every(x=>Object.hasOwn(b,x));
async function bump(store,key) {
  for(let i=0;i<5;i++) {
    const old=await store.getWithMetadata(key,{type:'json'});
    const next=(Number.isSafeInteger(old?.data?.count)?old.data.count:0)+1;
    const saved=await store.setJSON(key,{count:next},old?{onlyIfMatch:old.etag}:{onlyIfNew:true});
    if(saved.modified) return true;
  }
  return false;
}
export async function handle(req,{enabled=false,examples=false,aggregates,privateExamples,now=new Date()}={}) {
  if(!enabled) return reply({enabled:false},req.method==='GET'?200:403);
  if(req.method==='GET') return reply({enabled:true,examples});
  if(req.method!=='POST') return reply({},405);
  if(req.headers.get('origin')!==new URL(req.url).origin ||
    !req.headers.get('content-type')?.startsWith('application/json')) return reply({},403);
  try {
    const raw=await req.text();
    if(raw.length>1200) return reply({},413);
    const b=JSON.parse(raw);
    if(!b||typeof b!=='object'||Array.isArray(b)||!topicIds.includes(b.topic)||!feedbackLocales.includes(b.locale))return reply({},400);
    const day=now.toISOString().slice(0,10);
    if(b.action==='vote'&&only(b,['action','locale','topic','vote'])&&votes.includes(b.vote)){
      const key=[day,b.locale,b.topic,b.vote].join('/');
      return await bump(aggregates,key)?reply({ok:true}):reply({},503);
    }
    if(b.action==='example'&&examples&&only(b,['action','locale','topic','example','consent'])&&unknown.includes(b.topic)&&
      b.consent===true&&typeof b.example==='string'){
      const example=b.example.trim();
      if(example.length<8||example.length>240||sensitive.test(example))return reply({},400);
      await privateExamples.setJSON(day+'/'+randomUUID(),{locale:b.locale,topic:b.topic,example,consent:'edited-example-v1'});
      return reply({ok:true});
    }
    return reply({},400);
  }catch { return reply({},400); }
}
export default function feedback(req) {
  const enabled=process.env.BATIVOLT_SEARCH_FEEDBACK==='enabled' && process.env.BATIVOLT_FEEDBACK_RETENTION==='enabled';
  const examples=process.env.BATIVOLT_SEARCH_EXAMPLES==='enabled';
  if(!enabled||req.method!=='POST')return handle(req,{enabled,examples});
  return handle(req,{enabled,examples,aggregates:getStore('search-vote-totals-v1'),
    privateExamples:examples?getStore('search-private-examples-v1'):undefined});
}
