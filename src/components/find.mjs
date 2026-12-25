import { recommended } from './intent.mjs';
const featured = {
  'salle de bains': 'blog/rgie-salle-de-bains-cables-prises',
  badkamer: 'blog/rgie-salle-de-bains-cables-prises',
  bathroom: 'blog/rgie-salle-de-bains-cables-prises',
  'panneaux solaires': 'formation-photovoltaique',
  pv: 'formation-photovoltaique',
  rgie: 'docs/guide-rgie/introduction',
  arei: 'docs/guide-rgie/introduction',
  terre: 'docs/infractions/resistance-terre-non-conforme',
  aarding: 'docs/infractions/resistance-terre-non-conforme',
  earthing: 'docs/infractions/resistance-terre-non-conforme',
  borne: 'bornes-recharge-belgique',
  laadpaal: 'bornes-recharge-belgique',
  charging: 'bornes-recharge-belgique',
};
const aliases = [
  ['rgie', 'arei'],
  [
    'pv',
    'solaire',
    'solaires',
    'panneaux',
    'photovoltaïque',
    'zonnepanelen',
    'solar',
    'fotovoltaïsch',
  ],
  ['différentiel', 'rcd', 'differentieel', 'aardlekschakelaar'],
  ['terre', 'aarding', 'earthing', 'grounding'],
  ['ev', 've', 'borne', 'wallbox', 'laadpaal', 'charging'],
  ['schéma', 'plan', 'schema', 'diagram'],
  ['contrôle', 'keuring', 'inspection'],
  [
    'prise',
    'prises',
    'stopcontact',
    'stopcontacten',
    'socket',
    'outlet',
    'contactdoos',
  ],
  ['hauteur', 'hoogte', 'haut', 'hoog', 'high', 'height'],
  ['sol', 'vloer', 'grond', 'floor'],
  ['douche', 'shower', 'bad', 'baignoire'],
  ['schakelkast', 'tableau', 'board', 'verdeelkast'],
  ['rapport', 'verslag', 'report'],
  ['sdb', 'bains', 'badkamer', 'bathroom'],
];
const normalize = (s) =>
  s
    .toLowerCase()
    .replace(/(\d)\s*[x×]\s*(?=\d)/g, '$1x')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
