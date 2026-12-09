---
title: "Résistance de terre : lire une mesure et les seuils du RGIE"
sidebar_label: "Test de Résistance de Terre"
description: "Comment interpréter un résultat en ohms au contrôle RGIE : 30 Ω, limite stricte de 100 Ω, prise de terre commune, continuité PE et protection différentielle."
---

# Résistance de terre : lire une mesure et les seuils du RGIE

<span id="introduction" className="anchor" aria-hidden="true"></span>

La résistance de dispersion **Rₑ** (Ω) caractérise le passage du courant de la prise de terre vers le sol environnant, pas la continuité d'un conducteur de protection. Le RGIE demande une résistance de dispersion aussi faible que possible, indépendamment des protections complémentaires.

Pour une lecture grand public d'un rapport, voir [pourquoi 30 Ω et comment lire le résultat](https://www.bativolt.com/post/resistance-terre-30-ohms-rapport-controle-rgie).

## Seuils : distinguer trois situations {#seuils-rgie}

<span id="images--résultats-de-test-de-résistance-de-terre" className="anchor" aria-hidden="true"></span>
<span id="1-pourquoi-tester-la-résistance-de-terre-" className="anchor" aria-hidden="true"></span>

| Situation au sens du Livre 1 | Comment lire la mesure |
| --- | --- |
| Installation domestique ou parties communes d’un ensemble résidentiel | **Rₑ strictement inférieure à 100 Ω** (§ 4.2.3.2). **À 100 Ω exactement, la limite n'est pas respectée.** |
| Protection contre les contacts indirects selon le § 4.2.4.3(b) | Pour **Rₑ ≤ 30 Ω**, les exigences supplémentaires liées au dépassement ne s’appliquent pas. Pour **30 Ω &lt; Rₑ &lt; 100 Ω**, lire le régime de protection complémentaire ci-après, sauf disposition particulière ou dérogation applicable. |
| Prise de terre commune à plusieurs installations domestiques, visée au § 5.4.2.1(c) | **Rₑ ≤ 30 Ω** (§ 5.4.2.1(c.2), 1°). Ce maximum spécifique ne doit pas être confondu avec la règle générale applicable à l’installation qui alimente uniquement les communs. |

Une mesure de **23 Ω** ne prouve pas la conformité de l'ensemble de l'installation. Une mesure de **47 Ω** ne tranche pas à elle seule le cas d'une maison : il faut vérifier le régime de protection. Cette même mesure dépasse le maximum si elle concerne une prise de terre commune visée au § 5.4.2.1(c.2).

### Que vérifie-t-on au-dessus de 30 Ω ? {#plus-de-30-ohms}

Dans la configuration de référence du § 4.2.4.3(b), en aval de la protection d’origine de maximum 300 mA, les circuits du cinquième alinéa doivent être répartis sous **au moins deux DDR de haute ou très haute sensibilité (≤ 30 mA)**. Chaque DDR concerné protège au plus **16 socles** simples, multiples ou assimilés. Un appareil fixe, ou un ensemble d’appareils fixes commandé par un appareil de manœuvre commun, compte comme un socle. Le plafond de **huit circuits terminaux** par DDR concerné est un comptage distinct. En domestique, le § 5.3.5.2(b) fixe par ailleurs le maximum de huit socles par circuit terminal de prises ou mixte, sous réserve de dérogations applicables.

Le § 4.2.4.3(b) vise aussi, pour les circuits de son huitième alinéa, une protection différentielle **de maximum 100 mA** par circuit ou groupe de circuits. Voir l’alinéa et les configurations non limitatives des figures 4.10–4.11, ainsi que l’historique de l’installation avant de conclure. N'ajoutez ni ne modifiez de protection vous-même.

Les installations des parties communes des ensembles résidentiels sont non domestiques depuis le 1er juin 2023 ; le § 4.2.4.4(e) y rend néanmoins applicable la protection contre les contacts indirects du § 4.2.4.3, avec la dérogation prévue pour certains circuits de sécurité ou critiques. Contrôler aussi les dispositions transitoires et dérogatoires des parties 6 et 8 selon la date et la nature des travaux. Les locaux techniques sont définis séparément : ne pas leur appliquer ce régime en se fondant seulement sur leur usage collectif.

### Quand une prise de terre est-elle commune ? {#prise-de-terre-commune}

