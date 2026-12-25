---
title: "Mesurer l’éclairement en lux : luxmètre, grille et uniformité"
description: "Mesurer les lux sur un plan de travail, tenir compte du jour et calculer la moyenne et l’uniformité sur une grille, avec un exemple complet."
---

# Mesurer l’éclairement en lux avec un luxmètre

Pour savoir combien de lumière arrive vraiment sur un bureau, **mesurez au niveau du bureau**, à plusieurs endroits. Les [lumens indiqués sur le luminaire](/lumens-lux-watts) décrivent son débit de lumière ; les **lux** décrivent l’éclairement reçu par la surface. Un relevé juste sous un spot n’est pas représentatif de toute la zone.


Vous devez choisir une valeur cible dans un entrepôt ou un atelier plutôt que la mesurer ? [Voir les repères belges par zone de travail et le calcul lux/lumens](/lumens-lux-watts#eclairage-lieux-travail).

## Un protocole simple pour comparer deux éclairages

1. **Définissez la zone et le plan.** Pour une table, le capteur est horizontal à hauteur du plateau. Pour une affiche murale, mesurez dans le plan vertical de l’affiche, capteur orienté vers le local. Notez la hauteur et l’orientation.
2. **Fixez les conditions.** Pour isoler l’éclairage électrique, mesurez de nuit ou occultez le jour. Notez quels luminaires sont allumés et le réglage de la variation. Laissez l’éclairage se stabiliser avant de relever les valeurs.
3. **Échantillonnez la surface.** Pour une vérification indicative, divisez la surface en cases de même aire et mesurez au centre de chacune. Conservez les mêmes points, orientations et réglages quand vous comparez deux configurations.
4. **Utilisez un luxmètre adapté à votre objectif.** Placez le capteur sans lui faire d’ombre. Documentez le modèle, la date et, si nécessaire, l’étalonnage. L’appareil doit capter correctement les différentes longueurs d’onde et la lumière qui arrive en oblique.

:::tip[Au tableau : neuf valeurs sur un plan de travail]
Relevé fictif, en lux, au centre de neuf cases de même aire :

| Rangée | Gauche | Milieu | Droite |
| --- | ---: | ---: | ---: |
| 1 | 220 | 250 | 230 |
| 2 | 260 | 310 | 280 |
| 3 | 210 | 240 | 220 |

```text
Moyenne des 9 points = 2 220 ÷ 9 ≈ 247 lx
Minimum relevé = 210 lx ; maximum relevé = 310 lx
Uniformité estimée = minimum ÷ moyenne ≈ 0,85
```

Le ratio d’uniformité n’a pas d’unité. Les **310 lx** du point central auraient surestimé l’éclairement moyen. Les **210 lx** ne sont que le minimum relevé : une zone entre deux points peut recevoir moins de lumière.
:::

## Ce que les calculs peuvent estimer, mais pas garantir

- **Lumens divisés par la surface.** Si 600 lm **arrivent effectivement et uniformément** sur 3 m², l’éclairement est de 200 lx. Si 600 lm est le flux **émis**, la fraction reçue n’est pas connue d’avance. L’optique, la géométrie et les réflexions comptent.
- **Distance.** Pour le seul éclairage direct d’une source assimilable à un point, sur un plan perpendiculaire au rayon dans la même direction d’émission, doubler la distance divise par quatre l’éclairement. On ne peut pas appliquer cette règle à la moyenne d’une pièce, à un bandeau proche ou à un local recevant beaucoup de lumière réfléchie.
- **Application téléphone.** Pour voir si une modification augmente ou baisse l’éclairement au même endroit, un téléphone peut donner un ordre d’idée. Sans performance vérifiée pour le spectre et l’angle, il ne remplace pas un luxmètre adapté pour un relevé de référence.

:::caution[Ce relevé n’est pas un contrôle]
La grille 3 × 3, les valeurs et le ratio ci-dessus ne sont ni un protocole réglementaire ni des seuils. Pour un lieu de travail, une réception contractuelle ou un [éclairage de secours](/docs/checklist/luminaires-de-secours), vérifiez la méthode et les critères applicables au projet.
:::

Pour comprendre où se répartit la lumière, voir [l’angle des spots LED](/spots-led-angle). Pour comparer l’apparence de deux blancs, voir [CCT, IRC et Duv](/temperature-couleur-cct). Le [blog BATIVOLT sur les lumens d’une ampoule](https://www.bativolt.com/post/lumens-ampoule-lux-watts) explique comment lire l’emballage avant achat. Les guides connexes sont dans la [bibliothèque électricité](/bibliotheque-electricite).

## Comparer avant/après sans confondre lampe et lumière du jour {#avant-apres}
Repérez les points de mesure et refaites le relevé au même endroit, avec le capteur à la même hauteur et dans la même orientation. Pour comparer seulement les luminaires, mesurez de préférence sans lumière du jour et conservez les mêmes réglages des commandes. Notez moyenne **et** minimum : passer de **247 à 280 lx en moyenne** tout en descendant de **210 à 170 lx au point le plus sombre** peut être une mauvaise nouvelle pour la personne qui travaille précisément à cet endroit. Exemple fictif, pas un seuil.

## Un point lumineux qui éblouit peut coexister avec peu de lux {#eblouissement}
Le luxmètre mesure la lumière reçue au point choisi. Il ne vous dit pas si une petite source très brillante est gênante dans votre champ de vision. Exemple : un plan de travail éclairé sans difficulté peut rester inconfortable si l’on voit directement un spot nu depuis la table. Comparez alors aussi la position assise, la visibilité de la source et les reflets. Une moyenne en lux n’est pas une mesure d’éblouissement. [Définition CIE de l’éblouissement](https://cie.co.at/eilvterm/17-22-098).

**Sources :** CIE, [éclairement](https://cie.co.at/eilvterm/17-21-060), [uniformité](https://cie.co.at/eilvterm/17-29-160), [loi photométrique de la distance](https://cie.co.at/eilvterm/17-25-104) et [performances des luxmètres, ISO/CIE 19476](https://www.cie.co.at/publications/characterization-performance-illuminance-meters-and-luminance-meters).
