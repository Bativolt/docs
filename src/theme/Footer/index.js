import React from 'react';
import Footer from '@theme-original/Footer';
import { useLocation } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const guides = [
  {
    paths: ['/bornes-recharge-belgique', '/bornes-recharge-reseau-copropriete', '/bornes-recharge-protections-controle'],
    slug: 'borne-recharge-tubize-ittre-maison-copropriete',
    label: {fr: 'Préparer une installation de borne à Tubize ou Ittre', nl: 'Een laadpaal plannen in Tubeke of Ittre (FR)', en: 'Planning a charger in Tubize or Ittre (FR)', de: 'Ladestation in Tubize oder Ittre planen (FR)'},
  },
  {
    paths: ['/production-solaire', '/dossier-photovoltaique-rescert-controle', '/parcours-conformite-photovoltaique'],
    slug: 'panneaux-solaires-tubize-rebecq-etude-toiture',
    label: {fr: 'Comparer deux devis solaires à Tubize ou Rebecq', nl: 'Twee offertes voor zonnepanelen vergelijken in Tubeke of Rebecq (FR)', en: 'Comparing solar quotes in Tubize or Rebecq (FR)', de: 'Solarangebote in Tubize oder Rebecq vergleichen (FR)'},
  },
  {
    paths: ['/dossier-electrique-exemple', '/docs/checklist/dossier-electrique', '/docs/checklist/plans-schemas-electriques', '/docs/infractions/schema-electriques-absents'],
    slug: 'schemas-electriques-tubize-braine-le-chateau',
    label: {fr: 'Préparer un relevé de circuits à Tubize ou Braine-le-Château', nl: 'Een opmeting voorbereiden in Tubeke of Kasteelbrakel (FR)', en: 'Preparing for a circuit survey in Tubize or Braine-le-Château (FR)', de: 'Stromkreisaufnahme in Tubize oder Braine-le-Château vorbereiten (FR)'},
  },
];

export default function FooterWrapper(props) {
  const { pathname } = useLocation();
  const { i18n: { currentLocale } } = useDocusaurusContext();
  const path = pathname.replace(/^\/(en|nl|de)(?=\/)/, '').replace(/\/$/, '');
  const guide = guides.find(item => item.paths.includes(path));
  return <>
    {guide && <aside className="container margin-vert--md">
      <a href={'https://www.bativolt.com/post/' + guide.slug}>
        Bativolt · {guide.label[currentLocale] || guide.label.fr} <span aria-hidden="true">↗</span>
      </a>
    </aside>}
    <Footer {...props} />
  </>;
}
