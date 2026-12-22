import { localeRow } from '../german';
import React, { useEffect, useState } from 'react';
import Link from '@docusaurus/Link';
import { useText } from '../atlas';
import lessons from './lessons.json';
import Diagram from './Diagram';
import s from './lab.module.css';

export const sets = [
  lessons.map((x) => x.key),
  [
    'plans',
    'travaux',
    'volumes',
    'elevation',
    'vente',
    'dedie',
    'points',
    'terre',
  ],
  [
    'unites',
    'reseau',
    'puissance',
    'plans',
    'differentiel',
    'points',
    'cabine',
    'distribution',
  ],
  [
    'competences',
    'travaux',
    'dedie',
    'points',
    'terre',
    'differentiel',
    'elevation',
    'cabine',
    'distribution',
  ],
];

export function usePath() {
  const [mode, set] = useState(0);
  useEffect(() => {
    try {
      const m = Number(sessionStorage.getItem('bv-study-path'));
      if (sets[m]) set(m);
    } catch {}
  }, []);
  return [
    mode,
    (i) => {
      set(i);
      try {
        sessionStorage.setItem('bv-study-path', String(i));
      } catch {}
    },
  ];
}
export function useProgress() {
  const [done, set] = useState([]);
  useEffect(() => {
    const sync = () => {
      try {
        const ids = JSON.parse(localStorage.getItem('bv-lessons-v1') || '[]');
        set(lessons.filter((x) => ids.includes(x.key)).map((x) => x.key));
      } catch {}
    };
    sync();
    window.addEventListener('bv-study', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('bv-study', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);
  function save(key) {
    let next = key ? [...new Set([...done, key])] : [];
    set(next);
    try {
      localStorage.setItem('bv-lessons-v1', JSON.stringify(next));
      window.dispatchEvent(new Event('bv-study'));
    } catch {}
  }
  return [done, save];
}
export function official(lang, id) {
  if (id === 'vente')
    return 'https://economie.fgov.be/sites/default/files/Files/Energy/Note-Nota%20E2-HTEIP-2026-001099.pdf';
  return lang === 'nl'
    ? 'https://economie.fgov.be/nl/publicaties/algemeen-reglement-op-de'
    : 'https://economie.fgov.be/fr/publications/reglement-general-sur-les';
}
export default function Lab({ id }) {
  const { lang, t, prefix } = useText();
  const lesson = lessons.find((x) => x.key === id);
  const [title, lead, A, exampleA, B, exampleB, question] = localeRow(lesson, lang);
  const [b, select] = useState(0),
    [vote, answer] = useState(null);
  const [done, save] = useProgress();
  const [copied, copy] = useState(false);
  const link = prefix + lesson.url + '#fiche-' + id;
  const [yes, no] = [t('Oui', 'Ja', 'Yes'), t('Non', 'Nee', 'No')];
  const ret = lesson.right ? no : yes;
  const name =
    t('Livre', 'Boek', 'Book') + ' ' + lesson.book + ' · § ' + lesson.ref;
  const index = lessons.indexOf(lesson);
  const [amps, adjust] = useState(25);
  const [mode] = usePath();
  const path = sets[mode].includes(id) ? sets[mode] : sets[0];
  const nextKey = path
    .slice(path.indexOf(id) + 1)
    .concat(path.slice(0, path.indexOf(id)))
    .find((k) => !done.includes(k));
  const next = lessons.find((x) => x.key === nextKey);
  const kva = (((b ? Math.sqrt(3) * 400 : 230) * amps) / 1000).toLocaleString(
    lang,
    { minimumFractionDigits: 2, maximumFractionDigits: 2 },
  );
  const result = amps + ' A · ' + kva + ' kVA';
  const solved =
    localeRow(lesson, lang)[
      ['unites', 'dedie', 'differentiel', 'volumes', 'plans'].includes(id)
        ? 3
        : 5
    ];

  return (
    <section data-lab={id} className={s.lab} aria-label={title}>
      <strong className={s.printTitle}>{title}</strong>
      <div className={s.head}>
        <Link to={prefix + '/fiches-rgie'}>
          {t('Fiches RGIE', 'AREI-fiches', 'RGIE cards')} /{' '}
          {String(index + 1).padStart(2, '0')}
        </Link>
        <span>{name}</span>
      </div>
      <p>{lead}</p>
      <div className={s.tabs} role="group" aria-label={title}>
        {[A, B].map((x, i) => (
          <button
            type="button"
            key={i}
            aria-pressed={b === i}
            onClick={() => select(i)}
          >
            {x}
          </button>
        ))}
      </div>
      {id === 'puissance' && (
        <label className={s.slider}>
          {t('Courant par phase', 'Stroom per fase', 'Current per phase')}{' '}
          <output>{result}</output>
          <input
            type="range"
            min="10"
            max="40"
            value={amps}
            onChange={(e) => adjust(Number(e.target.value))}
          />
        </label>
      )}
      <figure className={s.figure}>
        <div className={s.board}>
          <Diagram
            id={id}
            b={b}
            t={t}
            amps={amps}
            label={
              id === 'puissance'
                ? result
                : (b ? B : A) + ' · ' + (b ? exampleB : exampleA)
            }
          />
        </div>
        <figcaption aria-live="polite">
          <strong>
            {t('Cas', 'Geval', 'Case')} {b ? 'B' : 'A'} · {b ? B : A}
          </strong>
          {id === 'puissance' && amps !== 25 ? (
            <>
              {b ? '√3 × 400' : '230'} × {amps} ÷ 1 000 ≈ {kva} kVA.{' '}
              {t(
                'Capacité théorique, sans marge ni déséquilibre.',
                'Theoretisch vermogen, zonder marge of onbalans.',
                'Theoretical capacity without margin or imbalance.',
              )}
            </>
          ) : b ? (
            exampleB
          ) : (
            exampleA
          )}
        </figcaption>
      </figure>
      <details className={s.variant}>
        <summary>
          {t(
            'Comparer les deux cas',
            'Beide gevallen vergelijken',
            'Compare both cases',
          )}
        </summary>
        <div>
          {[A, B].map((x, i) => (
            <div key={i}>
              <div className={s.board}>
                <Diagram id={id} b={i} t={t} label={x} />
              </div>
              <strong>{x}</strong>
              <p>{i ? exampleB : exampleA}</p>
            </div>
          ))}
        </div>
      </details>
      <div className={s.quiz}>
        <small>
          {t('À vous de jouer', 'Test uzelf', 'Test yourself')}{' '}
          {done.includes(id) ? ' ✓' : ''}
        </small>
        <strong>{question}</strong>
        <div>
          {[yes, no].map((x, i) => (
            <button
              type="button"
              key={i}
              aria-pressed={vote === i}
              onClick={() => {
                answer(i);
                if (i === lesson.right) save(id);
              }}
            >
              {x}
            </button>
          ))}
        </div>
        <div role="status">
          {vote !== null && (
            <span>
              {vote === lesson.right
                ? t('Exact.', 'Juist.', 'Correct.')
                : t('À revoir.', 'Kijk nog eens.', 'Try again.')}{' '}
              {ret}. {solved}
            </span>
          )}
        </div>
        <details>
          <summary>
            {t('Voir le corrigé', 'Toon oplossing', 'Show solution')}
          </summary>
          {ret}. {solved}
        </details>
        {vote === lesson.right && (
          <Link
            className={s.next}
            to={
              next
                ? prefix + next.url + '#fiche-' + next.key
                : prefix + '/fiches-rgie'
            }
          >
            {next
              ? localeRow(next, lang)[0]
              : t(
                  'Parcours terminé',
                  'Traject voltooid',
                  'Path completed',
                )}{' '}
            →
          </Link>
        )}
      </div>
      <small>
        {t(
          'Exemple pédagogique. Vérifiez le texte applicable et les conditions réelles avant tout projet.',
          'Leervoorbeeld. Controleer de toepasselijke tekst en de werkelijke omstandigheden.',
          'Learning example. Check the applicable text and actual site conditions.',
        )}
      </small>
      <div className={s.links}>
        <Link to={prefix+'/quiz-rgie'}>{t('Quiz complet','Volledige quiz','Full quiz')} →</Link>
        <a href={official(lang, id)}>
          {t('SPF Économie', 'FOD Economie', 'FPS Economy')}
        </a>
        <Link to={prefix + lesson.guide}>
          {t('Approfondir', 'Meer uitleg', 'Read more')} →
        </Link>
        <a
          href={link}
          onClick={async (e) => {
            if (!navigator.clipboard) return;
            e.preventDefault();
            try {
              await navigator.clipboard.writeText(
                new URL(link, location.origin).href,
              );
              copy(true);
              setTimeout(() => copy(false), 2000);
            } catch {
              location.hash = 'fiche-' + id;
            }
          }}
        >
          {copied
            ? t('Lien copié', 'Link gekopieerd', 'Link copied')
            : t('Copier le lien', 'Link kopiëren', 'Copy link')}
        </a>
        <button
          type="button"
          onClick={(e) => {
            const el = e.currentTarget.closest('section');
            el.setAttribute('data-print', '');
            try {
              window.print();
            } finally {
              el.removeAttribute('data-print');
            }
          }}
        >
          {t('Imprimer', 'Afdrukken', 'Print')}
        </button>
      </div>
    </section>
  );
}
