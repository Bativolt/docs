---
title: "Laadpaal: differentieel 30 mA, DC-detectie en AREI-keuring"
description: "Aparte kring, verschil tussen 30 mA en detectie van DC-foutstroom, en het dossier voor de keuring van een Belgische laadpaal."
---
# Laadpaal: elektrische beveiligingen en AREI-keuring

[Terug naar de gids over laadpalen](/nl/bornes-recharge-belgique).

Voor een vast laadstation in hoofdstuk 7.22 voorziet het AREI **een toegekende stroombaan per aansluitpunt**. Eén toestel kan meer dan één laadpunt hebben. Op het schema en in de productdocumentatie moet terug te vinden zijn welke beveiligingen elk punt beschermen. De beveiligingen kunnen in de vaste installatie, in het laadstation of op beide plaatsen zitten. [Indeling van de installatie, § 7.22.3](/nl/docs/guide-rgie/partie-7-regles-installations-emplacements#afdeling-7223-algemene-kenmerken--indeling-van-de-installaties).

## Differentieelbeveiliging en de gelijkstroomcomponent {#differentiel-dc}

Bij actieve bescherming door automatische uitschakeling voorziet [§ 7.22.4.1](/nl/docs/guide-rgie/partie-7-regles-installations-emplacements#onderafdeling-72241-bescherming-tegen-indirecte-contacten) in beginsel **een individuele differentieelbeveiliging van maximaal 30 mA** per toegekende wisselstroomkring. Ze moet doeltreffend blijven bij een isolatiefout met een storende gelijkstroomcomponent. Het AREI voorziet twee mogelijkheden: een differentieel die bij die fout blijft werken, of een differentieel in combinatie met een gecoördineerde DC-detectie die het laadstation bij die fout uitschakelt. Voor onder meer veiligheidsscheiding en IT-stelsels bestaan bijzondere voorschriften; deze uitleg dient niet om daarvoor apparatuur te kiezen.

| Aanduiding | Wat dit wel en niet zegt |
| --- | --- |
| **30 mA** | Maximale aanspreekwaarde van de differentieel in het beschreven geval. Dit is niet de waarde van de overstroombeveiliging en bewijst op zich niet dat een DC-fout wordt opgevangen. |
| **RDC-DD ‘6 mA DC’** | Een voorbeeld van detectie van DC-residustroom op bepaalde modellen. Het vervangt de functie van de 30 mA-differentieel niet en bewijst niet dat de combinatie als geheel klopt. De Belgische bepaling beschrijft de beschermingsfunctie zonder hier zelf 6 mA als waarde te noemen. |
| **Automaat of smeltzekering** | Overbelasting en kortsluiting zijn een andere beveiligingsfunctie. De uitzondering van § 7.22.4.2 voor bepaalde niet-gelijktijdig gebruikte aansluitpunten geldt voor **overstroom**, niet automatisch voor het delen van een differentieel. |

:::tip[Voorbeeld: twee verschillende productfiches]
Eén fiche toont alleen ingebouwde DC-detectie. Een andere beschrijft een geïntegreerde differentieel en benoemt type en grenzen. Laat aan de hand van de exacte referentie, de handleiding en het schema nagaan welke beveiligingen er echt zijn. Een bedrijfslogo, productnaam of testknop vervangt dat niet.
:::

## Keuring vóór ingebruikname {#controle}

Een nieuwe kring in een huishoudelijke installatie is een voorbeeld van een belangrijke wijziging. Laat de **gelijkvormigheidscontrole vóór ingebruikname** uitvoeren door een erkend organisme. Het verslag dekt de wijziging en de eigenschappen van de bestaande installatie die daardoor beïnvloed worden; het verklaart niet automatisch het hele gebouw conform. Bij vervanging is een werkelijk identieke vervanging niet hetzelfde als een wijziging van het laadpunt, de voeding of de beveiligingen. § 7.22.1 voorziet ook overgangsregels voor bepaalde projecten, installaties of werken die vóór **1 november 2022** begonnen. Bewaar datering en laat het geval beoordelen.

**Te verzamelen:** referentie en handleiding per paal, aantal aansluitpunten en gelijktijdig gebruik, actueel eendraadschema en situatieschema, laatste verslag, opstellingsplaats en informatie over beveiligingen en eventuele nooduitschakeling. Bewaar na keuring het verslag bij het dossier. [Melden bij de netbeheerder is een aparte stap](/nl/bornes-recharge-reseau-copropriete#declaration).

Bronnen: [Boek 1, §§ 7.22.1–7.22.4](https://economie.fgov.be/sites/default/files/Files/Publications/files/AREI-Bijlage-Boek-1-installaties-op-laagspanning-en-op-zeer-lage-spanning-2026.pdf) · [keuring van een wijziging of uitbreiding, § 6.4.7.3](/nl/docs/guide-rgie/partie-6-controles-installations#controle-modification-extension) · [IEC 62955, toepassingsgebied RDC-DD](https://webstore.iec.ch/en/publication/32963) · [voorbeeld productdocumentatie: RDC-DD 6 mA](https://www.se.com/be/fr/faqs/FAQ000234461/). Gecontroleerd op **9 december 2026**.

*Dit is geen aansluitschema of keuze van beveiligingen. De beoordeling, metingen en conformiteit horen bij het werkelijke ontwerp.*

Voor een wagen op straat geeft de elektrische keuring geen toelating om het voetpad te kruisen. [Bekijk de regels voor het voetpad en alternatieven zonder privéparkeerplaats](https://www.bativolt.com/nl/post/elektrische-auto-laden-straat-laadkabel-voetpad-belgie).