const groups = aliases.map((group) => group.map(normalize));
const stop = new Set(
  'veut dire quand dit dois faire svp bonjour merci aider please does mean says le la les un une de des du en pour avec sur het een van voor op the of for and in to quel quels quelle quelles a au aux ma mes mon je j tu il peut peux puis on doit dois faire faut place placer mettre installer est ce que qu dans si par comment pourquoi ou y a t combien l d moi ses son sa c ca vous votre avons quoi difference entre wat mag ik mijn hoe kan moet boven er bij is het aan plaatsen waar hoeveel do i what how can should it be above from put install my why are there many this which does is an at'.split(
    ' ',
  ),
);
export function prepare(pages) {
  return pages.map(({ title, url, sections }) => ({
    title,
    url,
    name: normalize(title),
    parts: sections.map(([id, h, p, guide]) => ({
      guide,
      id,
      h,
      heading: normalize(h),
      body: normalize(p),
      text: p.trim(),
    })),
  }));
}
function near(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return (
    a.slice(i + Number(a.length >= b.length)) ===
    b.slice(i + Number(b.length >= a.length))
  );
}
export function find(pages, query) {
  const q = normalize(query);
  const terms = [
    ...new Set(q.split(' ').filter((x) => x && !stop.has(x))),
  ].slice(0, 8);
  if (!terms.length) return [];
  // Route urgent symptoms before generic matches, including forum results.
  const socketFault =
    /\b(prise|fiche|stopcontact|stekker|outlet|socket|plug|steckdose|stecker)\b/.test(q) &&
    /\b(chauffe|surchauffe|chaude?|noirci[e]?|fondu[e]?|heet|warm|zwart|gesmolten|hot|overheat(s|ing)?|blackened|melted|heiss|uberhitzt|geschwarzt|geschmolzen)\b/.test(q);
  const fault =
    /\b(fumee|incendie|rook|brand|smoke|fire|rauch|feuer|qualm|brennt)\b/.test(q) ? '' :
    socketFault ? 'cas-1' :
    /panne de courant|coupure de courant|plus de courant|stroomuitval|geen stroom|stromausfall|kein strom|power (cut|outage)/.test(q) ? 'cas-2' :
    /differentiel|disjoncteur|automaat|aardlek|breaker|rcd|sicherung|schutzschalter|fi schalter/.test(q) &&
    /saute|declenche|valt uit|springt|trips|tripping|fliegt raus|lost .*aus/.test(q) ? 'cas-3' : null;
  if (fault !== null && (fault !== 'cas-3' || !pages.find(p => p.url.endsWith('/forum'))?.parts.some(p => p.heading === q))) {
    const page = pages.find(p => p.url.endsWith('/panne-electrique'));
    const part = page?.parts.find(p => p.id === fault);
    if (part?.text.trim()) {
      const text = part.text.trim();
      return [{
        title: page.title, url: page.url + (fault ? '#' + fault : ''),
        h: part.h, text, excerpt: text, priority: true, faultGuide: true, score: 9000, matched: terms.length,
      }];
    }
  }
  if (
    /decodeur|decoder|decrypter|ontcijfer|decode my|comprendre (mon |le |un )?(rapport|proces verbal)|expliquer (mon |le )?rapport|understand my (inspection )?report/.test(
      q,
    )
  ) {
    const page = pages.find((p) => p.url.endsWith('/decodeur-rapport'));
    if (page) {
      const text = page.parts[0].text.split('\n')[0];
      return [
        {
          url: page.url,
          title: page.title,
          h: '',
          text,
          excerpt: text,
          priority: true,
          matched: terms.length,
          score: 9000,
        },
      ];
    }
  }
  // Colour rules refer to insulated conductors, not lighting colours or an identification test.
  const conductorColour =
    /\b(couleurs?|kleuren?|colou?rs?|farb(?:e|en|code))\b/.test(q) &&
      /\b(cables?|fils?|conducteurs?|draden?|draad|geleiders?|kabels?|wires?|conductors?|leiters?|ader[n]?)\b/.test(q) ||
    /^(vert jaune|groen geel|green yellow|grun gelb)$/.test(q) ||
    /\b(bleu|blauw|blue|blau)\b/.test(q) &&
      /\b(sans neutre|zonder nul(?:geleider)?|no neutral|without neutral|ohne neutralleiter)\b/.test(q) ||
    /\b(l1|l2|l3)\b/.test(q) &&
      /brun noir gris|bruin zwart grijs|brown black gr[ae]y|braun schwarz grau/.test(q);
  if (conductorColour && !/\b(haute tension|hoogspanning|high voltage|hochspannung|din vde|nf c 15 100|nen 1010|allemagne|deutschland|frankreich|nederland|luxembourg|luxemburg)\b/.test(q)) {
    const page = pages.find(p => p.url.endsWith('/docs/guide-rgie/partie-5-choix-mise-en-oeuvre'));
    const part = page?.parts.find(p => p.id === 'couleurs-conducteurs-isoles');
    if (part?.text) {
      const excerpt = part.text.split('\n')[0];
      return [{title:page.title, url:page.url + '#' + part.id, h:part.h,
        text:part.text, excerpt, priority:true, score:9000, matched:terms.length}];
    }
  }
  if (/\b(quiz|quizz|qcm)\b/.test(q)) {
    const quiz = pages.find((p) => p.url.endsWith('/quiz-rgie'));
    if (quiz) {
      const track = /etudiant|student/.test(q)
        ? 'etudiant'
        : /\bpro\b|profession|professional/.test(q)
          ? 'pro'
          : /particulier|homeowner/.test(q)
            ? 'particulier'
            : '';
      const text = quiz.parts[0].text.split('\n')[0];
      return [
        {
          url: quiz.url + (track ? '#' + track : ''),
          title: quiz.title,
          text,
          h: '',
          matched: terms.length,
          excerpt: text,
          priority: true,
          score: 9000,
        },
      ];
    }
  }
  if (pages[0]?.url.startsWith('/de/')) {
    const match = [
      [/flacker|flimmer/, 'lampe-qui-clignote'],
      [/steckdos.*(hoh|hoch|boden)|(?:hoh|hoch|boden).*steckdos/, 'hauteur-prise-sol-belgique'],
      [/schaltplan|schaltplane|einlinienschema|lageplan/, 'docs/infractions/schema-electriques-absents'],
      [/prufbericht.*(lesen|pdf|auswerten)/, 'decodeur-rapport'],
      [/wesentliche anderung/, 'questions-controle-electrique','important'],
      [/neue.*stromkreis/, 'questions-controle-electrique','nouveau'],
      [/prufung|pruffrist|kontrollbesuch/, 'questions-controle-electrique','quand-controle-electrique'],
      [/kabelfarbe|leiterfarbe|farben.*leiter/, 'cables-electriques-belgique'],
      [/erdung|erdwiderstand/, 'docs/infractions/resistance-terre-non-conforme'],
      [/wallbox|ladestation/, 'bornes-recharge-belgique'],
      [/badezimmer|dusche|badewanne/, 'blog/rgie-salle-de-bains-cables-prises'],
      [/ohmsch/, 'formules-electriques', 'ohm'],
    ].find(([pattern]) => pattern.test(q));
    if (match) {
      const [, slug, anchor] = match;
      const page = pages.find(p => p.url === '/de/' + slug);
      const part = page?.parts.find(x => (!anchor || x.id === anchor) && x.text.length > 40);
      if (part) return [{ title:page.title, h:part.h, url:page.url + (anchor ? '#' + anchor : ''),
        text:part.text, excerpt:part.text.split('\n')[0], priority:true, score:9000, matched:terms.length }];
    }
  }
  const solarPage = [
    [/ombrage|masque solaire|schaduw|shading|shade mask/, 'masque-ombrage','lecture'],
    [/orientation|inclinaison|tableau correcteur|orientatie|helling|solar tilt|roof tilt|pvgis|production solaire|solar yield|zonneopbrengst/, 'production-solaire','base'],
    [/mppt|onduleur.*panneau|panneau.*onduleur|inverter.*panel|panel.*inverter|omvormer.*pane|pane.*omvormer/, 'panneaux-onduleur','mppt'],
    [/loi d ohm|ohm s law|wet van ohm/, 'formules-electriques','ohm'],
    [/formules? electrique|electrical formulas?|elektrische formules?/, 'formules-electriques','puissance'],
    [/effet joule|joule effect|jouleffect/, 'formules-electriques','joule'],
    [/facteur de puissance|power factor|arbeidsfactor/, 'formules-electriques','ac'],
  ].find(([pattern])=>pattern.test(q));
  if(solarPage&&!pages.find(p=>p.url.endsWith('/forum'))?.parts.some(p=>p.heading===q)){
    const [,slug,key]=solarPage;
    const page=pages.find(p=>p.url.endsWith('/'+slug));
    const part=page?.parts.find(p=>p.id===key);
    if(part?.text.trim()){
      const text=part.text.trim();
      return [{title:page.title,h:part.h,url:page.url,text,excerpt:text,priority:true,score:9000,matched:terms.length}];
    }
  }
  const energy = [
    [
      /accu(mulation|mulatie|miulation|mulateur)|chauffage accu|storage heat/,
      /calcul|cout|verbruik|cost|consomm/.test(q) ? 'accu' : 'depannage',
    ],
    [
      /combo|\bpac\b.*pv|pv.*\bpac\b|solar.*heat pump|warmtepomp.*zonne/,
      'combo',
    ],
    [
      /facture.*(augment|explos|cher|hausse)|bill.*(high|ris|up)|factuur.*stijg/,
      'facture',
    ],
    [
      /(?=.*(boiler|chauffe eau|water heater|hot water|tank))(?=.*(temps|duree|combien de temps|opwarm|tijd|how long|heating time))/,
      'chauffe',
    ],
    [
      /(?=.*(recharg|voiture|tesla|thuislad|laad|charging|charge my car))(?=.*(calcul|cout|prix|temps|duree|combien|cost|time|how long|how much|kost|\btijd|laadtijd|lang|bereken))/,
      'recharge',
    ],
    [/boiler|eau chaude|hot water/, 'boiler'],
    [
      /pompe a chaleur|warmtepomp|heat pump|radiateur|infrarouge|chauffage|\bpac\b/,
      'pac',
    ],
    [
      /central(e|es) (electrique|d energie)|arrive.*(electricite|maison)|recoit.*electricite|stroom.*thuis|power.*home/,
      'reseau',
    ],
    [
      /metier d electricien|devenir electricien|electrician career|beroep.*elektricien/,
      'metier',
    ],
    [
      /histoire.*electricite|history.*electricity|geschiedenis.*elektriciteit/,
      'histoire',
    ],
    [
      /^c est quoi l electricite$|what is electricity|wat is elektriciteit/,
      'bases',
    ],
    [/calcul.*(pv|solaire|photovolta)|solar calcul/, 'pv'],
    [/calcul.*(consomm|kwh)|appliance consumption|verbruik bereken/, 'conso'],
    [/calculateur|calculator|rekentool/, 'outils'],
  ].find(([re]) => re.test(q));
  if (
    energy &&
    !/\b(rgie|arei|cable|differentiel|disjoncteur|prise|keuring|breaker|socket)\b/.test(
      q,
    )
  ) {
    const page = pages.find((p) => p.url.endsWith('/calculateurs'));
    const part = page?.parts.find((p) => p.id === energy[1]) || page?.parts[0];
    if (part) {
      const text = part.text.split('\n')[0];
      return [
        {
          url: page.url + '#' + energy[1],
          title: page.title,
          h: part.h,
          text,
          excerpt: text,
          priority: true,
          score: 9000,
          matched: terms.length,
        },
      ];
    }
  }
  // Keep safety and location questions in the guides. For a mechanism,
  // open the corresponding interactive view and quote its static explanation.
  if (!/hauteur|bain|douche|bathroom|badkamer|haute tension|obligatoire|interdit|height|hoogte|norme|regle|keuring|defect|panne|clignot|knipper|flicker|disjoncteur|differentiel|breaker|\bcm\b/.test(q)) {
    const lesson = [
      [/va et vient|wisselschakel|two way switch/, 'interrupteurs', 'navettes'],
      [/permutateur|inverseur(?! de source| de reseau| de sens)|kruisschakel|intermediate switch/, 'interrupteurs', 'permutateur'],
      [/dimmer|variateur.*(led|lamp|lumi|unipolaire)/, 'interrupteurs', 'dimmer'],
      [/(interrupteur|switch).*bipolaire|^bipolaire$|dubbelpolig|double pole switch/,'interrupteurs','double'],
      [/interrupteur.*unipolaire|enkelpolig|single pole switch/,'interrupteurs','simple'],
      [/etoile triangle|ster driehoek|star delta/,'moteurs','demarrage'],
      [/moteur.*(sens|rotation)|sens.*moteur|motor.*(rotation|direction|draairichting)|draairichting.*motor/,'moteurs','sens'],
      [/\btn c s\b/,'regimes-de-terre','tncs'],
      [/\btn s\b/,'regimes-de-terre','tns'],
      [/\btn c\b/,'regimes-de-terre','tnc'],
      [/\b(regime|schema|systeme|stelsel) (de terre )?it\b|it earthing|it stelsel/,'regimes-de-terre','it'],
      [/schema(s)? (de |de liaison a la )?terre|regime(s)? de terre|aardingsstelsel|earthing systems?/,'regimes-de-terre','lettres'],
    ].find(([pattern])=>pattern.test(q));
    if (lesson && !pages.find(p=>p.url.endsWith('/forum'))?.parts.some(p=>p.heading===q)) {
      const [,slug,key]=lesson;
      const page=pages.find(p=>p.url.endsWith('/'+slug));
      const part=page?.parts.find(p=>p.id===key);
      if (part?.text.trim()) {
        const text=part.text.trim();
        return [{title:page.title,h:part.h,url:page.url+'?vue='+key,text,excerpt:text,priority:true,score:9000,matched:terms.length}];
      }
    }
  }
  const keys = terms.map((t) => groups.find((g) => g.includes(t)) || [t]);
  // Route requests for a drawing or exercise to the chapter itself.
  const visual =
    /fiche|schema interactif|illustr|dessin|quiz|exercice|simulateur|simulation|diagram|oefening|tekening|interactive|voorbeeld|visual|lesson|sch[eé]ma.*(douche|circuit mixte)/.test(
      q,
    );
  if (
    (visual || /ba4|ba5/.test(q)) &&
    !pages
      .find((p) => p.url.endsWith('/forum'))
      ?.parts.some((x) => x.heading === q)
  ) {
    const topic = [
      [/ba4|ba5/, 'competences'],
      [
        /douche|shower|baignoire|bath|badkamer/,
        /haut|elevation|hoog|height/.test(q) ? 'elevation' : 'volumes',
      ],
      [/circuit mixte|spots|gemengde|mixed circuit/, 'points'],
      [/milliamp/, 'unites'],
      [/30 ma|differentiel|differentieel|rcd/, 'differentiel'],
      [/terre|aarding|earth/, 'terre'],
      [
        /triphas|230 v|400 v|driefase|three phase/,
        /25 a|puissance|power|vermogen/.test(q) ? 'puissance' : 'reseau',
      ],
      [/unifilaire|position|eendraad|situatieplan|single line/, 'plans'],
      [/transformateur|cabine|transformer|substation/, 'cabine'],
      [/circuit dedie|dedicated|afzonderlijke kring/, 'dedie'],
      [/vente|verkoop|property sale/, 'vente'],
      [/modific|travaux|wijzig|major change/, 'travaux'],
      [/distribution|distributie/, 'distribution'],
    ].find(([re]) => re.test(q))?.[1];
    const hit =
      topic &&
      pages.find((p) => p.parts.some((x) => x.id === 'fiche-' + topic));
    if (hit) {
      const x = hit.parts.find((x) => x.id === 'fiche-' + topic);
      return [
        {
          title: hit.title,
          h: x.h,
          url: hit.url + '#' + x.id,
          text: x.text,
          excerpt: x.text.split('\n')[0],
          matched: terms.length,
          priority: true,
          score: 9000,
        },
      ];
    }
    if (
      /^(fiches?|fiches? (du )?rgie|arei fiches|rgie cards|quiz|exercices? rgie|fiches? interactives?)$/.test(
        q,
      )
    ) {
      const hub = pages.find((p) => p.url.endsWith('/fiches-rgie'));
      if (hub)
        return [
          {
            title: hub.title,
            h: '',
            url: hub.url,
            text: hub.parts[0].text,
            excerpt: hub.parts[0].text.split('\n')[0],
            matched: terms.length,
            priority: true,
            score: 9000,
          },
        ];
    }
  }
  const socket =
    /\b(prises?|stopcontacten|stopcontact|contactdoos|sockets?|outlets?)\b/.test(
      q,
    );
  const wet =
    /\b(douche|bain[s]?|sdb|shower|bathroom|badkamer|bad|baignoire)\b/.test(q);
  const height =
    socket &&
    /\b(hauteur|hoogte|hoog|high|height|sol|vloer|grond|floor|15 cm|25 cm)\b/.test(
      q,
    );
  const ungrounded =
    socket &&
    /sans terre|zonder aarding|without earth|ungrounded|sans mise a la terre/.test(
      q,
    );
  const count =
    socket &&
    /combien|nombre|hoeveel|how many|maximum/.test(q) &&
    /circuit|kring|groupe|group/.test(q);
  const route =
    /clignot|scintill|vacill|papillot|flikker|knipper|flicker|blink/.test(q) &&
    /lamp|spot|led|ampoul|eclair|licht|light|bulb|luminaire/.test(q)
      ? ['lampe-qui-clignote', 'compatibilite-spots-led', 'lumens-lux-watts']
      : /schema|plans?\b|eendraad|tekening|diagram|drawing/.test(q) &&
          /ordre|controleur|rapport|controle|incomplet|absent|manqu|conform|perdu|keurd|keuring|ontbre|orde|verslag|inspec|missing|incorrect|wrong|order|rejected/.test(
            q,
          )
        ? [
            'docs/infractions/schema-electriques-absents',
            'dossier-electrique-exemple',
            'docs/checklist/plans-schemas-electriques',
          ]
        : /appart|apartment|flat|logement|woning|studio/.test(q) &&
            /conform|norme|en ordre|keuring|in orde|compli|inspection|code/.test(
              q,
            ) &&
            !/solair|certificat|photovolt|zonne|solar/.test(q)
          ? [
              /bruxel|brussel|bxl/.test(q)
                ? 'mise-en-conformite-appartement-bruxelles'
                : 'questions-controle-electrique',
              'docs/checklist/dossier-electrique',
              'agences-agreees',
            ]
          : null;
  // A timing question is not a request to diagnose a dwelling or a report.
  // Specific negative-report or high-voltage cases retain their own routing.
  const inspectionTiming =
    !/apres (des |les )?travaux|borne|solaire|photovolta|vente|parties communes|copropriete/.test(
      q,
    ) &&
    /\b(quand|wanneer|when|how often|hoe vaak|periodicite|frequence)\b/.test(
      q,
    ) &&
    /\b(controle|keuring|keuren|inspection|conformity check|gelijkvormigheidscontrole|controlebezoek)\b/.test(
      q,
    ) &&
    !/negati|defavor|ongunst|afgekeur|fail|high voltage|haute tension|hoogspanning|non domest|non domestic|niet huishoud|industri/.test(
      q,
    );
  const primary = inspectionTiming
    ? 'questions-controle-electrique'
    : route
      ? route[0]
      : /3x230/.test(q) && /3x400/.test(q)
        ? 'types-raccordement-electrique-belgique'
        : count
          ? 'prise-belge-type-e'
          : ungrounded
            ? 'questions-controle-electrique'
            : /unifilaire|eendraad|single line/.test(q) &&
                /position|situatie|layout/.test(q)
              ? 'dossier-electrique-exemple'
              : /lumen/.test(q) && /lux/.test(q)
                ? 'lumens-lux-watts'
                : wet && socket
                  ? 'blog/rgie-salle-de-bains-cables-prises'
                  : height
                    ? 'hauteur-prise-sol-belgique'
                    : Object.hasOwn(featured, q)
                      ? featured[q]
                      : null;
  const exactLab = pages.flatMap((p) =>
    p.parts
      .filter((x) => x.id.startsWith('fiche-') && x.heading === q)
      .map((x) => ({ p, x })),
  )[0];
  if (exactLab) {
    const { p, x } = exactLab;
    return [
      {
        title: p.title,
        h: x.h,
        url: p.url + '#' + x.id,
        text: x.text,
        excerpt: x.text.split('\n')[0],
        priority: true,
        matched: terms.length,
        score: 9000,
      },
    ];
  }
  const results = [];
  const forum = pages.find((p) => p.url.endsWith('/forum'));
  const candidate = recommended(forum?.parts, q, terms);
  const suggestion =
    candidate &&
    ![
      'q-lampe-qui-clignote',
      'q-mise-en-conformite-appartement-bruxelles',
      'q-schema-electriques-absents',
    ].includes(candidate.id)
      ? candidate
      : null;
  const chosen =
    suggestion &&
    (!primary ||
      suggestion.heading === q ||
      inspectionTiming ||
      route ||
      suggestion.id === 'q-cuisine-hauteur' ||
      suggestion.id === 'q-lavabo' ||
      suggestion.id === 'q-evier' ||
      suggestion.id === 'q-chevet');
  if (chosen) {
    const guide = pages.find((p) => p.url === suggestion.guide);
    results.push({
      title: forum.title,
      url: forum.url + '#' + suggestion.id,
      h: suggestion.h,
      score: 8000,
      priority: true,
      matched: terms.length,
      text: suggestion.text,
    });
    if (guide)
      results.push({
        title: guide.title,
        url: guide.url,
        h: '',
        score: 7000,
        matched: 0,
        text: guide.parts[0].text,
      });
  }

  for (const { title, name, url, parts } of pages) {
    if (chosen && (url === forum.url || url === suggestion.guide)) continue;
    const order = inspectionTiming
      ? undefined
      : route?.findIndex((x) => url.endsWith('/' + x));
    if (order === -1) continue;
    let best;
    for (const { id, h, heading, body, text } of parts) {
      if (!text || (url.endsWith('/forum') && !id)) continue;
      let matched = 0,
        score = 0;
      for (let i = 0; i < terms.length; i++) {
        const term = terms[i];
        const value = name.includes(term)
          ? 15
          : heading.includes(term)
            ? 13
            : keys[i].some(
                  (a) =>
                    a.length > 2 && (name.includes(a) || heading.includes(a)),
                )
              ? 10
              : body.includes(term)
                ? 5
                : keys[i].some((a) => a.length > 2 && body.includes(a))
                  ? 3
                  : term.length >= 5 &&
                      (name + ' ' + heading)
                        .split(' ')
                        .some((w) => near(term, w))
                    ? 2
                    : 0;
        if (value) {
          score += value;
          matched++;
        }
      }
      const target = inspectionTiming
        ? id === 'quand-controle-electrique'
        : route
          ? !id
          : count
            ? id === 'nombre'
            : ungrounded
              ? /sans-terre|zonder-aarding|without-earth/.test(id)
              : wet && socket
                ? id.startsWith('4-')
                : !id;
      const priority = target && primary && url.endsWith('/' + primary);
      if (route && !inspectionTiming && !id) score += 2000 - order * 500;
      else if (
        !priority &&
        matched < Math.max(1, Math.ceil(terms.length * 0.55))
      )
        continue;
      if (priority) score += 500;
      if (url.endsWith('/forum') && id && heading === q) score += 400;
      if (name.includes(q)) score += id ? 15 : 24;
      if (heading.includes(q)) score += 24;
      if (body.includes(q)) score += 5;
      score += matched * matched * 3;
      if (!best || score > best.score)
        best = {
          title,
          h,
          url: url + (id ? '#' + encodeURIComponent(id) : ''),
          score,
          text,
          matched,
          priority,
        };
    }
    if (best) results.push(best);
  }
  return results
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((hit) => {
      const paragraphs = hit.text.split('\n').filter((p) => p.length >= 45);
      const rank = (p) => {
        const line = normalize(p);
        return keys.reduce(
          (n, g) => n + Number(g.some((k) => line.includes(k))),
          0,
        );
      };
      const excerpt = paragraphs
        .filter((p) => p.length <= 650)
        .sort((a, b) => rank(b) - rank(a))[0];
      return {
        ...hit,
        excerpt:
          hit.priority && paragraphs[0]?.length <= 650
            ? paragraphs[0]
            : excerpt,
      };
    });
}
