import ReportPdf from '../components/ReportPdf';
import { refs, official } from '../components/reportRefs';
import { useEffect } from 'react';
import React, { useState, useRef } from 'react';
import Layout from '@theme/Layout';
import { useText } from '../components/atlas';
import { topics, decode } from '../components/decode.mjs';
import s from './decodeur.module.css';
export default function Decoder() {
  const { t, prefix } = useText(),
    tr = (a) => t(...a.split('|'));
  const [text, set] = useState(''),
    [report, show] = useState(null);
  const [reset, resetPdf] = useState(0);
  const area = useRef(),
    out = useRef();
  useEffect(() => {
    function reveal() {
      const el = document.getElementById(location.hash.slice(1));
      if (el?.tagName === 'DETAILS') {
        el.open = true;
        el.scrollIntoView({ block: 'start' });
      }
    }
    reveal();
    window.addEventListener('hashchange', reveal);
    return () => window.removeEventListener('hashchange', reveal);
  }, []);
  const title = t(
    'Décodeur de rapport électrique',
    'Elektrisch keuringsverslag ontcijferen',
    'Electrical inspection report decoder',
  );
  const intro = t(
    'Choisissez votre PDF ou collez les constats du contrôle belge pour comprendre les termes du rapport et préparer vos questions pour l’électricien.',
    'Kies uw pdf of plak de vaststellingen van uw Belgische keuring om de termen te begrijpen en vragen voor uw elektricien voor te bereiden.',
    'Choose a PDF or paste findings from a Belgian electrical inspection to understand the wording and prepare questions for your electrician.',
  );
  const sample = t(
    'Schémas pas en ordre\nContinuité du PE non assurée sur C3\nRésistance d’isolement insuffisante',
    'Eendraadsschema ontbreekt\nContinuïteit beschermingsgeleider C3 niet verzekerd\nIsolatieweerstand onvoldoende',
    'Missing single-line diagram\nEarth continuity not verified at C3\nInsulation resistance too low',
  );
  const update = (v) => {
    set(v);
    show(null);
  };
  function run(v) {
    set(v);
    show(
      v
        .split(/[\n;•]+/)
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => Array.from(decode(line).result.keys())),
    );
    requestAnimationFrame(() => {
      out.current?.focus({ preventScroll: true });
      out.current?.scrollIntoView({ block: 'start' });
    });
  }
  const tooLong =
    text.length > 12000 ||
    text.split(/[\n;•]+/).filter((x) => x.trim()).length > 100;
  const help = t('À demander', 'Vraag', 'Ask');
  const guide = t('Lire la fiche', 'Lees de fiche', 'Read the guide');
  const card = ([key, , slug, title, body, question]) => (
    <React.Fragment>
      <p>{tr(body)}</p>
      <strong>{t('Que faire ?', 'Wat doen?', 'What next?')}</strong>
      <p>{tr(refs[key][3])}</p>
      <div>
        {t(
          'Repère à vérifier selon le contexte',
          'Referentie volgens de context',
          'Reference to check in context',
        )}{' '}
        · {t('Livre 1', 'Boek 1', 'Book 1')} § {refs[key][0]}{' '}
        <a
          href={official + '#page=' + refs[key][1]}
          target="_blank"
          rel="noopener noreferrer"
        >
          PDF (FR) ↗
        </a>
      </div>
      <div className={s.ask}>
        <strong>{help}</strong>
        <div>{tr(question)}</div>
      </div>
      <a
        target="_blank"
        rel="noopener noreferrer"
        href={
          prefix + (slug.startsWith('/') ? slug : '/docs/infractions/' + slug)
        }
      >
        {guide} →
      </a>
    </React.Fragment>
  );
  return (
    <Layout title={title} description={intro}>
      <main className={s.wrap}>
        <article>
          <header className={s.hero}>
            <small>
              BATIVOLT　 /　{' '}
              {t('Belgique · RGIE', 'België · AREI', 'Belgium · RGIE')}
            </small>
            <h1>{title}</h1>
            <p>{intro}</p>
            <div className={s.editor}>
              <ReportPdf key={reset} update={update} />
              <label htmlFor="remarks">
                {t(
                  'Une observation par ligne',
                  'Eén vaststelling per regel',
                  'One finding per line',
                )}
              </label>
              <p id="privacy">
                {t(
                  'Retirez noms, adresses, numéro de rapport et code EAN. Analyse locale sans enregistrement du texte.',
                  'Verwijder namen, adressen, verslagnummer en EAN-code. Lokale analyse zonder tekst op te slaan.',
                  'Remove names, addresses, report number and EAN. Local analysis without saving the text.',
                )}
              </p>
              <textarea
                ref={area}
                id="remarks"
                autoComplete="off"
                spellCheck={false}
                aria-describedby="privacy"
                rows={5}
                value={text}
                onChange={(e) => update(e.target.value)}
                placeholder={sample}
              />
              <div className={s.actions}>
                <button
                  disabled={!text.trim() || tooLong}
                  onClick={() => run(text)}
                >
                  {t(
                    'Décoder mon rapport',
                    'Verslag ontcijferen',
                    'Decode report',
                  )}{' '}
                  →
                </button>
                {!text && (
                  <button onClick={() => run(sample)}>
                    {t(
                      'Essayer un exemple',
                      'Voorbeeld proberen',
                      'Try an example',
                    )}
                  </button>
                )}
                {text && (
                  <button
                    onClick={() => {
                      resetPdf((x) => x + 1);
                      update('');
                      area.current.focus();
                    }}
                  >
                    {t('Tout effacer', 'Alles wissen', 'Clear all')}
                  </button>
                )}
              </div>
              {tooLong && (
                <p>
                  {t(
                    'Limitez cet extrait à 12 000 caractères et 100 constats.',
                    'Beperk dit fragment tot 12.000 tekens en 100 vaststellingen.',
                    'Limit this extract to 12,000 characters and 100 findings.',
                  )}
                </p>
              )}
            </div>
          </header>
          <p>
            {t(
              'Repérez la rubrique du rapport. Une remarque n’est pas forcément une infraction. Cet outil repère des thèmes par mots-clés, sans juger la conformité, le danger ou le délai. Ne démontez rien et confiez les vérifications à un électricien qualifié.',
              'Controleer de rubriek. Een opmerking is niet altijd een inbreuk. Deze tool herkent onderwerpen via trefwoorden en beoordeelt geen conformiteit, gevaar of termijn. Demonteer niets en laat een vakbekwame elektricien de controles uitvoeren.',
              'Check the heading. A remark need not be a violation. This tool matches topics by keyword and cannot assess compliance, danger or deadlines. Do not dismantle anything. Leave checks to a qualified electrician.',
            )}
          </p>
          {report && (
            <section className={s.results} ref={out} tabIndex={-1}>
              <h2>
                {t(
                  'Votre fiche de lecture',
                  'Uw leeswijzer',
                  'Your reading guide',
                )}
              </h2>
              <div className={s.meter}>
                {report.length} {t('extrait(s)', 'fragment(en)', 'extract(s)')}{' '}
                · {report.filter((keys) => !keys.length).length}{' '}
                {t('à clarifier', 'te verduidelijken', 'to clarify')}
              </div>
              {report.map((keys, i) => (
                <section key={i} className={s.card}>
                  <small>
                    {t('Extrait', 'Fragment', 'Extract')} {i + 1}
                  </small>
                  {!keys.length && (
                    <aside>
                      {t(
                        'Libellé non reconnu. Demandez à l’organisme de préciser le constat et la référence du Livre 1. Un code seul ne suffit pas.',
                        'Onbekende tekst. Vraag de instelling om de vaststelling en verwijzing naar Boek 1. Een code alleen volstaat niet.',
                        'Unrecognised wording. Ask the inspection body for the finding and Book 1 reference. A code alone is insufficient.',
                      )}
                    </aside>
                  )}
                  {keys.map((key) => {
                    const row = topics.find((x) => x[0] === key);
                    return (
                      <div key={key}>
                        <h3>{tr(row[3])}</h3>
                        {card(row)}
                      </div>
                    );
                  })}
                </section>
              ))}
              {report.length > 0 && (
                <button onClick={() => window.print()}>
                  {t(
                    'Imprimer ou enregistrer en PDF',
                    'Afdrukken of opslaan als pdf',
                    'Print or save as PDF',
                  )}
                </button>
              )}
            </section>
          )}
          <div className={s.list}>
            <h2 id="themes">
              {t(
                'Infractions expliquées · 10 exemples',
                'Inbreuken uitgelegd · 10 voorbeelden',
                'Inspection findings · 10 examples',
              )}
            </h2>
            {topics.map((row) => (
              <details key={row[0]} id={'cas-' + row[0]}>
                <summary>
                  {tr(row[3])} · § {refs[row[0]][0]}
                </summary>
                <p>
                  <b>
                    {t(
                      'Exemple fictif',
                      'Fictief voorbeeld',
                      'Fictional example',
                    )}
                  </b>{' '}
                  · {tr(refs[row[0]][2])}
                </p>
                {card(row)}
              </details>
            ))}
          </div>
          <footer className={s.sources}>
            <a href={prefix + '/docs/infractions/introduction'}>
              {t('Toutes les fiches', 'Alle fiches', 'All guides')} →
            </a>
            <a href={prefix + '/questions-controle-electrique'}>
              {t(
                'Questions sur le contrôle',
                'Vragen over de keuring',
                'Inspection questions',
              )}{' '}
              →
            </a>
            <a href="https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=218">
              {t(
                'SPF Économie · Livre 1',
                'FOD Economie · Boek 1 (FR)',
                'FPS Economy · Book 1 (FR)',
              )}{' '}
              · § 6.5.7.2 ↗
            </a>
          </footer>
        </article>
      </main>
    </Layout>
  );
}
