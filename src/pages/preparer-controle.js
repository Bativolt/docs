import React, { useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { useText } from '../components/atlas';
import s from './maison.module.css';
const items = [
  [
    'dossier-electrique-exemple',
    'Retrouver le schéma unifilaire et le plan de position|Eendraadsschema en situatieplan zoeken|Find the single-line diagram and layout',
  ],
  [
    'questions-controle-electrique',
    'Retrouver le dernier rapport ou signaler son absence|Vorig verslag zoeken of de afwezigheid melden|Find the last report or flag its absence',
  ],
  [
    'agences-agreees',
    'Confirmer le type de contrôle et les documents avec un organisme agréé|Type keuring en documenten bevestigen bij een erkend organisme|Confirm inspection type and documents with an approved body',
  ],
  [
    'vente-logement-dossier-electrique',
    'Vente · Vérifier le dossier à transmettre avec le notaire|Verkoop · Dossier met de notaris bespreken|Sale · Confirm the file with the notary',
  ],
  [
    'decodeur-rapport',
    'Rapport défavorable · Reprendre les remarques et les échéances|Negatief verslag · Opmerkingen en termijnen nakijken|Negative report · Review findings and deadlines',
  ],
  [
    'docs/checklist/introduction',
    'Travaux · Lister les modifications et faire actualiser les plans|Werken · Wijzigingen oplijsten en plannen laten bijwerken|Works · List changes and have plans updated',
  ],
  [
    'dossier-photovoltaique-rescert-controle',
    'Photovoltaïque · Réunir les données de l’onduleur et les plans|Zonnepanelen · Omvormergegevens en plannen verzamelen|Solar · Gather inverter details and plans',
  ],
  [
    'bornes-recharge-protections-controle',
    'Borne · Demander le dossier de la borne à l’installateur|Laadpunt · Dossier opvragen bij installateur|EV charger · Ask the installer for the charger file',
  ],
];
export default function Check() {
  const { t, prefix } = useText(),
    tr = (x) => t(...x.split('|'));
  const title = tr(
    'Préparer mon contrôle électrique|Mijn elektrische keuring voorbereiden|Prepare for my electrical inspection',
  );
  const desc = tr(
    'Sélectionnez les situations qui vous concernent. Cochez ensuite les démarches effectuées. Ce mémo belge ne certifie pas la conformité et ne fixe aucun délai.|Kies je situaties en vink de afgewerkte stappen aan. Deze Belgische lijst bevestigt geen conformiteit en bepaalt geen termijnen.|Select your circumstances and tick completed steps. This Belgian checklist cannot certify compliance or set deadlines.',
  );
  const [active, pick] = useState([]),
    [done, mark] = useState([]);
  const toggle = (a, i) =>
    a.includes(i) ? a.filter((n) => n !== i) : [...a, i];
  const list = items
      .map((_, i) => i)
      .filter((i) => i < 3 || active.includes(i)),
    count = list.filter((i) => done.includes(i)).length;
  return (
    <Layout title={title} description={desc}>
      <main className={s.page}>
        <article>
          <small>BATIVOLT　/　BE</small>
          <h1>{title}</h1>
          <p>{desc}</p>
          <div className={s.cards}>
            <section>
              <h2 id="profil">
                {tr('Ma situation|Mijn situatie|My circumstances')}
              </h2>
              {items.slice(3).map(([, x], i) => (
                <label key={i}>
                  <input
                    type="checkbox"
                    checked={active.includes(i + 3)}
                    onChange={() => pick(toggle(active, i + 3))}
                  />
                  {tr(x).split(' · ')[0]}
                </label>
              ))}
              <button
                onClick={() => {
                  pick([]);
                  mark([]);
                }}
              >
                {t('Effacer', 'Wissen', 'Reset')}
              </button>
            </section>
            <section className={s.panel}>
              <h2 id="liste" aria-live="polite">
                {tr('Démarches effectuées|Stappen voltooid|Completed steps')} ·{' '}
                {count}/{list.length}
              </h2>
              <progress max={list.length} value={count} />
              {list.map((i) => (
                <div key={i}>
                  <label>
                    <input
                      type="checkbox"
                      checked={done.includes(i)}
                      onChange={() => mark(toggle(done, i))}
                    />
                    {tr(items[i][1])}
                  </label>
                  <Link to={prefix + '/' + items[i][0]}>
                    {t('Guide', 'Gids', 'Guide')} →
                  </Link>
                </div>
              ))}
              <button onClick={() => window.print()}>
                {tr(
                  'Imprimer ou enregistrer en PDF|Afdrukken of opslaan als PDF|Print or save PDF',
                )}
              </button>
            </section>
          </div>
          <div className={s.links}>
            <a href="https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations">
              {t('SPF Économie', 'FOD Economie', 'FPS Economy')}
            </a>
            <Link to={prefix + '/maison-interactive'}>
              {t('Maison interactive', 'Interactief huis', 'Interactive house')}
            </Link>
            <a href="https://www.bativolt.com/demander-un-devis">
              {t('Demander un devis', 'Offerte aanvragen', 'Request a quote')}
            </a>
          </div>
        </article>
      </main>
    </Layout>
  );
}
