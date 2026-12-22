import LabLink from '../components/lab10/LabLink';
import { localeRow } from '../components/german';
import React, { useState, useEffect } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { useText } from '../components/atlas';
import lessons from '../components/atelier/lessons.json';
import { useProgress, official } from '../components/atelier/Lab';
import Diagram from '../components/atelier/Diagram';
import s from '../components/solar/solar.module.css';
import lab from '../components/atelier/lab.module.css';
export default function Academy() {
  const { lang, t, prefix } = useText(),
    [done, save] = useProgress(),
    [i, set] = useState(0),
    [b, change] = useState(0),
    [vote, answer] = useState(null);
  const lesson = lessons[i],
    { key, ref, url, book, right } = lesson;
  const [title, lead, a, ex, c, ey, q] = localeRow(lesson, lang);
  const next = (n) => {
    set(n);
    answer(null);
    change(0);
  };
  useEffect(() => {
    const pick = () => {
      let n = lessons.findIndex((x) => '#' + x.key === location.hash);
      if (n >= 0) next(n);
    };
    pick();
    window.addEventListener('hashchange', pick);
    return () => window.removeEventListener('hashchange', pick);
  }, []);
  const pending = lessons.findIndex((x) => !done.includes(x.key));
  const desc = t(
    '15 leçons illustrées du RGIE belge. Compare deux situations, réponds à la question et retrouve la section du règlement.',
    '15 geïllustreerde AREI-lessen. Vergelijk twee situaties, beantwoord de vraag en vind de juiste afdeling.',
    '15 illustrated lessons on Belgian electrical rules. Compare two scenarios, answer the question and find the relevant section.',
  );
  return (
    <Layout title={t('Bativolt Academy · Apprendre le RGIE','Bativolt Academy · Leer het AREI','Bativolt Academy · Belgian electrical rules')} description={desc}>
      <main className={s.page}>
        <article>
          <h1>Bativolt Academy</h1>
          <p>{desc}</p>
          <div className={s.stage}>
            <label>
              {t(
                'Progression sur cet appareil',
                'Voortgang op dit toestel',
                'Progress on this device',
              )}{' '}
              · {done.length}/{lessons.length}
              <progress
                max={lessons.length}
                value={done.length}
                style={{ width: '100%', accentColor: '#fa0' }}
              />
            </label>
            <label>
              {t('Leçon', 'Les', 'Lesson')}
              <select
                value={i}
                onChange={(e) =>
                  (location.hash = lessons[Number(e.target.value)].key)
                }
              >
                {lessons.map((x, k) => (
                  <option key={x.key} value={k}>
                    {done.includes(x.key) ? '✓ ' : ''}
                    {k + 1}. {localeRow(x, lang)[0]}
                  </option>
                ))}
              </select>
            </label>
            <div className={s.grid}>
              <div>
                <div className={lab.board}>
                  <Diagram id={key} b={b} t={t} label={b ? c : a} amps={25} />
                </div>
                {[a, c].map((x, j) => (
                  <button
                    key={j}
                    aria-pressed={b === j}
                    onClick={() => change(j)}
                  >
                    {x}
                  </button>
                ))}
                <p aria-live="polite">{b ? ey : ex}</p>
              </div>
              <div>
                <small>
                  {t('Livre', 'Boek', 'Book')} {book} · § {ref}
                </small>
                <strong>{title}</strong>
                <p>{lead}</p>
                <p>{q}</p>
                {[t('Oui', 'Ja', 'Yes'), t('Non', 'Nee', 'No')].map((x, j) => (
                  <button
                    key={j}
                    aria-pressed={vote === j}
                    onClick={() => {
                      answer(j);
                      if (j === right) save(key);
                    }}
                  >
                    {x}
                  </button>
                ))}
                <div role="status">
                  {vote !== null && (
                    <>
                      <p>
                        {vote === right
                          ? t('Exact !', 'Juist!', 'Correct!')
                          : t(
                              'Compare les deux exemples et réessaie.',
                              'Vergelijk de voorbeelden en probeer opnieuw.',
                              'Compare the examples and try again.',
                            )}
                      </p>
                      {vote === right && pending >= 0 && (
                        <button
                          onClick={() => (location.hash = lessons[pending].key)}
                        >
                          {t('Leçon à poursuivre', 'Ga verder', 'Continue')} →
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className={s.links}>
            <Link to={prefix + url + '#fiche-' + key}>
              RGIE / AREI § {ref} →
            </Link>
            <a href={official(lang, key)}>
              {t('SPF Économie', 'FOD Economie', 'FPS Economy')} ↗
            </a>
            <Link to={prefix + '/quiz-rgie'}>Quiz →</Link>
            <Link to={prefix + '/dictionnaire-electricite'}>
              {t('Dictionnaire', 'Woordenboek', 'Glossary')} →
            </Link>
          </div>
          <h2>{t('Programme', 'Programma', 'Syllabus')}</h2>
          <ol>
            {lessons.map((x) => (
              <li key={x.key}>
                <Link to={prefix + x.url + '#fiche-' + x.key}>
                  {localeRow(x, lang)[0]}
                </Link>{' '}
                {done.includes(x.key) ? '✓' : ''}
              </li>
            ))}
          </ol>
        <LabLink id={5} />
        </article>
      </main>
    </Layout>
  );
}
