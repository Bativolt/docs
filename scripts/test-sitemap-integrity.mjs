// Check the final rendered directory after all Docusaurus postBuild hooks
// finish. A page with valid canonical HTML must not silently disappear from
// its shard, and alternate links must refer to reciprocal indexed candidates.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { load } from 'cheerio';
import sitemap from '../plugins/verified-sitemap/index.js';

const root = process.env.BATIVOLT_BUILD_DIR || 'build';
const site = 'https://docs.bativolt.com';
const locales = ['fr', 'nl', 'en', 'de'];
const langTags = ['fr', 'nl', 'en', 'de-BE', 'x-default'];
const read = (file) => readFileSync(file, 'utf8');
const { canonicalFor } = sitemap;
function walk(directory, excluded = []) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) return excluded.includes(entry.name) ? [] : walk(file);
    return entry.isFile() && entry.name.endsWith('.html') ? [file] : [];
  });
}
function locations(file) {
  const $ = load(read(file), { xmlMode: true });
  return $('loc').map((_, item) => $(item).text()).get();
}
const expectedShards = ['sitemap-fr.xml', ...locales.slice(1).map((l) => l+'/sitemap.xml')];
assert.deepEqual(locations(path.join(root, 'sitemap.xml')).sort(), expectedShards.map((s) => site+'/'+s).sort());
const pages = new Map();
for (const locale of locales) {
  const directory = locale === 'fr' ? root : path.join(root, locale);
  const indexed = locations(path.join(root, locale === 'fr' ? 'sitemap-fr.xml' : locale+'/sitemap.xml'));
  assert.equal(new Set(indexed).size, indexed.length, locale + ' duplicate sitemap URL');
  const expected = new Map();
  for (const file of walk(directory, locale === 'fr' ? locales.slice(1) : [])) {
    const relative = path.relative(root, file).split(path.sep).join('/');
    const route = '/' + (relative === 'index.html' || relative.endsWith('/index.html')
      ? relative.slice(0, -'index.html'.length) : relative.slice(0, -'.html'.length));
    if (/\/(?:404)(?:\/)?$/i.test(route)) continue;
    const html = read(file);
    const canonical = canonicalFor({html, siteUrl:site, route, locale});
    if (canonical) {
      assert.ok(!expected.has(canonical), canonical + ' duplicate rendered canonical');
      expected.set(canonical, html);
    }
  }
  assert.deepEqual([...indexed].sort(), [...expected.keys()].sort(),
    locale + ' rendered canonical URLs omitted from or extra in sitemap');
  for (const [url, html] of expected) {
    const $ = load(html);
    assert.equal($('h1').length, 1, url + ' document H1');
    assert.ok($('meta[name=description]').attr('content')?.trim(), url + ' description');
    const alternates = $('link[rel=alternate][hreflang]').map((_, a) =>
      ({tag:$(a).attr('hreflang'), href:$(a).attr('href')})).get();
    assert.deepEqual(alternates.map((a)=>a.tag).sort(), [...langTags].sort(), url + ' language alternates');
    const htmlLang = $('html').attr('lang');
    assert.ok($('script[type="application/ld+json"]').length, url + ' structured data missing');
    for (const script of $('script[type="application/ld+json"]').toArray()) {
      const schema = JSON.parse($(script).text());
      for (const node of schema['@graph'] || (Array.isArray(schema) ? schema : [schema])) {
        if (node.inLanguage) assert.equal(node.inLanguage, htmlLang, url + ' schema language');
      }
    }
    assert.ok(!pages.has(url), url + ' duplicate cross-shard URL');
    pages.set(url, alternates);
  }
  console.log(locale, expected.size, 'canonical rendered pages = sitemap, one H1, descriptions, schema and languages');
}
for (const [url, alternates] of pages) {
  for (const { tag, href } of alternates) {
    assert.ok(pages.has(href), url + ' alternate excluded/missing: ' + href);
    assert.ok(pages.get(href).some((a)=>a.href===url), url + ' alternate not reciprocal: ' + href);
  }
}
console.log(pages.size, 'unique canonical pages and reciprocal alternatives across the four locale shards');
