import React, { useState } from 'react';
import { useSim } from '../components/sim/Frame';
import { Page, Slider } from '../components/solar/Solar';
import { sun, obstruction } from '../components/solar/math.mjs';
import s from '../components/solar/solar.module.css';
const empty = () => Array(12).fill(0);
const example = [0, 0, 0, 12, 30, 10, 5, 10, 18, 0, 0, 0];
const X = (a) => 300 + a * 2,
  Y = (h) => 255 - 3.5 * h;
export default function Shade() {
  const { t, tr } = useSim(),
    [profile, edit] = useState(example),
    [idx, pick] = useState(4),
    [hour, time] = useState(9),
    [season, select] = useState(1),
    [show, toggle] = useState(true);
  const d = [-23.44, 0, 23.44][season],
    pos = sun(hour, d),
    mask = obstruction(profile, pos.az),
    blocked = show && mask >= pos.height;
  const track = Array.from({ length: 145 }, (_, i) => sun(3 + i / 8, d)).filter(
    (p) => p.height >= 0,
  );
  const dirs = tr('E S O|O Z W|E S W').split(' ');
  function change(i, v) {
    edit((old) => old.map((a, j) => (i === j ? v : a)));
  }
  function draw(e) {
    const el = e.currentTarget,
      p = new DOMPoint(e.clientX, e.clientY).matrixTransform(
        el.getScreenCTM().inverse(),
      );
    const i = Math.max(2, Math.min(10, Math.round((p.x - 300) / 60) + 6));
    pick(i);
    toggle(true);
    change(i, Math.max(0, Math.min(65, Math.round((255 - p.y) / 3.5))));
  }
  return (
    <Page
      id={1}
      title="Masque d’ombrage solaire interactif|Interactief schaduwprofiel|Interactive solar shading mask"
      desc="Dessinez les obstacles autour du toit et superposez la course du soleil à Bruxelles. Un arbre qui laisse passer le soleil en juin peut le cacher en décembre.|Teken hindernissen rondom het dak en leg de zonnebaan van Brussel erover. Een boom kan de winterzon tegenhouden en de zomerzon doorlaten.|Draw obstacles around the roof and overlay the sun path in Brussels. A tree below the June sun can block it in December."
      sources={[
        [
          'https://joint-research-centre.ec.europa.eu/photovoltaic-geographical-information-system-pvgis/using-pvgis-5/pvgis-5-tools/horizon-profile_en',
          'JRC · PVGIS horizon profile',
        ],
        [
          'https://www.nrel.gov/docs/fy09osti/46001.pdf',
          'NREL · Partial shading',
        ],
      ]}
      notes={[
        [
          'angle',
          'Quelle hauteur donner à un arbre ?|Hoe hoog staat een boom aan de horizon?|How high is a tree on the skyline?',
          'Mesurez depuis le point étudié sur le plan. Une cime 5 m plus haute que les panneaux et distante de 10 m horizontalement forme un angle de arctan(5/10) ≈ 27°. Utilisez des cotes fiables, sans monter sur le toit.|Een kruin 5 m boven het paneel en op 10 m horizontale afstand geeft arctan(5/10) ≈ 27°. Gebruik betrouwbare maten zonder het dak op te gaan.|A treetop 5 m above the panels and 10 m away horizontally gives arctan(5/10) ≈ 27°. Use known dimensions without climbing onto the roof.',
        ],
        [
          'lecture',
          'Quand l’ombre apparaît-elle ?|Wanneer is er schaduw?|When does shade occur?',
          'Sous le profil dans la même direction, le soleil direct est masqué. La lumière diffuse peut encore atteindre le panneau. Les heures de soleil masqué ne se convertissent pas directement en kWh perdus.|Onder het profiel in dezelfde richting is direct zonlicht geblokkeerd. Diffuus licht kan het paneel nog bereiken. Schaduwuren zijn niet rechtstreeks om te rekenen naar verloren kWh.|Below the skyline in the same direction, direct sunlight is blocked. Diffuse light may still reach the panel. Hours of shade do not translate directly into lost kWh.',
        ],
        [
          'diodes',
          'Pourquoi une petite ombre peut-elle peser lourd ?|Waarom kan een kleine schaduw veel kosten?|Why can a small shadow matter?',
          'Dans une série, le même courant traverse les cellules. Une zone ombragée peut limiter ce courant. Une diode de dérivation peut contourner un groupe de cellules au prix d’une perte de tension. Sa position et la façon dont l’ombre traverse les groupes comptent.|In serie loopt dezelfde stroom door de cellen. Schaduw kan die stroom beperken. Een bypassdiode kan een groep overbruggen met verlies van spanning. De indeling en de richting van de schaduw spelen mee.|Series cells share a current. Shade can limit it. A bypass diode can divert current around a group at the cost of voltage. The group layout and shadow direction matter.',
        ],
        [
          'limites',
          'Ce que le calque simplifie|Grenzen van het model|Overlay limits',
          'Heure solaire et latitude 50,85°. Midi solaire diffère de midi à la montre. Trois trajectoires géométriques, sans réfraction. Profil interpolé par pas de 30°, nul hors des secteurs dessinés au nord. Une cheminée étroite peut être manquée. Répétez l’étude pour chaque zone du toit.|Zonnetijd en breedte 50,85°. Zonnemiddag verschilt van kloktijd. Drie banen zonder refractie. Profiel met stappen van 30°, nul aan de noordzijde buiten de getekende sectoren. Een smalle schoorsteen kan ontbreken. Bekijk elk dakdeel apart.|Solar time at latitude 50.85°. Solar noon differs from clock noon. Three geometric curves without refraction. Interpolated 30° sectors with zero northern control points beyond the editable range. Narrow chimneys may be missed. Check each roof area separately.',
        ],
      ]}
    >
      <div className={s.stage}>
        <div className={s.choices}>
          {tr(
            'Décembre,Équinoxe,Juin|December,Equinox,Juni|December,Equinox,June',
          )
            .split(',')
            .map((v, i) => (
              <button
                key={i}
                aria-pressed={i === season}
                onClick={() => select(i)}
              >
                {v}
              </button>
            ))}
        </div>
        <p>
          {t(
            'Touchez le graphique pour modifier le calque bleu.',
            'Tik op de grafiek om de blauwe laag te wijzigen.',
            'Tap the chart to edit the blue layer.',
          )}
        </p>
        <svg
          className={s.canvas}
          viewBox="0 0 600 300"
          onClick={draw}
          style={{ cursor: 'crosshair' }}
          aria-hidden="true"
        >
          {[0, 15, 30, 45, 60].map((v) => (
            <g key={v}>
              <path d={'M40 ' + Y(v) + 'H573'} stroke="#555" />
              <text x="20" y={Y(v) - 4}>
                {v}°
              </text>
            </g>
          ))}
          {dirs.map((x, i) => (
            <text key={x} x={120 + 180 * i} y="282">
              {x}
            </text>
          ))}
          {show && (
            <>
              <polygon
                fill="#4181c680"
                stroke="#78b8fe"
                strokeWidth="2"
                points={
                  '0,255 ' +
                  profile
                    .slice(1)
                    .map((v, i) => 60 * i + ',' + Y(v))
                    .join(' ') +
                  ' 600,255'
                }
              />
              {profile.map((v, i) =>
                i >= 2 && i <= 10 ? (
                  <circle
                    key={i}
                    cx={X((i - 6) * 30)}
                    cy={Y(v)}
                    r={i === idx ? 8 : 5}
                    fill={i === idx ? 'white' : '#7ab8ff'}
                  />
                ) : null,
              )}
            </>
          )}
          <polyline
            stroke="#fa0"
            strokeWidth="4"
            fill="none"
            points={track.map((p) => X(p.az) + ',' + Y(p.height)).join(' ')}
          />
          {pos.height > 0 && (
            <circle
              cx={X(pos.az)}
              cy={Y(pos.height)}
              r="12"
              stroke="#ffe2a5"
              strokeWidth="3"
              fill={blocked ? '#445271' : '#ffaa00'}
            />
          )}
        </svg>
        <output aria-live="polite">
          {pos.height <= 0
            ? t('Sous l’horizon', 'Onder de horizon', 'Below horizon')
            : blocked
              ? t('Soleil masqué', 'Zon afgeschermd', 'Sun blocked')
              : t('Soleil visible', 'Zon zichtbaar', 'Sun visible')}
        </output>
        ☀ {pos.height.toFixed(1)}°　·　{t('Obstacle', 'Hindernis', 'Obstacle')}{' '}
        {show ? mask.toFixed(1) : 0}°
        <Slider
          label={t('Heure solaire', 'Zonnetijd', 'Solar time')}
          value={hour}
          set={time}
          min={4}
          max={20}
          step={0.5}
          unit="h"
        />
        <div className={s.grid}>
          <label>
            {t(
              'Direction depuis le sud',
              'Richting vanaf zuid',
              'Direction from south',
            )}
            <select value={idx} onChange={(e) => pick(+e.target.value)}>
              {profile.map((v, i) =>
                i >= 2 && i <= 10 ? (
                  <option key={i} value={i}>
                    {Math.abs(i - 6) * 30}° {dirs[i < 6 ? 0 : i === 6 ? 1 : 2]}
                  </option>
                ) : null,
              )}
            </select>
          </label>
          <Slider
            label={t('Hauteur angulaire', 'Hoogtehoek', 'Elevation angle')}
            value={profile[idx]}
            min={0}
            max={65}
            unit="°"
            set={(v) => {
              toggle(true);
              change(idx, v);
            }}
          />
        </div>
        <div className={s.choices}>
          <button aria-pressed={show} onClick={() => toggle(!show)}>
            {t('Calque', 'Laag', 'Overlay')}
          </button>
          <button onClick={() => edit(empty())}>
            {t('Effacer', 'Wissen', 'Clear')}
          </button>
          <button
            onClick={() => {
              edit(example);
              toggle(true);
            }}
          >
            {t('Exemple', 'Voorbeeld', 'Example')}
          </button>
        </div>
      </div>
    </Page>
  );
}
