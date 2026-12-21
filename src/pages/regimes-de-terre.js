import React, { useState } from 'react';
import {
  Frame,
  Tabs,
  useSim,
  Lead,
  Terminal,
  blue,
  black,
} from '../components/sim/Frame';
import { book } from '../components/sim/core.mjs';
import s from '../components/sim/sim.module.css';
const names = ['TT', 'TN-S', 'TN-C', 'TN-C-S', 'IT'];
const notes = [
  [
    'tt',
    'TT · Deux terres indépendantes|TT · Onafhankelijke aardingen|TT · Independent earth electrodes',
    'Le point de la source et les masses ont des prises de terre indépendantes. Le courant de défaut traverse le sol. Un dispositif différentiel détecte le déséquilibre et assure généralement la coupure.|Bron en aanraakbare metalen delen hebben onafhankelijke aardingen. De foutstroom loopt via de grond. Een differentieel detecteert het verschil en zorgt meestal voor uitschakeling.|Source and exposed conductive parts have independent earth electrodes. Fault current passes through soil. A residual current device detects the imbalance and normally disconnects the circuit.',
  ],
  [
    'tns',
    'TN-S · N et PE séparés|TN-S · N en PE gescheiden|TN-S · Separate N and PE',
    'Le courant de défaut revient au point mis à la terre de la source par le PE. Le neutre N et le conducteur de protection PE ont des fonctions séparées tout au long du trajet.|De foutstroom keert via PE terug naar het geaarde bronpunt. N en PE blijven over het hele traject gescheiden.|Fault current returns along PE to the earthed source point. Neutral and protective conductors are separate throughout.',
  ],
  [
    'tnc',
    'TN-C · Un conducteur PEN|TN-C · Eén PEN-geleider|TN-C · One PEN conductor',
    'Le PEN réunit les fonctions de neutre et de protection. Sa rupture peut porter des masses à un potentiel dangereux. Un différentiel ne peut pas être utilisé pour protéger la partie TN-C contre les contacts indirects.|De PEN combineert nul en bescherming. Bij een breuk kunnen metalen delen gevaarlijk onder spanning komen. Een differentieel mag in het TN-C-deel niet dienen als bescherming tegen onrechtstreekse aanraking.|PEN combines neutral and protective functions. An interruption can leave exposed metal at a dangerous potential. An RCD cannot provide indirect contact protection in the TN-C section.',
  ],
  [
    'tncs',
    'TN-C-S · Du PEN à N et PE|TN-C-S · Van PEN naar N en PE|TN-C-S · From PEN to N and PE',
    'Le PEN commun se sépare en N et PE. Après la séparation, les deux restent distincts. Dans cet exemple, le défaut emprunte le PE puis le PEN pour revenir à la source.|De PEN splitst in N en PE. Na de splitsing blijven die gescheiden. De foutstroom keert hier via PE en vervolgens PEN naar de bron terug.|A combined PEN splits into N and PE. They remain separate downstream. In this example, fault current returns to the source along PE and then PEN.',
  ],
  [
    'it',
    'IT · Premier défaut|IT · Eerste fout|IT · First fault',
    'La source est isolée de la terre ou reliée par une impédance élevée Z. Les masses restent mises à la terre. Dans cet exemple surveillé, si Id × RE ≤ UL, le premier défaut peut être signalé sans coupure immédiate. Il faut le rechercher et le corriger sans retard.|De bron is geïsoleerd van aarde of verbonden via een hoge impedantie Z. De metalen delen zijn geaard. In dit bewaakte voorbeeld kan de eerste fout bij Id × RE ≤ UL een alarm geven zonder onmiddellijke uitschakeling. Spoor de fout direct op en laat ze herstellen.|The source is isolated from earth or connected through a high impedance Z. Exposed metal remains earthed. In this monitored example, if Id × RE ≤ UL, the first fault can raise an alarm without immediate disconnection. The fault needs prompt investigation and correction.',
  ],
  [
    'second',
    'IT · Deuxième défaut|IT · Tweede fout|IT · Second fault',
    'Sur une autre phase, un deuxième défaut peut créer une boucle entre phases via les masses interconnectées. La protection doit couper automatiquement dans les conditions requises. La situation diffère si les masses ont des terres distinctes.|Een tweede fout op een andere fase kan een lus vormen tussen fasen via de verbonden metalen delen. De beveiliging moet volgens de vereiste voorwaarden automatisch uitschakelen. Bij afzonderlijke aardingen is de situatie anders.|A second fault on another phase can form a phase-to-phase loop through interconnected exposed parts. Protection must disconnect automatically under the required conditions. Separate earth electrodes change this case.',
  ],
  [
    'lettres',
    'Que signifient les lettres ?|Wat betekenen de letters?|What do the letters mean?',
    'Première lettre : source reliée à la terre (T) ou isolée ou à forte impédance (I). Deuxième : masses reliées à la terre (T) ou au point de la source mis à la terre (N). S indique des fonctions séparées et C des fonctions combinées.|Eerste letter: bron geaard (T) of geïsoleerd of hoogohmig verbonden (I). Tweede: metalen delen aan aarde (T) of aan het geaarde bronpunt (N). S betekent gescheiden functies en C gecombineerd.|First letter: source earthed (T) or isolated or connected via high impedance (I). Second: exposed parts connected to earth (T) or to the earthed source point (N). S means separate functions and C means combined.',
  ],
  [
    'protection',
    'Pourquoi le trajet compte-t-il ?|Waarom is het pad belangrijk?|Why does the path matter?',
    'En TN, la coupure par surintensité dépend notamment de l’impédance de boucle et du temps de déclenchement. En IT, Id est le courant de premier défaut, RE la résistance de terre des masses et UL la tension limite conventionnelle. Une masse est une partie conductrice accessible qui peut devenir dangereuse lors d’un défaut.|In TN hangt uitschakeling door overstroom onder meer af van de lusimpedantie en de uitschakeltijd. In IT is Id de eerste foutstroom, RE de aardingsweerstand van de massa’s en UL de conventionele grensspanning. Een massa is een aanraakbaar geleidend deel dat bij een fout gevaarlijk kan worden.|In TN, overcurrent disconnection depends on loop impedance and trip time. In IT, Id is first fault current, RE is exposed-part earth resistance and UL is the conventional voltage limit. An exposed conductive part may become hazardous during a fault.',
  ],
];
function Ground({ x }) {
  return (
    <path
      transform={'translate(' + x + ' 300)'}
      d="M0 -26V0M-23 0H23M-15 8H15M-7 16H7"
      fill="none"
      stroke="#c4dfad"
      strokeWidth="4"
    />
  );
}
export default function Earth() {
  const { t, tr } = useSim();
  const [mode, set] = useState(0),
    [step, next] = useState(0);
  React.useEffect(() => {
    const key = new URLSearchParams(window.location.search).get('vue');
    const index = notes.slice(0, 5).findIndex(([id]) => id === key);
    if (index >= 0) set(index);
  }, []);

  const it = mode === 4,
    tt = mode === 0,
    split = mode === 3,
    combined = mode === 2,
    tn = !tt && !it;
  const off = step === 3,
    second = it && step >= 2,
    fault = step > 0;
  const text =
    step === 0
      ? t('Aucun défaut simulé', 'Geen fout', 'No simulated fault')
      : off
        ? t(
            'Coupure automatique illustrée',
            'Automatische uitschakeling',
            'Automatic disconnection illustrated',
          )
        : it && !second
          ? t(
              'Alarme · premier défaut',
              'Alarm · eerste fout',
              'Alarm · first fault',
            )
          : t(
              'Boucle de défaut avant coupure',
              'Foutlus vóór uitschakeling',
              'Fault loop before disconnection',
            );
  const path = second
    ? 'H527V130H377Q363 105 349 130H76'
    : tt || it
      ? 'V308H76V152'
      : split
        ? 'H216V133H76'
        : combined
          ? 'H269V133H76'
          : 'H76V133';
  return (
    <Frame
      id={2}
      title="Régimes de terre TT, TN et IT|Aardingsstelsels TT, TN en IT|TT, TN and IT earthing systems"
      desc="Simulez un défaut entre une phase et la carcasse métallique d’un appareil. Suivez la boucle de défaut et comparez cinq schémas de liaison à la terre.|Simuleer een fout tussen een fase en de metalen behuizing. Volg de foutlus in vijf aardingsstelsels.|Simulate a fault between a phase and a metal enclosure. Trace the fault loop in five earthing arrangements."
      notes={notes}
      sources={[
        [
          book,
          'RGIE · Livre 1, § 2.2.1.2 et figures 4.5 à 4.9|AREI · Boek 1, § 2.2.1.2 en figuren 4.5–4.9 (FR)|RGIE · Book 1, § 2.2.1.2 and figures 4.5–4.9 (FR)',
        ],
        [
          'https://fr.electrical-installation.org/frwiki/Caract%C3%A9ristiques_des_sch%C3%A9mas_TT,_TN_et_IT',
          'Guide de l’installation électrique · TT, TN, IT|TT, TN en IT (FR)|TT, TN and IT (FR)',
        ],
      ]}
      related={[
        [
          'docs/infractions/resistance-terre-non-conforme',
          'Résistance de terre|Aardingsweerstand|Earth resistance',
        ],
        [
          'fiches-rgie',
          'Fiches interactives|Interactieve fiches|Interactive cards',
        ],
      ]}
    >
      <div className={s.stage}>
        <Tabs
          items={names}
          value={mode}
          onChange={(i) => {
            set(i);
            next(0);
          }}
        />
        <div className={s.figure}>
          <svg
            viewBox="0 0 600 350"
            role="img"
            aria-label={names[mode] + ' · ' + text}
          >
            <path d="M0 289H600V350H0Z" fill="#243123" />
            <text x="74" y="27">
              {t('Source', 'Bron', 'Source')}
            </text>
            <circle
              cx="76"
              cy="92"
              r="38"
              fill="#292929"
              stroke="#ddd"
              strokeWidth="3"
            />
            <path
              d="M51 92Q63 66 76 92T101 92"
              stroke="white"
              strokeWidth="4"
              fill="none"
            />
            <Lead d="M76 54H156M218 54H363V180" />
            <text x="130" y="39">
              L1
            </text>
            <path
              d={off ? 'M156 54L212 22' : 'M156 54H218'}
              fill="none"
              stroke="#ffbe46"
              strokeWidth="5"
            />
            <Terminal x={156} y={54} />
            <Terminal x={218} y={54} />
            {it ? (
              <>
                <Lead d="M76 130H349Q363 105 377 130H527V180" color={black} />
                <text x="152" y="115">
                  L2
                </text>
                <path
                  d="M38 92H21V152H76V280"
                  fill="none"
                  stroke="#aaa"
                  strokeDasharray="6 4"
                  strokeWidth="4"
                />
                <rect
                  x="59"
                  y="182"
                  width="34"
                  height="54"
                  fill="#292929"
                  stroke="#fff"
                />
                <text x="76" y="216">
                  Z
                </text>
              </>
            ) : (
              <>
                <Lead d="M76 130V278" pe />
                {combined || split ? (
                  <>
                    <Lead
                      d={
                        'M76 133H' +
                        (split ? 216 : 269) +
                        'V259' +
                        (combined ? 'H363' : '')
                      }
                      pe
                    />
                    <text x="148" y="114">
                      PEN
                    </text>
                    {split && (
                      <>
                        <Lead d="M216 133H321" color={blue} />
                        <Terminal x={216} y={133} />
                        <text x="281" y="114">
                          N
                        </text>
                      </>
                    )}
                  </>
                ) : (
                  <>
                    <Lead d="M76 133H321" color={blue} />
                    <text x="180" y="114">
                      N
                    </text>
                  </>
                )}
                <Terminal x={76} y={133} />
              </>
            )}
            <Ground x={76} />
            {(tt || it) && (
              <>
                <Lead d="M363 259V278" pe />
                <Ground x={363} />
              </>
            )}
            {tn && !combined && (
              <Lead d={'M' + (split ? 216 : 76) + ' 259H363'} pe />
            )}
            {it && <Lead d="M363 259H527" pe />}
            {!combined && (
              <text x={it ? 449 : tt ? 273 : 278} y="248">
                PE
              </text>
            )}
            {(it ? [363, 527] : [363]).map((x, i) => {
              const failed = i ? second : fault;
              return (
                <g key={x}>
                  <rect
                    x={x - 53}
                    y="166"
                    width="106"
                    height="70"
                    rx="10"
                    fill="#222"
                    stroke={failed ? '#ff795f' : '#ccc'}
                    strokeWidth="5"
                  />
                  <path
                    d={'M' + x + ' 166V183'}
                    stroke="#ddd"
                    strokeWidth="5"
                  />
                  <Lead d={'M' + x + ' 236V259'} pe />
                  {failed ? (
                    <path
                      transform={'translate(' + x + ' 182)'}
                      d="M0 0l-13 22h19l-6 32 18-41H3L12 0Z"
                      fill="#ff9257"
                    />
                  ) : (
                    <text x={x} y="218">
                      {i ? 'B' : 'A'}
                    </text>
                  )}
                  <Terminal x={x} y={259} />
                </g>
              );
            })}
            {fault && !off && (
              <path
                d={
                  'M76 54H363V259' +
                  path +
                  (second ? '' : it ? 'H21V92H38' : 'V130')
                }
                fill="none"
                stroke="#ff7656"
                strokeWidth="5"
                strokeDasharray="8 8"
                className={s.trace}
              />
            )}
            <text x="218" y="333">
              {t('Sol', 'Bodem', 'Soil')}
            </text>
          </svg>
        </div>
        <div className={s.controls}>
          <div className={s.row}>
            {!off && (
              <button
                className={s.action}
                onClick={() => next(!fault ? 1 : it && !second ? 2 : 3)}
              >
                {!fault
                  ? t('Simuler un défaut', 'Fout simuleren', 'Simulate fault')
                  : it && !second
                    ? t(
                        'Ajouter un second défaut',
                        'Tweede fout toevoegen',
                        'Add second fault',
                      )
                    : t(
                        'Voir la coupure',
                        'Toon uitschakeling',
                        'Show disconnection',
                      )}
              </button>
            )}
            <button onClick={() => next(0)}>
              ↺ {t('Réinitialiser', 'Herstel', 'Reset')}
            </button>
          </div>
          <div className={s.readout} aria-live="polite">
            <output>
              {names[mode]} · {text}
            </output>
            <p>{tr(notes[second ? 5 : mode][2])}</p>
          </div>
          <p>
            {t(
              'Le pointillé corail représente le trajet du défaut, figé avant coupure. L’animation est décomposée pour la lecture. Seuls les conducteurs utiles au raisonnement sont représentés.',
              'De koraalkleurige stippellijn toont het foutpad vóór uitschakeling. De simulatie toont stappen en alleen de relevante geleiders.',
              'The coral dashed line highlights the fault path before disconnection. The simulation separates the stages and shows only relevant conductors.',
            )}
          </p>
        </div>
      </div>
    </Frame>
  );
}
