import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { prepare, find } from '../src/components/find.mjs';
import { extractAnswers } from '../src/components/answers.mjs';
import ask from '../netlify/functions/ask.mjs';
import { primarySourcesFor } from '../src/components/primarySources.mjs';
const question = 'Quel distance je peux placer ma prise du sol?';
const cases = [
  ['fr', 'Que dois-je faire si ma lampe clignote ?', 'lampe-qui-clignote'],
  [
    'fr',
    'Que dois-je faire pour mettre en conformité mon appartement à Bruxelles ?',
    'mise-en-conformite-appartement-bruxelles',
  ],
  [
    'fr',
    'Que veut dire le contrôleur quand il dit que les schémas électriques ne sont pas en ordre ?',
    'schema-electriques-absents',
  ],
  [
    'nl',
    'De keurder zegt dat de schema’s niet in orde zijn',
    'schema-electriques-absents',
  ],
  [
    'en',
    'The inspector says my drawings are missing',
    'schema-electriques-absents',
  ],
  ['en', 'What if my lights flicker?', 'lampe-qui-clignote'],
  ['nl', 'Mijn lamp knippert', 'lampe-qui-clignote'],
  [
    'en',
    'How can I make my apartment compliant in Brussels?',
    'mise-en-conformite-appartement-bruxelles',
  ],
  [
    'nl',
    'Hoe krijg ik mijn appartement in Brussel in orde?',
    'mise-en-conformite-appartement-bruxelles',
  ],
  ['fr', question, 'hauteur-prise-sol-belgique'],
  [
    'nl',
    'Hoe hoog moet een stopcontact boven de vloer zitten?',
    'hauteur-prise-sol-belgique',
  ],
  [
    'en',
    'How high should I put an outlet above the floor?',
    'hauteur-prise-sol-belgique',
  ],
  [
    'fr',
    'Quelle est la différence entre un schéma unifilaire et un plan de position ?',
    'dossier-electrique-exemple',
  ],
  ['fr', 'Combien de prises sur un circuit ?', 'prise-belge-type-e#nombre'],
  [
    'fr',
    'Ma prise sans terre est-elle conforme ?',
    'questions-controle-electrique#',
  ],
  [
    'fr',
    'Puis-je installer une prise dans la salle de bains ?',
    'rgie-salle-de-bains-cables-prises#4-',
  ],
];
const exactCases = cases.slice(0,12);
const timing = [
  ['fr','Quand dois-je repasser mon contrôle électrique ?', 'questions-controle-electrique#quand-controle-electrique'],
  ['fr','Quand dois je passer le contrôle de conformité électrique','questions-controle-electrique#quand-controle-electrique'],
  ['nl','Wanneer moet ik mijn elektrische installatie laten keuren?','questions-controle-electrique#quand-controle-electrique'],
  ['en','When do I need an electrical conformity inspection?','questions-controle-electrique#quand-controle-electrique'],
];
cases.push(...timing);
exactCases.push(...timing);
const {current, countries} = JSON.parse(readFileSync('src/data/editions.json'));
const {languages, defaultLanguage} = countries[current].edition;
const indexes = new Map();
for (const lang of languages) {
  const base = lang === defaultLanguage ? '' : lang + '/';
  const rows = JSON.parse(readFileSync('build/' + base + 'guides.json'));
  assert.ok(rows.length && rows.every(row =>
    row.country === current && row.language === lang
  ), 'Wrong country or language in ' + base + 'guides.json');
  indexes.set(lang, prepare(rows));
}
for (const [lang, q, target] of cases) {
  const index = indexes.get(lang);
  const hit = find(index, q)[0];
  assert.ok(hit?.url.includes(target), q + ' ' + hit?.url);
  assert.ok(hit.excerpt);
  const extract = extractAnswers([hit], q)[0];
  assert.ok(extract.answer.length > 45);
  if (exactCases.some(([l, question]) => l === lang && question === q)) {
    const official = primarySourcesFor(lang, extract.url);
    assert.ok(official.length > 0, `Missing checked sources: ${q}`);
    assert.ok(official.every(({href}) =>
      ['economie.fgov.be','112.be','www.ores.be'].includes(new URL(href).hostname)));
    if (target.includes('#quand-controle-electrique')) {
      assert.match(extract.answer, /25/);
      assert.doesNotMatch(extract.answer, /Bruxelles|Brussel|Brussels/);
    }
    if (target === 'lampe-qui-clignote') assert.match(extract.answer, /112/);
    if (target === 'hauteur-prise-sol-belgique') assert.match(extract.answer, /2025/);
  }
}
assert.equal(
  find(
    prepare(JSON.parse(readFileSync('build/guides.json'))),
    'Quelle est la météo à Bangkok ?',
  ).length,
  0,
);
for (const bad of [
  'https://docs.bativolt.com/hauteur-prise-sol-belgique',
  '/forum', '/nl/hauteur-prise-sol-belgique',
  '/hauteur-prise-sol-belgique#douche',
]) assert.deepEqual(primarySourcesFor('fr', bad), []);
const call = (lang = 'fr') =>
  ask(
    new Request('https://docs.bativolt.com/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang, question }),
    }),
  );
delete process.env.OPENAI_API_KEY;
assert.equal((await (await call()).json()).mode, 'guides');
assert.equal((await call('invalid')).status, 400);
process.env.OPENAI_API_KEY = 'test';
process.env.OPENAI_BASE_URL = 'https://example.invalid/v1';
for (const [answer, sources, expected] of [
  ['Voir le guide.', [1], 'ai'],
  ['Voir le guide.', [45], 'guides'],
  ['Règle de 87645 cm.', [1], 'guides'],
  ['https://example.org', [1], 'guides'],
]) {
  globalThis.fetch = async () =>
    Response.json({
      choices: [{ message: { content: JSON.stringify({ answer, sources }) } }],
    });
  const result = await (await call()).json();
  assert.equal(result.mode, expected);
  if (expected === 'ai')
    assert.equal(result.sources[0].url, '/hauteur-prise-sol-belgique');
}
console.log('Questions, sources and fallback OK');
