// The matches identify topics only. No pass/fail decision from keywords or values.
export const topics = [
  [
    'plans',
    /\b(schemas?|unifilaire\w*|eendraad\w*|single line|one line|wiring diagram\w*|plans? (de )?(position|situation|implantation)|situatie(plan|schema|tekening)\w*|layout plan\w*|location plan\w*|electrical drawings?|einstrich ?schema\w*|einpolig\w* schaltplan\w*|lageplan\w*)\b/,
    'schema-electriques-absents',
    'Schémas et plans|Schema’s en plannen|Diagrams and plans',
    'Le schéma unifilaire décrit les circuits. Le plan de position situe les points dans le logement. « Pas en ordre » peut désigner une pièce manquante ou un écart avec la réalité.|Het eendraadsschema toont de kringen. Het situatieplan toont de plaats van de punten. Er kan een document ontbreken of de situatie kan afwijken van de tekening.|The single-line diagram describes circuits. The layout plan locates points in the home. The issue could be a missing drawing or a mismatch with the installation.',
    'Quel document et quel repère faut-il corriger ? Par exemple, C3 est-il indiqué au bon endroit sur les deux dessins ?|Welk document en welke code moeten worden aangepast? Komt C3 op beide tekeningen overeen?|Which document and reference need correction? Does C3 refer to the same point on both drawings?',
  ],
  [
    'earth',
    /resistance de dispersion de la prise de terre|resistance (de |d |a la )?(la )?(prise de |dispersion |mise a la )?(de )?terre|resistance de dispersion|boucle de terre|electrode de terre|aardingslus|aardingsweerstand|spreidingsweerstand|earth (electrode )?resistance|ground resistance|erdungswiderstand|ausbreitungswiderstand/,
    'resistance-terre-non-conforme',
    'Résistance de terre|Aardingsweerstand|Earth resistance',
    'La mesure en ohms concerne le contact de la prise de terre avec le sol. Elle ne confirme pas la continuité de chaque prise du logement.|De meting in ohm betreft het contact tussen de aardelektrode en de grond. Ze bewijst de continuïteit van de afzonderlijke stopcontacten niet.|The reading in ohms concerns the earth electrode’s contact with the soil. It does not prove continuity at each socket.',
    'Quelle valeur a été mesurée et quel critère le contrôleur applique-t-il à cette installation ?|Welke waarde werd gemeten en welk criterium geldt voor deze installatie?|What value was measured and which criterion applies to this installation?',
  ],
  [
    'pe',
    /aarding van de stopcontacten|continuite de la mise a la terre|\bpe\b|conducteurs? de protection|continuite (du |de |d |des |la )*(terre|protection)|prises? (de courant )?(sans|non reliee?s? a la|non raccordee?s? a la) terre|continuite des contacts de terre|contact de terre|terre non raccordee|absence de terre|broche de terre|geen aarding|aardingscontact|beschermingsgeleider|stopcontact\w* zonder aarding|earth continuity|protective conductor|unearthed socket|ungrounded outlet|schutzleiter\w*|schutzkontakt\w*/,
    'absence-terre-sur-prises',
    'Prises et conducteur de protection|Stopcontacten en beschermingsgeleider|Sockets and protective conductors',
    'Le PE est le conducteur de protection. La présence visible d’une broche de terre ne prouve pas que le chemin de protection est continu.|PE is de beschermingsgeleider. Een zichtbare aardpen bewijst geen doorlopende verbinding.|PE means protective conductor. A visible earth pin is not proof of a continuous protective path.',
    'Quels points sont concernés et quelle continuité a été vérifiée ?|Welke punten zijn betrokken en welke continuïteit werd gecontroleerd?|Which points are affected and what continuity was checked?',
  ],
  [
    'bond',
    /canalisations principales d eau|equipotent|potentialvereffening|potentiaalvereffening|earth bonding|main bonding|supplementary bonding|potentialausgleich|potenzialausgleich/,
    'liaisons-equipotentielles-non-realisees',
    'Liaisons équipotentielles|Equipotentiale verbindingen|Equipotential bonding',
    'Ces liaisons limitent les différences de potentiel entre éléments conducteurs. Une remarque sur une conduite ne signifie pas à elle seule que la terre du bâtiment manque.|Deze verbindingen beperken spanningsverschillen tussen geleidende delen. Een opmerking over een leiding betekent niet automatisch dat de aarding ontbreekt.|Bonding limits voltage differences between conductive parts. A remark about a pipe alone does not mean the building lacks an earth electrode.',
    'Quelle partie métallique est visée ? S’agit-il de la liaison principale ou supplémentaire ?|Welk metalen deel wordt bedoeld? Gaat het om de hoofdverbinding of een bijkomende verbinding?|Which metal part is involved? Is this main or supplementary bonding?',
  ],
  [
    'insulation',
    /isolement|isolatie(weerstand|fout|meting)?\b|insulation|megohm|isolationswiderstand|isolationsmessung/,
    'perte-electricite-isolation',
    'Résistance d’isolement|Isolatieweerstand|Insulation resistance',
    'Cette mesure évalue l’isolation électrique. Un résultat global ne désigne pas à lui seul un appareil défectueux. Recopiez la valeur et l’unité exactement.|Deze meting beoordeelt de elektrische isolatie. Een globale waarde wijst op zichzelf geen defect toestel aan. Neem waarde en eenheid exact over.|This checks electrical insulation. A combined reading alone cannot identify a faulty appliance. Keep the original value and unit.',
    'Quel circuit a été mesuré, sous quelles conditions et avec quelle tension d’essai ?|Welke kring werd gemeten, onder welke omstandigheden en met welke testspanning?|Which circuit was measured, under what conditions and at what test voltage?',
  ],
  [
    'rcd',
    /differentiel|differentieel|differential|verliesstroom|aardlek|\b(rcd|ddr|rcbo|rccb)\b|residual current|differenzstrom|fehlerstrom|fi schalter/,
    'circuits-non-proteges-differentiel',
    'Protection différentielle|Differentieelbeveiliging|Residual current protection',
    'Le rapport peut viser une protection absente, les circuits couverts ou le résultat d’un essai. Une mention de 30 mA seule ne tranche pas entre ces cas.|Het kan gaan om een ontbrekend toestel, de beveiligde kringen of een testresultaat. De vermelding 30 mA alleen geeft geen uitsluitsel.|This may concern missing protection, circuit coverage or a test result. A 30 mA marking alone cannot distinguish these cases.',
    'Quel dispositif et quels circuits sont cités ? Le rapport mentionne-t-il un échec à l’essai ?|Welk toestel en welke kringen worden genoemd? Is een test mislukt?|Which device and circuits are cited? Was a failed test recorded?',
  ],
  [
    'board',
    /reperage|reperes de maniere|identificatie van de bedienings|etiquetage|identification des circuits|tableau (de distribution|electrique|de repartition)|coffret|schakelbord|verdeelkast|kringidentificatie|circuit labell?ing|distribution board|consumer unit|fuse box|stromkreiskennzeichnung|verteilerkasten|sicherungskasten/,
    'tableau-electrique-non-conforme',
    'Tableau et repérage|Verdeelbord en markering|Board and labelling',
    'Un repère permet de retrouver un circuit sur le schéma et au tableau. Une observation sur le coffret peut aussi concerner son enveloppe ou une ouverture.|Een code koppelt een kring op het schema aan het bord. De opmerking kan ook de behuizing of een opening betreffen.|A label connects a circuit on the diagram to the board. A remark can also concern the enclosure or an opening.',
    'Quel tableau est visé ? La remarque porte-t-elle sur les étiquettes ou la protection contre les contacts ?|Welk bord wordt bedoeld? Gaat het om markering of bescherming tegen aanraking?|Which board is involved? Is this about labels or protection against contact?',
  ],
  [
    'overcurrent',
    /surintensite|calibre (du |des |de la )?(disjoncteur|fusible|protection)|section (du |des |de )?(cable|conducteur|fil)|overstroom|doorsnede|overcurrent|breaker rating|conductor size|uberstrom|leiterquerschnitt/,
    '/docs/guide-rgie/partie-4-mesures-protection',
    'Section et protection contre les surintensités|Doorsnede en overstroombeveiliging|Conductor size and overcurrent protection',
    'Le contrôleur compare la protection et les conducteurs du circuit. Une section en mm² ou une valeur en ampères isolée ne suffit pas à choisir un disjoncteur.|De keurder vergelijkt beveiliging en geleiders. Een doorsnede in mm² of een stroomwaarde alleen volstaat niet om een automaat te kiezen.|The inspector compares circuit protection with the conductors. A wire size or current rating alone cannot establish which breaker is suitable.',
    'Quel tronçon, quelle section et quelle protection faut-il faire vérifier ensemble ?|Welk deel, welke doorsnede en welke beveiliging moeten samen gecontroleerd worden?|Which run, conductor size and protective device need to be assessed together?',
  ],
  [
    'mixed',
    /circuits? mixtes?|gemengde (stroom)?kring|mixed circuit|gemischt\w* stromkreis/,
    'circuits-mixtes-non-conformes',
    'Circuit mixte|Gemengde kring|Mixed circuit',
    'Un même circuit dessert des prises et de l’éclairage. Le motif précis peut concerner le décompte des points, les conducteurs ou la protection.|Eén kring voedt stopcontacten en verlichting. De opmerking kan over het aantal punten, de geleiders of de beveiliging gaan.|One circuit supplies both sockets and lighting. The remark may concern the point count, conductors or protection.',
    'Quel circuit et quel critère ont conduit à cette remarque ?|Welke kring en welk criterium gaven aanleiding tot deze opmerking?|Which circuit and criterion led to this remark?',
  ],
  [
    'ip',
    /indice de protection|\bip *[x0-6][x0-9]|degre de protection|beschermingsgraad|ingress protection|schutzart/,
    'degres-protection-non-respectes',
    'Indice de protection IP|IP-beschermingsgraad|IP rating',
    'L’indice IP décrit la protection apportée par une enveloppe. Le lieu précis et les conditions d’exposition comptent pour interpréter le constat.|De IP-code beschrijft de bescherming door een behuizing. De exacte plaats en blootstelling zijn van belang.|IP describes protection provided by an enclosure. Exact location and exposure matter.',
    'Quel appareil, quel emplacement et quel indice requis sont mentionnés ?|Welk toestel, welke plaats en welke vereiste IP-code worden vermeld?|Which device, location and required rating are cited?',
  ],
];
export function decode(value) {
  const result = new Map(),
    unknown = [];
  let count = 0;
  for (const raw of value.split(/[\n;•]+/)) {
    if (!raw.trim()) continue;
    const n = ++count;
    const q = raw
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .replace(/[^a-z0-9ω]+/g, ' ')
      .trim();
    let found = false;
    for (const [key, re] of topics)
      if (re.test(q) || (key === 'insulation' && /MΩ|MΩ/.test(raw))) {
        found = true;
        if (!result.has(key)) result.set(key, []);
        result.get(key).push(n);
      }
    if (!found) unknown.push(n);
  }
  return { result, unknown, count };
}
