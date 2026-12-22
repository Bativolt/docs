// Match descriptions, never an inspection firm's internal number alone.
export const remedies = {
  unearthed: [
    /prises sans terre.*differentiel|zonder aarding.*differentieel/,
    'Prises sans terre et différentiel|Stopcontacten zonder aarding en differentieel|Unearthed sockets and RCD',
    'Faites identifier les circuits et le régime applicable à l’installation existante. Demandez au professionnel de contrôler la protection différentielle et la terre séparément. Un différentiel ne crée pas de conducteur de protection.|Laat de betrokken kringen en toepasselijke regels bepalen. Vraag afzonderlijke controles van differentieel en aarding. Een differentieel vormt geen beschermingsgeleider.|Have the circuits and applicable rules identified. Ask for separate checks of residual current protection and earthing. An RCD does not provide a protective conductor.',
  ],
  voltage: [
    /tension (?:d alimentation|nominale).*indiqu|tension nominale.*affich|voedingsspanning.*niet aanwezig/,
    'Tension du tableau|Bordspanning|Board voltage',
    'Faites confirmer la tension réelle d’alimentation et apposer un marquage lisible sur chaque tableau concerné.|Laat de werkelijke voedingsspanning bevestigen en zichtbaar aanduiden op elk betrokken bord.|Have the actual supply voltage verified and clearly labelled on each affected board.',
  ],
  warning: [
    /pictogramme.*danger/,
    'Signalisation du danger|Waarschuwing|Warning sign',
    'Faites identifier les coffrets concernés et poser la signalisation de danger appropriée.|Laat de betrokken borden bepalen en de gepaste waarschuwing aanbrengen.|Have the affected enclosures identified and appropriate warning signs fitted.',
  ],
  enclosure: [
    /porte au tableau|paroi arriere|parties actives nues|beschermd volume|obturateur|blindplaat|blanking plate/,
    'Protection du tableau|Afscherming van het bord|Board enclosure',
    'Gardez vos distances. Faites contrôler l’enveloppe et rétablir la protection contre les contacts directs avec les éléments adaptés au modèle du tableau.|Blijf op afstand. Laat de behuizing controleren en de afscherming herstellen met passende onderdelen.|Keep clear. Have the enclosure checked and protection against direct contact restored using suitable parts for this board.',
  ],
  sockets: [
    /securite enfant|kinderbeveiliging/,
    'Sécurité des prises|Veilige contactdozen|Socket safety',
    'Faites identifier les prises visées et vérifier les protections intégrées, le type de socle et le raccordement requis avant remplacement.|Laat de aangeduide contactdozen, ingebouwde beveiliging en aansluiting controleren voor vervanging.|Have the specified sockets, built-in safeguards and required connections checked before replacement.',
  ],
  wire: [
    /pose des canalisations|type vob|vtmb|vtlb|elektrische leidingen|geleiders.*buis|isolation principale/,
    'Protection des canalisations|Bescherming van leidingen|Cable protection',
    'Montrez à l’électricien le tronçon cité. Faites vérifier le type de conducteur, la fixation et la protection mécanique puis adapter la pose au local.|Laat voor het vermelde traject het type geleider, de bevestiging en mechanische bescherming nakijken en de aanleg aanpassen.|Have an electrician check cable type, support and mechanical protection along the cited route and correct the installation for its surroundings.',
  ],
  loose: [
    /conducteurs non utilises|realiser les connexions/,
    'Terminaisons et connexions|Uiteinden en verbindingen|Terminations and connections',
    'Laissez les conducteurs intacts. Faites identifier les fils, sécuriser les extrémités inutilisées et contrôler les boîtes de raccordement.|Raak de geleiders niet aan. Laat de draden identificeren, ongebruikte uiteinden beveiligen en verbindingsdozen controleren.|Leave wiring untouched. Have conductors identified, unused ends secured and connection boxes checked.',
  ],
  fixture: [
    /refixer|pas fixes|schakelaars.*bevestigd/,
    'Fixation des appareils|Bevestiging|Device mounting',
    'Évitez d’utiliser le matériel mobile ou descellé. Faites vérifier les supports et refixer ou remplacer les appareils endommagés.|Gebruik los materiaal niet. Laat de dragers controleren en toestellen vastzetten of vervangen.|Avoid using loose devices. Have supports checked and affected devices secured or replaced.',
  ],
  extension: [
    /multiprise|verlengsnoeren/,
    'Alimentation des appareils|Voeding van toestellen|Appliance supply',
    'Faites contrôler la charge et prévoir un raccordement fixe adapté à l’appareil et au circuit concerné.|Laat de belasting nakijken en een geschikte vaste aansluiting voorzien voor het toestel en de kring.|Have the load checked and a suitable permanent supply arranged for the appliance and circuit.',
  ],
  trip: [
    /protection.*deux conducteurs actifs|pouvoir de fermeture|penautomaten/,
    'Protection contre les surintensités|Overstroombeveiliging|Overcurrent protection',
    'Faites vérifier le dispositif cité, les pôles protégés, le calibre et le pouvoir de coupure selon le réseau et le circuit. Ne changez pas le calibre vous-même.|Laat het vermelde toestel, de beveiligde polen, de nominale stroom en het afschakelvermogen toetsen aan het net en de kring.|Have the device, protected poles, rating and breaking capacity checked against supply and circuit. Do not change the rating yourself.',
  ],
  loop: [
    /foutlussen|aardingssysteem/,
    'Contrôle du circuit de défaut|Controle van de foutlus|Fault path check',
    'Demandez les résultats de mesure. Faites vérifier la mise à la terre et le fonctionnement des protections, puis refaire les essais après correction.|Vraag de meetresultaten. Laat aarding en beveiligingen controleren en na herstel opnieuw testen.|Request measurement results. Have earthing and protective devices checked and retested after correction.',
  ],
  bathroom: [
    /badkamers en stortbadzalen/,
    'Matériel de salle de bains|Badkamermateriaal|Bathroom equipment',
    'Faites relever l’emplacement exact et les caractéristiques du matériel. Vérifiez avec l’électricien les règles applicables à cette installation avant de déplacer ou remplacer un appareil.|Laat plaats en toestelgegevens opnemen en de toepasselijke voorschriften nagaan vóór verplaatsing of vervanging.|Have the exact location, equipment and applicable rules checked before relocation or replacement.',
  ],
};
export const specific = (q) =>
  Object.keys(remedies).find((key) => remedies[key][0].test(q));