Au § 5.4.2.1(c.1), elle est exigée pour les immeubles à appartements construits depuis le **1er juin 2020**, qui peuvent aussi comprendre des installations non domestiques. Elle est également admise lors de nouvelles constructions de plusieurs maisons ou bâtiments à appartements dont les fondations communes sont prévues dans le projet, et pour des unités individuelles appartenant au propriétaire du village de vacances ou du terrain de camping, dans les conditions du texte. Dans ce dernier cas, une habitation d'un autre propriétaire garde une prise de terre individuelle avec sectionneur ; elle peut rester connectée à la terre commune. Le § 5.4.2.1(c.2) fixe notamment la limite de **30 Ω**, l'accessibilité et le repérage du sectionneur commun ainsi que son indication dans les documents. Le rapport mentionne la présence de la prise de terre commune et, le cas échéant, les défauts d'accessibilité.

## Quelles mesures comparer sur le rapport ? {#lire-le-rapport}

<span id="33-lecture-et-interprétation-des-résultats" className="anchor" aria-hidden="true"></span>

- **Rₑ (Ω)** : dispersion de l'électrode et de son contact avec le sol.
- **Continuité du PE (Ω ou constat)** : liaison effective entre l'élément à protéger et le réseau de protection. Une bonne Rₑ ne démontre pas cette liaison.
- **Impédance de boucle de défaut Zₛ (Ω)** : trajet complet du courant de défaut vers la source. Une valeur de Zₛ n'est pas Rₑ.
- **Essai de DDR (constat, éventuellement courant en mA et temps en ms)** : réponse du dispositif lors de l'essai. Son courant différentiel assigné (en mA) n'est pas une résistance. Une mesure d'isolement (en MΩ) est également distincte.

Relever le **repère, l’unité, le point de mesure, le périmètre et la référence RGIE**. Si le rapport est ambigu, demander à l’organisme émetteur de préciser la grandeur mesurée. [Voir des exemples de lecture d'un rapport](https://docs.bativolt.com/questions-controle-electrique) ou [le contrôle des communs](https://docs.bativolt.com/docs/checklist/controle-parties-communes).

## Méthodes : ce que le résultat représente {#methodes-professionnelles}

<span id="2-matériel-nécessaire--testeur-de-résistance-de-terre" className="anchor" aria-hidden="true"></span>
<span id="fonctionnement-et-utilisation" className="anchor" aria-hidden="true"></span>
<span id="alternatives--utiliser-un-marteau-piqueur-pour-linstallation-des-piquets-de-terre" className="anchor" aria-hidden="true"></span>
<span id="exemple-dimage--utilisation-dun-marteau-piqueur-avec-embout-pour-enfoncer-un-piquet-de-terre" className="anchor" aria-hidden="true"></span>
<span id="3-procédure-de-test--étape-par-étape" className="anchor" aria-hidden="true"></span>
<span id="31-préparation-du-site" className="anchor" aria-hidden="true"></span>
<span id="32-configuration-du-testeur" className="anchor" aria-hidden="true"></span>
<span id="5-méthode-de-calcul--la-loi-dohm" className="anchor" aria-hidden="true"></span>

Avec des électrodes auxiliaires, une mesure de dispersion s'appuie sur le courant et la variation de potentiel dans le sol. Une mesure à la pince sans électrode auxiliaire dépend de la présence d'un chemin de retour parallèle et mesure une **boucle** ; son résultat n'équivaudra pas automatiquement à la résistance de l'électrode seule. Le professionnel sélectionne une méthode adaptée, tient compte de la configuration et de chemins parallèles, puis documente le résultat et ses limites. Un simple multimètre, un testeur de prise ou le bouton du différentiel ne fournissent pas la mesure de dispersion.

## Que faire d'un résultat douteux ? {#suite-du-controle}

<span id="4-coûts-associés" className="anchor" aria-hidden="true"></span>
<span id="41-location-de-matériel" className="anchor" aria-hidden="true"></span>
<span id="42-installation-et-matériel-supplémentaire" className="anchor" aria-hidden="true"></span>
<span id="43-intervention-professionnelle" className="anchor" aria-hidden="true"></span>
<span id="conclusion" className="anchor" aria-hidden="true"></span>

Relire les autres constats avant de commander des travaux. Le diagnostic peut concerner la prise de terre elle-même, la continuité des conducteurs, les liaisons équipotentielles ou la protection différentielle. Leur vérification doit être confiée à un professionnel ; le contrôle réglementaire relève d’un organisme agréé. Ne démontez pas le tableau ou le matériel pour tenter de reproduire une mesure.

**Références :** [RGIE Livre 1, §§ 4.2.3.2, 4.2.4.3(b), 4.2.4.4(e), 5.4.2.1(c) et parties 6–8 (SPF Économie)](https://economie.fgov.be/fr/publications/reglement-general-sur-les) ; [FAQ officielle sur les modifications de 2023, regroupement des circuits et dérogations](https://economie.fgov.be/sites/default/files/Files/Energy/rgie-faq.pdf).

*Fiche pédagogique. Elle ne remplace ni une intervention professionnelle ni le contrôle réglementaire. Références vérifiées le 9 décembre 2026.*
