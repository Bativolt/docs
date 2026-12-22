import React from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

const labels = {
  de: {
    title: 'Seite nicht gefunden',
    help: 'Die Adresse ist möglicherweise unvollständig oder die Seite wurde verschoben. Diese Links helfen Ihnen weiter.',
    library: 'Bibliothek zur Elektrotechnik',
    guide: 'Leitfaden zu den belgischen Elektrovorschriften',
    questions: 'Fragen zur Elektroprüfung',
  },
  fr: {
    title: 'Page introuvable',
    help: 'L’adresse est peut-être incomplète ou la page a changé de place. Voici trois points de départ pour retrouver le bon contenu.',
    library: 'Bibliothèque électricité',
    guide: 'Guide du RGIE',
    questions: 'Questions sur le contrôle électrique',
  },
  nl: {
    title: 'Pagina niet gevonden',
    help: 'Het adres is mogelijk onvolledig of de pagina is verplaatst. Via deze drie links vind je snel de juiste informatie.',
    library: 'Bibliotheek elektriciteit',
    guide: 'Gids over het AREI',
    questions: 'Vragen over de elektrische keuring',
  },
  en: {
    title: 'Page not found',
    help: 'The address may be incomplete or the page may have moved. These three links can help you find what you need.',
    library: 'Electrical library',
    guide: 'Belgian electrical regulations guide',
    questions: 'Electrical inspection questions',
  },
};

export default function NotFound() {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const copy = labels[currentLocale] ?? labels.fr;

  return (
    <Layout title={copy.title}>
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <main className="container margin-vert--xl">
        <h1>{copy.title}</h1>
        <p>{copy.help}</p>
        <ul>
          <li><Link to="/bibliotheque-electricite">{copy.library}</Link></li>
          <li><Link to="/docs/guide-rgie/introduction">{copy.guide}</Link></li>
          <li><Link to="/questions-controle-electrique">{copy.questions}</Link></li>
        </ul>
      </main>
    </Layout>
  );
}
