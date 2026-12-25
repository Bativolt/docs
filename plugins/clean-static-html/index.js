const { load } = require('cheerio');
const metadata = require('./metadata');
const writeAtomic = require('./write-atomic');
const fs = require('node:fs/promises');
const path = require('node:path');

// Docusaurus 3.6 runs React 18 streaming SSR, which can add raw NUL characters
// at UTF-8 boundaries. Strip only those forbidden HTML bytes in generated output.
// Upstream: https://github.com/meta/docusaurus/pull/10562
module.exports = function cleanStaticHtml() {
  const extract = require('./search');
  async function cleanDirectory(directory, pages, locale) {
    let count = 0;
    for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        count += await cleanDirectory(file, pages, locale);
      } else if (entry.isFile() && file.endsWith('.html')) {
        const rendered = await fs.readFile(file);
        let html = rendered.toString('utf8').replaceAll('\0', '');
        const page = extract(html, locale);
        if (page) pages.push(page);
        if (rendered.includes(0)) count++;
        if (!file.endsWith('404.html') && !html.includes('application/ld+json')) {
          const $ = load(html);
          if (!$('meta[name=robots][content*=noindex]').length) {
            const json = metadata($('link[rel=canonical]').attr('href'),
              $('h1').first().text().trim(), $('meta[name=description]').attr('content'),
              $('html').attr('lang'));
            if (json) html = html.replace('</head>', () =>
              '<script type="application/ld+json" id="bv-webpage">' + json + '</script></head>');
          }
        }
        if (html !== rendered.toString('utf8')) await writeAtomic(file, html);
      }
    }
    return count;
  }

  return {
    name: 'bativolt-clean-static-html',
    async postBuild({ outDir, i18n }) {
      const pages = [];
      const count = await cleanDirectory(outDir, pages, i18n.currentLocale);
      pages.sort((a, b) => a.url.localeCompare(b.url));
      await fs.writeFile(
        path.join(outDir, 'guides.json'),
        JSON.stringify(pages),
      );
      console.log(
        `[static-html] Cleaned invalid NUL bytes in ${count} generated HTML files.`,
      );
    },
  };
};
