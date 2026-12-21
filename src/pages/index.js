import React, { useState } from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Workbench from '../components/Workbench'
import SearchBar from '@theme/SearchBar';
import { useText, local } from '../components/atlas';
import styles from './index.module.css';

function House({ t, prefix }) {
  const [point, select] = useState(1);
  const names = [
    t('Séjour', 'Woonkamer', 'Living room'),
    t('Bureau', 'Werkkamer', 'Study'),
  ];
  return (
    <div className={styles.board}>
      <svg
        viewBox="0 0 420 248"
        role="img"
        aria-label={t(
          'Circuit C dans une maison à deux niveaux',
          'Kring C in een huis met twee verdiepingen',
          'Circuit C in a two-storey house',
        )}
      >
        <defs>
          <pattern
            id="dots"
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="1" fill="#486175" />
          </pattern>
        </defs>
        <rect width="420" height="248" fill="url(#dots)" />
        <g
          stroke="#b3c9da"
          fill="#102b41"
          strokeWidth="2"
          strokeLinejoin="round"
        >
          <path d="M72 230V80L210 11 348 80V230ZM53 89L210 10 367 89M36 230H384M72 149H348" />
          <path d="M98 149V85H161V149M129 85V149M98 112H161M117 97l-10 10m15-7-6 6" />
          <path d="M185 149v-29h76v29m-53-46h36v17h-36zM199 143h44m-14 0v6" />
          <path d="M141 216v-29q0-10 10-10h79q10 0 10 10v29M141 197h99M191 177v20M139 216v14m103-14v14M130 216v-24h17v24h86v-24h17v24Z" />
          <path d="M109 230v-43m-18 0h36l-9-21h-18zM96 230h26" />
        </g>
        <g stroke="#ffbd39" strokeWidth="3" fill="none">
          <path d="M45 200H82V220H284V132H316M284 205H316" />
          <rect x="26" y="182" width="28" height="36" rx="3" fill="#112739" />
        </g>
        <g fill="#ffcd64" fontSize="15" fontWeight="700">
          <text x="34" y="206">
            C
          </text>
          {[205, 132].map((y, i) => (
            <g key={y}>
              <circle
                cx="316"
                cy={y}
                r={point === i + 1 ? 18 : 10}
                opacity=".2"
              />
              <circle
                cx="316"
                cy={y}
                r="8"
                stroke="#ffbd39"
                strokeWidth="2"
                fill={point === i + 1 ? '#ffbd39' : '#102b41'}
              />
              <text x="361" y={y + 5}>
                C{i + 1}
              </text>
            </g>
          ))}
        </g>
      </svg>
      <div>
        {names.map((name, i) => (
          <button
            key={name}
            onClick={() => select(i + 1)}
            aria-pressed={i + 1 === point}
          >
            C{i + 1} · {name}
          </button>
        ))}
      </div>
      <p aria-live="polite">
        {point === 1
          ? t(
              'C1 est la prise du rez-de-chaussée.',
              'C1 is het stopcontact beneden.',
              'C1 is the ground-floor socket.',
            )
          : t(
              'C2 est à l’étage, sur le même circuit C.',
              'C2 zit boven op dezelfde kring C.',
              'C2 is upstairs on the same circuit C.',
            )}{' '}
        <Link to={prefix + '/dossier-electrique-exemple'}>
          {t('Voir les plans', 'Bekijk de plannen', 'View plans')} →
        </Link>
      </p>
    </div>
  );
}
export default function Home() {
  const { t, lang, prefix } = useText();
  const title = t(
    'Électricité en Belgique · Guide RGIE, schémas et contrôles',
    'Elektriciteit in België · AREI, schema’s en keuringen',
    'Electricity in Belgium · RGIE, diagrams and inspections',
  );
  const desc = t(
    'Posez votre question avec vos mots. Retrouvez une réponse courte, le guide détaillé et les références utiles pour votre installation.',
    'Vind de juiste regel voor uw installatie, lees een keuringsverslag of bereid werken voor met Belgische voorbeelden.',
    'Find the rule that applies to your installation, read an inspection report or plan your project with Belgian examples.',
  );
  function link(k) {
    const { to, label } = local(k, t, prefix);
    return (
      <Link key={k} to={to}>
        {label}
        <span aria-hidden="true">→</span>
      </Link>
    );
  }
  const groups = [
    [
      t('Contrôle et vente', 'Keuring en verkoop', 'Inspections and sales'),
      'check report sale org',
      'M4 5h16v17H4zM8 2h8v5H8zM8 14l3 3 6-7',
    ],
    [
      t(
        'Installation et sécurité',
        'Installatie en veiligheid',
        'Installation and safety',
      ),
      'plans fault ground bath',
      'M12 2l9 4v6q-2 7-9 10-7-3-9-10V6zM13 7l-4 6h5l-2 5',
    ],
    [
      t('Énergie et mobilité', 'Energie en mobiliteit', 'Energy and mobility'),
      'pv solar ev grid',
      'M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',
    ],
    [
      t('Éclairage', 'Verlichting', 'Lighting'),
      'light spots lux paths',
      'M9 18h6m-5 4h4M9 15c0-3-4-3-4-7a7 6 0 0 1 14 0c0 4-4 4-4 7z',
    ],
  ];
  return (
    <Layout title={title} description={desc}>
      <Head>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Bativolt Docs',
            url: 'https://docs.bativolt.com' + prefix + '/',
            inLanguage: lang,
            publisher: {
              '@type': 'Organization',
              name: 'Bativolt',
              url: 'https://www.bativolt.com/',
            },
          })}
        </script>
      </Head>
      <main className={styles.home}>
        <header>
          <div className={styles.wrap}>
            <div>
              <div className={styles.tag}>
                <i />{' '}
                {t(
                  'Belgique · Guide RGIE',
                  'België · AREI-gids',
                  'Belgium · RGIE guide',
                )}
              </div>
              <h1>
                {t('L’électricité', 'Elektriciteit', 'Electricity')}
                <br />
                <em>{t('en Belgique.', 'in België.', 'in Belgium.')}</em>
              </h1>
              <p>{desc}</p>
              <SearchBar hero />
              <div className={styles.quick}>
                <Link to={prefix+'/maison-interactive'}>{t('Maison interactive','Interactief huis','Interactive house')} →</Link>
                <Link to={prefix+'/quiz-rgie'}>Quiz</Link>
                <Link to={prefix+'/fiches-rgie'}>{t('Fiches RGIE','AREI-fiches','RGIE cards')} →</Link>
                <Link to={prefix + "/forum"}>Forum</Link>
                {['one', 'bath', 'ev'].map((k) => (
                  <Link key={k} to={local(k, t, prefix).to}>
                    {k === 'one'
                      ? t('RGIE', 'AREI', 'RGIE')
                      : local(k, t, prefix).label}
                  </Link>
                ))}
              </div>
            </div>
            <House t={t} prefix={prefix} />
          </div>
        </header>
        <section className={styles.wrap}>
          <div className={styles.row}>
 <h2>{t('Testez votre cas','Test uw situatie','Explore your situation')}</h2>
 <Link to={prefix+'/forum'}>{t('Toutes les questions','Alle vragen','All questions')} →</Link>
 </div>
 <Workbench/>
          <div className={styles.row}>
            <h2>
              {t(
                'Que souhaitez-vous faire ?',
                'Wat wilt u doen?',
                'What do you need?',
              )}
            </h2>
            {link('library')}
          </div>
          <div className={styles.groups}>
            {groups.map(([name, keys, d]) => (
              <section key={name}>
                <svg
                  viewBox="0 0 24 24"
                  width="30"
                  height="30"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={d} />
                </svg>
                <h3>{name}</h3>
                {keys.split(' ').map(link)}
              </section>
            ))}
          </div>
          <div className={styles.books}>
            <div>
              <h2>
                {t(
                  'Les trois livres du RGIE',
                  'De drie boeken van het AREI',
                  'The three books of the RGIE',
                )}
              </h2>
              {link('dates')}
              {link('blog')}
            </div>
            <div>{['one', 'two', 'three'].map(link)}</div>
          </div>
          <a href="https://www.bativolt.com/expertises">
            {t(
              'Confier des travaux à Bativolt',
              'Werken laten uitvoeren door Bativolt',
              'Work with Bativolt',
            )}{' '}
            →
          </a>
        </section>
      </main>
    </Layout>
  );
}
