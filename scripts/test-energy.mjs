import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { tools, fields } from '../src/components/energy.mjs';
import { prepare, find } from '../src/components/find.mjs';
const defaults = Object.fromEntries(
  Object.entries(fields).map(([k, [v]]) => [k, v]),
);
function values(id, changes = {}) {
  return tools
    .find(([key]) => key === id)[4]({ ...defaults, ...changes })
    .map((row) => Math.round(row[1] * 100) / 100);
}
assert.deepEqual(values('conso'), [180, 54]);
assert.deepEqual(
  values('accu', { watts: 3000, boost: 4 }),
  [570, 108, 36, 144],
);
assert.deepEqual(values('facture'), [175, 195, 370]);
assert.deepEqual(values('pac'), [3000, 857.14, 1111.11]);
assert.deepEqual(values('boiler'), [1910.23, 573.07, 229.23]);
assert.deepEqual(values('pv'), [4500, 1575, 2925, 618.75]);
assert.deepEqual(
  values('combo', { base: 1000, heat: 0, water: 0, share: 100 }),
  [1000, 0, 3500, -175],
);
for (const [lang, queries] of Object.entries({
  fr: [
    'Chauffage à accumiulation qui contacter',
    'Pourquoi mes factures augmentent autant',
    'Comment on reçoit de l’électricité à la maison',
    'Quiz étudiant',
  ],
  nl: [
    'Accumulatieverwarming defect',
    'Mijn factuur stijgt',
    'Stroom thuis',
    'Quiz student',
  ],
  en: [
    'Storage heater fault',
    'My bill went up',
    'Power at home',
    'Quiz student',
  ],
})) {
  const base = lang === 'fr' ? '' : '/' + lang;
  const pages = prepare(
    JSON.parse(readFileSync('build' + base + '/guides.json')),
  );
  queries.forEach((q, i) =>
    assert.equal(
      find(pages, q)[0].url,
      base +
        [
          '/calculateurs#depannage',
          '/calculateurs#facture',
          '/calculateurs#reseau',
          '/quiz-rgie#etudiant',
        ][i],
      q,
    ),
  );
  console.log(lang, 'search and calculations OK');
}
