import assert from 'node:assert/strict';
import { collect } from '../netlify/functions/search-feedback.mjs';
import {subject} from '../src/components/searchTopics.mjs';

assert.equal(subject('Ma prise chauffe')[0],'fault');
assert.equal(subject('Mijn stopcontact wordt heet')[0],'fault');
assert.equal(subject('Stopcontact in de badkamer')[0],'bath');
assert.equal(subject('Home battery')[0],'battery');
let row=null, writes=0;
const store={
 getWithMetadata:async()=>structuredClone(row),
 setJSON:async (key,data,options)=>{
   assert.match(key,/^fr\/\d{4}-\d{2}$/);
   assert.deepEqual(options,row?{onlyIfMatch:row.etag}:{onlyIfNew:true});
   if (!writes++) return {modified:false};
   row={data,etag:'version'+writes};
   return {modified:true};
 },
};
const origin='https://docs.bativolt.com';
async function vote(event){
 const req=new Request(origin+'/api/search-feedback',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(event)});
 return (await collect(req,()=>store)).status;
}
const event={lang:'fr',topic:'plans',value:'missing'};
assert.equal(await vote({...event,question:'test'}),400);
assert.equal(await vote({...event,topic:'free text'}),400);
assert.equal(await vote(event),200);
assert.equal(await vote({...event,value:'helpful'}),200);
assert.deepEqual(row.data,{plans:{missing:1,helpful:1,improve:0}});
console.log('Feedback OK');
