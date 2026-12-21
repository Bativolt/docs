import React from 'react';
import { useText } from './atlas';
import { topics } from './decode.mjs';
export const official =
  'https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=';
export const refs = {
  plans: [
    '3.1.2',
    73,
    'Schéma non conforme à la situation réelle|Schema stemt niet overeen met de werkelijkheid|Diagram does not match the installation',
    'Rassemblez les deux plans et la dernière version du tableau des circuits. Faites relever les écarts sur place et mettre à jour les dessins concernés.|Verzamel beide plannen en de laatste kringenlijst. Laat afwijkingen ter plaatse opnemen en de tekeningen bijwerken.|Gather both drawings and the latest circuit list. Have discrepancies checked on site and affected drawings updated.',
  ],
  board: [
    '3.1.3',
    77,
    'Circuits non repérés|Kringen niet aangeduid|Circuits not labelled',
    'Pour un défaut de repérage, faites vérifier la correspondance entre étiquettes, départs et dessins. Si le constat concerne le coffret, faites préciser le défaut de protection séparément.|Laat aanduidingen, kringen en schema’s vergelijken. Vraag bij een gebrek aan de kast welke afscherming ontbreekt.|For missing labels, have labels checked against circuits and drawings. For an enclosure issue, ask separately which protection is affected.',
  ],
  pe: [
    '5.4.3',
    190,
    'Continuité du PE non assurée|Continuïteit PE niet verzekerd|PE continuity not established',
    'Laissez le point concerné inutilisé. Faites localiser la rupture éventuelle puis vérifier la continuité après correction. Une photo de la prise ne suffit pas.|Gebruik het betrokken punt niet. Laat een mogelijke onderbreking opsporen en na herstel opnieuw meten. Een foto volstaat niet.|Leave the affected point unused. Have any break located and continuity verified after correction. A photo alone is insufficient.',
  ],
  bond: [
    '5.4.4',
    193,
    'Liaison équipotentielle principale absente|Hoofdequipotentiale verbinding ontbreekt|Main bonding missing',
    'Relevez la conduite ou le local cité. Faites identifier les éléments concernés et contrôler la continuité des liaisons requises. En copropriété, demandez le dossier des communs au syndic.|Noteer de leiding of ruimte. Laat de betrokken delen en continuïteit controleren. Vraag de syndicus naar het gemeenschappelijke dossier.|Note the pipe or room cited. Have the relevant parts and required bonding continuity checked. Ask the building manager for shared records if needed.',
  ],
  earth: [
    '6.4.5.2',
    214,
    'Résistance de dispersion trop élevée|Spreidingsweerstand te hoog|Earth electrode resistance too high',
    'Transmettez la valeur en Ω et le précédent relevé à l’électricien. Faites examiner la prise de terre et ses connexions puis demandez une nouvelle mesure documentée.|Geef de waarde in Ω en het vorige resultaat aan de elektricien. Laat de aarding en verbindingen nakijken en opnieuw meten met verslag.|Give the electrician the reading in Ω and the previous result. Have the electrode and connections checked and request a documented retest.',
  ],
  insulation: [
    '6.4.5.1',
    213,
    'Isolement insuffisant au circuit B|Isolatie onvoldoende op kring B|Low insulation on circuit B',
    'Communiquez les repères et valeurs en MΩ. Demandez à l’électricien de distinguer un défaut de canalisation d’un défaut d’appareil et de consigner la nouvelle mesure.|Geef de codes en waarden in MΩ door. Laat de elektricien onderscheid maken tussen leiding en toestel en het nieuwe meetresultaat noteren.|Share references and readings in MΩ. Ask the electrician to distinguish a wiring fault from an appliance issue and record the retest.',
  ],
  rcd: [
    '4.2.4.3',
    112,
    'Protection différentielle à revoir|Differentieelbeveiliging na te zien|RCD protection to be reviewed',
    'Demandez la liste des circuits visés et le résultat de l’essai. Faites contrôler la couverture et le fonctionnement avant toute remise en service d’un circuit écarté.|Vraag de kringenlijst en het testresultaat. Laat bereik en werking controleren voordat een afgeschakelde kring opnieuw in gebruik gaat.|Ask for affected circuits and test results. Have coverage and operation verified before any isolated circuit is returned to use.',
  ],
  mixed: [
    '5.3.5.2 b',
    179,
    'Décompte des points du circuit mixte à revoir|Puntentelling gemengde kring nazien|Mixed circuit point count to review',
    'Faites dresser la liste des socles, luminaires et commandes communes sur le plan. Demandez comment les points ont été comptés et quelle règle s’applique à la date des travaux.|Laat contactdozen, verlichting en gemeenschappelijke bedieningen op plan noteren. Vraag hoe de punten zijn geteld en welke regel gold bij de werken.|Have sockets, lights and shared controls listed on the plan. Ask how the points were counted and which rule applies to the work date.',
  ],
  ip: [
    '5.1.4',
    140,
    'Indice IP inadapté au local|Ongeschikte IP-graad|Unsuitable IP rating',
    'Notez le local et le matériel cité. Demandez une vérification de l’exposition réelle et des règles du lieu, notamment pour une douche, avant de choisir du matériel.|Noteer ruimte en toestel. Laat de blootstelling en plaatselijke voorschriften, vooral bij een douche, controleren vóór de materiaalkeuze.|Note the room and item. Have exposure and location-specific rules checked, particularly near showers, before choosing equipment.',
  ],
  overcurrent: [
    '5.2.4',
    149,
    'Calibre du disjoncteur incompatible avec la section|Automaat niet afgestemd op doorsnede|Breaker rating incompatible with conductor size',
    'Faites vérifier le circuit sur toute sa longueur, le mode de pose et la protection. Ne remplacez pas vous-même le disjoncteur par un calibre supérieur.|Laat de hele kring, plaatsingswijze en beveiliging nakijken. Plaats zelf geen zwaardere automaat.|Have the full circuit, installation method and protection checked. Do not increase the breaker rating yourself.',
  ],
};
export function Cases({ path }) {
  const { prefix, t } = useText();
  const chapter = path.match(/^\/docs\/guide-rgie\/partie-([3456])-/)?.[1];
  const items = topics.filter(([key, , slug]) =>
    chapter
      ? refs[key][0][0] === chapter
      : path === '/docs/infractions/' + slug,
  );
  if (!items.length) return null;
  return (
    <aside className="bv-related">
      <strong>
        {t(
          'Dans un rapport de contrôle',
          'In een keuringsverslag',
          'In an inspection report',
        )}
      </strong>
      {items.map(([key]) => (
        <div key={key}>
          <a href={prefix + '/decodeur-rapport#cas-' + key}>
            § {refs[key][0]} · {t(...refs[key][2].split('|'))} →
          </a>
        </div>
      ))}
    </aside>
  );
}
