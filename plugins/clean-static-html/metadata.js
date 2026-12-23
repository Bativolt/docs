// Keep the static and client-side representations identical. Existing specialist
// markup (lessons, calculators, blog posts…) takes precedence.
module.exports = function metadata(url, name, description, inLanguage) {
  if (!/^https:\/\/docs\.bativolt\.com\//.test(url) || !name || !description || !inLanguage) return '';
  const pagePath = new URL(url).pathname.replace(/^\/(de|nl|en)(?=\/)/, '');
  const publication = 'https://docs.bativolt.com/';
  const publisher = {
    '@type': 'Organization',
    '@id': 'https://www.bativolt.com/#entreprise',
    name: 'Bativolt',
    url: 'https://www.bativolt.com/',
  };
  const isGuide = /^\/docs\/(guide-rgie|infractions|checklist)\//.test(pagePath);
  const isCollection = ['/blog/archive', '/bibliotheque-electricite', '/formation-photovoltaique'].includes(pagePath);
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': isCollection ? 'CollectionPage' : 'WebPage',
    '@id': url + '#webpage',
    url, name, description, inLanguage,
    spatialCoverage: {'@type':'Country', name:'Belgium', identifier:'BE'},
    publisher,
    isPartOf: {'@type':'WebSite', '@id': publication + '#website', name:'Bativolt Docs', url:publication},
    ...(isGuide && !pagePath.endsWith('/introduction') && !pagePath.endsWith('/conclusion') ? {
      mainEntity: {
        '@type': 'TechArticle',
        '@id': url + '#article',
        mainEntityOfPage: {'@id': url + '#webpage'},
        headline: name, description, inLanguage, url, publisher,
      },
    } : {}),
  }).replace(/</g, '\\u003c');
};
