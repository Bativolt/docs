---
title: "Liaisons équipotentielles et conducteurs de terre : rôles et sections RGIE"
sidebar_label: "Liaisons Équipotentielles"
description: "Comprendre le conducteur de terre, le PE et les liaisons équipotentielles principales et supplémentaires : rôles, sections et références au RGIE belge."
---

# Liaisons Équipotentielles Non Réalisées

## Introduction

Le rapport de contrôle indique qu’une liaison équipotentielle manque ? Cela ne veut pas forcément dire que la boucle de terre manque ou que la prise n’a pas de PE. Ces protections ont des fonctions différentes et ne se vérifient pas de la même façon.

:::info[À retenir]
L’électrode fait contact avec le sol. Le **conducteur de terre** relie la prise de terre à la borne principale. Le **PE** protège les masses d’un circuit. Une **liaison équipotentielle** limite l’écart de tension entre pièces que l’on pourrait toucher ensemble.
:::

## 1. Qu'est-ce qu'une Liaison Équipotentielle ?

### 1.1. Définition

Une **masse** est une partie conductrice accessible d’un appareil qui peut devenir sous tension lors d’un défaut d’isolement. Un **élément conducteur étranger** ne fait pas partie de l’installation électrique, mais peut y introduire un potentiel. La liaison équipotentielle rapproche leurs potentiels lorsque sa réalisation est requise.

| Élément | Rôle |
| --- | --- |
| **Électrode ou boucle de terre** | Élément en contact électrique avec le sol ; un ou plusieurs éléments constituent la prise de terre. La boucle de fondation est une forme de prise de terre, pas le conducteur de terre de toutes les installations. |
| **Conducteur de terre** | Relie la prise de terre et la borne principale de terre. Le sectionneur de terre éventuel fait partie de cette liaison au sens de la définition réglementaire. |
| **Conducteur principal de protection (CPP)** | Rassemble la protection au niveau principal. On le distingue des PE des circuits, même si les deux sont des conducteurs de protection à dimensionner selon le § 5.4.3. |
| **PE d’un circuit** | Conducteur de protection des masses desservies par le circuit, par exemple la carcasse d’un appareil de classe I. |
| **Liaison équipotentielle principale (LEP)** | Relie à la borne principale les éléments du bâtiment visés par le RGIE. |
| **Liaison équipotentielle supplémentaire (LES)** | Rapproche localement les potentiels des parties simultanément accessibles et des PE visés, là où le règlement l’impose. |

### 1.2. Importance des Liaisons Équipotentielles

Le PE, la terre et les liaisons équipotentielles sont complémentaires ; aucune de ces fonctions ne remplace la coupure automatique attendue en cas de défaut dans le schéma considéré. La couleur vert-jaune seule ne prouve ni le rôle exact d’un fil ni sa continuité.

## 2. Risques Associés à l'Absence de Liaisons Équipotentielles

### 2.1. Risque d'Électrocution

Si une personne touche deux parties conductrices à des potentiels différents lors d’un défaut, la tension entre elles peut provoquer un choc électrique. L’équipotentialité vise à réduire cet écart ; elle ne garantit pas l’absence de danger.

:::caution[Une mesure ne remplace pas l’autre]
Une bonne résistance de dispersion de la prise de terre ne montre pas que l’équipotentialité ou le PE est continu. À l’inverse, la continuité d’une liaison ne détermine pas la résistance de dispersion dans le sol.
:::

### 2.2. Dysfonctionnement des Équipements

Un appareil qui disjoncte, clignote ou fonctionne mal n’établit pas à lui seul un défaut d’équipotentialité. Il faut distinguer le symptôme du résultat d’une mesure ou d’un contrôle.

### 2.3. Non-Conformité Réglementaire

Faites préciser le point relevé au rapport : s’agit-il de la **liaison principale**, d’une **liaison locale supplémentaire**, d’un **PE de circuit** ou de la **prise de terre** ? Cela change la règle et le contrôle à effectuer.

## 3. Exigences Réglementaires

### 3.1. Règlement Général sur les Installations Électriques (RGIE)

