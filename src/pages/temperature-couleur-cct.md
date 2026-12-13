---
title: "Température de couleur LED : comprendre CCT, IRC, Duv et SDCM"
description: "Lire une fiche LED et comparer deux luminaires : température de couleur en kelvins, rendu des couleurs Ra et R9, teinte Duv et tolérance SDCM."
---

# Température de couleur LED : CCT, IRC, Duv et SDCM

Une LED marquée **3 000 K** émet généralement un blanc chaud. Ce chiffre ne dit ni combien elle éclaire, ni si son blanc tire un peu sur le vert, ni si un objet rouge gardera une apparence naturelle. Ces questions se vérifient séparément.

:::info[Quatre repères sur la fiche technique]
**CCT** : le blanc est-il plutôt chaud ou froid ? **Duv** : où se situe sa teinte par rapport au blanc de référence ? **IRC** : comment la source rend-elle les couleurs des objets ? **SDCM** : à quel point le fabricant encadre-t-il les écarts de chromaticité entre unités ?
:::

## Pourquoi des kelvins si la lampe ne chauffe pas à 3 000 K ?

Un corps noir est un modèle physique : en le chauffant, la couleur de la lumière qu’il émet évolue. Pensez à un filament incandescent, dont le rayonnement se rapproche de ce modèle. Une LED blanche produit sa lumière autrement. On lui attribue une **température de couleur corrélée** (CCT) à partir de la chromaticité du rayonnement de corps noir la plus proche sur un diagramme de référence. Le nombre décrit donc la **couleur de la lumière**, pas la température du boîtier.

Le **kelvin** (symbole **K**, sans signe °) est l’unité SI de température thermodynamique. En éclairage, on appelle « chaud » un blanc autour de 2 700–3 000 K et « froid » un blanc beaucoup plus bleuté. C’est une description visuelle, pas une mesure de la chaleur dégagée.

## Même CCT : pourquoi deux blancs paraissent différents ?

Sur le diagramme chromatique, la courbe des couleurs du corps noir s’appelle le **lieu planckien**. Le **Duv** indique à quelle distance une source s’en écarte, avec un signe. Pour des blancs proches de cette courbe, un Duv plus positif peut donner une impression plus verdâtre et un Duv négatif une impression plus rosée. Les finitions de la pièce et l’adaptation de l’œil font aussi varier l’apparence.

Le nombre de **SDCM** (*Standard Deviation of Colour Matching*) décrit une tolérance autour d’une cible de chromaticité. Les fiches commerciales l’expriment souvent en pas d’ellipse de MacAdam. À cible et méthode comparables, une valeur plus petite limite davantage les écarts de fabrication. Elle ne garantit pas que deux gammes affichant 3 000 K visent la même teinte.

## L’IRC et le rouge : ce que le nombre Ra ne dit pas

L’**indice de rendu des couleurs** (IRC ou CRI) compare la manière dont des échantillons apparaissent sous la source testée et sous une référence. L’indice général **Ra** résume huit échantillons. Le résultat **R9**, qui correspond à un rouge saturé, n’entre pas dans cette moyenne. Pour une présentation d’aliments, de tissus ou de matériaux aux rouges marqués, on a donc intérêt à regarder **Ra et R9**, s’ils sont disponibles, puis à faire un essai sur les objets réels.

:::tip[Au tableau : deux spots de cuisine]
Fiches fictives : **A : 3 000 K, Ra 90, R9 12, 5 SDCM** ; **B : 3 000 K, Ra 90, R9 70, 3 SDCM**.

Le blanc nominal et la moyenne Ra sont identiques. Sur le seul échantillon de rouge saturé, B se rapproche davantage de la référence. Si les cibles de chromaticité et les méthodes sont comparables, B tolère aussi moins d’écart entre unités. Ces chiffres ne permettent cependant pas de déduire lequel éclaire le mieux le plan de travail.
:::

## Pour choisir un luminaire

1. **Fixez l’ambiance**, puis regardez le blanc sur la surface réelle, par exemple un mur clair ou un plan de travail en bois.
2. **Comparez Ra et, si nécessaire, R9** pour les matériaux où la couleur compte. Pour une série visible côte à côte, vérifiez aussi la référence précise, le lot et la tolérance de couleur.
3. **Vérifiez la lumière utile** : regardez les [lumens, lux et watts](/lumens-lux-watts), puis l’[angle du faisceau](/spots-led-angle). Si les luminaires sont installés, [mesurez l’éclairement sur le plan de travail](/mesurer-eclairement-lux).

:::caution[À ne pas confondre]
3 000 K n’est ni un niveau d’éclairement, ni une garantie de confort ou de conformité. Les exemples sont pédagogiques et ne remplacent ni une étude d’éclairage pour le local ni les exigences applicables.
:::

Pour l’origine du kelvin et l’histoire du blanc chaud et froid, lire aussi [le blog BATIVOLT : à quoi servent les kelvins en éclairage ?](https://www.bativolt.com/post/kelvin-eclairage-blanc-chaud-froid). Retrouvez les autres fiches dans la [bibliothèque électricité](/bibliotheque-electricite).

## Comparer deux blancs sans mélanger les variables {#comparer-deux-blancs}
Placez les deux sources côte à côte sur le même matériau, avec une lumière ambiante stable et un niveau d’éclairement comparable. Commencez par un support gris ou blanc mat pour comparer la teinte, puis regardez les matériaux réellement utilisés. Si le nouveau spot est aussi plus directif ou plus lumineux, notez-le séparément : le test ne permet pas d’attribuer toute la différence aux kelvins. Pour contrôler le niveau, utilisez [le même protocole de mesure avant et après](/mesurer-eclairement-lux#avant-apres).

**Sources :** BIPM, [Brochure sur le SI](https://www.bipm.org/en/si-brochure-9) ; CIE, [définition de la CCT](https://cie.co.at/eilvterm/17-23-068), [Duv : définition et exemple dans les actes CIE](https://files.cie.co.at/x047_2020/x047_CIE_2020_Open_Access_Papers.pdf#page=16), [note technique sur les écarts de chromaticité](https://www.cie.co.at/publications/chromaticity-difference-specification-light-sources) et [méthode de calcul du rendu des couleurs](https://cie.co.at/publications/method-measuring-and-specifying-colour-rendering-properties-light-sources).
