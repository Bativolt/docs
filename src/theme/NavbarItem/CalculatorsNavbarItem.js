import React, { useEffect, useId, useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import { useText } from '../../components/atlas';
import { tools } from '../../components/energy.mjs';
import { hobTool } from '../../components/hob.mjs';
import styles from './calculators.module.css';

export default function CalculatorsNavbarItem({ mobile = false, onClick }) {
  const { t, prefix } = useText();
  const location = useLocation();
  const root = useRef(null);
  const button = useRef(null);
  const id = useId();
  const [open, setOpen] = useState(false);
  const href = prefix + '/calculateurs';

  const label = t('Calculateurs', 'Rekentools', 'Calculators');
  const labels = new Map(
    [...tools, hobTool].map(([key, name]) => [key, t(...name.split('|'))]),
  );
  labels.set(
    'batterie',
    t('Batterie domestique', 'Thuisbatterij', 'Home battery'),
  );
  const groups = [
    [
      t('Formules électriques', 'Elektrische formules', 'Electrical formulas'),
      [
        [
          '/formules-electriques',
          t('Puissance et énergie', 'Vermogen en energie', 'Power and energy'),
        ],
        [
          '/formules-electriques#ohm',
          t('Loi d’Ohm', 'Wet van Ohm', 'Ohm’s law'),
        ],
        [
          '/formules-electriques#ac',
          t('Facteur de puissance', 'Arbeidsfactor', 'Power factor'),
        ],
        [
          '/formules-electriques#joule',
          t('Effet Joule', 'Joule-effect', 'Joule heating'),
        ],
        [
          '/formules-electriques#energie',
          t('Énergie et durée', 'Energie en duur', 'Energy and time'),
        ],
        [
          '/formules-electriques#cout',
          t('Coût d’utilisation', 'Gebruikskosten', 'Running cost'),
        ],
        ['/moteurs', t('Vitesse du moteur', 'Motortoerental', 'Motor speed')],
      ],
    ],
    [
      t('Consommations', 'Verbruik', 'Consumption'),
      [
        'conso',
        'facture',
        'taque',
        'accu',
        'pac',
        'boiler',
        'chauffe',
        'recharge',
      ],
    ],
    [
      t('Production', 'Productie', 'Production'),
      [
        [
          '/production-solaire',
          t(
            'Orientation et inclinaison',
            'Oriëntatie en helling',
            'Orientation and tilt',
          ),
        ],
        [
          '/masque-ombrage',
          t('Masque d’ombrage', 'Schaduwprofiel', 'Shade mask'),
        ],
        [
          '/panneaux-onduleur',
          t(
            'Panneaux et onduleur',
            'Panelen en omvormer',
            'Panels and inverter',
          ),
        ],
        'pv',
        'batterie',
        'combo',
      ],
    ],
  ];
  const Container = mobile ? 'li' : 'div';

  useEffect(() => setOpen(false), [location.pathname, location.hash]);
  useEffect(() => {
    if (!open) return undefined;
    const handleOutside = (event) => {
      if (!root.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('focusin', handleOutside);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('focusin', handleOutside);
    };
  }, [open]);

  function activate(event) {
    setOpen(false);
    onClick?.(event);
  }

  return (
    <Container
      ref={root}
      className={
        mobile
          ? 'menu__list-item ' +
            styles.mobile +
            (open ? '' : ' menu__list-item--collapsed')
          : 'navbar__item ' + styles.desktop
      }
      data-calculator-nav={mobile ? 'mobile' : 'desktop'}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return;
        event.stopPropagation();
        setOpen(false);
        button.current?.focus();
      }}
    >
      <div className={styles.row}>
        <button
          type="button"
          ref={button}
          className={
            styles.heading +
            (mobile
              ? ' menu__link menu__link--sublist menu__link--sublist-caret'
              : ' navbar__link')
          }
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((value) => !value)}
        >
          {label}
          <span className="bv-nav-tag">{t('Nouveau', 'Nieuw', 'New')}</span>
          <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
            <path
              d="m2 4 4 4 4-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>
        </button>
      </div>
      <ul className={styles.links} id={id} hidden={!open}>
        {groups.map(([group, keys]) => (
          <li key={group}>
            <details>
              <summary>{group}</summary>
              <ul>
                {keys.map((item) => {
                  const [url, name] = Array.isArray(item)
                    ? [prefix + item[0], item[1]]
                    : [href + '#' + item, labels.get(item)];
                  return (
                    <li key={url}>
                      <Link
                        to={url}
                        aria-current={
                          location.pathname + location.hash === url
                            ? 'location'
                            : undefined
                        }
                        onClick={activate}
                      >
                        {name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </details>
          </li>
        ))}
        <li>
          <Link to={href} onClick={activate}>
            {t('Tous les calculateurs', 'Alle rekentools', 'All calculators')} →
          </Link>
        </li>
      </ul>
    </Container>
  );
}
