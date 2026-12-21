export const fields = {
  battery: [
    75,
    'kWh',
    'Capacité utile|Bruikbare capaciteit|Usable capacity',
    1000,
    0.1,
  ],
  start: [20, '%', 'Batterie au départ|Beginniveau|Starting charge', 100],
  end: [80, '%', 'Niveau souhaité|Gewenst niveau|Target charge', 100],
  power: [
    7.4,
    'kW',
    'Puissance moyenne au compteur|Gemiddeld vermogen aan de meter|Average power at the meter',
    1000,
    0.01,
  ],
  efficiency: [
    90,
    '%',
    'Rendement de recharge|Laadrendement|Charging efficiency',
    100,
    1,
  ],
  tank: [
    150,
    'L',
    'Volume à chauffer|Te verwarmen volume|Volume to heat',
    10000,
    0.1,
  ],
  element: [
    2000,
    'W',
    'Puissance de la résistance|Vermogen van het element|Element power',
    100000,
    1,
  ],
  watts: [2000, 'W', 'Puissance|Vermogen|Power'],
  hours: [
    3,
    'h',
    'Pleine puissance par jour|Vollast per dag|Full load per day',
    24,
  ],
  days: [30, 'd', 'Jours|Dagen|Days', 366],
  price: [0.3, '€/kWh', 'Électricité prélevée|Afname|Grid import'],
  low: [0.24, '€/kWh', 'Tarif de charge|Laadtarief|Charging rate'],
  charge: [
    5,
    'h',
    'Charge effective par jour|Laadtijd per dag|Daily charging time',
    24,
  ],
  boost: [1, 'kWh', 'Appoint par jour|Bijverwarming per dag|Daily top-up'],
  old: [
    3200,
    'kWh',
    'Ancien relevé annuel de consommation|Oud jaarverbruik|Previous annual usage',
  ],
  now: [
    3900,
    'kWh',
    'Consommation annuelle actuelle|Huidig jaarverbruik|Current annual usage',
  ],
  before: [
    0.25,
    '€/kWh',
    'Ancien prix variable par kWh|Oude prijs per kWh|Previous unit rate',
  ],
  heat: [
    10000,
    'kWh',
    'Chaleur utile par an|Nuttige warmte per jaar|Annual useful heat',
  ],
  scop: [
    3.5,
    'SCOP',
    'Performance saisonnière|Seizoensprestatie|Seasonal performance',
    10,
    0.1,
  ],
  gas: [0.1, '€/kWh', 'Gaz|Gas|Gas'],
  eff: [90, '%', 'Rendement gaz|Gasrendement|Gas efficiency', 110, 1],
  water: [
    100,
    'L',
    'Eau chauffée par jour|Opgewarmd water per dag|Water heated daily',
  ],
  rise: [
    45,
    '°C',
    'Écart de température|Temperatuurverschil|Temperature rise',
    100,
  ],
  cop: [
    2.5,
    'COP',
    'Performance du boiler PAC|Prestatie warmtepompboiler|Water heater performance',
    10,
    0.1,
  ],
  peak: [5, 'kWc / kWp', 'Puissance solaire|Zonnevermogen|Solar capacity'],
  yieldPV: [
    900,
    'kWh/kWp',
    'Production spécifique annuelle|Jaaropbrengst per kWp|Annual specific yield',
  ],
  share: [
    35,
    '%',
    'Production consommée sur place|Eigenverbruik van productie|Generation used on site',
    100,
  ],
  sell: [0.05, '€/kWh', 'Injection|Injectie|Export', 10, -10],
  base: [
    3000,
    'kWh',
    'Autres usages annuels|Overig jaarverbruik|Other yearly use',
  ],
};
export const tools = [
  [
    'conso',
    'Consommation d’un appareil|Verbruik van een toestel|Appliance consumption',
    'watts hours days price',
    'W × h × d ÷ 1 000 = kWh. Comptez le temps réel de chauffe, hors pauses du thermostat.|Tel enkel de uren waarin het toestel echt verwarmt. W × h × d ÷ 1 000 = kWh.|Count actual heating hours, excluding thermostat pauses. W × h × d ÷ 1,000 = kWh.',
    (x) => {
      let e = (x.watts * x.hours * x.days) / 1000;
      return [
        ['Énergie|Energie|Energy', e],
        ['Coût|Kosten|Cost', e * x.price, 1],
      ];
    },
  ],
  [
    'accu',
    'Chauffage à accumulation|Accumulatieverwarming|Storage heater',
    'watts charge low boost price days',
    'Charge en W × heures ÷ 1 000, puis ajout de l’appoint en kWh à son propre prix. Renseignez vos plages réelles.|Bereken laden en bijverwarming apart met de werkelijke tarieven en uren.|Charging power in kW × hours, plus top-up energy at its own rate. Use actual hours and rates.',
    (x) => {
      let a = (x.watts * x.charge * x.days) / 1000,
        b = x.boost * x.days;
      return [
        ['Total', a + b],
        ['Charge|Laden|Charge', a * x.low, 1],
        ['Appoint|Bijverwarming|Top-up', b * x.price, 1],
        ['Coût total|Totale kosten|Total cost', a * x.low + b * x.price, 1],
      ];
    },
  ],
  [
    'facture',
    'Pourquoi ma facture augmente-t-elle ?|Waarom stijgt mijn factuur?|Why has my bill gone up?',
    'old now before price',
    'Deux années de même durée. Écart de volume au prix initial, puis écart de prix sur le nouveau volume. Hors frais fixes et acomptes.|Vergelijk even lange jaren. Eerst het verbruiksverschil tegen het oude tarief, dan de prijswijziging op het nieuwe verbruik. Zonder vaste kosten en voorschotten.|Use equal periods. Volume change at the old rate, then rate change on current usage. Excludes standing charges and advances.',
    (x) => [
      [
        'Effet consommation|Verbruikseffect|Usage effect',
        (x.now - x.old) * x.before,
        1,
      ],
      ['Effet prix|Prijseffect|Rate effect', (x.price - x.before) * x.now, 1],
      [
        'Écart annuel|Jaarverschil|Annual difference',
        x.now * x.price - x.old * x.before,
        1,
      ],
    ],
  ],
  [
    'pac',
    'Radiateur, infrarouge, PAC ou gaz ?|Radiator, infrarood, warmtepomp of gas?|Radiator, infrared, heat pump or gas?',
    'heat price scop gas eff',
    'À chaleur utile égale, divisez les besoins par le SCOP ou le rendement. Résistance idéale. Hors distribution, achat et entretien.|Deel dezelfde warmtevraag door SCOP of rendement. Ideale weerstand. Zonder distributie, aankoop en onderhoud.|Divide identical heat demand by SCOP or efficiency. Ideal resistance heater. Excludes distribution, purchase and upkeep.',
    (x) => [
      ['Résistance / IR|Weerstand / IR|Resistance / IR', x.heat * x.price, 1],
      ['PAC|Warmtepomp|Heat pump', (x.heat / x.scop) * x.price, 1],
      ['Gaz|Gas|Gas', ((x.heat * 100) / x.eff) * x.gas, 1],
    ],
  ],
  [
    'boiler',
    'Boiler et eau chaude|Boiler en warm water|Hot water tank',
    'water rise cop price',
    'Litres × écart en °C × 0,001163 × 365. Hors pertes et appoint. L’écart n’est pas une consigne sanitaire.|Liter × temperatuurverschil × 0,001163 × 365. Zonder verliezen of bijverwarming. Geen insteladvies.|Litres × temperature rise × 0.001163 × 365. Excludes standing losses and backup. Not a temperature setting.',
    (x) => {
      let h = water(x);
      return [
        ['Chaleur annuelle|Jaarwarmte|Yearly heat', h],
        ['Résistance|Weerstand|Resistance', h * x.price, 1],
        [
          'Thermodynamique|Warmtepompboiler|Heat pump tank',
          (h / x.cop) * x.price,
          1,
        ],
      ];
    },
  ],
  [
    'chauffe',
    'Temps de chauffe du boiler électrique|Opwarmtijd van de elektrische boiler|Electric tank heating time',
    'tank rise element price',
    'Pour 150 L à réchauffer de 45 °C, une résistance de 2 kW demande environ 3 h 56. Énergie = litres × écart × 0,001163. Divisez par les kW pour obtenir les heures. Hors pertes, puisage et pauses. Ce calcul ne fixe pas la température sanitaire.|Voor 150 L en een stijging van 45 °C heeft een element van 2 kW ongeveer 3 uur en 56 minuten nodig. Deel liters × verschil × 0,001163 door het vermogen in kW. Zonder verliezen, waterafname of pauzes. Geen insteladvies.|Raising 150 L by 45 °C takes about 3 h 56 with a 2 kW element. Divide litres × rise × 0.001163 by kW for hours. Excludes losses, hot water use and pauses. This is not temperature advice.',
    (x) => {
      const energy = x.tank * x.rise * 0.001163;
      return [
        ['Énergie par cycle|Energie per cyclus|Energy per cycle', energy],
        [
          'Durée théorique|Theoretische tijd|Estimated time',
          (energy * 1000) / x.element,
          'h',
        ],
        [
          'Coût par cycle|Kosten per cyclus|Cost per cycle',
          energy * x.price,
          1,
        ],
      ];
    },
  ],
  [
    'recharge',
    'Recharge à domicile · durée et coût|Thuisladen · tijd en kosten|Home EV charging · time and cost',
    'battery start end power efficiency price',
    'De 20 à 80 % sur 75 kWh utiles, la batterie récupère 45 kWh. À 90 % de rendement, le compteur enregistre 50 kWh. Divisez par la puissance moyenne réelle pour la durée. Exemple sans solaire. Le véhicule et le partage de puissance peuvent ralentir la charge.|Van 20 tot 80 % bij 75 kWh bruikbaar komt er 45 kWh bij. Bij 90 % rendement meet de meter 50 kWh. Deel door het werkelijke gemiddelde vermogen voor de tijd. Zonder zonnepanelen. Auto en vermogensdeling kunnen het laden vertragen.|From 20 to 80% on a usable 75 kWh battery adds 45 kWh. At 90% efficiency the meter records 50 kWh. Divide by actual average power for time. Assumes no solar. Vehicle limits and load balancing can slow charging.',
    (x) => {
      if (x.end < x.start) return null;
      const gain = (x.battery * (x.end - x.start)) / 100;
      const energy = (gain * 100) / x.efficiency;
      return [
        ['Ajout à la batterie|Naar de batterij|Battery gain', gain],
        ['Pertes|Verliezen|Losses', energy - gain],
        ['Au compteur|Aan de meter|Meter reading', energy],
        ['Temps de charge|Laadtijd|Charging time', energy / x.power, 'h'],
        ['Coût de la recharge|Laadkosten|Session cost', energy * x.price, 1],
      ];
    },
  ],
  [
    'pv',
    'Photovoltaïque|Zonnepanelen|Solar PV',
    'peak yieldPV share price sell',
    'kWc × production spécifique. Estimez celle-ci avec PVGIS. La part autoconsommée évite un achat, le surplus est valorisé séparément.|kWp × specifieke opbrengst uit PVGIS. Eigenverbruik vermijdt afname. Injectie telt apart.|kWp × specific yield from PVGIS. Self-use avoids imports. Exports are valued separately.',
    (x) => {
      let a = x.peak * x.yieldPV,
        b = (a * x.share) / 100;
      return [
        ['Production|Productie|Generation', a],
        ['Sur place|Ter plaatse|On site', b],
        ['Injection|Injectie|Export', a - b],
        [
          'Valeur annuelle|Jaarwaarde|Annual value',
          b * x.price + (a - b) * x.sell,
          1,
        ],
      ];
    },
  ],
  [
    'combo',
    'Maison + PAC + boiler PAC + PV|Woning + warmtepomp + warmtepompboiler + PV|Home + heat pump + heat pump tank + PV',
    'base heat scop water rise cop peak yieldPV share price sell',
    'Chauffage hors eau chaude. Autoconsommation plafonnée à la demande. Estimation annuelle sans batterie. Vérifiez la simultanéité heure par heure, surtout en hiver.|Ruimteverwarming zonder warm water. Eigenverbruik beperkt tot de vraag. Jaarraming zonder batterij. Controleer de overlap per uur, vooral in de winter.|Space heating excludes hot water. Self-use capped at demand. Annual estimate without battery. Check hourly overlap, especially in winter.',
    (x) => {
      let a = x.peak * x.yieldPV,
        d = x.base + x.heat / x.scop + water(x) / x.cop,
        b = Math.min((a * x.share) / 100, d);
      return [
        ['Besoins électriques|Stroomvraag|Electricity use', d],
        ['Prélèvement|Afname|Imports', d - b],
        ['Injection|Injectie|Exports', a - b],
        [
          'Coût net annuel|Netto jaarkosten|Annual net cost',
          (d - b) * x.price - (a - b) * x.sell,
          1,
        ],
      ];
    },
  ],
];
function water(x) {
  return x.water * x.rise * 0.001163 * 365;
}
