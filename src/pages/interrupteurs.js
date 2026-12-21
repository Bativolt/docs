import React, { useState } from 'react';
import {
  Frame,
  Tabs,
  useSim,
  Lead,
  Terminal,
  black,
  grey,
  blue,
} from '../components/sim/Frame';
import { book, lamp } from '../components/sim/core.mjs';
import s from '../components/sim/sim.module.css';
const types = [
  'Unipolaire|Enkelpolig|Single pole',
  'Bipolaire|Dubbelpolig|Double pole',
  'Va-et-vient|Wisselschakeling|Two-way',
  'Inverseur|Kruisschakelaar|Intermediate',
  'Variateur|Dimmer|Dimmer',
];
const notes = [
  [
    'simple',
    types[0],
    'Un seul contact interrompt la phase. Le neutre reste relié au luminaire. Essayez S1 et observez l’espace qui apparaît entre les contacts.|Eén contact onderbreekt de fase. De nul blijft verbonden met de lamp. Bedien S1 en kijk naar de opening tussen de contacten.|One contact interrupts the line. Neutral stays connected to the lamp. Toggle S1 and watch the gap between the contacts.',
  ],
  [
    'double',
    types[1],
    'Un mécanisme commun actionne deux contacts distincts. Dans cet exemple L et N sont interrompus ensemble. Le conducteur de protection reste continu.|Eén mechanisme bedient twee aparte contacten. Hier worden L en N tegelijk onderbroken. De beschermingsgeleider blijft doorlopend.|A common mechanism operates two separate contacts. Here L and N open together. The protective conductor remains continuous.',
  ],
  [
    'navettes',
    'Deux commandes, deux navettes|Twee schakelaars en twee wisseldraden|Two switches and two travellers',
    'Imaginez un escalier. Chaque commande choisit une navette. Quand les deux sélectionnent le même trajet, la lampe brille. Changer une seule commande inverse toujours le résultat.|Elke schakelaar kiest een wisseldraad. Bij dezelfde keuze brandt de lamp. Eén schakelaar omzetten keert het resultaat om.|Think of a staircase. Each switch selects a traveller. When both select the same path, the light is on. Toggling either reverses the result.',
  ],
  [
    'permutateur',
    'Inverseur ou permutateur ?|Wat doet de kruisschakelaar?|What does the intermediate switch do?',
    'Ici, « inverseur » désigne le permutateur entre deux va-et-vient. S2 laisse passer les navettes tout droit ou les croise sans les relier entre elles. On obtient trois points de commande.|Hier zit S2 tussen twee wisselschakelaars. Hij laat de wisseldraden recht doorlopen of kruist ze zonder ze te verbinden. Zo ontstaan drie bedieningspunten.|Here S2 sits between two two-way switches. It passes the travellers straight through or crosses them without joining them. This gives three control points.',
  ],
  [
    'dimmer',
    'Variateur unipolaire et LED|Enkelpolige dimmer en led|Single-pole dimmer and LED',
    'S1 assure la marche et l’arrêt. Le variateur électronique module la puissance délivrée. Le curseur représente une consigne lumineuse illustrative. Une LED doit être dimmable et compatible avec le variateur et sa plage de charge.|S1 schakelt aan en uit. De elektronica regelt het vermogen. De schuif toont een voorbeeld van een lichtinstelling. Kies een dimbare led die bij de dimmer en het belastingsbereik past.|S1 switches on and off. The electronics adjust power. The slider represents an illustrative brightness setting. The LED must be dimmable and compatible with the dimmer and its load range.',
  ],
  [
    'couleurs',
    'Lire les couleurs en Belgique|Kleuren in België|Reading Belgian conductor colours',
    'Exemple 230 V avec neutre. Bleu pour N, vert-jaune pour PE. Brun pour la phase, noir et gris pour les navettes et noir pour le retour sont des choix illustratifs. Le réseau belge peut aussi être sans neutre. Voir le Livre 1, § 5.1.6.2.|Voorbeeld 230 V met nul. Blauw voor N, geel-groen voor PE. Bruin voor de fase, zwart en grijs voor wisseldraden en zwart voor de schakeldraad zijn voorbeelden. In België bestaan ook netten zonder nul. Zie Boek 1, § 5.1.6.2.|230 V example with neutral. Blue for N and green-yellow for PE. Brown line, black and grey travellers and black switched line are examples. Belgian supplies may also lack a neutral. See Book 1, § 5.1.6.2.',
  ],
];
export default function Switches() {
  const { t, tr } = useSim();
  const [mode, set] = useState(0),
    [bits, update] = useState([false, false, false]),
    [power, dim] = useState(65);
  React.useEffect(() => {
    const key = new URLSearchParams(window.location.search).get('vue');
    const index = notes.slice(0, 5).findIndex(([id]) => id === key);
    if (index >= 0) select(index);
  }, []);

  const [a, b, c] = bits,
    two = mode === 2,
    three = mode === 3,
    multi = two || three,
    count = three ? 3 : two ? 2 : 1;
  const level = lamp(mode, bits, power),
    lit = level > 0,
    right = three ? c : b;
  function flip(i) {
    update((old) => old.map((v, k) => (i === k ? !v : v)));
  }
  function select(i) {
    set(i);
    update([i === 4, false, false]);
    dim(65);
  }
  const label = (i) =>
    'S' +
    (i + 1) +
    ' · ' +
    (multi
      ? three && i === 1
        ? bits[i]
          ? t('Croisé', 'Gekruist', 'Crossed')
          : t('Direct', 'Recht', 'Straight')
        : bits[i]
          ? 'B'
          : 'A'
      : bits[i]
        ? t('Fermé', 'Gesloten', 'Closed')
        : t('Ouvert', 'Open', 'Open'));
  function hit(i, x, y, w, h, content) {
    return (
      <g
        key={i}
        className={s.hit}
        role="button"
        tabIndex="0"
        aria-label={label(i)}
        onClick={() => flip(i)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            flip(i);
          }
        }}
      >
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          rx="14"
          fill="#242424"
          fillOpacity=".26"
          stroke="#777"
        />
        <text x={x + w / 2} y={y - 12}>
          S{i + 1}
        </text>
        {content}
      </g>
    );
  }
  const arm = (d, k) => (
    <path
      key={k}
      d={d}
      stroke="#ffbd43"
      strokeWidth="6"
      strokeLinecap="round"
      fill="none"
    />
  );
  function end(x, reverse, i, val) {
    const y = val ? 148 : 68,
      other = x + (reverse ? -68 : 68);
    return hit(
      i,
      Math.min(x, other) - 14,
      46,
      96,
      124,
      <>
        {arm('M' + x + ' 108L' + other + ' ' + y)}
        <Terminal x={x} y={108} />
        {[68, 148].map((v) => (
          <Terminal key={v} x={other} y={v} />
        ))}
      </>,
    );
  }
  return (
    <Frame
      id={0}
      title="Comment fonctionnent les interrupteurs ?|Hoe werken schakelaars?|How do light switches work?"
      desc="Touchez un contact pour allumer la lampe. Comparez unipolaire, bipolaire, va-et-vient, inverseur et dimmer sur cinq schémas interactifs.|Tik op een contact om de lamp te laten branden. Vergelijk vijf interactieve schakelingen, van enkelpolige schakelaar tot dimmer.|Tap a contact to light the lamp. Compare single-pole, double-pole, two-way, intermediate and dimmer switches in five interactive diagrams."
      notes={notes}
      sources={[
        [
          book,
          'RGIE · Livre 1 § 5.1.6.2|AREI · Boek 1 § 5.1.6.2 (FR)|RGIE · Book 1 § 5.1.6.2 (FR)',
        ],
        [
          'https://www.legrand.fr/questions-frequentes/comment-installer-un-va-et-vient-avec-3-interrupteurs',
          'Legrand · principe du permutateur|Legrand · kruisschakelaar (FR)|Legrand · intermediate switch (FR)',
        ],
      ]}
      related={[
        [
          'lampe-qui-clignote',
          'Ma lampe clignote|Mijn lamp knippert|My light flickers',
        ],
        [
          'hauteur-prises-interrupteurs-appliques-cuisine-salle-de-bain',
          'Hauteur des interrupteurs|Hoogte van schakelaars|Switch heights',
        ],
      ]}
    >
      <div className={s.stage}>
        <Tabs items={types} value={mode} onChange={select} />
        <div className={s.figure}>
          <svg viewBox="0 0 600 310" aria-label={tr(types[mode])}>
            <defs>
              <radialGradient id="bulb">
                <stop stopColor="#fff6aa" />
                <stop offset="1" stopColor="#ffb300" stopOpacity="0" />
              </radialGradient>
            </defs>
            <text x="23" y="115">
              L
            </text>
            <text x="23" y="241">
              N
            </text>
            <text x="23" y="292">
              PE
            </text>
            <Lead d={'M45 108H' + (multi ? 87 : 202)} lit={lit} />
            <Lead
              d={'M' + (multi ? 441 : 322) + ' 108H528V138'}
              color={black}
              lit={lit}
            />
            <Lead
              d={mode === 1 ? 'M45 234H202M322 234H528V202' : 'M45 234H528V202'}
              color={blue}
              lit={lit}
            />
            <Lead d="M45 285H579V171H567" pe />
            {multi ? (
              <>
                {[68, 148].map((y, i) => (
                  <g key={y}>
                    <Lead
                      d={'M155 ' + y + 'H' + (three ? 228 : 373)}
                      color={i ? grey : black}
                      lit={lit && i === Number(a)}
                    />
                    {three && (
                      <Lead
                        d={'M318 ' + y + 'H373'}
                        color={i ? grey : black}
                        lit={lit && i === Number(c)}
                      />
                    )}
                    <text x="190" y={y - 12}>
                      {i ? 'B' : 'A'}
                    </text>
                  </g>
                ))}
                {end(87, false, 0, a)}
                {end(441, true, three ? 2 : 1, right)}
                {three &&
                  hit(
                    1,
                    214,
                    46,
                    118,
                    124,
                    <>
                      {arm('M228 68L318 ' + (b ? 148 : 68))}
                      {b && (
                        <path
                          d="M228 148L318 68"
                          stroke="#242424"
                          strokeWidth="17"
                        />
                      )}
                      {arm('M228 148L318 ' + (b ? 68 : 148))}
                      {[228, 318].map((x) => (
                        <g key={x}>
                          <Terminal x={x} y={68} />
                          <Terminal x={x} y={148} />
                        </g>
                      ))}
                    </>,
                  )}
              </>
            ) : (
              <>
                {hit(
                  0,
                  185,
                  48,
                  154,
                  mode === 1 ? 210 : 90,
                  <>
                    {mode === 1 && (
                      <path
                        d="M262 87V227"
                        stroke="#aaa"
                        strokeDasharray="5 5"
                        strokeWidth="3"
                      />
                    )}
                    {(mode === 1 ? [108, 234] : [108]).map((y) => (
                      <g key={y}>
                        {arm('M202 ' + y + 'L322 ' + (a ? y : y - 41))}
                        <Terminal x={202} y={y} />
                        <Terminal x={322} y={y} />
                      </g>
                    ))}
                  </>,
                )}
                {mode === 4 && (
                  <g>
                    <rect
                      x="365"
                      y="82"
                      width="70"
                      height="52"
                      rx="7"
                      fill="#353535"
                      stroke="#ccc"
                    />
                    <text x="400" y="115">
                      {power}%
                    </text>
                  </g>
                )}
              </>
            )}
            <circle
              cx="528"
              cy="170"
              r="72"
              fill="url(#bulb)"
              opacity={level / 100}
            />
            <path
              d="M563 143Q584 170 563 197"
              fill="none"
              stroke="#ddd"
              strokeWidth="5"
            />
            <circle
              cx="528"
              cy="170"
              r="32"
              fill="#252525"
              stroke="#ccc"
              strokeWidth="3"
            />
            <circle
              cx="528"
              cy="170"
              r="31"
              fill="#fff09a"
              opacity={level / 100}
            />
            <path
              d="M506 148L550 192M506 192L550 148"
              stroke={level > 50 ? '#704000' : '#eee'}
              strokeWidth="4"
            />
          </svg>
        </div>
        <div className={s.controls}>
          <div className={s.row}>
            {bits.slice(0, count).map((v, i) => (
              <button key={i} onClick={() => flip(i)}>
                {label(i)} ↕
              </button>
            ))}
            <button onClick={() => select(mode)}>
              ↺ {t('Réinitialiser', 'Herstel', 'Reset')}
            </button>
          </div>
          {mode === 4 && (
            <label>
              {t('Luminosité', 'Helderheid', 'Brightness')} · {power}%
              <input
                type="range"
                min="5"
                max="100"
                value={power}
                onChange={(e) => dim(+e.target.value)}
              />
            </label>
          )}
          <div className={s.readout} aria-live="polite">
            <output>
              {lit
                ? t('Lampe allumée', 'Lamp aan', 'Lamp on')
                : t('Lampe éteinte', 'Lamp uit', 'Lamp off')}{' '}
              {mode === 4 && ' · ' + level + '%'}
            </output>
            <p>
              {multi
                ? lit
                  ? t(
                      'Le chemin est continu. Suivez le contour orange de L à la lampe puis vers N.',
                      'De kring is gesloten. Volg de oranje rand van L naar de lamp en terug naar N.',
                      'The path is complete. Follow the orange outline from L through the lamp to N.',
                    )
                  : t(
                      'Les contacts ne forment pas de trajet continu vers la lampe. Basculez une commande.',
                      'Er is geen doorlopend pad naar de lamp. Zet één schakelaar om.',
                      'There is no complete path through the lamp. Toggle any switch.',
                    )
                : tr(notes[mode][2])}
            </p>
          </div>
          <div className={s.legend}>
            {[
              ['#a75c34', 'L'],
              [blue, 'N'],
              [
                'repeating-linear-gradient(90deg,#009854 0 6px,#fbe03c 6px 12px)',
                'PE',
              ],
              [
                black,
                multi
                  ? 'A / ' + t('retour', 'schakeldraad', 'switched line')
                  : t('Retour lampe', 'Schakeldraad', 'Switched line'),
              ],
              ...(multi ? [[grey, 'B']] : []),
            ].map(([bg, l]) => (
              <span key={l}>
                <i style={{ background: bg }} />
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}
