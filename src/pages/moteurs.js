import React, { useEffect, useState, useRef } from 'react';
import {
  Frame,
  Tabs,
  useSim,
  Lead,
  Terminal,
  black,
  grey,
} from '../components/sim/Frame';
import { motor } from '../components/sim/core.mjs';
import s from '../components/sim/sim.module.css';
const modes = [
  'Y · Étoile|Y · Ster|Y · Star',
  'Δ · Triangle|Δ · Driehoek|Δ · Delta',
  'Y → Δ',
];
const notes = [
  [
    'sens',
    'Pourquoi le sens change-t-il ?|Waarom verandert de draairichting?|Why does rotation reverse?',
    'Les trois courants déphasés produisent un champ tournant dans le stator. Inverser l’ordre de deux phases inverse le champ et le sens du rotor. Ici, on garde le même point de vue côté arbre. L’ordre illustré est une convention du modèle.|Drie faseverschoven stromen vormen een draaiveld. Omkering van de volgorde van twee fasen keert het veld en de rotor om. We kijken steeds vanaf de aszijde. De volgorde is een afspraak in dit model.|Three phase-shifted currents produce a rotating stator field. Reversing the sequence of two phases reverses both field and rotor. The model uses a fixed shaft-end view and an illustrative phase convention.',
  ],
  [
    'glissement',
    'Pourquoi deux vitesses ?|Waarom twee snelheden?|Why two speeds?',
    'La vitesse du champ vaut 120 × fréquence / nombre de pôles en tr/min. En moteur asynchrone chargé, le rotor tourne un peu moins vite. Cet écart relatif est le glissement. Ici, il est fixé à 4 % pour illustrer le régime établi.|De veldsnelheid is 120 × frequentie / aantal polen in omw/min. Bij een belaste asynchrone motor draait de rotor iets trager. Dit relatieve verschil is de slip. Hier gebruiken we 4% als voorbeeld in stationair bedrijf.|Field speed is 120 × frequency / number of poles in rpm. A loaded induction motor runs slightly slower. This relative difference is slip. We assume 4% to illustrate steady operation.',
  ],
  [
    'etoile',
    'Étoile ou triangle sur 400 V ?|Ster of driehoek op 400 V?|Star or delta on 400 V?',
    'Exemple limité à un moteur marqué Δ 400 V / Y 690 V. En étoile, chaque enroulement reçoit 400 / √3 ≈ 231 V. En triangle, il reçoit 400 V. Un moteur Δ 230 V / Y 400 V ne peut pas terminer ce cycle en triangle sur 400 V.|Voorbeeld voor een motor Δ 400 V / Y 690 V. In ster krijgt elke wikkeling 400 / √3 ≈ 231 V. In driehoek krijgt ze 400 V. Een motor Δ 230 V / Y 400 V mag deze cyclus op 400 V niet in driehoek eindigen.|Example for a Δ 400 V / Y 690 V motor. Each winding sees 400 / √3 ≈ 231 V in star and 400 V in delta. A Δ 230 V / Y 400 V motor cannot finish this cycle in delta on a 400 V supply.',
  ],
  [
    'demarrage',
    'Pourquoi démarrer en étoile ?|Waarom in ster starten?|Why start in star?',
    'À tension de réseau identique, le courant de ligne et le couple au démarrage en étoile valent environ un tiers des valeurs en démarrage direct triangle. Une charge trop résistante peut empêcher le démarrage. La commutation exige un verrouillage et une étude adaptés. Les durées animées ne sont pas des réglages.|Bij dezelfde netspanning bedragen de aanlooplijnstroom en het aanloopkoppel in ster circa een derde van die bij directe driehoekstart. Een te zware last kan de start verhinderen. Omschakelen vereist een passend ontwerp en vergrendeling. De animatietijden zijn geen instellingen.|At equal supply voltage, star starting line current and torque are about one third of direct delta starting values. A high load torque can prevent starting. Switching requires appropriate design and interlocking. Animation timings are not settings.',
  ],
];
function Windings({ delta, open, reverse, run }) {
  const nodes = delta
    ? [
        [110, 52],
        [37, 182],
        [183, 182],
      ]
    : [
        [110, 39],
        [31, 184],
        [189, 184],
      ];
  return (
    <svg viewBox="0 0 220 235" aria-hidden="true">
      {nodes.map(([x, y], i) => {
        const [X, Y] = delta ? nodes[(i + 1) % 3] : [110, 135];
        const angle = (Math.atan2(Y - y, X - x) * 180) / Math.PI,
          len = Math.hypot(X - x, Y - y);
        const phase = reverse ? [0, 2, 1][i] : i;
        return (
          <g key={i}>
            <text style={{ fontSize: 16 }} x={x} y={i ? 224 : 20}>
              L{phase + 1}
            </text>
            <Lead
              d={'M' + x + ' ' + (i ? 204 : 29) + 'V' + y}
              color={['#a75c34', black, grey][phase]}
              lit={run && !open}
            />
            <g
              transform={'translate(' + x + ' ' + y + ') rotate(' + angle + ')'}
            >
              <path
                d={
                  'M0 0H' +
                  (len / 2 - 28) +
                  ' q7 -20 14 0t14 0t14 0t14 0 H' +
                  (open ? len - 17 : len)
                }
                fill="none"
                stroke={run && !open ? '#ffbf54' : '#999'}
                strokeWidth="4"
              />
            </g>
            <Terminal x={x} y={y} />
          </g>
        );
      })}
      {!delta && !open && <Terminal x="110" y="135" />}
    </svg>
  );
}
export default function Motors() {
  const { t, tr } = useSim();
  const [mode, setMode] = useState(2),
    [step, setStep] = useState(0),
    [reverse, rev] = useState(false),
    [poles, pole] = useState(4),
    [run, start] = useState(false),
    [pause, freeze] = useState(false);
  const field = useRef(null),
    rotor = useRef(null),
    angles = useRef([0, 0, 0]);
  const open = mode === 2 && step === 1,
    delta = mode === 1 || (mode === 2 && step === 2);
  const values = motor(delta, poles, 50, 4);
  function stop() {
    start(false);
    setStep(0);
    freeze(false);
    angles.current[2] = 0;
  }
  function launch() {
    setStep(0);
    angles.current[2] = 0;
    start(true);
    freeze(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function advance() {
    if (run && mode === 2 && step < 2) setStep(step + 1);
  }
  useEffect(() => {
    if (!run || pause || mode !== 2 || step === 2) return;
    const timer = setTimeout(() => setStep(step + 1), step === 0 ? 4400 : 1200);
    return () => clearTimeout(timer);
  }, [run, pause, mode, step]);
  useEffect(() => {
    if (!run || pause) return;
    let id, prev;
    function frame(now) {
      const dt = prev ? Math.min(0.05, (now - prev) / 1000) : 0;
      prev = now;
      const a = angles.current,
        dir = reverse ? -1 : 1;
      a[2] +=
        ((open ? 0 : 1) - a[2]) * (1 - Math.exp(-dt * (open ? 0.35 : 1.8)));
      const deg = (dt * dir * 120 * 4) / poles;
      if (!open) a[0] = (a[0] + deg) % 360;
      a[1] = (a[1] + deg * a[2] * 0.96) % 360;
      field.current.setAttribute('transform', 'rotate(' + a[0] + ' 120 120)');
      rotor.current.setAttribute('transform', 'rotate(' + a[1] + ' 120 120)');
      id = requestAnimationFrame(frame);
    }
    id = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(id);
  }, [run, pause, reverse, poles, open]);
  const phase = open
    ? t('Transition ouverte', 'Open overgang', 'Open transition')
    : tr(modes[delta ? 1 : 0]);
  return (
    <Frame
      id={1}
      title="Moteur triphasé : sens de rotation et étoile-triangle|Driefasenmotor: draairichting en ster-driehoek|Three-phase motor: rotation and star-delta"
      desc="Observez le champ tournant, le rotor et les trois enroulements d’un moteur asynchrone. Comparez deux ordres de phases sur un réseau triphasé de 400 V à 50 Hz.|Bekijk het draaiveld, de rotor en drie wikkelingen van een asynchrone motor. Vergelijk twee fasevolgordes op een driefasig net van 400 V bij 50 Hz.|Watch the rotating field, rotor and three windings of an induction motor. Compare two phase sequences on a 400 V, 50 Hz three-phase supply."
      notes={notes}
      sources={[
        [
          'https://productinfo.se.com/tesysgigainstallationguide/tesys-giga-series-giga-contactors-and-giga-thermal-overload-relays-installation-guide/French/TeSys%E2%84%A2%20Giga%20Series%20Giga%20Contactors%20and%20Giga%20Thermal%20Overload%20Relays%20Installation%20Guide_fr_0000736624.xml/%24/PanGu_3ContactorStar-Delta_fr_0000801704',
          'Schneider Electric · démarrage Y-Δ|Schneider Electric · ster-driehoek (FR)|Schneider Electric · star-delta (FR)',
        ],
        [
          'https://fr.electrical-installation.org/frwiki/Moteurs_asynchrones',
          'Guide de l’installation électrique · moteurs|Asynchrone motoren (FR)|Induction motors (FR)',
        ],
      ]}
      related={[
        [
          'types-raccordement-electrique-belgique',
          'Raccordements en Belgique|Aansluitingen in België|Belgian supply types',
        ],
      ]}
    >
      <div className={s.stage}>
        <Tabs
          items={modes}
          value={mode}
          onChange={(i) => {
            stop();
            setMode(i);
          }}
        />
        <div className={s.figure + ' ' + s.motor}>
          <div>
            <b>{reverse ? '↺ L1 · L3 · L2' : '↻ L1 · L2 · L3'}</b>
            <svg viewBox="0 0 240 240" aria-hidden="true">
              <circle
                cx="120"
                cy="120"
                r="104"
                fill="#222"
                stroke="#777"
                strokeWidth="3"
              />
              {Array.from({ length: 12 }, (_, i) => (
                <rect
                  key={i}
                  transform={'rotate(' + i * 30 + ' 120 120)'}
                  x="106"
                  y="22"
                  width="28"
                  height="21"
                  rx="5"
                  fill="#a65e37"
                  stroke="#fac68d"
                />
              ))}
              <g ref={field} opacity={run && !open ? 1 : 0.2}>
                <path
                  d="M48 120a72 72 0 0 1 144 0"
                  stroke="#ffaa00"
                  fill="none"
                  strokeWidth="9"
                />
                <path
                  d="M192 120a72 72 0 0 1 -144 0"
                  stroke="#57baff"
                  fill="none"
                  strokeWidth="9"
                />
                <path d="M120 37l11 21h-22Z" fill="#ffca51" />
              </g>
              <g ref={rotor}>
                <circle
                  cx="120"
                  cy="120"
                  r="57"
                  fill="#484848"
                  stroke="#ddd"
                  strokeWidth="3"
                />
                {[0, 90, 180, 270].map((i) => (
                  <path
                    key={i}
                    transform={'rotate(' + i + ' 120 120)'}
                    d="M108 105L100 79Q132 62 152 91L134 106Z"
                    fill={i ? '#1a1a1a' : '#fff'}
                  />
                ))}
                <circle
                  cx="120"
                  cy="120"
                  r="15"
                  stroke="#aaa"
                  strokeWidth="4"
                />
              </g>
            </svg>
          </div>
          <div>
            <b>{phase}</b>
            <Windings {...{ delta, open, reverse, run }} />
          </div>
        </div>
        <div className={s.controls}>
          <div className={s.row}>
            <button className={s.action} onClick={run ? stop : launch}>
              {run
                ? t('Arrêter', 'Stoppen', 'Stop')
                : t('Démarrer', 'Starten', 'Start')}
            </button>
            <button
              onClick={() => {
                stop();
                rev(!reverse);
              }}
            >
              ⇄ {t('Inverser le sens', 'Richting omkeren', 'Reverse')}
            </button>
            {run && (
              <button onClick={() => freeze(!pause)}>
                {pause
                  ? t('Animer', 'Afspelen', 'Play')
                  : t('Pause', 'Pauze', 'Pause')}
              </button>
            )}
            {run && mode === 2 && step < 2 && (
              <button onClick={advance}>
                {t('Étape suivante', 'Volgende stap', 'Next step')} →
              </button>
            )}
          </div>
          <div className={s.row}>
            {t('Pôles', 'Polen', 'Poles')}{' '}
            {[2, 4, 6].map((v) => (
              <button
                key={v}
                aria-pressed={v === poles}
                onClick={() => {
                  stop();
                  pole(v);
                }}
              >
                {v}
              </button>
            ))}
          </div>
          <div className={s.metrics}>
            <span>
              {t('Enroulement', 'Wikkeling', 'Winding')}
              <b>{open || !run ? '—' : Math.round(values.volts) + ' V'}</b>
            </span>
            <span>
              {t('Champ', 'Veld', 'Field')}
              <b>{values.field} rpm</b>
            </span>
            <span>
              {t('Rotor en régime', 'Rotor op snelheid', 'Steady rotor')}
              <b>≈ {values.rotor} rpm</b>
            </span>
          </div>
          <div aria-live="polite" className={s.readout}>
            <output>
              {run ? phase : t('À l’arrêt', 'Stilstand', 'Stopped')} ·{' '}
              {reverse
                ? t('Sens inverse', 'Omgekeerd', 'Reverse')
                : t('Sens direct', 'Vooruit', 'Forward')}
            </output>
            <p>
              {!run
                ? t(
                    'Démarrez la simulation. Inverser le sens ou changer le nombre de pôles arrête le modèle. Relancez pour comparer.',
                    'Start de simulatie. Bij omkeren of een ander pooltal stopt het model. Start opnieuw om te vergelijken.',
                    'Start the simulation. Reversing or changing pole count stops the model. Restart to compare.',
                  )
                : open
                  ? t(
                      'Étoile ouverte, triangle encore ouvert. Le rotor continue par inertie.',
                      'Ster open, driehoek nog open. De rotor draait door uit traagheid.',
                      'Star is open and delta is still open. The rotor coasts.',
                    )
                  : delta
                    ? t(
                        'Les trois enroulements forment une boucle. Chaque côté reçoit la tension entre phases.',
                        'De wikkelingen vormen een lus. Elke zijde krijgt de lijnspanning.',
                        'The windings form a loop. Each side sees line-to-line voltage.',
                      )
                    : t(
                        'Les trois enroulements partagent un point commun, sans liaison au neutre.',
                        'De drie wikkelingen delen een sterpunt zonder nulleider.',
                        'The windings share a star point without a neutral connection.',
                      )}
            </p>
          </div>
          <p>
            {t(
              'Anneau orange et bleu = champ. Repère blanc = rotor. Animation ralentie, vitesses théoriques à 50 Hz et exemple à 4 % de glissement.',
              'Oranje-blauwe ring = veld. Wit merkteken = rotor. Vertraagd beeld, theoretische snelheden bij 50 Hz en 4% slip als voorbeeld.',
              'Orange and blue ring = field. White mark = rotor. Slow motion, theoretical speeds at 50 Hz with an example of 4% slip.',
            )}
          </p>
        </div>
      </div>
    </Frame>
  );
}
