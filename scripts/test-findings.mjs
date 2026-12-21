import assert from 'node:assert/strict';
import { findings } from '../src/components/findings.mjs';
const run = (...pages) => findings(pages).rows.map((x) => [x.page, x.text]);
assert.deepEqual(
  run(
    'PE OK\nSchémas manquants',
    '4. Infractions constatées\n1. PE absent\n2. PE absent',
    'Page 3\n3. Code inconnu\nRemarques\nSchémas manquants',
  ),
  [
    [2, '1. PE absent'],
    [2, '2. PE absent'],
    [3, '3. Code inconnu'],
  ],
);
assert.deepEqual(run('Infractions : néant\nRemarques\nPE absent'), []);
assert.deepEqual(run('Inbreuken\nGeen aarding\nOpmerkingen\nGeen PE'), [
  [1, 'Geen aarding'],
]);
assert.deepEqual(run('Violations: Missing PE\nRemarks: missing diagram'), [
  [1, 'Missing PE'],
]);
assert.deepEqual(
  run(
    'Infractions\nAucune liaison équipotentielle\nRésistance de terre conforme\nConclusion',
  ),
  [[1, 'Aucune liaison équipotentielle']],
);
assert.deepEqual(run('Infractions\nA.123\nSchéma absent\nObservations'), [
  [1, 'A.123 Schéma absent'],
]);
assert.deepEqual(run('Infraction: Schéma absent'), [[1, 'Schéma absent']]);
assert(findings(['Infractions et remarques\nPE absent']).uncertain);
assert(findings(['Schémas absents']).uncertain);
assert.deepEqual(findings(['', '']).missing, [1, 2]);
console.log('Report extraction checks OK');
