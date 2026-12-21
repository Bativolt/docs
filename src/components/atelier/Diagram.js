import React from 'react';
import s from './lab.module.css';
const gold = '#ffcb57',
  cyan = '#69e0de',
  dim = '#7595ae',
  paper = '#f2f8ff',
  ink = '#092139';
function T({ x, y, c = paper, size = 17, children }) {
  return (
    <text
      x={x}
      y={y}
      fill={c}
      stroke="none"
      fontSize={size}
      fontWeight="700"
      textAnchor="middle"
    >
      {children}
    </text>
  );
}
function Dot({ x, y, on = true, r = 6 }) {
  return (
    <circle
      cx={x}
      cy={y}
      r={r}
      fill={on ? gold : ink}
      stroke={on ? gold : dim}
    />
  );
}
function Box({ x, y, w, h, on = false, children }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="7"
        fill={on ? '#443d29' : ink}
        stroke={on ? gold : dim}
      />
      {children}
    </g>
  );
}
function Socket({ x, y, on }) {
  return (
    <g transform={'translate(' + x + ',' + y + ')'} stroke={on ? gold : dim}>
      <circle r="12" fill={ink} />
      <path strokeWidth="4" d="M-5 3h.2M5 3h.2M0 -5h.2" />
    </g>
  );
}
function Sheet({ id, b, t, amps }) {
  const a = b ? dim : gold,
    c = b ? gold : dim;
  const num = (n) => String(n).replace('.', t(',', ',', '.'));
  switch (id) {
    case 'reseau':
      return (
        <>
          {['L1', 'L2', 'L3', 'N'].slice(0, b ? 4 : 3).map((x, i) => (
            <g key={i} transform={'translate(0 ' + (32 + i * 43) + ')'}>
              <T x={36} y="6" c={i === 3 ? cyan : paper}>
                {x}
              </T>
              <path d="M65 0H344" stroke={i === 3 ? cyan : dim} />
            </g>
          ))}
          <path d="M110 38V69" strokeDasharray="3 4" stroke={gold} />
          <path d="M104 44l6-7 6 7M104 63l6 7 6-7" stroke={gold} />
          <T x="162" y="60" c={gold}>
            {b ? 400 : 230} V
          </T>
          {b && (
            <>
              <path d="M250 125V154" strokeDasharray="3 4" stroke={cyan} />
              <path d="M244 130l6-7 6 7M244 149l6 7 6-7" stroke={cyan} />
              <T x="299" y="146" c={cyan}>
                230 V
              </T>
            </>
          )}
        </>
      );
    case 'puissance':
      return (
        <>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={'translate(0 ' + (32 + 43 * i) + ')'}>
              <T x="38" y="6">
                L{i + 1}
              </T>
              <rect
                x="70"
                y="-10"
                width={(185 * amps) / 40}
                height="20"
                rx="6"
                fill={!i || b ? gold : '#24445f'}
                stroke="none"
              />
              <T x="302" y="6" c={!i || b ? paper : dim}>
                {!i || b ? amps + ' A' : '—'}
              </T>
            </g>
          ))}
          <T x="183" y="169" c={cyan} size="23">
            {num((((b ? Math.sqrt(3) * 400 : 230) * amps) / 1000).toFixed(2))}{' '}
            kVA
          </T>
        </>
      );
    case 'unites':
      return (
        <>
          <T x="180" y="46" size="28">
            {b ? 300 : 30} mA
          </T>
          {Array.from({ length: 10 }, (_, i) => (
            <rect
              key={i}
              x={26 + 31 * i}
              y="72"
              width="26"
              height="36"
              rx="4"
              stroke="none"
              fill={b || i === 0 ? gold : '#385973'}
            />
          ))}
          <T x="180" y="155" c={cyan} size="27">
            {num(b ? 0.3 : 0.03)} A
          </T>
        </>
      );
    case 'plans':
      return (
        <>
          <path
            d="M22 22H338V128H22ZM195 22V69M195 107V128M195 107A38 38 0 0 0 233 69H195M38 40H109V78H38ZM44 49H102M253 40H322V65H253ZM272 72h30v17h-30Z"
            stroke={dim}
          />
          {[100, 283].map((x, i) => (
            <g key={x}>
              <Socket x={x} y={115} on={i === b} />
              <T x={x + 29} y="120" c={i ? c : a}>
                C{i + 1}
              </T>
              <path
                stroke={i ? c : a}
                strokeDasharray="3 5"
                d={'M' + x + ' 131v23'}
              />
              <Dot x={x} y={164} on={i === b} />
            </g>
          ))}
          <T x="37" y="170">
            C
          </T>
          <path d="M56 164H90M111 164H272" />
        </>
      );
    case 'differentiel':
      return (
        <>
          <rect
            x="92"
            y="10"
            width="176"
            height="170"
            fill="#e2ecf1"
            stroke="none"
            rx="10"
          />
          <path d="M92 37H268M92 149H268" stroke="#7c93a6" />
          {[129, 231].map((x) => (
            <g key={x}>
              <circle cx={x} cy="24" r="7" stroke={ink} />
              <circle cx={x} cy="164" r="7" stroke={ink} />
            </g>
          ))}
          <rect x="110" y="56" width="35" height="42" rx="4" fill={ink} />
          <rect
            x="107"
            y="64"
            width="41"
            height="19"
            rx="3"
            fill={cyan}
            stroke={ink}
          />
          <T x="127" y="129" c={ink}>
            T
          </T>
          {['40 A', '30 mA'].map((x, i) => (
            <g key={x}>
              <rect
                x="157"
                y={51 + 42 * i}
                width="101"
                height="36"
                rx="4"
                stroke="none"
                fill={i === b ? gold : 'transparent'}
              />
              <T x="207" y={75 + 42 * i} c={ink} size="21">
                {x}
              </T>
            </g>
          ))}
        </>
      );
    case 'terre':
      return (
        <>
          <path
            d="M24 128H336M32 145h27m98 0h20m34 16h40m41-18h16"
            stroke={dim}
          />
          <path d="M91 96V168" stroke={a} strokeWidth="6" />
          <path d="M91 96V52H266" stroke={c} strokeWidth="4" />
          <Dot x={91} y={96} />
          <Socket x={278} y={52} on={b} />
          <T x="279" y="90" c={c}>
            C2
          </T>
          <T x="173" y="40" c={c}>
            PE
          </T>
          <T x="117" y="164" c={a}>
            Ω
          </T>
          <path stroke={a} d="M71 150q-11 11 0 22m-14-31q-21 19-4 38" />
        </>
      );
    case 'dedie':
      return (
        <>
          <Box x={23} y={40} w={72} h={107}>
            <path d="M36 60h45M36 82h45M36 104h45M36 126h45" stroke={dim} />
          </Box>
          <path d="M95 82H202" stroke={gold} strokeWidth="4" />
          <Box x={203} y={25} w={114} h={127} on>
            <path d="M207 54H312m-20-14h7" stroke={gold} />
            {b ? (
              <path d="M244 79c-17 13 15 19 0 40m18-40c-17 13 15 19 0 40m18-40c-17 13 15 19 0 40" />
            ) : (
              <path d="M218 111H302M225 100q5-37 13 0m9 0q5-37 13 0m9 0q5-37 13 0" />
            )}
          </Box>
          <T x="258" y="177" c={gold}>
            {b ? '2 600' : '2 100'} W
          </T>
        </>
      );
    case 'points':
      return (
        <>
          {Array.from({ length: 7 }, (_, i) => (
            <Socket key={i} x={42 + 46 * i} y={34} on />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <g
              key={i}
              transform={'translate(' + (72 + 72 * i) + ' 94)'}
              stroke={b && i > 1 ? cyan : gold}
            >
              <circle r="15" />
              <path d="M-10 -10L10 10M-10 10L10 -10" />
            </g>
          ))}
          <path d={b ? 'M44 119v6h128v-6' : 'M44 119v6h272v-6'} stroke={gold} />
          {b ? <path d="M188 119v6h128v-6" stroke={cyan} /> : null}
          <T x="180" y="166" size="25" c={b ? '#ffb29c' : gold}>
            {b ? '7 + 2 = 9' : '7 + 1 = 8'}
          </T>
        </>
      );
    case 'travaux':
      return (
        <>
          <Box x={26} y={22} w={117} h={143}>
            <path
              d="M44 43h74M44 60h57M44 80h59M44 100h74M44 122h59"
              stroke={dim}
            />
          </Box>
          <path d="M144 60h166" stroke={gold} />
          <T x="171" y="45">
            C
          </T>
          <Socket x={231} y={60} on />
          <Socket x={b ? 291 : 313} y={60} on />
          {b ? (
            <>
              <path d="M144 128h152" stroke={cyan} />
              <T x="171" y="114">
                D
              </T>
              <Box x="272" y="104" w="50" h="51" on>
                <path d="M280 120h34v26h-34Z" />
              </Box>
            </>
          ) : (
            <path d="M264 84h45l-6 -7m6 7-6 7" stroke={cyan} />
          )}
        </>
      );
    case 'volumes':
      return b ? (
        <>
          <rect
            x="37"
            y="11"
            width="286"
            height="168"
            rx="44"
            fill="#154e61"
            stroke={cyan}
          />
          <rect
            x="81"
            y="55"
            width="198"
            height="80"
            rx="7"
            fill="#53452a"
            stroke={gold}
          />
          <T x="180" y="102" c={gold}>
            V1
          </T>
          <T x="180" y="40" c={cyan}>
            V2
          </T>
          <path d="M233 135V179M229 135h8m-8 44h8" />
          <T x="194" y="164">
            60 cm
          </T>
        </>
      ) : (
        <>
          <path d="M22 31H338" />
          <path d="M53 31a127 127 0 0 0 254 0Z" fill="#53452a" stroke={gold} />
          <path d="M180 31v127" strokeDasharray="5 5" />
          <Dot x={180} y={31} />
          <T x="130" y="86" c={gold}>
            V1
          </T>
          <T x="224" y="86">
            {num('1.20')} m
          </T>
        </>
      );
    case 'elevation':
      return (
        <>
          <path d="M26 12V167H333" />
          <rect
            x="28"
            y={b ? 20 : 32}
            width="146"
            height={b ? 147 : 135}
            fill="#53452a"
            stroke={gold}
          />
          <path d="M26 32H318" strokeDasharray="4 5" />
          <T x="275" y="56">
            {num('2.25')} m
          </T>
          <path d={'M26 ' + (b ? 20 : 41) + 'h50v11m-9 0h18'} stroke={cyan} />
          <Dot x="29" y={b ? 20 : 41} />
          <T x="100" y="93" c={cyan}>
            {num(b ? '2.45' : '2.10')} m
          </T>
          <T x="100" y="127" c={gold}>
            V1
          </T>
        </>
      );
    case 'vente':
      return (
        <>
          <path d="M65 94H296l-9-8m9 8-9 8" stroke={gold} />
          {[67, 290].map((x, i) => (
            <g key={x}>
              <Box x={x - 52} y={55} w={104} h={78} on={i === b}>
                <path d={'M' + (x - 52) + ' 75h104m-80-26v12m54-12v12'} />
                <T x={x} y="108" size="15">
                  {i
                    ? b
                      ? '15.01.27'
                      : '15.09.27'
                    : b
                      ? '15.01.26'
                      : '15.03.26'}
                </T>
              </Box>
            </g>
          ))}
          <T x="179" y="79" c={gold}>
            {b ? 12 : 18} {t('mois', 'mnd', 'mo')}
          </T>
        </>
      );
    case 'competences':
      return (
        <>
          <Box x={50} y={23} w={260} h={145}>
            <circle cx="108" cy="69" r="19" fill={gold} stroke="none" />
            <path d="M72 120q5-54 72 0Z" fill={gold} stroke="none" />
            <T x="108" y="148">
              BA{b ? 5 : 4}
            </T>
            {[
              t('Activité', 'Taak', 'Task'),
              t('Site', 'Locatie', 'Site'),
              t('Durée', 'Duur', 'Duration'),
            ].map((x, i) => (
              <g key={x}>
                <path d={'M168 ' + (55 + 38 * i) + 'l5 5 9-11'} stroke={cyan} />
                <T x="241" y={61 + 38 * i}>
                  {x}
                </T>
              </g>
            ))}
          </Box>
        </>
      );
    case 'cabine':
      return (
        <>
          <path d="M20 93H146" stroke={a} />
          <path d="M214 93H340" stroke={c} />
          <circle cx="160" cy="93" r="37" stroke={a} />
          <circle cx="200" cy="93" r="37" stroke={c} />
          <T x="66" y="78" c={a}>
            15 kV
          </T>
          <T x="294" y="78" c={c}>
            400 V
          </T>
          <path d="M238 32V158" strokeDasharray="4 6" />
          <T x="180" y="164" c={gold}>
            {t('Livre', 'Boek', 'Book')} {b ? 1 : 2}
          </T>
        </>
      );
    case 'distribution':
      return (
        <>
          <path
            d="M25 146L60 32L95 146M30 58H90M21 85H99M40 102l44 28M80 102l-44 28M90 58Q114 96 140 85"
            stroke={a}
          />
          <Box x="140" y="58" w="65" h="75" on={!b}>
            <T x="173" y="99" size="15">
              kWh
            </T>
          </Box>
          <path
            d="M205 85H245V147H334V74L289 38L245 74V85M265 98h49v34h-49Z"
            stroke={c}
          />
          <T x="180" y="175" c={gold}>
            {t('Livre', 'Boek', 'Book')} {b ? 1 : 3}
          </T>
        </>
      );
  }
}
export default function Diagram({ id, b, t, label, amps = 25 }) {
  return (
    <svg
      className={s.svg}
      viewBox="0 0 360 190"
      role="img"
      aria-label={label}
      fill="none"
      stroke={paper}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Sheet id={id} b={b} t={t} amps={amps} />
    </svg>
  );
}
