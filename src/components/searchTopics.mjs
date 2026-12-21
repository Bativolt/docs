// Stable editorial subjects. The visitor's words never become a storage key.
export const topics = [
  [
    'socket',
    /\b(prises?|stopcontact\w*|sockets?|outlets?)\b/,
    'hauteur-prise-sol-belgique',
    'Hauteur des prises|Hoogte van stopcontacten|Outlet heights',
  ],
  [
    'bath',
    /bain|douche|badkamer|shower|bathroom/,
    'maison-interactive#zone-2',
    'Salle de bains illustrée|Badkamer in beeld|Bathroom illustration',
  ],
  [
    'battery',
    /batter|thuisaccu/,
    'calculateurs#batterie',
    'Autonomie de la batterie|Autonomie thuisbatterij|Battery runtime',
  ],
  [
    'charge',
    /borne|laadpaal|laadpunt|charg(er|ing)|recharge/,
    'calculateurs#recharge',
    'Temps de recharge|Laadtijd|Charging time',
  ],
  [
    'solar',
    /solaire|photovolt|zonnepan|solar|\bpv\b/,
    'calculateurs#pv',
    'Production solaire|Zonneproductie|Solar output',
  ],
  [
    'heat',
    /chauffage|verwarming|heating|warmtepomp|pompe a chaleur|heat pump/,
    'calculateurs#chauffe',
    'Comparer les chauffages|Verwarming vergelijken|Compare heating',
  ],
  [
    'bill',
    /facture|factuur|bill|kwh/,
    'calculateurs#facture',
    'Calculer ma facture|Factuur berekenen|Estimate bill',
  ],
  [
    'plans',
    /schema|plan de position|diagram|situatieplan/,
    'dossier-electrique-exemple',
    'Exemple de plans|Voorbeeldplannen|Sample plans',
  ],
  [
    'report',
    /rapport|infraction|verslag|inbreuk|report|violation/,
    'decodeur-rapport',
    'Décoder un rapport|Verslag ontcijferen|Decode a report',
  ],
  [
    'inspection',
    /controle|conform|keuring|inspection/,
    'preparer-controle',
    'Préparer le contrôle|Keuring voorbereiden|Prepare for inspection',
  ],
  [
    'lighting',
    /lamp|licht|luminaire|lighting/,
    'lampe-qui-clignote',
    'Lampe qui clignote|Flikkerende lamp|Flickering light',
  ],
  [
    'fault',
    /panne|storing|outage|chauffe\b|tripping|saute\b|noircie|overheat|heet\b|rook|fumee|smoke|\bhot\b/,
    'panne-electrique',
    'Aide en cas de panne|Hulp bij storing|Fault help',
  ],
  [
    'other',
    /.*/,
    'bibliotheque-electricite',
    'Bibliothèque|Bibliotheek|Library',
  ],
];
export function subject(text) {
  const q = text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  const matches = topics.filter(([, pattern]) => pattern.test(q));
  return (
    ['fault', 'bath']
      .map((k) => matches.find(([id]) => id === k))
      .find(Boolean) || matches[0]
  );
}
