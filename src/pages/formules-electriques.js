import React, { useState } from 'react';
import { useSim } from '../components/sim/Frame';
import { Page } from '../components/solar/Solar';
import {
  solve,
  readValue,
  expression,
  units,
  labels,
  fields,
} from '../components/solar/formulas.mjs';
import css from './formules.module.css';
const blocks = [
  [
    'puissance',
    'Puissance et courant|Vermogen en stroom|Power and current',
    'Combien d’ampères demande un appareil ? Choisissez I, puis entrez la puissance électrique absorbée, la tension et, en alternatif, le facteur de puissance de la fiche technique. Pour un moteur, la puissance mécanique à l’arbre est une autre grandeur.|Hoeveel stroom vraagt een toestel? Kies I en vul het opgenomen elektrisch vermogen, de spanning en bij wisselstroom de arbeidsfactor in. Asvermogen van een motor is een andere grootheid.|How much current does an appliance draw? Select I, enter electrical input power, voltage and, for AC, the specified power factor. Motor shaft output is a different quantity.',
    [
      [
        'mono',
        'Monophasé|Eenfasig|Single-phase',
        'I',
        { P: 2300, U: 230, PF: 1 },
      ],
      [
        'tri',
        'Triphasé équilibré|Symmetrische driefase|Balanced three-phase',
        'I',
        { P: 11000, U: 400, PF: 1 },
      ],
      ['dc', 'Continu|Gelijkstroom|DC', 'I', { P: 48, U: 24 }],
    ],
    'Exemple en monophasé. Une bouilloire de 2 300 W sous 230 V appelle 10 A si le facteur vaut 1. En triphasé, indiquez la tension entre phases, par exemple 230 ou 400 V selon votre réseau belge.|Eenfasig voorbeeld. Een waterkoker van 2 300 W op 230 V vraagt 10 A bij factor 1. Gebruik bij driefase de lijnspanning, bijvoorbeeld 230 of 400 V naargelang het net.|Single-phase example. A 2,300 W kettle at 230 V draws 10 A at unity power factor. For three-phase, use line-to-line voltage, for example 230 or 400 V depending on the supply.',
  ],
  [
    'ohm',
    'Loi d’Ohm|Wet van Ohm|Ohm’s law',
    'Vous connaissez deux valeurs parmi la tension, la résistance et le courant ? Retrouvez la troisième pour une résistance ohmique. Cette relation seule ne suffit pas pour un moteur.|Ken je twee van de drie waarden spanning, weerstand en stroom? Bereken de derde voor een ohmse weerstand. Dit volstaat niet voor een motor.|Know two of voltage, resistance and current? Find the third for an ohmic resistor. This relationship alone does not model a motor.',
    [['ohm', 'U = R × I', 'I', { U: 24, R: 12 }]],
    'Exemple. Une résistance de 12 Ω sous 24 V laisse passer 2 A. Si la résistance double à tension constante, le courant est divisé par deux.|Een weerstand van 12 Ω bij 24 V voert 2 A. Verdubbel de weerstand bij dezelfde spanning en de stroom halveert.|A 12 Ω resistor at 24 V carries 2 A. Doubling resistance at fixed voltage halves current.',
  ],
  [
    'joule',
    'Effet Joule|Joule-effect|Joule heating',
    'Quelle puissance une résistance dissipe-t-elle en chaleur ? Choisissez la formule selon que vous connaissez le courant ou la tension. La valeur de R doit correspondre à la température de fonctionnement.|Hoeveel warmtevermogen geeft een weerstand af? Kies de formule volgens de bekende stroom of spanning. Gebruik R bij bedrijfstemperatuur.|How much power does a resistor release as heat? Pick the formula based on known current or voltage. Use resistance at operating temperature.',
    [
      ['joule', 'P = R × I²', 'P', { R: 12, I: 2 }],
      ['resist', 'P = U² ÷ R', 'P', { U: 24, R: 12 }],
    ],
    'Exemple. Pour 12 Ω et 2 A, la puissance dissipée vaut 48 W. À résistance fixe, doubler le courant multiplie la chaleur produite par seconde par quatre.|Bij 12 Ω en 2 A is het vermogen 48 W. Bij constante weerstand geeft dubbel zoveel stroom viermaal zoveel warmte per seconde.|At 12 Ω and 2 A, 48 W is dissipated. At fixed resistance, doubling current quadruples heat released per second.',
  ],
  [
    'ac',
    'Puissance apparente et facteur de puissance|Schijnbaar vermogen en arbeidsfactor|Apparent power and power factor',
    'Une fiche indique des VA et des watts ? Le facteur de puissance PF est le rapport P/S. Vous connaissez uniquement volts et ampères ? Utilisez le mode VA. En alternatif, saisissez les valeurs efficaces.|Ken je VA en watt? De arbeidsfactor PF is P/S. Ken je alleen volt en ampère? Kies VA. Gebruik bij wisselstroom effectieve waarden.|Know VA and watts? Power factor PF is P/S. Only know volts and amps? Choose VA. Use RMS values for AC.',
    [
      ['ac', 'P = S × PF', 'PF', { S: 2000, P: 1600 }],
      ['apparent', 'VA · 1~', 'S', { U: 230, I: 10 }],
      ['apparent3', 'VA · 3~', 'S', { U: 400, I: 16 }],
    ],
    'Exemple. 1 600 W divisés par 2 000 VA donnent 0,8. PF correspond à cos φ en régime sinusoïdal. Le mode 3~ suppose une charge équilibrée et une tension entre phases.|1 600 W gedeeld door 2 000 VA geeft 0,8. Bij sinusvormige signalen is PF gelijk aan cos φ. 3~ veronderstelt symmetrische belasting en lijnspanning.|1,600 W divided by 2,000 VA gives 0.8. PF equals cos φ for sinusoidal waveforms. 3~ assumes balanced loads and line-to-line voltage.',
  ],
  [
    'energie',
    'Consommation et durée|Verbruik en duur|Energy and time',
    'Combien de kWh utilisez-vous réellement ? Entrez la puissance moyenne pendant la marche et la durée effective. Vous pouvez aussi retrouver le temps de marche à partir de l’énergie mesurée.|Hoeveel kWh verbruik je? Geef het gemiddelde vermogen tijdens gebruik en de werkelijke duur in. Of bereken de gebruiksduur uit de gemeten energie.|How many kWh do you use? Enter average running power and actual run time, or recover run time from measured energy.',
    [['energie', 'E = P × t', 'E', { P: 2000, t: 0.5 }]],
    'Exemple. Un radiateur de 2 kW qui chauffe 30 minutes consomme 1 kWh. Un thermostat peut couper la chauffe pendant une partie du temps.|Een verwarming van 2 kW die 30 minuten verwarmt verbruikt 1 kWh. De thermostaat kan tussendoor uitschakelen.|A 2 kW heater running for 30 minutes uses 1 kWh. A thermostat may switch heating off for part of the time.',
  ],
  [
    'cout',
    'Coût d’utilisation|Gebruikskosten|Running cost',
    'Que coûte cette consommation ? Indiquez le tarif variable de votre contrat. Un budget connu permet aussi de calculer les kWh correspondants.|Wat kost dit verbruik? Gebruik het variabele tarief van je contract. Bereken desgewenst het aantal kWh voor een budget.|What does this usage cost? Enter the variable rate from your contract, or find the kWh that fit a given budget.',
    [['cout', 'C = E × T', 'C', { E: 100, T: 0.3 }]],
    'Exemple fictif. À 0,30 €/kWh, 100 kWh coûtent 30 € hors frais fixes. Avec plusieurs tarifs, calculez chaque plage séparément puis additionnez les coûts.|Fictief voorbeeld. Tegen € 0,30/kWh kost 100 kWh € 30 exclusief vaste kosten. Bereken elk tarief afzonderlijk en tel de bedragen op.|Illustrative rate. At €0.30/kWh, 100 kWh cost €30 before fixed fees. For multiple rates calculate each period separately and add the costs.',
  ],
];
const base = (k) => Object.keys(units[k])[0];
const initial = ([id, , target, data]) => ({
  id,
  target,
  data: Object.fromEntries(
    Object.entries(data).map(([k, v]) => [k, String(v)]),
  ),
  u: Object.fromEntries(fields(id).map((k) => [k, base(k)])),
});
function Calculator({ block, index, transfer, fromEnergy }) {
  const [slug, name, why, modes, example] = block;
  const { tr, t } = useSim();
  const [state, set] = useState(() => initial(modes[0]));
  React.useEffect(() => {
    if (fromEnergy)
      set((x) => ({
        ...x,
        target: 'C',
        data: { E: fromEnergy.value, T: x.target === 'T' ? '' : x.data.T },
        u: { ...x.u, E: 'kWh' },
      }));
  }, [fromEnergy]);
  const { id, target, data, u } = state;
  const keys = fields(id),
    inputs = keys.filter((k) => k !== target);
  const values = Object.fromEntries(
    inputs.map((k) => [k, readValue(k, data[k] ?? '', u[k])]),
  );
  const solution = solve(id, target, values);
  const fmt = (n) =>
    n.toLocaleString(t('fr-BE', 'nl-BE', 'en-GB'), {
      maximumSignificantDigits: 7,
    });
  const changeTarget = (k) => {
    if (k === target) return;
    const prior = solution.error
      ? ''
      : String(
          Number((solution.result / units[target][u[target]]).toPrecision(12)),
        );
    set({ ...state, target: k, data: { ...data, [target]: prior } });
  };
  const label = (k) =>
    k === 'U' && ['tri', 'apparent3'].includes(id)
      ? t('Tension entre phases', 'Lijnspanning', 'Line-to-line voltage')
      : tr(labels[k]);
  const unit = (k) =>
    Object.keys(units[k]).length === 1 ? (
      <b>{k === 'PF' ? '0 – 1' : u[k]}</b>
    ) : (
      <select
        aria-label={t('Unité de ', 'Eenheid van ', 'Unit of ') + label(k)}
        value={u[k]}
        onChange={(e) => set({ ...state, u: { ...u, [k]: e.target.value } })}
      >
        {Object.keys(units[k]).map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
    );
  const result = solution.result / units[target][u[target]];
  const fail =
    solution.error === 'zero'
      ? t(
          'Division par zéro impossible. Vérifiez les données.',
          'Delen door nul kan niet. Controleer de gegevens.',
          'Cannot divide by zero. Check inputs.',
        )
      : solution.error === 'range'
        ? t(
            'Données incompatibles. Vérifiez les unités et le facteur de puissance.',
            'Onverenigbare waarden. Controleer eenheden en arbeidsfactor.',
            'Inconsistent values. Check units and power factor.',
          )
        : inputs.includes('PF') && !Number.isFinite(values.PF)
          ? t(
              'Le facteur doit être compris entre 0 et 1.',
              'De factor ligt tussen 0 en 1.',
              'Enter a power factor from 0 to 1.',
            )
          : t(
              'Complétez les valeurs connues avec des nombres positifs ou nuls.',
              'Vul de bekende waarden in met niet-negatieve getallen.',
              'Complete the known values with nonnegative numbers.',
            );
  return (
    <section id={slug} className={css.tool}>
      <h2>
        <small>0{index + 1}</small>
        {tr(name)}
      </h2>
      <p>{tr(why)}</p>
      {modes.length > 1 && (
        <div className={css.tabs}>
          {modes.map((m) => (
            <button
              key={m[0]}
              aria-pressed={id === m[0]}
              onClick={() => {
                if (id !== m[0]) set(initial(m));
              }}
            >
              {m[1].includes('|') ? tr(m[1]) : m[1]}
            </button>
          ))}
        </div>
      )}
      <div className={css.grid}>
        <div>
          <label htmlFor={'goal-' + id}>
            {t('Je cherche', 'Ik zoek', 'Find')}
          </label>
          <select
            id={'goal-' + id}
            value={target}
            onChange={(e) => changeTarget(e.target.value)}
          >
            {keys.map((k) => (
              <option key={k} value={k}>
                {label(k)} · {k}
              </option>
            ))}
          </select>
          {inputs.map((k) => (
            <div key={k}>
              <label htmlFor={id + k}>
                {label(k)} · {k}
              </label>
              <div className={css.entry}>
                <input
                  id={id + k}
                  type="text"
                  inputMode="decimal"
                  maxLength={16}
                  autoComplete="off"
                  aria-invalid={!Number.isFinite(values[k])}
                  value={data[k] ?? ''}
                  onChange={(e) =>
                    set({ ...state, data: { ...data, [k]: e.target.value } })
                  }
                />
                {unit(k)}
              </div>
            </div>
          ))}
          <div className={css.tabs}>
            <button
              onClick={() => set(initial(modes.find((m) => m[0] === id)))}
            >
              {t(
                'Reprendre l’exemple',
                'Voorbeeld herstellen',
                'Reset example',
              )}
            </button>
            <button onClick={() => set({ ...state, data: {} })}>
              {t('Vider', 'Wissen', 'Clear')}
            </button>
          </div>
        </div>
        <div className={css.result}>
          <span>{label(target)}</span>
          <div className={css.entry}>
            <output aria-live="polite">
              {solution.error ? '—' : fmt(result)}
            </output>
            {target !== 'PF' && unit(target)}
          </div>
          {solution.error ? (
            <p role="status">{fail}</p>
          ) : (
            <>
              <b>
                {target} = {expression(solution, (x) => x)}
              </b>
              <p>
                {expression(solution, (k) => fmt(values[k]))} ≈{' '}
                {fmt(solution.result)} {target === 'PF' ? '' : base(target)}
              </p>
              {inputs.some((k) => u[k] !== base(k)) && (
                <p>
                  {inputs
                    .filter((k) => u[k] !== base(k))
                    .map(
                      (k) =>
                        data[k] +
                        ' ' +
                        u[k] +
                        ' = ' +
                        fmt(values[k]) +
                        ' ' +
                        base(k),
                    )
                    .join(' · ')}
                </p>
              )}
              {target === 'PF' && <p>≈ {fmt(result * 100)} %</p>}
              {target === 'E' && slug === 'energie' && (
                <button onClick={() => transfer(solution.result)}>
                  {t('Calculer le coût', 'Bereken de kosten', 'Calculate cost')}{' '}
                  →
                </button>
              )}
            </>
          )}
        </div>
      </div>
      <p className={css.tip}>{tr(example)}</p>
    </section>
  );
}
export default function Formulas() {
  const { t, tr } = useSim();
  const [cost, setCost] = useState(null);
  function transfer(v) {
    setCost({ value: String(+v.toPrecision(10)) });
    document.getElementById('cout').scrollIntoView({ block: 'start' });
  }
  return (
    <Page
      id={3}
      title="Calculateur de formules électriques|Elektrische formules berekenen|Electrical formula calculator"
      desc="Choisissez la grandeur à calculer et entrez les valeurs connues. Le résultat et les étapes s’affichent à chaque modification. Utilisez le point ou la virgule pour les décimales.|Kies wat je zoekt en vul de bekende waarden in. Resultaat en berekening veranderen meteen. Gebruik een punt of komma voor decimalen.|Choose the unknown and enter the values you have. Results and steps update instantly. Use a decimal comma or point."
      sources={[
        [
          'https://fr.electrical-installation.org/frwiki/Puissance_absorb%C3%A9e_Pa_%28kVA%29',
          'Guide de l’installation électrique · kVA',
        ],
        [
          'https://fr.electrical-installation.org/frwiki/Moteurs_asynchrones',
          'Guide de l’installation électrique · AC',
        ],
      ]}
      notes={[
        [
          'limites',
          'Comment interpréter le résultat ?|Hoe lees je het resultaat?|How to interpret results',
          'Les calculs supposent des valeurs constantes ou moyennes adaptées. Ils ne déterminent ni le calibre des protections ni la section d’un câble. Utilisez des données documentées et évitez toute mesure sous tension.|De berekeningen gebruiken constante of passende gemiddelde waarden. Ze bepalen geen beveiliging of kabeldoorsnede. Gebruik gedocumenteerde gegevens en vermijd metingen onder spanning.|Calculations assume steady values or suitable averages. They do not size cables or protective devices. Use documented data and avoid live measurements.',
        ],
      ]}
    >
      <nav className={css.jump} aria-label={t('Choisir une formule','Formule kiezen','Choose a formula','Formel wählen')}>
        {blocks.map(([id, name]) => (
          <a key={id} href={'#' + id}>
            {tr(name)}
          </a>
        ))}
      </nav>
      {blocks.map((block, i) => (
        <Calculator
          key={block[0]}
          block={block}
          index={i}
          transfer={transfer}
          fromEnergy={block[0] === 'cout' ? cost : null}
        />
      ))}
    </Page>
  );
}
