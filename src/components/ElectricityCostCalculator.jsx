import React, {useId, useState} from 'react';
import {estimateAnnual, deltaAnnual} from './electricityCostMath.mjs';
import styles from './ElectricityCostCalculator.module.css';

const COPY = {
  fr: {
    locale: 'fr-BE',
    title: 'Quel appareil coûte le plus à l’année ?',
    intro: 'Comparez deux appareils ou deux scénarios à partir de leur puissance électrique.',
    rate: 'Prix variable TVAC du kWh (€)', rates: 'Prix d’exemple, pas des offres',
    rateHelp: 'Indiquez le prix du kWh qui varie avec votre consommation, en incluant les coûts variables du réseau, taxes et TVA applicables. Excluez les frais fixes.',
    device: ['Appareil A', 'Appareil B'], preset: ['Exemple : spot LED', 'Exemple : spot halogène'],
    fields: ['Puissance d’un appareil (W)', 'Nombre d’appareils', 'Heures par jour', 'Jours par an'],
    invalid: 'Vérifiez les valeurs : watts et prix positifs ou nuls, nombre entier au moins égal à 1, 0 à 24 heures par jour et 0 à 365 jours par an (entier).',
    result: 'Résultat annuel', energy: 'Énergie par an', cost: 'Coût variable par an',
    delta: 'Écart annuel entre les deux', more: label => label + ' coûte plus cher à l’usage.',
    same: 'Même coût à l’usage pour ce prix.', year: 'an',
    method: 'kWh/an = W × nombre × heures/jour × jours/an ÷ 1 000. Le coût correspond aux kWh multipliés par le prix variable. Hors achat, frais fixes, éventuels frais de pointe et consommation en veille : si la puissance varie, utilisez une mesure représentative.',
    reset: 'Rétablir l’exemple',
  },
  nl: {
    locale: 'nl-BE',
    title: 'Welk toestel kost meer per jaar?',
    intro: 'Vergelijk twee toestellen of gebruiksscenario’s op basis van hun elektrisch vermogen.',
    rate: 'Variabele prijs per kWh, incl. btw (€)', rates: 'Voorbeeldprijzen, geen aanbiedingen',
    rateHelp: 'Vul de kWh-prijs in die met je verbruik mee verandert, inclusief variabele netkosten, toepasselijke heffingen en btw. Laat vaste kosten weg.',
    device: ['Toestel A', 'Toestel B'], preset: ['Voorbeeld: ledspot', 'Voorbeeld: halogeenspot'],
    fields: ['Vermogen per toestel (W)', 'Aantal toestellen', 'Uren per dag', 'Dagen per jaar'],
    invalid: 'Controleer de waarden: minstens 0 voor vermogen en prijs, een geheel aantal toestellen vanaf 1, 0 tot 24 uur per dag en 0 tot 365 hele dagen per jaar.',
    result: 'Uitkomst per jaar', energy: 'Energie per jaar', cost: 'Variabele kosten per jaar',
    delta: 'Jaarlijks verschil tussen beide', more: label => label + ' kost meer in gebruik.',
    same: 'De gebruikskosten zijn gelijk bij deze prijs.', year: 'jaar',
    method: 'kWh/jaar = W × aantal × uren/dag × dagen/jaar ÷ 1.000. Vermenigvuldig de kWh met de variabele prijs voor de kosten. Exclusief aankoopprijs, vaste kosten, eventuele piekkosten en sluimerverbruik. Gebruik bij wisselend vermogen een representatieve meting.',
    reset: 'Voorbeeld herstellen',
  },
  en: {
    locale: 'en-BE',
    title: 'Which appliance costs more to run each year?',
    intro: 'Compare two appliances or usage scenarios based on electrical power.',
    rate: 'Variable price per kWh, incl. VAT (€)', rates: 'Example prices, not offers',
    rateHelp: 'Enter the per-kWh price that varies with consumption, including variable network charges, applicable taxes and VAT. Leave out fixed fees.',
    device: ['Appliance A', 'Appliance B'], preset: ['Example: LED spotlight', 'Example: halogen spotlight'],
    fields: ['Power per appliance (W)', 'Number of appliances', 'Hours per day', 'Days per year'],
    invalid: 'Check the values: non-negative power and price; at least one whole appliance; 0–24 hours per day; 0–365 whole days per year.',
    result: 'Annual result', energy: 'Energy per year', cost: 'Variable running cost per year',
    delta: 'Annual difference between the two', more: label => label + ' costs more to run.',
    same: 'Same running cost at this price.', year: 'year',
    method: 'kWh/year = W × quantity × hours/day × days/year ÷ 1,000. Multiply kWh by the variable price to get the cost. Excludes purchase cost, fixed fees, any peak charges and standby use. If power varies, use a representative measurement.',
    reset: 'Reset example',
  },
};

