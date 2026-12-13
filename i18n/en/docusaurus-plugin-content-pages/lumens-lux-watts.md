---
title: "Lumens, lux and watts: how to read an LED spotlight specification"
description: "Compare luminous flux, illuminance, electrical power and beam angle with a worked example."
---

# How much light does an LED spotlight give?

:::info[Key point]
**Lumens** describe the light output. **Lux** describes light arriving at a surface. **Watts** measure power: a higher-powered spotlight does not necessarily put more light where you need it.
:::

| Specification | What it means | Why it matters |
| --- | --- | --- |
| lm | Luminous flux | Compare declared output on a like-for-like basis. |
| lx | Illuminance at a surface | Evaluate light on a worktop, walkway or desk. |
| W | Electrical power, if the input rating is shown | Compare instantaneous power consumption. |
| K | Correlated colour temperature | Compare warmer or cooler appearance, not quantity of light. |
| Beam angle | Declared beam spread | Compare a narrow accent spot with a wider beam. |

:::tip[Worked example]
Assume that **600 lm actually reaches** **3 m²** uniformly.
```text
Average illuminance = luminous flux received ÷ area
E = 600 lm ÷ 3 m² = 200 lx
```
If the area doubles with the same flux reaching it, the average drops to **100 lx**. This illustrates the units; it is not a regulatory target.
:::

## Do two 600 lm spotlights give the same result?

Not necessarily. A narrow beam concentrates the light; a wide beam spreads it. Compare mounting height, beam angle and the task you want to light. The declared light output is not the same as the amount that reaches the work surface.

See the [worked example comparing two beam angles](/spots-led-angle) at the same distance.

:::caution[Common mistake]
Do not simply divide the lumens printed on the box by the room area. Losses, light distribution and geometry affect what reaches the floor or desk.
:::

Assess [emergency lighting](/docs/checklist/luminaires-de-secours) separately from ordinary lighting: identify the building’s safety objectives and requirements. To practise electrical units, see [the Ohm’s law example](/blog/loi-ohm-exemple).

To check an estimate, follow the [step-by-step lux meter method](/mesurer-eclairement-lux). If you are comparing warm and cool white, see [how kelvin, tint and colour rendering differ](/temperature-couleur-cct).

## Why can two 806 lm bulbs have different energy classes? {#classe-efficacite-ue}

Lumens describe light output. The EU A–G grade measures **light-source efficacy**, not illuminance on a surface or light colour. For a non-directional mains light source, divide declared useful luminous flux by declared on-mode power.

| Same useful luminous flux | Declared power | Calculated efficacy | EU class |
| --- | ---: | ---: | :---: |
| 806 lm | 3.8 W | ≈ 212 lm/W | A |
| 806 lm | 8.5 W | ≈ 95 lm/W | F |

The difference is **4.7 kWh per 1,000 operating hours**. Use the powers on the product sheet for the calculation: the label’s consumption figures are rounded up to whole numbers. For a directional spotlight, useful flux refers to the applicable cone, and the regulation applies a different factor. Do not infer the grade from the raw lm/W figure alone.

[Compare the two labels and find the product sheets](https://www.bativolt.com/en/post/led-bulbs-energy-label-a-f-806-lumens) · [Commission Delegated Regulation (EU) 2019/2015, Annexes II and III](https://eur-lex.europa.eu/eli/reg_del/2019/2015/2023-09-30/eng).

## Turn wattage into a running-cost estimate for the room {#cout-usage}
Four **6 W** spotlights on for **2 hours a day** use **17.52 kWh per year** (4 × 6 × 2 × 365 ÷ 1,000). At an illustrative variable rate of **€0.30/kWh**, that is about **€5.26/year** for those operating hours. This is not a Belgian tariff or a full bill. A separate driver or dimmer's own consumption is not included in the calculation from lamp watts alone. For a retrofit comparison, estimate your own operating hours.

**Sources:** CIE, [luminous flux](https://cie.co.at/eilvterm/17-21-039) and [illuminance](https://cie.co.at/eilvterm/17-21-060); European Commission, [light source energy label](https://energy-efficient-products.ec.europa.eu/product-list/light-sources_en).
