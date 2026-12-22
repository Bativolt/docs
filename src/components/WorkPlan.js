import React from 'react';
import Link from '@docusaurus/Link';
import { useText } from './atlas';
import s from '../pages/decodeur.module.css';
export const phase = (keys) =>
  keys.includes('plans')
    ? 0
    : keys.some((k) =>
          [
            'earth',
            'unearthed',
            'enclosure',
            'pe',
            'bond',
            'rcd',
            'loop',
            'insulation',
            'overcurrent',
            'trip',
            'connections',
            'ip',
          ].includes(k),
        )
      ? 1
      : keys.some((k) => ['voltage', 'warning', 'board'].includes(k))
        ? 3
        : 2;
export function WorkPlan({ report }) {
  const { t, prefix } = useText();
  const stages = [
    [
      t('Vérifier les plans', 'Plannen nakijken', 'Check drawings'),
      t(
        'Comparez unifilaire, plan de position et repères du tableau. Si un plan manque, faites relever l’existant avant de chiffrer les travaux.',
        'Vergelijk eendraadschema, situatieplan en bordlabels. Laat de bestaande installatie opnemen als een plan ontbreekt.',
        'Compare both drawings with board labels. If drawings are missing, request a survey before pricing work.',
      ),
    ],
    [
      t(
        'Faire contrôler les protections',
        'Beveiligingen laten controleren',
        'Have protection checked',
      ),
      t(
        'Demandez les mesures et faites traiter les risques identifiés par l’électricien en priorité.',
        'Vraag de meetresultaten en laat vastgestelde risico’s eerst aanpakken.',
        'Ask for test results and prioritise risks identified by the electrician.',
      ),
    ],
    [
      t(
        'Corriger les circuits et appareils',
        'Kringen en toestellen herstellen',
        'Correct circuits and devices',
      ),
      t(
        'Faites détailler les corrections par pièce et par circuit dans le devis.',
        'Laat de correcties per ruimte en kring offreren.',
        'Request a breakdown by room and circuit.',
      ),
    ],
    [
      t('Repérer le tableau', 'Bord aanduiden', 'Label the board'),
      t(
        'Faites vérifier les marquages et leur correspondance avec les plans corrigés.',
        'Laat markeringen met de aangepaste plannen vergelijken.',
        'Match labels to the updated drawings.',
      ),
    ],
    [
      t('Clôturer le dossier', 'Dossier afronden', 'Complete the file'),
      t(
        'Récupérez les plans à jour et les résultats des essais. Vérifiez dans la conclusion les délais et les modalités de la nouvelle visite.',
        'Verzamel bijgewerkte plannen en testresultaten. Controleer termijnen en herkeuring in het besluit.',
        'Collect final drawings and test results. Check deadlines and reinspection terms in the conclusion.',
      ),
    ],
  ];
  return (
    <div className={s.plan}>
      <h3>
        {t(
          'Ordre conseillé des travaux',
          'Voorgestelde werkvolgorde',
          'Suggested work sequence',
        )}
      </h3>
      <p>
        {t(
          'Danger immédiat ou partie active accessible ? Éloignez-vous, évitez toute utilisation et faites intervenir un professionnel sans attendre les plans.',
          'Direct gevaar of aanraakbare actieve delen? Houd afstand, gebruik de installatie niet en bel meteen een vakman.',
          'Immediate danger or exposed live parts? Keep away, avoid use and get professional help without waiting for drawings.',
        )}
      </p>
      <ol>
        {stages.map(([name, action], j) => {
          const ids = report
            .map((keys, i) => (phase(keys) === j ? i : -1))
            .filter((i) => i >= 0);
          if (!ids.length && j > 0 && j < 4) return null;
          return (
            <li key={name}>
              <b>{name}</b>{' '}
              {ids.map((i) => (
                <a
                  key={i}
                  href={'#constat-' + i}
                  onClick={() => {
                    const d = document.querySelector(
                      '#constat-' + i + ' > details',
                    );
                    if (d) d.open = true;
                  }}
                >
                  #{i + 1}
                </a>
              ))}
              <div>{action}</div>
            </li>
          );
        })}
      </ol>
      <details>
        <summary>
          {t(
            'Comment choisir son électricien ?',
            'Hoe kies ik een elektricien?',
            'How to choose an electrician',
          )}
        </summary>
        <p>
          {t(
            'Demandez à deux entreprises un devis sur le même rapport. Vérifiez leur numéro BCE, leur assurance et des références en mise en conformité.',
            'Vraag twee bedrijven een offerte op basis van hetzelfde verslag. Controleer KBO-nummer, verzekering en ervaring met regularisaties.',
            'Ask two firms to quote on the same report. Check their Belgian business registration, insurance and inspection remediation experience.',
          )}
        </p>
        <p>
          {t(
            'Exigez une ligne par constat avec prix TVAC, mesures, plans, finitions, exclusions et délai. Qui paie et organise la revisite ? Faites préciser les suppléments avant accord. Le contrôle réglementaire relève d’un organisme agréé.',
            'Vraag per punt een prijs inclusief btw, met metingen, plannen, afwerking, uitsluitingen en termijn. Wie regelt en betaalt de herkeuring door een erkend organisme? Spreek meerwerk vooraf af.',
            'Ask for each item priced including VAT, measurements, drawings, finishing, exclusions and timing. Agree on extras and who arranges and pays for the reinspection by an approved body.',
          )}
        </p>
        <Link to={prefix + '/agences-agreees'}>
          {t('Organismes agréés', 'Erkende organismen', 'Approved bodies')} →
        </Link>
      </details>
      <Link to={prefix + '/dossier-travaux'}>
        {t(
          'Comparer les postes du devis',
          'Offerteposten vergelijken',
          'Review quote items',
        )}{' '}
        →
      </Link>
    </div>
  );
}
