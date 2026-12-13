---
title: "Lumens, lux et watts : comprendre la fiche d’un spot LED"
description: "Comparez le flux en lumens, l’éclairement en lux, la consommation en watts et l’angle du faisceau avec un exemple expliqué."
---

# Combien de lumière donne un spot LED ?

:::info[À retenir]
Les **lumens** indiquent le flux lumineux émis. Les **lux** indiquent la lumière reçue par une surface. Les **watts** mesurent la puissance : un spot plus puissant n’éclaire pas forcément mieux là où on en a besoin.
:::

| Sur la fiche | Ce que cela veut dire | À quoi cela sert |
| --- | --- | --- |
| lm | Flux lumineux | Comparer la quantité de lumière annoncée, à périmètre comparable. |
| lx | Éclairement sur une surface | Évaluer la lumière sur un plan de travail, un passage ou un bureau. |
| W | Puissance électrique, si c’est la valeur d’entrée | Comparer la consommation instantanée. |
| K | Température de couleur corrélée | Distinguer une apparence plutôt chaude ou froide, pas la quantité de lumière. |
| Angle du faisceau | Ouverture annoncée du faisceau | Comparer un spot d’accentuation et un faisceau plus large. |

:::tip[Exemple au tableau]
Supposons que **600 lm atteignent effectivement** une surface de **3 m²**, uniformément.
```text
Éclairement moyen = flux reçu ÷ surface
E = 600 lm ÷ 3 m² = 200 lx
```
Si la surface éclairée double et reçoit le même flux, l’éclairement moyen devient **100 lx**. C’est une illustration, pas une cible réglementaire.
:::

## Deux spots de 600 lm éclairent-ils pareil ?

Pas forcément. Un spot étroit concentre davantage le faisceau ; un faisceau large couvre une zone plus grande. Comparez au moins la hauteur de pose, l’ouverture du faisceau et la tâche à éclairer. Retenez aussi la différence entre le flux annoncé pour une source et le flux réellement reçu sur la surface.

Voir [l’exemple de deux angles de faisceau](/spots-led-angle), avec le même recul.

:::caution[Le piège]
Ne divisez pas automatiquement les lumens imprimés sur l’emballage par la surface de la pièce. Les pertes, la répartition du flux et la géométrie influencent ce qui arrive au sol ou sur le bureau.
:::

L’[éclairage de secours](/docs/checklist/luminaires-de-secours) se traite séparément de l’éclairage de confort : les objectifs et exigences du bâtiment doivent être identifiés. Pour les unités électriques, voir [le calcul de la loi d’Ohm](/blog/loi-ohm-exemple).

Pour passer de l’estimation au relevé, suivez [la méthode de mesure au luxmètre](/mesurer-eclairement-lux). Et si votre question est « blanc chaud ou blanc froid ? », consultez [la fiche sur les kelvins, la teinte et le rendu des couleurs](/temperature-couleur-cct).

## Pourquoi deux ampoules de 806 lm n’ont-elles pas la même classe énergétique ? {#classe-efficacite-ue}

Les lumens indiquent le flux lumineux ; la lettre européenne A–G classe **l’efficacité de la source**, pas son niveau d’éclairement ni sa couleur. Pour une source secteur non directionnelle, on divise le flux lumineux utile déclaré par la puissance déclarée en marche.

| Même flux utile | Puissance déclarée | Efficacité calculée | Classe UE |
| --- | ---: | ---: | :---: |
| 806 lm | 3,8 W | ≈ 212 lm/W | A |
| 806 lm | 8,5 W | ≈ 95 lm/W | F |

L’écart est de **4,7 kWh pour 1 000 heures de fonctionnement**. Pour le calcul, utilisez les puissances de la fiche : les consommations de l’étiquette sont arrondies à l’entier supérieur. Pour un spot directionnel, le flux utile se rapporte au cône applicable et le règlement prévoit un facteur différent. Ne comparez pas les seuls lm/W bruts pour retrouver la lettre.

[Lire les deux étiquettes et retrouver les fiches produits](https://www.bativolt.com/post/ampoules-led-etiquette-energie-a-f-806-lumens) · [Règlement délégué (UE) 2019/2015, annexes II et III](https://eur-lex.europa.eu/eli/reg_del/2019/2015/2023-09-30/fra).

## De la puissance au coût : calculez à l’échelle de la pièce {#cout-usage}
Quatre spots de **6 W** allumés **2 h par jour** représentent **17,52 kWh par an** (4 × 6 × 2 × 365 ÷ 1 000). À **0,30 €/kWh** variable, cela fait environ **5,26 €/an** pour ces heures d’allumage. C’est un exemple, pas un tarif belge ni la facture complète. Si le variateur ou l’alimentation a une consommation propre, le calcul sur la puissance des seules lampes ne l’inclut pas. Pour comparer une rénovation, estimez les heures réelles plutôt que de reprendre celles de cet exemple.

**Sources :** CIE, [flux lumineux](https://cie.co.at/eilvterm/17-21-039) et [éclairement](https://cie.co.at/eilvterm/17-21-060) ; Commission européenne, [étiquette des sources lumineuses](https://energy-efficient-products.ec.europa.eu/product-list/light-sources_en).
