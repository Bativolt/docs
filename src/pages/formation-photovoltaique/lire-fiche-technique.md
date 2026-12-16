---
title: "Lire la fiche d’un panneau solaire : Wc, STC, température et PVGIS"
description: "Exemple fabricant chiffré : lire Pmax, tension et courant, comprendre le coefficient thermique et comparer l’orientation et l’ombrage avec PVGIS."
---

# Lire une fiche de panneau solaire sans confondre Wc et kWh

La fiche mesure un **module**, pas un toit. Elle permet de comparer des produits à conditions définies ; il faut d’autres informations pour estimer l’énergie d’une installation.

## 1. Wc et STC : le chiffre de référence

Le **watt-crête** (Wc, Wp en anglais) exprime la puissance électrique DC nominale au point de puissance maximale, dans les conditions standard d’essai **STC** :

- irradiance de **1 000 W/m²** ;
- température de **cellule** de **25 °C**, pas température de l’air ;
- spectre solaire de référence **AM1.5**.

Dix modules de 450 Wc totalisent ainsi **4,5 kWc de puissance nominale DC**. C’est un inventaire de puissance, pas une proposition de raccordement. Si l’installation délivre en moyenne 3 kW sur une heure au point observé, elle y produit 3 kWh pendant cette heure. Les W ou kW décrivent la puissance ; les Wh ou kWh décrivent l’énergie accumulée.

| Sur la fiche | Comment le lire |
| --- | --- |
| **Pmax** | Puissance au point de fonctionnement où tension × courant est maximale pour les conditions considérées. |
| **Vmpp et Impp** | Tension et courant au point de puissance maximale. |
| **Voc** | Tension à circuit ouvert : ce n’est pas la tension normale de fonctionnement. |
| **Isc** | Courant de court-circuit dans les conditions d’essai. C’est une valeur de fiche, pas un essai à reproduire. |
| **Rendement du module** | Rapport entre puissance produite et puissance lumineuse incidente sur sa surface aux conditions indiquées. Un panneau de même puissance peut occuper une surface différente. |

## 2. Exemple fabricant : que change une cellule plus chaude ?

La fiche Jinko **JKM450N-54HL4R-BDB**, dans le document de gamme **425–450 W**, indique **450 W** aux STC pour ce modèle et un coefficient de température de **Pmax = −0,29 %/°C**. Il s’agit du coefficient de **puissance**, pas de celui de tension ou de courant.

```text
Température de cellule fictive : 45 °C
Écart aux STC : 45 − 25 = 20 °C
Variation approximative de Pmax à irradiance identique : −0,29 % × 20 = −5,8 %
Exemple : 450 W × 0,942 ≈ 424 W
```

L’exercice ne prédit pas la puissance d’un toit à 45 °C d’air. Il isole un seul effet avec un modèle linéaire simple, sans pertes système, variation d’irradiance, changement du spectre ou contribution arrière. Pour un module bifacial, vérifiez les deux colonnes : dans cette fiche, le scénario BNPI applique **135 W/m² à l’arrière** en plus des 1 000 W/m² à l’avant. Ce scénario d’essai n’est pas le gain annuel de votre toit.

## 3. Orientation et ombrage : comparer dans PVGIS

1. Choisissez **la même adresse**, la même puissance installée et la même base météo pour deux variantes.
2. Pour isoler l’effet d’un changement, modifiez un seul paramètre à la fois : **inclinaison** ou **azimut**. Dans l’interface PVGIS 5 du JRC, 0° correspond au sud, −90° à l’est et +90° à l’ouest.
3. Comparez les résultats annuels **et mensuels**, en conservant les mêmes hypothèses de pertes pour une comparaison de forme. Plus de kWh annuels ne garantit pas une meilleure autoconsommation : comparez aussi les heures où les besoins du bâtiment surviennent.
4. Signalez séparément les ombres d’une cheminée, d’un arbre ou d’un bâtiment voisin. Les données d’horizon de PVGIS décrivent surtout le relief ; elles ne résolvent pas automatiquement ces ombres proches, qui changent au fil des heures et des saisons. Une étude de site peut être nécessaire.

:::tip[Vérifiez votre compréhension]
**Question :** les 4,5 kWc d’un devis signifient-ils 4,5 kWh produits chaque jour ?

**Réponse :** non. Le premier chiffre est une puissance de référence du matériel. La production quotidienne dépend notamment du rayonnement reçu, de la température, de l’orientation, des ombres et du fonctionnement du système.
:::

## Zéro injection : l’onduleur compte quand même {#zero-export-smax}

Prenons un onduleur de **6 kVA** qui renvoie **0 W** vers le réseau à cet instant. Les 6 kVA décrivent sa puissance apparente maximale côté alternatif (Smax). Les 0 W décrivent la puissance active injectée à cet instant. Les kWh, eux, indiqueraient l’énergie injectée sur une période. Ces trois chiffres ne répondent pas à la même question.

Un plafond d’injection réglé dans le système de gestion, ou imposé par un relais, ne diminue pas le Smax retenu par le gestionnaire de réseau. Pour préparer le dossier, relevez le modèle exact et son Smax dans la liste C10/26, puis vérifiez le raccordement et les équipements déjà installés. Une batterie côté courant continu derrière le même onduleur hybride n’est pas un deuxième onduleur côté alternatif ; un onduleur de batterie distinct côté alternatif se vérifie séparément. Pour la procédure simplifiée, consultez le tableau 2 : il distingue production, stockage et raccordement.

[Synergrid C10/11, §§ 4.1.7–4.1.10](https://www.synergrid.be/images/downloads/Technical_prescription_C10-11_ed2-4_20251015_tekst_FR.pdf#page=19) · [Synergrid C10/26 – Smax FAQ](https://www.synergrid.be/fr/homologation/electricite/unites-de-production-decentralisee).

**Suite :** [revoir les technologies de modules](/formation-photovoltaique/technologies) · [revenir au parcours de formation](/formation-photovoltaique) · [consulter la fiche dossier photovoltaïque et contrôle](/dossier-photovoltaique-rescert-controle).

**Sources :** Jinko Solar Europe, [fiche 54HL4R-BDB, 425–450 W : STC, puissance et coefficients](https://jinkosolar.eu/wp-content/uploads/2024/10/Neo-Green-Bifacial-54R-HC-Transparent-Black-Dual-Glass.pdf#page=2) ; Commission européenne, JRC, [manuel PVGIS 5](https://joint-research-centre.ec.europa.eu/photovoltaic-geographical-information-system-pvgis/using-pvgis-5/pvgis-5-user-manual_en) et [données et méthodes de calcul](https://joint-research-centre.ec.europa.eu/photovoltaic-geographical-information-system-pvgis/general-information/data-sources-calculation-methods_en).

*Le modèle est cité uniquement pour lire une fiche réelle, sans recommandation d’achat. Les estimations ne sont pas des garanties de rendement, des simulations d’ombrage local ni un dimensionnement électrique.*
