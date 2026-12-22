import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { load } from 'cheerio';
import { prepare, find } from '../src/components/find.mjs';
import metadata from '../plugins/clean-static-html/metadata.js';

const malicious = '</script><script>alert(1)</script>';
const encoded = metadata('https://docs.bativolt.com/', malicious, 'test', 'fr');
assert(!encoded.includes('<'));
assert.equal(JSON.parse(encoded).name, malicious);

let checked = 0, generic = 0;
for (const file of readdirSync('build', {recursive:true})) {
  if (!file.endsWith('.html') || file.endsWith('404.html')) continue;
  const $ = load(readFileSync('build/' + file, 'utf8'));
  if ($('meta[name=robots][content*=noindex]').length) continue;
  const scripts = $('script[type="application/ld+json"]');
  assert(scripts.length, file);
  scripts.each((_, el) => JSON.parse($(el).html()));
  if ($('#bv-webpage').length) {
    assert.equal(scripts.length, 1, file);
    const data = JSON.parse($('#bv-webpage').html());
    assert.equal(data.url, $('link[rel=canonical]').attr('href'), file);
    assert.equal(data.inLanguage, $('html').attr('lang'), file);
    assert.equal(data.name, $('h1').first().text().trim(), file);
    assert.equal(data.description, $('meta[name=description]').attr('content'), file);
    generic++;
  }
  assert.equal($('h1').length, 1, file);
  assert.equal($('main').length, 1, file);
  assert.equal($('img:not([alt])').length, 0, file);
  checked++;
}
assert(checked > 0 && generic > 0);
console.log(checked, 'pages with JSON-LD including', generic, 'WebPage fallbacks');

for (const [base, questions] of Object.entries({
  '/': ['fumée à la prise', 'ma prise est chaude', 'coupure de courant', 'mon disjoncteur saute'],
  '/nl/': ['rook bij stopcontact', 'mijn stopcontact is warm', 'geen stroom', 'automaat valt uit'],
  '/en/': ['smoke at outlet', 'hot socket', 'power outage', 'breaker trips'],
  '/de/': ['Rauch aus Steckdose', 'Steckdose ist heiß, welche Höhe?', 'Stromausfall', 'Sicherung löst aus'],
})) {
  const pages = prepare(JSON.parse(readFileSync('build' + base + 'guides.json')));
  questions.forEach((question, i) => {
    const hit = find(pages, question)[0];
    assert.equal(hit?.url, base + 'panne-electrique' + (i ? '#cas-' + i : ''), question);
    assert(hit.faultGuide && hit.excerpt, question);
    if (!i) assert.match(hit.excerpt, /112/);
  });
}
console.log('16 symptom searches verified');
