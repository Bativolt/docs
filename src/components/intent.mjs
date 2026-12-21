// Match the full sentence before falling back to the general article index.
const intents = [
  [
    'communs',
    /communs?\b|communes\b|copropriete|gemeenschappelijke|shared areas|shared residential/,
    /controle|valid|ordre|ans|keuring|inspec|quand/,
  ],
  [
    'negatif',
    /negatif|defavor|afgekeurd|12 ou 18|18 mois|12 maanden|18 months/,
    /delai|mois|temps|acheter|achat|vente|months|maanden/,
  ],
  ['perdus', /plan|schema|drawing/, /perdu|duplicata|kwijt|lost/],
  [
    'plans',
    /plans?\b|schema|unifilaire|drawing|situatieplan/,
    /adapt|actualis|mettre a jour|refaire|modifi|bijwerk|updat|repass/,
  ],
  [
    'nouveau',
    /circuit|kring/,
    /ajout|nouve|rajout|supplementaire|new |extra|nieuwe/,
    /controle|reception|keur|inspection|tableau|oblig/,
  ],
  [
    'mineur',
    /prise|socket|stopcontact/,
    /ajout|rajout|extra|supplementaire/,
    /existant|existing|bestaande|controle|reception|inspection|keur/,
  ],
  [
    'tableau',
    /coffret|tableau|verde(el)?bord|consumer unit/,
    /remplac|change|modifi|vervang|replac/,
  ],
  [
    'important',
    /modifi|extension|wijzig|uitbreid|modification/,
    /importan|majeur|belangrijk|major|significant/,
  ],
  ['duree', /duree|combien de temps dure/, /visite|rendez vous/],
  ['renforcement', /renforc|augmenter la puissance/],
  [
    'validite',
    /valab|validi|combien (de |du )?temps|tout?e?s? les combien|tous les [0-9]+ ans|geld[iu]g|how long|hoe lang|duree|periode|frequence|expire|perime|echeance/,
    /controle|conform|rapport|certificat|en ordre|electric|keuring|inspec/,
  ],
  [
    'cuisine-hauteur',
    /cuisine|plan de travail|werkblad|worktop/,
    /prise|stopcontact|socket/,
    /haut|cm|distance|hoog|high/,
  ],
  [
    'chevet',
    /chevet|lit\b|bed\b|bedside/,
    /prise|interrupteur|socket|stopcontact/,
  ],
  [
    'lavabo',
    /lavabo|vasque|wastafel|basin/,
    /prise|hauteur|distance|cm|socket|stopcontact/,
  ],
  ['evier', /evier/, /prise|hauteur|distance/],
  ['commande-bain', /inter+up|interupt/, /bain|douche/],
  [
    'interrupteur',
    /inter+up|inter+ep|interu[pt]|schakelaar|switch/,
    /haut|hauteur|sol|posi|plac|combien|distance|cm|hoog|high|height|norm|regle|^inter+up/,
  ],
  ['applique', /applique/, /haut|miroir/],
  ['double', /prise double|double prise/, /compte|combien/],
  ['mixte', /mixte|gemengde|mixed circuit|prises? et (l )?eclairage/],
  ['test', /bouton test|testknop|test button/],
  ['gu10', /gu10/, /gu5/],
  ['kelvin', /kelvin|2700 k|3000 k/, /4000|choisir|salon|blanc/],
];
const fold = (w) => (w.length > 4 ? w.replace(/s$/, '') : w);
const excluded = new Set(
  'electricite electrique belgique belge maison appartement chez bonjour voudrais pouvez savoir besoin question avoir merci cela fait peu dois faire quoi veux pouvez quand passe passer autant suis ordre tout'.split(
    ' ',
  ),
);
export function recommended(parts, q, terms) {
  if (
    !parts ||
    /haute tension|non domest|niet huishoud|high voltage|non domestic|industri|france|suisse|quebec/.test(
      q,
    )
  )
    return;
  const rows = parts.filter((x) => x.id.startsWith('q-') && x.guide);
  const exact = rows.find((x) => x.heading === q);
  if (exact) return exact;
  if (/brul|fumee|incendie|etincelle|odeur/.test(q)) return;
  if (
    /negati|defavor|afgekeurd|echoue|failed/.test(q) &&
    !/mois|delai|maanden|months|vente|achat/.test(q)
  )
    return;
  const intent = intents.find(([, ...checks]) =>
    checks.every((re) => re.test(q)),
  );
  if (intent) return rows.find((x) => x.id === 'q-' + intent[0]);
  if (/quand|wanneer|when/.test(q) && /controle|keuring|inspection/.test(q)) return;
  const words = terms
    .filter((w) => w.length >= 2 && !excluded.has(w))
    .map(fold);
  if (words.length < 2) return;
  let best,
    score = 0;
  for (const r of rows) {
    const heading = r.heading.split(' ').map(fold);
    const matches = words.filter((w) => heading.includes(w)).length;
    if (matches < 2 || matches / words.length < 0.75) continue;
    const rank = matches / (words.length + 0.16 * heading.length);
    if (rank > score) {
      best = r;
      score = rank;
    }
  }
  return score > 0.53 ? best : undefined;
}
