import React, { useState } from 'react';
import { useText } from './atlas';
import data from './pvgis-history.json';
import { historicalPower, historicalScenarios, historicalSeries } from './pvgis-history.mjs';
import h from './pvgis-history.module.css';

const pvgis = 'https://joint-research-centre.ec.europa.eu/photovoltaic-geographical-information-system-pvgis_en';
const manual = 'https://joint-research-centre.ec.europa.eu/photovoltaic-geographical-information-system-pvgis/using-pvgis-5/pvgis-5-user-manual_en';
const irm = 'https://regclim.meteo.be/resources/climatology/pdf/bilan_climatique_annuel_2025.pdf#page=8';
const cardId = 'pv-history';

export default function PvHistory() {
  const { t, lang } = useText();
  const [scenario, select] = useState('south'), [raw, setPower] = useState('');
  const start = "pv-history-title", kwp = historicalPower(raw);
  const { annual, min, max, median } = historicalSeries(data.rows, scenario, kwp);
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 0 });
  const f = (n) => number.format(n);
  const specificUnit = t('kWh/kWc', 'kWh/kWp', 'kWh/kWp', 'kWh/kWp');
  const names = [t('Sud (0°)', 'Zuid (0°)', 'South (0°)', "Süd (0°)"),t('Est (−90°)', 'Oost (−90°)', 'East (−90°)', "Ost (−90°)"),t('Ouest (+90°)', 'West (+90°)', 'West (+90°)', "West (+90°)"),t('Est / ouest à parts égales', 'Oost / west elk de helft', 'Equal east / west split', "Ost und West zu gleichen Teilen")];
  const chart = { width: 380, zero: 104, height: 95, gap: 20, bar: 13, cap: 1250 };
  const sources = scenario === 'eastWest' ? ['east', 'west'] : [scenario];
  return (
    <section className={h.box} id={cardId} aria-labelledby={start}>
      <h2 id={start}>{t('Historique solaire modélisé à Uccle (2005–2023)', 'Zonnehistoriek op basis van een model: Ukkel (2005–2023)', 'Modelled solar history in Uccle (2005–2023)', "Modellierte Solarerträge in Uccle (2005–2023)")}</h2>
      <p>{t('Combien la production aurait-elle varié d’une année à l’autre pour un même toit ? Voici 19 années complètes simulées au même point de référence à Uccle (50,798° N, 4,358° E). Ce n’est ni une mesure d’une installation ni une moyenne pour toute la Belgique.', 'Hoeveel zou de productie van hetzelfde dak van jaar tot jaar verschillen? Dit zijn 19 volledige gemodelleerde jaren op één referentiepunt in Ukkel (50,798° N, 4,358° O). Het zijn geen metingen van een installatie en geen Belgisch gemiddelde.', 'How much might production have varied from year to year on the same roof? These are 19 complete modelled years at one reference point in Uccle (50.798° N, 4.358° E), not output measured at an installation or a national average.', "Wie stark hätte der Ertrag desselben Dachs von Jahr zu Jahr geschwankt? Das Modell deckt 19 volle Jahre am Referenzpunkt in Uccle ab (50,798° N, 4,358° O). Die Werte sind weder Messungen einer Anlage noch ein Belgien-Durchschnitt.")}</p>
      <div className={h.inputs}>
        <label>{t('Orientation simulée · inclinaison 35°', 'Berekende oriëntatie · helling 35°', 'Modelled direction · tilt 35°', "Simulierte Ausrichtung bei 35° Neigung")}
          <select name="pv-history-orientation" value={scenario} onChange={e=>select(e.target.value)}>
            {historicalScenarios.map((key,i)=><option key={key} value={key}>{names[i]}</option>)}
          </select>
        </label>
        <label>{t('Puissance totale des panneaux (kWc, facultatif)', 'Totaal piekvermogen panelen (kWp, optioneel)', 'Total panel capacity (kWp, optional)', "Gesamte Modulleistung (kWp, optional)")}
          <input type="text" inputMode="decimal" name="pv-history-capacity" value={raw} onChange={e=>setPower(e.target.value)}
            aria-invalid={Boolean(raw) && kwp == null} aria-describedby={start + '-power'} />
        </label>
      </div>
      <p id={start + '-power'}>{t('Sans puissance saisie, l’historique reste exprimé par kWc. Pour une projection purement indicative, entrez un nombre supérieur à 0 et jusqu’à 100, par exemple 8.', 'Zonder ingevoerd vermogen blijft het overzicht per kWp. Voor een indicatieve omrekening voert u een waarde boven 0 en tot 100 in, bijvoorbeeld 8.', 'Without an entered capacity the figures stay per kWp. For an illustrative scaling, enter a value above 0 and up to 100, e.g. 8.', "Ohne Eingabe bleiben die Werte auf 1 kWp bezogen. Für eine überschlägige Hochrechnung geben Sie einen Wert größer als 0 und bis einschließlich 100 ein, zum Beispiel 8.")}</p>
      <dl className={h.summary} aria-live="polite">
        {[[t('Année basse', 'Laagste jaar', 'Lowest year', "Schwächstes Jahr"), min.specific, min.year],
          [t('Médiane annuelle', 'Jaarmediaan', 'Annual median', "Median der Jahreserträge"), median],
          [t('Année haute', 'Hoogste jaar', 'Highest year', "Stärkstes Jahr"), max.specific, max.year]].map(([label, value, year]) =>
          <div key={label}><dt>{label}{year ? ' · ' + year : ''}</dt><dd>{f(value)} {specificUnit}{kwp != null && <span>{f(value * kwp)} kWh</span>}</dd></div>)}
      </dl>
      <svg className={h.chart} viewBox="0 0 380 126" aria-hidden="true" focusable="false">
        <path d="M0 104H380" fill="none" stroke="currentColor" />
        {annual.map(({year,specific},i)=>{
          const height = specific / chart.cap * chart.height;
          return <rect key={year} x={i * chart.gap + 3} y={chart.zero-height} width={chart.bar} height={height} rx="2" fill={year===min.year||year===max.year ? 'var(--ifm-color-primary)' : 'currentColor'} opacity={year===min.year||year===max.year ? 1 : .58}/>;
        })}
        {[[0,2005],[89,2009],[169,2013],[249,2017],[380,2023]].map(([x,year]) => <text key={year} x={x} y={121} fontSize="11" fill="currentColor" textAnchor={year === 2005 ? 'start' : year === 2023 ? 'end' : 'middle'}>{year}</text>)}
      </svg>
      <details className={h.details}>
        <summary>{t('Voir les 19 années, chiffres et unités', 'Toon de 19 jaren, waarden en eenheden', 'Show all 19 years, figures and units', "Alle 19 Jahre mit Werten und Einheiten anzeigen")}</summary>
        <table className={h.table}>
          <caption>{t('Production annuelle modélisée au point d’Uccle', 'Gemodelleerde jaarproductie voor het punt in Ukkel', 'Modelled annual production at the Uccle reference point', "Modellierte Jahresproduktion am Referenzpunkt Uccle")}</caption>
          <thead><tr><th scope="col">{t('Année', 'Jaar', 'Year', "Jahr")}</th><th scope="col">{specificUnit}</th>{kwp != null && <th scope="col">{t('Pour la puissance saisie (kWh)', 'Voor het ingevoerde vermogen (kWh)', 'For entered capacity (kWh)', "Bei eingegebener Leistung (kWh)")}</th>}</tr></thead>
          <tbody>{annual.map(({year,specific,energy})=><tr key={year}><th scope="row">{year}</th><td>{f(specific)}</td>{energy != null && <td>{f(energy)}</td>}</tr>)}</tbody>
        </table>
      </details>
      <h3>{t('Méthode et limites', 'Methode en beperkingen', 'Method and limitations', "Methode und Grenzen")}</h3>
      <p>{t('PVGIS 5.3 / SARAH3, 1 kWc de silicium cristallin, pose ventilée « free », inclinaison 35°, horizon du relief inclus et 14 % de pertes de système déjà intégrées. Puissance horaire P en W × 1 h, additionnée sur chaque année puis divisée par 1 000. La configuration est/ouest additionne 50 % de chaque série ; elle n’applique pas de coefficient d’orientation supplémentaire.', 'PVGIS 5.3 / SARAH3: 1 kWp kristallijn silicium, geventileerde opstelling “free”, 35° helling, terreinhorizon en reeds 14% systeemverliezen. Tel P in W × 1 uur op per jaar en deel door 1 000. Oost/west telt 50% van elke reeks; er volgt geen extra oriëntatiefactor.', 'PVGIS 5.3 / SARAH3: 1 kWp crystalline silicon, ventilated “free” mounting, 35° tilt, terrain horizon included and 14% system losses already applied. Sum hourly P in W × 1 h by year, then divide by 1,000. East/west sums half of each series with no extra orientation adjustment.', "PVGIS 5.3 / SARAH3: 1 kWp kristallines Silizium, hinterlüftete Montage („free“), 35° Neigung, Geländehorizont und bereits eingerechnete Systemverluste von 14 %. Stündliche Leistung P in W × 1 h je Jahr addieren und durch 1 000 teilen. Ost/West nutzt je 50 % beider Reihen, ohne weiteren Ausrichtungsfaktor.")}</p>
      <p>{t('Le tableau d’orientation de Bruxelles et cet historique à Uccle sont deux comparaisons distinctes. Aucun arbre, bâtiment voisin, panne, vieillissement ni écrêtage d’un onduleur précis n’est simulé. Les années passées n’annoncent pas la production future, les économies ou l’autoconsommation.', 'De oriëntatietabel voor Brussel en de historiek in Ukkel zijn twee aparte vergelijkingen. Bomen, buren, storingen, veroudering en aftopping door een specifieke omvormer worden niet doorgerekend. De jaren voorspellen toekomstige opbrengst, besparing of zelfverbruik niet.', 'The Brussels orientation table and the Uccle history are separate comparisons. Local trees and buildings, downtime, degradation and clipping by a particular inverter are not modelled. These years cannot predict future output, savings or self-consumption.', "Die Ausrichtungstabelle für Brüssel und diese Zeitreihe für Uccle sind getrennte Vergleiche. Das Modell enthält keine Bäume, Nachbargebäude, Ausfälle, Alterung oder Leistungsbegrenzung eines konkreten Wechselrichters. Aus den Werten lassen sich weder künftiger Ertrag noch Ersparnis oder Eigenverbrauch ableiten.")}</p>
      <p><a href={irm}>{t('Repère distinct : IRM, bilan Uccle 2025, p. 8', 'Apart referentiepunt: KMI, jaaroverzicht Ukkel 2025, p. 8 (Frans)', 'Separate reference: RMI Uccle 2025 annual review, p. 8 (French)', "Separater Vergleich: KMI, Jahresbilanz Uccle 2025, S. 8 (Französisch)")}</a>. {t('Rayonnement global sur surface horizontale : 1 184,8 kWh/m², normale 1991–2020 de 1 037,6. Durée d’insolation : 1 841 h 04, normale 1 603 h 42. Les heures ne sont pas des kWh ; ni ces heures ni le bilan 2025 n’entrent dans le calcul PV ci-dessus.', 'Globale straling op horizontaal vlak: 1 184,8 kWh/m², normaal in 1991–2020: 1 037,6. Zonneschijnduur: 1 841 u 04, normaal 1 603 u 42. Uren zijn geen kWh; de uren noch het overzicht van 2025 gaan in de PV-berekening.', 'Global horizontal irradiation was 1,184.8 kWh/m², versus the 1991–2020 normal of 1,037.6. Sunshine duration was 1,841 h 04, versus 1,603 h 42. Hours are not kWh: neither sunshine hours nor this 2025 review are used to calculate the PV figures above.', "Globalstrahlung auf einer horizontalen Fläche: 1 184,8 kWh/m² gegenüber 1 037,6 im Mittel 1991–2020. Sonnenscheindauer: 1 841 h 04 gegenüber 1 603 h 42. Sonnenstunden sind keine kWh; weder diese Stunden noch die Jahresbilanz 2025 fließen in die PV-Berechnung ein.")}</p>
      <p><a href={pvgis}>{t('Données et calculs basés sur PVGIS – © Union européenne, Centre commun de recherche', 'Gegevens en berekeningen op basis van PVGIS – © Europese Unie, Gemeenschappelijk Centrum voor Onderzoek', 'Data and calculations based on PVGIS – © European Union, Joint Research Centre', "Daten und Berechnungen auf Grundlage von PVGIS – © Europäische Union, Gemeinsame Forschungsstelle")}</a> · <a href={manual}>{t('Manuel du modèle', 'Modelhandleiding', 'Model manual', "Handbuch zum Modell")}</a></p>
      <p>{sources.map(k=><a className={h.csv} key={k} href={data.sources[k]}>{t('CSV horaire', 'Uur-CSV', 'Hourly CSV', "Stündliche CSV")} · {names[historicalScenarios.indexOf(k)]}</a>)}</p>
    </section>
  );
}
