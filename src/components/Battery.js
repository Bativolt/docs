import React, { useState } from 'react';
import { useText } from './atlas';
import s from './energy.module.css';
export default function Battery() {
  const { t, lang } = useText();
  const [energy, setEnergy] = useState(5),
    [load, setLoad] = useState(500);
  const hours = ((energy * 1000) / load).toLocaleString(lang, {
    maximumFractionDigits: 2,
  });
  return (
    <section className={s.box} id="batterie">
      <h2>
        {t(
          'Quelle autonomie pour ma batterie domestique ?',
          'Hoelang gaat mijn thuisbatterij mee?',
          'How long will my home battery last?',
        )}
      </h2>
      <p>
        {t(
          'Divisez l’énergie disponible à la sortie de l’onduleur, après réserve et pertes, par la puissance moyenne consommée.',
          'Deel de beschikbare energie aan de uitgang van de omvormer na reserve en verliezen door het gemiddelde verbruik in kW.',
          'Divide energy available at the inverter output after losses and reserve by average load in kW.',
        )}
      </p>
      <label>
        {t('Énergie disponible', 'Beschikbare energie', 'Available energy')} ·{' '}
        {energy} kWh
        <input
          style={{ width: '100%' }}
          type="range"
          value={energy}
          min="0.5"
          max="40"
          step="0.5"
          onChange={(e) => setEnergy(+e.target.value)}
        />
      </label>
      <label>
        {t('Puissance moyenne', 'Gemiddeld vermogen', 'Average load')} · {load}{' '}
        W
        <input
          style={{ width: '100%' }}
          type="range"
          value={load}
          min="50"
          max="5000"
          step="50"
          onChange={(e) => setLoad(+e.target.value)}
        />
      </label>
      <output style={{ fontSize: '1.5rem', fontWeight: 700 }}>
        {energy} kWh ÷ {load / 1000} kW ≈ {hours} h
      </output>
      <p>
        {t(
          'Estimation à charge constante, sans recharge. Elle ne garantit ni la puissance de pointe ni le fonctionnement en cas de coupure.',
          'Raming bij constante belasting zonder bijladen. Piekvermogen en werking bij stroomuitval zijn niet gegarandeerd.',
          'Estimate at constant load without recharging. Peak power and backup operation during an outage are not guaranteed.',
        )}
      </p>
    </section>
  );
}
