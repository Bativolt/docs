import LabLink from '../components/lab10/LabLink';
import Battery from '../components/Battery';
import React from 'react';
import Layout from '@theme/Layout';
import { useText } from '../components/atlas';
import { Calc, Network } from '../components/Energy';
import { tools } from '../components/energy.mjs';
import { hobTool } from '../components/hob.mjs';
import HobCalculator from '../components/HobCalculator';
import PvHistory from '../components/PvHistory';
import s from '../components/energy.module.css';
export default function Page() {
  const { t, prefix } = useText();
  const title = t(
    'Calculateurs électriques et solaires',
    'Rekentools voor elektriciteit en zonne-energie',
    'Electrical and solar calculators',
  );
  const desc = t(
    'Estimez votre consommation et comparez deux scénarios pour la recharge, le chauffage, le boiler, la PAC et le solaire en Belgique.',
    'Bereken uw verbruik en vergelijk twee scenario’s voor thuisladen, verwarming, boiler, warmtepomp en zonnepanelen in België.',
    'Estimate consumption and compare EV charging, heating, hot water, heat pump and solar scenarios in Belgium.',
  );
  return (
    <Layout title={title} description={desc}>
      <main className={s.page}>
        <article>
          <header className={s.hero} id="outils">
            <small>BATIVOLT　 /　 kWh × €</small>
            <h1>{title}</h1>
            <p>{desc}</p>
            <div className={s.buttons}>
              <a href={prefix+'/formules-electriques'}>{t('Formules électriques','Elektrische formules','Electrical formulas')} →</a>
              <a href={prefix+'/production-solaire'}>{t('Tableau correcteur solaire','Correctietabel zonne-energie','Solar correction table')} →</a>
              <a href={prefix+'/masque-ombrage'}>{t('Masque d’ombrage','Schaduwprofiel','Shade mask')} →</a>
              <a href={prefix+'/panneaux-onduleur'}>{t('Panneaux et onduleur','Panelen en omvormer','Panels and inverter')} →</a>
              {[...tools, hobTool].map(([id, name], i) => (
                <a key={id} href={'#' + id}>
                  {String(i + 1).padStart(2, '0')}　{t(...name.split('|'))}
                </a>
              ))}
              <a href="#batterie">{t("Batterie domestique","Thuisbatterij","Home battery")}</a>
              <a href="#depannage">
                {t('Qui appeler ?', 'Wie bellen?', 'Who to call?')}
              </a>
              <a href="#reseau">
                {t(
                  'De la centrale à la prise',
                  'Van centrale tot stopcontact',
                  'From plant to socket',
                )}
              </a>
              <a href="#bases">{t('Les bases', 'De basis', 'Basics')}</a>
            </div>
          </header>
          <p>
            {t(
              'Les exemples sont indépendants. Utilisez votre coût marginal par kWh, taxes et réseau variables compris. Les prix proposés sont fictifs. Les résultats ne reproduisent pas une facture avec compensation ou tarif capacitaire.',
              'De voorbeelden staan los van elkaar. Gebruik de marginale kWh-prijs inclusief variabele netkosten en belastingen. De tarieven zijn fictief. Compensatie en capaciteitstarief worden niet berekend.',
              'Examples are independent. Enter marginal rates including variable grid costs and taxes. Sample rates are fictional. Net metering and capacity tariffs are excluded.',
            )}
          </p>
          {tools.map(([id]) => (
            <React.Fragment key={id}>
              <Calc id={id} />
              {id === 'pv' && (
                <>
                  <p><a href="#pv-history">{t('Comparer les années solaires à Uccle', 'Zonnejaren in Ukkel vergelijken', 'Compare solar years in Uccle')}</a></p>
                  <PvHistory />
                </>
              )}
              {id === 'accu' && (
                <section className={s.box} id="depannage">
                  <h2>
                    {t(
                      'Chauffage à accumulation en panne, qui contacter ?',
                      'Accumulatieverwarming defect, wie bellen?',
                      'Storage heater failure, who can help?',
                    )}
                  </h2>
                  <p>
                    {t(
                      'Pour un seul accumulateur froid, contactez le SAV de la marque ou un électricien habitué aux accumulateurs. Si tous restent froids, faites contrôler la commande commune par un électricien. Pour un défaut du compteur ou du réseau, contactez votre gestionnaire de réseau.',
                      'Bij één koude kachel belt u de servicedienst of een elektricien met ervaring in accumulatieverwarming. Zijn ze allemaal koud, laat dan de gemeenschappelijke sturing nakijken. Bel de netbeheerder bij een meter- of netstoring.',
                      'For one cold heater, contact the manufacturer’s service team or a storage heating electrician. If all are cold, have an electrician check shared controls. Contact the grid operator for meter or network faults.',
                    )}
                  </p>
                  {[
                    [
                      t(
                        'Chaud le matin, froid le soir',
                        'Warm in de ochtend, koud in de avond',
                        'Warm morning, cold evening',
                      ),
                      t(
                        'Le cœur a stocké de la chaleur. Notez quand elle s’épuise et quand l’appoint démarre. Demandez une vérification de la régulation et des besoins du local.',
                        'Noteer wanneer de warmte op is en wanneer de bijverwarming start. Laat de regeling en warmtevraag nakijken.',
                        'Record when heat runs out and backup starts. Ask for a review of the controls and room heat demand.',
                      ),
                    ],
                    [
                      t(
                        'Ma consommation explose',
                        'Mijn verbruik stijgt sterk',
                        'My usage jumped',
                      ),
                      t(
                        'Comparez les index par plage sur deux journées de météo similaire. Une résistance d’appoint de 2 kW active 3 h ajoute 6 kWh. Vérifiez le tarif auprès du fournisseur.',
                        'Vergelijk meterstanden per tijdvak bij hetzelfde weer. Een bijverwarming van 2 kW gedurende 3 uur voegt 6 kWh toe. Vraag het tarief aan uw leverancier.',
                        'Compare readings by period on similar weather days. A 2 kW backup running for three hours adds 6 kWh. Ask the supplier about rates.',
                      ),
                    ],
                    [
                      t(
                        'Préparer mon appel',
                        'Mijn oproep voorbereiden',
                        'Prepare the call',
                      ),
                      t(
                        'Photographiez l’étiquette accessible, notez modèle, horaires, code affiché et nombre de pièces touchées. N’ouvrez ni appareil ni tableau. En cas de fumée, éloignez-vous et appelez le 112.',
                        'Noteer model, uren, foutcode en getroffen kamers. Open toestel of kast niet. Ga bij rook naar buiten en bel 112.',
                        'Note model, schedule, error code and affected rooms. Do not open the unit or board. If there is smoke, move away and call 112.',
                      ),
                    ],
                  ].map(([q, a]) => (
                    <details key={q}>
                      <summary>{q}</summary>
                      <p>{a}</p>
                    </details>
                  ))}
                  <a href="https://energieplus-lesite.be/evaluer/chauffage4/evaluer-efficacite-energetique-production-chaleur/evaluer-l-efficacite-du-chauffage-electrique/">
                    Énergie+ ↗
                  </a>
                </section>
              )}
              {id === 'facture' && (
                <p>
                  {t(
                    'Le décompte déduit les acomptes. À coût annuel identique de 1 500 €, payer 100 € par mois laisse 300 € à régler, contre zéro à 125 €. Vérifiez aussi les dates et les index estimés ou réels.',
                    'De afrekening trekt voorschotten af. Bij dezelfde jaarkost van € 1.500 blijft na € 100 per maand nog € 300 over, bij € 125 niets. Controleer data en geschatte of werkelijke standen.',
                    'The bill deducts advances. At €1,500 a year, €100 per month leaves €300 to pay, while €125 leaves nothing. Check dates and estimated versus actual readings.',
                  )}{' '}
                  <a href="https://www.creg.be/fr/a-z-index/facture-dacompte">
                    CREG ↗
                  </a>
                </p>
              )}
              {id === 'pac' && (
                <p>
                  {t(
                    'L’infrarouge chauffe surtout les surfaces exposées. Pour un appoint local, ajustez la durée dans le premier calculateur. Une PAC transfère de la chaleur extérieure, son rendement varie avec la température de départ.',
                    'Infrarood verwarmt vooral aangestraalde oppervlakken. Pas voor lokale bijverwarming de duur aan in de eerste tool. De prestatie van een warmtepomp hangt onder meer af van de aanvoertemperatuur.',
                    'Infrared primarily heats exposed surfaces. For local backup adjust hours in the first tool. A heat pump moves ambient heat and performance depends on flow temperature.',
                  )}{' '}
                  <a href="https://energie.wallonie.be/home/energies-vertes/pompe-a-chaleur/technologie.html">
                    Wallonie ↗
                  </a>
                </p>
              )}
              <a href="#outils">↑ {title}</a>
            </React.Fragment>
          ))}
          <Battery />
          <HobCalculator />
          <Network />
          <section id="bases" className={s.box}>
            <h2>
              {t(
                'C’est quoi, l’électricité ?',
                'Wat is elektriciteit?',
                'What is electricity?',
              )}
            </h2>
            <p>
              {t(
                'L’électricité regroupe les phénomènes liés aux charges électriques. Le courant mesure le débit de charge en ampères. La tension en volts exprime une différence de potentiel. Une lampe de 10 W allumée 100 heures consomme 1 kWh.',
                'Elektriciteit omvat verschijnselen door elektrische lading. Stroom in ampère meet de lading per tijd, spanning in volt het potentiaalverschil. Een lamp van 10 W verbruikt in 100 uur 1 kWh.',
                'Electricity covers phenomena involving electric charges. Current in amperes measures charge flow and voltage in volts measures potential difference. A 10 W lamp running for 100 hours uses 1 kWh.',
              )}
            </p>
            <h3 id="histoire">
              {t(
                'De la pile au réseau',
                'Van batterij tot net',
                'From battery to grid',
              )}
            </h3>
            <p>
              {t(
                'En 1800, la pile de Volta fournit un courant continu durable. En 1831, Faraday met en évidence l’induction électromagnétique. On la retrouve dans les alternateurs et les transformateurs du réseau. Les panneaux photovoltaïques convertissent directement la lumière, sans turbine.',
                'In 1800 leverde de zuil van Volta langdurig gelijkstroom. Faraday toonde in 1831 elektromagnetische inductie aan. Generatoren en transformatoren gebruiken dat principe. Zonnepanelen werken zonder turbine.',
                'In 1800 Volta’s pile supplied sustained direct current. In 1831 Faraday demonstrated electromagnetic induction. Generators and transformers use that principle. Solar panels work without turbines.',
              )}
            </p>
            <h3 id="metier">
              {t(
                'Le métier d’électricien',
                'Het beroep van elektricien',
                'Working as an electrician',
              )}
            </h3>
            <p>
              {t(
                'Dans une cuisine rénovée, l’électricien relève les appareils, étudie les circuits et protections, pose les canalisations, réalise les essais et actualise les plans. Pour vous entraîner, retrouvez le même repère au tableau, sur le schéma et sur le plan.',
                'Bij een keukenrenovatie inventariseert de elektricien toestellen, ontwerpt kringen en beveiligingen, plaatst leidingen, test en werkt schema’s bij. Zoek dezelfde code op het bord en beide plannen.',
                'For a kitchen renovation the electrician lists appliances, designs circuits and protection, installs wiring, tests and updates drawings. Practise matching the same label on the board and both plans.',
              )}
            </p>
            <a href="https://www.leforem.be/infos-metiers/metiers/installateur-electricien-installatrice-electricienne.html">
              Le Forem ↗
            </a>{' '}
            · <a href={prefix + '/quiz-rgie#etudiant'}>Quiz →</a> ·{' '}
            <a href="https://www.bativolt.com/">Bativolt ↗</a>
          </section>
        <LabLink id={7} />
        </article>
      </main>
    </Layout>
  );
}
