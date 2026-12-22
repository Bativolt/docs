// Entry, explanation, related guide. The search dialog only answers definition queries.
export const terms = [
  [
    'kw',
    'kW|kW|kW',
    'Le kilowatt mesure la puissance. Un radiateur de 2 kW peut appeler cette puissance à un instant donné. Sa consommation dépend du temps de chauffe.|De kilowatt meet vermogen. Een verwarming van 2 kW kan dat vermogen op een bepaald ogenblik vragen. Het verbruik hangt af van de verwarmingsduur.|A kilowatt measures power. A 2 kW heater can draw that much power at a given moment. Its energy use depends on heating time.',
    '/formules-electriques',
  ],
  [
    'kwh',
    'kWh|kWh|kWh',
    'Le kilowattheure mesure une énergie. Un appareil qui absorbe 2 kW en continu pendant 30 minutes consomme 1 kWh. Multipliez les kWh par le prix variable pour estimer la part variable du coût.|Een kilowattuur meet energie. Een toestel dat 30 minuten lang 2 kW opneemt verbruikt 1 kWh. Vermenigvuldig de kWh met het variabele tarief voor de variabele kosten.|A kilowatt-hour measures energy. A continuous 2 kW load running for 30 minutes uses 1 kWh. Multiply kWh by the variable tariff for the variable cost.',
    '/calculateurs',
  ],
  [
    'kwc',
    'kWc|kWp|kWp',
    'Le kilowatt-crête donne la puissance nominale photovoltaïque dans des conditions de référence. Dix modules de 450 Wc totalisent 4,5 kWc. Leur production annuelle se mesure en kWh.|Kilowattpiek geeft het nominale zonnevermogen onder referentievoorwaarden. Tien panelen van 450 Wp vormen 4,5 kWp. De jaaropbrengst meet je in kWh.|Kilowatt-peak is rated solar power under reference conditions. Ten 450 Wp panels make 4.5 kWp. Annual generation is measured in kWh.',
    '/production-solaire',
  ],
  [
    'mppt',
    'MPPT|MPPT|MPPT',
    'Le suivi du point de puissance maximale ajuste le point de fonctionnement des panneaux pour maximiser le produit tension × courant. Deux connecteurs peuvent partager un seul suiveur.|Een tracker zoekt het werkpunt met het grootste product van spanning en stroom. Twee aansluitingen kunnen één tracker delen.|Maximum power point tracking adjusts the operating point to maximise voltage times current. Two connectors may share one tracker.',
    '/panneaux-onduleur',
  ],
  [
    'voc',
    'Tension à vide|Openklemspanning|Open-circuit voltage',
    'Voc est la tension aux bornes d’un module sans courant de sortie. Elle augmente généralement au froid. Pour une chaîne en série, les tensions à vide s’additionnent.|Voc is de spanning van een paneel zonder uitgangsstroom. Ze stijgt meestal bij koude. In een seriestring tellen de spanningen op.|Voc is module voltage with no output current. It generally rises in the cold. Open-circuit voltages add in a series string.',
    '/panneaux-onduleur',
  ],
  [
    'azimut',
    'Azimut|Azimut|Azimuth',
    'L’azimut indique la direction horizontale. Avec la convention PVGIS, le sud vaut 0°, l’est −90° et l’ouest +90°. La pente du toit est une autre mesure.|Azimut geeft de horizontale richting. Bij PVGIS is zuid 0°, oost −90° en west +90°. De dakhelling is een andere maat.|Azimuth specifies horizontal direction. In PVGIS south is 0°, east −90° and west +90°. Roof pitch is a separate measurement.',
    '/production-solaire',
  ],
  [
    'ombre',
    'Masque d’ombrage|Schaduwprofiel|Shading mask',
    'Le masque trace la silhouette des obstacles depuis un point du toit. Quand le soleil passe derrière, sa lumière directe est bloquée à cet endroit. La lumière diffuse subsiste.|Het profiel toont obstakels vanaf één punt op het dak. Als de zon erachter staat, valt het directe licht daar weg. Diffuus licht blijft.|The mask traces obstacles seen from one roof position. When the sun passes behind them, direct light is blocked there. Diffuse light remains.',
    '/masque-ombrage',
  ],
  [
    'plans',
    'Schéma unifilaire|Eendraadsschema|Single-line diagram',
    'Ce dessin résume les circuits et leurs protections. Pour retrouver la prise C3 dans une pièce, cherchez le même repère sur le plan de position.|Deze tekening vat kringen en beveiligingen samen. Zoek C3 op het situatieplan om het stopcontact in de kamer te vinden.|This drawing summarises circuits and protective devices. Look up C3 on the layout plan to locate the socket in the room.',
    '/dossier-electrique-exemple',
  ],
  [
    'position',
    'Plan de position|Situatieplan|Layout plan',
    'Ce plan situe les points électriques dans le bâtiment. Le repère rattache chaque point au circuit correspondant du schéma unifilaire.|Dit plan toont de plaats van elk elektrisch punt in het gebouw. De code verwijst naar de kring op het eendraadsschema.|This plan locates electrical points in a building. Each identifier refers to a circuit on the single-line diagram.',
    '/dossier-electrique-exemple',
  ],
  [
    'pe',
    'Conducteur de protection|Beschermingsgeleider|Protective conductor',
    'Le PE relie des masses au système de protection. La mesure de la prise de terre ne démontre pas à elle seule que le PE arrive sans interruption à chaque prise.|De PE verbindt massa’s met het beveiligingssysteem. De meting van de aardelektrode bewijst op zich geen continuïteit tot elk stopcontact.|PE connects exposed conductive parts to the protection system. An electrode measurement alone cannot establish continuity to each socket.',
    '/regimes-de-terre',
  ],
  [
    'differentiel',
    'Interrupteur différentiel|Differentieelschakelaar|Residual current switch',
    'Il surveille le déséquilibre des courants qui traversent le dispositif. Sur un modèle marqué 40 A et 30 mA, 40 A indique le courant assigné et 30 mA la sensibilité différentielle.|Hij bewaakt de onbalans tussen de stromen door het toestel. Bij 40 A en 30 mA is 40 A de toegekende stroom en 30 mA de gevoeligheid.|It monitors imbalance in the currents passing through it. On a unit marked 40 A and 30 mA, 40 A is rated current and 30 mA is residual operating sensitivity.',
    '/fiches-rgie',
  ],
  [
    'puissance',
    'Puissance apparente|Schijnbaar vermogen|Apparent power',
    'En monophasé, multipliez la tension efficace par le courant efficace. À 230 V et 10 A, on obtient 2 300 VA. La puissance active en watts dépend aussi du facteur de puissance.|Vermenigvuldig bij één fase effectieve spanning en stroom. 230 V en 10 A geven 2 300 VA. Het actieve vermogen hangt ook af van de arbeidsfactor.|For single phase, multiply RMS voltage by RMS current. 230 V and 10 A give 2,300 VA. Active power also depends on power factor.',
    '/formules-electriques',
  ],
];
export const translate = (s, l) => s.split('|')[['fr', 'nl', 'en'].indexOf(l)];
export const fold = (s) =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
export function definition(query, lang, translateTerm = translate) {
  const term = fold(query)
    .replace(
      /^(?:(?:c est quoi|qu est ce qu un|qu est ce que|que veut dire|que signifie|definition|wat is|wat betekent|what is|define|what does|was ist|was bedeutet) )?(?:(?:le|la|un|une|les|du|de|l|het|een|a|an|the|ein|eine|der|die|das) )?/,
      '',
    )
    .replace(/ mean$/, '');
  const germanAliases = { plans: ['einstrich schema', 'einstrichschema', 'einpoliger schaltplan'], position: ['lageplan', 'positionsplan'], differentiel: ['differenzstrom schutzeinrichtung', 'fehlerstrom schutzeinrichtung', 'fi schalter', 'rcd'] };
  const item = terms.find(
    ([id, name]) =>
      fold(translateTerm(name, lang)) === term ||
      (lang === 'de' && germanAliases[id]?.includes(term)) ||
      (['pe', 'voc'].includes(id) && id === term),
  );
  if (!item) return null;
  return {
    title: translateTerm(item[1], lang),
    answer: translateTerm(item[2], lang),
    url:
      (lang === 'fr' ? '' : '/' + lang) +
      '/dictionnaire-electricite#' +
      item[0],
  };
}
