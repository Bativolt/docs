import React, { useState } from 'react';
import { useText } from './atlas';
import Link from '@docusaurus/Link';
import s from './Workbench.module.css';
export default function Workbench({ initial = 0 }) {
  const { prefix, t } = useText();
  const [tab, set] = useState(initial),
    [size, move] = useState(105),
    [count, add] = useState(6),
    [light, group] = useState(1),
    [year, date] = useState(2016);
  const tabs = [
    t('Hauteur', 'Hoogte', 'Height'),
    t('Contrôle', 'Keuring', 'Inspection'),
    t('Circuit mixte', 'Gemengde kring', 'Mixed circuit'),
  ];
  const sum = count + light;
  const digits =
    tab === 0 ? size + ' cm' : tab === 1 ? year + 25 : sum + ' / 8';
  const question = [
    t(
      'Où placer mon interrupteur ?',
      'Waar komt de schakelaar?',
      'Where should the switch go?',
    ),
    t(
      'Mon contrôle est encore valable ?',
      'Is mijn keuring nog geldig?',
      'Is my inspection still valid?',
    ),
    t(
      'Combien de points sur ce circuit ?',
      'Hoeveel punten op deze kring?',
      'How many points on this circuit?',
    ),
  ][tab];
  const slider = (label, value, min, max, fn) => (
    <label>
      {label} <b>{value}</b>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => fn(Number(e.target.value))}
      />
    </label>
  );
  return (
    <div className={s.box}>
      <div className={s.tabs}>
        {tabs.map((x, i) => (
          <button key={x} aria-pressed={tab === i} onClick={() => set(i)}>
            {x}
          </button>
        ))}
      </div>
      <div className={s.body}>
        <div className={s.art}>
          <svg
            viewBox="0 0 360 200"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          >
            {tab === 0 ? (
              <g>
                <path d="M22 182H336M58 182V15H179V182M66 182V23H171V182M76 35H160V92H76ZM76 107H160V171H76ZM155 100H140M179 173H285" />
                <g transform={'translate(220 ' + (182 - size * 0.75) + ')'}>
                  <path stroke="#ffbe41" strokeDasharray="4 4" d="M-46 0H55" />
                  <rect
                    x="-12"
                    y="-12"
                    width="24"
                    height="24"
                    rx="3"
                    fill="#ffbf39"
                    stroke="none"
                  />
                  <path stroke="#152e42" d="M-7 7V-7H7V7ZM-3 3h6" />
                </g>
                <path
                  stroke="#ffbe41"
                  d={'M290 182V' + (182 - size * 0.75) + 'm-6 0h12M284 182h12'}
                />
                <text
                  transform={
                    'translate(313 ' + (182 - size * 0.375) + ') rotate(-90)'
                  }
                >
                  {digits}
                </text>
              </g>
            ) : tab === 1 ? (
              <g>
                <path d="M36 106H324" strokeDasharray="4 5" />
                {[0, 1].map((i) => (
                  <g
                    key={i}
                    transform={'translate(' + (i ? 276 : 84) + ' 100)'}
                  >
                    <rect
                      x="-47"
                      y="-42"
                      width="94"
                      height="88"
                      rx="12"
                      fill="#183e58"
                    />
                    <path
                      d="M-47 -18h94M-25 -50v17M25 -50v17"
                      stroke="#ffbf39"
                      strokeWidth="4"
                    />
                    <text y="20">{year + 25 * i}</text>
                  </g>
                ))}
                <text x="180" y="94">
                  +25
                </text>
                <path d="M205 100l7 6-7 6" stroke="#ffbf39" />
              </g>
            ) : (
              <g>
                {Array.from({ length: 10 }, (_, i) => (
                  <g
                    key={i}
                    transform={
                      'translate(' +
                      (52 + (i % 5) * 64) +
                      ' ' +
                      (60 + Math.floor(i / 5) * 78) +
                      ')'
                    }
                    opacity={i < sum ? 1 : 0.18}
                    stroke={i >= 8 ? '#ff9983' : '#ffcc67'}
                  >
                    <rect x="-23" y="-23" width="46" height="46" rx="9" />
                    <circle r="15" />
                    {i < count ? (
                      <path
                        d="M-7 2h1M5 2h1M0 -8v1"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                    ) : (
                      <path d="M-10 -10L10 10M10 -10L-10 10" />
                    )}
                  </g>
                ))}
              </g>
            )}
          </svg>
        </div>
        <div className={s.controls}>
          <strong>{question}</strong>
          <output aria-live="polite">{digits}</output>
          {tab === 0 ? (
            slider(
              t(
                'Axe depuis le sol fini (cm)',
                'Hart vanaf afgewerkte vloer (cm)',
                'Centre above finished floor (cm)',
              ),
              size,
              65,
              145,
              move,
            )
          ) : tab === 1 ? (
            slider(
              t(
                'Année du contrôle positif',
                'Jaar van gunstige keuring',
                'Year of positive inspection',
              ),
              year,
              1990,
              2026,
              date,
            )
          ) : (
            <>
              {slider(
                t('Socles distincts', 'Contactdozen', 'Outlets'),
                count,
                1,
                8,
                add,
              )}
              {slider(
                t('Groupes d’éclairage', 'Lichtgroepen', 'Light groups'),
                light,
                1,
                2,
                group,
              )}
            </>
          )}
          <p>
            {tab === 0
              ? t(
                  'Essayez 95 à 110 cm côté poignée. C’est un repère de confort en pièce sèche. Vérifiez la portée et le passage de porte.',
                  'Probeer 95 tot 110 cm aan de klinkzijde. Comfortmaat voor een droge kamer. Controleer bereik en deurzwaai.',
                  'Try 95–110 cm on the handle side in a dry room. Check reach and door swing. This is a design example.',
                )
              : tab === 1
                ? t(
                    'Année indicative pour une habitation privée. La date du rapport prime. Travaux importants, vente ou communs demandent une vérification distincte.',
                    'Indicatie voor een privéwoning. De verslagdatum primeert. Controleer belangrijke wijzigingen, verkoop en gemene delen apart.',
                    'Indicative year for a private home. Check the report date. Major changes, sales and shared areas require separate checks.',
                  )
                : sum > 8
                  ? t(
                      'Limite ordinaire dépassée. Faites revoir la répartition.',
                      'Gewone limiet overschreden. Laat de verdeling nakijken.',
                      'Above the usual limit. Have the layout reviewed.',
                    )
                  : t(
                      'Un groupe commandé ensemble compte pour un point. Vérifiez aussi les circuits dédiés et les protections.',
                      'Eén gezamenlijk bediende groep telt als één punt. Controleer aparte kringen en beveiliging.',
                      'A jointly controlled group counts as one. Check dedicated circuits and protection as well.',
                    )}
          </p>
          <Link
            to={
              prefix + '/forum#q-' + ['interrupteur', 'validite', 'mixte'][tab]
            }
          >
            {t(
              'Lire la réponse et discuter',
              'Lees en bespreek',
              'Read and discuss',
            )}{' '}
            →
          </Link>
        </div>
      </div>
    </div>
  );
}
