import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from 'cheerio';
import {compare, version} from '../src/components/lab10/model.mjs';

assert.equal(version('2019-12-31'),undefined);
assert.equal(version('2025-02-28'),'04');
assert.equal(version('2025-03-01'),'05');
assert.equal(version('2026-10-31'),'06');
assert.equal(version('2026-11-01'),'07');
assert.equal(compare([0,5000,0,0,0,0,.3,.1]),null);
assert.equal(compare([0,0,2,1000,80,30,.2,.05]),null);
assert.equal(compare([100,0,2,1000,40,0,.2,.05]),null);
const scenarios=compare([3000,9000,3,5000,35,20,.32,.05]);
assert.deepEqual(scenarios.map(x=>x.grid),[12000,6000,4250,3350]);
assert.deepEqual(scenarios.map(x=>x.sold),[0,0,3250,2250]);
assert.equal(scenarios[3].cost,959.5);

for(const lang of ['fr','nl','en','de']){
 const base=lang==='fr'?'/':'/'+lang+'/';
 const get=path=>readFileSync('build'+path,'utf8');
 const $=load(get(base+'lab.html'));
 const links=$('main a').map((_,a)=>a.attribs.href).get();
 assert.equal(new Set(links).size,10);
 const index=JSON.parse(get(base+'guides.json'));
 const sitemap=get(lang==='fr'?'/sitemap-fr.xml':base+'sitemap.xml');
 for(const path of [...links,base+'lab']){
  assert(path.startsWith(base));
  assert(index.some(x=>x.url===path&&x.language===lang),path);
  assert(sitemap.includes('https://docs.bativolt.com'+path+'</loc>'),path);
  const doc=load(get(path+'.html'));
  assert.equal(doc('main h1').length,1,path);
  assert.equal(doc('html').attr('lang').split('-')[0],lang);
  assert(!doc('main').text().includes('|'),path);
 }
 console.log(lang,links.length,'tools + hub verified');
}
