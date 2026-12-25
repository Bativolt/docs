---
title: "Borne VE : différentiel 30 mA, détection DC et contrôle RGIE"
description: "Comprendre le circuit dédié, la protection différentielle et la composante continue d’un défaut, puis préparer le contrôle d’une borne en Belgique."
---
# Borne de recharge : protections électriques et contrôle RGIE

[Retour au parcours des bornes de recharge](/bornes-recharge-belgique).

Pour une borne fixe visée par le chapitre 7.22, le RGIE prévoit **un circuit dédié par point de connexion**. À la lecture d’une fiche produit, ne confondez pas nombre de bornes et nombre de points : un même boîtier peut desservir deux véhicules. Le dossier doit permettre de retrouver les protections de chaque point, qu’elles se trouvent dans l’installation fixe, dans la borne ou dans les deux. [Division des installations, § 7.22.3](/docs/guide-rgie/partie-7-regles-installations-emplacements#section-7223-détermination-des-caractéristiques-générales--division-des-installations).

## Différentiel 30 mA et composante continue {#differentiel-dc}

En protection active avec coupure automatique, le [§ 7.22.4.1](/docs/guide-rgie/partie-7-regles-installations-emplacements#sous-section-72241-protection-contre-les-contacts-indirects) prévoit en principe une **protection différentielle individuelle de 30 mA au maximum** pour chaque circuit dédié en courant alternatif. Il faut aussi que la protection reste efficace si un défaut d’isolement comporte une composante continue perturbatrice. Deux voies sont prévues : un différentiel conçu pour rester opérationnel lors d’un tel défaut, ou un différentiel coordonné avec un dispositif de détection du courant résiduel continu qui provoque la mise hors service de la borne dans ce cas. Le texte comporte des dispositions particulières, notamment pour la séparation de sécurité ou le schéma IT : ce résumé n’est pas une règle de choix pour ces installations.

| Je lis sur une fiche ou dans un dossier | Ce que cela signifie, et ce que cela ne prouve pas |
| --- | --- |
| **30 mA** | C’est la sensibilité maximale du différentiel dans le cas décrit, pas le calibre de la protection contre les surintensités. Cette seule indication ne documente pas la prise en compte d’un défaut continu. |
| **RDC-DD « 6 mA DC »** | C’est un exemple de fonction de détection du courant résiduel continu que l’on trouve sur certains modèles. Ce n’est ni le seuil différentiel de 30 mA, ni la preuve que la coordination et les autres protections sont assurées. Le paragraphe belge exprime une exigence de protection, sans y donner la valeur de 6 mA. |
| **Disjoncteur ou fusible** | La protection contre les surcharges et les courts-circuits est une fonction distincte. La dérogation du § 7.22.4.2 pour certains points non utilisables simultanément vise la **surintensité** et ne vaut pas autorisation générale de mutualiser les différentiels. |

:::tip[Exemple : deux notices, deux dossiers]
Une première notice mentionne seulement une détection DC intégrée. Une seconde décrit un différentiel intégré et précise son type et ses limites. Avant de conclure que « tout est dans la borne », l’installateur doit retrouver la référence exacte, les fonctions réelles du produit et les protections du circuit dans le dossier. Ni le logo, ni le nom commercial, ni un essai du bouton de test ne remplacent cette vérification.
:::

## Contrôle avant mise en usage {#controle}

L’ajout d’un circuit dans une installation domestique est un exemple de modification importante. Faites organiser le **contrôle de conformité avant mise en usage** par un organisme agréé. Une modification importante est contrôlée dans son périmètre et avec les caractéristiques de l’existant qu’elle affecte : le rapport de la borne ne rend pas automatiquement le reste du bâtiment conforme. Pour un remplacement, l’identique réel et une modification du point, des protections ou de son alimentation ne se traitent pas à partir du seul nom du produit. Le § 7.22.1 distingue également certaines bornes, projets ou travaux commencés avant le **1er novembre 2022** ; conservez les preuves de date et faites qualifier le cas plutôt que de présumer une dispense.

**À réunir :** référence et notice de chaque borne, nombre de points et possibilité d’usage simultané, schémas et plans à jour, dernier rapport, emplacement, et éléments sur les protections et la coupure éventuelle. Après contrôle, gardez rapport et schémas avec le dossier ; [la déclaration au GRD est une démarche distincte](/bornes-recharge-reseau-copropriete#declaration).

Sources : [Livre 1, §§ 7.22.1 à 7.22.4](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=260) · [contrôle d’une modification ou extension, § 6.4.7.3](/docs/guide-rgie/partie-6-controles-installations#controle-modification-extension) · [IEC 62955, champ de la norme produit RDC-DD](https://webstore.iec.ch/en/publication/32963) · [exemple de documentation fabricant, RDC-DD 6 mA](https://www.se.com/be/fr/faqs/FAQ000234461/). Vérifié le **9 décembre 2026**.

*Cette fiche ne fournit ni plan de raccordement ni choix d’appareil de protection. La solution, les mesures et la conformité se vérifient sur le projet réel.*

Pour un véhicule garé en rue, le contrôle électrique ne donne aucun droit de passage sur le trottoir. [Voir les règles de voirie et les alternatives sans parking privé](https://www.bativolt.com/post/recharger-voiture-electrique-rue-cable-trottoir-belgique).
