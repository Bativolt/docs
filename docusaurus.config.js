// @ts-check
import { themes as prismThemes } from 'prism-react-renderer';
import './scripts/pdf-assets.cjs';
const {current, countries} = require('./src/data/editions.json');
const edition = countries[current]?.edition;
const lessons = require('./src/components/atelier/lessons.json');
const translations = require('./src/data/ui-de.json');
// Pass the headings as plugin options so translated titles invalidate cached MDX.
const germanTitles = Object.fromEntries(lessons.map(lesson => {
  const heading = translations[lesson.en[0]];
  if (!heading) throw new Error('Missing German title: ' + lesson.key);
  return [lesson.key, heading];
}));
if (!edition || !edition.languages.includes(edition.defaultLanguage)) {
  throw new Error('Missing country edition or default language');
}

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Bativolt Docs',
  tagline: 'La référence belge pour la conformité électrique, dédiée aux professionnels et particuliers.',
  favicon: 'img/favicon.ico',

  url: 'https://docs.bativolt.com',
  baseUrl: '/',

  organizationName: 'Bativolt',
  projectName: 'docs',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  trailingSlash: false,

  i18n: {
    defaultLocale: edition.defaultLanguage,
    locales: edition.languages,
    localeConfigs: {
      fr: {
        label: 'Français', // Label for French language
      },
      nl: {
        label: 'Nederlands', // Label for Dutch language
      },
      en: {
        label: 'English', // Label for English language
      },
      de: { label: 'Deutsch', htmlLang: 'de-BE' },
    },
  },  

  plugins: ['./plugins/clean-static-html', './plugins/verified-sitemap'],

  presets: [
    [
      'classic',
      {
        sitemap: false,
        docs: {
          path: edition.docs,
          sidebarPath: edition.sidebar,
          beforeDefaultRemarkPlugins: [[require('./plugins/rgie-labs.js'), { lessons, germanTitles }]],
        },
        blog: {
          blogTitle: 'Actualités de l’électricité en Belgique',
          blogDescription: 'Les changements de règles et les guides pratiques de BATIVOLT, de l’éclairage au contrôle et à la consommation.',
          blogSidebarTitle: 'Articles récents',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],
  
  scripts: [
    // Script pour le consentement des cookies
    {
      src: '//cdn.cookie-script.com/s/62288a5116e61f853bc5928d7405283e.js',
      type: 'text/javascript',
      charset: 'UTF-8',
    },
    // Google Analytics
    {
      src: 'https://www.googletagmanager.com/gtag/js?id=G-XL1Q15W2E6',
      async: true,
    },
    // Référence à notre fichier analytics.js
    {
      src: '/analytics.js',
      type: 'text/javascript',
    },
  ],
  
  
  

  themeConfig: {
    image: 'img/bativolt-exemple-disjoncteurs.jpg',
    metadata: [{name: 'robots', content: 'max-image-preview:large'}],
    navbar: {
      title: 'docs.bativolt',
      logo: {
        alt: 'Bativolt Logo',
        src: 'img/logo.png',
      },
      items: [
        {
          type: 'dropdown',
          label: 'RGIE',
          position: 'left',
          className: 'bativolt-doc-nav',
          items: [
            { to: '/docs/guide-rgie/introduction', label: 'Livre 1 · Basse et très basse tension' },
            { to: '/docs/guide-rgie-livre2/introduction', label: 'Livre 2 · Haute tension' },
            { to: '/docs/guide-rgie-livre3/introduction', label: 'Livre 3 · Transport et distribution' },
            { to: '/docs/guide-rgie/partie-8-prescriptions-installations-existantes', label: 'Installations existantes et dérogations' },
            { to: '/dernieres-mises-a-jour', label: 'Chronologie des changements' },
          ],
        },
        {
          type: 'dropdown',
          label: 'Guides',
          position: 'left',
          className: 'bativolt-doc-nav',
          items: [
            { to: '/bibliotheque-electricite', label: 'Bibliothèque de l’électricité' },
            { to: '/panne-electrique', label: 'Panne électrique' },
            { to: '/docs/checklist/fin-travaux-electriques', label: 'Après les travaux' },
            { to: '/hauteur-prises-interrupteurs-appliques-cuisine-salle-de-bain', label: 'Prises et interrupteurs' },
            { to: '/cables-electriques-belgique', label: 'Câbles électriques' },
            { to: '/taque-electrique-raccordement-belgique', label: 'Taque de cuisson' },
            { to: '/lampe-qui-clignote', label: 'Lampe qui clignote' },
            { to: '/blog', label: 'Articles et décryptages' },
          ],
        },
        {
          type: 'dropdown',
          label: 'Conformité',
          position: 'left',
          className: 'bativolt-doc-nav',
          items: [
            { to: '/preparer-controle', label: 'Préparer mon contrôle' },
            { to: '/decodeur-rapport', label: 'Décodeur de rapport' },
            { to: '/decodeur-rapport#themes', label: 'Infractions expliquées' },
            { to: '/questions-controle-electrique', label: 'Questions fréquentes' },
            { to: '/docs/checklist/introduction', label: 'Checklist de conformité' },
            { to: '/docs/infractions/introduction', label: 'Infractions et solutions' },
            { to: '/dossier-electrique-exemple', label: 'Dossier électrique illustré' },
            { to: '/vente-logement-dossier-electrique', label: 'Vente d’un logement' },
            { to: '/agences-agreees', label: 'Organismes agréés' },
            { to: '/electriciens-region', label: 'Trouver un électricien' },
          ],
        },
        {
          type: 'dropdown',
          label: 'Énergie',
          position: 'left',
          className: 'bativolt-doc-nav',
          items: [
            { to: '/parcours-conformite-photovoltaique', label: 'Photovoltaïque' },
            { to: '/calculateurs#batterie', label: 'Batterie domestique' },
            { to: '/bornes-recharge-belgique', label: 'Bornes de recharge' },
            { to: '/calculateurs#accu', label: 'Chauffage à accumulation' },
            { to: '/calculateurs#pac', label: 'Pompe à chaleur' },
            { to: '/calculateurs#boiler', label: 'Eau chaude' },
            { to: '/calculateurs#facture', label: 'Comprendre ma facture' },
            { to: '/calculateurs#reseau', label: 'De la centrale à la prise' },
          ],
        },
        { type: 'custom-calculators', position: 'left' },
        {
          type: 'dropdown',
          label: 'Apprendre',
          position: 'left',
          className: 'bativolt-doc-nav',
          items: [
            { to: '/lab', label: 'Bativolt Lab' },
            { to: '/interrupteurs', label: 'Interrupteurs et variateur' },
            { to: '/moteurs', label: 'Moteur triphasé' },
            { to: '/regimes-de-terre', label: 'Schémas de terre' },
            { to: '/maison-interactive', label: 'Maison interactive' },
            { to: '/parcours-electricite', label: 'Par où commencer ?' },
            { to: '/academy', label: 'Bativolt Academy' },
            { to: '/dictionnaire-electricite', label: 'Dictionnaire électrique' },
            { to: '/dossier-travaux', label: 'Dossier et budget travaux' },
            { to: '/fiches-rgie', label: 'Fiches interactives' },
            { to: '/quiz-rgie', label: 'Quiz' },
            { to: '/formation-photovoltaique', label: 'Formation photovoltaïque' },
          ],
        },
        {
          type: 'dropdown',
          label: 'Forum',
          position: 'left',
          className: 'bativolt-doc-nav',
          items: [
            { to: '/forum', label: 'Forum' },
            { to: '/regles-forum', label: 'Règles du forum' },
          ],
        },
        { type: 'custom-studio', position: 'left' },
        { href: 'https://www.bativolt.com', label: 'Bativolt.com', position: 'right' },
        { type: 'search', position: 'right' },
        { type: 'custom-region', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            { label: 'Guide R.G.I.E.', to: '/docs/guide-rgie/introduction' },
            { label: 'Checklist Conformité', to: '/docs/checklist/introduction' },
            { label: 'Infractions Fréquentes', to: '/docs/infractions/introduction' },
            { label: 'Trouver un Électricien', to: '/electriciens-region' },
            { label: 'Organismes agréés', to: '/agences-agreees' },
          ],
        },
        {
          title: 'Communauté',
          items: [
            { label: 'Instagram Bativolt', href: 'https://www.instagram.com/bativolt/' },
            { label: 'LinkedIn Bativolt', href: 'https://www.linkedin.com/company/bativolt' },
            { label: 'Facebook Bativolt', href: 'https://www.facebook.com/bativolt' },
            { label: 'Dernières Mises à Jour', to: '/dernieres-mises-a-jour' },
          ],
        },        
        {
          title: 'Plus',
          items: [
            { label: 'Bativolt.com', href: 'https://www.bativolt.com' },
            { label: 'Services autour de Tubize', href: 'https://www.bativolt.com/post/electricien-tubize-et-alentours' },
            { label: 'Blog Bativolt', href: 'https://www.bativolt.com/blog' },
            { label: 'Contactez-nous', href: 'mailto:docs@bativolt.com' },
            { label: 'Disclaimer', to: '/disclaimer' },
            { label: 'Confidentialité', to: '/policy' },
          ],
        },
      ],
      copyright: '<p class="footer__educational-note">Information pédagogique : vérifiez les règles applicables à votre installation. Ces fiches ne remplacent ni un avis sur votre cas ni un contrôle réglementaire.</p>© Bativolt. Tous droits réservés.',
    },
  },
};

export default config;
