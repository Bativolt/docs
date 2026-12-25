const {current: country} = require('../../src/data/editions.json');
const { load } = require('cheerio');
function extract(html, locale) {
  const $ = load(html);
  if (
    $('html').attr('lang')?.split('-')[0] !== locale ||
    $('meta[name=robots][content*=noindex]').length
  )
    return;
  const canonical = $('link[rel=canonical]').attr('href');
  if (!canonical || $('main article').length !== 1) return;
  const url = new URL(canonical).pathname;
  const article = $('main article');
  article
    .find(
      '.hash-link,.community,.bv-figure,.bv-related,nav,footer,script,style,button',
    )
    .remove();
  const clean = (node) => $(node).text().replace(/\s+/g, ' ').trim();
  const title = clean(article.find('h1').first());
  if (!title) return;
  const sections = [['', '', '']];
  article
    .find('h2,h3,h4#couleurs-conducteurs-isoles,p,li,tr,dd,dt,details[id^=cas-] > summary')
    .each((_, node) => {
      const el = $(node);
      const anchor =
        el.attr('id') ||
        (el.is('summary') && el.parent().attr('id')) ||
        ((url.endsWith('/calculateurs') || url.endsWith('/formules-electriques')) && el.parent('section').attr('id'));
      if (el.is('h2,h3,h4#couleurs-conducteurs-isoles,summary') && anchor && anchor !== sections.at(-1)[0])
        sections.push([
          anchor,
          clean(node),
          '',
          ...(el.attr('data-guide') ? [el.attr('data-guide')] : []),
        ]);
      else if (!el.parents('li,tr,dd').length)
        sections.at(-1)[2] += '\n' + clean(node);
    });
  return { title, url, sections, country, language: locale };
}
module.exports = extract;
