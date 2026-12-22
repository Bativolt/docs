'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const { load } = require('cheerio');

// One shard per rendered locale. Do not use filesystem mtimes: a deployment
// rewrites every HTML file even when its editorial content did not change.
const XML_NAMESPACE = 'http://www.sitemaps.org/schemas/sitemap/0.9';
const XML_HEADER = '<?xml version="1.0" encoding="UTF-8"?>\n';

function routeKey(value) {
  if (typeof value !== 'string' || !value.startsWith('/') || value.includes('//')) return null;
  try {
    const parts = value.replace(/\/$/, '').split('/').slice(1).map(decodeURIComponent);
    if (parts.some((part) => !part || part === '.' || part === '..' || /[/?#*\\\u0000-\u0020]/.test(part))) return null;
    return '/' + parts.join('/');
  } catch {
    return null;
  }
}

function routeFiles(route, baseUrl) {
  const key = routeKey(route);
  const base = routeKey(baseUrl);
  if (key === null || base === null) return [];
  if (key === base) return ['index.html'];
  const prefix = base === '/' ? '/' : base + '/';
  if (!key.startsWith(prefix)) return [];
  const relative = key.slice(prefix.length);
  if (/^404(?:\.html)?$/i.test(relative)) return [];
  return [relative + '.html', path.join(relative, 'index.html')];
}

function canonicalFor({ html, siteUrl, route, locale }) {
  const $ = load(html.replaceAll('\0', ''));
  if ($('html').attr('lang')?.toLowerCase().split('-')[0] !== locale.toLowerCase().split('-')[0]) return null;
  if (!$('title').text().trim()) return null;
  if ($('meta').toArray().some((meta) => {
    const name = ($(meta).attr('name') || '').toLowerCase();
    const httpEquiv = ($(meta).attr('http-equiv') || '').toLowerCase();
    const content = ($(meta).attr('content') || '').toLowerCase();
    return httpEquiv === 'refresh' ||
      (['robots', 'googlebot', 'bingbot'].includes(name) && /(?:^|[\s,;])(?:noindex|none)(?:$|[\s,;])/.test(content));
  })) return null;

  const canonicals = $('head link').filter((_, el) =>
    ($(el).attr('rel') || '').toLowerCase().split(/\s+/).includes('canonical'));
  if (canonicals.length !== 1) return null;
  try {
    const url = new URL(canonicals.attr('href'));
    if (url.origin !== new URL(siteUrl).origin || url.search || url.hash || url.username || url.password) return null;
    const expected = routeKey(route);
    if (expected === null || routeKey(url.pathname) !== expected) return null;
    return url.href;
  } catch {
    return null;
  }
}

function escapeXml(value) {
  return value.replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;',
  })[ch]);
}

function serialize(locations, kind) {
  const container = kind === 'index' ? 'sitemapindex' : 'urlset';
  const item = kind === 'index' ? 'sitemap' : 'url';
  const rows = [...new Set(locations)].sort().map((href) =>
    `  <${item}><loc>${escapeXml(href)}</loc></${item}>`);
  return XML_HEADER + `<${container} xmlns="${XML_NAMESPACE}">\n` +
    rows.join('\n') + `\n</${container}>\n`;
}

function flattenRoutes(routes) {
  return routes.flatMap(({ path: route, routes: children }) =>
    [route, ...flattenRoutes(children || [])]);
}

async function readExisting(name) {
  try {
    return await fs.readFile(name, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR') return null;
    throw error;
  }
}

module.exports = function verifiedSitemap() {
  return {
    name: 'bativolt-verified-sitemap',
    async postBuild({ siteConfig, outDir, routes, i18n }) {
      if (siteConfig.noIndex || i18n.currentLocale === 'de') return;
      const { url: siteUrl, baseUrl } = siteConfig;
      const { currentLocale: locale, defaultLocale, locales, localeConfigs } = i18n;
      const candidates = new Set(flattenRoutes(routes));
      const urls = new Set();
      for (const route of candidates) {
        for (const file of routeFiles(route, baseUrl)) {
          const html = await readExisting(path.join(outDir, file));
          const url = html === null ? null : canonicalFor({ html, siteUrl, route, locale });
          if (url) {
            urls.add(url);
            break;
          }
        }
      }
      if (!urls.size) throw new Error(`No indexable canonical pages found for ${locale}`);

      // Docusaurus v3 builds locales sequentially, default locale first.
      // Keep the two locale sitemap paths already submitted (NL and EN).
      // Both root index names are provided: the non-legacy name survives a
      // hosting plugin that overwrites /sitemap.xml after Docusaurus finishes.
      const rootLocale = baseUrl === '/';
      const rootDir = rootLocale ? outDir : path.dirname(outDir);
      const filename = rootLocale ? `sitemap-${locale}.xml` : 'sitemap.xml';
      await fs.writeFile(path.join(outDir, filename), serialize(urls, 'pages'));
      const rootShard = `sitemap-${rootLocale ? locale : defaultLocale}.xml`;
      const shards = [rootShard, ...locales.filter((lang) => lang !== defaultLocale && lang !== 'de')
        .map((lang) => `${localeConfigs[lang].path || lang}/sitemap.xml`)];
      const available = [];
      for (const shard of shards) {
        if (await readExisting(path.join(rootDir, shard)) !== null) {
          available.push(new URL('/' + shard, siteUrl).href);
        }
      }
      const index = serialize(available, 'index');
      await Promise.all(['sitemap.xml', 'sitemap-index.xml'].map((file) =>
        fs.writeFile(path.join(rootDir, file), index)));
      console.log(`[verified-sitemap] ${locale}: ${urls.size} canonical URLs`);
    },
  };
};

module.exports.routeFiles = routeFiles;
module.exports.canonicalFor = canonicalFor;
module.exports.serialize = serialize;
