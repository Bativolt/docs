'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { routeFiles, canonicalFor, serialize } = require('./index');

const siteUrl = 'https://docs.bativolt.com';
const render = ({ locale = 'fr', canonical = siteUrl + '/guide', head = '' } = {}) =>
  `<html lang="${locale}"><head><title>Guide</title><link rel="canonical" href="${canonical}">${head}</head>
    <body><main><h1>Guide</h1></main></body></html>`;
const canon = (html, locale = 'fr', route = '/guide') => canonicalFor({ html, locale, route, siteUrl });

test('preserves home page slashes and validates language and path', () => {
  assert.equal(canon(render(), 'fr', '/guide'), siteUrl + '/guide');
  assert.equal(canon(render({ canonical: siteUrl + '/nl/', locale: 'nl' }), 'nl', '/nl'), siteUrl + '/nl/');
  assert.equal(canon(render({ locale: 'nl' })), null);
  assert.equal(canon(render({ canonical: siteUrl + '/en/guide' })), null);
  assert.equal(canon(render({ canonical: siteUrl + '/guide?campaign=external' })), null);
  assert.equal(canon(render({ canonical: 'https://www.bativolt.com/guide' })), null);
  assert.equal(canon(render({ head: `<link rel="canonical" href="${siteUrl}/other">` })), null);
});

test('ignores noindex, none, redirect pages, legacy 404s, and wrong locale paths', () => {
  assert.equal(canon(render({ head: '<meta name="robots" content="nofollow, NOINDEX">' })), null);
  assert.equal(canon(render({ head: '<meta name="Googlebot" content="none">' })), null);
  assert.equal(canon(render({ head: '<meta http-equiv="Refresh" content="0; url=/another">' })), null);
  assert.equal(canon(render({ head: '<meta name="robots" content="max-image-preview:large">' })), siteUrl + '/guide');
  assert.deepEqual(routeFiles('/', '/'), ['index.html']);
  assert.deepEqual(routeFiles('/nl/', '/nl/'), ['index.html']);
  assert.deepEqual(routeFiles('/nl/404', '/nl/'), []);
  assert.deepEqual(routeFiles('/en/404.html', '/en/'), []);
  assert.deepEqual(routeFiles('/nl/guide', '/en/'), []);
  assert.deepEqual(routeFiles('/no/%2e%2e/path', '/'), []);
  assert.deepEqual(routeFiles('/no/%2Fpath', '/'), []);
  assert.deepEqual(routeFiles('/en/*', '/en/'), []);
});

test('produces valid sets with escaped, unique, sorted locations and no guessed dates', () => {
  const pages = serialize([siteUrl + '/b', siteUrl + '/a&b', siteUrl + '/b'], 'pages');
  assert.match(pages, /<urlset[^>]*>/);
  assert.match(pages, /a&amp;b/);
  assert.equal((pages.match(/<url>/g) || []).length, 2);
  assert.ok(pages.indexOf('/a&amp;b') < pages.indexOf('/b</loc>'));
  const index = serialize([siteUrl + '/sitemap-fr.xml', siteUrl + '/en/sitemap.xml'], 'index');
  assert.match(index, /<sitemapindex[^>]*>/);
  assert.equal((index.match(/<sitemap>/g) || []).length, 2);
  assert.doesNotMatch(pages + index, /<(lastmod|changefreq|priority)>/);
});
