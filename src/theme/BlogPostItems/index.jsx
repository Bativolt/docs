import React from 'react';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Link from '@docusaurus/Link';
import BlogPostItems from '@theme-original/BlogPostItems';

const copy = {
  de: {
    heading: 'Elektro-News aus Belgien',
    intro: 'Regeländerungen, praktische Hinweise und Rechenbeispiele. Bei Rückblicken unterscheiden wir das Ereignisdatum und das Veröffentlichungsdatum.',
    library: 'Bibliothek zur Elektrotechnik',
    timeline: 'Chronologie der belgischen Vorschriften',
  },
  fr: {
    heading: 'Actualités de l’électricité en Belgique',
    intro: 'Changements de règles, repères pratiques et exemples expliqués. Les rétrospectives indiquent la date des faits à côté de la date de publication.',
    library: 'Bibliothèque de l’électricité',
    timeline: 'Chronologie du RGIE',
  },
  nl: {
    heading: 'Nieuws over elektriciteit in België',
    intro: 'Nieuwe regels, praktische uitleg en uitgewerkte voorbeelden. In terugblikken staat de datum van de gebeurtenis naast de publicatiedatum.',
    library: 'Elektriciteitsbibliotheek',
    timeline: 'AREI-tijdlijn',
  },
  en: {
    heading: 'Electrical news from Belgium',
    intro: 'Rule changes, practical guidance and worked examples. Retrospectives distinguish when something happened from when the article was published.',
    library: 'Electrical library',
    timeline: 'RGIE timeline',
  },
};

export default function BativoltBlogPostItems(props) {
  const {pathname} = useLocation();
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const blogPath = useBaseUrl('/blog');
  const libraryPath = useBaseUrl('/bibliotheque-electricite');
  const timelinePath = useBaseUrl('/dernieres-mises-a-jour');
  const cleanPath = pathname.replace(/\/$/, '');
  const cleanBlog = blogPath.replace(/\/$/, '');
  const isBlogIndex = cleanPath === cleanBlog;
  const pageNumber = cleanPath.startsWith(`${cleanBlog}/page/`)
    ? cleanPath.slice(`${cleanBlog}/page/`.length)
    : '';
  const isPaginated = /^[2-9]$|^[1-9]\d+$/.test(pageNumber);
  const labels = copy[currentLocale] ?? copy.fr;
  return (
    <>
      {isBlogIndex && (
        <header className="margin-bottom--lg">
          <h1>{labels.heading}</h1>
          <p>{labels.intro}</p>
          <p><Link to={libraryPath}>{labels.library}</Link>{' · '}<Link to={timelinePath}>{labels.timeline}</Link></p>
        </header>
      )}
      {isPaginated && (
        <header className="margin-bottom--lg">
          <h1>{labels.heading} · {currentLocale === 'nl' ? 'Pagina' : currentLocale === 'de' ? 'Seite' : 'Page'} {pageNumber}</h1>
          <p><Link to={blogPath}>{labels.heading}</Link></p>
        </header>
      )}
      <BlogPostItems {...props} />
    </>
  );
}
