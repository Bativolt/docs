import LabLink from '../components/lab10/LabLink';
import ReportShare from '../components/ReportShare';
import Link from '@docusaurus/Link';
import { WorkPlan } from '../components/WorkPlan';
import { remedies } from '../components/remedies.mjs';
import { findings, special } from '../components/findings.mjs';
import ReportPdf from '../components/ReportPdf';
import { refs, official } from '../components/reportRefs';
import { useEffect } from 'react';
import React, { useState, useRef } from 'react';
import Layout from '@theme/Layout';
import { useText } from '../components/atlas';
import { topics, decode } from '../components/decode.mjs';
import s from './decodeur.module.css';
export default function Decoder() {
  const { t, prefix, lang } = useText(),
    tr = (a) => t(...a.split('|'));
  const [auto, autoSet] = useState(null);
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
    'Sélectionnez votre PDF. Les infractions sont recherchées automatiquement sur toutes les pages, avec leurs explications et les références du RGIE.',
    'Kies uw pdf. Alle pagina’s worden automatisch doorzocht op inbreuken, met uitleg en AREI-verwijzingen.',
    'Choose a PDF. Every page is automatically checked for findings, with explanations and references to Belgian rules.',
    'Wählen Sie einen PDF-Prüfbericht aus oder fügen Sie die Feststellungen als Text ein. Das Werkzeug erkennt ausgewählte Begriffe aus belgischen Prüfberichten. Prüfen Sie das Ergebnis am Original, besonders bei eingescannten Berichten.',
  );
  const sample = t(
    'Schémas pas en ordre\nContinuité du PE non assurée sur C3\nRésistance d’isolement insuffisante',
    'Eendraadsschema ontbreekt\nContinuïteit beschermingsgeleider C3 niet verzekerd\nIsolatieweerstand onvoldoende',
    'Missing single-line diagram\nEarth continuity not verified at C3\nInsulation resistance too low',
    'Einstrich-Schema fehlt\nDurchgängigkeit des Schutzleiters bei C3 nicht nachgewiesen\nIsolationswiderstand zu niedrig',
  );
  const update = (v) => {
    autoSet(null);
    set(v);
    show(null);
  };
  function analyze(data) {
    autoSet(data);
    if (!data.manual) set(data.rows.map((r) => r.text).join('\n'));
    show(
      data.rows.map((row) =>
        special(row.text)
          ? [special(row.text)]
          : Array.from(decode(row.text).result.keys()),
      ),
    );
    requestAnimationFrame(() => {
      out.current?.focus({ preventScroll: true });
      out.current?.scrollIntoView({ block: 'start' });
    });
  }
  function run(v) {
    set(v);
    analyze({ ...findings([v], { manual: true }), manual: true, scans: [], total: 1 });
  }
  const tooLong =
    text.length > 12000 ||
    text.split(/[\n;•]+/).filter((x) => x.trim()).length > 100;
  const help = t('À demander', 'Vraag', 'Ask');
  const guide = t('Lire la fiche', 'Lees de fiche', 'Read the guide');
  const card = ([key, , slug, title, body, question], compact = false) => (
    <React.Fragment>
      <p>{tr(body)}</p>
      {key === 'plans' && (
        <div className={s.plans}>
          <strong>
            {t(
              'Schémas absents ou incomplets ?',
              'Schema’s ontbreken of zijn onvolledig?',
              'Missing or incomplete drawings?',
            )}
          </strong>
          <p>
            {t(
              'Si le rapport limite le contrôle aux parties visibles ou accessibles, demandez quelles parties ont été examinées. L’absence de plans seule ne permet pas de déduire cette limite. Lors d’une vente relevant du § 8.4.2, le descriptif et le croquis du contrôleur retracent les parties contrôlées. Ils ne remplacent pas les plans réglementaires.',
              'Beperkt het verslag de controle tot zichtbare of toegankelijke delen? Vraag wat werd gecontroleerd. Ontbrekende plannen alleen bewijzen die beperking niet. Bij verkoop onder § 8.4.2 tonen de beschrijving en schets wat werd gecontroleerd. Ze vervangen de vereiste plannen niet.',
              'If the report limits inspection to visible or accessible parts, ask what was inspected. Missing plans alone do not establish this limit. In sales covered by § 8.4.2 the inspector’s description and sketch record the inspected parts. They do not replace required drawings.',
            )}
          </p>
          <a href={official + '295'} target="_blank" rel="noreferrer">
            § 8.4.2.2 d · PDF (FR) ↗
          </a>
          <p>
            {t(
              'Exemple : C1 au séjour et C2 au bureau appartiennent au circuit C. Le chiffre identifie le point, pas l’étage.',
              'Voorbeeld: C1 in de woonkamer en C2 in het bureau horen bij kring C. Het cijfer verwijst naar het punt, niet de verdieping.',
              'Example: C1 in the living room and C2 in the study share circuit C. The number identifies the point, not the floor.',
            )}
          </p>
          <a
            target="_blank"
            rel="noreferrer"
            href={prefix + '/dossier-electrique-exemple'}
          >
            {t(
              'Apprendre à lire les deux plans',
              'Leer beide plannen lezen',
              'Learn to read both drawings',
            )}{' '}
            →
          </a>
          <p>
            {t(
              'Bativolt peut relever vos circuits et établir le schéma unifilaire et le plan de position. Le formulaire de devis ne reçoit pas votre rapport automatiquement.',
              'Bativolt kan uw kringen inventariseren en beide plannen opmaken. Het offerteformulier ontvangt uw verslag niet automatisch.',
              'Bativolt can survey your circuits and prepare both drawings. Your report is not sent to the quote form.',
            )}
          </p>
          <a
            target="_blank"
            rel="noreferrer"
            href="https://www.bativolt.com/demander-un-devis"
          >
            {t(
              'Demander un devis pour mes schémas',
              'Offerte voor mijn schema’s',
              'Request a quote for drawings',
            )}{' '}
            ↗
          </a>
        </div>
      )}
      {!compact && (
        <>
          <strong>{t('Que faire ?', 'Wat doen?', 'What next?')}</strong>
          <p>{tr(refs[key][3])}</p>
        </>
      )}
      <div>
        {t(
          'Repère à vérifier selon le contexte',
          'Referentie volgens de context',
          'Reference to check in context',
        )}{' '}
        · {t('Livre 1', 'Boek 1', 'Book 1')} § {refs[key][0]}{' '}
        <a
          href={official + refs[key][1]}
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
              <ReportPdf key={reset} analyze={analyze} update={update} />
              <details className={s.manual}>
                <summary>
                  {t(
                    'Corriger ou saisir les constats manuellement',
                    'Vaststellingen aanpassen of invoeren',
                    'Edit or enter findings manually',
                  )}
                </summary>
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
              </details>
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
              {auto && (
                <>
                  {!auto.manual && (
                    <strong>
                      {auto.total}{' '}
                      {t(
                        auto.total === 1 ? 'page analysée' : 'pages analysées',
                        auto.total === 1
                          ? 'pagina onderzocht'
                          : 'pagina’s onderzocht',
                        auto.total === 1 ? 'page processed' : 'pages processed',
                      )}
                    </strong>
                  )}
                  <p>
                    {t(
                      'Vérifiez la liste avec l’original. Cette lecture peut manquer ou regrouper des constats.',
                      'Vergelijk met het origineel. Vaststellingen kunnen ontbreken of samengevoegd zijn.',
                      'Compare with the original. Findings may be missed or grouped.',
                    )}
                  </p>
                  {auto.scans.length > 0 && (
                    <p>
                      {t(
                        'Lecture optique, vérifiez les chiffres',
                        'Tekstherkenning, controleer de cijfers',
                        'OCR, check the numbers',
                      )}{' '}
                      · p. {auto.scans.join(', ')}
                    </p>
                  )}
                  {auto.missing.length > 0 && (
                    <aside>
                      {t(
                        'Pages sans texte exploitable',
                        'Pagina’s zonder leesbare tekst',
                        'Pages without readable text',
                      )}{' '}
                      · {auto.missing.join(', ')}
                    </aside>
                  )}
                  {auto.clipped && (
                    <aside>
                      {t(
                        'Résultat partiel, limite de 100 extraits',
                        'Gedeeltelijk resultaat, maximaal 100 fragmenten',
                        'Partial result, maximum 100 entries',
                      )}
                    </aside>
                  )}
                  {!report.length ? (
                    <aside>
                      {t(
                        'Aucune liste identifiée avec certitude. Cela ne signifie pas que le rapport est conforme. Vérifiez la conclusion et les annexes.',
                        'Geen duidelijke lijst gevonden. Dit bewijst geen conformiteit. Lees het besluit en de bijlagen.',
                        'No clear list found. This does not establish compliance. Check the conclusion and attachments.',
                      )}
                    </aside>
                  ) : (
                    auto.uncertain && (
                      <aside>
                        {t(
                          'Rubrique ambiguë ou absente. Ces passages sont à confirmer.',
                          'Onduidelijke of ontbrekende rubriek. Controleer deze fragmenten.',
                          'Missing or ambiguous heading. Verify these possible findings.',
                        )}
                      </aside>
                    )
                  )}
                  {auto.review.length > 0 && (
                    <details className={s.private}>
                      <summary>
                        {t(
                          'À vérifier dans l’original · hors décompte',
                          'Controleer in het origineel · niet meegeteld',
                          'Check the original · excluded from count',
                        )}{' '}
                        ({auto.review.length})
                      </summary>
                      <p>
                        {t(
                          'Une case cochée ou un libellé ambigu ne suffit pas à conclure. Vérifiez la légende et le contexte.',
                          'Controleer de legenda en context van vinkjes of onduidelijke tekst.',
                          'Check the key and context of ticks or ambiguous wording.',
                        )}
                      </p>
                      <ul>
                        {auto.review.map((r, i) => (
                          <li key={i}>
                            {!auto.manual && 'p. ' + r.page + ' · '}
                            {r.text}
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                  <button
                    onClick={() => {
                      resetPdf((x) => x + 1);
                      update('');
                      window.scrollTo(0, 0);
                    }}
                  >
                    {t('Effacer le rapport', 'Verslag wissen', 'Clear report')}
                  </button>
                </>
              )}
              <div className={s.meter}>
                {report.length}{' '}
                {t(
                  'constat(s) reconnu(s)',
                  'herkende vaststelling(en)',
                  'recognised finding(s)',
                )}
              </div>
              {report.length > 0 && <WorkPlan report={report} />}
              {report.map((keys, i) => (
                <section id={'constat-' + i} key={i} className={s.card}>
                  <details>
                    <summary>
                      <span>
                        #{i + 1}{' '}
                        {
                          auto.rows[i].text.match(
                            /^(?:[Ii]?\d+(?:\.\d+)?[A-Z]?)\s*(?=[:.]| -)/,
                          )?.[0]
                        }{' '}
                        {auto && !auto.manual && '· p. ' + auto.rows[i].page}
                      </span>{' '}
                      {keys
                        .map((k) =>
                          remedies[k]
                            ? tr(remedies[k][1])
                            : k === 'connections'
                              ? t(
                                  'Serrage des connexions',
                                  'Aansluitingen',
                                  'Connections',
                                )
                              : tr(topics.find((x) => x[0] === k)[3]),
                        )
                        .join(' · ')}
                    </summary>
                    <p className={s.private}>{auto.rows[i].text}</p>
                    {keys.map((key) => {
                      if (remedies[key])
                        return (
                          <div key={key}>
                            <h3>{tr(remedies[key][1])}</h3>
                            <strong>
                              {t('Que faire ?', 'Wat doen?', 'What next?')}
                            </strong>
                            <p>{tr(remedies[key][2])}</p>
                            <a
                              href={
                                prefix + '/comprendre-les-infractions#' + key
                              }
                            >
                              {guide} →
                            </a>
                          </div>
                        );
                      if (key === 'connections')
                        return (
                          <div key={key}>
                            <p>
                              {t(
                                'Gardez le tableau fermé. Faites contrôler les bornes et les traces d’échauffement par un électricien. Il pourra corriger les serrages selon les prescriptions du fabricant, puis vérifier le résultat.',
                                'Houd het bord gesloten. Laat een elektricien de klemmen en warmtesporen controleren en de aansluitingen volgens de fabrikant herstellen en testen.',
                                'Keep the board closed. Have an electrician check terminals for heat damage and correct and verify connections to manufacturer specifications.',
                              )}
                            </p>
                            <Link
                              to={
                                prefix +
                                '/docs/infractions/tableau-electrique-non-conforme'
                              }
                            >
                              {guide} →
                            </Link>
                          </div>
                        );
                      const row = topics.find((x) => x[0] === key);
                      return (
                        <div key={key}>
                          <h3>{tr(row[3])}</h3>
                          <p>
                            <strong>
                              {t('Que faire ?', 'Wat doen?', 'What next?')}
                            </strong>{' '}
                            {tr(refs[key][3])}
                          </p>
                          <details>
                            <summary>
                              {t(
                                'Explication, référence et guide',
                                'Uitleg, referentie en gids',
                                'Explanation, reference and guide',
                              )}
                            </summary>
                            {card(row, true)}
                          </details>
                        </div>
                      );
                    })}
                  </details>
                </section>
              ))}
              {report.length > 0 && (
                <button
                  onClick={() => {
                    const closed = [
                      ...out.current.querySelectorAll(
                        'section > details:not([open])',
                      ),
                    ];
                    closed.forEach((d) => (d.open = true));
                    window.addEventListener(
                      'afterprint',
                      () => closed.forEach((d) => (d.open = false)),
                      { once: true },
                    );
                    window.print();
                  }}
                >
                  {t(
                    'Imprimer ou enregistrer en PDF',
                    'Afdrukken of opslaan als pdf',
                    'Print or save as PDF',
                  )}
                </button>
              )}
            </section>
          )}
          {lang !== 'de' && <ReportShare />}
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
            <Link to={prefix + '/comprendre-les-infractions'}>
              {t(
                'Que demander à l’électricien ?',
                'Wat vragen aan de elektricien?',
                'What to ask an electrician',
              )}{' '}
              →
            </Link>
            <a href={prefix + '/dossier-travaux'}>
              {t(
                'Dossier et budget travaux',
                'Werkdossier en budget',
                'Project file and budget',
              )}{' '}
              →
            </a>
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
        <p><a href="https://www.bativolt.com/post/mise-en-conformite-electrique-tubize-rebecq">{t("Après le rapport : préparer les travaux à Tubize et Rebecq", "Na de keuring in Tubeke en Rebecq (FR)", "After inspection in Tubize and Rebecq (FR)", "Nach der Prüfung in Tubize und Rebecq (FR)")} ↗</a></p>
        <LabLink id={9} />
        </article>
      </main>
    </Layout>
  );
}
