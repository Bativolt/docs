import { readFileSync as read } from 'node:fs';
import { load } from 'cheerio';
import { find, prepare } from '../src/components/find.mjs';
const paths = new Map(),
  errors = [],
  links = [],
  descriptions = new Map(),
  titles = new Map();
for (const lang of ['fr', 'nl', 'en', 'de']) {
  const base = lang === 'fr' ? '/' : '/' + lang + '/';
  const pages = JSON.parse(read('build' + base + 'guides.json'));
  const index = prepare(pages);
  const queries = {
    fr: ['terre', 'salle de bains', 'borne', 'schéma', 'diférentiel'],
    nl: ['aarding', 'laadpaal', 'badkamer'],
    en: ['earthing', 'charging', 'bathroom'],
    de: ['Erdung','Steckdose','Wallbox'],
  };
  for (const q of queries[lang])
    if (!find(index, q).length) errors.push('No results: ' + q);
  console.log(lang, pages.length);
  for (const { url, sections } of [{ url: base, sections: [] }, ...pages]) {
    const $ = load(
      read('build' + url + (url === base ? 'index' : '') + '.html', 'utf8'),
    );
    const ids = new Set(
      $('[id]')
        .map((_, el) => el.attribs.id)
        .get(),
    );
    paths.set(url, ids);
    const desc = $('meta[name=description]').attr('content');
    const title = $('title').text();
    for (const [m, v] of [
      [descriptions, desc],
      [titles, title],
    ]) {
      if (!v || m.has(v))
        errors.push([url, 'missing or duplicate', m.get(v), v?.slice(0, 50)]);
      m.set(v, url);
    }
    if (
      $('h1').length !== 1 ||
      $('link[rel=canonical]').attr('href') !==
        'https://docs.bativolt.com' + url ||
      $('link[hreflang]').length < 4 ||
      $('html').attr('lang')?.split('-')[0] !== lang
    )
      errors.push([url, 'metadata', $('h1').length]);
    for (const [id] of sections) if (id && !ids.has(id)) errors.push([url, id]);
    $('main a[href],link[hreflang]').each((_, a) => {
      const dest = new URL(a.attribs.href, 'https://docs.bativolt.com' + url);
      if (dest.hostname === 'docs.bativolt.com')
        links.push([
          url,
          dest.pathname,
          decodeURIComponent(dest.hash.slice(1)),
        ]);
    });
  }
}
for (const [url, target, id] of links) {
  if (!paths.has(target)) {
    if (!/\/(blog|blog\/tags\/[^/]+)$|\.[a-z0-9]+$/i.test(target))
      errors.push([url, 'missing', target]);
  } else if (id && !paths.get(target).has(id)) errors.push([url, target, id]);
}
console.log(
  paths.size,
  'pages',
  links.length,
  'links',
  errors.length,
  'issues',
  errors.slice(0, 30),
);
if (errors.length) process.exitCode = 1;
