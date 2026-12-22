import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export default function Root({ children }) {
  const { i18n: { currentLocale } } = useDocusaurusContext();
  if (currentLocale !== 'de') return children;
  return <>
    <div role="note" lang="de" style={{fontSize:'.8rem',padding: '.35rem .65rem', textAlign: 'center', background: '#282520', color: '#fff'}}>
      Belgien · Deutsche Lesefassung, teils gekürzt. <a style={{color: "inherit"}} href="https://economie.fgov.be/de/publication/allgemeine-vorschriften-fuer">Amtliche AVBEA</a>.
    </div>
    {children}
  </>;
}
