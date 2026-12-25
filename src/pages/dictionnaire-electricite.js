import React, { useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import { terms, fold } from '../components/lexicon.mjs';
import { useText } from '../components/atlas';
import s from '../components/solar/solar.module.css';
export default function Glossary() {
  const { t, lang, prefix, htmlLang } = useText(),
    [q, search] = useState(''),
    tr = (x) => t(...x.split('|'));
  const title = t(
    'Dictionnaire de l’électricité',
    'Elektrisch woordenboek',
    'Electrical glossary',
  );
  const desc = t(
    'Décoder une facture, une fiche solaire ou un rapport de contrôle avec des exemples chiffrés.',
    'Lees een factuur, zonnefiche of keuringsverslag met rekenvoorbeelden.',
    'Read a bill, solar datasheet or inspection report with worked examples.',
  );
  const url =
    'https://docs.bativolt.com' + prefix + '/dictionnaire-electricite';
  const visible = terms.filter(([id, name, body]) =>
    fold([id, tr(name), tr(body)].join(' ')).includes(fold(q)),
  );
  return (
    <Layout title={title} description={desc}>
      <Head>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'DefinedTermSet',
            name: title,
            url,
            inLanguage: htmlLang,
            hasDefinedTerm: terms.map(([id, name, body]) => ({
              '@type': 'DefinedTerm',
              name: tr(name),
              description: tr(body),
              url: url + '#' + id,
            })),
          })}
        </script>
      </Head>
      <main className={s.page}>
        <article>
          <h1>{title}</h1>
          <p>{desc}</p>
          <div className={s.stage}>
            <label>
              {t('Chercher un terme', 'Zoek een begrip', 'Find a term')} ·{' '}
              {visible.length}/{terms.length}
              <input
                type="search"
                placeholder="kWh, MPPT, PE…"
                value={q}
                onChange={(e) => search(e.target.value)}
              />
            </label>
            {visible.map(([id, name]) => (
              <a
                style={{
                  color: '#ffc650',
                  display: 'inline-block',
                  padding: '6px 12px 6px 0',
                }}
                href={'#' + id}
                key={id}
              >
                {tr(name)}
              </a>
            ))}
            {!visible.length && (
              <button onClick={() => search('')}>
                {t('Tout afficher', 'Alles tonen', 'Show all')}
              </button>
            )}
          </div>
          <Link to={prefix + '/academy'}>Bativolt Academy →</Link>
          <div className={s.notes}>
            {visible.map(([id, name, body, guide]) => (
              <section key={id}>
                <h2 id={id}>{tr(name)}</h2>
                <p>{tr(body)}</p>
                <Link to={prefix + guide}>
                  {t('Voir un exemple', 'Bekijk voorbeeld', 'See example')} →
                </Link>
              </section>
            ))}
          </div>
        </article>
      </main>
    </Layout>
  );
}
