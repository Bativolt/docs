import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { find, prepare } from '../src/components/find.mjs';
for (const [base, ...queries] of [
  ['/', 'Ma prise chauffe', 'coupure de courant', 'mon disjoncteur saute', 'fumée à la prise'],
  ['/nl/', 'mijn stopcontact wordt heet', 'stroomuitval', 'automaat valt uit', 'rook uit stopcontact'],
  ['/en/', 'my socket is hot', 'power outage', 'breaker keeps tripping', 'smoke from hot outlet'],
]) {
  const index = prepare(JSON.parse(readFileSync('build'+base+'guides.json')));
  for (const [i, query] of queries.entries()) {
    const hit = find(index, query)[0];
    assert.equal(hit.url,base+'panne-electrique'+(i===3?'':'#cas-'+(i+1)),query);
    assert(hit.excerpt.length > 50);
  }
  for (const slug of ['maison-interactive','preparer-controle','panne-electrique'])
    assert(index.some(p=>p.url===base+slug));
  console.log(base,'OK');
}
