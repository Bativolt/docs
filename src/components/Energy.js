import React, { useState } from 'react';
import { useText } from './atlas';
import { fields, tools } from './energy.mjs';
import s from './energy.module.css';
export function Calc({ id }) {
  const { t, lang, prefix } = useText(),
    tr = (a) => t(...a.split('|'));
  const [, title, list, tip, compute] = tools.find((a) => a[0] === id);
  const keys = list.split(' '),
    defaults = () =>
      Object.fromEntries(keys.map((k) => [k, String(fields[k][0])]));
  const [values, set] = useState(defaults),
    [old, compare] = useState(null);
  React.useEffect(()=>{
    if(id!=='pv')return;
    const params=new URLSearchParams(window.location.search);
    const peak=Number(params.get('kwp')),yieldPV=Number(params.get('yield'));
    if(peak>0&&peak<=30&&yieldPV>0&&yieldPV<=2000)
      set(prev=>({...prev,peak:String(peak),yieldPV:String(yieldPV)}));
  },[id]);
  const x = Object.fromEntries(
    keys.map((k) => [k, Number(values[k].replace(',', '.'))]),
  );
  const reversed = id === 'recharge' && x.end < x.start;
  const valid = (k) =>
    !(k === 'end' && reversed) &&
    /^-?(?:\d+[.,]?\d*|[.,]\d+)$/.test(values[k]) &&
    x[k] >= (fields[k][4] ?? 0) &&
    x[k] <= (fields[k][3] ?? 1e7);
  const results = keys.every(valid) ? compute(x) : null;
  const fmt = (v, c) => {
    if (c === 'h') {
      const minutes = Math.round(Math.abs(v) * 60);
      return (
        (v < 0 ? '−' : '') +
        Math.floor(minutes / 60) +
        ' h ' +
        String(minutes % 60).padStart(2, '0')
      );
    }
    return formatNumber(v, c);
  };
  const formatNumber = (v, c) =>
    v.toLocaleString(lang + '-BE', {
      minimumFractionDigits: c ? 2 : 0,
      maximumFractionDigits: 2,
    }) + (c ? ' €' : ' kWh');
  const scale = (c) =>
    Math.max(
      0.01,
      ...[...(results || []), ...(old || [])]
        .filter((r) => r[2] === c)
        .map((r) => Math.abs(r[1])),
    );
  return (
    <section className={s.box} id={id} data-calc={id}>
      <h2>{tr(title)}</h2>
      <p>{tr(tip)}</p>
      <div className={s.grid}>
        <div className={s.inputs}>
          {keys.map((k) => {
            const [, unit, label, max, min = 0] = fields[k];
            return (
              <label key={k}>
                {tr(label)}
                <span>
                  <input
                    name={k}
                    aria-invalid={!valid(k)}
                    inputMode="decimal"
                    value={values[k]}
                    onChange={(e) => set({ ...values, [k]: e.target.value })}
                  />
                  {unit}
                </span>
                {!valid(k) && (
                  <small>
                    {k === 'end' && reversed
                      ? t(
                          'Visez au moins le niveau initial.',
                          'Kies minstens het beginniveau.',
                          'Target must be at least the initial charge.',
                        )
                      : min + ' – ' + (max ?? 1e7)}
                  </small>
                )}
              </label>
            );
          })}
        </div>
        <div className={s.output} aria-live="polite">
          {results && <Flow id={id} x={x} results={results} />}
          {results
            ? results.map(([name, v, c], i) => (
                <div key={name}>
                  <div className={s.line}>
                    {tr(name)}
                    <b>{fmt(v, c)}</b>
                  </div>
                  <div className={s.bar}>
                    <i
                      style={{
                        width: (100 * Math.abs(v)) / scale(c) + '%',
                        background: v < 0 ? '#83efd3' : '#ffc346',
                      }}
                    />
                  </div>
                  {old && (
                    <small>
                      A · {fmt(old[i][1], c)}　 Δ {v > old[i][1] ? '+' : ''}
                      {fmt(v - old[i][1], c)}
                    </small>
                  )}
                </div>
              ))
            : t(
                'Vérifiez les champs signalés.',
                'Controleer de gemarkeerde velden.',
                'Check highlighted fields.',
              )}
          <div className={s.buttons}>
            <button disabled={!results} onClick={() => compare(results)}>
              {old
                ? t('Actualiser A', 'A vernieuwen', 'Update A')
                : t(
                    'Comparer · figer A',
                    'Vergelijk · bewaar A',
                    'Compare · pin A',
                  )}
            </button>
            <button
              onClick={() => {
                set(defaults());
                compare(null);
              }}
            >
              {t('Réinitialiser', 'Herstellen', 'Reset')}
            </button>
          </div>
          <small>
            {old
              ? t(
                  'Modifiez les valeurs pour voir l’écart avec A.',
                  'Wijzig de waarden om met A te vergelijken.',
                  'Change inputs to compare with A.',
                )
              : t(
                  'Exemple indicatif, hors frais fixes. Remplacez les valeurs par les vôtres.',
                  'Voorbeeld zonder vaste kosten. Vul uw eigen gegevens in.',
                  'Illustration excluding fixed fees. Enter your own figures.',
                )}
          </small>
        </div>
      </div>
      {id === 'pv' && (
        <a href="https://joint-research-centre.ec.europa.eu/photovoltaic-geographical-information-system-pvgis_en">
          PVGIS ↗
        </a>
      )}
    </section>
  );
}
export function Network() {
  const { t } = useText(),
    [power, choose] = useState(0),
    [stage, move] = useState(0);
  const sources = [
    [
      'PV',
      t(
        'Les cellules transforment la lumière en courant continu. L’onduleur fournit du courant alternatif.',
        'Cellen zetten licht om in gelijkstroom. De omvormer levert wisselstroom.',
        'Cells turn light into DC. An inverter supplies AC.',
      ),
    ],
    [
      t('Éolien', 'Wind', 'Wind'),
      t(
        'Le vent entraîne les pales et une génératrice convertit la rotation en énergie électrique.',
        'De wind draait de wieken. Een generator zet beweging om in elektriciteit.',
        'Wind turns the blades. A generator converts rotation into electrical energy.',
      ),
    ],
    [
      t('Hydraulique', 'Water', 'Hydro'),
      t(
        'L’eau entraîne une turbine reliée à un alternateur. Le pompage permet aussi de stocker de l’énergie en altitude.',
        'Water drijft een turbine aan. Een pompcentrale slaat energie op door water omhoog te pompen.',
        'Water drives a turbine and generator. Pumped storage saves energy by moving water uphill.',
      ),
    ],
    [
      t('Nucléaire', 'Kernenergie', 'Nuclear'),
      t(
        'La fission produit de la chaleur. La vapeur entraîne une turbine couplée à un alternateur.',
        'Kernsplijting levert warmte. Stoom drijft een turbine met generator aan.',
        'Fission produces heat. Steam drives a turbine connected to a generator.',
      ),
    ],
    [
      t('Gaz', 'Gas', 'Gas'),
      t(
        'Les gaz de combustion entraînent une turbine. En cycle combiné, la chaleur résiduelle produit aussi de la vapeur pour une seconde turbine.',
        'Verbrandingsgassen drijven een turbine aan. Bij een gecombineerde cyclus voedt restwarmte ook een stoomturbine.',
        'Combustion gases spin a turbine. In a combined cycle, waste heat also powers a steam turbine.',
      ),
    ],
  ];
  const steps = [
    [t('Centrale', 'Centrale', 'Plant'), sources[power][1]],
    [
      t('Transport', 'Transport', 'Transmission'),
      t(
        'Pour transporter une même puissance, élever la tension réduit le courant et les pertes par effet Joule. Elia gère le réseau de transport belge.',
        'Een hogere spanning beperkt de stroom en het warmteverlies bij gelijk vermogen. Elia beheert het Belgische transmissienet.',
        'At equal power, higher voltage reduces current and heat losses. Elia operates the Belgian transmission grid.',
      ),
    ],
    [
      t('Distribution', 'Distributie', 'Distribution'),
      t(
        'Des postes abaissent la tension par étapes. Le gestionnaire de réseau de distribution dessert votre rue. Une production locale peut aussi alimenter ce réseau.',
        'Stations verlagen de spanning in stappen. De netbeheerder bedient uw straat. Lokale productie kan dit net ook voeden.',
        'Substations step voltage down. Your distribution operator serves the street. Local generation can feed this grid too.',
      ),
    ],
    [
      t('Maison', 'Woning', 'Home'),
      t(
        'Le compteur mesure l’énergie échangée. Le tableau répartit les circuits vers les prises et l’éclairage. Le fournisseur facture selon votre contrat.',
        'De meter registreert energie. Het verdeelbord verdeelt de kringen naar stopcontacten en verlichting. De leverancier factureert volgens uw contract.',
        'The meter records energy. The board distributes circuits to sockets and lights. Your supplier bills according to your contract.',
      ),
    ],
  ];
  return (
    <section className={s.box} id="reseau">
      <h2>
        {t(
          'Comment l’électricité arrive-t-elle chez moi ?',
          'Hoe komt stroom bij mij thuis?',
          'How does power reach my home?',
        )}
      </h2>
      <p>
        {t(
          'La production alimente le réseau. Le transport à haute tension relie les régions et la distribution locale dessert les logements. Choisissez une source puis une étape.',
          'Het transportnet verbindt regio’s en het distributienet levert stroom aan woningen. Kies een bron en een stap.',
          'Transmission connects regions and local distribution serves homes. Select a power source and a stage.',
        )}
      </p>
      <div className={s.buttons}>
        {sources.map(([a], i) => (
          <button
            key={a}
            aria-pressed={i === power}
            onClick={() => {
              choose(i);
              move(0);
            }}
          >
            {a}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 420 126" className={s.scene} aria-hidden="true">
        <path
          d="M55 80 Q107 90 152 32 Q202 95 258 60 L365 72"
          strokeDasharray="4 5"
          stroke="#ffc346"
          fill="none"
          strokeWidth="3"
        />
        {[
          [
            'M17 89L29 52H88L76 89ZM23 70H82M48 52L36 89M68 52L56 89M52 89V103M33 103H72M26 29a10 10 0 1 0 0 .1Z',
            'M52 103V49L16 64L50 43L56 10L58 44L88 66L55 50',
            'M12 100L34 35H56L75 100M7 60H25M7 70H20M60 62Q95 66 95 100M74 88H98',
            'M16 100Q40 60 25 38H68Q54 60 80 100ZM33 26q14-22 29 0',
            'M14 100V63L39 49V63L65 49V100ZM74 100V23H86V100M74 37H86',
          ][power],
          'M123 108L152 12L180 108M131 81L168 57H136L174 97H130L166 57M120 57H184L152 34L122 57M129 35H175L152 13Z',
          'M222 104V54H292V104ZM234 54V38M247 54V38M278 54V38M262 63L249 82H261L254 97L273 75H260Z',
          'M322 60L365 26L406 60M332 53V104H396V53M344 104V74H360V104M374 70H386V84H374Z',
        ].map((d, i) => (
          <path
            d={d}
            key={i}
            fill="#092c42"
            stroke={i === stage ? '#ffc346' : '#b9e6ef'}
            strokeWidth="3"
            strokeLinejoin="round"
          />
        ))}
      </svg>
      <div className={s.steps}>
        {steps.map(([a], i) => (
          <button key={a} aria-pressed={i === stage} onClick={() => move(i)}>
            {i + 1} · {a}
          </button>
        ))}
      </div>
      <p aria-live="polite">{steps[stage][1]}</p>
      <details>
        <summary>
          {t(
            'Comparer les cinq modes de production',
            'Vergelijk de vijf bronnen',
            'Compare all five sources',
          )}
        </summary>
        {sources.map(([a, b]) => (
          <p key={a}>
            <strong>{a}</strong> · {b}
          </p>
        ))}
      </details>
    </section>
  );
}
function Flow({ id, x, results }) {
  const { t } = useText();
  const solar = id === 'pv' || id === 'combo',
    heat = id === 'accu' || id === 'conso';
  if (id === 'recharge')
    return (
      <div>
        <svg
          viewBox="0 0 280 58"
          style={{ width: '100%', maxHeight: 85 }}
          aria-hidden="true"
        >
          <rect
            x="5"
            y="6"
            width="258"
            height="46"
            rx="9"
            stroke="#c0e7ef"
            strokeWidth="2"
            fill="none"
          />
          <rect x="267" y="19" width="8" height="20" rx="3" fill="#c0e7ef" />
          <rect
            x="13"
            y="14"
            width={2.42 * x.start}
            height="30"
            fill="#83efd3"
          />
          <rect
            x={13 + 2.42 * x.start}
            y="14"
            width={2.42 * (x.end - x.start)}
            height="30"
            fill="#ffc346"
          />
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d={'M' + (13 + 24.2 * (i + 1)) + ' 14v30'}
              stroke="#092c42"
              strokeWidth="2"
            />
          ))}
        </svg>
        <small>
          {x.start} % → {x.end} % ·{' '}
          {t(
            'En jaune, la charge ajoutée',
            'Geel geeft de extra lading aan',
            'Yellow shows added charge',
          )}
        </small>
      </div>
    );
  if (!solar && !heat && id !== 'boiler' && id !== 'chauffe') return null;
  const total = solar ? x.peak * x.yieldPV : heat ? 24 : 100;
  const amount = solar
    ? total - results[2][1]
    : heat
      ? (x.charge ?? x.hours)
      : x.rise;
  const fraction = total ? amount / total : 0;
  const label = solar
    ? t(
        'Part solaire utilisée sur place',
        'Plaatselijk gebruikte zonnestroom',
        'Solar generation used on site',
      )
    : heat
      ? t('Durée sur 24 h', 'Duur op 24 uur', 'Time in 24 h')
      : t(
          'Écart sur une échelle de 100 °C',
          'Verschil op een schaal van 100 °C',
          'Rise on a 100°C scale',
        );
  return (
    <div>
      <svg
        viewBox="0 0 300 90"
        style={{ width: '100%', maxHeight: 120 }}
        aria-hidden="true"
        fill="none"
        stroke="#c0e7ef"
        strokeWidth="2.5"
        strokeLinejoin="round"
      >
        {solar ? (
          <>
            <path d="M6 59L19 21H82L69 59ZM12 40H76M40 21L27 59M61 21L48 59M37 59V72H17M37 72H59M128 42L162 12L196 42M136 36V74H188V36M153 74V50H169V74M243 76L268 9L293 76M251 52H286L246 73H292L251 52M242 36H294L268 21Z" />
            <path
              d="M82 42H125"
              stroke="#ffc346"
              strokeWidth={total ? 1 + 10 * fraction : 0}
            />
            <path
              d="M199 42H237"
              stroke="#83efd3"
              strokeWidth={total ? 1 + 10 * (1 - fraction) : 0}
            />
          </>
        ) : heat ? (
          <>
            <circle cx="45" cy="45" r="35" />
            <circle
              cx="45"
              cy="45"
              r="27"
              stroke="#ffc346"
              strokeWidth="9"
              pathLength="100"
              strokeDasharray={100 * fraction + ' 100'}
              transform="rotate(-90 45 45)"
            />
            <path d="M45 27V45H60M110 68V22H281V68ZM122 68V77M270 68V77" />
            {Array.from({ length: 24 }, (_, i) => (
              <rect
                key={i}
                x={117 + i * 6.6}
                y="30"
                width="4"
                height="30"
                stroke="none"
                fill={i < amount ? '#ffc346' : '#407283'}
              />
            ))}
          </>
        ) : (
          <>
            <rect x="36" y="7" width="64" height="76" rx="20" />
            <path d="M100 19H138V6M100 69H138V81M70 74V28" />
            <path d="M199 72V16" strokeWidth="13" stroke="#527f95" />
            <path d="M199 72" />
            <path
              d={'M199 72V' + (72 - 56 * fraction)}
              stroke="#ffc346"
              strokeWidth="13"
            />
            <circle cx="199" cy="72" r="11" fill="#ffc346" />
            <path d="M221 16H245M221 44H233M221 72H245" />
          </>
        )}
      </svg>
      <small>
        {label} ·{' '}
        {solar
          ? total
            ? Math.round(fraction * 100) + ' %'
            : '—'
          : amount + (heat ? ' h' : ' °C')}
      </small>
    </div>
  );
}
