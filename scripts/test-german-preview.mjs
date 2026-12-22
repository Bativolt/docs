import assert from 'node:assert/strict';
import {readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';
import {load} from 'cheerio';
const files = (p) => readdirSync(p, {withFileTypes:true}).flatMap((f) => f.isDirectory() ? files(path.join(p, f.name)) : [path.join(p, f.name)]);
const root = process.argv[2] || 'build';
const html = file => load(readFileSync(path.join(root,file), 'utf8'));
const localized = files(path.join(root, 'de')).filter(f=>f.endsWith('.html'));
assert(localized.length >= 100, 'German edition must render the full route inventory');
for (const f of localized) {
  const $ = load(readFileSync(f, 'utf8'));
  assert.match($('html').attr('lang'), /^de(?:-|$)/, f);

  assert.match($('body').text(), /Deutsche Lesefassung/, f);
}
const pages = JSON.parse(readFileSync(path.join(root,'de/guides.json')));
assert(pages.length >= 90);
assert(pages.every(p => p.language === 'de' && p.country === 'BE' && p.url.startsWith('/de/')));
assert.match(html('de/docs/guide-rgie/introduction.html')('h1').first().text(), /Belgische AVBEA/);
assert.match(html('de/formules-electriques.html')('h1').first().text(), /[Ff]ormel/);
assert(readFileSync(path.join(root,'sitemap.xml'),'utf8').includes('/de/'));
console.log('Verified German routes:',localized.length,'; Belgian search records:',pages.length);
const messages = JSON.parse(readFileSync('src/data/ui-de.json'));
const lessons = JSON.parse(readFileSync('src/components/atelier/lessons.json'));
const quiz = JSON.parse(readFileSync('src/components/atelier/quiz.json'));
for (const item of [...lessons, ...Object.values(quiz).flat()]) {
  for (const phrase of item.en) {
    if (/[a-z]{2,}/.test(phrase) && !/^\d+ cm$/.test(phrase)) {
      assert(messages[phrase], 'German text missing: ' + phrase);
    }
  }
}
for (const lesson of lessons) {
  const $ = html('de' + lesson.url + '.html');
  assert.equal($('#fiche-' + lesson.key).text().replaceAll('\u200b', '').trim(), messages[lesson.en[0]]);
}
assert.match(html('de/decodeur-rapport.html')('main').text(), /nicht an Bativolt gesendet/);