const RATE_PRESETS = ['0.25', '0.35', '0.45'];
const FIELDS = ['watts', 'count', 'hours', 'days'];
const initialDevice = watts => ({watts, count: '1', hours: '3', days: '365'});
const initial = () => ({rate: '0.35', devices: [initialDevice('5'), initialDevice('35')]});

export default function ElectricityCostCalculator({language = 'fr'}) {
  const copy = COPY[language] || COPY.fr;
  const id = useId();
  const [values, setValues] = useState(initial);
  const localRate = new Intl.NumberFormat(copy.locale, {style: 'currency', currency: 'EUR'});
  const energyFmt = new Intl.NumberFormat(copy.locale, {minimumFractionDigits: 2, maximumFractionDigits: 3});
  const computed = values.devices.map(device => estimateAnnual(device, values.rate));
  const delta = deltaAnnual(computed[0], computed[1]);
  const changeRate = rate => setValues(prev => ({...prev, rate}));
  const changeDevice = (index, key, value) => setValues(prev => ({
    ...prev,
    devices: prev.devices.map((device, i) => i === index ? {...device, [key]: value} : device),
  }));
  function input(idSuffix, label, value, onChange, integer = false, hint) {
    const inputId = id + idSuffix;
    return (
      <label htmlFor={inputId} className={styles.label}>
        <span>{label}</span>
        <input id={inputId} type="text" inputMode={integer ? 'numeric' : 'decimal'} maxLength={14}
          value={value} onChange={event => onChange(event.target.value)} aria-describedby={hint} />
      </label>
    );
  }
  return (
    <section className={styles.calculator} aria-labelledby={id + 'title'}>
      <h3 id={id + 'title'}>{copy.title}</h3>
      <p>{copy.intro}</p>
      <div className={styles.rate}>
        {input('rate', copy.rate, values.rate, changeRate, false, id + 'help')}
        <div>
          <div className={styles.caption}>{copy.rates}</div>
          <div className={styles.actions}>
            {RATE_PRESETS.map(rate => (
              <button type="button" key={rate} aria-pressed={Number(values.rate.replace(',', '.')) === Number(rate)}
                onClick={() => changeRate(rate)}>{localRate.format(Number(rate))}/kWh</button>
            ))}
          </div>
        </div>
      </div>
      <p id={id + 'help'} className={styles.caption}>{copy.rateHelp}</p>
      <div className={styles.devices}>
        {values.devices.map((device, index) => (
          <fieldset className={styles.card} key={index}>
            <legend>{copy.device[index]}</legend>
            <p className={styles.caption}>{copy.preset[index]}</p>
            <div className={styles.fields}>
              {FIELDS.map((key, i) => (
                <React.Fragment key={key}>
                  {input(index + key, copy.fields[i], device[key],
                    value => changeDevice(index, key, value), key === 'count' || key === 'days')}
                </React.Fragment>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className={styles.results} aria-live="polite" aria-atomic="true">
        {delta ? (
          <>
            <h4>{copy.result}</h4>
            <div className={styles.devices}>
              {computed.map((answer, index) => (
                <dl className={styles.resultCard} key={index}>
                  <dt><strong>{copy.device[index]}</strong></dt>
                  <dd>{copy.energy}: <strong>{energyFmt.format(answer.kwh)} kWh</strong></dd>
                  <dd>{copy.cost}: <strong>{localRate.format(answer.cost)}</strong></dd>
                </dl>
              ))}
            </div>
            <p className={styles.delta}>
              {copy.delta}: <strong>{energyFmt.format(delta.kwh)} kWh</strong> · <strong>{localRate.format(delta.cost)}/{copy.year}</strong>.{' '}
              {delta.more < 0 ? copy.same : copy.more(copy.device[delta.more])}
            </p>
          </>
        ) : <p>{copy.invalid}</p>}
      </div>
      <p className={styles.caption}>{copy.method}</p>
      <button type="button" className={styles.reset} onClick={() => setValues(initial())}>{copy.reset}</button>
    </section>
  );
}
