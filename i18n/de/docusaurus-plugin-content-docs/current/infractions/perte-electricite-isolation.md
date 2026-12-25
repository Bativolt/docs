---
title: "Isolationswiderstand: belgische Regeln"
sidebar_label: "Isolationswiderstand"
description: "Was bedeuten 0,30 MΩ und 500 V im belgischen Prüfbericht? Grenzwerte aus Buch 1, ein Rechenbeispiel und Abgrenzung zum Erdungswiderstand."
---

# Isolationswiderstand: Was bedeutet der Messwert in MΩ?

Der Isolationswiderstand beschreibt, wie gut ein Stromkreis gegen unerwünschte Strompfade isoliert ist. **Für einen gewöhnlichen Haushaltsstromkreis mit 230/400 V beträgt der Mindestwert 0,50 MΩ bei einer Gleichprüfspannung von 500 V**, unter den Bedingungen von Tabelle 6.1 in Buch 1 der belgischen Vorschriften (RGIE/AREI). Dieser Wert ist weder der Erdungswiderstand noch der Stromverbrauch.

## Welche Grenzwerte gelten?

| Stromkreis | Gleichprüfspannung | Mindestwert je Stromkreis |
| --- | ---: | ---: |
| Kleinspannung mit Sicherheitstransformator, sofern die Messung durchgeführt wird | 250 V | 0,25 MΩ |
| Nennspannung bis einschließlich 500 V, außer dem ersten Fall | 500 V | 0,50 MΩ |
| Nennspannung über 500 V bis einschließlich 1.000 V | 1.000 V | 1,00 MΩ |

Abschnitt 6.4.5.1 sieht vor, dass bei Kleinspannungsanlagen sowie Mess- und Steueranlagen auf diese Messungen verzichtet werden kann. Die zugelassene Prüfstelle misst unter den in Buch 1 festgelegten Bedingungen, bei getrennten Verbrauchsmitteln.

Ein Gesamtmesswert für die Anlage ist nicht mit einzelnen Stromkreismessungen gleichzusetzen. Fragen Sie bei einem unklaren Prüfbericht nach dem betroffenen Stromkreis und den Prüfbedingungen.

## Zwei fiktive Messwerte vergleichen

| Prüfbericht (Beispiel) | Einordnung für diese Messung |
| --- | --- |
| C3, 230 V: 0,30 MΩ bei 500 V | Unter dem Mindestwert |
| C4, 230 V: 2,00 MΩ bei 500 V | Über dem Mindestwert |

Ein guter Einzelwert belegt nicht die Konformität des gesamten Stromkreises. Ein zu niedriger Wert zeigt allein nicht, wo der Fehler liegt.

:::caution[Keine Prüfung in Eigenregie]
MΩ bezeichnet hier den Isolationswiderstand; Ω den Erdungswiderstand, mA etwa die Bemessungsdifferenzstromstärke eines FI-Schutzschalters. Verwechseln Sie diese Angaben nicht. Überlassen Sie die Isolationsmessung und Fehlerlokalisierung einer qualifizierten Elektrofachkraft.
:::

## Weiterlesen

- [Elektroprüfbericht verstehen](/docs/checklist/rapport-conformite)
- [Erdungswiderstand](./resistance-terre-non-conforme.md)
- [FÖD Wirtschaft: belgische Vorschriften](https://economie.fgov.be/de/publication/allgemeine-vorschriften-fuer)
- [Offizielle Quelle: Buch 1, Abschnitt 6.4.5.1, Tabelle 6.1 (französisches PDF)](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=213)
