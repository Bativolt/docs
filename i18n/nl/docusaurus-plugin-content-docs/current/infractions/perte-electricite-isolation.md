---
title: "Isolatieweerstand volgens het AREI: lees de waarde per stroombaan"
sidebar_label: "Isolatieweerstand"
description: "Wat betekenen 0,30 MΩ en 500 V op een Belgisch keuringsverslag? Grenswaarden uit Boek 1, een fictief voorbeeld en verschil met aardingsweerstand."
---

# Isolatieweerstand: wat betekent de waarde in MΩ?

De isolatieweerstand geeft aan hoe sterk de stroombaan stroom tegenhoudt langs een weg die geïsoleerd moet blijven. **Voor een gewone huishoudelijke stroombaan van 230/400 V geldt een minimum van 0,50 MΩ bij 500 V gelijkspanning**, onder de voorwaarden van tabel 6.1 uit Boek 1. Dit is geen aardingsweerstand of maat voor het energieverbruik.

## De tabel van het AREI lezen

In de AREI-gids van BATIVOLT: [isolatiemetingen (§6.4.5.1)](/docs/guide-rgie/partie-6-controles-installations#subsectie-6451-isolatiemetingen).

| Type stroombaan | Testspanning, gelijkspanning | Minimum per stroombaan |
| --- | ---: | ---: |
| Zeer lage spanning via een veiligheidstransformator, als er gemeten wordt | 250 V | 0,25 MΩ |
| Nominale spanning tot en met 500 V, buiten het eerste geval | 500 V | 0,50 MΩ |
| Nominale spanning boven 500 V tot en met 1.000 V | 1 000 V | 1,00 MΩ |

§6.4.5.1 staat toe de metingen achterwege te laten bij installaties op zeer lage spanning en bij meet- en controle-installaties. Bij de keuring meet het erkende organisme tussen de actieve delen en de aarde, met de gebruikstoestellen afgekoppeld, onder de voorwaarden van Boek 1.

Een **algemeen isolatieniveau** in het verslag is niet hetzelfde als een meting per stroombaan uit deze tabel. Vraag bij een concrete fout welke stroombaan is gemeten en onder welke omstandigheden.

:::tip[Voorbeeld: twee regels uit hetzelfde verslag]
- Stroombaan C3, 230 V: 0,30 MΩ bij 500 V → lager dan het minimum van 0,50 MΩ.
- Stroombaan C4, 230 V: 2,0 MΩ bij 500 V → hoger dan de grenswaarde voor deze meting.

De tweede waarde bewijst niet dat de hele stroombaan conform is. Uit de eerste waarde alleen volgt niet of het probleem in een kabel, een verbinding of een ander onderdeel zit.
:::

:::caution[Verwar drie grootheden niet]
MΩ voor isolatieweerstand, Ω voor spreidingsweerstand van de aardverbinding en mA voor de gevoeligheid van een differentieel. Je kunt deze resultaten niet uitwisselen. Voer de isolatiemeting niet zelf uit: de meting gebruikt een testspanning en de stroombaan moet correct voorbereid worden.
:::

[Vier vragen over de keuring](/questions-controle-electrique) · [Aardingsweerstand](./resistance-terre-non-conforme.md) · [Geïllustreerd dossier](/dossier-electrique-exemple).

[Officiële bron: Boek 1, §6.4.5.1 en tabel 6.1](https://economie.fgov.be/sites/default/files/Files/Publications/files/AREI-Bijlage-Boek-1-installaties-op-laagspanning-en-op-zeer-lage-spanning-2026.pdf).
