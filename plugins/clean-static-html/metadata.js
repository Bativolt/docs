// Keep the static and client-side representations identical. Existing specialist
// markup (lessons, calculators, blog posts…) takes precedence.
module.exports = function metadata(url, name, description, inLanguage) {
  if (!url || !name || !description || !inLanguage) return '';
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': url + '#webpage',
    url, name, description, inLanguage,
    spatialCoverage: {'@type':'Country', name:'Belgium', identifier:'BE'},
    isPartOf: {'@type':'WebSite', name:'Bativolt Docs', url:'https://docs.bativolt.com/'},
  }).replace(/</g, '\\u003c');
};
