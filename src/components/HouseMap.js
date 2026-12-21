import React from 'react';
export const pins = [
  [43, 12],
  [27, 32],
  [59, 32],
  [29, 59],
  [58, 59],
  [86, 62],
  [37, 86],
  [9, 55],
];
export default function HouseMap() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 840 630"
      fill="none"
      stroke="#153652"
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#bfe7f4" />
          <stop offset="1" stopColor="#f5f9ed" />
        </linearGradient>
        <pattern id="pv" width="38" height="22" patternUnits="userSpaceOnUse">
          <rect
            width="38"
            height="22"
            fill="#234e7b"
            stroke="#9bd0ec"
            strokeWidth="1.5"
          />
        </pattern>
        <pattern id="soil" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="m2 8 6 -6" stroke="#527086" strokeWidth="2" />
        </pattern>
      </defs>
      <path fill="url(#sky)" stroke="none" d="M0 0H840V630H0Z" />
      <circle cx="719" cy="86" r="43" fill="#ffcc58" stroke="none" />
      <path
        stroke="white"
        strokeWidth="13"
        d="M48 97h70m-44-17h58m566 106h67"
      />
      <path
        fill="#92c6b7"
        stroke="none"
        d="M0 386Q83 221 229 388T560 347Q739 203 840 287V490H0Z"
      />
      <path fill="#25455b" d="M0 462H840V630H0Z" />
      <path fill="url(#soil)" d="M0 462H840V630H0Z" />
      <path
        fill="#509e83"
        d="M20 390Q-4 341 49 234Q89 246 97 348Q97 407 20 390Z"
      />
      <path d="M49 460V335l18-18m-18 47-13-17" />
      <path fill="#ffe8b7" d="M84 462v-52h19v52m-23-52v-16h27v16Z" />
      <path fill="#fff" d="M137 148L386 22L635 148V600H137Z" />
      <path fill="#386386" d="M108 152L386 9L664 152H638L386 34L138 152Z" />
      <path fill="url(#pv)" d="M165 135L387 24L600 135Z" />
      <path fill="#d9eef2" d="M147 159H378V302H147Z" />
      <path fill="#ffedcb" d="M394 159H625V302H394Z" />
      <path fill="#fff1dc" d="M147 316H378V452H147Z" />
      <path fill="#d8ebe8" d="M394 316H625V452H394Z" />
      <path fill="#dce4ec" d="M147 469H625V591H147Z" />
      <path fill="#e6edf7" d="M635 282H824V462H635Z" />
      <path fill="#34536b" d="M635 269H832V285H635Z" />
      <path fill="#fff" d="M168 249h181l-16 40H184Z" />
      <path d="M183 249v-51q0-19 19-14l6 4m-11 9 20-15m-12 24 4 5m5-12 4 5m-25 85v10m128-10v10" />
      <path
        fill="#70bbc3"
        d="M408 229h33v60h-33zm33 17h152q16 0 16 16v27H441Z"
      />
      <path fill="white" d="M444 245q0-29 52-12v12Z" />
      <path d="M425 290v9m168-9v9M570 159v25" />
      <path fill="#ffbe40" d="M549 204h42l-12-19h-18Z" />
      <rect x="178" y="373" width="160" height="63" rx="16" fill="#5ba897" />
      <path
        fill="#91cbbb"
        d="M164 435v-40q10-10 24 0v17h136v-17q10-10 24 0v40Z"
      />
      <path d="M182 436v13m148-13v13M256 411v-35" />
      <path fill="white" d="M404 389H613V451H404Z" />
      <path d="M467 390v60m69-60v60m-119-48h23m111 0h27m-160-14v-19q6-9 13 0" />
      <path fill="#384e65" d="M475 405H527V438H475Z" />
      <path fill="#eee" d="M544 350h61l-20-15v-18h-21v18Z" />
      <path fill="#4ba5b3" d="M651 428v-28l26-8 24-30h58l28 30 21 6v30Z" />
      <path fill="white" d="M688 392l18-23h49l21 23Z" />
      <path d="M729 369v23" />
      {[682, 777].map((x) => (
        <circle key={x} cx={x} cy="429" r="17" fill="#284358" />
      ))}
      <path fill="white" d="M646 310h33v41h-33Z" />
      <path d="M659 353q-5 35 26 28" />
      <rect x="176" y="490" width="93" height="75" rx="6" fill="white" />
      {[0, 1].map((i) => (
        <g key={i} transform={'translate(187 ' + (505 + 29 * i) + ')'}>
          <path fill="#aacad6" d="M0 0h70v16H0Z" />
          <path d="M15 0v16M30 0v16M45 0v16M60 0v16" />
        </g>
      ))}
      <path d="M221 490v-20m0 96v24M524 499v-29h55v24" />
      <rect x="507" y="497" width="89" height="84" rx="18" fill="#f9fbff" />
      <path d="M511 521h81m-55 15h29" />
      <path stroke="#90bd6d" strokeWidth="9" d="M0 460h130m509 0h201" />
    </svg>
  );
}
