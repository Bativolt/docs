import React from 'react';
import Footer from '@theme-original/Footer';
import { useLocation } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

const guides = [
  {
    paths: ['/bornes-recharge-belgique', '/bornes-recharge-reseau-copropriete', '/bornes-recharge-protections-controle'],
    slug: 'borne-recharge-tubize-ittre-maison-copropriete',
    label: {fr: 'Préparer une installation de borne à Tubize ou Ittre', nl: 'Een laadpaal plannen in Tubeke of Ittre (FR)', en: 'Planning a charger in Tubize or Ittre (FR)', de: 'Ladestation in Tubize oder Ittre planen (FR)'},
  },
  {
    paths: ['/production-solaire', '/dossier-photovoltaique-rescert-controle', '/parcours-conformite-photovoltaique'],
    slug: 'panneaux-solaires-tubize-rebecq-etude-toiture',
    label: {fr: 'Comparer deux devis solaires à Tubize ou Rebecq', nl: 'Twee offertes voor zonnepanelen vergelijken in Tubeke of Rebecq (FR)', en: 'Comparing solar quotes in Tubize or Rebecq (FR)', de: 'Solarangebote in Tubize oder Rebecq vergleichen (FR)'},
  },
  {
    paths: ['/dossier-electrique-exemple', '/docs/checklist/dossier-electrique', '/docs/checklist/plans-schemas-electriques', '/docs/infractions/schema-electriques-absents'],
    slug: 'schemas-electriques-tubize-braine-le-chateau',
    label: {fr: 'Préparer un relevé de circuits à Tubize ou Braine-le-Château', nl: 'Een opmeting voorbereiden in Tubeke of Kasteelbrakel (FR)', en: 'Preparing for a circuit survey in Tubize or Braine-le-Château (FR)', de: 'Stromkreisaufnahme in Tubize oder Braine-le-Château vorbereiten (FR)'},
  },
];

