import fs from 'node:fs';
import assert from 'node:assert/strict';
import { historicalPower, historicalSeries } from '../src/components/pvgis-history.mjs';
const data=JSON.parse(fs.readFileSync(new URL('../src/components/pvgis-history.json',import.meta.url),'utf8'));
assert.equal(data.rows.length, 19);
assert.deepEqual(data.rows.map(([year])=>year), Array.from({length:19},(_,i)=>2005+i));
assert.deepEqual([data.modelVersion,data.dataset,data.latitude,data.longitude,data.tilt,data.lossPercent,data.referenceKwp], ['5.3','PVGIS-SARAH3',50.798,4.358,35,14,1]);
for (const [key,az] of [['south',0],['east',-90],['west',90]]) {
  const url=new URL(data.sources[key]); assert.equal(url.protocol,'https:'); assert.equal(url.hostname,'re.jrc.ec.europa.eu');
  for(const [k,v] of [['startyear','2005'],['endyear','2023'],['angle','35'],['aspect',String(az)],['pvcalculation','1'],['peakpower','1'],['loss','14'],['raddatabase','PVGIS-SARAH3']]) assert.equal(url.searchParams.get(k),v);
}
for (const a of ['', '0', '-1', 'Infinity', '1e2', '100.01','abc']) assert.equal(historicalPower(a),null);
assert.equal(historicalPower('8,5'),8.5); assert.equal(historicalPower('100'),100); assert.equal(historicalPower(' 0.01'),0.01);
const south=historicalSeries(data.rows,'south',8), east=historicalSeries(data.rows,'east',null), west=historicalSeries(data.rows,'west',null), split=historicalSeries(data.rows,'eastWest',8);
assert.equal(south.min.year,2010);assert.equal(south.max.year,2022); assert.equal(south.median,1004.67);
assert.equal(south.annual[0].specific,981.76);assert.equal(south.annual[0].energy,981.76*8);
for (let i=0; i<19; i++){assert.equal(east.annual[i].energy,null); assert.equal(split.annual[i].specific,(east.annual[i].specific+west.annual[i].specific)/2);assert.equal(split.annual[i].energy,split.annual[i].specific*8);}
assert.throws(()=>historicalSeries(data.rows,'unknown',8));
console.log('PVGIS: 3 source configurations, 19 complete years, median/range, decimal capacity, East/West weighting and no extra correction verified');
