import React, { useRef } from 'react';
import { useAlternatePageUtils } from '@docusaurus/theme-common/internal';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useText } from '../../components/atlas';
import s from './region.module.css';

// Jurisdiction and interface language are independent. No guessed foreign routes.
const editions = [
  ['BE', 'Belgique', 'België', 'Belgium'],
  ['LU', 'Luxembourg', 'Luxemburg', 'Luxembourg'],
  ['NL', 'Pays-Bas', 'Nederland', 'Netherlands'],
  ['FR', 'France', 'Frankrijk', 'France'],
  ['DE', 'Allemagne', 'Duitsland', 'Germany'],
];
export default function Region({ mobile = false }) {
  const { t, lang } = useText();
  const {
    i18n: { locales, localeConfigs },
  } = useDocusaurusContext();
  const alternate = useAlternatePageUtils();
  const [suffix, setSuffix] = React.useState('');
  const dialog = useRef(null);
  const country = t(...editions[0].slice(1));
  const title = t('Pays et langue', 'Land en taal', 'Country and language');
  if (mobile) return null;
  return (
    <div className={s.region}>
      <button
        type="button"
        className={s.trigger}
        aria-haspopup="dialog"
        aria-label={title + ' · ' + country + ' · ' + localeConfigs[lang].label}
        onClick={() => {
          setSuffix(window.location.search + window.location.hash);
          dialog.current.showModal();
        }}
      >
        <i aria-hidden="true" />
        <span>{country}</span>
        <b>{lang.toUpperCase()}</b>
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path
            d="M2 4l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="none"
          />
        </svg>
      </button>
      <dialog
        className={s.popup}
        ref={dialog}
        aria-labelledby="bv-region-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <header>
            <strong id="bv-region-title">{title}</strong>
            <button
              type="button"
              aria-label={t('Fermer', 'Sluiten', 'Close')}
              onClick={() => dialog.current.close()}
            >
              ×
            </button>
          </header>
          <small>
            {t(
              'Pays de l’installation',
              'Land van de installatie',
              'Installation country',
            )}
          </small>
          <div className={s.country}>
            <i aria-hidden="true" />
            {country}
            <span>RGIE / AREI</span>
          </div>
          <p>
            {t(
              'Les trois langues présentent les règles belges.',
              'Alle drie de talen tonen de Belgische regels.',
              'All three languages cover Belgian rules.',
            )}
          </p>
          <small>
            {t('Langue de lecture', 'Leestaal', 'Reading language')}
          </small>
          {locales.map((l) => (
            <a
              key={l}
              href={
                alternate.createUrl({ locale: l, fullyQualified: false }) +
                suffix
              }
              lang={l}
              hrefLang={l}
              aria-current={lang === l ? 'true' : undefined}
              onClick={(e) => {
                if (lang === l) {
                  e.preventDefault();
                  dialog.current.close();
                }
              }}
            >
              <b>{l.toUpperCase()}</b>
              {localeConfigs[l].label}
              {lang === l && <span>✓</span>}
            </a>
          ))}
          <details>
            <summary>
              {t('Autres pays', 'Andere landen', 'Other countries')}
            </summary>
            <p>
              {t(
                'Éditions indisponibles',
                'Niet beschikbaar',
                'Editions unavailable',
              )}
            </p>
            {editions.slice(1).map(([id, ...names]) => (
              <div key={id}>
                {t(...names)} · {id}
              </div>
            ))}
          </details>
        </div>
      </dialog>
    </div>
  );
}
