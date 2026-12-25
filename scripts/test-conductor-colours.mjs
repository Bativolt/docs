import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {prepare, find} from '../src/components/find.mjs';
import {extractAnswers} from '../src/components/answers.mjs';
import {primarySourcesFor} from '../src/components/primarySources.mjs';
for (const [lang, cases, condition] of [
  ['fr', ['Que dit le règlement sur les codes couleurs des câbles ?', 'bleu phase sans neutre', 'vert-jaune', 'brun noir gris L1 L2 L3'], /sans neutre.+câble multipolaire/i],
  ['nl', ['Wat zegt het AREI over de kleuren van draden?'], /zonder nulgeleider.+meeraderige kabel/i],
  ['en', ['What do Belgian rules say about wire colours?'], /with no neutral.+multicore cable/i],
  ['de', ['Was sagt die AVBEA zu den Farben der Leiter?','blau ohne Neutralleiter'], /ohne Neutralleiter.+Mehrleiterkabel/i],
]) {
  const prefix = lang==='fr' ? '' : '/'+lang;
  const index = prepare(JSON.parse(readFileSync('build' + prefix + '/guides.json')));
  for (const query of cases) {
    const [answer]=extractAnswers(find(index,query),query);
    assert.ok(answer, lang + ": " + query);
    assert.equal(answer.url,prefix+'/docs/guide-rgie/partie-5-choix-mise-en-oeuvre#couleurs-conducteurs-isoles');
    assert.match(answer.answer,condition);
    assert.match(answer.answer,/PEN, PEM, PEL/);
    assert.ok(primarySourcesFor(lang,answer.url).length);
  }
  for(const query of ['couleur de lumière chaude','Warm light colour','kleurtemperatuur lamp','Farbtemperatur Lampen']){
    assert.ok(!find(index,query)[0]?.url.endsWith('#couleurs-conducteurs-isoles'));
  }
}
console.log('Belgian conductor colours: exact anchors, context and sources in four locales');
