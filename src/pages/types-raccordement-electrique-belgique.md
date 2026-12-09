---
title: "Raccordement électrique en Belgique : 230 V mono, 3×230 V ou 3×400 V + N"
description: "Comparez monophasé 230 V, triphasé 3×230 V sans neutre et 3×400 V + N : tensions, puissance à 25 A, limites et choix du raccordement en Belgique."
---
# Monophasé ou triphasé : quatre configurations de raccordement en Belgique

:::tip[À retenir]
Le **230 V monophasé** existe en **phase–neutre** et en **phase–phase** : même tension nominale et même calcul de puissance, mais présence du neutre différente. Le **3 × 230 V** fournit trois phases, mais aucun neutre au point de raccordement. Le **3 × 400 V + N** fournit trois phases et un neutre ; un appareil 230 V compatible est alors alimenté entre une phase et le neutre. Avant tout changement, vérifiez l’offre du gestionnaire à votre adresse et la notice des appareils.
:::

[Revenir aux tensions nominales du Livre 1, § 1.4.1](/docs/guide-rgie/partie-1-prescriptions-generales#raccordements-belges).

<span id="comparer-raccordements" className="library-jump-target" />

## Comparer les tensions et les usages

| Raccordement | Tension nominale et neutre | Atout | Point à vérifier |
| --- | --- | --- | --- |
| **Monophasé 230 V phase–neutre** | **230 V entre la phase et le neutre**. Le neutre est distribué. | Adapté aux usages courants et aux appareils 230 V qui nécessitent un neutre, dans la limite du circuit. | Une seule phase côté abonné. Vérifier la puissance disponible quand plusieurs gros appareils fonctionnent ensemble. |
| **Monophasé 230 V phase–phase** (aussi noté 2 × 230 V) | **230 V entre deux phases**, sans neutre distribué à cet abonné. Cela reste une alimentation **monophasée**. | De nombreux appareils 230 V fonctionnent aussi en phase–phase si le fabricant l’autorise. | Certains matériels exigent un neutre : la tension nominale seule ne garantit pas la compatibilité. |
| **Triphasé 3 × 230 V**, sans neutre | **230 V entre phases**, aucun neutre distribué à l’abonné. | Plus de puissance totale que le monophasé au même calibre de raccordement ; une installation compatible déjà en service peut être conservée. | Certains équipements exigent 400 V et/ou un neutre. Pour une borne, vérifier aussi le chargeur embarqué du véhicule ; le mot « triphasé » sur la boîte ne suffit pas. |
| **Triphasé 3 × 400 V + N** | **400 V entre phases**, **230 V entre une phase et le neutre**. | Davantage de puissance totale au même calibre et plus de possibilités pour les appareils compatibles 400 V ou nécessitant un neutre. | Pas disponible à toutes les adresses. L’installation et les charges doivent être compatibles et correctement réparties ; la conversion d’un tableau existant n’est pas un simple changement de compteur. |

## Quelle puissance à 25 A ?

La **puissance apparente** de raccordement s’exprime en **kVA**. En monophasé : `S = U × I`. En triphasé équilibré : `S = √3 × U entre phases × I par phase`.

| Même calibre de raccordement : 25 A | Calcul indicatif | Puissance apparente |
| --- | --- | --- |
| Monophasé 230 V (les deux variantes) | 230 × 25 | **5,75 kVA** |
| Triphasé 3 × 230 V | √3 × 230 × 25 | **9,96 kVA** |
| Triphasé 3 × 400 V + N | √3 × 400 × 25 | **17,32 kVA** |

Un appareil monophasé n’a pas accès à la somme des trois phases. Sur un **3 × 400 V + N à 25 A**, un appareil monophasé 230 V dispose, en théorie, d’au plus **5,75 kVA sur sa phase** avant de tenir compte des autres charges, de son circuit et des limites du matériel. Un autre appareil sur la même phase réduit la marge disponible, même si les deux autres phases sont peu chargées. **kVA et kW ne sont pas synonymes** : les valeurs en kW ne sont numériquement égales que lorsque le facteur de puissance vaut 1.

:::note[Pourquoi je peux voir 240 V]
**230 V** désigne la tension nominale ; la tension réelle peut fluctuer. Un relevé ponctuel à **240 V** ne transforme pas le raccordement en un autre type et ne change ni le calibre d’une prise, ni la puissance de raccordement à retenir pour choisir le matériel.
:::

<span id="choisir-raccordement" className="library-jump-target" />

## Quel raccordement demander ?

- **Logement courant ou projet modeste :** si la marge du raccordement actuel suffit et que les appareils sont compatibles, le conserver est souvent le choix le plus simple. Avant de renforcer, évaluez la simultanéité et l’intérêt éventuel d’un pilotage de charge.
- **3 × 230 V existant :** conservez-le si vos usages et appareils le permettent. Avant d’acheter une borne, une pompe à chaleur ou un onduleur, recherchez la configuration explicitement autorisée dans la documentation du modèle et, pour une borne, celle du véhicule.
- **Nouvelle installation ou gros besoins prévisibles :** si le gestionnaire propose le **3 × 400 V + N** à l’adresse et que plusieurs charges importantes sont prévues, c’est le premier scénario à étudier. Comparez le coût du raccordement, les adaptations éventuelles au tableau et aux appareils, le calibre disponible et la puissance réellement nécessaire. Ce n’est ni une obligation ni une garantie d’économie.

Identifiez le gestionnaire de réseau à partir de la facture ou de l’EAN, puis demandez confirmation du type de raccordement, du calibre et des options au point de livraison. Vérifiez le dossier électrique et les notices **sans ouvrir le tableau ou le coffret scellé pour faire cette identification**.

## Le 3 × 230 V va-t-il disparaître ?

Les gestionnaires ne suivent pas un calendrier belge unique. Le **plan définitif ORES 2026–2030** décrit une conversion ciblée vers 400 V et indique que ses nouveaux circuits de distribution ne sont plus réalisés en triphasé 230 V. Cela ne veut pas dire qu’un branchement sur un circuit existant est interdit, ni que votre rue va être convertie à une date donnée. Le **plan Sibelga 2027–2031** privilégie le 3 × 400 V + N pour les nouveaux réseaux et certains renouvellements ou renforcements ; certains remplacements en 230 V restent possibles. **Fluvius** invite à vérifier la tension disponible par adresse et distingue la conversion du simple renforcement de puissance.

Le passage au 400 V sur le **réseau** ne signifie pas que chaque logement devient triphasé : un raccordement monophasé phase–neutre reste possible là où il est proposé. N’adaptez pas un tableau en prévision d’une date supposée ; demandez le scénario applicable à votre adresse.

## Recharge triphasée : quand le gain est utile

Sous **3 × 400 V + N**, **11 kW** correspond, en ordre de grandeur, à **16 A par phase**, si le véhicule, la borne, le circuit et la puissance de raccordement le permettent. Cette charge se répartit sur trois phases, ce qui aide à éviter de concentrer tout le courant de la borne sur une seule. Le tableau n’est pas équilibré automatiquement : le four et la pompe à chaleur peuvent déjà charger une phase davantage que les autres, et le pilotage doit tenir compte de la marge sur chacune. Sur **3 × 230 V**, vérifiez la compatibilité du couple borne–véhicule ; une indication **400 V + N** n’est pas interchangeable avec le 230 V entre phases. Ne payez pas une conversion simplement pour viser 11 kW si une recharge plus lente couvre vos trajets.

## Aller plus loin dans le guide BATIVOLT

Pour choisir à partir d’un projet concret, lire aussi [Monophasé ou triphasé en Belgique : quel raccordement choisir ?](https://www.bativolt.com/post/raccordement-electrique-belgique-monophase-triphase-230-400-v).

- [Caractéristiques et tension d’alimentation du Livre 1, § 1.4.1](/docs/guide-rgie/partie-1-prescriptions-generales#raccordements-belges).
- [Circuits dédiés et dimensionnement des canalisations, § 5.2.1.2](/docs/guide-rgie/partie-5-choix-mise-en-oeuvre#circuits-dedies-appareils).
- [Règles pour les points de recharge, chapitre 7.22](/docs/guide-rgie/partie-7-regles-installations-emplacements#chapitre-722-alimentation-des-v%C3%A9hicules-%C3%A9lectriques-routiers) et [exemples concrets de voitures et bornes sur un 3 × 230 V](https://www.bativolt.com/post/recharger-voiture-electrique-3x230-v-sans-neutre-belgique).

## Sources de vérification

- [ORES : reconnaître le type de raccordement et la puissance](https://www.ores.be/particulier/reconnaitre-informations-techniques/).
- [Sibelga : puissance électrique, monophasé et triphasé](https://www.sibelga.be/fr/raccordements-compteurs/mon-raccordement/puissance-electrique).
- [Fluvius : disponibilité et modification d’un raccordement (NL)](https://www.fluvius.be/nl/veelgestelde-vragen/veelgestelde-vragen-over-aansluitingen).
- [SPF Économie : Livre 1 du RGIE](https://economie.fgov.be/fr/publications/reglement-general-sur-les).
- [ORES : plan définitif 2026–2030, § 6.2.4 et § 6.2.6.3.2.1](https://media.ores.be/ores-cms/nuuppfty/ores-pa-electricit%C3%A9-26-30-vdef.pdf#page=49).
- [Sibelga : plan de développement 2027–2031, partie électricité, pp. 5–6](https://www.sibelga.be/asset/file/07df8deb-ddca-4100-96d8-70fd5525bb2c#page=5).
- [Fluvius : choisir une alimentation pour la recharge (NL)](https://www.fluvius.be/nl/blog/elektrisch-rijden/aanpassing-aansluiting-plaatsen-laadpaal).

*Guide pédagogique sur les raccordements domestiques basse tension. Il n’autorise pas un branchement ni une transformation et ne remplace ni les prescriptions de votre gestionnaire, ni les notices des appareils, ni le contrôle applicable.*
