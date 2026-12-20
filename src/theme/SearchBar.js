import React, { useEffect, useRef, useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { prepare, find } from '../components/find.mjs';
const copy = {
  fr: [
    'Rechercher',
    'Un sujet, une question…',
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
    'Zoek een onderwerp…',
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
    'Search the guides…',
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
export default function SearchBar({ hero = false }) {
  const {
      i18n: { currentLocale },
    } = useDocusaurusContext(),
    t = copy[currentLocale];
  const dialog = useRef(),
    input = useRef(),
    list = useRef();
  const [pages, setPages] = useState(),
    [q, setQ] = useState(''),
    [active, setActive] = useState(0),
    [open, setOpen] = useState(false);
  const src = useBaseUrl('/guides.json'),
    library = useBaseUrl('/bibliotheque-electricite');
  const hits = useMemo(
    () => (pages && q.trim() ? find(pages, q) : []),
    [pages, q],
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
    setQ(value);
    setActive(0);
    input.current.focus();
  }
  function navigate(e) {
    if (!hits.length) return;
    if (e.key === 'Enter') {
      e.preventDefault();
      list.current.children[active]?.click();
    }
    if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
      e.preventDefault();
      const i =
        (active + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length;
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
              setOpen(false);
              setQ('');
              setActive(0);
            }}
            onClick={(e) => {
              if (e.target === dialog.current) dialog.current.close();
            }}
          >
            <section>
              <div>
                <input
                  ref={input}
                  type="search"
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
              <div>
                {t.slice(4, 8).map((x) => (
                  <button key={x} onClick={() => change(x)}>
                    {x}
                  </button>
                ))}
              </div>
              <div aria-live="polite">
                {pages === undefined
                  ? t[8]
                  : pages === null || (q.trim() && !hits.length)
                    ? t[2]
                    : null}
              </div>
              <nav ref={list}>
                {hits.map(({ title, url, h }, i) => (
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
