import React, { useEffect, useRef, useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { prepare, find } from '../components/find.mjs';
const copy = {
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
    if (question.length < 4 || answer?.loading) return;
    setActive(-1);
    clearAnswer();
    input.current.blur();
    const request = new AbortController();
    controller.current = request;
    setAnswer({ loading: true });
    const timer = setTimeout(() => request.abort(), 15000);
    try {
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
  const dialog = useRef(),
    input = useRef(),
    list = useRef();
  const [pages, setPages] = useState(),
    [q, setQ] = useState(''),
    [active, setActive] = useState(-1),
    [open, setOpen] = useState(false);
  const src = useBaseUrl('/guides.json'),
    library = useBaseUrl('/bibliotheque-electricite');
  const hits = useMemo(
    () => (pages && q.trim() ? find(pages, q) : []),
    [pages, q],
  );
  const direct = hits[0]?.priority && q.trim().split(/\s+/).length >= 2;
  const excerpt = hits[0]?.excerpt;
  const generated = answer?.mode === 'ai';
  const showExcerpt =
    !generated &&
    excerpt &&
    (direct || (answer?.mode === 'guides' && hits[0].matched >= 2));
  const references = generated ? answer.sources : showExcerpt ? [hits[0]] : [];
  const related = hits.filter(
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
    input.current.focus();
    if (!pages)
      fetch(src)
        .then((r) => r.json())
        .then(prepare)
        .then(setPages)
        .catch(() => setPages(null));
  }, [open]);
  function change(value) {
    clearAnswer();
    setQ(value);
    setActive(-1);
    input.current.focus();
  }
  function navigate(e) {
    if (e.nativeEvent.isComposing) return;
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
        aria-label={t[0]}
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
        <kbd>{hero ? '↵' : '⌘ K'}</kbd>
      </button>
      {open &&
        createPortal(
          <dialog
            className="bv-dialog"
            ref={dialog}
            aria-label={t[0]}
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
              {!q.trim() ? (
                <>
                  <div>
                    {t.slice(4, 8).map((x) => (
                      <button key={x} onClick={() => change(x)}>
                        {x}
                      </button>
                    ))}
                  </div>
                  <button className="bv-sample" onClick={() => change(a[11])}>
                    {a[11]} →
                  </button>
                </>
              ) : (
                <>
                  <button
                    className="bv-ask"
                    type="button"
                    disabled={q.trim().length < 4 || answer?.loading}
                    onClick={ask}
                  >
                    {answer?.loading ? a[1] : a[0] + ' →'}
                  </button>
                  <small className="bv-privacy">
                    {a[6]} <a href={policy}>{a[7]}</a>
                  </small>
                </>
              )}
              <article aria-live="polite">
                {answer?.mode === 'guides' && <small>{a[10]}</small>}
                {!answer?.loading && (generated || showExcerpt) ? (
                  <div className="bv-answer">
                    <strong>{generated ? a[2] : a[3]}</strong>
                    <p>{generated ? answer.answer : excerpt}</p>
                    <b>{a[4]}</b>
                    {references.map(({ url, title, h }) => (
                      <a
                        key={url}
                        href={url}
                        onClick={() => dialog.current.close()}
                      >
                        {title}
                        {h ? ' · ' + h : ''} →
                      </a>
                    ))}
                    {generated && <small>{a[9]}</small>}
                  </div>
                ) : null}
                {pages === undefined ? (
                  t[8]
                ) : !answer?.loading &&
                  !generated &&
                  q.trim() &&
                  !hits.length ? (
                  <p>{a[8]}</p>
                ) : null}
              </article>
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
              <a href={library}>{t[3]} →</a>
            </section>
          </dialog>,
          document.body,
        )}
    </>
  );
}
