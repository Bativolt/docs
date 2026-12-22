import React, { useState, useEffect, useRef } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { useText } from '../atlas';
import { localeRow } from '../german';
import { useProgress, official } from '../atelier/Lab';
import Diagram from '../atelier/Diagram';
import lessons from '../atelier/lessons.json';
import questions from '../atelier/quiz.json';
import { remedies } from '../remedies.mjs';
import { tools } from './catalog';
import { compare, timeline, version } from './model.mjs';
import s from './lab.module.css';

const hub = 'Bativolt Lab';
const reading = 'Ouvrir le guide|Gids openen|Open guide|Leitfaden öffnen';
const reset = 'Réinitialiser|Herstellen|Reset|Zurücksetzen';
const rule = 'Livre|Boek|Book|Buch';
function save(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
export default function Tools({ id = -1 }) {
  const { lang, prefix, t } = useText();
  const tr = (x) => t(...x.split('|'));
  const num = (n) => n.toLocaleString(lang, { maximumFractionDigits: 2 });
  const link = (path, name) => (
    <Link to={prefix + '/' + path}>{tr(name)} →</Link>
  );
  const title =
    id < 0
      ? hub +
        ' · ' +
        tr(
          'Outils interactifs|Interactieve tools|Interactive tools|Interaktive Werkzeuge',
        )
      : tr(tools[id][1]);
  const description =
    id < 0
      ? tr(
          'Dix outils pour comprendre une installation électrique belge, préparer un contrôle et comparer vos choix.|Tien hulpmiddelen voor Belgische installaties, keuringen en energiekeuzes.|Ten tools to explore Belgian electrical installations, inspections and energy choices.|Zehn Werkzeuge für belgische Elektroanlagen, Prüfungen und Energiefragen.',
        )
      : tr(tools[id][2]);
  const Tool = [
    Explorer,
    Diagnostic,
    History,
    Studio,
    Library,
    Study,
    House,
    Energy,
    History,
    Observe,
  ][id];
  return (
    <Layout title={title} description={description}>
      <main className={s.page}>
        <article>
          <header className={s.hero}>
            {id < 0 ? (
              <small>BATIVOLT · BE / 10</small>
            ) : (
              <Link to={prefix + '/lab'}>
                ← {hub} / {String(id + 1).padStart(2, '0')}
              </Link>
            )}
            <h1>{title}</h1>
            <p>{description}</p>
          </header>
          {Tool ? (
            <>
              <Tool {...{ id, lang, tr, t, prefix, num, link }} />
              <div className={s.row}>
                {link(tools[id][3], reading)} · {link('lab', hub)}
              </div>
            </>
          ) : (
            <div className={s.grid}>
              {tools.map(([path, name, desc], i) => (
                <Link className={s.card} key={path} to={prefix + '/' + path}>
                  <small>{String(i + 1).padStart(2, '0')} ↗</small>
                  <strong>{tr(name)}</strong>
                  {tr(desc)}
                </Link>
              ))}
            </div>
          )}
        </article>
      </main>
    </Layout>
  );
}
const faults = {
  plans: 'schema-electriques-absents',
  terre: 'absence-terre-sur-prises',
  differentiel: 'circuits-non-proteges-differentiel',
  dedie: 'circuits-mixtes-non-conformes',
  points: 'circuits-mixtes-non-conformes',
  volumes: 'degres-protection-non-respectes',
  elevation: 'degres-protection-non-respectes',
};
function Explorer({ tr, t, lang, prefix }) {
  const [q, set] = useState(''),
    [b, change] = useState(0);
  const norm = (x) => x.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  const list = lessons.filter((l) =>
    norm([l.ref, ...localeRow(l, lang)].join(' ')).includes(norm(q.trim())),
  );
  return (
    <>
      <label>
        {tr(
          'Article ou mot-clé|Artikel of trefwoord|Article or keyword|Artikel oder Stichwort',
        )}
        <input
          type="search"
          placeholder="3.1.2.2"
          value={q}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      <div className={s.row}>
        {[0, 1].map((i) => (
          <button key={i} aria-pressed={i === b} onClick={() => change(i)}>
            {tr('Cas|Geval|Case|Fall')} {i + 1}
          </button>
        ))}
        <strong>
          {list.length} / {lessons.length}
        </strong>
      </div>
      {!list.length && <button onClick={() => set('')}>{tr(reset)}</button>}
      {list.map((l) => {
        const [title, lead, a, x, c, y] = localeRow(l, lang);
        return (
          <section key={l.key} className={s.box}>
            <h2 id={l.key}>{title}</h2>
            <p>{lead}</p>
            <details>
              <summary>{b ? c : a}</summary>
              <Diagram id={l.key} b={b} t={t} label={title} />
              <p>{b ? y : x}</p>
            </details>
            <div className={s.row}>
              <Link to={prefix + l.url + '#fiche-' + l.key}>
                {tr(rule)} {l.book} § {l.ref}
              </Link>
              <Link to={prefix + l.guide}>{tr(reading)}</Link>
              {faults[l.key] && (
                <Link to={prefix + '/docs/infractions/' + faults[l.key]}>
                  {tr(
                    'Infraction liée|Verwante inbreuk|Related finding|Passender Mangel',
                  )}
                </Link>
              )}
            </div>
          </section>
        );
      })}
      <a href={official(lang)}>RGIE / AREI ↗</a>
    </>
  );
}
const risk =
  'Fumée, feu ou danger immédiat ?|Rook, brand of direct gevaar?|Smoke, fire or immediate danger?|Rauch, Feuer oder akute Gefahr?';
function Diagnostic({ tr, link }) {
  const [step, next] = useState(null),
    [many, set] = useState(null);
  const buttons = (names, fn, sel) => (
    <div className={s.row}>
      {names.map((text, i) => (
        <button key={text} aria-pressed={sel === i} onClick={() => fn(i)}>
          {tr(text)}
        </button>
      ))}
    </div>
  );
  const yn = ['Oui|Ja|Yes|Ja', 'Non|Nee|No|Nein'];
  return (
    <>
      <h2>{tr(risk)}</h2>
      <p>
        {tr(
          'En cas de danger, éloignez-vous sans toucher aux équipements et appelez depuis un lieu sûr.|Ga bij gevaar weg zonder apparatuur aan te raken en bel vanaf een veilige plek.|In danger, move away without touching equipment and call from safety.|Bei Gefahr Abstand halten, nichts berühren und von einem sicheren Ort anrufen.',
        )}{' '}
        <a href="tel:112">112</a>
      </p>
      {buttons(
        yn,
        (i) => {
          next(i);
          set(null);
        },
        step === null ? null : Math.min(step, 1),
      )}
      {step === 0 && (
        <div className={s.out}>
          <strong>112</strong>
          <a href="https://112.be/">112.be ↗</a>
        </div>
      )}
      {step >= 1 && (
        <>
          <h2>
            {tr(
              'Quel symptôme ?|Welk symptoom?|Which symptom?|Welches Symptom?',
            )}
          </h2>
          {buttons(
            [
              'Prise chaude|Warm stopcontact|Hot socket|Heiße Steckdose',
              'Coupure|Stroomuitval|Power cut|Stromausfall',
              'Déclenchement|Uitschakeling|Tripping|Auslösung',
              'Clignotement|Flikkeren|Flicker|Flackern',
            ],
            (i) => {
              next(i + 2);
              set(null);
            },
            step - 2,
          )}
          {step === 2 && (
            <p>
              {tr(
                'Ne touchez ni la prise ni la fiche. Éloignez les autres et appelez immédiatement un électricien.|Raak stopcontact en stekker niet aan. Houd anderen weg en bel meteen een elektricien.|Do not touch the socket or plug. Keep others away and call an electrician immediately.|Steckdose und Stecker nicht berühren. Andere fernhalten und sofort eine Elektrofachkraft rufen.',
              )}
            </p>
          )}
          {step === 4 && (
            <p>
              {tr(
                'Ne forcez pas le réarmement. Demandez un contrôle à un électricien.|Niet geforceerd herinschakelen. Vraag een elektricien om controle.|Do not force a reset. Ask an electrician to inspect it.|Nicht gewaltsam einschalten. Elektrofachkraft hinzuziehen.',
              )}
            </p>
          )}
          {(step === 3 || step === 5) && (
            <>
              <h2>
                {tr(
                  step === 3
                    ? 'Les voisins aussi ?|Ook bij de buren?|Are neighbours affected too?|Auch die Nachbarn?'
                    : 'Plusieurs pièces ?|Meerdere kamers?|Several rooms?|Mehrere Räume?',
                )}
              </h2>
              {buttons(
                [...yn, 'Inconnu|Onbekend|Unknown|Unbekannt'],
                set,
                many,
              )}
              {many !== null && (
                <p>
                  {tr(
                    step === 3 && many === 0
                      ? 'Consultez les avis de panne de votre gestionnaire de réseau.|Bekijk de storingsmeldingen van uw netbeheerder.|Check your grid operator’s outage notices.|Prüfen Sie die Störungsmeldungen des Netzbetreibers.'
                      : step === 5 && many === 1
                        ? 'Notez si le problème survient en variant la lumière. S’il persiste, contactez un électricien.|Noteer of het bij dimmen gebeurt. Bel een elektricien als het aanhoudt.|Note whether it occurs when dimming. If it persists, contact an electrician.|Tritt es beim Dimmen auf? Bei anhaltendem Flackern eine Elektrofachkraft hinzuziehen.'
                        : 'Contactez un électricien ou le gestionnaire du bâtiment.|Bel een elektricien of de gebouwbeheerder.|Contact an electrician or building manager.|Elektrofachkraft oder Hausverwaltung kontaktieren.',
                  )}
                </p>
              )}
            </>
          )}
          {step > 1 && (
            <div className={s.out}>
              {link(
                step === 5
                  ? 'lampe-qui-clignote'
                  : 'panne-electrique#cas-' + (step - 1),
                reading,
              )}
            </div>
          )}
        </>
      )}
      <small>
        {tr(
          'Orientation sans diagnostic à distance.|Wegwijzer zonder diagnose op afstand.|Guidance only. No remote diagnosis.|Orientierung ohne Ferndiagnose.',
        )}
      </small>
    </>
  );
}
const source =
  'https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=4';
const topics = [
  'Trois livres|Drie boeken|Three books|Drei Bücher',
  'Recharge VE|Elektrische voertuigen|EV charging|Ladepunkte',
  'Parties communes|Gemeenschappelijke delen|Common areas|Gemeinschaftsbereiche',
  'Salles de bains|Badkamers|Bathrooms|Badezimmer',
  'Courant continu|Gelijkstroom|Direct current|Gleichstrom',
  'Scellement du différentiel|Verzegeling differentieel|RCD sealing|Versiegelung des FI-Schalters',
];
const guides = [
  'docs/guide-rgie/introduction',
  'bornes-recharge-belgique',
  'questions-controle-electrique',
  'blog/rgie-salle-de-bains-cables-prises',
  'dernieres-mises-a-jour',
  'blog/differentiel-origine-scellement-2026',
];
function History({ id, tr, link }) {
  const watch = id === 8;
  const [only, filter] = useState(watch);
  const [a, A] = useState(watch ? '2026-01-01' : '2022-05-01'),
    [b, B] = useState('2026-12-01');
  const valid = a && b && a <= b && b <= '2026-12-22';
  const ver = (d) =>
    version(d) ||
    tr('Avant 2020-06-01|Vóór 2020-06-01|Before 2020-06-01|Vor 2020-06-01');
  return (
    <>
      <div className={s.grid}>
        {[a, b].map((v, i) => (
          <label key={i}>
            {tr(
              (watch
                ? ['Depuis|Sinds|Since|Seit', 'Jusqu’au|Tot|Through|Bis']
                : [
                    'Installation|Installatie|Installation|Anlage',
                    'Travaux|Werken|Alteration|Umbau',
                  ])[i],
            )}
            <input
              type="date"
              max="2026-12-22"
              value={v}
              onChange={(e) => (i ? B : A)(e.target.value)}
            />
          </label>
        ))}
      </div>
      <div className={s.out} aria-live="polite">
        {valid ? (
          <>
            <strong>
              {tr(rule)} 1 · {ver(a)} → {ver(b)}
            </strong>
            {tr(
              'Changements entre les dates|Wijzigingen tussen de datums|Changes between dates|Änderungen im Zeitraum',
            )}{' '}
            · {timeline.filter(([d]) => d > a && d <= b).length}
          </>
        ) : (
          tr(
            'Vérifiez les deux dates et leur ordre.|Controleer beide datums en de volgorde.|Check both dates and their order.|Beide Daten und Reihenfolge prüfen.',
          )
        )}
      </div>
      <p>
        {tr(
          'Repères d’entrée en vigueur au 22/12/2026. Confirmez la date de réalisation, les parties modifiées, les dérogations et les dispositions transitoires avec l’organisme agréé. La date seule ne détermine pas la conformité.|Inwerkingtreding tot 22/12/2026. Controleer uitvoering, gewijzigde delen, afwijkingen en overgangsregels met het erkend organisme. De datum alleen bepaalt de conformiteit niet.|Effective dates through 22/12/2026. Confirm construction dates, altered parts, exceptions and transitional rules with the approved body. Dates alone cannot establish compliance.|Stand 22.12.2026. Errichtung, Änderungen, Ausnahmen und Übergangsregeln mit der anerkannten Prüfstelle klären. Daten allein belegen keine Konformität.',
        )}
      </p>
      {watch && (
        <button aria-pressed={only} onClick={() => filter(!only)}>
          {tr(
            'Uniquement les changements de la période|Alleen wijzigingen in de periode|Only changes in this period|Nur Änderungen im Zeitraum',
          )}
        </button>
      )}
      {!watch && (
        <details>
          <summary>
            {tr(
              'Dossier à réunir|Dossier samenstellen|Documents to gather|Unterlagen sammeln',
            )}
          </summary>
          {[
            'Ancien rapport et date de réalisation|Vorig verslag en uitvoeringsdatum|Previous report and installation date|Alter Bericht und Errichtungsdatum',
            'Schémas avant et après travaux|Schema’s voor en na de werken|Drawings before and after work|Pläne vor und nach dem Umbau',
            'Liste des circuits ajoutés ou modifiés|Nieuwe of gewijzigde kringen|Added or altered circuits|Neue oder geänderte Stromkreise',
          ].map((x) => (
            <label key={x} className={s.row}>
              <input type="checkbox" />
              {tr(x)}
            </label>
          ))}
        </details>
      )}
      {timeline.map(([d, v, ref], i) =>
        only && (!valid || d <= a || d > b) ? null : (
          <section key={v} className={valid && d > a && d <= b ? s.out : s.box}>
            <h2>
              {d} · {tr(topics[i])}
            </h2>
            <p>
              V{v} · {ref}
            </p>
            {link(guides[i], reading)}
          </section>
        ),
      )}
      <div className={s.row}>
        <a href={source}>SPF Économie · {tr(rule)} 1 · PDF FR ↗</a>
        {link(tools[watch ? 2 : 8][0], tools[watch ? 2 : 8][1])}
      </div>
    </>
  );
}
const rooms = [
  'Séjour|Woonkamer|Living room|Wohnzimmer',
  'Cuisine|Keuken|Kitchen|Küche',
  'Garage|Garage|Garage|Garage',
  'Bureau|Kantoor|Office|Büro',
];
function Studio({ tr, link }) {
  const [room, R] = useState(0),
    [c, C] = useState('A'),
    [kind, K] = useState(0);
  const [points, P] = useState([
    { r: 0, c: 'A', k: 0 },
    { r: 1, c: 'B', k: 1 },
  ]);
  const svg = useRef();
  const types = [
    'Prise|Stopcontact|Socket|Steckdose',
    'Lampe|Lamp|Lamp|Leuchte',
  ];
  const tag = (p, i) =>
    p.c + points.slice(0, i + 1).filter((x) => x.c === p.c).length;
  const disclaimer = tr(
    'Exercice de repérage uniquement. Croquis non réglementaire.|Enkel een oefenschets, geen reglementair plan.|Labelling exercise only. Not an official plan.|Nur eine Übung, kein normgerechter Plan.',
  );
  return (
    <>
      <p>{disclaimer}</p>
      <small>
        {tr(
          'Exercice limité à 4 points par pièce et 6 par circuit. Ces limites sont graphiques.|Maximaal 4 punten per ruimte en 6 per kring in deze tekening.|Drawing limits only, 4 points per room and 6 per circuit.|Nur Zeichenlimits, 4 Punkte pro Raum und 6 pro Stromkreis.',
        )}
      </small>
      <div className={s.grid}>
        {[rooms, ['A', 'B', 'C', 'D'], types].map((opts, i) => (
          <label key={i}>
            {tr(
              [
                'Pièce|Ruimte|Room|Raum',
                'Circuit|Kring|Circuit|Stromkreis',
                'Point|Punt|Point|Punkt',
              ][i],
            )}
            <select
              value={[room, c, kind][i]}
              onChange={(e) =>
                [R, C, K][i](i === 1 ? e.target.value : +e.target.value)
              }
            >
              {opts.map((o, j) => (
                <option key={o} value={i === 1 ? o : j}>
                  {tr(o)}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <div className={s.row}>
        <button
          disabled={
            points.filter((p) => p.r === room).length >= 4 ||
            points.filter((p) => p.c === c).length >= 6
          }
          onClick={() => P([...points, { r: room, c, k: kind }])}
        >
          ＋ {tr('Ajouter|Toevoegen|Add|Hinzufügen')}
        </button>
        <button
          disabled={!points.length}
          onClick={() => P(points.slice(0, -1))}
        >
          ↶ {tr('Annuler|Ongedaan maken|Undo|Rückgängig')}
        </button>
        <button
          disabled={!points.length}
          onClick={() =>
            save(
              'Bativolt.svg',
              new XMLSerializer().serializeToString(svg.current),
              'image/svg+xml',
            )
          }
        >
          ↓ SVG
        </button>
      </div>
      <svg
        ref={svg}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 480 470"
        role="img"
        aria-label={disclaimer}
        fill="#fff"
        fontFamily="sans-serif"
      >
        <rect width="480" height="470" fill="#15242e" rx="16" />
        {rooms.map((r, i) => (
          <g
            key={r}
            transform={
              'translate(' +
              (12 + (i % 2) * 231) +
              ' ' +
              (12 + Math.floor(i / 2) * 119) +
              ')'
            }
          >
            <rect
              width="224"
              height="112"
              stroke="#88a0ab"
              fill={room === i ? '#294455' : 'none'}
            />
            <text x="10" y="25">
              {tr(r)}
            </text>
            {points
              .map((p, j) => ({ ...p, id: tag(p, j) }))
              .filter((p) => p.r === i)
              .map((p, j) => (
                <g key={p.id} transform={'translate(' + (30 + 54 * j) + ' 58)'}>
                  <circle r="14" stroke="#ffc14a" fill="none" />
                  <path
                    d={p.k ? 'M-10 -10L10 10M-10 10L10 -10' : 'M-5 -5V5M5 -5V5'}
                    stroke="white"
                    strokeWidth="3"
                  />
                  <text textAnchor="middle" y="38">
                    {p.id}
                  </text>
                </g>
              ))}
          </g>
        ))}
        {['A', 'B', 'C', 'D'].map((letter, i) => (
          <g key={letter} transform={'translate(20 ' + (275 + i * 40) + ')'}>
            <text fill="#ffbe39">{letter}</text>
            {points.map((p, j) =>
              p.c === letter ? (
                <text key={j} x={48 + 63 * (+tag(p, j).slice(1) - 1)}>
                  {tag(p, j)} {p.k ? '⊗' : '∥'}
                </text>
              ) : null,
            )}
          </g>
        ))}
        <text x="12" y="451" fontSize="12">
          {disclaimer}
        </text>
      </svg>
      <p>
        ∥ {tr(types[0])} · ⊗ {tr(types[1])}
      </p>
      <div aria-live="polite">
        {points.map((p, i) => (
          <div key={i}>
            {tag(p, i)} · {tr(rooms[p.r])} · {tr(types[p.k])}
          </div>
        ))}
      </div>
      <div className={s.row}>
        {link(
          'docs/guide-rgie/partie-3-determination-caracteristiques#fiche-plans',
          '§ 3.1.2.2',
        )}
        {link('dossier-electrique-exemple', reading)}
      </div>
    </>
  );
}
const entries = Object.entries(remedies);
function Library({ tr, t, link }) {
  const [filter, F] = useState('');
  const normalize = (x) =>
    x.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  const rows = entries.filter(([, r]) =>
    normalize(tr(r[1]) + ' ' + tr(r[2])).includes(normalize(filter.trim())),
  );
  return (
    <>
      <label>
        {tr(
          'Mot du rapport|Woord uit verslag|Report keyword|Suchwort im Bericht',
        )}
        <input
          type="search"
          value={filter}
          onChange={(e) => F(e.target.value)}
        />
      </label>
      <p>
        {rows.length} / {entries.length}
      </p>
      <div className={s.grid}>
        {rows.map(([key, [, name, text]]) => (
          <section className={s.box} key={key}>
            <h2 id={key}>{tr(name)}</h2>
            <p>{tr(text)}</p>
            {link('comprendre-les-infractions#' + key, reading)}
          </section>
        ))}
      </div>
      {!rows.length && <button onClick={() => F('')}>{tr(reset)}</button>}
      <h2>
        {tr(
          'Autres constats|Meer vaststellingen|Other findings|Weitere Mängel',
        )}
      </h2>
      {['plans', 'terre', 'differentiel', 'points', 'volumes'].map((k) => (
        <p key={k}>
          {link(
            'docs/infractions/' + faults[k],
            tr(
              [
                'Schémas|Schema’s|Plans|Pläne',
                'Terre|Aarding|Earthing|Erdung',
                'Différentiel|Differentieel|RCD|FI-Schalter',
                'Circuit mixte|Gemengde kring|Mixed circuit|Gemischter Stromkreis',
                'IP|IP|IP|IP',
              ][
                ['plans', 'terre', 'differentiel', 'points', 'volumes'].indexOf(
                  k,
                )
              ],
            ),
          )}
        </p>
      ))}
      {link(
        'decodeur-rapport',
        'Analyser mon rapport|Verslag analyseren|Analyse report|Bericht auswerten',
      )}
    </>
  );
}
function Study({ lang, link, tr }) {
  const [done] = useProgress(),
    [runs, set] = useState({});
  useEffect(() => {
    function load() {
      const state = {};
      for (const k of Object.keys(questions)) {
        try {
          const run = JSON.parse(localStorage.getItem('bativolt-quiz-v1-' + k));
          if (
            Array.isArray(run?.picks) &&
            run.picks.length <= 10 &&
            run.picks.every(
              (v, i) =>
                [1, 2, 3].includes(v) &&
                Number.isInteger(run.round[i]) &&
                questions[k][run.round[i]],
            )
          )
            state[k] = run;
        } catch {}
      }
      set(state);
    }
    load();
    window.addEventListener('storage', load);
    return () => window.removeEventListener('storage', load);
  }, []);
  return (
    <>
      <progress aria-label="Academy" value={done.length} max={lessons.length} />
      <p>
        {done.length} / {lessons.length} ·{' '}
        {tr(
          'Fiches validées|Voltooide fiches|Completed cards|Abgeschlossene Lernkarten',
        )}
      </p>
      <div className={s.grid}>
        {Object.keys(questions).map((k, i) => {
          const run = runs[k],
            picks = run?.picks || [];
          return (
            <section key={k} className={s.box}>
              <h2>
                {tr(
                  [
                    'Particulier|Particulier|Homeowner|Privat',
                    'Étudiant|Student|Student|Studium',
                    'Pro|Pro|Pro|Profi',
                  ][i],
                )}
              </h2>
              <p>
                {tr('Bonnes réponses|Juist|Correct|Richtig')} ·{' '}
                {picks.filter((p) => p === 1).length} / {picks.length}
              </p>
              {picks.map((p, j) => {
                const q = questions[k][run.round[j]];
                return p !== 1 ? (
                  <p key={j}>
                    {link(
                      lessons.find((l) => l.key === q.key).url.slice(1) +
                        '#fiche-' +
                        q.key,
                      localeRow(q, lang)[0],
                    )}
                  </p>
                ) : null;
              })}
              {link('quiz-rgie#' + k, 'Quiz')}
            </section>
          );
        })}
      </div>
      <h2>{tr('À étudier|Te bestuderen|To study|Zum Lernen')}</h2>
      {lessons
        .filter((l) => !done.includes(l.key))
        .map((l) => (
          <p key={l.key}>
            {link(l.url.slice(1) + '#fiche-' + l.key, localeRow(l, lang)[0])}
          </p>
        ))}
    </>
  );
}
const devices = [
  [2, 'Recharge|Laden|Charging|Laden', 3700, 6],
  [1, 'Four|Oven|Oven|Backofen', 2200, 5],
  [0, 'Radiateur|Radiator|Heater|Heizgerät', 1500, 4],
  [3, 'Ordinateur|Computer|Computer|Computer', 120, 3],
  [0, 'Éclairage|Verlichting|Lighting|Licht', 40, 4],
  [1, 'Bouilloire|Waterkoker|Kettle|Wasserkocher', 2000, 5],
];
function House({ tr, link, num }) {
  const [on, toggle] = useState([1, 4]),
    [h, H] = useState('1');
  const watts = on.reduce((a, b) => a + devices[b][2], 0);
  return (
    <>
      <p>
        {tr(
          'Exemple à puissance constante. Ces valeurs ne permettent pas de choisir un disjoncteur.|Voorbeeld bij constant vermogen. Niet voor de keuze van een automaat.|Constant-load example. Do not use to size a breaker.|Beispiel mit konstanter Leistung. Keine Schutzschalterauslegung.',
        )}
      </p>
      <svg viewBox="0 0 400 230" role="img" aria-label={num(watts) + ' W'}>
        <rect width="400" height="230" rx="15" fill="#172837" />
        {rooms.map((room, i) => {
          const total = on.reduce(
            (n, j) => n + (devices[j][0] === i ? devices[j][2] : 0),
            0,
          );
          return (
            <g
              key={room}
              transform={
                'translate(' +
                (12 + (i % 2) * 192) +
                ' ' +
                (12 + Math.floor(i / 2) * 105) +
                ')'
              }
            >
              <rect
                rx="7"
                width="184"
                height="98"
                fill={total ? '#ffbf48' : '#263e51'}
              />
              <g fill={total ? '#171717' : '#eee'} textAnchor="middle">
                <text x="92" y="33" fontSize="16">
                  {tr(room)}
                </text>
                <text x="92" y="70" fontWeight="bold" fontSize="23">
                  {num(total)} W
                </text>
              </g>
            </g>
          );
        })}
      </svg>
      <div className={s.grid}>
        {devices.map(([r, name, w, zone], i) => (
          <div key={name} className={s.box}>
            <button
              aria-pressed={on.includes(i)}
              onClick={() =>
                toggle(on.includes(i) ? on.filter((x) => x !== i) : [...on, i])
              }
            >
              {on.includes(i) ? '●' : '○'} {tr(name)} · {w} W
            </button>
            <p>{link('maison-interactive#zone-' + zone, tr(rooms[r]))}</p>
          </div>
        ))}
      </div>
      <label>
        {tr(
          'Durée commune (h)|Gezamenlijke duur (h)|Shared duration (h)|Gemeinsame Dauer (h)',
        )}
        <input
          type="number"
          min="0"
          max="24"
          step=".25"
          value={h}
          onChange={(e) => H(e.target.value)}
        />
      </label>
      <div className={s.out} aria-live="polite">
        <strong>{num(watts / 1000)} kW</strong>
        {h !== '' && +h >= 0 && +h <= 24
          ? num((watts * +h) / 1000) + ' kWh'
          : '0 ≤ h ≤ 24'}
      </div>
      <button onClick={() => toggle([])}>{tr(reset)}</button>
    </>
  );
}
const fields = [
  'Autres usages (kWh/an)|Ander verbruik (kWh/jaar)|Other uses (kWh/year)|Sonstiger Verbrauch (kWh/Jahr)',
  'Chaleur utile (kWh/an)|Warmtevraag (kWh/jaar)|Heat demand (kWh/year)|Wärmebedarf (kWh/Jahr)',
  'SCOP',
  'PV (kWh/an)|PV (kWh/jaar)|PV (kWh/year)|PV (kWh/Jahr)',
  'PV utilisé directement (%)|Direct verbruik (%)|PV directly used (%)|PV direkt genutzt (%)',
  'PV vers batterie (%)|PV naar batterij (%)|PV to battery (%)|PV in Speicher (%)',
  'Achat (€/kWh)|Afname (€/kWh)|Import (€/kWh)|Bezug (€/kWh)',
  'Injection (€/kWh)|Injectie (€/kWh)|Export (€/kWh)|Einspeisung (€/kWh)',
];
const initial = ['3000', '9000', '3', '5000', '35', '20', '0.32', '0.05'];
function Energy({ tr, num }) {
  const [v, set] = useState(initial);
  const results = v.includes('') ? null : compare(v.map(Number));
  return (
    <>
      <p>
        {tr(
          'Exemple modifiable. Chauffage direct à rendement 100 %, consommation PAC = chaleur / SCOP. Batterie à 90 % aller-retour. Hors coûts fixes, investissement et variations horaires.|Aanpasbaar voorbeeld. Direct 100 %, warmtepomp = warmte / SCOP. Batterijrendement 90 %. Zonder vaste kosten, investering of uurprofiel.|Editable example. Direct heat at 100%, heat pump use = heat / SCOP. Battery round-trip efficiency 90%. Excludes fixed costs, investment and hourly matching.|Änderbares Beispiel. Direktheizung 100 %, Wärmepumpe = Wärme / SCOP. Speicherwirkungsgrad 90 %. Ohne Fixkosten, Investition und Stundenprofil.',
        )}
      </p>
      <div className={s.grid}>
        {fields.map((f, i) => (
          <label key={f}>
            {tr(f)}
            <input
              type="number"
              min="0"
              step="any"
              value={v[i]}
              onChange={(e) =>
                set(v.map((x, j) => (i === j ? e.target.value : x)))
              }
            />
          </label>
        ))}
      </div>
      <button onClick={() => set(initial)}>{tr(reset)}</button>
      <div aria-live="polite">
        {results ? (
          results.map((x, i) => (
            <div className={s.out} key={i}>
              {tr(
                [
                  'Chauffage direct|Direct elektrisch|Direct electric|Direktheizung',
                  'PAC|Warmtepomp|Heat pump|Wärmepumpe',
                  'PAC + PV|Warmtepomp + PV|Heat pump + PV|Wärmepumpe + PV',
                  'PAC + PV + batterie|Warmtepomp + PV + batterij|Heat pump + PV + battery|Wärmepumpe + PV + Speicher',
                ][i],
              )}
              <strong>{num(x.cost)} €</strong>↓ {num(x.grid)} kWh · ↑{' '}
              {num(x.sold)} kWh
            </div>
          ))
        ) : (
          <p role="alert">
            {tr(
              'Valeurs positives ou nulles, SCOP > 0, parts PV ≤ 100 % au total. L’énergie autoconsommée ne peut dépasser la demande.|Niet-negatieve waarden, SCOP > 0, PV samen ≤ 100 %. Eigen verbruik mag de vraag niet overschrijden.|Use non-negative values, SCOP > 0 and combined PV shares ≤ 100%. Self-use cannot exceed demand.|Nichtnegative Werte, SCOP > 0, PV zusammen ≤ 100 %. Eigenverbrauch darf Bedarf nicht übersteigen.',
            )}
          </p>
        )}
      </div>
      <p>
        {tr(
          'Coût annuel = achat ↓ moins vente ↑.|Jaarkosten = afname ↓ min verkoop ↑.|Annual cost = imports ↓ minus sales ↑.|Jahreskosten = Bezug ↓ abzüglich Verkauf ↑.',
        )}
      </p>
    </>
  );
}
function Observe({ tr, num }) {
  const initial = entries.map(() => 0);
  const [counts, set] = useState(initial);
  const sum = counts.reduce((a, b) => a + b, 0);
  return (
    <>
      <p>
        {tr(
          'Un clic par constat. Uniquement cette session, sans PDF ni données personnelles. Ce ne sont pas des statistiques belges. Exportez avant de quitter.|Eén klik per vaststelling. Alleen deze sessie, zonder pdf of persoonsgegevens. Geen Belgische statistiek. Exporteer voor vertrek.|One click per finding. Session only, no PDF or personal details. Not national statistics. Export before leaving.|Ein Klick pro Mangel. Nur diese Sitzung, ohne PDF oder Personendaten. Keine Landesstatistik. Vor dem Verlassen exportieren.',
        )}
      </p>
      <div className={s.out}>
        <strong aria-live="polite">Σ {sum}</strong>
      </div>
      <div className={s.grid}>
        {entries.map(([key, [, title]], i) => (
          <div className={s.box} key={key}>
            <strong>{tr(title)}</strong>
            <div className={s.row}>
              {[-1, 1].map((d) => (
                <button
                  key={d}
                  aria-label={tr(title) + (d === 1 ? ' +1' : ' −1')}
                  disabled={counts[i] === 0 && d < 0}
                  onClick={() =>
                    set(counts.map((v, j) => (j === i ? v + d : v)))
                  }
                >
                  {d === 1 ? '+1' : '−1'}
                </button>
              ))}
              {counts[i]} · {num(sum ? (100 * counts[i]) / sum : 0)} %
            </div>
            <progress value={counts[i]} max={sum || 1} aria-label={tr(title)} />
          </div>
        ))}
      </div>
      <div className={s.row}>
        <button
          disabled={!sum}
          onClick={() =>
            save(
              'Bativolt.csv',
              ['id;N', ...entries.map(([k], i) => k + ';' + counts[i])].join(
                '\r\n',
              ),
              'text/csv',
            )
          }
        >
          ↓ CSV
        </button>
        <button onClick={() => set(initial)}>{tr(reset)}</button>
      </div>
    </>
  );
}
