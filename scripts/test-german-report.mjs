import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { decode } from '../src/components/decode.mjs';
import { findings } from '../src/components/findings.mjs';
import { definition, translate } from '../src/components/lexicon.mjs';

const de = JSON.parse(readFileSync('src/data/ui-de.json', 'utf8'));
const en = 'Missing single-line diagram\nEarth continuity not verified at C3\nInsulation resistance too low';
const sample = de[en];
assert.equal(sample.split('\n').length, 3);
const actual = (s) => findings([s], { manual: true }).rows.map(({ text }) => [...decode(text).result.keys()]);
const expect = [['plans'], ['pe'], ['insulation']];
for (const value of [
  sample,
  'Schémas pas en ordre\nContinuité du PE non assurée sur C3\nRésistance d’isolement insuffisante',
  'Eendraadsschema ontbreekt\nContinuïteit beschermingsgeleider C3 niet verzekerd\nIsolatieweerstand onvoldoende',
  en
]) assert.deepEqual(actual(value), expect);

const unknown = findings(['Prüfvermerk XR 431 ungeklärt'], { manual: true });
assert.equal(unknown.rows.length, 0);
assert.equal(unknown.review[0]?.text, 'Prüfvermerk XR 431 ungeklärt');
const mixed = findings(['Verstöße\n' + sample + '\nPrüfvermerk XR 431 ungeklärt\nSchlussfolgerungen\nIsolationswiderstand zu niedrig, nur als Beispiel'], { manual: true });
assert.equal(mixed.rows.length, 3);
assert.deepEqual(mixed.review.map(x => x.text), ['Prüfvermerk XR 431 ungeklärt']);
assert.equal(findings(['Isolationswiderstand in Ordnung'], { manual: true }).rows.length, 0);
assert.deepEqual(actual('Differenzstrom-Schutzeinrichtung fehlt'), [['rcd']]);
const resolve = (text) => de[translate(text, 'en')] ?? translate(text, 'en');
for (const probe of ['Was ist ein Einstrich-Schema?', 'Was ist ein einpoliger Schaltplan?']) {
  const term = definition(probe, 'de', resolve);
  assert.equal(term?.title, 'Einstrich-Schema');
  assert.equal(term?.url, '/de/dictionnaire-electricite#plans');
}
assert.equal(definition('Was ist ein FI-Schalter?', 'de', resolve)?.url, '/de/dictionnaire-electricite#differentiel');
assert(!Object.values(de).some(x=>x.includes('Kurzkupplungseinrichtung')));
console.log('German report: 3 distinct findings; FR/NL/EN unchanged; uncertainty and glossary verified.');
