import React, { useEffect } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import styles from './index.module.css';
import Translate, { translate } from '@docusaurus/Translate';

function HomepageHeader() {

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js';
    script.async = true;
    script.onload = () => {
      window.particlesJS("particles-js", {
        "particles": {
          "number": {
            "value": 80,
            "density": {
              "enable": true,
              "value_area": 800
            }
          },
          "color": {
            "value": "#ffaa00"
          },
          "shape": {
            "type": "circle",
            "stroke": {
              "width": 0,
              "color": "#000000"
            }
          },
          "opacity": {
            "value": 0.5,
            "random": false
          },
          "size": {
            "value": 5,
            "random": true
          },
          "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#ffaa00",
            "opacity": 0.4,
            "width": 1
          },
          "move": {
            "enable": true,
            "speed": 6,
            "direction": "none",
            "random": false,
            "straight": false,
            "out_mode": "out",
            "bounce": false
          }
        },
        "interactivity": {
          "detect_on": "canvas",
          "events": {
            "onhover": {
              "enable": true,
              "mode": "repulse"
            },
            "onclick": {
              "enable": true,
              "mode": "push"
            },
            "resize": true
          },
          "modes": {
            "grab": {
              "distance": 400,
              "line_linked": {
                "opacity": 1
              }
            },
            "bubble": {
              "distance": 400,
              "size": 40,
              "duration": 2,
              "opacity": 8,
              "speed": 3
            },
            "repulse": {
              "distance": 200
            },
            "push": {
              "particles_nb": 4
            }
          }
        },
        "retina_detect": true
      });
    };
    document.body.appendChild(script);
  }, []);

  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div id="particles-js" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}></div>
      
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <h1 className="hero__title"><Translate id="home.hero.title">Guide RGIE des installations électriques en Belgique</Translate></h1>
        <p className="hero__subtitle"><Translate id="home.hero.subtitle">Comprenez le RGIE avec des explications, des exemples et les sources officielles : contrôles électriques, schémas, mise à la terre et changements du règlement.</Translate></p>
        <div className={styles.buttons} style={{ gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link className={clsx(styles.ctaButton)} to="/docs/guide-rgie/introduction">
            <Translate id="home.hero.guide">Lire le guide RGIE</Translate>
          </Link>
          <Link className="button button--secondary button--lg" to="/dernieres-mises-a-jour">
            <Translate id="home.hero.updates">Voir les changements depuis 2024</Translate>
          </Link>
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