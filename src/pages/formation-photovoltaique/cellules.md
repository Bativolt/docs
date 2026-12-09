---
title: "Comment fonctionne une cellule photovoltaïque ? Jonction et courant continu"
description: "Du photon au courant continu : comprendre les charges, la jonction et la différence entre une cellule solaire, un module et une chaîne."
---

# Du photon au courant continu : le fonctionnement d’une cellule photovoltaïque

Un panneau solaire photovoltaïque transforme une partie de l’énergie de la **lumière** en électricité. Il n’attend pas que le toit chauffe pour fonctionner. Une journée froide et lumineuse peut donc donner une puissance instantanée élevée, sans rien nous dire à elle seule sur l’énergie de l’année.

## 1. La lumière crée des charges disponibles

Dans un semi-conducteur comme le silicium, un photon suffisamment énergétique et absorbé peut libérer un électron de sa liaison. L’électron mobile laisse derrière lui un **trou**, c’est-à-dire une absence d’électron qui se comporte comme une charge positive dans le modèle.

Cette création ne suffit pas pour produire un courant utile. Des charges peuvent se recombiner avant d’atteindre les contacts ; d’autres photons sont réfléchis, traversent la cellule ou apportent une énergie dont une partie finit en chaleur.

## 2. La jonction aide à séparer les charges

Dans une cellule au silicium classique, les régions de type **n** et **p** n’ont pas la même population de porteurs de charge. La jonction crée un champ électrique interne. Avec la structure de la cellule et ses contacts sélectifs, celui-ci aide à séparer et à recueillir une partie des électrons et des trous avant leur recombinaison.

:::info[Au tableau]
Lumière absorbée → électron et trou disponibles → séparation et collecte → tension aux bornes → courant **si une charge est reliée**.
:::

À circuit ouvert, les bornes peuvent présenter une **tension** alors qu’aucun courant utile ne circule dans un circuit extérieur. En fonctionnement, la polarité reste déterminée par les contacts : la cellule délivre du **courant continu (DC)**. « Continu » ne veut pas dire que sa valeur est constante ; elle évolue notamment avec la lumière, la température et le point de fonctionnement.

## 3. Cellule, module, chaîne : trois échelles

| Terme | Ce qu’il désigne |
| --- | --- |
| **Cellule** | Le composant semi-conducteur qui convertit la lumière. Une demi-cellule est une portion de cellule ; le nombre affiché de demi-cellules n’est pas à comparer directement au nombre de cellules entières d’un autre module. |
| **Module ou panneau** | Un ensemble de cellules interconnectées, encapsulées dans un produit conçu pour l’extérieur et caractérisé par une fiche technique. |
| **Chaîne ou string** | Un groupe de modules reliés en série dans une installation. On parle ici de la fonction, pas du nombre de modules ni de leur raccordement. |
| **Champ photovoltaïque** | L’ensemble des modules de l’installation ; il peut comprendre plusieurs chaînes ou adopter une autre architecture. |

Dans une chaîne en série, le courant est commun aux éléments du chemin. Une cellule ou un groupe moins éclairé peut donc influencer un ensemble plus large. Les diodes de dérivation et la conception du module modifient le résultat ; il ne se résume pas à la surface ombragée.

Un onduleur convertit ensuite le courant continu en courant alternatif (AC), selon l’architecture de l’installation. Une puissance DC annoncée pour un module ne correspond donc pas automatiquement à la puissance AC mesurée.

:::tip[Vérifiez votre compréhension]
**Question :** le soleil disparaît quelques secondes derrière un nuage. Le module produit-il alors de l’alternatif ?

**Réponse :** non. La lumière disponible et la puissance peuvent changer, mais la polarité du module ne s’inverse pas au rythme du nuage.
:::

**Suite :** [comparer les technologies de cellules et de modules](/formation-photovoltaique/technologies) · [lire les données de puissance et d’ombrage](/formation-photovoltaique/lire-fiche-technique) · [revenir au parcours](/formation-photovoltaique).

**Source :** U.S. Department of Energy, [Solar Photovoltaic Cell Basics](https://www.energy.gov/cmei/systems/solar-photovoltaic-cell-basics).

*Cours pédagogique non certifiant. Un module éclairé peut présenter une tension même si l’onduleur est arrêté. Ne débranchez pas un connecteur photovoltaïque pour un essai.*
