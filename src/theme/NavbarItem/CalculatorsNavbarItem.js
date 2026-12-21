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
  const current = location.pathname.replace(/\/$/, '') === href;
  const label = t('Calculateurs', 'Rekentools', 'Calculators');
  const labels = new Map(
    [...tools, hobTool].map(([key, name]) => [key, t(...name.split('|'))]),
  );
  labels.set('batterie', t('Batterie domestique','Thuisbatterij','Home battery'));
  const groups = [
    [
      t('Consommation et facture', 'Verbruik en factuur', 'Usage and bills'),
      ['conso', 'facture', 'taque'],
    ],
    [
      t(
        'Chauffage et eau chaude',
        'Verwarming en warm water',
        'Heating and hot water',
      ),
      ['accu', 'pac', 'boiler', 'chauffe'],
    ],
    [
      t(
        'Mobilité et solaire',
        'Mobiliteit en zonne-energie',
        'Mobility and solar',
      ),
      ['recharge', 'pv', 'batterie', 'combo'],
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
          ? 'menu__list-item ' + styles.mobile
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
        <Link
          to={href}
          className={styles.heading}
          aria-current={current && !location.hash ? 'page' : undefined}
          onClick={activate}
        >
          {label}
          <span className={styles.badge}>
            <span aria-hidden="true">✦</span> {t('Nouveau', 'Nieuw', 'New')}
          </span>
        </Link>
        <button
          type="button"
          ref={button}
          aria-label={t(
            'Choisir un calculateur',
            'Kies een rekentool',
            'Choose a calculator',
          )}
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((value) => !value)}
        >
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
            <strong>{group}</strong>
            <ul>
              {keys.map((anchor) => (
                <li key={anchor}>
                  <a
                    href={href + '#' + anchor}
                    aria-current={
                      current && location.hash === '#' + anchor
                        ? 'location'
                        : undefined
                    }
                    onClick={activate}
                  >
                    {labels.get(anchor)}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Container>
  );
}
