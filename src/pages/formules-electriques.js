import React, { useState } from 'react';
import { useSim } from '../components/sim/Frame';
import { Page, Slider } from '../components/solar/Solar';
import { watts } from '../components/solar/math.mjs';
import s from '../components/solar/solar.module.css';
export default function Formulas() {
  const { t, tr } = useSim(),
    [mode, pick] = useState(1),
    [amps, current] = useState(10),
    [v, volt] = useState(230),
    [factor, set] = useState(0.9),
    [hours, time] = useState(2);
  const p = watts(v, amps, mode ? factor : 1, mode === 2 ? 3 : 1);
  return (
    <Page
      id={3}
      title="Formules électriques : volts, ampères, watts et kWh|Elektrische formules: volt, ampère, watt en kWh|Electrical formulas: volts, amps, watts and kWh"
      desc="Calculez la puissance active et l’énergie à courant constant en continu ou en alternatif mono et triphasé équilibré.|Bereken actief vermogen en energie bij constante belasting voor gelijkstroom, eenfasig en symmetrisch driefasig.|Estimate active power and energy at a constant load on DC, single-phase or balanced three-phase supplies."
      sources={[
        [
          'https://fr.electrical-installation.org/frwiki/Moteurs_asynchrones',
          'Guide de l’installation électrique · AC',
        ],
      ]}
      notes={[
        [
          'ohm',
          'Loi d’Ohm · U = R × I|Wet van Ohm · U = R × I|Ohm’s law · U = R × I',
          'Pour une résistance idéale de 12 Ω sous 24 V, I = 24 / 12 = 2 A. La puissance vaut 48 W. Ce rapport simple ne modélise pas un moteur.|Bij 24 V over een ideale weerstand van 12 Ω is I = 2 A en P = 48 W. Dit is geen motormodel.|An ideal 12 Ω resistor at 24 V draws 2 A and uses 48 W. This simple relationship does not model a motor.',
        ],
        [
          'ac',
          'Facteur de puissance|Arbeidsfactor|Power factor',
          'En alternatif, utilisez les valeurs efficaces. La puissance active en W est la puissance apparente en VA multipliée par le facteur de puissance. Celui-ci vaut cos φ en régime sinusoïdal. En triphasé équilibré, utilisez la tension entre phases et le courant de ligne.|Gebruik effectieve waarden. Actief vermogen in W is schijnbaar vermogen in VA maal de arbeidsfactor. Bij sinusoïdale signalen is dat cos φ. Gebruik bij symmetrische driefase de lijnspanning en lijnstroom.|Use RMS values. Active power in W equals apparent power in VA times power factor. For sinusoidal signals this is cos φ. For balanced three-phase supply use line-to-line voltage and line current.',
        ],
        [
          'energie',
          'Énergie · E = P × t|Energie · E = P × t|Energy · E = P × t',
          'Un appareil de 2 kW à pleine puissance pendant 30 minutes consomme 1 kWh. Un thermostat réduit le temps effectif. Ce calcul ne dimensionne ni les câbles ni les protections.|Een toestel van 2 kW op vol vermogen gedurende 30 minuten gebruikt 1 kWh. Een thermostaat verkort de actieve tijd. Niet voor kabel- of beveiligingskeuze.|A 2 kW appliance at full power for 30 minutes uses 1 kWh. A thermostat reduces actual run time. This does not size cables or protection.',
        ],
      ]}
    >
      <div className={s.stage}>
        <div className={s.choices}>
          {['DC', 'AC · 1~', 'AC · 3~'].map((x, i) => (
            <button
              key={x}
              aria-pressed={i === mode}
              onClick={() => {
                pick(i);
                volt([24, 230, 400][i]);
              }}
            >
              {x}
            </button>
          ))}
        </div>
        <div className={s.grid}>
          <div>
            <Slider
              label={
                mode === 2
                  ? t('Tension entre phases', 'Lijnspanning', 'Line voltage')
                  : t('Tension', 'Spanning', 'Voltage')
              }
              min={1}
              max={690}
              value={v}
              set={volt}
              unit="V"
            />
            <Slider
              label={t('Courant', 'Stroom', 'Current')}
              min={0}
              max={100}
              step={0.1}
              value={amps}
              set={current}
              unit="A"
            />
            {mode !== 0 && (
              <Slider
                label={t(
                  'Facteur de puissance',
                  'Arbeidsfactor',
                  'Power factor',
                )}
                value={factor}
                set={set}
                min={0}
                max={1}
                step={0.01}
              />
            )}
            <Slider
              label={t('Durée', 'Duur', 'Duration')}
              min={0}
              max={24}
              step={0.25}
              value={hours}
              set={time}
              unit="h"
            />
          </div>
          <div>
            P = {mode === 2 ? '√3 × ' : ''}U × I {mode ? '× PF' : ''}
            <output>{p.toFixed(1)} W</output>E = P × t
            <output>{((p * hours) / 1000).toFixed(3)} kWh</output>
          </div>
        </div>
      </div>
    </Page>
  );
}
