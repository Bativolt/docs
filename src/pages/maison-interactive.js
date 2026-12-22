import LabLink from '../components/lab10/LabLink';
import React, { useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { useText } from '../components/atlas';
import HouseMap, { pins } from '../components/HouseMap';
import lessons from '../components/atelier/lessons.json';
import s from './maison.module.css';

const rooms = [
  [
    'Toiture|Dak|Roof',
    'Le solaire couvre-t-il ma consommation ?|Dekt zonne-energie mijn verbruik?|Does solar cover my consumption?',
    'À midi, je produis 4 kW et la maison consomme 1 kW. Sans stockage ni limitation, les 3 kW restants partent vers le réseau. Comparez aussi les heures de production et de consommation.|Om 12 uur produceer ik 4 kW en verbruik ik 1 kW. Zonder opslag of begrenzing gaat 3 kW naar het net. Vergelijk ook de tijdstippen van productie en verbruik.|At noon I generate 4 kW and use 1 kW. Without storage or curtailment, 3 kW goes to the grid. Compare the timing of generation and use too.',
    'calculateurs#pv',
    'puissance',
    'La production annuelle suffit pour connaître mon autoconsommation.|De jaaropbrengst volstaat om mijn zelfverbruik te kennen.|Annual generation alone tells me my self-consumption.',
    false,
  ],
  [
    'Salle de bains|Badkamer|Bathroom',
    'Où prévoir une prise près de la douche ?|Waar kan een stopcontact bij de douche komen?|Where can I plan an outlet near the shower?',
    'Dessinez la douche, le receveur éventuel et les parois fixes. Repérez les volumes sur la fiche avant de faire valider le projet. La hauteur seule ne suffit pas.|Teken de douche, de eventuele douchebak en de vaste wanden. Bekijk de volumes op de fiche en laat het ontwerp nakijken. De hoogte alleen volstaat niet.|Draw the shower, any tray and fixed screens. Study the zones on the card and have the design checked. Height alone is insufficient.',
    'hauteur-prises-interrupteurs-appliques-cuisine-salle-de-bain',
    'volumes',
    'La forme de la douche compte pour déterminer les volumes.|De vorm van de douche speelt een rol bij de volumes.|Shower geometry matters when determining zones.',
    true,
  ],
  [
    'Chambre|Slaapkamer|Bedroom',
    'Ma lampe LED clignote, que noter ?|Mijn ledlamp knippert. Wat noteer ik?|My LED flickers. What should I note?',
    'Une lampe ou plusieurs ? À faible intensité ou à toute puissance ? Notez ces détails sans démonter le luminaire. Ils aideront l’électricien à cibler ses vérifications.|Eén lamp of meerdere? Gedimd of op vol vermogen? Noteer dit zonder het armatuur te openen. Dit helpt de elektricien.|One lamp or several? Dimmed or at full brightness? Note this without opening the fitting. It helps the electrician narrow down the checks.',
    'lampe-qui-clignote',
    'points',
    'Une LED qui clignote prouve que le variateur est défectueux.|Een knipperende led bewijst dat de dimmer defect is.|A flickering LED proves that the dimmer is faulty.',
    false,
  ],
  [
    'Séjour|Woonkamer|Living room',
    'Comment lire la hauteur sur le plan ?|Hoe lees ik de hoogte op het plan?|How do I read mounting heights?',
    'Exemple de projet : le centre de la prise est prévu à 30 cm du sol fini. Si le revêtement ajoute 2 cm, le centre est à 32 cm du support brut. Précisez toujours le point de mesure.|Voorbeeld: het midden van het stopcontact komt 30 cm boven de afgewerkte vloer. Met 2 cm vloerafwerking is dat 32 cm boven de ruwe vloer. Vermeld het meetpunt.|Example design: the outlet centre is 30 cm above the finished floor. With a 2 cm finish, that is 32 cm above the subfloor. Specify the reference point.',
    'hauteur-prise-sol-belgique',
    'plans',
    'Dans cet exemple, 32 cm se mesurent depuis le support brut.|In dit voorbeeld meet je 32 cm vanaf de ruwe vloer.|In this example, 32 cm is measured from the subfloor.',
    true,
  ],
  [
    'Cuisine|Keuken|Kitchen',
    'Puis-je passer du gaz à l’induction ?|Kan ik van gas naar inductie overstappen?|Can I switch from gas to induction?',
    'Relevez la puissance de la taque dans la notice et le type de raccordement dans votre dossier. Faites vérifier le circuit et la puissance disponible avant achat.|Zoek het vermogen van de kookplaat in de handleiding en de aansluiting in je dossier. Laat de kring en het beschikbare vermogen vóór aankoop nakijken.|Check the hob rating in its manual and the supply type in your records. Have the circuit and available power assessed before purchase.',
    'taque-electrique-raccordement-belgique',
    'dedie',
    'La largeur de la taque indique sa puissance électrique.|De breedte bepaalt het elektrisch vermogen.|Hob width determines electrical power.',
    false,
  ],
  [
    'Garage|Garage|Garage',
    'Combien de temps pour recharger ma voiture ?|Hoe lang duurt het laden van mijn auto?|How long will charging take?',
    'Pour ajouter 21 kWh à 7 kW constants, comptez 3 heures hors pertes. Une borne partagée avec la maison peut ralentir pendant la cuisson.|21 kWh bij een constante 7 kW duurt 3 uur zonder verliezen. Bij vermogensdeling kan het laden vertragen tijdens het koken.|Adding 21 kWh at a steady 7 kW takes 3 hours before losses. Load balancing may slow charging while cooking.',
    'calculateurs#recharge',
    'reseau',
    'À puissance constante, doubler l’énergie double la durée hors pertes.|Bij gelijk vermogen duurt dubbel zoveel energie tweemaal zo lang zonder verliezen.|At constant power, twice the energy takes twice as long before losses.',
    true,
  ],
  [
    'Cave|Kelder|Basement',
    'Que signifie C2 sur mon plan ?|Wat betekent C2 op mijn plan?|What does C2 mean on my plan?',
    'Dans notre exemple, C désigne le circuit et 2 le point. Retrouvez C2 sur le schéma unifilaire puis sur le plan de position. Un écart est à signaler à la personne qui actualise le dossier.|In ons voorbeeld is C de kring en 2 het punt. Zoek C2 op het eendraadsschema en het situatieplan. Meld verschillen aan wie het dossier bijwerkt.|In this example C is the circuit and 2 the point. Find C2 on the single-line diagram and layout. Flag discrepancies to whoever updates the file.',
    'dossier-electrique-exemple',
    'plans',
    'C2 représente ici le deuxième point du circuit C.|C2 is hier het tweede punt van kring C.|C2 is the second point of circuit C here.',
    true,
  ],
  [
    'Jardin|Tuin|Garden',
    'Que préparer avant un éclairage extérieur ?|Hoe bereid ik tuinverlichting voor?|How can I plan garden lighting?',
    'Sur un croquis, notez les points lumineux, les zones arrosées et les passages de véhicules. Faites valider les câbles et protections selon ces contraintes avant les travaux.|Duid lichtpunten, sproeizones en opritten aan op een schets. Laat kabels en beveiligingen vooraf beoordelen op basis van die omstandigheden.|Mark lights, sprinkler zones and driveways on a sketch. Have cables and protection assessed for those conditions before work begins.',
    'cables-electriques-belgique',
    'terre',
    'Un luminaire extérieur suffit à garantir la sécurité de tout le circuit.|Een buitenarmatuur garandeert de veiligheid van de hele kring.|An outdoor fixture guarantees the safety of the entire circuit.',
    false,
  ],
];
export default function Home() {
  const { t, prefix } = useText(),
    tr = (x) => t(...x.split('|'));
  const [n, select] = useState(0),
    [answers, set] = useState({});
  const [name, q, a, path, key, test, correct] = rooms[n];
  const title = tr(
    'La maison électrique interactive|Het interactieve elektrische huis|The interactive electrical house',
  );
  const desc = tr(
    'Explorez huit espaces de la maison, testez vos connaissances et retrouvez les guides belges adaptés à votre projet.|Verken acht plekken in huis, test je kennis en vind de Belgische gidsen voor je project.|Explore eight areas, test your knowledge and find Belgian guides for your project.',
  );
  const guide = (k) =>
    prefix + lessons.find((x) => x.key === k).url + '#fiche-' + k;
  const score = rooms.filter((r, i) => answers[i] === r[6]).length;
  return (
    <Layout title={title} description={desc}>
      <main className={s.page}>
        <article>
          <small>BATIVOLT　/　01 — 08</small>
          <h1>{title}</h1>
          <p>{desc}</p>
          <div className={s.grid}>
            <div>
              <div className={s.map}>
                <HouseMap />
                {pins.map(([x, y], i) => (
                  <button
                    key={i}
                    style={{ left: x + '%', top: y + '%' }}
                    aria-label={tr(rooms[i][0])}
                    aria-pressed={i === n}
                    onClick={() => select(i)}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <div className={s.list}>
                {rooms.map((r, i) => (
                  <button
                    key={i}
                    aria-pressed={i === n}
                    onClick={() => select(i)}
                  >
                    {i + 1} · {tr(r[0])} {answers[i] === r[6] ? '✓' : ''}
                  </button>
                ))}
              </div>
            </div>
            <section className={s.panel} aria-live="polite">
              <small>
                0{n + 1}　/　{tr(name)}
              </small>
              <h2>{tr(q)}</h2>
              <p>{tr(a)}</p>
              <Link to={prefix + '/' + path}>
                {tr(
                  'Ouvrir le guide ou l’outil|Gids of tool openen|Open guide or tool',
                )}{' '}
                ↗
              </Link>
              　
              <Link to={guide(key)}>
                {t('Fiche RGIE', 'AREI-fiche', 'RGIE card')} →
              </Link>
              <hr />
              <small>QUIZ　·　{score}/8</small>
              <p>{tr(test)}</p>
              {[true, false].map((v) => (
                <button
                  key={String(v)}
                  aria-pressed={answers[n] === v}
                  onClick={() => set({ ...answers, [n]: v })}
                >
                  {v ? t('Vrai', 'Juist', 'True') : t('Faux', 'Fout', 'False')}
                </button>
              ))}
              {n in answers && (
                <p>
                  {answers[n] === correct
                    ? tr('Bien vu !|Correct!|Correct!')
                    : tr(
                        'À revoir. Relisez l’exemple ci-dessus.|Lees het voorbeeld hierboven opnieuw.|Review the example above.',
                      )}{' '}
                  <Link to={guide(key)}>
                    {tr('Explication|Uitleg|Explanation')}
                  </Link>
                </p>
              )}
              <div>
                <button onClick={() => select((n + 1) % 8)}>
                  {tr('Pièce suivante|Volgende ruimte|Next area')} →
                </button>
                {Object.keys(answers).length === 8 && (
                  <button
                    onClick={() => {
                      set({});
                      select(0);
                    }}
                  >
                    {t('Rejouer', 'Opnieuw', 'Restart')}
                  </button>
                )}
              </div>
            </section>
          </div>
          <div className={s.links}>
            {[
              [
                'preparer-controle',
                'Préparer le contrôle|Keuring voorbereiden|Prepare for inspection',
              ],
              ['panne-electrique', 'Une panne ?|Storing?|Power problem?'],
              ['quiz-rgie', 'Quiz RGIE|AREI-quiz|RGIE quiz'],
            ].map(([url, label]) => (
              <Link key={url} to={prefix + '/' + url}>
                {tr(label)} →
              </Link>
            ))}
          </div>
          <div className={s.cards}>
            {rooms.map(([title, q, a, path, k], i) => (
              <section key={i}>
                <small>{tr(title)}</small>
                <h2 id={'zone-' + (i + 1)}>{tr(q)}</h2>
                <p>{tr(a)}</p>
                <Link to={prefix + '/' + path}>
                  {tr('Approfondir|Meer informatie|Learn more')} →
                </Link>
                　
                <Link to={guide(k)}>
                  {t('Fiche RGIE', 'AREI-fiche', 'RGIE card')}
                </Link>
              </section>
            ))}
          </div>
        <LabLink id={6} />
        </article>
      </main>
    </Layout>
  );
}
