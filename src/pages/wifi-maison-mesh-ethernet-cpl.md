---
title: "Wi-Fi domestique en Belgique : signal, mesh, Ethernet et CPL"
description: "Diagnostiquer un Wi-Fi faible, choisir répéteur, mesh, Ethernet ou CPL et mesurer le réseau avant et après les travaux."
---

# Wi-Fi domestique en Belgique : signal, mesh, Ethernet et CPL

Un téléphone qui affiche toutes ses barres Wi-Fi peut néanmoins avoir un Internet lent. **Le signal Wi-Fi décrit la liaison radio locale ; le débit Internet dépend de toute la chaîne**, y compris de votre abonnement, du modem, de la liaison entre bornes (backhaul) et du serveur distant. Avant d'acheter du matériel, mesurez ces maillons séparément.

Un signal fort entre le téléphone et le satellite ne prouve pas que le satellite a une bonne liaison vers le réseau.

## 2,4 GHz, 5 GHz et Wi-Fi 6 {#bandes}

| Technologie | Atout habituel | Limite |
| --- | --- | --- |
| 2,4 GHz | Traverse souvent mieux certains obstacles | Bande encombrée, débit potentiel inférieur |
| 5 GHz | Débit potentiel supérieur à courte distance | Plus sensible aux murs et à la distance |
| Wi-Fi 6 (802.11ax) | Meilleure gestion de plusieurs appareils compatibles | Ne garantit ni couverture ni débit Internet |

Le Deco X50 est un exemple de mesh Wi-Fi 6 double bande AX3000 : les débits PHY annoncés sont 574 Mbit/s en 2,4 GHz et 2 402 Mbit/s en 5 GHz, pour une configuration compatible. Leur somme commerciale n'est ni le débit d'un téléphone ni celui de l'abonnement. Les ports Ethernet sont gigabit ; les performances utiles sont inférieures aux vitesses de liaison.

## Répéteur, mesh ou câble Ethernet ? {#choisir}

| Solution | Quand l'envisager | Piège à éviter |
| --- | --- | --- |
| Répéteur Wi-Fi | Une zone isolée, avec bon signal en amont | Répéter une liaison déjà faible ; réseau parfois séparé |
| Mesh sans fil | Plusieurs pièces, implantation modulable | Satellites trop éloignés ; backhaul radio et clients partagent des ressources |
| Mesh avec Ethernet | RJ45 existant ou passage accessible | Respecter la topologie du mode routeur ou point d'accès |
| CPL / Powerline | Radio difficile, câble réseau impraticable | Débit variable selon le câblage et les perturbations |

Un mesh coordonne plusieurs bornes, généralement avec un même nom de réseau. Le passage d'une borne à l'autre dépend aussi du terminal ; il n'est pas automatiquement sans interruption.

## Raccorder le mesh correctement {#topologie}

Reliez le Deco principal au modem ou routeur de l'opérateur par Ethernet. En mode routeur, les satellites Ethernet se raccordent derrière le Deco principal, directement ou via un switch sur son LAN. En mode point d'accès, le routeur existant conserve son rôle et les possibilités de raccordement sont plus souples. N'installez pas deux routeurs en série sans étudier le double NAT.

Chaque satellite X50 a besoin de son alimentation secteur ; le backhaul peut être Wi-Fi ou Ethernet. **La prise électrique alimente le X50 : elle ne transporte pas ses données.** Le PX50 dispose, lui, d'un backhaul CPL G.hn en plus du Wi-Fi. Les adaptateurs CPL ne sont pas tous compatibles ; phases, circuits, longueurs, filtres et appareils perturbateurs peuvent réduire ou empêcher la liaison. Pour le PX50, utilisez une prise murale plutôt qu'une multiprise selon le fabricant, puis vérifiez la liaison réelle. Ne modifiez jamais les protections électriques pour améliorer le CPL. Les Deco CPL ne peuvent pas s’appairer en CPL avec des adaptateurs autonomes, même de protocole identique.

![Schéma de principe : modem relié par Ethernet à la borne principale, puis satellites par radio ou Ethernet. La prise 230 V alimente les bornes. Le CPL PX50 est une technologie distincte.](/img/wifi-mesh-principle-fr.svg)

## Placer et mesurer avant/après {#mesures}

1. Mesurez le débit descendant, montant et la latence sur un ordinateur relié au routeur par Ethernet : c'est votre référence Internet.
2. Relevez ces mêmes valeurs au Wi-Fi dans les pièces importantes, avec le même appareil, serveur de test et conditions comparables. Notez les barres ou la valeur RSSI (dBm, plus proche de zéro = signal plus fort), la borne et la bande si disponibles.
3. Placez le satellite dans un endroit dégagé, entre la borne précédente et la zone mal couverte, là où sa liaison entrante est encore bonne. Testez portes ouvertes et fermées, puis ajustez.
4. Reprenez les points de mesure et vérifiez appels vidéo, streaming et déplacements. Si possible, mesurez aussi le débit local entre un appareil filaire et un appareil Wi-Fi : il aide à isoler le réseau local du débit Internet.
5. Si le backhaul reste instable, testez l'Ethernet existant ou un passage accessible, avant d'envisager des saignées. Un mesh peut éviter certains travaux, mais ni économie ni couverture ne sont garanties.

Exemple fictif : 500 Mbit/s près du routeur et 25 dans une chambre suggèrent d'examiner la liaison locale ; 25 Mbit/s également en Ethernet au routeur orientent d'abord vers le modem, le réseau amont ou le test. Ce ne sont pas des mesures de chantier.

Si un décodeur TV de l’opérateur est présent, testez le service exact, notamment le direct et le replay, sans présumer de sa compatibilité.

## Fiche de relevés à compléter {#releves}

Même appareil, mêmes points et mêmes conditions avant/après. Notez le serveur et la date.

| Point | État avant/après | Borne / backhaul | Débit ↓/↑, latence | Usage / observation |
| --- | --- | --- | --- | --- |
| Modem, Ethernet | | | | |
| Angle du L | | | | |
| TV | | | | |
| Autre pièce | | | | |

[IBPT : mesurer la vitesse Internet fixe](https://www.ibpt.be/utilisateurs/faq/mon-internet-fixe-me-semble-plus-lent-que-promis-2-comment-mesurer-sa-vitesse) (Belgique).


Vous cherchez un abonnement plutôt qu’une solution Wi-Fi ? [Répertoire des fournisseurs Internet en Belgique et vérification de l’adresse](/fournisseurs-internet-belgique).

## Sources et cas pratique {#sources}

Fiches et instructions du fabricant : [TP-Link Deco X50 (Belgique)](https://www.tp-link.com/fr-be/home-networking/deco/deco-x50/), [topologie Ethernet](https://www.tp-link.com/fr/support/faq/1794/), [placement des bornes](https://www.tp-link.com/fr-be/support/faq/1446/), [CPL Deco PX50 et limites](https://www.tp-link.com/fr-be/support/faq/2401/) (guides FR/EN). Un [projet réel de maison en L, encore à réaliser](https://www.bativolt.com/post/wifi-maison-en-l-reseau-mesh-deco-x50) illustre la démarche sans résultat mesuré ni promesse de performance. Cette fiche relève du réseau domestique, pas d'une certification RGIE ; les travaux sur le 230 V restent distincts. [Retour au parcours travaux](/parcours-electricite#preparer-travaux).
