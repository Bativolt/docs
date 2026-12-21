import React, { useState, useId } from 'react';
import Link from '@docusaurus/Link';
import { useText } from './atlas';
import { hobTool, hobCaps, hobModes, hobEstimate } from './hob.mjs';
import s from './energy.module.css';
import h from './hob.module.css';

export default function HobCalculator() {
  const { t, lang, prefix } = useText();
  const [mode, setMode] = useState('unknown');
  const [values, setValues] = useState({ '1N': [''], '2N': ['', ''], '3N': ['', '', ''] });
  const [size, setSize] = useState('');
  const hint = useId();
  const phases = hobModes[mode];
  const result = phases ? hobEstimate(mode, values[mode]) : null;
  const cap = hobCaps[size];
  const fmt = (n) => new Intl.NumberFormat(lang + '-BE', { maximumFractionDigits: 1 }).format(n);
  const txt = (value) => t(...value.split('|'));
  return (
    <section className={s.box} id="taque" data-calc="taque">
      <h2>{txt(hobTool[1])}</h2>
      <p>{t('Estimez la puissance et le courant, sans choisir automatiquement le câble ni la protection. Utilisez uniquement un mode autorisé par la notice de votre référence et confirmé pour votre réseau.', 'Schat vermogen en stroom, zonder automatisch kabel of beveiliging te kiezen. Gebruik alleen een aansluitwijze uit de handleiding van uw model die voor uw net bevestigd is.', 'Estimate power and current, not cable size or protection. Only use a mode specified for your exact model and confirmed for your supply.')}</p>
      <label className={h.label}>
        {t('Mode confirmé selon la notice', 'Aansluitwijze volgens handleiding', 'Mode confirmed from the manual')}
        <select name="hob-mode" value={mode} onChange={(e) => setMode(e.target.value)}>
          <option value="unknown">{t('Réseau / mode inconnu', 'Net / aansluitwijze onbekend', 'Unknown supply / mode')}</option>
          <option value="1N">{t('230 V 1N~ (phase + neutre)', '230 V 1N~ (fase + nul)', '230 V 1N~ (line + neutral)')}</option>
          <option value="2N">{t('3×400 V + N, appareil en 2N~', '3×400 V + N, toestel op 2N~', '3×400 V + N supply, appliance on 2N~')}</option>
          <option value="3N">{t('3×400 V + N, appareil en 3N~', '3×400 V + N, toestel op 3N~', '3×400 V + N supply, appliance on 3N~')}</option>
          <option value="noN">{t('3×230 V sans neutre', '3×230 V zonder nul', '3×230 V without neutral')}</option>
        </select>
      </label>
      {phases ? (
        <>
          <p id={hint}>{phases === 1
            ? t('Entrez la puissance totale absorbée en W (ou un plafond total prévu et confirmé par le fabricant). 7 200 W est un exemple.', 'Voer het totale opgenomen vermogen in W in (of een door de fabrikant bevestigde begrenzing). 7 200 W is een voorbeeld.', 'Enter total rated input in W (or a confirmed manufacturer power cap). 7,200 W is an example.')
            : t('Entrez la puissance simultanée disponible par branche d’après la documentation du modèle. Si seule la puissance totale est connue, ne la divisez pas par le nombre de phases.', 'Voer het gelijktijdige vermogen per tak volgens de documentatie in. Deel een totaal zonder takgegevens niet door het aantal fasen.', 'Enter the documented simultaneous power per branch. If only total power is known, do not divide it by the number of lines.')}</p>
          <div className={h.fields}>
            {Array.from({ length: phases }, (_, i) => (
              <label key={mode + i} className={h.label}>
                {phases === 1 ? t('Puissance totale (W)', 'Totaal vermogen (W)', 'Total power (W)') : t('Branche L', 'Tak L', 'Branch L') + (i + 1) + '–N (W)'}
                <input name={'hob-w-' + i} type="text" inputMode="decimal" aria-describedby={hint}
                  value={values[mode][i]}
                  onChange={(e) => setValues({ ...values, [mode]: values[mode].map((v, j) => j === i ? e.target.value : v) })} />
              </label>
            ))}
          </div>
          <label className={h.label}>
            {t('Section connue, à comparer au tableau (facultatif)', 'Bekende doorsnede, te vergelijken met de tabel (optioneel)', 'Known cross-section, to compare against the table (optional)')}
            <select name="hob-size" value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="">{t('Non renseignée', 'Niet ingevuld', 'Not entered')}</option>
              {['1.5', '2.5', '4', '6', '10'].map((v) =>
                <option key={v} value={v}>{fmt(Number(v))} mm²</option>)}
            </select>
          </label>
          <div className={h.result} aria-live="polite" aria-atomic="true">
            {result ? (
              <>
                <p data-hob-total><strong>{fmt(result.total / 1000)} kW</strong> · {t('total saisi', 'ingevoerd totaal', 'entered total')}</p>
                <ul>
                  {result.phases.map((v, i) => (
                    <li key={i} data-hob-amps={i}>L{phases > 1 ? i + 1 : ''} : <strong>≈ {fmt(v)} A</strong></li>
                  ))}
                </ul>
                <p>{phases === 1
                  ? t('En 1N~, le neutre porte le même courant que la phase dans ce circuit.', 'Bij 1N~ voeren fase en nul in deze kring dezelfde stroom.', 'In this 1N~ circuit the neutral carries the same current as the line.')
                  : t('Ce calcul ne donne pas le courant du neutre partagé : addition et division simples ne conviennent pas. Déséquilibre, déphasage et harmoniques sont à vérifier.', 'De stroom door de gedeelde nul wordt niet berekend: eenvoudig optellen of delen klopt niet. Controleer onbalans, faseverschillen en harmonischen.', 'Shared-neutral current is not calculated: a simple sum or division is not valid. Check imbalance, phase differences and harmonics.')}</p>
              </>
            ) : <p>{t('Pas d’estimation : renseignez tous les W documentés. Total entre 0 et 25 000 W, strictement positif.', 'Geen schatting: vul alle gedocumenteerde waarden in. Totaal meer dan 0 en hoogstens 25 000 W.', 'No estimate: enter all documented values. Total must be above 0 and no more than 25,000 W.')}</p>}
            {cap && <p data-hob-cap>{t('Plafonds domestiques du tableau 4.11 : fusible', 'Huishoudelijke maxima volgens tabel 4.11: smeltveiligheid', 'Domestic Table 4.11 ceilings: fuse')} {cap[0]} A · {t('disjoncteur', 'automaat', 'circuit breaker')} {cap[1]} A.
              {result && result.highest > cap[1] ? ' ' + t('Le courant estimé dépasse même le plafond du disjoncteur de cette section.', 'De geschatte stroom overschrijdt zelfs het automaatmaximum voor deze doorsnede.', 'The estimate exceeds even the breaker ceiling for this section.') : ''}
            </p>}
          </div>
          <p>{t('Approximation à 230 V phase–neutre et facteur de puissance 1 : I ≈ P/230 sur chaque branche. La notice, ses intensités et le comportement en service priment. Même sous un plafond, il faut encore valider le circuit réel.', 'Benadering bij 230 V fase–nul en arbeidsfactor 1: I ≈ P/230 per tak. Handleiding, nominale stromen en gedrag tijdens gebruik gaan voor. Onder een plafond is de werkelijke kring niet automatisch geschikt.', 'Approximation at 230 V line-to-neutral and power factor 1: I ≈ P/230 per branch. Follow the manual, its current ratings and real operating behaviour. Being below a ceiling does not validate the circuit.')}</p>
        </>
      ) : (
        <p className={h.result} role="status">
          {mode === 'noN'
            ? t('Aucun courant calculé. En 3×230 V sans neutre, les 230 V sont entre phases. Une indication 400 V 2N~/3N~ ou 230 V 1N~ ne prouve pas la compatibilité. Confirmez-la pour ce modèle et ce réseau avant tout raccordement.', 'Geen stroom berekend. Bij 3×230 V zonder nul staat 230 V tussen fasen. Een aanduiding 400 V 2N~/3N~ of 230 V 1N~ bewijst geen compatibiliteit. Laat die voor dit model en net controleren.', 'No current calculated. A 3×230 V supply without neutral has 230 V between lines. A 400 V 2N~/3N~ or 230 V 1N~ marking does not establish compatibility. Have the model and supply checked before connecting.')
            : t('Aucun courant calculé sans réseau et mode confirmés. Faites identifier l’alimentation et vérifiez la notice du modèle.', 'Geen stroom berekend zonder bevestigd net en aansluitwijze. Laat de voeding identificeren en controleer de handleiding.', 'No current calculated without a confirmed supply and mode. Have the supply identified and check the model’s manual.')}
        </p>
      )}
      <p><Link to={prefix + '/taque-electrique-raccordement-belgique'}>
        {t('Fiche : circuit dédié, 30 mA, sections et contrôle RGIE', 'Fiche: aparte kring, 30 mA, doorsneden en AREI-keuring', 'Guide: dedicated circuit, 30 mA, cable sizes and Belgian inspection')}
      </Link></p>
    </section>
  );
}
