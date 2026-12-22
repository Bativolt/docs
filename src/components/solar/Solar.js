import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import { useSim } from '../sim/Frame';
import s from './solar.module.css';
export const pages = [
  ['production-solaire', 'Production solaire|Zonneopbrengst|Solar yield'],
  ['masque-ombrage', 'Masque d’ombrage|Schaduwprofiel|Shade mask'],
  [
    'panneaux-onduleur',
    'Panneaux et onduleurs|Panelen en omvormers|Panels and inverters',
  ],
  [
    'formules-electriques',
    'Formules électriques|Elektrische formules|Electrical formulas',
  ],
  [
    'formation-photovoltaique',
    'Cellules et panneaux|Cellen en panelen|Cells and modules',
  ],
  ['calculateurs', 'Tous les calculateurs|Alle rekentools|All calculators'],
];
export function Page({ id, title, desc, children, notes, sources }) {
  const { t, tr, prefix } = useSim();
  const base = 'https://docs.bativolt.com' + prefix,
    url = base + '/' + pages[id][0];
  const name = tr(title),
    description = tr(desc);
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': url + '#page',
        url,
        name,
        description,
        inLanguage: prefix.slice(1) || 'fr',
        isPartOf: {
          '@type': 'WebSite',
          url: 'https://docs.bativolt.com/',
          name: 'Bativolt Docs',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Bativolt',
          url: 'https://www.bativolt.com/',
        },
        breadcrumb: { '@id': url + '#bread' },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#bread',
        itemListElement: [
          [base + '/', 'Bativolt Docs'],
          [base + '/calculateurs', tr(pages[5][1])],
          [url, tr(pages[id][1])],
        ].map(([item, name], i) => ({
          '@type': 'ListItem',
          name,
          item,
          position: i + 1,
        })),
      },
    ],
  };
  return (
    <Layout title={name} description={description}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(data)}</script>
      </Head>
      <main className={s.page}>
        <article>
          <nav className={s.nav} aria-label={t('Fil d’Ariane','Kruimelpad','Breadcrumbs','Brotkrumennavigation')}>
            <Link to={prefix + '/'}>Bativolt Docs</Link> /{' '}
            <Link to={prefix + '/calculateurs'}>{tr(pages[5][1])}</Link> /{' '}
            {tr(pages[id][1])}
          </nav>
          <h1>{name}</h1>
          <p>{description}</p>
          {children}
          <div className={s.notes}>
            {notes.map(([key, h, p]) => (
              <section key={key}>
                <h2 id={key}>{tr(h)}</h2>
                <p>{tr(p)}</p>
              </section>
            ))}
          </div>
          <h2 id="suite">
            {t(
              'Poursuivre la comparaison',
              'Verder vergelijken',
              'Compare further',
            )}
          </h2>
          <div className={s.links}>
            {pages.map(([path, label], i) =>
              i === id ? null : (
                <Link key={path} to={prefix + '/' + path}>
                  {tr(label)} →
                </Link>
              ),
            )}
          </div>
          <h2 id="sources">
            {t(
              'Sources et méthode',
              'Bronnen en methode',
              'Sources and method',
            )}
          </h2>
          <ul>
            {sources.map(([href, label]) => (
              <li key={href}>
                <a href={href}>{label} ↗</a>
              </li>
            ))}
          </ul>
          {id !== 3 && (
            <a href="https://www.bativolt.com/expertises/solutions-durables/panneaux-photovoltaiques">
              {t(
                'Étudier mon projet photovoltaïque avec Bativolt',
                'Mijn zonneproject bespreken met Bativolt',
                'Discuss my solar project with Bativolt',
              )}{' '}
              →
            </a>
          )}
        </article>
      </main>
    </Layout>
  );
}
export function Slider({ label, value, set, min, max, step = 1, unit }) {
  return (
    <label>
      {label}{' '}
      <b>
        {value} {unit}
      </b>
      <input
        type="range"
        {...{ min, max, step, value }}
        onChange={(e) => set(+e.target.value)}
      />
    </label>
  );
}
