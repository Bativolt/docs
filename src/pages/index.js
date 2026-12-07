import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import styles from './index.module.css';
import Translate, { translate } from '@docusaurus/Translate';

function HomepageHeader() {
  return (
    <header className={styles.heroBanner}>
      <div className={styles.heroInner}>
        <div>
          <p className={styles.kicker}><Translate id="home.hero.kicker">Guide pratique du RGIE · Belgique</Translate></p>
          <h1 className={styles.heroTitle}><Translate id="home.hero.title">Guide RGIE des installations électriques en Belgique</Translate></h1>
          <p className={styles.heroSubtitle}><Translate id="home.hero.subtitle">Comprenez le RGIE avec des explications, des exemples et les sources officielles : contrôles électriques, schémas, mise à la terre et changements du règlement.</Translate></p>
          <div className={styles.buttons}>
            <Link className={styles.primary} to="/dossier-electrique-exemple"><Translate id="home.hero.dossier">Voir le dossier illustré</Translate></Link>
            <Link className={styles.secondary} to="/docs/guide-rgie/introduction"><Translate id="home.hero.guide">Lire le guide RGIE</Translate></Link>
            <Link className={styles.textLink} to="/dernieres-mises-a-jour"><Translate id="home.hero.updates">Voir les changements depuis 2024</Translate></Link>
          </div>
        </div>
        <div className={styles.board}>
          <div className={styles.boardLabel}><Translate id="home.hero.dossier">Voir le dossier illustré</Translate></div>
          <div className={styles.formula}><strong>C1</strong><span>=</span><strong>C</strong><span>+</span><strong>1</strong></div>
          <p><Translate id="home.board.explanation">C désigne le circuit. 1 désigne le point, pas l’étage.</Translate></p>
          <ul className={styles.boardRows}>
            <li><b>C1</b><Translate id="home.board.ground">Prise du séjour · rez-de-chaussée</Translate></li>
            <li><b>C2</b><Translate id="home.board.upstairs">Prise du bureau · étage</Translate></li>
          </ul>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  return (
    <Layout
      title={translate({ id: 'home.seo.title', message: "Guide RGIE en Belgique : installations et contrôles électriques" })}
      description={translate({ id: 'home.seo.description', message: "Guide pratique du RGIE belge : contrôles, schémas électriques, mise à la terre et changements depuis 2024. Explications et références officielles." })}
    >
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}