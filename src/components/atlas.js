import { german } from './german';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
export function useText() {
  const {
    i18n: { currentLocale: lang, localeConfigs },
  } = useDocusaurusContext();
  return {
    lang,
    htmlLang: localeConfigs[lang]?.htmlLang || lang,
    t: (fr, nl, en, de) => lang === 'de' ? (de ?? german(en ?? fr)) : ({ fr, nl, en })[lang],
    prefix: lang === 'fr' ? '' : '/' + lang,
  };
}
export const links = {
  check: [
    'docs/checklist/introduction',
    'Préparer le contrôle',
    'Keuring voorbereiden',
    'Prepare for inspection',
  ],
  report: [
    'questions-controle-electrique',
    'Lire un rapport',
    'Keuringsverslag lezen',
    'Read an inspection report',
  ],
  fault: [
    'docs/infractions/introduction',
    'Comprendre une infraction',
    'Inbreuken begrijpen',
    'Understand a violation',
  ],
  plans: [
    'dossier-electrique-exemple',
    'Lire les schémas',
    'Schema’s lezen',
    'Read electrical plans',
  ],
  ground: [
    'docs/infractions/resistance-terre-non-conforme',
    'Résistance de terre',
    'Aardingsweerstand',
    'Earth resistance',
  ],
  bond: [
    'docs/infractions/liaisons-equipotentielles-non-realisees',
    'Liaisons équipotentielles',
    'Equipotentiale verbindingen',
    'Equipotential bonding',
  ],
  bath: [
    'blog/rgie-salle-de-bains-cables-prises',
    'Salle de bains',
    'Badkamer',
    'Bathroom',
  ],
  ev: [
    'bornes-recharge-belgique',
    'Borne de recharge',
    'Laadpaal',
    'EV charging',
  ],
  grid: [
    'types-raccordement-electrique-belgique',
    'Types de raccordement',
    'Types aansluitingen',
    'Supply types',
  ],
  pv: [
    'formation-photovoltaique',
    'Panneaux solaires',
    'Zonnepanelen',
    'Solar panels',
  ],
  sheet: [
    'formation-photovoltaique/lire-fiche-technique',
    'Comparer deux panneaux',
    'Panelen vergelijken',
    'Compare two panels',
  ],
  solar: [
    'dossier-photovoltaique-rescert-controle',
    'Dossier photovoltaïque',
    'Zonnestroomdossier',
    'Solar documentation',
  ],
  light: [
    'lumens-lux-watts',
    'Lumens, lux et watts',
    'Lumen, lux en watt',
    'Lumens, lux and watts',
  ],
  spots: ['compatibilite-spots-led', 'Spots LED', 'Ledspots', 'LED spotlights'],
  lux: [
    'mesurer-eclairement-lux',
    'Mesurer en lux',
    'Meten in lux',
    'Measure in lux',
  ],
  sale: [
    'vente-logement-dossier-electrique',
    'Vente d’un logement',
    'Woning verkopen',
    'Selling a home',
  ],
  org: [
    'agences-agreees',
    'Organismes agréés',
    'Erkende organismen',
    'Approved bodies',
  ],
  one: [
    'docs/guide-rgie/introduction',
    'Livre 1 · Basse et très basse tension',
    'Boek 1 · Lage en zeer lage spanning',
    'Book 1 · Low and extra-low voltage',
  ],
  two: [
    'docs/guide-rgie-livre2/introduction',
    'Livre 2 · Haute tension',
    'Boek 2 · Hoogspanning',
    'Book 2 · High voltage',
  ],
  three: [
    'docs/guide-rgie-livre3/introduction',
    'Livre 3 · Transport et distribution',
    'Boek 3 · Transmissie en distributie',
    'Book 3 · Transmission and distribution',
  ],
  hv: [
    'docs/guide-rgie-livre2/partie-6-controles-installations',
    'Contrôles HT',
    'Hoogspanningskeuringen',
    'HV inspections',
  ],
  hvfile: [
    'docs/guide-rgie-livre2/partie-9-prescriptions-personnelles',
    'Suivi de la cabine',
    'Opvolging van de cabine',
    'Substation records',
  ],
  dates: [
    'dernieres-mises-a-jour',
    'Chronologie des règles',
    'Tijdlijn van de regels',
    'Regulatory timeline',
  ],
  paths: [
    'parcours-electricite',
    'Parcours guidés',
    'Leertrajecten',
    'Learning paths',
  ],
  library: [
    'bibliotheque-electricite',
    'Toute la bibliothèque',
    'Volledige bibliotheek',
    'Browse the library',
  ],
  blog: ['blog', 'Actualités', 'Nieuws', 'News'],
};
export function local(key, t, prefix) {
  const [url, ...names] = links[key];
  return { to: prefix + '/' + url, label: t(...names) };
}
