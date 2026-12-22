import { localeRow } from '../components/german';
import React, { useEffect, useRef, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { useText } from '../components/atlas';
import questions from '../components/atelier/quiz.json';
import lessons from '../components/atelier/lessons.json';
import Diagram from '../components/atelier/Diagram';
import { official } from '../components/atelier/Lab';
import s from './quiz.module.css';
const tracks = Object.keys(questions);
const key = 'bativolt-quiz-v1-';
const indices = [...Array(10).keys()];
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function read(track) {
  try {
    const run = JSON.parse(localStorage.getItem(key + track));
    if (
      run &&
      Array.isArray(run.round) &&
      run.round.length &&
      run.round.length <= 10 &&
      run.round.every((i) => indices.includes(i)) &&
      Array.isArray(run.picks) &&
      run.picks.length <= run.round.length &&
      run.picks.every((i) => [1, 2, 3].includes(i)) &&
      Number.isInteger(run.at) &&
      run.at >= 0 &&
      run.at <= run.round.length &&
      [run.at, run.at + 1].includes(run.picks.length) &&
      run.orders.length === run.round.length &&
      run.orders.every((a) => [...a].sort().join('') === '123')
    )
      return run;
  } catch {}
  return null;
}
function fresh(round = indices) {
  return {
    round,
    at: 0,
    picks: [],
    orders: round.map(() => shuffle([1, 2, 3])),
  };
}
export default function Quiz() {
  const { lang, t, prefix } = useText();
  const [track, setTrack] = useState('');
  const [game, update] = useState(null);
  const [history, refresh] = useState({});
  const [remember, enable] = useState(true);
  const focus = useRef(null);
  const title = t(
    'Quiz RGIE · Électricité en Belgique',
    'AREI-quiz · Elektriciteit in België',
    'Belgian electrical code quiz',
  );
  const desc = t(
    'Testez vos connaissances du RGIE avec 30 questions en trois parcours. Chaque réponse donne accès à un schéma, une explication et la référence du chapitre.',
    'Test uw AREI-kennis met 30 vragen in drie trajecten. Na elk antwoord krijgt u een schema, een uitleg en een verwijzing naar het hoofdstuk.',
    'Test your knowledge of the Belgian electrical code with 30 questions across three tracks. Each answer links to a diagram, an explanation and the relevant section.',
  );
  const names = [
    t('Particulier', 'Particulier', 'Homeowner'),
    t('Étudiant', 'Student', 'Student'),
    t('Professionnel', 'Professional', 'Professional'),
  ];
  const brief = [
    t(
      'Plans du logement, cuisine, salle de bains et contrôle.',
      'Woningplannen, keuken, badkamer en keuring.',
      'Home plans, kitchen, bathroom and inspections.',
    ),
    t(
      'Calculs, unités, repères et lecture des schémas.',
      'Berekeningen, eenheden, codes en schema’s.',
      'Calculations, units, references and diagrams.',
    ),
    t(
      'Périmètre des travaux, dossiers, BA5 et choix techniques.',
      'Omvang van werken, dossiers, BA5 en technische keuzes.',
      'Scope of work, records, BA5 and technical decisions.',
    ),
  ];
  const go = () => {
    requestAnimationFrame(() => {
      focus.current?.focus({ preventScroll: true });
      focus.current?.scrollIntoView({ block: 'start' });
    });
  };
  useEffect(() => {
    function route() {
      const h = location.hash.slice(1);
      const id = tracks.includes(h) ? h : '';
      refresh(Object.fromEntries(tracks.map((x) => [x, read(x)])));
      setTrack(id);
      update(id ? read(id) || fresh() : null);
      if (id) go();
    }
    route();
    window.addEventListener('hashchange', route);
    return () => window.removeEventListener('hashchange', route);
  }, []);
  function save(next) {
    try {
      localStorage.setItem(key + track, JSON.stringify(next));
    } catch {
      enable(false);
    }
    update(next);
  }
  const section = (x) => lessons.find((l) => l.key === x.key);
  const target = (l) => prefix + l.url + '#fiche-' + l.key;
  const score = (run) => run.picks.filter((x) => x === 1).length;
  const at = game?.at,
    total = game?.round.length,
    selected = game?.picks[at];
  const row = game && questions[track][game.round[at]];
  const lab = row && section(row);
  const missed = game?.round.filter((_, i) => game.picks[i] !== 1);
  const rev = t('Revoir la fiche', 'Bekijk de fiche', 'Review the card');
  const feedback = useRef(null);
  function pick(n) {
    if (selected) return;
    save({ ...game, picks: [...game.picks, n] });
    requestAnimationFrame(() => {
      feedback.current?.focus({ preventScroll: true });
      feedback.current?.scrollIntoView({ block: 'nearest' });
    });
  }
  function restart(ids) {
    save(fresh(ids));
    go();
  }
  return (
    <Layout title={title} description={desc}>
      <main className={s.wrap}>
        <article>
          <header className={s.hero}>
            <small>
              BATIVOLT &nbsp; / &nbsp; {t('Belgique', 'België', 'Belgium')}
            </small>
            <h1>{title}</h1>
            {!game ? (
              <p>{desc}</p>
            ) : (
              <a href="#parcours">
                ← {t('Changer de parcours', 'Ander traject', 'Switch track')}
              </a>
            )}
          </header>
          {!game ? (
            <div id="parcours" className={s.menu}>
              {tracks.map((x, i) => {
                const run = history[x];
                return (
                  <a key={x} id={x} href={'#' + x} data-track={x}>
                    <div className={s.board}>
                      <Diagram
                        id={['plans', 'reseau', 'cabine'][i]}
                        b={i === 1 ? 1 : 0}
                        t={t}
                        label={brief[i]}
                      />
                    </div>
                    <div className={s.info}>
                      <small>
                        0{i + 1} · 10 {t('questions', 'vragen', 'questions')}
                      </small>
                      <h2 id={'quiz-' + x}>{names[i]}</h2>
                      <p>{brief[i]}</p>
                      <strong>
                        {run
                          ? run.at === run.round.length
                            ? t('Bilan', 'Overzicht', 'Results') +
                              ' · ' +
                              score(run) +
                              '/' +
                              run.round.length
                            : t('Reprendre', 'Hervatten', 'Resume') +
                              ' · ' +
                              (run.at + 1) +
                              '/' +
                              run.round.length
                          : t('Commencer', 'Starten', 'Start')}{' '}
                        →
                      </strong>
                    </div>
                  </a>
                );
              })}
            </div>
          ) : (
            <section ref={focus} tabIndex={-1} className={s.game} key={track}>
              <div className={s.meta}>
                <b>{names[tracks.indexOf(track)]}</b>
                <span>
                  {t('Score', 'Score', 'Score')} {score(game)} / {total}
                </span>
              </div>
              <progress
                max={total}
                value={game.picks.length}
                aria-label={t('Progression', 'Voortgang', 'Progress')}
              />
              {row ? (
                <div key={at}>
                  <small>
                    {t('Question', 'Vraag', 'Question')} {at + 1} / {total}
                  </small>
                  <h2>{localeRow(row, lang)[0]}</h2>
                  <div className={s.options}>
                    {game.orders[at].map((n, i) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => pick(n)}
                        disabled={!!selected}
                        data-result={
                          !selected
                            ? ''
                            : n === 1
                              ? 'right'
                              : n === selected
                                ? 'wrong'
                                : ''
                        }
                      >
                        <b>{String.fromCharCode(65 + i)}</b>
                        <span>{localeRow(row, lang)[n]}</span>
                        {selected && n === 1 ? (
                          <strong>✓</strong>
                        ) : selected === n ? (
                          <strong>×</strong>
                        ) : null}
                      </button>
                    ))}
                  </div>
                  {selected && (
                    <div
                      className={s.correction}
                      tabIndex={-1}
                      ref={feedback}
                      role="region"
                      aria-label={t('Correction', 'Oplossing', 'Explanation')}
                    >
                      <h3>
                        {selected === 1
                          ? t('Bonne réponse !', 'Juist!', 'Correct!')
                          : t('À retenir', 'Onthoud', 'Remember')}
                      </h3>
                      {selected !== 1 && <strong>{localeRow(row, lang)[1]}</strong>}
                      <p>{localeRow(lab, lang)[row.why]}</p>
                      <div className={s.explain}>
                        <div className={s.board}>
                          <Diagram
                            id={lab.key}
                            b={row.b}
                            label={localeRow(lab, lang)[row.b ? 4 : 2]}
                            t={t}
                          />
                        </div>
                        <div>
                          <Link to={target(lab)} target="_blank" rel="noopener">
                            {localeRow(lab, lang)[0]} →
                          </Link>
                          <a
                            target="_blank"
                            rel="noopener"
                            href={official(lang, lab.key)}
                          >
                            {t(
                              'SPF Économie · Livre',
                              'FOD Economie · Boek',
                              'FPS Economy · Book',
                            )}{' '}
                            {lab.book} · § {lab.ref}
                          </a>
                        </div>
                      </div>
                      <button
                        type="button"
                        className={s.primary}
                        onClick={() => {
                          save({ ...game, at: at + 1 });
                          go();
                        }}
                      >
                        {at + 1 === total
                          ? t(
                              'Voir mon bilan',
                              'Mijn resultaat',
                              'View results',
                            )
                          : t(
                              'Question suivante',
                              'Volgende vraag',
                              'Next question',
                            )}{' '}
                        →
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className={s.results}>
                  <h2>
                    {score(game)} / {total} ·{' '}
                    {missed.length
                      ? t('À revoir', 'Te herhalen', 'Review')
                      : t('Sans faute !', 'Foutloos!', 'Perfect round!')}
                  </h2>
                  {missed.length > 0 && (
                    <button
                      className={s.primary}
                      onClick={() => restart(missed)}
                    >
                      {t(
                        'Rejouer mes erreurs',
                        'Mijn fouten herhalen',
                        'Retry missed questions',
                      )}{' '}
                      ({missed.length}) →
                    </button>
                  )}
                  <button
                    className={s.secondary}
                    onClick={() => restart(indices)}
                  >
                    {t(
                      'Refaire les 10 questions',
                      'Alle 10 opnieuw',
                      'Repeat all 10',
                    )}
                  </button>
                  {game.round.map((id, i) => {
                    const x = questions[track][id],
                      l = section(x);
                    return (
                      <details key={id} open={game.picks[i] !== 1}>
                        <summary>
                          {game.picks[i] === 1 ? '✓' : '×'} {localeRow(x, lang)[0]}
                        </summary>
                        <strong>{localeRow(x, lang)[1]}</strong>
                        <p>{localeRow(l, lang)[x.why]}</p>
                        <Link to={target(l)} target="_blank" rel="noopener">
                          {rev} →
                        </Link>
                      </details>
                    );
                  })}
                </div>
              )}
            </section>
          )}
          <footer>
            {remember
              ? t(
                  'Progression enregistrée dans ce navigateur. Quiz pédagogique sans certification.',
                  'Voortgang bewaard in deze browser. Oefenquiz zonder certificaat.',
                  'Progress saved in this browser. This practice quiz does not issue a certificate.',
                )
              : t(
                  'Stockage indisponible. Gardez cet onglet ouvert.',
                  'Opslag niet beschikbaar. Houd dit tabblad open.',
                  'Storage unavailable. Keep this tab open.',
                )}{' '}
            <Link style={{textDecoration:'underline'}} to={prefix + '/fiches-rgie'}>
              {t(
                'Fiches interactives',
                'Interactieve fiches',
                'Interactive cards',
              )}{' '}
              →
            </Link>
          </footer>
        </article>
      </main>
    </Layout>
  );
}
