import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from 'cheerio';
import {sun, obstruction, watts, cold} from '../src/components/solar/math.mjs';
const read=p=>readFileSync(p,'utf8');
const data=JSON.parse(read('src/components/solar/brussels.json'));
for (const tilt of [0,15,30,35,45,60,75,90]){
  assert.equal(data[tilt].length,8);
  for(const [annual,...months] of data[tilt]){
    assert.equal(months.length,12);
    assert.ok(Math.abs(months.reduce((a,b)=>a+b)-annual)<.07);
    assert.ok(annual<=data.optimal[0]);
  }
}
assert.equal(Math.round(data[35][2][0]*5),4175);
assert.ok(Math.abs(sun(12,0).height-39.15)<.001);
assert.equal(obstruction([0,30,...Array(10).fill(0)],-165),15);
assert.equal(watts(230,10,1,1),2300);
assert.ok(cold(46,12,-.28,-10)>600);
for(const pre of ['', '/nl','/en']){
  const dir='build'+pre;
  const index=JSON.parse(read(dir+'/guides.json'));
  const map=read(dir+(pre?'/sitemap.xml':'/sitemap-fr.xml'));
  for(const path of ['/production-solaire','/masque-ombrage','/panneaux-onduleur','/formules-electriques']){
    const $=load(read(dir+path+'.html'));
    assert.equal($('h1').length,1);
    assert.ok(index.some(x=>x.url===pre+path));
    assert.ok(map.includes(pre+path+'</loc>'));
    assert.ok($('script[type="application/ld+json"]').toArray().some(x=>JSON.stringify(JSON.parse($(x).text())).includes('BreadcrumbList')));
    if(path==='/production-solaire')assert.equal($('table button').length,64);
  }
}
console.log('Solar tests OK');
