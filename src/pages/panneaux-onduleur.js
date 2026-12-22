import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import { Page, Slider } from '../components/solar/Solar';
import { useSim } from '../components/sim/Frame';
import { cold } from '../components/solar/math.mjs';
import s from '../components/solar/solar.module.css';
export default function Inverters() {
  const { t, tr, prefix } = useSim(),
    [temp, set] = useState(-10),
    [n, count] = useState(12),
    [parallel, change] = useState(false);
  const voc = cold(46, n, -0.28, temp),
    amps = parallel ? 26 : 13;
  return (
    <Page
      id={2}
      title="Panneaux et onduleur : comment vérifier la compatibilité ?|Zonnepanelen en omvormer: passen ze samen?|Are my panels and inverter compatible?"
      desc="Deux panneaux de 450 Wc peuvent avoir des tensions et des courants différents. Comparez les données électriques, la température et les limites de chaque entrée de l’onduleur.|Twee panelen van 450 Wp kunnen verschillende spanningen en stromen hebben. Vergelijk temperatuur, elektrische gegevens en de grenzen per ingang.|Two 450 Wp modules can have different voltages and currents. Compare temperature effects and the electrical limits of each inverter input."
      sources={[
        [
          'https://manuals.sma.de/SBSExx-50/en-US/12406857099.html',
          'SMA · Requirements for the PV modules per input',
        ],
        [
          'https://www.energy.gov/cmei/systems/solar-photovoltaic-technology-basics',
          'US DOE · Solar photovoltaic technology basics',
        ],
      ]}
      notes={[
        [
          'cellule',
          'De la cellule à la chaîne|Van cel tot string|From cell to string',
          'La cellule convertit la lumière en courant continu. Un panneau assemble des cellules. Une chaîne réunit des panneaux en série. Au point de puissance maximale, 37,5 V × 12 A et 45 V × 10 A donnent chacun 450 W. Le premier exige plus de courant, le second plus de tension.|Een cel zet licht om in gelijkstroom. Een paneel bevat cellen en een string bevat panelen in serie. Bij maximaal vermogen geven 37,5 V × 12 A en 45 V × 10 A beide 450 W. Het eerste vraagt meer stroom, het tweede meer spanning.|Cells convert light to DC. Modules combine cells and a string combines modules in series. At maximum power, 37.5 V × 12 A and 45 V × 10 A both give 450 W. The first needs more current capacity, the second more voltage.',
        ],
        [
          'technologies',
          'PERC, TOPCon, HJT ou bifacial ?|PERC, TOPCon, HJT of bifaciaal?|PERC, TOPCon, HJT or bifacial?',
          'PERC améliore la face arrière par passivation. TOPCon utilise un contact passivé à oxyde tunnel. HJT associe silicium cristallin et couches de silicium amorphe. Un module bifacial capte aussi par l’arrière. Ce gain dépend du sol, de la hauteur et des obstacles. Vérifiez le courant supplémentaire possible.|PERC passiveert de achterzijde. TOPCon gebruikt een gepassiveerd contact met tunneloxide. HJT combineert kristallijn en amorf silicium. Bifaciale panelen benutten ook de achterkant. De winst hangt af van ondergrond, hoogte en obstakels. Controleer de mogelijke extra stroom.|PERC passivates the rear. TOPCon uses a tunnel oxide passivated contact. HJT combines crystalline and amorphous silicon. Bifacial panels also collect rear light. Gains depend on the surface, height and obstacles. Check potential extra current.',
        ],
        [
          'mppt',
          'À quoi sert le MPPT ?|Wat doet MPPT?|What does MPPT do?',
          'Le suiveur MPPT cherche le point où tension × courant est maximal. Plusieurs prises physiques peuvent partager un seul suiveur. Comparez la plage MPPT, la plage à pleine puissance, la tension de démarrage et les limites par entrée. À chaud, la tension de fonctionnement peut devenir trop faible.|De MPPT zoekt het maximum van spanning × stroom. Meerdere aansluitingen kunnen dezelfde tracker delen. Vergelijk MPPT-bereik, bereik bij vol vermogen, startspanning en grenzen per ingang. Bij hitte kan de werkspanning te laag zijn.|An MPPT tracker seeks the maximum of voltage × current. Multiple connectors may share a tracker. Compare MPPT range, full-power range, start voltage and individual input limits. Hot modules can drop below the operating range.',
        ],
        [
          'choix',
          'Central, hybride ou micro-onduleur ?|String, hybride of micro-omvormer?|String, hybrid or microinverter?',
          'Un onduleur de chaîne suit un groupe de panneaux. Un micro-onduleur traite un ou plusieurs modules localement. Un hybride peut gérer un stockage compatible. Sauvegarde en cas de panne et compatibilité batterie sont à vérifier séparément. Un optimiseur ne recrée pas la lumière perdue.|Een stringomvormer volgt een groep panelen. Een micro-omvormer werkt lokaal voor een of meer panelen. Een hybride kan geschikte opslag beheren. Controleer noodstroom en batterijcompatibiliteit apart. Een optimizer vervangt geen verloren licht.|A string inverter tracks an array. A microinverter converts DC locally for one or more modules. A hybrid can manage compatible storage. Check backup capability and battery compatibility separately. An optimiser cannot recover missing sunlight.',
        ],
        [
          'limites',
          'Limites absolues et écrêtage|Absolute grenzen en aftopping|Absolute limits and clipping',
          'À froid, la tension à vide Voc augmente pour le module illustré. La limite DC absolue ne doit jamais être dépassée. Vérifiez aussi le courant de court-circuit Isc admissible, les tolérances et les limites constructeur. L’écrêtage de puissance AC peut être prévu par conception. Il ne protège pas contre une surtension DC.|Bij koude stijgt hier de openklemspanning Voc. Overschrijd nooit de absolute DC-grens. Controleer ook toegestane kortsluitstroom Isc, toleranties en fabrikantgrenzen. AC-aftopping kan gepland zijn en beschermt niet tegen DC-overspanning.|In this example open-circuit voltage rises in cold weather. Never exceed absolute DC voltage. Check permitted short-circuit current Isc, tolerances and manufacturer limits. Planned AC clipping does not protect against excessive DC voltage.',
        ],
      ]}
    >
      <h2 id="exemple">
        {t(
          'Exemple fictif · limite DC de 600 V',
          'Fictief voorbeeld · DC-grens van 600 V',
          'Illustrative example · 600 V DC limit',
        )}
      </h2>
      <div className={s.stage}>
        <div className={s.grid}>
          <div>
            <p>Voc = 46 V @ 25 °C　·　βVoc = −0,28 %/°C　·　Imp = 13 A</p>
            <Slider
              label={t(
                'Modules par chaîne',
                'Panelen per string',
                'Modules per string',
              )}
              value={n}
              min={4}
              max={16}
              set={count}
            />
            <Slider
              label={t(
                'Température des cellules',
                'Celtemperatuur',
                'Cell temperature',
              )}
              value={temp}
              min={-25}
              max={65}
              set={set}
              unit="°C"
            />
            <div className={s.choices}>
              {[false, true].map((v, i) => (
                <button
                  key={i}
                  aria-pressed={parallel === v}
                  onClick={() => change(v)}
                >
                  {i
                    ? t(
                        '2 chaînes parallèles',
                        '2 parallelle strings',
                        '2 parallel strings',
                      )
                    : t('1 chaîne', '1 string', '1 string')}
                </button>
              ))}
            </div>
          </div>
          <svg viewBox="0 0 420 242" className={s.canvas} aria-hidden="true">
            {[0, ...(parallel ? [1] : [])].map((i) => (
              <g key={i} transform={'translate(12 ' + (i ? 143 : 35) + ')'}>
                <path d="M0 28H285" stroke="#fa0" strokeWidth="4" />
                {Array.from({length:n}, (_,k) => (
                  <g key={k} transform={'translate(' + k * 224 / n + ' 0) scale(' + (5.6 / n * 0.86) + ' 1)'}>
                    <rect
                      width="40"
                      height="58"
                      fill="#27598b"
                      stroke="white"
                    />
                    <path stroke="#accce1" d="M0 19H40M0 38H40M20 0V58" />
                  </g>
                ))}
                <text x="112" y="81">
                  × {n}　·　13 A
                </text>
              </g>
            ))}
            <rect
              x="287"
              y="32"
              height="170"
              width="123"
              rx="12"
              fill="#333"
              stroke="#fa0"
            />
            <text x="348" y="82">
              MPPT
            </text>
            <text x="348" y="125">
              {amps} A
            </text>
            <text x="348" y="164">
              DC → AC
            </text>
          </svg>
        </div>
        <output aria-live="polite">
          Voc ≈ {voc.toFixed(1)} V　·　Imp ≈ {amps} A
        </output>
        <p>
          {voc >= 600
            ? t(
                'Limite atteinte ou dépassée dans cet exemple.',
                'Grens bereikt of overschreden in dit voorbeeld.',
                'At or over the example limit.',
              )
            : t(
                'Sous 600 V à cette température uniquement.',
                'Alleen bij deze temperatuur onder 600 V.',
                'Below 600 V at this temperature only.',
              )}
        </p>
        <p>
          {t(
            'Tension à vide et courant en fonctionnement décrivent deux états différents. Les chaînes identiques en parallèle additionnent leur courant. Cette illustration ne valide aucun assemblage réel. Faites vérifier le projet par un professionnel.',
            'Openklemspanning en werkstroom gelden voor twee verschillende toestanden. Bij gelijke parallelle strings tellen de stromen op. Laat het echte ontwerp professioneel controleren.',
            'Open-circuit voltage and operating current describe different states. Identical parallel strings add their currents. This example cannot validate a real design. Seek professional review.',
          )}
        </p>
      </div>
      <p>
        Voc(T) ≈ {n} × 46 × [1 − 0,0028 × ({temp} − 25)]
      </p>
      <div className={s.links}>
        {['cellules', 'technologies', 'lire-fiche-technique'].map((slug, i) => (
          <Link key={slug} to={prefix + '/formation-photovoltaique/' + slug}>
            {tr(
              [
                'Cellules|Cellen|Cells',
                'Technologies|Technologieën|Technologies',
                'Lire la fiche|Lees de fiche|Read a datasheet',
              ][i],
            )}{' '}
            →
          </Link>
        ))}
      </div>
    </Page>
  );
}
