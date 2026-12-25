---
title: "WLAN zu Hause in Belgien: Signal, Mesh, Ethernet und Powerline"
description: "Schwaches WLAN untersuchen, Repeater, Mesh, Ethernet und Powerline vergleichen und vor und nach der Installation messen."
---

# WLAN zu Hause in Belgien: Signal, Mesh, Ethernet und Powerline

Auch bei voller WLAN-Anzeige kann das Internet langsam sein. **Die Signalstärke beschreibt die örtliche Funkverbindung; die Internet-Datenrate hängt von der gesamten Übertragungskette ab**, einschließlich Vertrag, Modem, Verbindung zwischen den Mesh-Knoten (Backhaul) und entferntem Server. Messen Sie die einzelnen Abschnitte vor dem Kauf.

Ein starkes Signal vom Telefon zum Satelliten beweist nicht, dass der Satellit selbst gut mit dem Netz verbunden ist.

## 2,4 GHz, 5 GHz und Wi-Fi 6 {#bandes}

| Technik | Typischer Vorteil | Einschränkung |
| --- | --- | --- |
| 2,4 GHz | Durchdringt manche Hindernisse meist besser | Stark belegtes Band, geringere mögliche Datenrate |
| 5 GHz | Höhere mögliche Datenrate auf kurze Distanz | Empfindlicher gegenüber Wänden und Entfernung |
| Wi-Fi 6 (802.11ax) | Effizientere Verwaltung mehrerer kompatibler Geräte | Keine Garantie für Reichweite oder Internet-Datenrate |

Deco X50 ist ein Beispiel für Dualband-Mesh mit Wi-Fi 6 und der Bezeichnung AX3000. Die angegebenen PHY-Datenraten liegen bei 574 Mbit/s auf 2,4 GHz und 2 402 Mbit/s auf 5 GHz, bei geeigneter Konfiguration. Ihre Summe ist weder der Durchsatz eines Telefons noch die Geschwindigkeit des Internetvertrags. Auch Gigabit-Ethernet-Anschlüsse garantieren keinen entsprechenden Nutzdatendurchsatz.

## Repeater, Mesh oder Ethernet-Kabel? {#choisir}

| Lösung | Wann sinnvoll | Fallstrick |
| --- | --- | --- |
| WLAN-Repeater | Einzelner Bereich mit gutem Eingangssignal | Schwache Verbindung wird weitergereicht; teilweise separates Netz |
| Drahtloses Mesh | Mehrere Räume, flexible Aufstellung | Knoten zu weit entfernt; Funkressourcen werden von Backhaul und Endgeräten geteilt |
| Mesh mit Ethernet | Vorhandene RJ45-Verkabelung oder zugänglicher Leitungsweg | Topologie des Router- oder Access-Point-Modus beachten |
| Powerline (PLC) | Funkverbindung schwierig, Datenkabel unpraktisch | Schwankende Datenrate durch Leitungen und Störungen |

Mesh koordiniert mehrere Knoten meist unter einem Netzwerknamen. Der Wechsel zwischen Knoten hängt auch vom Endgerät ab und ist nicht zwingend unterbrechungsfrei.

## Mesh richtig anschließen {#topologie}

Verbinden Sie den Haupt-Deco per Ethernet mit dem Modem oder Router des Anbieters. Im Routermodus liegen verkabelte Satelliten hinter dem Haupt-Deco, direkt oder über einen Switch an dessen LAN. Im Access-Point-Modus bleibt der bestehende Router zuständig und die Anschlussmöglichkeiten sind flexibler. Zwei hintereinandergeschaltete Router können doppeltes NAT verursachen; prüfen Sie das vorher.

Jeder X50-Satellit benötigt Netzstrom; der Backhaul läuft über WLAN oder Ethernet. **Die Steckdose versorgt den X50 mit Strom, überträgt aber nicht seine Netzwerkdaten.** Der PX50 unterstützt zusätzlich zum WLAN einen G.hn-Powerline-Backhaul. Nicht alle Powerline-Adapter sind kompatibel; Phasen, Stromkreise, Leitungslängen, Filter und störende Geräte können die Verbindung beeinträchtigen oder verhindern. Beim PX50 empfiehlt der Hersteller eine Wandsteckdose statt einer Mehrfachsteckdose. Prüfen Sie die tatsächliche Verbindung. Verändern Sie niemals elektrische Schutzeinrichtungen, um Powerline zu verbessern. Deco-Powerline lässt sich nicht über PLC mit eigenständigen Powerline-Adaptern koppeln, auch nicht bei identischem Protokoll.

