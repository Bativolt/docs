---
title: "Technische fiche van een zonnepaneel lezen: Wp, STC, temperatuur en PVGIS"
description: "Een cijfermatig voorbeeld met Pmax, temperatuur en Wp. Vergelijk oriëntatie en schaduw correct met PVGIS."
---

# Lees een zonnepaneelfiche zonder Wp met kWh te verwarren

Een technische fiche beschrijft een **paneel**, geen dak. Je kunt er producten mee vergelijken onder duidelijk omschreven voorwaarden. Om de opbrengst van een installatie te ramen, heb je aanvullende gegevens nodig.

## 1. Wp en STC: de referentiewaarde

**Wattpiek** (Wp) is het nominale elektrische gelijkstroomvermogen op het punt van maximaal vermogen, gemeten onder standaardtestcondities (**STC**):

- instraling van **1.000 W/m²**;
- temperatuur van de **cel** van **25 °C**, niet de luchttemperatuur;
- een referentiespectrum **AM1.5**.

Tien panelen van 450 Wp hebben samen **4,5 kWp nominaal DC-vermogen**. Dat is een optelsom, geen voorstel voor aansluiting. Levert het systeem aan het gekozen meetpunt gemiddeld 3 kW gedurende één uur, dan is de hoeveelheid energie daar 3 kWh. W en kW drukken vermogen uit; Wh en kWh drukken energie uit.

| Op de fiche | Betekenis |
| --- | --- |
| **Pmax** | Vermogen op het werkpunt waar spanning × stroom maximaal is voor de testomstandigheden. |
| **Vmpp en Impp** | Spanning en stroom op het punt van maximaal vermogen. |
| **Voc** | Spanning bij open kring, niet de normale bedrijfsspanning. |
| **Isc** | Kortsluitstroom onder de testvoorwaarden. Dit is een fichewaarde, geen proef om zelf uit te voeren. |
| **Paneelrendement** | De verhouding van het elektrische vermogen tot het lichtvermogen dat op het paneel valt voor de opgegeven omstandigheden. Panelen met hetzelfde vermogen kunnen anders van grootte zijn. |

## 2. Voorbeeld van een fabrikant: wat verandert bij een warmere cel?

De Jinko-fiche voor **JKM450N-54HL4R-BDB**, onderdeel van de reeks **425–450 W**, vermeldt voor dit model **450 W** onder STC en een temperatuurcoëfficiënt **Pmax = −0,29%/°C**. Dat is de coëfficiënt van het **vermogen**, niet die van de spanning of stroom.

```text
Fictieve celtemperatuur: 45 °C
Verschil met STC: 45 − 25 = 20 °C
Geschatte verandering van Pmax bij gelijke instraling: −0,29% × 20 = −5,8%
Voorbeeld: 450 W × 0,942 ≈ 424 W
```

Dit voorspelt niet het dakvermogen bij 45 °C buitentemperatuur. Het lineaire voorbeeld isoleert één effect en laat systeemverliezen, veranderende instraling, spectrum en licht op de achterzijde buiten beschouwing. Vergelijk bij bifaciale panelen de twee meetcondities: in deze fiche gebruikt de BNPI-proef **135 W/m² achteraan** naast 1.000 W/m² vooraan. Dat testscenario geeft de jaarlijkse meeropbrengst van jouw dak niet.

## 3. Oriëntatie en schaduw: vergelijk met PVGIS

1. Kies **hetzelfde adres**, hetzelfde nominale paneelvermogen en dezelfde weergegevens voor beide varianten.
2. Vergelijk varianten met een andere **helling** of **oriëntatie**. PVGIS 5 hanteert 0° voor zuid, −90° voor oost en +90° voor west.
3. Vergelijk jaar- én maandwaarden en houd de verliesveronderstellingen constant als je alleen de opstelling vergelijkt. Een hogere jaaropbrengst garandeert geen hoger zelfverbruik. Kijk ook naar wanneer het gebouw elektriciteit nodig heeft.
4. Houd schaduw door een schoorsteen, boom of gebouw apart bij. De horizon in PVGIS volgt hoofdzakelijk het reliëf. Die brengt schaduw van voorwerpen dichtbij niet automatisch in kaart; die schaduw verandert per uur en seizoen. Een plaatsstudie kan nodig zijn.

:::tip[Test jezelf]
**Vraag:** betekent 4,5 kWp op de offerte dat ik elke dag 4,5 kWh opwek?

**Antwoord:** nee. kWp is een referentievermogen. Dagelijkse energie hangt af van de instraling, temperatuur, oriëntatie, schaduw en andere omstandigheden van het systeem.
:::

## Nulinjectie: de omvormer blijft meetellen {#zero-export-smax}

Neem een omvormer van **6 kVA** die op dit moment **0 W** aan het net levert. De 6 kVA is zijn maximale schijnbare vermogen aan de AC-zijde (Smax). De 0 W is het actieve vermogen dat op dat ogenblik in het net wordt geïnjecteerd. Met kWh druk je uit hoeveel energie er over een periode naar het net ging. Die drie cijfers beantwoorden dus verschillende vragen.

Een injectielimiet via het energiebeheersysteem of een relais verlaagt de Smax die de netbeheerder hanteert niet. Zoek voor het dossier het exacte model en de bijbehorende Smax op in de C10/26-lijst. Controleer vervolgens de aansluiting en de al aanwezige toestellen. Een batterij aan de DC-zijde achter dezelfde hybride omvormer is geen tweede AC-omvormer; een afzonderlijke batterij-omvormer aan de AC-zijde moet je wel apart controleren. Raadpleeg tabel 2 voor de vereenvoudigde procedure: die maakt onderscheid tussen productie, opslag en type aansluiting.

[Synergrid C10/11, §§ 4.1.7–4.1.10](https://www.synergrid.be/images/downloads/Technical_prescription_C10-11_ed2-4_20251015_tekst_FR.pdf#page=19) · [Synergrid C10/26 – Smax FAQ](https://www.synergrid.be/fr/homologation/electricite/unites-de-production-decentralisee).

**Verder lezen:** [herbekijk de paneeltechnologie](/formation-photovoltaique/technologies) · [terug naar het traject](/formation-photovoltaique) · [fotovoltaïsch dossier en keuring](/dossier-photovoltaique-rescert-controle).

**Bronnen:** Jinko Solar Europe, [fiche 54HL4R-BDB, 425–450 W: STC, vermogen en temperatuur](https://jinkosolar.eu/wp-content/uploads/2024/10/Neo-Green-Bifacial-54R-HC-Transparent-Black-Dual-Glass.pdf#page=2); Joint Research Centre van de Europese Commissie, [PVGIS 5-handleiding](https://joint-research-centre.ec.europa.eu/photovoltaic-geographical-information-system-pvgis/using-pvgis-5/pvgis-5-user-manual_en) en [gegevens en rekenmethodes](https://joint-research-centre.ec.europa.eu/photovoltaic-geographical-information-system-pvgis/general-information/data-sources-calculation-methods_en).

*Het paneel dient als voorbeeld van een echte fiche, niet als aankoopadvies. Een raming is geen opbrengstgarantie, lokale schaduwstudie of elektrisch ontwerp.*