const articles = {
  "/lampe-qui-clignote": {
    "fr": [
      "lampe-clignote-led-variateur-electricien",
      "Ma lampe clignote, faut-il changer l’ampoule ou appeler un électricien ?"
    ],
    "nl": [
      "lamp-knippert-led-dimmer-elektricien",
      "Mijn lamp knippert. Nieuwe lamp kopen of een elektricien bellen?"
    ],
    "en": [
      "flickering-light-led-dimmer-electrician",
      "My light flickers. Should I replace the bulb or call an electrician?"
    ]
  },
  "/compatibilite-spots-led": {
    "fr": [
      "ampoule-led-clignote-variateur-que-verifier",
      "Une ampoule LED clignote avec un variateur : que vérifier ?"
    ],
    "nl": [
      "ledlamp-flikkert-met-dimmer-wat-controleren",
      "Waarom flikkert mijn ledlamp aan een dimmer?"
    ],
    "en": [
      "led-bulb-flickers-on-dimmer-what-to-check",
      "LED bulb flickering on a dimmer? What to check first"
    ]
  },
  "/hauteur-prise-sol-belgique": {
    "fr": [
      "hauteur-prises-interrupteurs-appliques-belgique",
      "À quelle hauteur placer prises, interrupteurs et appliques ?"
    ],
    "nl": [
      "hoogte-stopcontacten-schakelaars-wandlampen-belgie",
      "Hoe hoog plaats je stopcontacten, schakelaars en wandlampen?"
    ],
    "en": [
      "socket-switch-wall-light-height-belgium",
      "How high should sockets, switches and wall lights go?"
    ]
  },
  "/interrupteurs": {
    "fr": [
      "reconnaitre-interrupteur-va-et-vient-poussoir-variateur",
      "Simple, double, va-et-vient ou poussoir : quel interrupteur avez-vous ?"
    ],
    "nl": [
      "lichtschakelaar-herkennen-wisselschakelaar-drukknop-dimmer",
      "Enkel, dubbel, wissel of drukknop: welke lichtschakelaar heb je?"
    ],
    "en": [
      "recognise-light-switch-two-way-push-button-dimmer",
      "One-way, two-way, push button or dimmer? Recognise your light switch"
    ]
  },
  "/taque-electrique-raccordement-belgique": {
    "fr": [
      "taque-induction-prise-ordinaire-bridage-circuit-dedie-belgique",
      "Taque à induction : prise ordinaire, circuit dédié et limite de puissance"
    ],
    "nl": [
      "inductiekookplaat-stopcontact-vermogensbegrenzing-aparte-kring-belgie",
      "Inductiekookplaat: gewoon stopcontact, aparte kring en vermogensbegrenzing"
    ],
    "en": [
      "induction-hob-standard-socket-power-limit-dedicated-circuit-belgium",
      "Induction hobs in Belgium: sockets, dedicated circuits and power limits"
    ]
  },
  "/cables-electriques-belgique": {
    "fr": [
      "eclairage-jardin-facade-cables-reparation-belgique",
      "Éclairage de jardin : ne cassez pas la terrasse pour changer un câble"
    ],
    "nl": [
      "tuinverlichting-gevelverlichting-kabels-herstellen-belgie",
      "Tuinverlichting: moet de hele terrasvloer eruit als een kabel stukgaat?"
    ],
    "en": [
      "garden-outdoor-lighting-cables-repairs-belgium",
      "Outdoor lighting: will you have to lift the patio to replace a cable?"
    ]
  },
  "/calculateurs": {
    "fr": [
      "appareils-en-veille-consommation-cout-wattmetre",
      "Combien coûtent les appareils en veille ? Le test au wattmètre"
    ],
    "nl": [
      "sluipverbruik-kosten-meten-energiemeter",
      "Wat kost sluipverbruik? Meet het zelf met een energiemeter"
    ],
    "en": [
      "standby-electricity-cost-test-power-meter",
      "How much does standby cost? Find out with a plug-in power meter"
    ]
  },
  "/comparateur-energie": {
    "fr": [
      "comment-lire-sa-facture-d-électricité-en-belgique-kwh-acomptes-et-solde",
      "Comment lire sa facture d’électricité en Belgique : kWh, acomptes et solde"
    ],
    "nl": [
      "je-belgische-elektriciteitsfactuur-lezen-kwh-voorschotten-en-saldo",
      "Je Belgische elektriciteitsfactuur lezen: kWh, voorschotten en saldo"
    ],
    "en": [
      "how-to-read-a-belgian-electricity-bill-kwh-advance-payments-and-balance",
      "How to read a Belgian electricity bill: kWh, advance payments and balance"
    ]
  },
  "/dossier-travaux": {
    "fr": [
      "nouveau-controle-electrique-apres-travaux-belgique",
      "Après quels travaux faut-il un nouveau contrôle électrique en Belgique ?"
    ],
    "nl": [
      "nieuwe-elektrische-keuring-na-werken-belgie",
      "Na welke werken is een nieuwe elektrische keuring nodig in België?"
    ],
    "en": [
      "electrical-inspection-after-work-belgium",
      "What electrical work requires a new inspection in Belgium?"
    ]
  },
  "/regimes-de-terre": {
    "fr": [
      "resistance-terre-30-ohms-rapport-controle-rgie",
      "Résistance de terre : pourquoi 30 Ω et comment lire le rapport ?"
    ],
    "nl": [
      "aardingsweerstand-30-ohm-keuringsverslag-arei",
      "Aardingsweerstand: waarom 30 Ω en hoe lees je het keuringsverslag?"
    ],
    "en": [
      "earth-resistance-30-ohms-belgian-electrical-inspection",
      "Earth resistance: why 30 ohms, and how do you read the report?"
    ]
  },
  "/formation-photovoltaique": {
    "fr": [
      "batterie-solaire-kwh-deplaces-rentabilite",
      "Batterie solaire : combien valent les kWh que vous pouvez vraiment déplacer ?"
    ],
    "nl": [
      "thuisbatterij-zonnepanelen-extra-kwh-rendement",
      "Thuisbatterij bij zonnepanelen: wat zijn de extra verschoven kWh waard?"
    ],
    "en": [
      "solar-home-battery-extra-kilowatt-hours-payback",
      "Solar and home batteries: what are the extra kilowatt-hours worth?"
    ]
  },
  "/bornes-recharge-belgique": {
    "fr": [
      "surplus-solaire-2-kw-voiture-ne-charge-pas",
      "2 kW de surplus solaire : pourquoi la voiture ne charge-t-elle pas ?"
    ],
    "nl": [
      "zonneoverschot-2-kw-auto-laadt-niet-op",
      "2 kW zonneoverschot: waarom laadt de auto niet op?"
    ],
    "en": [
      "solar-surplus-2-kw-electric-car-not-charging",
      "2 kW of solar surplus: why won’t the electric car charge?"
    ]
  },
  "/formules-electriques": {
    "fr": [
      "electricite-usine-kwh-pointe-kw-quart-heure",
      "Mêmes kWh, pas la même pointe : ce que le compteur révèle à l’usine"
    ],
    "nl": [
      "elektriciteitsverbruik-fabriek-kwh-kw-kwartierpiek",
      "Dezelfde kWh, toch een andere piek: wat de meter in een fabriek vertelt"
    ],
    "en": [
      "factory-electricity-use-kwh-kw-quarter-hour-peak",
      "Same kWh, different peak: what a factory’s meter tells you"
    ]
  },
  "/simulation-maison": {
    "fr": [
      "consommation-electricite-belgique-personne-seule-famille-maison",
      "Consommation d’électricité en Belgique : combien de kWh pour une personne seule, une famille ou une maison ?"
    ],
    "nl": [
      "elektriciteitsverbruik-belgie-een-persoon-gezin-woning",
      "Elektriciteitsverbruik in België: hoeveel kWh voor één persoon, een gezin of een woning?"
    ],
    "en": [
      "electricity-use-belgium-one-person-apartment-family-home",
      "Electricity use in Belgium: how many kWh for one person, an apartment or a family home?"
    ]
  },
  "/dossier-electrique-exemple": {
    "fr": [
      "un-rapport-électrique-en-main-découvrez-bativolt-docs",
      "RGIE en Belgique : comprendre les règles électriques | Bativolt Docs"
    ],
    "nl": [
      "een-elektrisch-keuringsverslag-in-handen-ontdek-bativolt-docs",
      "AREI in België: de elektrische regels begrijpen | Bativolt Docs"
    ],
    "en": [
      "got-an-electrical-inspection-report-discover-bativolt-docs",
      "Belgian electrical rules and the RGIE | Bativolt Docs"
    ]
  }
};

export default function FooterWrapper(props) {
  const { pathname } = useLocation();
  const { i18n: { currentLocale } } = useDocusaurusContext();
  const path = pathname.replace(/^\/(en|nl|de)(?=\/)/, '').replace(/\/$/, '');
  const guide = guides.find(item => item.paths.includes(path));
  const article = articles[path]?.[currentLocale];
  const blog = currentLocale === 'fr' ? 'https://www.bativolt.com' : 'https://www.bativolt.com/' + currentLocale;
  return <>
    {article && <aside className="container margin-vert--md">
      <a href={blog + '/post/' + article[0]}>Blog Bativolt · {article[1]} <span aria-hidden="true">↗</span></a>
    </aside>}
    {guide && <aside className="container margin-vert--md">
      <a href={'https://www.bativolt.com/post/' + guide.slug}>
        Bativolt · {guide.label[currentLocale] || guide.label.fr} <span aria-hidden="true">↗</span>
      </a>
    </aside>}
    <Footer {...props} />
  </>;
}