![Prinzipskizze: Modem per Ethernet am Hauptknoten, Satelliten per Funk oder Ethernet. Die 230-V-Steckdose versorgt die Knoten mit Strom. PX50-Powerline ist eine andere Technik.](/img/wifi-mesh-principle-de.svg)

## Aufstellung und Messung vorher/nachher {#mesures}

1. Messen Sie Download, Upload und Latenz mit einem per Ethernet am Router angeschlossenen Computer als Internet-Referenz.
2. Wiederholen Sie die Messungen per WLAN in den wichtigen Räumen mit demselben Gerät, Testserver und vergleichbaren Bedingungen. Notieren Sie Signalbalken oder RSSI (dBm, näher an null bedeutet stärkeres Signal), Knoten und Frequenzband, sofern verfügbar.
3. Stellen Sie einen Satelliten frei zwischen dem vorherigen Knoten und dem schlecht versorgten Bereich auf, dort, wo die eingehende Verbindung noch gut ist. Testen Sie bei offenen und geschlossenen Türen und passen Sie die Position an.
4. Wiederholen Sie die Messungen an denselben Punkten; testen Sie Videoanrufe, Streaming und Bewegung durch die Räume. Messen Sie möglichst auch lokal zwischen einem verkabelten Gerät und einem WLAN-Gerät, um das lokale Netz vom Internet zu unterscheiden.
5. Bleibt der Backhaul instabil, prüfen Sie vorhandenes Ethernet oder zugängliche Leitungswege, bevor Sie Wandschlitze einplanen. Mesh kann manche Arbeiten vermeiden, Einsparungen und Abdeckung sind aber nicht garantiert.

Fiktive Werte: 500 Mbit/s beim Router und 25 im Schlafzimmer sprechen dafür, die lokale Verbindung zu prüfen. Werden auch per Ethernet am Router nur 25 Mbit/s erreicht, sind zunächst Modem, vorgelagertes Netz oder Test zu untersuchen. Das sind keine Messwerte eines Kundenprojekts.

Wenn ein TV-Receiver des Anbieters vorhanden ist, testen Sie den konkreten Dienst, einschließlich Live-TV und zeitversetztem Fernsehen, statt Kompatibilität vorauszusetzen.

## Messblatt zum Ausfüllen {#releves}

Vorher und nachher dasselbe Gerät, dieselben Messpunkte und vergleichbare Bedingungen verwenden. Testserver und Datum notieren.

| Messpunkt | Vorher/nachher | Knoten / Backhaul | Download/Upload, Latenz | Nutzung / Beobachtung |
| --- | --- | --- | --- | --- |
| Modem, Ethernet | | | | |
| Ecke des L | | | | |
| TV | | | | |
| Anderer Raum | | | | |

[Belgisches BIPT: Geschwindigkeit des Festnetz-Internets messen (FR)](https://www.ibpt.be/utilisateurs/faq/mon-internet-fixe-me-semble-plus-lent-que-promis-2-comment-mesurer-sa-vitesse).


Suchen Sie einen Internetvertrag statt einer WLAN-Lösung? [Internetanbieter in Belgien und Verfügbarkeit an der Anschrift](/fournisseurs-internet-belgique).

## Quellen und Praxisbeispiel {#sources}

Herstellerunterlagen: [TP-Link Deco X50 (Belgien, FR)](https://www.tp-link.com/fr-be/home-networking/deco/deco-x50/), [Ethernet-Topologie](https://www.tp-link.com/fr/support/faq/1794/), [Aufstellung](https://www.tp-link.com/fr-be/support/faq/1446/), [Powerline bei Deco PX50 und Grenzen](https://www.tp-link.com/fr-be/support/faq/2401/) (Anleitungen FR/EN). Ein [reales, noch nicht ausgeführtes Projekt in einem L-förmigen Haus (FR)](https://www.bativolt.com/post/wifi-maison-en-l-reseau-mesh-deco-x50) zeigt die Vorgehensweise ohne gemessene Ergebnisse oder Leistungsversprechen. Dieses Merkblatt betrifft das Heimnetz, keine belgische AVBEA/RGIE-Prüfung. Arbeiten an 230 V bleiben davon getrennt. [Zurück zur Planung](/parcours-electricite).