Le Livre 1 prévoit une liaison principale dans chaque bâtiment ([§ 4.2.3.4.a.4](/docs/guide-rgie/partie-4-mesures-protection#bonding-main-requirement)) et définit les éléments à prendre en compte au [§ 4.2.3.2](/docs/guide-rgie/partie-4-mesures-protection#bonding-parts). Il s’agit notamment des conduites principales métalliques d’eau et de gaz, des colonnes principales métalliques de chauffage et climatisation et des éléments métalliques de structure fixes et accessibles ou des éléments métalliques principaux d’autres canalisations, lorsqu’ils peuvent propager un potentiel et sont considérés comme des masses. **Un tube ou un objet métallique n’est pas à relier du seul fait qu’il est métallique.**

Quand une liaison supplémentaire est requise, ses limites et éléments concernés sont déterminés par le lieu et la règle applicable. Voir le [cas des salles de bains, chapitre 7.1](/docs/guide-rgie/partie-7-regles-installations-emplacements#bath-equipment).

### 3.2. Dérogations pour Installations Anciennes

Pour les parties existantes d’installations domestiques dont l’exécution sur place a été réalisée **avant le 1er octobre 1981**, le Livre 1 prévoit notamment de pouvoir maintenir un conducteur de terre en cuivre d’au moins **6 mm²** et, dans ce cadre, admet l’absence de liaison principale ([§ 8.2.1](/docs/guide-rgie/partie-8-prescriptions-installations-existantes#bonding-existing-parts), points 11 et 13). La date du bâtiment ne suffit pas à dater chaque partie de son installation. Ces dispositions ne fixent pas les sections de travaux neufs et ne couvrent pas automatiquement une rénovation.

<span id="32-normes-de-mise-en-œuvre" />

### 3.3. Normes de Mise en Œuvre

Les sections se lisent par **fonction**, puis selon les conditions du texte. Les chiffres ci-dessous décrivent des règles générales, pas le choix d’un conducteur pour une installation particulière.

| Fonction | Repère du Livre 1 |
| --- | --- |
| **Boucle de fondation visée** (§ 5.4.2.1.b.1.3) | Section géométrique au moins égale à **35 mm²** pour cette boucle. Ce nombre ne s’applique pas au conducteur de terre ni à tout autre type d’électrode. |
| **Conducteur de terre** (§ 5.4.2.2) | Section calculée comme celle d’un conducteur de protection, avec un plancher de **16 mm²** en cuivre muni d’un revêtement anticorrosion, **25 mm²** en cuivre dans les autres cas et **50 mm²** en aluminium ou en acier. L’aluminium ne peut pas être enterré, même isolé. |
| **CPP et PE de circuit** (§ 5.4.3.2) | Calcul comme conducteur de protection ou, lorsque ses conditions sont réunies, tableau 5.10. Ce tableau compare la section du conducteur actif à celle du PE et ses valeurs directes valent pour le même métal. Hors de la canalisation d’alimentation, le PE a en outre un plancher de **2,5 mm²** avec protection mécanique ou **4 mm²** sans elle. |
| **Liaison principale** ([§ 5.4.4.1](/docs/guide-rgie/partie-5-choix-mise-en-oeuvre#bonding-main-sizing)) | Au moins la moitié de la section du plus gros PE de l’installation, **conducteur de terre exclu**, et au moins **6 mm² en cuivre**. La section peut être limitée à **25 mm² en cuivre**, ou à l’équivalent électrique pour un autre métal. |
| **Liaison supplémentaire** ([§ 5.4.4.2](/docs/guide-rgie/partie-5-choix-mise-en-oeuvre#bonding-supplementary-sizing)) | Entre une masse et un élément conducteur étranger : au moins la moitié du PE de la masse, hors conducteur de terre. Entre deux masses : au moins la plus petite section des PE concernés, avec vérification de la contrainte thermique si les sections diffèrent fortement. Plancher : **2,5 mm²** si protégée mécaniquement, **4 mm²** sinon. |

:::note[Corrosion et chocs mécaniques sont deux questions]
Un revêtement anticorrosion du conducteur de terre et une protection contre les détériorations mécaniques ne sont pas interchangeables. La présence d’une isolation ne prouve pas, à elle seule, que l’une ou l’autre condition est remplie.
:::

## 4. Mise en Œuvre des Liaisons Équipotentielles

### 4.1. Matériel Nécessaire

**Exemple de lecture, sans choix de câble :** si un dossier théorique indique **16 mm²** pour le plus gros PE et **25 mm²** pour le conducteur de terre, c’est **16 mm²**, pas 25, qui entre dans le repère de la liaison principale. Sa moitié fait 8 mm² avant toute vérification de la section normalisée et du contexte. Ce calcul ne valide ni une section commerciale ni le parcours d’un chantier.

**Exemple de rôle :** la carcasse d’un appareil de classe I se lit du côté du PE du circuit. Une conduite métallique principale d’eau se lit du côté des éléments visés par la liaison principale. Le fait qu’ils soient tous deux en métal ne leur donne pas la même fonction.

<span id="42-procédure-dinstallation" />

### 4.2. Faire vérifier une liaison

Pour faire examiner la remarque, relevez sa formulation exacte, les circuits concernés, la date des travaux et les documents disponibles. L’électricien ou l’organisme agréé vérifie la situation, notamment la continuité, les éléments concernés et les protections du lieu. N’ouvrez pas le tableau et ne déconnectez pas une liaison pour tenter un diagnostic.

#### Image d'Exemple 📸

![Deux familles de protection : la prise de terre rejoint le repère principal par le conducteur de terre ; le PE des circuits et les liaisons équipotentielles ont des rôles distincts.](/img/equipotentialite-roles-fr.svg)

*Carte de fonctions. Sans conducteurs actifs, sans bornes de raccordement détaillées et sans mode opératoire.*

## 5. Coûts Associés à la Mise en Œuvre

### 5.1. Coût du Matériel

Le coût du matériel dépend de la fonction des conducteurs, des éléments concernés et des contraintes de protection ou d’accès. Une étiquette « câble de terre » ne suffit pas à définir le besoin.

### 5.2. Coût de l'Installation

Demandez que le devis distingue le constat, les éventuels travaux et le contrôle. [Mise en conformité électrique BATIVOLT](https://www.bativolt.com/expertises/conformite-electrique-rgie).

## Conclusion

Voir aussi la [résistance de dispersion de la prise de terre](/docs/infractions/resistance-terre-non-conforme), les [prises sans terre](/docs/infractions/absence-terre-sur-prises) et les [classes de protection des appareils](/docs/guide-rgie/partie-2-termes-definitions#section-243-classification-des-matériels-concernant-la-protection-contre-les-chocs-électriques).

**Sources :** SPF Économie, Livre 1 du RGIE (version consolidée 2026), [§ 4.2.3.2 : éléments de la mise à la terre](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=97) et [§ 4.2.3.4.a.4 : obligation de liaison principale](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=101), [§§ 5.4.2–5.4.4 : conducteurs et sections](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=186), [§ 8.2.1 : dispositions pour les parties anciennes visées](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=285).

*Cette fiche explique la règle générale. Ce n’est ni un dimensionnement, ni un mode opératoire, ni un rapport de conformité.*
