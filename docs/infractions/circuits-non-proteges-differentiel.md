---
title: "Différentiel 30 mA : quels circuits faut-il protéger ?"
sidebar_label: Circuits Non Protégés
description: "Le RGIE ne demande pas un différentiel de 30 mA sur chaque circuit d’un logement. Le type de circuit, l’historique de l’installation et la résistance de dispersion de la prise de terre déterminent les règles applicables."
---

# Différentiel 30 mA : quels circuits faut-il protéger ?

## En bref {#introduction}

Le RGIE ne demande pas un différentiel de 30 mA sur chaque circuit d’un logement. Le type de circuit, l’historique de l’installation et la résistance de dispersion de la prise de terre déterminent les règles applicables.

## Principe de la protection {#1-importance-de-la-protection-par-disjoncteur-différentiel}

### Interrupteur ou disjoncteur différentiel ? {#11-rôle-des-disjoncteurs-différentiels}

Un interrupteur différentiel (RCCB) détecte un déséquilibre de courant. Un disjoncteur différentiel (RCBO) ajoute la protection contre les surintensités. Le premier ne remplace donc pas un disjoncteur ou un fusible. [Lire le tableau comparatif](/docs/guide-rgie/partie-4-mesures-protection#sous-section-4412-dispositif-de-protection-commun).

<span id="6-conséquences-dune-absence-de-protection-par-disjoncteur-différentiel" className="library-jump-target" />

<span id="61-risques-délectrocution" className="library-jump-target" />

### Protection complémentaire, pas invulnérabilité {#12-sécurité-des-circuits}

30 mA est la sensibilité assignée de l’appareil, pas le courant traversant une personne. Cette protection ne remplace ni l’isolation contre le contact direct ni les autres mesures de protection requises. [Comprendre le courant de choc](/docs/guide-rgie/partie-4-mesures-protection#sous-section-4211-courant-de-choc).

## Date et configuration de référence {#2-changements-réglementaires-en-juillet-2023}

### 1er juin 2023 : pas une règle universelle {#21-nouvelle-réglementation-rgie}

Les modifications de 2023 sont entrées en vigueur le 1er juin. Une réponse de FAQ ajoutée en juillet n’est pas la date d’entrée en vigueur. Dans la configuration de référence du § 4.2.4.3 b, le différentiel à l’origine est de **maximum 300 mA**. La protection de certains circuits est en aval, avec une sensibilité différente. [FAQ officielle](https://economie.fgov.be/sites/default/files/Files/Energy/rgie-faq.pdf#page=5).

### Installation existante : vérifier la partie concernée {#22-obligations-préalables}

Pour certaines parties commencées avant le 1er juin 2023 dans une installation relevant du § 6.5.8.1, le texte permet notamment de maintenir les prises et l’éclairage concernés sans cette protection complémentaire et, séparément, de conserver plus de huit circuits derrière un même appareil. Vérifiez le contrôle initial, la date des travaux et les conditions propres à chaque dérogation. [Dispositions pour l’existant](/docs/guide-rgie/partie-6-controles-installations#sous-section-6581-parties-existantes-des-installations-domestiques-réalisées-à-partir-du-1er-juin-2020).

## Les circuits visés et la salle de bains {#3-exceptions-à-la-réglementation}

### Quels circuits relèvent du 30 mA ? {#31-circuits-électriques-non-protégés}

Dans le cas domestique de référence, le § 4.2.4.3 b prévoit **maximum 30 mA** pour les prises qui ne sont pas destinées aux appareils fixes ou à poste fixe, l’éclairage, les circuits des lieux contenant une baignoire ou une douche, et le lave-linge, le sèche-linge et le lave-vaisselle. Une prise affectée à un appareil fixe n’est pas, pour ce seul motif, une dispense de toute protection différentielle. Vérifiez aussi l’usage du circuit et la résistance de dispersion.

### Salle de bains et cuisine : deux situations {#32-exigences-pour-les-locaux-humides}

Une baignoire ou une douche déclenche une règle liée au local. « Pièce humide » ne suffit pas pour déduire le régime d’une cuisine : les prises ordinaires, l’éclairage et le lave-vaisselle y entrent déjà par leurs catégories respectives. [Consulter les volumes du lieu avec baignoire ou douche](/docs/guide-rgie/partie-7-regles-installations-emplacements#bath-volumes).

## Compter les circuits et lire une mesure de terre {#4-obligations-réglementaires-et-responsabilités}

### Huit circuits par dispositif, pas par phase {#41-conformité-aux-normes-rgie}

Le plafond ordinaire du groupe visé est de **huit circuits terminaux par appareil**. Un différentiel tétrapolaire ne donne donc pas droit à huit circuits sur chacune de ses phases. L’exception prévue pour certaines parties existantes ne devient pas la règle pour des circuits neufs. [Lire l’exemple officiel](https://economie.fgov.be/sites/default/files/Files/Energy/rgie-faq.pdf#page=13).

### Au-dessus de 30 Ω, le raisonnement change {#42-responsabilité-des-électriciens}

Dans la configuration de référence, au-dessus de **30 Ω**, le groupe visé doit être protégé par **au moins deux** différentiels de haute ou très haute sensibilité ; le plafond de **seize socles simples, multiples ou assimilés par dispositif concerné** s’ajoute à celui des huit circuits. Pour d’autres circuits visés, le texte prévoit un régime distinct à **maximum 100 mA**. Une mesure de 46 Ω ne suffit donc pas à conclure : [voir l’exemple et les conditions](/docs/guide-rgie/partie-4-mesures-protection#sous-section-4243-protection-contre-les-chocs-électriques-par-contacts-indirects-dans-les-installations-domestiques-).

<span id="7-procédures-de-test-et-vérification" className="library-jump-target" />

## Étiquette, entretien et vérification {#5-matériel-de-protection--choix-et-installation}

### Que signifient 40 A et 30 mA ? {#51-disjoncteurs-différentiels-30ma--choix-et-coût}

Sur un RCCB, 40 A est le courant assigné de l’appareil ; 30 mA est son courant différentiel assigné de fonctionnement. Les deux valeurs ne s’additionnent pas. N’interprétez pas 40 A comme le seuil d’un déclenchement de surcharge qu’un RCCB n’assure pas. [Lire l’étiquette et comprendre le bouton T](/docs/infractions/disjoncteur-differentiel-non-fonctionnel#bativolt-rcd-button).

<span id="62-risques-dincendie" className="library-jump-target" />

<span id="71-test-mensuel-recommandé" className="library-jump-target" />

### Le bouton T et le contrôle de l’installation {#52-installation-et-maintenance}

Respectez la périodicité indiquée par le fabricant ; il n’y a pas de prescription mensuelle universelle dans cette section. Le bouton T vérifie la fonction d’essai propre à l’appareil, pas la continuité d’une prise ni l’ensemble des boucles de défaut. [Ce que le rapport de contrôle distingue](/docs/guide-rgie/partie-6-controles-installations#bativolt-rcd-inspection).

<span id="conclusion" className="library-jump-target" />

## Lire l’infraction sur le rapport {#72-vérification-professionnelle}

Identifiez le circuit et la référence dans le rapport avant d’acheter un appareil ou de conclure à une dérogation. Comparez au [Livre 1 officiel, § 4.2.4.3 b](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=113) et aux [conditions du cas domestique](/docs/guide-rgie/partie-4-mesures-protection#sous-section-4243-protection-contre-les-chocs-électriques-par-contacts-indirects-dans-les-installations-domestiques-). Ne démontez pas le tableau pour reconstituer le trajet d’un conducteur.
