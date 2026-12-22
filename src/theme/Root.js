import React, { useEffect } from 'react';
import { useLocation } from '@docusaurus/router';
import metadata from '../../plugins/clean-static-html/metadata';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export default function Root({ children }) {
  const { i18n: { currentLocale } } = useDocusaurusContext();
  const { pathname } = useLocation();
  useEffect(() => {
    // Navigation without a document reload must not retain the previous page.
    function syncMetadata() {
      const old = document.getElementById('bv-webpage');
      const canonical = document.querySelector('link[rel=canonical]')?.href;
      const hasSchema = document.querySelector('script[type="application/ld+json"]:not(#bv-webpage)');
      const hidden = document.querySelector('meta[name=robots][content*=noindex]');
      if (!canonical || new URL(canonical).pathname !== pathname || hidden || hasSchema) {
        old?.remove();
        return;
      }
      const json = metadata(canonical, document.querySelector('h1')?.textContent.trim(),
        document.querySelector('meta[name=description]')?.content, document.documentElement.lang);
      if (!json || old?.textContent === json) return;
      const script = old || document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'bv-webpage';
      script.textContent = json;
      if (!old) document.head.append(script);
    }
    // Helmet can finish updating the head after React has mounted the new route.
    const observer = new MutationObserver(syncMetadata);
    observer.observe(document.head, { childList: true });
    syncMetadata();
    return () => observer.disconnect();
  }, [pathname]);
  if (currentLocale !== 'de') return children;
  return <>
    <div role="region" aria-label="Hinweis zur deutschen Ausgabe" lang="de" style={{fontSize:'.8rem',padding: '.35rem .65rem', textAlign: 'center', background: '#282520', color: '#fff'}}>
      Belgien · Deutsche Lesefassung, teils gekürzt. <a style={{color: "inherit"}} href="https://economie.fgov.be/de/publication/allgemeine-vorschriften-fuer">Amtliche AVBEA</a>.
    </div>
    {children}
  </>;
}
