import editions from '../data/editions.json';
import { definition, translate as translateTerm } from '../components/lexicon.mjs';
import { german } from '../components/german';
import SearchFeedback from './SearchFeedback';
import React, { useEffect, useRef, useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { prepare, find } from '../components/find.mjs';
import { primarySourcesFor } from '../components/primarySources.mjs';
import {
  extractAnswers,
  deviceAnswer,
  deviceAvailable,
} from '../components/answers.mjs';
const copy = {
  de: ['Suchen','Frage zur Elektroinstallation eingeben …','Keine Ergebnisse. Versuchen Sie einen kürzeren Suchbegriff.','Zur Bibliothek','Erdung','Badezimmer','Schaltplan','Ladestation','Wird geladen …','Schließen'],
  fr: [
    'Rechercher',
    'Posez votre question sur l’électricité…',
    'Aucun résultat. Essayez un terme plus court.',
    'Ouvrir la bibliothèque',
    'Terre',
    'Salle de bains',
    'Schéma',
    'Borne',
    'Chargement…',
    'Fermer',
  ],
  nl: [
    'Zoeken',
    'Stel uw vraag over elektriciteit…',
    'Geen resultaat. Probeer een kortere zoekterm.',
    'Naar de bibliotheek',
    'Aarding',
    'Badkamer',
    'Schema',
    'Laadpaal',
    'Laden…',
    'Sluiten',
  ],
  en: [
    'Search',
    'Ask an electrical question…',
    'No results. Try a shorter term.',
    'Browse the library',
    'Earthing',
    'Bathroom',
    'Diagram',
    'Charging',
    'Loading…',
    'Close',
  ],
};
const labels = {
  de: ['KI fragen','Leitfäden werden durchsucht …','KI-Antwort · Belgien','Auszug aus dem Leitfaden','Quellen','Verwandte Artikel','Nur auf ausdrücklichen Wunsch an die KI senden. Keine personenbezogenen Daten eingeben.','Datenschutz','Geben Sie die Anlage, den Raum oder das Gerät an.','Prüfen Sie die Bedingungen in den Quellen.','Keine bestätigte Antwort.','Wie hoch über dem Boden sollte eine Steckdose liegen?'],
  fr: [
    'Demander à l’IA',
    'Recherche dans les guides…',
    'Réponse IA · Belgique',
    'Extrait du guide',
    'Sources',
    'Articles associés',
    'Question envoyée à l’IA uniquement sur demande. Évitez les données personnelles.',
    'Confidentialité',
    'Précisez le type d’installation, le lieu ou le matériel.',
    'Vérifiez les conditions dans les sources avant toute intervention.',
    'Aucune réponse IA confirmée.',
    'À quelle hauteur placer une prise par rapport au sol ?',
  ],
  nl: [
    'Vraag het aan AI',
    'Gidsen doorzoeken…',
    'AI-antwoord · België',
    'Uit de gids',
    'Bronnen',
    'Meer artikelen',
    'Alleen op verzoek gaat uw vraag naar AI. Vermijd persoonsgegevens.',
    'Privacy',
    'Vermeld de installatie, ruimte of apparatuur.',
    'Controleer de voorwaarden in de bronnen voor u werken uitvoert.',
    'Geen bevestigd AI-antwoord.',
    'Hoe hoog moet een stopcontact boven de vloer zitten?',
  ],
  en: [
    'Ask AI',
    'Searching the guides…',
    'AI answer · Belgium',
    'Guide excerpt',
    'Sources',
    'Related articles',
    'Only explicit requests go to AI. Omit personal details.',
    'Privacy',
    'Specify the installation, location or equipment.',
    'Check the conditions in the sources before any work.',
    'No confirmed AI answer.',
    'How high above the floor should a socket be?',
  ],
};
export default function SearchBar({ hero = false }) {
  const {
      i18n: { currentLocale },
    } = useDocusaurusContext(),
    t = copy[currentLocale];
  const beta = {fr: 'Bêta', nl: 'Bèta', en: 'Beta', de: 'Beta'}[currentLocale];
  const betaLabel = t[0] + ' · ' + beta;
  const define = (q) => currentLocale === 'de'
    ? definition(q, currentLocale, (text) => german(translateTerm(text, 'en')))
    : definition(q, currentLocale);
  const a = labels[currentLocale],
    policy = useBaseUrl('/policy');
  const [answer, setAnswer] = useState(null),
    controller = useRef(),
    panel = useRef();
  function clearAnswer() {
    controller.current?.abort();
    controller.current = null;
    setAnswer(null);
    if (panel.current) panel.current.scrollTop = 0;
  }
  async function ask() {
    const question = q.trim();
    if (pages === undefined) return;
    if (hits[0]?.faultGuide || define(question)){setAnswer({mode:'guides'});return;}
    if (question.length < 4 || answer?.loading) return;
    setActive(-1);
    clearAnswer();
    input.current.blur();
    const request = new AbortController();
    controller.current = request;
    setAnswer({ loading: true });
    const timer = setTimeout(() => request.abort(), 15000);
    try {
      if (engine !== 'cloud') {
        const result =
          engine === 'device'
            ? await deviceAnswer(currentLocale, question, hits, request.signal)
            : null;
        if (controller.current === request)
          setAnswer(result || { mode: 'guides' });
        return;
      }
      const r = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang: currentLocale, question }),
        signal: request.signal,
      });
      const result = r.ok ? await r.json() : null;
      if (controller.current === request && !request.signal.aborted)
        setAnswer(result?.mode === 'ai' ? result : { mode: 'guides' });
    } catch {
      if (controller.current === request) setAnswer({ mode: 'guides' });
    } finally {
      clearTimeout(timer);
    }
  }
  const [engine, setEngine] = useState('guides');
  const localLabel = {
    fr: 'Obtenir une réponse',
    nl: 'Antwoord zoeken',
    en: 'Get an answer',
    de: 'Antwort suchen',
  }[currentLocale];
  const dialog = useRef(),
    input = useRef(),
    list = useRef();
  const [pages, setPages] = useState(),
    [q, setQ] = useState(''),
    [active, setActive] = useState(-1),
    [open, setOpen] = useState(false);
  const src = useBaseUrl('/guides.json'),
    forum = useBaseUrl('/forum'),
    library = useBaseUrl('/bibliotheque-electricite');
  const hits = useMemo(
    () => (pages && q.trim() ? find(pages, q) : []),
    [pages, q],
  );
  const generated = answer?.mode === 'ai';
  const extracts = useMemo(
    () =>
      answer?.mode === 'guides' ||
      (!answer && hits[0]?.priority && q.trim().length >= 4)
        ? extractAnswers(hits, q)
        : [],
    [answer, hits, q],
  );
  const term = hits[0]?.faultGuide ? null : define(q);
  const references = generated ? answer.sources : term ? [term] : extracts;
  const primaryLabel = {fr: 'Références à consulter', nl: 'Naslagbronnen', en: 'References to check', de: 'Maßgebliche Quellen'}[currentLocale];
  const primary = [...new Map(references.flatMap(({url}) => primarySourcesFor(currentLocale, url)).map(source => [source.href, source])).values()];
  const related = hits.filter(x=>!references[0]?.url.includes('/forum#')||x.url!==hits[1]?.url).filter(
    (item) => !references.some((source) => source.url === item.url),
  );
  function show() {
    if (hero) window.dispatchEvent(new Event('bv-search'));
    else setOpen(true);
  }
  useEffect(() => {
    if (hero) return;
    function shortcut(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        show();
      }
    }
    window.addEventListener('keydown', shortcut);
    window.addEventListener('bv-search', show);
    return () => {
      window.removeEventListener('keydown', shortcut);
      window.removeEventListener('bv-search', show);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    dialog.current.showModal();
    if (currentLocale !== 'de') fetch('/api/ask')
      .then((r) => r.json())
      .then(async (status) => {
        setEngine(
          status.mode === 'configured'
            ? 'cloud'
            : (await deviceAvailable(currentLocale))
              ? 'device'
              : 'guides',
        );
      })
      .catch(() => setEngine('guides'));
    input.current.focus();
    if (!pages) loadGuides();
  }, [open]);
  function loadGuides() {
    setPages(undefined);
    setActive(-1);
    input.current.focus();
    fetch(src, { cache: 'no-cache', signal: window.AbortSignal?.timeout?.(15000) })
      .then((r) => r.ok ? r.json() : [])
      .then((rows) => prepare(rows.filter((row) =>
        row.country === editions.current && row.language === currentLocale
      )))
      .then(index => setPages(index.length ? index : null))
      .catch(() => setPages(null));
  }
  function change(value) {
    clearAnswer();
    setQ(value);
    setActive(-1);
    input.current.focus();
  }
  function navigate(e) {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      dialog.current.close();
      return;
    }
    if (e.key === 'Enter' && active < 0 && q.trim().length >= 4) {
      e.preventDefault();
      ask();
      return;
    }
    if (!related.length) return;
    if (e.key === 'Enter') {
      e.preventDefault();
      list.current.children[Math.max(0, active)]?.click();
    }
    if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
      e.preventDefault();
      const i =
        active < 0 && e.key === 'ArrowUp'
          ? related.length - 1
          : (active + (e.key === 'ArrowDown' ? 1 : -1) + related.length) %
            related.length;
      setActive(i);
      list.current.children[i].scrollIntoView({ block: 'nearest' });
    }
  }
  return (
    <>
      <button
        type="button"
        aria-label={hero ? t[1] + ' · ' + beta : betaLabel}
        className={hero ? 'bv-query' : 'bv-trigger'}
        onClick={show}
      >
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="m15 15 6 6" />
        </svg>
        <span>{hero ? t[1] : t[0]}</span>
        <span className="bv-search-beta" aria-hidden="true">{beta}</span>
        <kbd>{hero ? '↵' : '⌘ K'}</kbd>
      </button>
      {open &&
        createPortal(
          <dialog
            className="bv-dialog"
            ref={dialog}
            aria-label={betaLabel}
            onClose={() => {
              controller.current?.abort();
              controller.current = null;
              setAnswer(null);
              setOpen(false);
              setQ('');
              setActive(-1);
            }}
            onClick={(e) => {
              if (e.target === dialog.current) dialog.current.close();
            }}
          >
            <section ref={panel}>
              <div>
                <input
                  ref={input}
                  type="search"
                  enterKeyHint="send"
                  maxLength={400}
                  aria-label={t[0]}
                  placeholder={t[1]}
                  value={q}
                  onChange={(e) => change(e.target.value)}
                  onKeyDown={navigate}
                />
                <button
                  aria-label={t[9]}
                  onClick={() => dialog.current.close()}
                >
                  ×
                </button>
              </div>
              <p className="bv-search-beta-notice"><span className="bv-search-beta">{beta}</span> {
                {fr: 'Vérifiez les conditions dans les sources.', nl: 'Controleer de voorwaarden in de bronnen.', en: 'Check the conditions in the sources.', de: 'Prüfen Sie die Bedingungen in den Quellen.'}[currentLocale]
              }</p>
              {!q.trim() ? (
                <>
                  <div>
                    {t.slice(4, 8).map((x) => (
                      <button key={x} onClick={() => change(x)}>
                        {x}
                      </button>
                    ))}
                  </div>
                  {[a[11],...{fr:['Combien de temps suis-je en ordre ?','Je rajoute un circuit, faut-il un contrôle ?','À quelle hauteur placer mon interrupteur ?','Pourquoi ma lampe clignote ?'],nl:['Hoe lang is mijn keuring geldig?', 'Hoe hoog plaats ik een lichtschakelaar?'],en:['How long is my inspection valid?', 'How high should a light switch be?'],de:['Wann ist eine Elektroprüfung in Belgien fällig?', 'Welche Farben haben elektrische Leiter?']}[currentLocale]].map(sample=><button key={sample} className="bv-sample" onClick={()=>change(sample)}>{sample} →</button>)}
                </>
              ) : (
                <>
                  <button
                    className="bv-ask"
                    type="button"
                    disabled={pages === undefined || q.trim().length < 4 || answer?.loading}
                    onClick={ask}
                  >
                    {answer?.loading
                      ? a[1]
                      : (engine === 'guides' ? localLabel : a[0]) + ' →'}
                  </button>
                  <small className="bv-privacy">
                    {engine === 'cloud'
                      ? a[6]
                      : {
                          fr: 'Recherche sur cet appareil · Guides belges',
                          nl: 'Op dit apparaat · Belgische gidsen',
                          en: 'On this device · Belgian guides',
                          de: 'Auf diesem Gerät · Belgische Leitfäden',
                        }[currentLocale]}{' '}
                    · <a href={policy}>{a[7]}</a>
                  </small>
                </>
              )}
              <article aria-live="polite">
                {!answer?.loading && references.length > 0 && (
                  <div className="bv-answer">
                    <strong>{generated ? a[2] : term ? {fr:'Définition',nl:'Definitie',en:'Definition',de:'Begriffserklärung'}[currentLocale] : a[3]}</strong>
                    {generated && <p>{answer.answer}</p>}
                    {references.map(({ title, url, h, answer: text }) => (
                      <React.Fragment key={url}>
                        {!generated && <p>{text}</p>}
                        <a href={url} onClick={() => dialog.current.close()}>
                          {title}
                          {h ? ' · ' + h : ''} →
                        </a>
                      </React.Fragment>
                    ))}
                    {references[0]?.url.includes('/forum#')&&hits[1]?.url&&<a href={hits[1].url}>{hits[1].title} →</a>}
                    {primary.length > 0 && (
                      <aside className="bv-answer-primary" aria-label={primaryLabel}>
                        <strong>{primaryLabel}</strong>
                        {primary.map(({ title, href }) => <a href={href} key={href}>{title} ↗</a>)}
                      </aside>
                    )}
                    {generated && <small>{a[9]}</small>}
                  </div>
                )}
                {pages === null ? (
                  <p role="alert">
                    {{fr:'Les guides n’ont pas pu être chargés.',nl:'De gidsen konden niet worden geladen.',en:'The guides could not be loaded.',de:'Die Leitfäden konnten nicht geladen werden.'}[currentLocale]}{' '}
                    <button type="button" onClick={loadGuides}>
                      {{fr:'Réessayer',nl:'Opnieuw proberen',en:'Retry',de:'Erneut versuchen'}[currentLocale]}
                    </button>
                  </p>
                ) : pages === undefined ? (
                  t[8]
                ) : !answer?.loading &&
                  !references.length &&
                  q.trim() &&
                  (!hits.length || answer) ? (
                  <p>{hits.length ? a[8] : t[2]}</p>
                ) : null}
              </article>
              {currentLocale !== 'de' && pages && !answer?.loading && q.trim().length >= 4 && (references.length > 0 || answer || !hits.length) && <SearchFeedback key={q} query={q} found={references.length > 0} />}
              {related.length > 0 && <strong>{a[5]}</strong>}
              <nav ref={list}>
                {related.map(({ title, url, h }, i) => (
                  <a
                    key={url}
                    href={url}
                    aria-current={active === i ? 'true' : undefined}
                    onClick={() => dialog.current.close()}
                  >
                    {title}
                    {h && <small>{h}</small>}
                  </a>
                ))}
              </nav>
              <a href={forum}>Forum →</a> · <a href={library}>{t[3]} →</a>
            </section>
          </dialog>,
          document.body,
        )}
    </>
  );
}
