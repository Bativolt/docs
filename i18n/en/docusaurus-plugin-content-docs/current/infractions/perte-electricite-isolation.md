---
title: "Insulation resistance under the Belgian RGIE: read a circuit result"
sidebar_label: "Insulation resistance"
description: "What do 0.30 MΩ and 500 V mean in a Belgian electrical report? Book 1 thresholds, a fictional example and the difference from earth resistance."
---

# Insulation resistance: what does the reading in MΩ mean?

Insulation resistance indicates how strongly a circuit resists current along a path that should stay insulated. **For an ordinary domestic 230/400 V circuit the minimum is 0.50 MΩ at 500 V DC**, under the conditions in Book 1, Table 6.1. It is not earth electrode resistance or a measure of energy use.

## Read the RGIE table

In BATIVOLT’s RGIE guide: [insulation resistance measurements (§6.4.5.1)](/docs/guide-rgie/partie-6-controles-installations#subsection-6451-insulation-resistance-measurements).

| Circuit type | DC test voltage | Minimum per circuit |
| --- | ---: | ---: |
| Extra-low voltage supplied by a safety transformer, when measured | 250 V | 0.25 MΩ |
| Nominal voltage up to and including 500 V outside the first case | 500 V | 0.50 MΩ |
| Nominal voltage above 500 V and up to 1,000 V | 1 000 V | 1.00 MΩ |

§6.4.5.1 allows measurements to be omitted on extra-low-voltage installations and measuring and control installations. At the inspection, the approved body measures between live parts and earth with equipment that uses electricity disconnected, under the conditions set out in Book 1.

An **overall insulation reading** in the report is not a reading for each circuit in the table. To discuss a specific fault, ask which circuit was tested and under what conditions.

:::tip[Worked example: two lines in an inspection report]
- Circuit C3, 230 V: 0.30 MΩ at 500 V → below the 0.50 MΩ minimum.
- Circuit C4, 230 V: 2.0 MΩ at 500 V → above the threshold for this test.

The second result does not establish compliance for the whole circuit. The first does not, by itself, locate the problem in a cable, connection or another part.
:::

:::caution[Do not confuse three different quantities]
MΩ measures insulation resistance, Ω measures earth electrode resistance, and mA indicates an RCD’s sensitivity. They are not interchangeable. Do not perform an insulation test yourself: it applies a test voltage and the circuit must be prepared correctly.
:::

[Four inspection questions](/questions-controle-electrique) · [Earth electrode resistance](./resistance-terre-non-conforme.md) · [Illustrated electrical file](/dossier-electrique-exemple).

[Official source: Book 1, §6.4.5.1 and Table 6.1 (French)](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=213).
