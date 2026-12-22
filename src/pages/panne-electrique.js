import LabLink from '../components/lab10/LabLink';
import React, { useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { useText } from '../components/atlas';
import s from './maison.module.css';
const paths = [
  [
    'Lampe qui clignote|Knipperend licht|Flickering light',
    'Notez si plusieurs pièces sont touchées et si le phénomène suit la variation de lumière. Si le problème persiste ou touche plusieurs circuits, contactez un électricien.|Noteer welke kamers getroffen zijn en of dit bij dimmen gebeurt. Bel een elektricien als het aanhoudt of meerdere kringen treft.|Note which rooms are affected and whether it happens when dimming. Contact an electrician if it persists or affects multiple circuits.',
    'lampe-qui-clignote',
  ],
  [
    'Prise chaude ou noircie|Warm of zwart stopcontact|Hot or blackened socket',
    'Laissez la prise et la fiche intactes. Éloignez les personnes et appelez sans attendre un électricien. En cas de danger immédiat, appelez le 112.|Raak stopcontact en stekker niet aan. Houd mensen weg en bel direct een elektricien. Bel 112 bij acuut gevaar.|Do not touch the socket or plug. Keep people away and call an electrician immediately. Call 112 for immediate danger.',
    'electriciens-region',
  ],
  [
    'Coupure de courant|Stroomuitval|Power cut',
    'Consultez les pannes annoncées par votre gestionnaire de réseau. Si seul votre logement est touché, contactez un électricien ou le gestionnaire de l’immeuble.|Bekijk de storingen bij je netbeheerder. Is alleen je woning getroffen, bel dan een elektricien of de gebouwbeheerder.|Check your network operator’s outage notices. If only your home is affected, call an electrician or building manager.',
    'electriciens-region',
  ],
  [
    'Protection qui déclenche|Beveiliging valt uit|Repeated tripping',
    'Ne forcez pas le réarmement. Notez les circonstances déjà observées, comme la pluie ou le démarrage d’un appareil. Demandez un contrôle par un électricien.|Schakel niet herhaaldelijk in. Noteer wat je al zag, zoals regen of het starten van een toestel. Laat een elektricien dit onderzoeken.|Avoid repeated resets. Record observations such as rain or appliance start-up. Ask an electrician to investigate.',
    'electriciens-region',
  ],
];
export default function Help() {
  const { t, prefix } = useText(),
    tr = (x) => t(...x.split('|')),
    [n, set] = useState(null);
  const title = tr(
    'Panne électrique en Belgique : qui appeler ?|Elektrische storing in België: wie bellen?|Electrical problem in Belgium: who to call?',
  );
  const desc = tr(
    'Fumée, incendie ou danger immédiat ? Éloignez-vous et appelez le 112 depuis un endroit sûr. Ne touchez pas aux équipements. Ce guide ne pose aucun diagnostic.|Rook, brand of direct gevaar? Ga weg en bel 112 vanaf een veilige plek. Raak geen apparatuur aan. Deze gids stelt geen diagnose.|Smoke, fire or immediate danger? Move away and call 112 from safety. Do not touch equipment. This guide cannot diagnose a fault.',
  );
  return (
    <Layout title={title} description={desc}>
      <main className={s.page}>
        <article>
          <h1>{title}</h1>
          <section className={s.panel}>
            <p>{desc}</p>
            <a href="tel:112">{t('Appeler', 'Bel', 'Call')} 112</a>　
            <a href="https://112.be/fr/how-call/comment-appeler-le-112">
              112.be
            </a>
          </section>
          <h2 id="symptomes">
            {tr('Que constatez-vous ?|Wat merk je?|What do you notice?')}
          </h2>
          {paths.map(([q], i) => (
            <button
              aria-pressed={i === n}
              key={i}
              onClick={() => set(i === n ? null : i)}
            >
              {tr(q)}
            </button>
          ))}
          <div aria-live="polite" className={s.cards}>
            {paths.map(([q, a, p], i) =>
              n === null || n === i ? (
                <section key={i}>
                  <h2 id={'cas-' + i}>{tr(q)}</h2>
                  <p>{tr(a)}</p>
                  <Link to={prefix + '/' + p}>
                    {i === 0
                      ? t('Lire le guide', 'Lees de gids', 'Read the guide')
                      : t(
                          'Trouver un électricien',
                          'Elektricien zoeken',
                          'Find an electrician',
                        )}{' '}
                    →
                  </Link>
                  {i === 2 && (
                    <p>
                      <a href="https://www.sibelga.be/fr/pannes-chantiers">
                        Sibelga · {t('Bruxelles', 'Brussel', 'Brussels')}
                      </a>
                    </p>
                  )}
                </section>
              ) : null,
            )}
          </div>
        <p><a href="https://www.bativolt.com/post/depannage-electrique-tubize-braine-le-comte">{t("Préparer une demande de dépannage autour de Tubize", "Een storing melden in de regio Tubeke (FR)", "Request a repair near Tubize (FR)", "Reparatur bei Tubize anfragen (FR)")} ↗</a></p>
        <LabLink id={1} />
        </article>
      </main>
    </Layout>
  );
}
