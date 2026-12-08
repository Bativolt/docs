---
title: "Résistance d’isolement RGIE : lire la mesure d’un circuit"
sidebar_label: "Résistance d’isolement"
description: "Que signifient 0,30 MΩ et 500 V sur un rapport électrique belge ? Seuils du Livre 1, cas fictif et distinction avec la mesure de terre."
---

# Résistance d’isolement : que veut dire la valeur en MΩ ?

Une mesure d’isolement indique dans quelle mesure un circuit s’oppose au passage du courant par un chemin qui devrait rester isolé. **Pour un circuit domestique ordinaire 230/400 V, le minimum est de 0,50 MΩ sous 500 V continu**, dans les conditions du tableau 6.1 du Livre 1. Ce n’est ni la résistance de la prise de terre ni la mesure de la facture d’électricité.

## Lire le tableau du RGIE

Dans le guide RGIE BATIVOLT : [mesures d’isolement (§6.4.5.1)](/docs/guide-rgie/partie-6-controles-installations#sous-section-6451-mesures-disolement).

| Type de circuit | Tension d’essai, en continu | Minimum par circuit |
| --- | ---: | ---: |
| Très basse tension alimentée par un transformateur de sécurité, si elle est mesurée | 250 V | 0,25 MΩ |
| Tension nominale jusqu’à 500 V en dehors du premier cas | 500 V | 0,50 MΩ |
| Tension nominale supérieure à 500 V et jusqu’à 1 000 V | 1 000 V | 1,00 MΩ |

Le §6.4.5.1 permet de ne pas effectuer les mesures sur les installations à très basse tension et de mesure ou de contrôle. Lors du contrôle, l’organisme agréé mesure entre les parties actives et la terre, appareils d’utilisation déconnectés, dans les conditions prévues au Livre 1.

Si le rapport donne un **niveau d’isolement général** de l’installation, ne le lisez pas comme une mesure de chacune des lignes du tableau. Pour discuter d’un défaut précis, demandez quel circuit a été mesuré et dans quelles conditions.

:::tip[Exemple : deux lignes du même rapport]
- Circuit C3, 230 V : 0,30 MΩ à 500 V → sous le minimum de 0,50 MΩ.
- Circuit C4, 230 V : 2,0 MΩ à 500 V → au-dessus du seuil pour cet essai.

La seconde valeur ne prouve pas la conformité du circuit entier. La première ne dit pas, à elle seule, si le problème vient d’un câble, d’une connexion ou d’une autre partie.
:::

:::caution[Ne pas confondre trois grandeurs]
MΩ pour l’isolement, Ω pour la dispersion de la prise de terre, mA pour la sensibilité d’un différentiel. Les résultats ne se remplacent pas. Ne réalisez pas vous-même un essai d’isolement : il applique une tension d’essai et demande une préparation du circuit adaptée.
:::

[Quatre questions de contrôle](/questions-controle-electrique) · [Résistance de terre](./resistance-terre-non-conforme.md) · [Dossier illustré](/dossier-electrique-exemple).

[Source officielle : Livre 1, §6.4.5.1 et tableau 6.1](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=213).
