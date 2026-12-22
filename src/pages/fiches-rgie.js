import LabLink from '../components/lab10/LabLink';
import { localeRow } from '../components/german';
import {SimLinks} from '../components/sim/Frame';
import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import { useText } from '../components/atlas';
import lessons from '../components/atelier/lessons.json';
import { useProgress, sets, usePath } from '../components/atelier/Lab';
import Diagram from '../components/atelier/Diagram';
import s from '../components/atelier/lab.module.css';
export default function Cards() {
  const { t, lang, prefix } = useText();
  const [mode, choose] = usePath(),
    [done, save] = useProgress();
  const title = t(
    'Fiches interactives du RGIE',
    'Interactieve AREI-fiches',
    'Interactive Belgian RGIE cards',
  );
  const desc = t(
    'Explorez les trois livres du RGIE belge avec 15 schémas interactifs, 30 exemples et des exercices corrigés sur les circuits, les contrôles et les volumes.',
    'Verken de drie AREI-boeken met 15 interactieve schema’s, 30 voorbeelden en oefeningen over kringen, keuringen en volumes.',
    'Explore the three Belgian electrical code books through 15 interactive diagrams, 30 examples and practice questions on circuits, inspections and bathroom zones.',
  );
  const selected = sets[mode].map((k) => lessons.find((x) => x.key === k));
  const target = (x) => prefix + x.url + '#fiche-' + x.key;
  const score = selected.filter((x) => done.includes(x.key)).length;
  const pending = selected.find((x) => !done.includes(x.key));
  const labels = [
    t('Toutes', 'Alle', 'All'),
    t('Particulier', 'Particulier', 'Homeowner'),
    t('Étudiant', 'Student', 'Student'),
    t('Professionnel', 'Professional', 'Professional'),
  ];
  return (
    <Layout title={title} description={desc}>
      <Head>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: title,
            numberOfItems: lessons.length,
            itemListElement: lessons.map((x, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: localeRow(x, lang)[0],
              url: 'https://docs.bativolt.com' + target(x),
            })),
          })}
        </script>
      </Head>
      <main className={s.hub}>
        <article>
          <header>
            <small>
              BATIVOLT &nbsp; / &nbsp; {t('Belgique', 'België', 'Belgium')}
            </small>
            <h1>{title}</h1>
            <p>{desc}</p>
            <Link to={prefix+'/quiz-rgie'}>{t('Lancer le quiz','Start de quiz','Take the quiz')} →</Link>
            <div className={s.progress}>
              <progress
                aria-label={labels[mode]}
                value={score}
                max={selected.length}
              />
              <b>
                {score} / {selected.length}
              </b>
              {pending && (
                <Link to={target(pending)}>
                  {score
                    ? t('Continuer', 'Verder', 'Continue')
                    : t('Commencer', 'Starten', 'Start')}{' '}
                  →
                </Link>
              )}
            </div>
            <small>
              {t(
                'Progression enregistrée uniquement dans ce navigateur.',
                'Voortgang alleen in deze browser bewaard.',
                'Progress saved in this browser only.',
              )}
            </small>
            {done.length > 0 && (
              <button onClick={() => save(null)}>
                {t('Recommencer', 'Opnieuw', 'Reset')}
              </button>
            )}
          </header>
          <SimLinks/>
          <div className={s.paths}>
            {labels.map((x, i) => (
              <button
                key={x}
                aria-pressed={mode === i}
                onClick={() => choose(i)}
              >
                {x} · {sets[i].length}
              </button>
            ))}
          </div>
          <p>
            {
              [
                t(
                  'Choisissez un parcours ou ouvrez une fiche directement dans le chapitre concerné.',
                  'Kies een traject of open een fiche in het bijbehorende hoofdstuk.',
                  'Choose a path or open a card in the relevant chapter.',
                ),
                t(
                  'Partez des plans de votre logement, puis préparez vos travaux et votre contrôle.',
                  'Begin met uw plannen en bereid werken en keuring voor.',
                  'Start with your plans and prepare for work and inspection.',
                ),
                t(
                  'Comparez les unités et les schémas. Essayez le quiz avant d’ouvrir le corrigé.',
                  'Vergelijk eenheden en schema’s. Probeer eerst de quiz.',
                  'Compare units and diagrams. Attempt each quiz before opening its solution.',
                ),
                t(
                  'Vérifiez le périmètre de la mission, les documents et les hypothèses du chantier.',
                  'Controleer de opdracht, de documenten en de aannames op de werf.',
                  'Check scope, documentation and project assumptions.',
                ),
              ][mode]
            }
          </p>
          <div className={s.grid}>
            {selected.map((x) => (
              <Link key={x.key} to={target(x)} className={s.card}>
                <div className={s.board}>
                  <Diagram t={t} id={x.key} b={0} label={localeRow(x, lang)[2]} />
                </div>
                <div>
                  <small>
                    {t('Livre', 'Boek', 'Book')} {x.book} · § {x.ref}{' '}
                    {done.includes(x.key) ? '✓' : ''}
                  </small>
                  <h2 id={'atelier-' + x.key}>{localeRow(x, lang)[0]}</h2>
                  <p>
                    {localeRow(x, lang)[2]} / {localeRow(x, lang)[4]} →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        <LabLink id={0} />
        </article>
      </main>
    </Layout>
  );
}
