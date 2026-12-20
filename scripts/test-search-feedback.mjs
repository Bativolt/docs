import assert from 'node:assert/strict';
import {handle} from '../netlify/functions/search-feedback.mjs';
import {prune} from '../netlify/functions/search-feedback-prune.mjs';
import {feedbackTopic} from '../src/components/feedbackTopics.mjs';
function mock() {
 const map=new Map();
 return {map,
 getWithMetadata: async k=>map.get(k),
 setJSON: async (k,data,opts={})=>{const old=map.get(k);if(opts.onlyIfNew&&old||opts.onlyIfMatch&&opts.onlyIfMatch!==old?.etag)return {modified:false};map.set(k,{data,etag:(old?.etag||0)+1});return {modified:true}},
 list: async function*(){yield {blobs:[...map.keys()].map(key=>({key}))}},
 delete: async k=>map.delete(k),
 };
}
const origin='https://example.test';
const aggregates=mock(),privateExamples=mock(),now=new Date('2026-12-20T12:00:00.000Z');
const options={enabled:true,examples:true,aggregates,privateExamples,now};
const req=(body,opt=options,from=origin)=>handle(new Request(origin+'/api/search-feedback',
  {method:body?'POST':'GET',headers:{origin:from,'content-type':'application/json'},...(body?{body:JSON.stringify(body)}:{})}),opt);
assert.equal(feedbackTopic('/nl/questions-controle-electrique#quand-controle-electrique'),'inspection-timing');
assert.equal(feedbackTopic(''),'no-result');
assert.equal(feedbackTopic('/forum'),'other-guide');
const vote={action:'vote',locale:'fr',topic:'inspection-timing',vote:'up'};
assert.equal((await req(vote,{})).status,403);
assert.equal(aggregates.map.size,0);
assert.equal((await req(vote,options,'https://other.test')).status,403);
assert.equal((await req({...vote,question:'not accepted'})).status,400);
assert.equal((await req({...vote,topic:'arbitrary not allowed'})).status,400);
assert.equal((await req({...vote,day:'arbitrary not allowed'})).status,400);
assert.equal((await req(vote)).status,200);
assert.equal((await req(vote)).status,200);
assert.deepEqual([...aggregates.map.entries()],[['2026-12-20/fr/inspection-timing/up',{data:{count:2},etag:2}]]);
assert.equal(privateExamples.map.size,0);
const example={action:'example',locale:'en',topic:'no-result',example:'When is my home electrical inspection due?',consent:true};
assert.equal((await req(example,{...options,examples:false})).status,400);
assert.equal((await req({...example,consent:false})).status,400);
assert.equal((await req({...example,example:'Please call 0123456789'})).status,400);
assert.equal((await req({...example,example:'My email is test@example.test'})).status,400);
assert.equal((await req({...example,example:'https://example.test/private'})).status,400);
assert.equal((await req({...example,topic:'inspection-timing'})).status,400);
assert.equal((await req(example)).status,200);
assert.equal(privateExamples.map.size,1);
assert.deepEqual([...privateExamples.map.values()][0].data,{locale:'en',topic:'no-result',example:example.example,consent:'edited-example-v1'});
assert.deepEqual(await (await req(null)).json(),{enabled:true,examples:true});
await privateExamples.setJSON('2026-11-15/fake',{example:'expired fixture'});
await privateExamples.setJSON('unrelated',{keep:true});
assert.equal(await prune(privateExamples,30,now),1);
assert.deepEqual([...privateExamples.map.keys()].map(x=>x.split('/')[0]),['2026-12-20','unrelated']);
console.log('No query, credentials or raw votes persisted; private opt-in and expiry checks pass');
