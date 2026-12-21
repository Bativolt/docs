import assert from 'node:assert/strict';
import { decode, topics } from '../src/components/decode.mjs';
const cases = [
  [
    'plans',
    'Schémas électriques pas en ordre',
    'Eendraadsschema ontbreekt',
    'Missing layout plan',
  ],
  [
    'earth',
    'Résistance de dispersion de la prise de terre',
    'Spreidingsweerstand',
    'Earth electrode resistance',
  ],
  ['pe', 'Prises sans terre', 'Beschermingsgeleider', 'Earth continuity'],
  [
    'bond',
    'Liaisons équipotentielles',
    'Equipotentiale verbinding',
    'Main bonding',
  ],
  ['insulation', '0,4 MΩ', 'Isolatieweerstand', 'Insulation resistance'],
  ['rcd', 'Différentiel', 'Differentieelschakelaar', 'RCD failed'],
  ['board', 'Repérage incomplet', 'Verdeelkast', 'Consumer unit'],
  ['mixed', 'Circuit mixte', 'Gemengde kring', 'Mixed circuit'],
  ['ip', 'IP44', 'Beschermingsgraad', 'Ingress protection'],
  ['overcurrent', 'Section des conducteurs', 'Doorsnede', 'Breaker rating'],
];
assert.equal(cases.length, topics.length);
for (const [key, ...examples] of cases)
  for (const text of examples)
    assert.deepEqual([...decode(text).result.keys()], [key], text);
const d = decode('PE; PE • 99.9.9\n30 mΩ\nSchémas et différentiel');
assert.deepEqual(d.result.get('pe'), [1, 2]);
assert.deepEqual(d.unknown, [3, 4]);
assert.deepEqual([...d.result.keys()], ['pe', 'plans', 'rcd']);
assert.equal(decode('  ').count, 0);
console.log(
  'Decoder: 30 examples, multiple topics, deduplication, unknown codes and units OK',
);
for (const [key, , , ...texts] of topics) {
  for (const field of texts) {
    const translations = field.split('|');
    assert.equal(translations.length, 3, key);
    assert.ok(translations.every((text) => text.trim().length > 0), key);
  }
}
