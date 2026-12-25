// Human-reviewed public references. A match is exact and local to the site;
// never accept links supplied by a model, a query, or a forum post.
const references = {
  "/lumens-lux-watts#eclairage-lieux-travail": {"fr": [["SPF Emploi · Code du bien-être, annexe III.1-2, p. 227", "https://emploi.belgique.be/sites/default/files/content/documents/Bien-%C3%AAtre%20au%20travail/R%C3%A9glementation/Code_du_bien-%C3%AAtre_au_travail.pdf#page=227"], ["SPF Emploi · exigences fondamentales", "https://emploi.belgique.be/fr/themes/bien-etre-au-travail/lieux-de-travail/exigences-fondamentales"]], "nl": [["FOD Werkgelegenheid · Codex, bijlage III.1-2", "https://werk.belgie.be/sites/default/files/content/documents/Welzijn%20op%20het%20werk/Regelgeving/Codex%20boek%20III%20titel%201%20Basiseisen%20betreffende%20arbeidsplaatsen.pdf#page=19"], ["FOD Werkgelegenheid · basiseisen", "https://werk.belgie.be/nl/themas/welzijn-op-het-werk/arbeidsplaatsen/basiseisen"]], "en": [["FPS Employment · Belgian workplace Code, Annex III.1-2, p. 227 (FR)", "https://emploi.belgique.be/sites/default/files/content/documents/Bien-%C3%AAtre%20au%20travail/R%C3%A9glementation/Code_du_bien-%C3%AAtre_au_travail.pdf#page=227"], ["FPS Employment · basic workplace requirements (FR)", "https://emploi.belgique.be/fr/themes/bien-etre-au-travail/lieux-de-travail/exigences-fondamentales"]], "de": [["FÖD Beschäftigung · belgisches Gesetzbuch, Anhang III.1-2, S. 227 (FR)", "https://emploi.belgique.be/sites/default/files/content/documents/Bien-%C3%AAtre%20au%20travail/R%C3%A9glementation/Code_du_bien-%C3%AAtre_au_travail.pdf#page=227"], ["FÖD Beschäftigung · grundlegende Anforderungen (FR)", "https://emploi.belgique.be/fr/themes/bien-etre-au-travail/lieux-de-travail/exigences-fondamentales"]]},
  "/docs/guide-rgie/partie-5-choix-mise-en-oeuvre#couleurs-conducteurs-isoles": {
    fr: [["SPF Économie · RGIE Livre 1, § 5.1.6.2", "https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=140"]],
    nl: [["FOD Economie · AREI Boek 1, § 5.1.6.2", "https://economie.fgov.be/sites/default/files/Files/Publications/files/AREI-Bijlage-Boek-1-installaties-op-laagspanning-en-op-zeer-lage-spanning-2026.pdf#page=137"]],
    en: [["FPS Economy · RGIE Book 1, § 5.1.6.2 (French)", "https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=140"]],
    de: [["FÖD Wirtschaft · AVBEA Buch 1, § 5.1.6.2 (Französisch)", "https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=140"]],
  },
  "/questions-controle-electrique#quand-controle-electrique": {"fr": [["Types de contrôles domestiques · SPF Économie", "https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des"]], "nl": [["Soorten huishoudelijke controles · FOD Economie", "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke/soorten-controles-van"]], "en": [["Types of household inspections · FPS Economy (French)", "https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des"]]},
  "/hauteur-prise-sol-belgique": {
    "fr": [
      [
        "SPF Économie · FAQ prises, p. 4",
        "https://economie.fgov.be/fr/file/7470860/download?token=FeyIj_I1#page=4"
      ]
    ],
    "nl": [
      [
        "FOD Economie · FAQ contactdozen, p. 4",
        "https://economie.fgov.be/nl/file/7470859/download?token=n9nGe5_v#page=4"
      ]
    ],
    "en": [
      [
        "FPS Economy · socket height FAQ, p. 4 (French)",
        "https://economie.fgov.be/fr/file/7470860/download?token=FeyIj_I1#page=4"
      ]
    ]
  },
  "/lampe-qui-clignote": {
    "fr": [
      [
        "112 Belgique · qui et quand appeler",
        "https://112.be/fr/qui-et-quand-appeler"
      ],
      [
        "ORES · problèmes de tension (réseau ORES)",
        "https://www.ores.be/pannes-et-interruptions"
      ]
    ],
    "nl": [
      [
        "112 België · wie en wanneer bellen",
        "https://112.be/nl/wie-en-wanneer-bellen"
      ],
      [
        "ORES · spanningsproblemen (ORES-net, Frans)",
        "https://www.ores.be/pannes-et-interruptions"
      ]
    ],
    "en": [
      [
        "112 Belgium · who to call and when",
        "https://112.be/en/who-and-how-call"
      ],
      [
        "ORES · voltage problems (ORES network, French)",
        "https://www.ores.be/pannes-et-interruptions"
      ]
    ]
  },
  "/mise-en-conformite-appartement-bruxelles": {
    "fr": [
      [
        "SPF Économie · types de contrôles domestiques",
        "https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des"
      ]
    ],
    "nl": [
      [
        "FOD Economie · soorten huishoudelijke controles",
        "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke/soorten-controles-van"
      ]
    ],
    "en": [
      [
        "FPS Economy · types of household inspections (French)",
        "https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations/types-de-controle-des"
      ]
    ]
  },
  "/docs/infractions/schema-electriques-absents": {
    "fr": [
      [
        "SPF Économie · schéma, plan et dossier",
        "https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations"
      ]
    ],
    "nl": [
      [
        "FOD Economie · schema, plan en dossier",
        "https://economie.fgov.be/nl/themas/energie/bronnen-en-dragers-van-energie/elektriciteit/veiligheid-en-controle-van/controle-van-huishoudelijke"
      ]
    ],
    "en": [
      [
        "FPS Economy · diagrams, plans and records (French)",
        "https://economie.fgov.be/fr/themes/energie/sources-et-vecteurs-denergie/electricite/securite-et-controle-des/controle-des-installations"
      ]
    ]
  }
};
export function primarySourcesFor(locale, url) {
  if (!['fr', 'nl', 'en', 'de'].includes(locale) || typeof url !== 'string' || !/^\/(?!\/)/.test(url) || /[?]/.test(url)) return [];
  const prefix = locale === 'fr' ? '' : '/' + locale;
  if (prefix && !url.startsWith(prefix + '/')) return [];
  const route = url.slice(prefix.length).replace(/\/$/, '');
  if(locale !== 'de' && /^\/forum#q-(validite|periodicite|important|plans|nouveau|mineur|tableau|perdus|communs|mixte|groupe|description|hauteur|nombre|double|douche|baignoire|lavabo|interrupteur)$/.test(route))return [{title:locale==='nl'?'FOD Economie · AREI':locale==='en'?'FPS Economy · RGIE (FR)':'SPF Économie · RGIE',href:locale==='nl'?'https://economie.fgov.be/nl/publicaties/algemeen-reglement-op-de':'https://economie.fgov.be/fr/publications/reglement-general-sur-les'}]
  const entries = Object.hasOwn(references, route) ? (references[route][locale] || []) : [];
  return entries.map(([title, href]) => ({ title, href }));
}
