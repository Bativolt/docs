---
title: "How to read solar panel specs: Wp, STC, temperature and PVGIS"
description: "Use a real datasheet to understand Pmax, Wp and temperature coefficients, and use PVGIS to compare orientation and shading."
---

# Read a solar panel datasheet without confusing Wp and kWh

A datasheet measures a **module**, not a roof. It can help you compare panels under defined conditions. Estimating the energy from an installation requires more information.

## 1. Wp and STC: the reference rating

**Watt-peak** (Wp) states the nominal DC electrical power at the maximum power point under **standard test conditions (STC)**:

- irradiance of **1,000 W/m²**;
- **cell** temperature of **25 °C**, not air temperature;
- **AM1.5** reference solar spectrum.

Ten 450 Wp modules add up to **4.5 kWp nominal DC power**. That is a rating total, not a wiring proposal. If the system supplies an average of 3 kW over one hour at the measurement point, the energy produced there during that hour is 3 kWh. W and kW measure power; Wh and kWh measure energy.

| Datasheet label | How to read it |
| --- | --- |
| **Pmax** | Power at the operating point where voltage × current is highest under the given conditions. |
| **Vmpp and Impp** | Voltage and current at the maximum power point. |
| **Voc** | Open-circuit voltage, not the normal operating voltage. |
| **Isc** | Short-circuit current under the test conditions. This is a specification, not a test to reproduce. |
| **Module efficiency** | The ratio of electrical power produced to light power falling on the module area under the stated conditions. Panels with the same power rating can have different areas. |

## 2. Manufacturer example: what does a hotter cell change?

Jinko’s datasheet lists **450 W** at STC for model **JKM450N-54HL4R-BDB**, in its **425–450 W** range, and a temperature coefficient **Pmax = −0.29%/°C**. That coefficient describes **power**, not voltage or current.

```text
Illustrative cell temperature: 45 °C
Difference from STC: 45 − 25 = 20 °C
Approximate change in Pmax at constant irradiance: −0.29% × 20 = −5.8%
Example: 450 W × 0.942 ≈ 424 W
```

This does not predict roof output at 45 °C air temperature. The simple linear example isolates one effect, leaving out system losses, changing irradiance, spectrum and the rear-side contribution. For a bifacial panel, compare the test conditions: the BNPI scenario in this datasheet adds **135 W/m² to the rear**, alongside 1,000 W/m² at the front. That test scenario does not tell you the annual gain for your roof.

## 3. Orientation and shading: compare in PVGIS

1. Choose **the same address**, panel capacity and weather dataset for both scenarios.
2. Compare a different **tilt** or **azimuth**. The JRC’s PVGIS 5 uses 0° for south, −90° for east and +90° for west.
3. Compare annual and monthly results using the same loss assumptions while checking the effect of geometry. Higher annual generation does not guarantee higher self-consumption. Consider when the building uses electricity as well.
4. Record shade from nearby chimneys, trees or buildings separately. The PVGIS horizon mostly represents terrain; it does not automatically capture these local shadows, which change throughout the day and year. A site study may be needed.

:::tip[Test yourself]
**Question:** does the 4.5 kWp on a quote promise 4.5 kWh every day?

**Answer:** no. It is a nominal power rating. Daily energy depends on the incident sunlight, temperature, orientation, shade and system operation, among other factors.
:::

## Zero export: the inverter still counts {#zero-export-smax}

Take a **6 kVA** inverter exporting **0 W** to the grid at a particular moment. The 6 kVA is its maximum apparent output on the AC side (Smax). The 0 W is the active power exported at that moment. Exported kWh would measure the energy sent to the grid over a period. These figures answer different questions.

An export limit set in an energy management system or applied by a relay does not reduce the Smax used by the distribution system operator. For the connection file, find the exact model and its Smax in the C10/26 list, then check the connection type and equipment already installed. A battery on the DC side of the same hybrid inverter is not a second AC inverter; a separate AC-coupled battery inverter needs its own check. For the simplified procedure, consult Table 2, which distinguishes generation, storage and connection type.

[Synergrid C10/11, §§ 4.1.7–4.1.10](https://www.synergrid.be/images/downloads/Technical_prescription_C10-11_ed2-4_20251015_tekst_FR.pdf#page=19) · [Synergrid C10/26 – Smax FAQ](https://www.synergrid.be/fr/homologation/electricite/unites-de-production-decentralisee).

**Next:** [revisit module technologies](/formation-photovoltaique/technologies) · [back to the learning path](/formation-photovoltaique) · [solar PV file and inspection](/dossier-photovoltaique-rescert-controle).

**Sources:** Jinko Solar Europe, [54HL4R-BDB, 425–450 W datasheet: STC, power and temperature coefficients](https://jinkosolar.eu/wp-content/uploads/2024/10/Neo-Green-Bifacial-54R-HC-Transparent-Black-Dual-Glass.pdf#page=2); European Commission Joint Research Centre, [PVGIS 5 user manual](https://joint-research-centre.ec.europa.eu/photovoltaic-geographical-information-system-pvgis/using-pvgis-5/pvgis-5-user-manual_en) and [data and calculation methods](https://joint-research-centre.ec.europa.eu/photovoltaic-geographical-information-system-pvgis/general-information/data-sources-calculation-methods_en).

*The model illustrates how to read an actual datasheet; it is not a purchase recommendation. Estimates are not yield guarantees, local shading studies or electrical designs.*
