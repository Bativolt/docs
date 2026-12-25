import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { load } from 'cheerio';
import { prepare, find } from '../src/components/find.mjs';
const read = (p) => readFileSync(p, 'utf8');
const lessons = JSON.parse(read('src/components/atelier/lessons.json'));
assert.equal(new Set(lessons.map((x) => x.key)).size, lessons.length);
for (const lang of ['fr', 'nl', 'en']) {
  const pre = lang === 'fr' ? '' : '/' + lang;
  const site = 'build' + pre;
  const index = prepare(JSON.parse(read(site + '/guides.json')));
  const hub = load(read(site + '/fiches-rgie.html'));
  const sitemap = read(
    site + (lang === 'fr' ? '/sitemap-fr.xml' : '/sitemap.xml'),
  );
  assert.ok(
    sitemap.includes('https://docs.bativolt.com' + pre + '/fiches-rgie</loc>'),
  );
  const list = hub('script[type="application/ld+json"]')
    .toArray()
    .map((x) => JSON.parse(hub(x).text()))
    .find((x) => x['@type'] === 'ItemList');
  assert.equal(list.numberOfItems, lessons.length);
  for (const l of lessons) {
    const url = pre + l.url + '#fiche-' + l.key;
    const $ = load(read(site + l.url + '.html'));
    const lab = $('[data-lab="' + l.key + '"]');
    assert.equal(lab.length, 1, url);
    if (l.book === 1)
      assert.ok(
        lab
          .prevAll('h2')
          .first()
          .text()
          .includes(l.ref.split('.').slice(0, 2).join('.') + '.'),
        url + ' chapter',
      );
    assert.equal($('#fiche-' + l.key).length, 1, url);
    assert.equal(lab.find('svg[role=img]').length, 3);
    assert.ok(hub('a[href="' + url + '"]').length, url);
    assert.ok(
      list.itemListElement.some(
        (x) => x.url === 'https://docs.bativolt.com' + url,
      ),
    );
    for (const i of [1, 3, 5, 6])
      assert.ok(lab.text().includes(l[lang][i]), url + ' ' + i);
    const h = find(index, l[lang][0])[0];
    assert.equal(h.url, url, l[lang][0]);
    assert.equal(h.excerpt, l[lang][1], url);
  }
  console.log(
    lang,
    lessons.length,
    'cards, diagrams, answers, index, structured data and sitemap OK',
  );
}

// Validate the finished four-locale sitemap and structured data.
await import("./test-sitemap-integrity.mjs");
