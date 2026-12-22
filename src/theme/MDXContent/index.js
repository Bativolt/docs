import { Cases } from '../../components/reportRefs';
import React from 'react';
import relatedQuestions from '../../data/related.json';
import { Calc, Network } from '../../components/Energy';
import Workbench from '../../components/Workbench';
import Original from '@theme-original/MDXContent';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import { useText, local } from '../../components/atlas';

const compliance = 'conformite-electrique-rgie';
const topics = [
  [
    /livre2/,
    'two hv hvfile three',
    null,
    'Quel équipement et quelle révision du schéma le rapport couvre-t-il ?',
    'Op welk toestel en welke schemaversie slaat het verslag?',
    'Which equipment and drawing revision does the report cover?',
  ],
  [
    /livre3|lignes-aeriennes/,
    'three two grid dates',
    null,
    'Qui exploite la partie du réseau concernée ?',
    'Wie beheert dit deel van het net?',
    'Who operates this part of the network?',
  ],
  [
    /photovoltaique|solaire|certificats-verts/,
    'pv sheet solar grid',
    'solutions-durables/panneaux-photovoltaiques',
    'Sur le devis, distinguez les Wc des panneaux, les kVA de l’onduleur et les kWh annuels estimés.',
    'Vergelijk het Wp van de panelen, de kVA van de omvormer en de geraamde kWh per jaar afzonderlijk.',
    'Compare panel Wp, inverter kVA and estimated annual kWh separately.',
  ],
  [
    /recharge/,
    'grid ev plans check',
    'solutions-durables/bornes-recharge-ve',
    'Relevez le type de raccordement sur votre dossier et la puissance de recharge AC acceptée par la voiture.',
    'Zoek het type aansluiting in uw dossier en het maximale AC-laadvermogen van de auto op.',
    'Find your supply type in the site records and check the car’s AC charging limit.',
  ],
  [
    /lampe-qui-clignote|lux|lumen|spots|couleur/,
    'light lux spots plans',
    'installations-renovations',
    'Comparez deux éclairages à la même hauteur et au même endroit sur le plan de travail.',
    'Vergelijk twee lichtbronnen op dezelfde hoogte en plek op het werkblad.',
    'Compare two lights at the same height and position on the work surface.',
  ],
  [
    /terre|equipotentielles/,
    'ground bond fault report',
    compliance + '/diagnostic-infractions-rgie',
    'Le rapport cite-t-il une valeur mesurée ou une liaison manquante ? Recopiez le libellé et le repère exacts.',
    'Vermeldt het verslag een meetwaarde of een ontbrekende verbinding? Noteer de precieze tekst en referentie.',
    'Does the report cite a reading or a missing connection? Record the exact wording and reference.',
  ],
  [
    /dossier|schema|plans|fin-travaux/,
    'plans check sale report',
    compliance + '/creation-schemas-electriques',
    'Choisissez un repère du plan de position et retrouvez son circuit sur le schéma unifilaire.',
    'Kies een punt op het situatieplan en zoek de kring op het eendraadsschema.',
    'Pick a point on the layout plan and trace its circuit on the single-line diagram.',
  ],
  [
    /vente|achat|agence|belac/,
    'sale org report plans',
    compliance + '/dossier-electrique-complet',
    'Vérifiez que l’adresse, le compteur et les annexes identifient bien le même logement.',
    'Controleer of adres, meter en bijlagen bij dezelfde woning horen.',
    'Check that the address, meter and attachments all identify the same dwelling.',
  ],
  [
    /infractions|differentiel|bains/,
    'fault report bath plans',
    compliance + '/diagnostic-infractions-rgie',
    'Associez chaque remarque du rapport à un local ou à un circuit avant de demander un devis.',
    'Koppel elke opmerking aan een ruimte of kring voor u een offerte vraagt.',
    'Match each finding to a room or circuit before requesting a quote.',
  ],
  [
    /guide-rgie|courant-continu|lieux-accessibles/,
    'one dates two three',
    null,
    'Repérez la date des travaux et la partie de l’installation concernée avant de choisir le texte applicable.',
    'Bepaal de datum van de werken en het betrokken installatiedeel voor u de tekst kiest.',
    'Identify the date of the work and the affected part of the installation before choosing a text.',
  ],
  [
    /./,
    'check plans report paths',
    compliance,
    'Pour préparer un contrôle, rassemblez les plans à jour et le dernier rapport disponible.',
    'Verzamel de actuele schema’s en het recentste verslag ter voorbereiding van de keuring.',
    'Gather the latest plans and most recent available report before an inspection.',
  ],
];
export default function MDXContent(props) {
  const { lang, t, prefix } = useText();
  const path = useLocation().pathname.slice(prefix.length).replace(/\/$/, '');
  const content = <Original {...props} />;
  if (
    !path ||
    /^\/(policy|regles-forum|disclaimer|blog(\/page\/.*|\/tags.*|\/authors.*)?)$/.test(
      path,
    )
  )
    return content;
  const [, keys, service, ...question] = topics.find(([rx]) => rx.test(path));
  const items = keys
    .split(' ')
    .map((k) => local(k, t, prefix))
    .filter((x) => x.to !== prefix + path)
    .slice(0, 3);
  return (
    <>
      {content}
      <Cases path={path} />
      {path === '/bornes-recharge-belgique' ? (
        <Calc id="recharge" />
      ) : /photovoltaique|solaire|certificats-verts/.test(path) ? (
        <>
        <aside className="bv-related">
          <strong>{t('Étudier sa toiture','Je dak onderzoeken','Assess your roof')}</strong>
          <div>
            <Link to={prefix+'/production-solaire'}>{t('Comparer les orientations','Oriëntaties vergelijken','Compare orientations')}</Link>
            <Link to={prefix+'/masque-ombrage'}>{t('Dessiner les ombres','Schaduw tekenen','Draw shading')}</Link>
            <Link to={prefix+'/panneaux-onduleur'}>{t('Comparer les onduleurs','Omvormers vergelijken','Compare inverters')}</Link>
          </div>
        </aside>
        <Calc id="pv" />
        </>
      ) : /compteur-flandre|heures-creuses/.test(path) ? (
        <Calc id="facture" />
      ) : /lumen|spots|loi-ohm|temperature-couleur/.test(path) ? (
        <Calc id="conso" />
      ) : /types-raccordement|livre3.*introduction|courant-continu/.test(
          path,
        ) ? (
        <Network />
      ) : null}
      {/hauteur-prise|questions-controle|circuits-mixtes/.test(path) && (
        <div className="bv-figure">
          <Workbench
            initial={
              path.includes('mixtes') ? 2 : path.includes('controle') ? 1 : 0
            }
          />
        </div>
      )}
      {relatedQuestions[lang]?.[path] && (
        <aside className="bv-related">
          <strong>
            {t(
              'Questions sur ce sujet',
              'Vragen over dit onderwerp',
              'Questions about this topic',
            )}
          </strong>
          {relatedQuestions[lang][path].map(([id, label]) => (
            <div key={id}>
              <Link to={prefix + '/forum#q-' + id}>{label} →</Link>
            </div>
          ))}
        </aside>
      )}
      <aside className="bv-related">
        <strong>
          {t('Pour aller plus loin', 'Verder lezen', 'Next steps')} ·{' '}
          {t('Belgique', 'België', 'Belgium')}
        </strong>
        <p>{t(...question)}</p>
        <div>
          {/infractions|questions-controle|mise-en-conformite|vente-logement/.test(
            path,
          ) && (
            <Link to={prefix + '/decodeur-rapport'}>
              {t(
                'Décoder mon rapport',
                'Verslag ontcijferen',
                'Decode my report',
              )}{' '}
              →
            </Link>
          )}
          <Link to={prefix + '/calculateurs'}>
            {t('Calculateurs', 'Rekentools', 'Calculators')} →
          </Link>
          <Link to={prefix + '/quiz-rgie'}>Quiz →</Link>
          <Link to={prefix + '/forum'}>
            {t('Poser une question', 'Stel een vraag', 'Ask a question')} →
          </Link>
          {items.map(({ to, label }) => (
            <Link key={to} to={to}>
              {label} →
            </Link>
          ))}
        </div>
        {service ? (
          <a href={'https://www.bativolt.com/expertises/' + service}>
            {t(
              'Voir les services de Bativolt',
              'Diensten van Bativolt',
              'Bativolt services',
            )}{' '}
            →
          </a>
        ) : (
          <a
            href={
              lang === 'nl'
                ? 'https://economie.fgov.be/nl/publicaties/algemeen-reglement-op-de'
                : 'https://economie.fgov.be/fr/publications/reglement-general-sur-les'
            }
          >
            {t(
              'Texte officiel · SPF Économie',
              'Officiële tekst · FOD Economie',
              'Official text · FPS Economy (FR)',
            )}{' '}
            →
          </a>
        )}
      </aside>
    </>
  );
}
