import LabLink from '../components/lab10/LabLink';
import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { useText } from '../components/atlas';
import { remedies } from '../components/remedies.mjs';
import s from '../components/solar/solar.module.css';
export default function Actions() {
  const { t, prefix } = useText(),
    tr = (x) => t(...x.split('|'));
  const title = t(
    'Infractions électriques en Belgique · Quels travaux prévoir ?',
    'Elektrische inbreuken in België · Welke werken plannen?',
    'Electrical inspection in Belgium · Planning repairs',
  );
  const description = t(
    'Comprendre le constat, préparer les questions pour le devis et vérifier les justificatifs avant le nouveau contrôle.',
    'Begrijp de vaststelling, bereid de offerte voor en controleer bewijsstukken vóór de herkeuring.',
    'Understand findings, prepare a quote request and check documentation before reinspection.',
  );
  return (
    <Layout title={title} description={description}>
      <main className={s.page}>
        <article>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className={s.stage}>
            <strong>
              {t(
                'Le numéro ne suffit pas',
                'Een nummer alleen volstaat niet',
                'A number alone is insufficient',
              )}
            </strong>
            <p>
              {t(
                'Un code interne peut varier selon l’organisme. Comparez le texte, le lieu, le circuit et la référence du RGIE. Une case « obturateurs » peut préciser le défaut d’enveloppe qui la précède. Un titre seul ne justifie aucun travail.',
                'Een interne code kan verschillen per organisme. Vergelijk tekst, plaats, kring en AREI-verwijzing. Een vinkje bij blindplaten kan de vorige vaststelling verduidelijken. Een titel alleen rechtvaardigt geen werken.',
                'Internal codes may vary between inspection bodies. Match wording, location, circuit and rule reference. A tick next to blanking plates may clarify the previous enclosure finding. A heading alone does not justify any work.',
              )}
            </p>
          </div>
          <h2 id="plans">
            {t(
              'Schémas absents ou à adapter ?',
              'Ontbrekende of verouderde schema’s?',
              'Missing or outdated drawings?',
            )}
          </h2>
          <p>
            {t(
              'Si les deux plans manquent, demandez un relevé des circuits et des points. Si une prise C3 figure au mauvais endroit, faites vérifier le repère sur le tableau, le schéma et le plan. Prévoyez dans le devis la remise des versions corrigées après travaux.',
              'Als beide plannen ontbreken, vraag een opname van de kringen en punten. Staat C3 verkeerd, laat de code op bord, schema en plan vergelijken. Neem de aangepaste plannen op in de offerte.',
              'If both drawings are missing, request a circuit and point survey. For a misplaced C3 socket, have the board, diagram and layout checked against each other. Include updated drawings in the quote.',
            )}
          </p>
          <Link to={prefix + '/dossier-electrique-exemple'}>
            {t('Exemple de dossier', 'Voorbeelddossier', 'Sample file')} →
          </Link>
          <div className={s.notes}>
            {Object.entries(remedies).map(([key, [, name, action]]) => (
              <section key={key}>
                <h2 id={key}>{tr(name)}</h2>
                <p>{tr(action)}</p>
              </section>
            ))}
          </div>
          <h2 id="devis">
            {t(
              'Exemple de demande à l’électricien',
              'Vraag aan de elektricien',
              'What to ask an electrician',
            )}
          </h2>
          <p>
            {t(
              '« Pouvez-vous reprendre chaque point du rapport dans votre offre, avec son repère, le prix TVAC et les essais prévus ? Merci de préciser si le relevé des circuits, les plans mis à jour, les finitions et la revisite sont compris. »',
              '“Wilt u per vaststelling de code, prijs inclusief btw en geplande proeven vermelden? Zijn de inventaris, bijgewerkte plannen, afwerking en herkeuring inbegrepen?”',
              '“Could you list each finding with its reference, VAT-inclusive price and planned tests? Please specify whether the survey, updated plans, finishing and reinspection are included.”',
            )}
          </p>
          <div className={s.links}>
            <Link to={prefix + '/decodeur-rapport'}>
              {t('Décoder un rapport', 'Verslag lezen', 'Decode report')}
            </Link>
            <Link to={prefix + '/dossier-travaux'}>
              {t('Budget des travaux', 'Werkbudget', 'Project budget')}
            </Link>
            <a
              href={t(
                'https://economie.fgov.be/fr/publications/reglement-general-sur-les',
                'https://economie.fgov.be/nl/publicaties/algemeen-reglement-op-de',
                'https://economie.fgov.be/fr/publications/reglement-general-sur-les',
              )}
            >
              RGIE / AREI ↗
            </a>
          </div>
        <LabLink id={4} />
        </article>
      </main>
    </Layout>
  );
}
