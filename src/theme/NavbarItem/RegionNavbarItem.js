import React, { useRef } from 'react';
import { useAlternatePageUtils } from '@docusaurus/theme-common/internal';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useText } from '../../components/atlas';
import s from './region.module.css';

import editions from '../../data/editions.json';
const { current, countries } = editions;
const { edition, names } = countries[current];
export default function Region({ mobile = false }) {
  const { t, lang } = useText();
  const {
    i18n: { locales, localeConfigs },
  } = useDocusaurusContext();
  const alternate = useAlternatePageUtils();
  const [suffix, setSuffix] = React.useState('');
  const dialog = useRef(null);
  const country = names[lang];
  const title = t('Pays et langue', 'Land en taal', 'Country and language');
  if (mobile) return null;
  return (
    <div className={s.region} data-country={current}>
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
          <details>
            <summary className={s.country}>
              <i aria-hidden="true" />
              {country}
              <span>{edition.rules}</span>
            </summary>
            <div className={s.others}>
              <p>
                {t(
                  'Éditions indisponibles',
                  'Niet beschikbaar',
                  'Editions unavailable',
                )}
              </p>
              {Object.entries(countries)
                .filter(([id]) => id !== current)
                .map(([id, entry]) => (
                  <div key={id}>
                    {entry.names[lang]} · {id}
                  </div>
                ))}
            </div>
          </details>
          <p>{edition.notice[lang]}</p>
          <small>
            {t('Langue de lecture', 'Leestaal', 'Reading language')}
          </small>
          {locales
            .filter((l) => edition.languages.includes(l))
            .map((l) => (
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
        </div>
      </dialog>
    </div>
  );
}
