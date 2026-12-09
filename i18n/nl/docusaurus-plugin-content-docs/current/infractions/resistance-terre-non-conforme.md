---
title: "Aardingsweerstand: de meting en de AREI-grenzen lezen"
sidebar_label: "Aardingsweerstand testen"
description: "Lees de spreidingsweerstand op je AREI-keuringsverslag: 30 Ω, de strikte grens van 100 Ω, gemeenschappelijke aardelektroden, PE en differentieel."
---

# Aardingsweerstand: de meting en de AREI-grenzen lezen

<span id="inleiding" className="anchor" aria-hidden="true"></span>

De spreidingsweerstand **Rₑ** (Ω) beschrijft de overgang van de stroom van de aardelektrode naar de omringende grond, niet de continuïteit van een beschermingsgeleider. Volgens het AREI moet de spreidingsweerstand zo laag mogelijk zijn, ongeacht de aanvullende beveiligingen.

Lees ook op de hoofdsite: [waarom 30 ohm en hoe lees je het keuringsverslag?](https://www.bativolt.com/nl/post/aardingsweerstand-30-ohm-keuringsverslag-arei).

## Grenswaarden: drie verschillende situaties {#arei-grenzen}

<span id="afbeeldingen-testresultaten-van-aardingsweerstand" className="anchor" aria-hidden="true"></span>
<span id="1-waarom-de-aardingsweerstand-testen" className="anchor" aria-hidden="true"></span>

| Situatie volgens Boek 1 | Interpretatie van de meting |
| --- | --- |
| Huishoudelijke installatie of gemeenschappelijke delen van een residentieel geheel | **Rₑ strikt lager dan 100 Ω** (§ 4.2.3.2). **Precies 100 Ω voldoet niet.** |
| Bescherming tegen elektrische schokken bij onrechtstreekse aanraking volgens § 4.2.4.3(b) | Bij **Rₑ ≤ 30 Ω** gelden geen bijkomende eisen wegens overschrijding. Bij **30 Ω &lt; Rₑ &lt; 100 Ω** gelden de aanvullende regels hieronder, behoudens bijzondere bepalingen of toepasselijke afwijkingen. |
| Gemeenschappelijke aardelektrode voor meerdere huishoudelijke installaties volgens § 5.4.2.1(c) | **Rₑ ≤ 30 Ω** (§ 5.4.2.1(c.2), 1°). Dit specifieke maximum is niet hetzelfde als de algemene grens voor een installatie die alleen de gemeenschappelijke delen bedient. |

Een meting van **23 Ω** bewijst niet dat de hele installatie voldoet. Bij **47 Ω** in een woning moet de keurder nagaan welke beveiligingsregels van toepassing zijn. Dezelfde waarde overschrijdt het maximum bij een gemeenschappelijke aardelektrode volgens § 5.4.2.1(c.2).

### Wat wordt gecontroleerd boven 30 Ω? {#meer-dan-30-ohm}

Volgens de standaardbepaling van § 4.2.4.3(b) worden de stroombanen uit de vijfde alinea, na de beveiliging aan het begin van de installatie van maximaal 300 mA, verdeeld over **minstens twee differentieelstroombeschermingsinrichtingen met grote of zeer grote gevoeligheid (≤ 30 mA)**. Elke betrokken inrichting beveiligt maximaal **16 enkelvoudige, meervoudige of gelijkgestelde contactdozen**. Een vast toestel of een groep vaste toestellen met gemeenschappelijke bediening telt als één contactdoos. Maximaal **acht eindstroombanen** per betrokken differentieel is een afzonderlijke telling. In huishoudelijke installaties beperkt § 5.3.5.2(b) bovendien het aantal contactdozen op een eindstroombaan voor contactdozen of op een gemengde eindstroombaan tot acht, behoudens toepasselijke afwijkingen.

Voor stroombanen uit de achtste alinea van § 4.2.4.3(b) geldt aanvullend een differentieelbeveiliging van **maximaal 100 mA** per stroombaan of groep stroombanen. Lees de betreffende alinea, de niet-limitatieve voorbeelden in figuren 4.10–4.11 en de installatiehistoriek. Pas de beveiligingen niet zelf aan.

De elektrische installaties van gemeenschappelijke delen van residentiële gehelen zijn sinds 1 juni 2023 niet-huishoudelijk. Toch maakt § 4.2.4.4(e) de regels voor onrechtstreekse aanraking van § 4.2.4.3 van toepassing, met de afwijking voor bepaalde veiligheids- of kritische stroombanen. Controleer ook de overgangs- en afwijkingsbepalingen van delen 6 en 8 naargelang de datum en aard van de werken. Technische lokalen worden afzonderlijk gedefinieerd: het feit dat ze door meerdere bewoners worden gebruikt, bepaalt niet welke regels gelden.

### Wanneer is een aardelektrode gemeenschappelijk? {#gemeenschappelijke-aardelektrode}

Volgens § 5.4.2.1(c.1) is ze verplicht bij appartementsgebouwen die vanaf **1 juni 2020** zijn gebouwd. Zo'n gebouw kan ook niet-huishoudelijke installaties bevatten. Een gemeenschappelijke aardelektrode is onder de voorwaarden van die bepaling ook toegestaan bij nieuwbouw van meerdere huizen en/of appartementsgebouwen met geplande gemeenschappelijke funderingen, of voor afzonderlijke woningen die eigendom zijn van de eigenaar van het vakantiedorp of de camping. In dit laatste geval behoudt een woning met een andere eigenaar een individuele aardelektrode met aardingsonderbreker; die mag met de gemeenschappelijke aardelektrode verbonden blijven. § 5.4.2.1(c.2) legt onder meer de grens van **30 Ω**, de toegankelijkheid en aanduiding van de gemeenschappelijke onderbreker en de vermelding in de documenten vast. Het keuringsverslag vermeldt de gemeenschappelijke aardelektrode en eventuele inbreuken op de toegankelijkheid.

## Welke resultaten staan op het verslag? {#keuringsverslag-lezen}

<span id="33-resultaten-lezen-en-interpreteren" className="anchor" aria-hidden="true"></span>

- **Rₑ (Ω)**: spreiding via de aardelektrode en haar contact met de grond.
- **PE-continuïteit (Ω of vaststelling)**: verbinding van het te beschermen onderdeel met het beschermingssysteem. Een lage Rₑ bewijst deze verbinding niet.
- **Foutlusimpedantie Zₛ (Ω)**: het volledige retourpad van de foutstroom naar de bron. Zₛ is niet Rₑ.
- **Test van de differentieel (vaststelling, eventueel stroom in mA en tijd in ms)**: reactie van de beveiliging tijdens de test. De toegekende differentiële aanspreekstroom (mA) is geen weerstand. Ook een isolatiemeting (MΩ) is iets anders.

Noteer **het referentienummer, de eenheid, het meetpunt, het gekeurde deel en de AREI-verwijzing**. Vraag bij twijfel het keuringsorganisme naar de gemeten grootheid. [Lees voorbeelden van keuringsvaststellingen](https://docs.bativolt.com/nl/questions-controle-electrique) en [bekijk de keuring van gemeenschappelijke delen](https://docs.bativolt.com/nl/docs/checklist/controle-parties-communes).

## Meetmethoden: wat geeft de waarde weer? {#professionele-methoden}

<span id="2-benodigdheden-aardingsweerstand-tester" className="anchor" aria-hidden="true"></span>
<span id="werking-en-gebruik" className="anchor" aria-hidden="true"></span>
<span id="alternatief-gebruik-van-een-breekhamer-voor-het-plaatsen-van-aardingspalen" className="anchor" aria-hidden="true"></span>
<span id="voorbeeldafbeelding-gebruik-van-een-breekhamer-voor-aardingspalen" className="anchor" aria-hidden="true"></span>
<span id="3-testprocedure-stapsgewijze-instructies" className="anchor" aria-hidden="true"></span>
<span id="31-voorbereiding-van-de-locatie" className="anchor" aria-hidden="true"></span>
<span id="32-instellen-van-de-tester" className="anchor" aria-hidden="true"></span>
<span id="5-berekeningsmethode-de-wet-van-ohm" className="anchor" aria-hidden="true"></span>

Een meting met hulpelektroden berust op stroom en potentiaalverandering in de grond. Tangen zonder hulpelektroden werken alleen als er een parallel retourpad is. Ze meten een **lus**: de waarde is niet automatisch de afzonderlijke weerstand van de aardelektrode. De vakpersoon kiest de methode, houdt rekening met de installatie en mogelijke parallelle paden en documenteert het resultaat en de beperkingen. Een gewone multimeter, stopcontacttester of testknop op de differentieel meet geen spreidingsweerstand.

## Wat bij een twijfelachtig resultaat? {#na-de-keuring}

<span id="4-kostenoverzicht" className="anchor" aria-hidden="true"></span>
<span id="41-huur-van-apparatuur" className="anchor" aria-hidden="true"></span>
<span id="42-installatie-en-extra-materiaal" className="anchor" aria-hidden="true"></span>
<span id="43-professionele-dienstverlening" className="anchor" aria-hidden="true"></span>
<span id="conclusie" className="anchor" aria-hidden="true"></span>

Lees ook de andere vaststellingen voor je werken bestelt. Het onderzoek kan gaan over de aardelektrode, de continuïteit van geleiders, equipotentiale verbindingen of differentieelbeveiliging. Laat dit door een vakpersoon onderzoeken; een erkend organisme doet de reglementaire keuring. Demonteer geen verdeelbord of apparaten om zelf een meting te proberen.

**Bronnen:** [AREI Boek 1, §§ 4.2.3.2, 4.2.4.3(b), 4.2.4.4(e), 5.4.2.1(c) en delen 6–8 (FOD Economie)](https://economie.fgov.be/nl/publicaties/algemeen-reglement-op-de) ; [officiële FAQ bij de wijzigingen van 2023 (FR)](https://economie.fgov.be/sites/default/files/Files/Energy/rgie-faq.pdf).

*Deze fiche dient als toelichting en vervangt geen tussenkomst van een vakpersoon of reglementaire keuring. Bronnen nagekeken op 9 december 2026.*
