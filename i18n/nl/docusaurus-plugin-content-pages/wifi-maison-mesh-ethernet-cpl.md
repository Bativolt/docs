---
title: "Wifi thuis in België: signaal, mesh, ethernet en powerline"
description: "Onderzoek een zwak wifisignaal, vergelijk repeater, mesh, ethernet en powerline en meet de prestaties voor en na de werken."
---

# Wifi thuis in België: signaal, mesh, ethernet en powerline

Een telefoon met alle wifistreepjes kan toch traag internet hebben. **Het wifisignaal beschrijft de lokale radioverbinding; de internetsnelheid hangt van de hele keten af**, waaronder het abonnement, de modem, de verbinding tussen de meshpunten (backhaul) en de externe server. Meet eerst de verschillende schakels.

Een sterk signaal van telefoon naar satelliet bewijst niet dat de satelliet zelf een goede verbinding met het netwerk heeft.

## 2,4 GHz, 5 GHz en wifi 6 {#bandes}

| Technologie | Gebruikelijk voordeel | Beperking |
| --- | --- | --- |
| 2,4 GHz | Gaat doorgaans beter door bepaalde obstakels | Drukke band, lagere potentiële snelheid |
| 5 GHz | Hogere potentiële snelheid op korte afstand | Gevoeliger voor muren en afstand |
| Wifi 6 (802.11ax) | Efficiënter beheer van meerdere compatibele apparaten | Geen garantie op bereik of internetsnelheid |

Deco X50 is een voorbeeld van dualband-wifi 6 mesh AX3000. De geadverteerde PHY-snelheden bedragen 574 Mbit/s op 2,4 GHz en 2 402 Mbit/s op 5 GHz bij een geschikte configuratie. De commerciële som is niet de snelheid van één toestel of abonnement. Gigabit-ethernetpoorten geven evenmin een gegarandeerde nuttige doorvoersnelheid.

## Repeater, mesh of ethernetkabel? {#choisir}

| Oplossing | Wanneer overwegen | Valkuil |
| --- | --- | --- |
| Wifi-repeater | Eén zone, met goed signaal aan de ingang | Zwak signaal verder herhalen; soms apart netwerk |
| Draadloze mesh | Meerdere kamers, flexibele plaatsing | Te grote afstand; radiocapaciteit gedeeld tussen backhaul en clients |
| Mesh met ethernet | Bestaande RJ45 of bereikbaar kabeltraject | Topologie van router- of accesspointmodus respecteren |
| Powerline (PLC) | Radioverbinding moeilijk, datakabel niet haalbaar | Wisselende snelheid door bedrading en storingen |

Een mesh coördineert meerdere knooppunten, doorgaans onder één netwerknaam. De overgang tussen knooppunten hangt ook af van het eindtoestel en verloopt niet altijd zonder onderbreking.

## De mesh juist aansluiten {#topologie}

Sluit de hoofd-Deco via ethernet aan op de modem of router van de provider. In routermodus komen bekabelde satellieten achter de hoofd-Deco, rechtstreeks of via een switch op zijn LAN. In accesspointmodus blijft de bestaande router actief en is de aansluiting flexibeler. Zet niet zomaar twee routers achter elkaar zonder dubbele NAT te beoordelen.

Elke X50-satelliet heeft netvoeding nodig; de backhaul loopt via wifi of ethernet. **Het stopcontact voedt de X50, maar vervoert geen netwerkgegevens voor dit toestel.** De PX50 daarentegen ondersteunt naast wifi ook G.hn-powerlinebackhaul. Niet alle powerlineadapters zijn compatibel; fasen, circuits, lengtes, filters en storende toestellen kunnen de verbinding beperken of verhinderen. Gebruik bij de PX50 volgens de fabrikant een wandstopcontact in plaats van een stekkerdoos en controleer de werkelijke verbinding. Wijzig nooit elektrische beveiligingen om powerline te verbeteren. Deco-powerline kan niet via PLC koppelen met zelfstandige powerlineadapters, ook niet met hetzelfde protocol.

![Principeschema: modem via ethernet aan het hoofdknooppunt, satellieten via radio of ethernet. Het stopcontact van 230 V voedt de knooppunten. Powerline bij PX50 is een andere technologie.](/img/wifi-mesh-principle-nl.svg)

## Plaatsen en meten voor en na {#mesures}

1. Meet download, upload en latentie op een computer die via ethernet met de router is verbonden: de internetreferentie.
2. Meet dezelfde waarden via wifi in de belangrijkste kamers, met hetzelfde toestel, dezelfde testserver en vergelijkbare omstandigheden. Noteer de streepjes of RSSI (dBm, dichter bij nul betekent sterker signaal), het knooppunt en de band indien beschikbaar.
3. Plaats het satellietpunt vrij tussen het vorige knooppunt en de slecht gedekte zone, waar de inkomende verbinding nog goed is. Test met open en gesloten deuren, en stel bij.
4. Herhaal de metingen op dezelfde plaatsen en test videogesprekken, streaming en verplaatsingen. Meet indien mogelijk ook lokaal tussen een bekabeld en een draadloos toestel om het lokale netwerk van internet te onderscheiden.
5. Blijft de backhaul instabiel, test dan bestaande ethernetbekabeling of een bereikbaar kabeltraject voordat u sleuven overweegt. Mesh kan werken beperken, maar besparing en dekking zijn niet gegarandeerd.

Fictief voorbeeld: 500 Mbit/s bij de router en 25 in de slaapkamer wijzen op nader onderzoek van de lokale verbinding; ook via ethernet slechts 25 Mbit/s bij de router wijst eerst naar modem, upstreamnetwerk of test. Dit zijn geen werfmetingen.

Test bij een tv-decoder van de provider de concrete dienst, zoals live-tv en terugkijken, zonder compatibiliteit te veronderstellen.

## In te vullen meetblad {#releves}

Gebruik hetzelfde toestel, dezelfde plaatsen en vergelijkbare omstandigheden voor en na. Noteer server en datum.

| Meetpunt | Voor/na | Knooppunt / backhaul | Download/upload, latentie | Gebruik / opmerking |
| --- | --- | --- | --- | --- |
| Modem, ethernet | | | | |
| Hoek van de L | | | | |
| Tv | | | | |
| Andere kamer | | | | |

[BIPT: snelheid vast internet meten (FR)](https://www.ibpt.be/utilisateurs/faq/mon-internet-fixe-me-semble-plus-lent-que-promis-2-comment-mesurer-sa-vitesse).


Zoekt u een internetabonnement in plaats van een wifi-oplossing? [Internetproviders in België en dekking op uw adres](/fournisseurs-internet-belgique).

## Bronnen en praktijkgeval {#sources}

Fabrikant: [TP-Link Deco X50 (België)](https://www.tp-link.com/nl-be/home-networking/deco/deco-x50/), [ethernettopologie](https://www.tp-link.com/uk/support/faq/1794/), [plaatsing](https://www.tp-link.com/uk/support/faq/1446/), [powerline bij Deco PX50 en beperkingen (FR)](https://www.tp-link.com/fr-be/support/faq/2401/) (handleidingen EN). Een [echt, nog uit te voeren project in een L-vormige woning](https://www.bativolt.com/nl/post/wifi-l-vormige-woning-mesh-deco-x50) illustreert de aanpak zonder gemeten resultaat of prestatiebelofte. Dit is een fiche over thuisnetwerken, geen AREI-certificering; werken aan 230 V blijven een apart onderwerp. [Terug naar de voorbereiding van werken](/parcours-electricite#preparer-travaux).
