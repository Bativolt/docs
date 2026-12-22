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
const sample = findings([
  'Infractions\nTableaux électriques\nx Obturateurs tableaux\n2015 : Il y a lieu de\nresserrer les connexions/raccordements\ndans le (s) tableau(x)\nélectrique(s)\n(section 1.4.1)',
  'Applicable mais non réalisé : locaux encombrés et/ou inaccessibles (voir photos dossier)\nApplicable (voir ci-dessous) : Absence des schémas unifilaires et plans de position lors de la visite de contrôle.\nIls assurent seulement la traçabilité des parties contrôlées par l’organisme agréé. L’absence des schémas unifilaires et des plans de\nposition réglementaires doit être mentionnée comme infraction sur le rapport de la visite de contrôle.\nLa description sommaire (ou le schéma) et le croquis sommaire font partie intégrante du rapport.',
  'N° 355-INSP\nBELOR a.s.b.l.\nSiège social : Exemple',
]);
assert.equal(sample.rows.length, 2, JSON.stringify(sample));
assert.match(sample.rows[0].text, /2015.*resserrer.*tableau.*1\.4\.1/);
assert.match(sample.rows[1].text, /^Absence des schémas/);
assert.deepEqual(sample.review, [{ page: 1, text: 'x Obturateurs tableaux' }]);
assert.equal(findings(['Infractions\n3. Code inconnu']).review.length, 1);
assert.deepEqual(
  run(
    'Infractions\nSchémas et plans\nTableaux électriques\nN° 355-INSP\nBELOR a.s.b.l.\nSiège social : Exemple',
  ),
  [],
);
assert.deepEqual(
  run(
    'Infractions\n1. Le conducteur de protection\ndu circuit B',
    'Page 2\nest absent.\n2. Schémas absents\n2. Schémas absents',
  ),
  [
    [1, '1. Le conducteur de protection du circuit B est absent.'],
    [2, '2. Schémas absents'],
  ],
);
assert.equal(
  run(
    'Infractions\nAbsence des schémas unifilaires et des plans de\nposition réglementaires doit être mentionnée comme infraction sur le rapport',
  ).length,
  0,
);
assert.equal(
  run(
    'Infractions\nTableau de distribution\nSchéma absent\nRepérage non\nconforme',
  ).length,
  2,
);
assert.equal(
  run('Infractions\nx Obturateurs tableaux\nSchéma absent')[0][1],
  'Schéma absent',
);
// Synthetic formats only. No user PDFs or identifying information are fixtures.
const coded = findings([
  'INFRACTIONS\nVoir ci-dessous\n101 : Schémas absents\nII TABLEAUX\n2014 : Enveloppe insuffisante\nx Obturateurs tableaux\n2015 : Il y a lieu de\nresserrer les connexions du tableau\n(section 1.4.1)',
  'DESCRIPTIF DE L’INSTALLATION\nAbsence de schémas',
]);
assert.equal(coded.rows.length, 3);
assert.equal(coded.review.length, 0);
assert.match(coded.rows[1].text, /Obturateurs/);
assert.equal(
  run(
    'VASTSTELLINGEN: Inbreuken\n1.01. - Situatieplan ontbreekt\nUitleg: voorbeeld\n2.02B. - PE niet aanwezig\nVASTSTELLINGEN: Opmerkingen\n3. - Geen PE',
  ).length,
  2,
);
assert.equal(
  run(
    'OPMERKINGEN - INBREUKEN - NOTA’S\nI1.03 Situatieplan ontbreekt\nN2 Geen PE',
  ).length,
  1,
);
assert.equal(
  run(
    'Inbreuken / Infractions:\nNéant\nOpmerkingen / Remarques:\nSchéma absent',
  ).length,
  0,
);
assert.equal(
  run(
    'Infractions:\n- PE absent - Afd 1\nRemarques complémentaires: exemple\n- Schéma absent - Afd 2\nRemarques',
  ).length,
  2,
);
assert.equal(
  run(
    '› LISTE DES INFRACTIONS\nSchéma absent\n•\nPE absent\n•\n› REMARQUES\nPE absent',
  ).length,
  2,
);
assert.equal(
  run(
    'Infractions\nCatégorie Libellé Paragraphe\nA. Plans\nAdapter le schéma\nà la réalité.\nL1: 3.1.2.\nRemarques',
  ).length,
  1,
);
const note = findings(
  ['Conclusion\nLe différentiel général n’a pas été plombé.'],
  { strict: true },
);
assert.equal(note.rows.length, 0);
assert.equal(note.review.length, 1);
assert.equal(findings(['Infractions\n2015 : Il y a lieu de resserrer les connexions du tableau.\nApplicable (voir ci-dessous) : Absence des plans de position.'], {strict:true}).rows.length,2);
