import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import { useSim } from '../components/sim/Frame';
import { Page, Slider } from '../components/solar/Solar';
import data from '../components/solar/brussels.json';
import s from '../components/solar/solar.module.css';
import PvHistory from '../components/PvHistory';
const angles = [0, 15, 30, 35, 45, 60, 75, 90];
const ref = data.optimal[0];
export default function Production() {
  const { t, tr, prefix } = useSim(),
    [tilt, set] = useState(35),
    [dir, face] = useState(4),
    [peak, size] = useState(5),
    [compare, save] = useState(null);
  const dirs = tr(
    'N NE E SE S SO O NO|N NO O ZO Z ZW W NW|N NE E SE S SW W NW',
  ).split(' ');
  const months = tr(
    'Jan Fév Mar Avr Mai Juin Juil Août Sep Oct Nov Déc|Jan Feb Mrt Apr Mei Jun Jul Aug Sep Okt Nov Dec|Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec',
  ).split(' ');
  const [annual, ...monthly] = data[tilt][dir],
    total = peak * annual;
  const [combine, merge] = useState(false);
  const both = combine && compare;
  const capacity = peak + (both ? compare.peak : 0);
  const energy = total + (both ? compare.total : 0);
  const profile = monthly.map(
    (v, i) => v * peak + (both ? compare.profile[i] : 0),
  );
  const num = (v, d = 0) =>
    v.toLocaleString(t('fr-BE', 'nl-BE', 'en-GB'), {
      maximumFractionDigits: d,
    });
  const key =
    dirs[dir] + ' · ' + tilt + '° · ' + peak + ' ' + t('kWc', 'kWp', 'kWp');
  return (
    <Page
      id={0}
      title="Production photovoltaïque en Belgique : orientation et inclinaison|Zonneopbrengst in België: oriëntatie en helling|Belgian solar yield by orientation and tilt"
      desc="Touchez une case du tableau correcteur pour estimer la production solaire à Bruxelles. Comparez deux toitures à puissance égale ou différente.|Kies een cel in de correctietabel om de zonneopbrengst in Brussel te ramen. Vergelijk twee daken met hetzelfde of een ander vermogen.|Select a correction factor to estimate solar production in Brussels. Compare two roofs at the same or different capacities."
      sources={[
        [
          'https://re.jrc.ec.europa.eu/api/v5_3/PVcalc?lat=50.85&lon=4.35&peakpower=1&loss=14&outputformat=json&raddatabase=PVGIS-SARAH3&mountingplace=free&pvtechchoice=crystSi&optimalangles=1',
          'JRC · PVGIS 5.3 · JSON',
        ],
        [
          'https://re.jrc.ec.europa.eu/pvg_tools/en/',
          'PVGIS · European Commission',
        ],
      ]}
      notes={[
        [
          'base',
          'Comment lire le tableau ?|Hoe lees je de tabel?|How to read the table',
          '100 % correspond à 1 044,73 kWh par kWc et par an pour l’optimum calculé à Bruxelles, pente 39°, azimut PVGIS −3°. À 35° vers l’est, 834,98 ÷ 1 044,73 ≈ 80 %. Un toit de 5 kWc donne alors environ 4 175 kWh/an. Le calcul utilise les données non arrondies du tableau.|100% komt overeen met 1.044,73 kWh/kWp per jaar bij het optimum in Brussel, helling 39°, PVGIS-azimut −3°. Oost op 35° geeft 834,98 ÷ 1.044,73 ≈ 80%. Voor 5 kWp is dat circa 4.175 kWh/jaar. We rekenen vóór afronding van de percentages.|100% represents 1,044.73 kWh/kWp annually at the Brussels optimum, tilt 39°, PVGIS azimuth −3°. At 35° east, 834.98 ÷ 1,044.73 ≈ 80%. A 5 kWp array yields about 4,175 kWh/year. Calculations precede percentage rounding.',
        ],
        [
          'toit',
          'Deux pans est et ouest|Oost- en westdak|East and west arrays',
          'Calculez chaque pan avec sa propre puissance puis additionnez les kWh. À 35°, 4 kWc à l’est et 4 à l’ouest donnent environ 6 607 kWh/an. Le profil matinal et celui du soir peuvent mieux correspondre aux usages. La somme annuelle ne mesure pas l’autoconsommation.|Bereken elk dakvlak apart en tel de kWh op. Bij 35° geven 4 kWp oost en 4 west ongeveer 6.607 kWh per jaar. De spreiding over de dag kan het verbruik beter volgen. Een jaartotaal meet geen zelfverbruik.|Calculate each roof separately and add the kWh. At 35°, 4 kWp east and 4 west give about 6,607 kWh/year. Morning and evening output may suit demand better. Annual totals do not measure self-consumption.',
        ],
        [
          'donnees',
          'Données et limites|Gegevens en grenzen|Data and limitations',
          'PVGIS 5.3, SARAH3, 2005–2023, 50,85° N et 4,35° E. Silicium cristallin ventilé, pertes système 14 %, horizon du relief. Azimut depuis le sud, est négatif, ouest positif. Nord demandé à −180°, restitué à −179°. Pente depuis l’horizontale. Les pourcentages sont arrondis. Les arbres et cheminées proches, la météo future et l’écrêtage réel demandent une étude locale.|PVGIS 5.3, SARAH3, 2005–2023, 50,85° N en 4,35° O. Geventileerd kristallijn silicium, 14% systeemverlies en terreinhorizon. Azimut vanaf zuid, oost negatief, west positief. Noord gevraagd op −180°, gerapporteerd als −179°. Helling vanaf horizontaal. Percentages zijn afgerond. Bomen, schoorstenen, toekomstige weersomstandigheden en aftopping vragen lokaal onderzoek.|PVGIS 5.3, SARAH3, 2005–2023, 50.85° N, 4.35° E. Ventilated crystalline silicon, 14% system losses, terrain horizon. Azimuth from south, east negative, west positive. North requested at −180°, returned as −179°. Tilt from horizontal. Percentages rounded. Nearby obstacles, future weather and actual clipping need site-specific assessment.',
        ],
      ]}
    >
      <p><Link to="#pv-history">{t('Comparer 19 années solaires à Uccle','Vergelijk 19 zonnejaren in Ukkel','Compare 19 solar years in Uccle','19 Solarjahre in Uccle vergleichen')} ↓</Link></p>
      <h2 id="orientation">
        {t(
          'Tableau correcteur · Bruxelles',
          'Correctietabel · Brussel',
          'Correction factors · Brussels',
        )}
      </h2>
      <table className={s.matrix}>
        <thead>
          <tr>
            <th scope="col">∠</th>
            {dirs.map((x) => (
              <th key={x} scope="col">
                {x}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {angles.map((a) => (
            <tr key={a}>
              <th scope="row">{a}°</th>
              {data[a].map(([v], i) => (
                <td key={i}>
                  <button
                    aria-pressed={a === tilt && i === dir}
                    aria-label={
                      dirs[i] +
                      ' ' +
                      a +
                      '° · ' +
                      Math.round((v / ref) * 100) +
                      '%'
                    }
                    style={{
                      background:
                        'hsl(' +
                        Math.round((45 * v) / ref) +
                        ' 96% ' +
                        (97 - (42 * v) / ref) +
                        '%)',
                    }}
                    onClick={() => {
                      set(a);
                      face(i);
                    }}
                  >
                    {Math.round((v / ref) * 100)}%
                  </button>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className={s.stage}>
        <div className={s.grid}>
          <div>
            <Slider
              label={t('Puissance installée', 'Vermogen', 'Installed capacity')}
              min={0.1}
              max={30}
              step={0.1}
              value={peak}
              set={size}
              unit={t('kWc', 'kWp', 'kWp')}
            />
            <div aria-live="polite">
              <b>{key}</b>
              <output>
                ≈ {num(total)} kWh/{t('an', 'jaar', 'year')}
              </output>
              {num(annual, 2)} kWh/kWp · {num((annual / ref) * 100, 1)} %
            </div>
            <div className={s.choices}>
              <button
                onClick={() =>
                  save({
                    total,
                    key,
                    peak,
                    profile: monthly.map((v) => v * peak),
                  })
                }
              >
                {t(
                  'Garder pour comparer',
                  'Bewaar om te vergelijken',
                  'Save for comparison',
                )}
              </button>
              {compare && (
                <button
                  onClick={() => {
                    save(null);
                    merge(false);
                  }}
                >
                  ✕ {t('Effacer', 'Wissen', 'Clear')}
                </button>
              )}
            </div>
            {compare && (
              <p>
                {compare.key} ≈ {num(compare.total)} kWh
                <br />Δ {num(total - compare.total)} kWh　·　Σ{' '}
                {num(total + compare.total)} kWh
              </p>
            )}
          </div>
          <svg className={s.canvas} viewBox="0 0 400 182" aria-hidden="true">
            <circle
              cx="94"
              cy="92"
              r="61"
              fill="none"
              stroke="#888"
              strokeDasharray="3 5"
              strokeWidth="6"
            />
            {[0, 2, 4, 6].map((i) => (
              <text
                key={i}
                x={94 + 77 * Math.sin((i * Math.PI) / 4)}
                y={98 - 77 * Math.cos((i * Math.PI) / 4)}
              >
                {dirs[i]}
              </text>
            ))}
            <path
              d="M94 36l17 58-17-7-17 7Z"
              fill="#fa0"
              transform={'rotate(' + dir * 45 + ' 94 92)'}
            />
            <path d="M208 153H390" stroke="#aaa" strokeWidth="3" />
            <g transform={'translate(230 146) rotate(' + -tilt + ')'}>
              <rect
                width="127"
                height="13"
                y="-7"
                fill="#34659a"
                stroke="#fff"
              />
              <path d="M30 -7V6M62 -7V6M94 -7V6" stroke="#fff" />
            </g>
            <text x="340" y="58">
              {tilt}°
            </text>
          </svg>
        </div>
        {compare && (
          <div>
            <button aria-pressed={combine} onClick={() => merge(!combine)}>
              {t(
                'Additionner les deux pans',
                'Beide dakvlakken optellen',
                'Combine both roof sections',
              )}
            </button>
            {both && (
              <output>
                {num(capacity, 1)} {t('kWc', 'kWp', 'kWp')} · {num(energy)} kWh
                · {num(energy / capacity, 1)} kWh/kWp
              </output>
            )}
          </div>
        )}
        <div className={s.bars} aria-hidden="true">
          {profile.map((v, i) => (
            <div key={i}>
              <i
                style={{
                  height: (115 * v) / Math.max(...profile),
                  background: both
                    ? 'linear-gradient(to top,#ffb429 ' +
                      (100 * monthly[i] * peak) / v +
                      '%, #69e0de ' +
                      (100 * monthly[i] * peak) / v +
                      '%)'
                    : undefined,
                }}
              />
              {i + 1}
            </div>
          ))}
        </div>
        {both && (
          <p>
            <span style={{ color: '#ffb429' }}>■ {key}</span>　
            <span style={{ color: '#69e0de' }}>■ {compare.key}</span>
          </p>
        )}
        <details>
          <summary>
            {t('Voir les 12 mois', 'Bekijk 12 maanden', 'See all 12 months')}
          </summary>
          {months.map((m, i) => (
            <div key={m}>
              {m} ·{' '}
              {both &&
                num(monthly[i] * peak, 1) +
                  ' + ' +
                  num(compare.profile[i], 1) +
                  ' ≈ '}
              {num(profile[i], 1)} kWh
            </div>
          ))}
        </details>
      </div>
      <div className={s.links}>
        <Link
          to={
            prefix +
            '/calculateurs?kwp=' +
            capacity.toFixed(1) +
            '&yield=' +
            (both ? (energy / capacity).toFixed(4) : annual) +
            '#pv'
          }
        >
          {t(
            'Utiliser ces valeurs pour calculer les économies',
            'Bereken besparingen met deze waarden',
            'Estimate savings with these values',
          )}{' '}
          →
        </Link>
      </div>
      <PvHistory />
    </Page>
  );
}
