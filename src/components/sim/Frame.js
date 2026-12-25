import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { useText } from '../atlas';
import { sims } from './core.mjs';
import s from './sim.module.css';
export function useSim() {
  const { t, prefix, htmlLang } = useText();
  return { t, prefix, htmlLang, tr: (x) => t(...x.split('|')) };
}
export function SimLinks({ skip }) {
  const { prefix, tr } = useSim();
  return (
    <div className={s.links}>
      {sims.map(([url, name], i) =>
        i === skip ? null : (
          <Link key={url} to={prefix + '/' + url}>
            {tr(name)} →
          </Link>
        ),
      )}
    </div>
  );
}
export function Frame({ id, title, desc, children, notes, sources, related }) {
  const { t, tr, prefix } = useSim();
  return (
    <Layout title={tr(title)} description={tr(desc)}>
      <main className={s.page}>
        <article>
          <small>
            BATIVOLT　 /　{t('ATELIER', 'ATELIER', 'LAB')}　0{id + 1}
          </small>
          <h1>{tr(title)}</h1>
          <p>{tr(desc)}</p>
          {children}
          <aside>
            {t(
              'Simulation pédagogique simplifiée. Ne reproduisez pas ces manœuvres sur une installation réelle. La couleur, un arrêt ou une lampe éteinte ne prouvent jamais l’absence de tension.',
              'Vereenvoudigde simulatie. Voer deze handelingen niet uit op een echte installatie. Kleur, stilstand of een gedoofde lamp bewijzen nooit spanningsloosheid.',
              'Simplified simulation. Do not reproduce these actions on real equipment. Colour, a stopped motor or a dark lamp never prove absence of voltage.',
            )}
          </aside>
          <div className={s.notes}>
            {notes.map(([key, h, p]) => (
              <section key={key}>
                <h2 id={key}>{tr(h)}</h2>
                <p>{tr(p)}</p>
              </section>
            ))}
          </div>
          <h2 id="sources">
            {t('Pour approfondir', 'Meer informatie', 'Further reading')}
          </h2>
          <ul>
            {sources.map(([href, label]) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noreferrer">
                  {tr(label)} ↗
                </a>
              </li>
            ))}
            {related.map(([url, label]) => (
              <li key={url}>
                <Link to={prefix + '/' + url}>{tr(label)}</Link>
              </li>
            ))}
          </ul>
          <SimLinks skip={id} />
        </article>
      </main>
    </Layout>
  );
}
export function Tabs({ items, value, onChange }) {
  const { tr } = useSim();
  return (
    <div className={s.row}>
      {items.map((name, i) => (
        <button
          key={name}
          type="button"
          aria-pressed={value === i}
          onClick={() => onChange(i)}
        >
          {tr(name)}
        </button>
      ))}
    </div>
  );
}
export function Lead({ d, color = '#a75c34', pe = false, lit = false }) {
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path
        d={d}
        stroke={lit ? '#ffb72b' : '#eef1f5'}
        opacity={lit ? 1 : 0.5}
        strokeWidth={lit ? 13 : 9}
      />
      <path d={d} stroke={pe ? '#009854' : color} strokeWidth="7" />
      {pe && (
        <path
          d={d}
          stroke="#fbe03c"
          strokeWidth="7"
          strokeDasharray="9 11"
          strokeLinecap="butt"
        />
      )}
    </g>
  );
}
export const blue = '#328dff',
  black = '#121212',
  grey = '#979ea6';
export function Terminal({ x, y }) {
  return (
    <circle cx={x} cy={y} r="6" fill="#171717" stroke="white" strokeWidth="3" />
  );
}
