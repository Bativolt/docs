import { prepare, find } from '../src/components/find.mjs';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const questions = JSON.parse(readFileSync('src/data/questions.json'));
for (const lang of ['fr', 'nl', 'en']) {
  const prefix = lang === 'fr' ? '' : '/' + lang;
  const index = prepare(
    JSON.parse(readFileSync('build' + prefix + '/guides.json')),
  );
  const cases = questions.filter((x) => x.lang === lang);
  for (const item of cases) {
    const hit = find(index, item.question)[0];
    assert.equal(hit.url, prefix + '/forum#q-' + item.id, item.question);
    assert.equal(hit.excerpt, item.answer);
    assert.ok(index.some((x) => x.url === prefix + item.guide));
  }
  console.log(lang, cases.length);
  if (lang === 'fr')
    for (const [q, id] of [
      [
        'Tous les combien de temps on doit passer le contrôle de conformité électrique',
        'validite',
      ],
      ['Combien de temps on est en ordre', 'validite'],
      ['C’est quoi une modification importante', 'important'],
      [
        'Quand doit on faire adapter les plans et repasser un contrôle',
        'plans',
      ],
      ['Quelle hauteur interrupteur', 'interrupteur'],
      ['Je rajoute un circuit, faut-il un contrôle ?', 'nouveau'],
      ['Hauteur prises plan de travail', 'cuisine-hauteur'],
      ['Les communs on doit faire un contrôle tous les combien', 'communs'],
    ]) {
      const hit = find(index, q)[0];
      assert.equal(hit.url, '/forum#q-' + id, q + ' ' + hit.url);
    }
}
