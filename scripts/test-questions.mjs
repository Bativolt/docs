import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { prepare, find } from '../src/components/find.mjs';
import {extractAnswers} from '../src/components/answers.mjs';
import ask from '../netlify/functions/ask.mjs';
const question = 'Quel distance je peux placer ma prise du sol?';
const cases = [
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
for (const [lang, q, target] of cases) {
  const index = prepare(
    JSON.parse(
      readFileSync(
        'build/' + (lang === 'fr' ? '' : lang + '/') + 'guides.json',
      ),
    ),
  );
  const hit = find(index, q)[0];
  assert.ok(hit?.url.includes(target), q + ' ' + hit?.url);
  assert.ok(hit.excerpt);
  assert.ok(extractAnswers([hit],q)[0].answer.length>45);
}
assert.equal(find(prepare(JSON.parse(readFileSync('build/guides.json'))), 'Quelle est la météo à Bangkok ?').length,0);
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
