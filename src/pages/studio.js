import LabLink from '../components/lab10/LabLink';
import React, { useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { useText } from '../components/atlas';
import s from './studio.module.css';

function Model() {
  const { t } = useText();
  const [n, pick] = useState(1);
  const rooms = [
    t('Séjour', 'Woonkamer', 'Living room'),
    t('Bureau', 'Werkkamer', 'Study'),
    t('Hall', 'Hal', 'Hall'),
  ];
  const dots = [
    [24, 28],
    [74, 28],
    [57, 78],
  ];
  return (
    <div className={s.model}>
      <div className={s.bar}>
        <b>studio.bativolt</b>
        <span>{t('Aperçu', 'Voorbeeld', 'Preview')}　 /　01</span>
      </div>
      <div className={s.views}>
        <div>
          <strong>
            {t('Schéma unifilaire', 'Eendraadsschema', 'Single-line diagram')}
          </strong>
          <div className={s.rack}>
            <b>C</b>
            {rooms.map((room, i) => (
              <button
                type="button"
                key={i}
                aria-pressed={n === i}
                onClick={() => pick(i)}
              >
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <path
                    d="M24 46V27M8 27H40M11 27a13 13 0 0 1 26 0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  />
                </svg>
                C{i + 1}
              </button>
            ))}
          </div>
        </div>
        <div>
          <strong>
            {t('Plan de position', 'Situatieplan', 'Layout plan')}
          </strong>
          <div className={s.plan}>
            <svg viewBox="0 0 320 180" aria-hidden="true" fill="none">
              <path
                stroke="#dedede"
                strokeWidth="4"
                d="M4 4H316V176H4ZM152 4V105M4 105H83M121 105H194M232 105H316"
              />
              <path
                stroke="#888"
                d="M83 105V67A38 38 0 0 1 121 105M194 105V67A38 38 0 0 1 232 105M18 21H39V90H18ZM18 55H39M254 18H301V72H283V37H254ZM22 160H101M266 118H301V162H266Z"
              />
              <path
                stroke="#ffbb42"
                strokeWidth="4"
                d="M55 4H112M188 4H235M316 40V69"
              />
            </svg>
            {dots.map(([x, y], i) => (
              <button
                key={i}
                type="button"
                aria-label={'C' + (1 + i) + ' · ' + rooms[i]}
                style={{ left: x + '%', top: y + '%' }}
                aria-pressed={n === i}
                onClick={() => pick(i)}
              >
                C{i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className={s.bar} aria-live="polite">
        <b>
          C{n + 1} · {rooms[n]}
        </b>
        <span>{t('Circuit C', 'Kring C', 'Circuit C')}</span>
      </div>
    </div>
  );
}
export default function Studio() {
  const { t, prefix } = useText();
  const title = t(
    'Bativolt Studio · Schémas électriques en ligne en Belgique',
    'Bativolt Studio · Online elektrische schema’s in België',
    'Bativolt Studio · Online electrical diagrams in Belgium',
  );
  const desc = t(
    'Découvrez Bativolt Studio, notre futur outil de dessin électrique. Essayez les repères interactifs entre schéma unifilaire et plan de position.',
    'Ontdek Bativolt Studio, onze toekomstige tekentool. Probeer de gekoppelde nummers op het eendraadsschema en het situatieplan.',
    'Explore Bativolt Studio, our upcoming electrical drawing tool. Try linked labels on a single-line diagram and a layout plan.',
  );
  const parts = [
    [
      t('Dessiner le circuit', 'Teken de kring', 'Draw a circuit'),
      t(
        'Ajoutez les points du circuit et donnez-leur un nom parlant. Sur le plan, C2 devient la prise près du bureau.',
        'Voeg punten toe en geef ze een herkenbare naam. Op het plan wordt C2 het stopcontact naast het bureau.',
        'Add points and give them useful names. On the plan, C2 becomes the socket next to the desk.',
      ),
    ],
    [
      t('Retrouver chaque point', 'Vind elk punt terug', 'Locate each point'),
      t(
        'Placez les repères étage par étage. Studio signalera les points encore à placer et les repères superposés.',
        'Plaats de punten per verdieping. Studio zal ontbrekende plaatsingen en overlappende punten aanduiden.',
        'Place labels floor by floor. Studio will flag unplaced points and overlapping labels.',
      ),
    ],
    [
      t('Préparer le dossier PDF', 'Maak het pdf-dossier', 'Prepare the PDF'),
      t(
        'Réunissez le schéma unifilaire, les plans de position et l’inventaire dans un document à relire avant le contrôle.',
        'Bundel het eendraadsschema, de situatieplannen en de inventaris om alles vóór de keuring na te kijken.',
        'Bring the single-line diagram, floor plans and inventory together for review before inspection.',
      ),
    ],
  ];
  return (
    <Layout title={title} description={desc}>
      <main className={s.page}>
        <article>
          <header className={s.hero}>
            <div className={s.copy}>
              <small>✦　{t('Bientôt', 'Binnenkort', 'Coming soon')}</small>
              <h1>
                Bativolt <em>Studio</em>
              </h1>
              <p>
                {t(
                  'Une prise sur le plan. Un repère sur le schéma. Et si les deux restaient liés à chaque modification ?',
                  'Een stopcontact op het plan. Een nummer op het schema. Wat als ze bij elke wijziging gekoppeld bleven?',
                  'One socket on the plan. One label on the diagram. What if they stayed connected through every edit?',
                )}
              </p>
              <p>
                {t(
                  'Sélectionnez C1, C2 ou C3 dans une des deux vues. Retrouvez le même point dans l’autre.',
                  'Kies C1, C2 of C3 in een van beide weergaven en vind hetzelfde punt in de andere.',
                  'Select C1, C2 or C3 in either view to locate the same point in the other.',
                )}
              </p>
            </div>
            <Model />
          </header>
          <div className={s.content}>
            <h2 id="projet">
              {t(
                'Vos schémas électriques en ligne',
                'Je elektrische schema’s online',
                'Your electrical diagrams online',
              )}
            </h2>
            <p>
              {t(
                'Nous développons Bativolt Studio pour les électriciens, les étudiants et les particuliers en Belgique. L’éditeur est en préparation. Cet exemple simplifié montre le principe des repères liés. Il ne constitue pas un schéma complet ni une validation RGIE.',
                'We ontwikkelen Bativolt Studio voor elektriciens, studenten en particulieren in België. De editor is nog in ontwikkeling. Dit vereenvoudigde voorbeeld toont de koppeling van punten. Het is geen volledig schema of AREI-keuring.',
                'We are building Bativolt Studio for electricians, students and homeowners in Belgium. The editor is in development. This simplified example demonstrates linked labels. It is not a complete diagram or an RGIE compliance assessment.',
              )}
            </p>
            <div className={s.parts}>
              {parts.map(([h, p], i) => (
                <section key={i}>
                  <small>0{i + 1}</small>
                  <h3 id={'studio-' + (i + 1)}>{h}</h3>
                  <p>{p}</p>
                </section>
              ))}
            </div>
            <h2 id="essayer">
              {t(
                'Quel détail vous ferait gagner du temps ?',
                'Wat zou je tijd besparen?',
                'What would save you time?',
              )}
            </h2>
            <div className={s.actions}>
              <Link to={prefix+'/dossier-travaux'}>{t('Dossier et budget travaux','Werkdossier en budget','Project file and budget')} →</Link>
              <Link to={prefix + '/forum'}>
                {t(
                  'Proposer une idée sur le forum',
                  'Deel een idee op het forum',
                  'Suggest an idea on the forum',
                )}{' '}
                →
              </Link>
              <Link to={prefix + '/dossier-electrique-exemple'}>
                {t(
                  'Voir un exemple de dossier',
                  'Bekijk een voorbeelddossier',
                  'See a sample file',
                )}{' '}
                →
              </Link>
              <Link to={prefix + '/decodeur-rapport'}>
                {t(
                  'Comprendre mon rapport',
                  'Mijn verslag begrijpen',
                  'Read my report',
                )}{' '}
                →
              </Link>
            </div>
          </div>
        <LabLink id={3} />
        </article>
      </main>
    </Layout>
  );
}
