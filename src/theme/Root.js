import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export default function Root({ children }) {
  const { i18n: { currentLocale } } = useDocusaurusContext();
  if (currentLocale !== 'de') return children;
  return <>
    <div role="note" lang="de" style={{padding: '.5rem 1rem', textAlign: 'center', background: '#282520', color: '#fff'}}>
      Deutsch · Belgien. Ungeprüfte Übersetzungsvorschau der belgischen Vorschriften (RGIE / AREI). Nicht für Anlagen in Deutschland verwenden. <a style={{color: "inherit"}} href="https://economie.fgov.be/de/publication/allgemeine-vorschriften-fuer">Amtliche Quellen (AVBEA)</a>.
    </div>
    {children}
  </>;
}
