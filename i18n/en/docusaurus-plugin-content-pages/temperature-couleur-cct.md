---
title: "LED colour temperature explained: CCT, CRI, Duv and SDCM"
description: "Read LED specifications and compare colour temperature in kelvin, colour rendering Ra and R9, tint Duv and chromaticity tolerance SDCM."
---

# LED colour temperature explained: CCT, CRI, Duv and SDCM

An LED marked **3,000 K** typically gives a warm white. That number does not tell you how much light reaches the worktop, whether the white looks slightly green, or whether a red object retains its natural appearance. Check those separately.

:::info[Four things to look for on the datasheet]
**CCT**: does the white look warm or cool? **Duv**: how does its tint differ from the reference white? **CRI**: how does it render object colours? **SDCM**: how much variation in chromaticity is allowed between units?
:::

## Why use kelvin if the lamp is not at 3,000 K?

A black body is a physical model: as it heats up, the colour of the light it emits changes. Think of the radiation from an incandescent filament, which behaves somewhat like this model. A white LED makes light in a different way. Its **correlated colour temperature** (CCT) refers to the closest black-body chromaticity on a reference diagram. It describes **the colour of the emitted light**, not the temperature of the lamp casing.

The **kelvin** (symbol **K**, no ° sign) is the SI unit of thermodynamic temperature. In lighting, a white around 2,700–3,000 K is commonly called warm, while a much bluer white is called cool. That describes appearance, not how much heat the lamp gives off.

## Same CCT: why can two whites look different?

On a chromaticity diagram, the curve traced by black-body colours is the **Planckian locus**. **Duv** expresses a signed distance from that curve. For whites close to the curve, a more positive Duv may look greener and a negative Duv may look pinker. Room finishes and how the eye adapts also affect appearance.

**SDCM** (*Standard Deviation of Colour Matching*) describes a tolerance around a target chromaticity. Datasheets often express it in steps of a MacAdam ellipse. With comparable targets and methods, a smaller number allows less variation between units. It does not guarantee that two products marked 3,000 K aim for the same tint.

## Colour rendering: what Ra leaves out about red

The **colour rendering index** (CRI) compares how test samples appear under the light source and under a reference. The general index **Ra** averages eight samples. The separate index **R9** describes rendering of saturated red, which is not included in that average. For food displays, textiles or finishes with strong reds, compare **both Ra and R9** when available, then try the light on the actual objects.

:::tip[Worked example: two kitchen spotlights]
Fictional specifications: **A: 3,000 K, Ra 90, R9 12, 5 SDCM**; **B: 3,000 K, Ra 90, R9 70, 3 SDCM**.

The nominal white and average Ra are identical. For the one saturated red sample, B matches the reference more closely. If the chromaticity targets and methods are comparable, B also allows less variation between units. None of those figures tells you which spotlight puts more light on the worktop.
:::

## How to choose a fitting

1. **Decide on the atmosphere**, then try the light on a real surface, such as a pale wall or a wooden kitchen worktop.
2. **Compare Ra and, where useful, R9** for materials whose colour matters. For a row of visible fittings, also compare the exact part number, production batch and chromaticity tolerance.
3. **Check the useful light** using [lumens, lux and watts](/lumens-lux-watts) and the [spotlight beam angle](/spots-led-angle). If the fittings are installed, [measure illuminance at the work surface](/mesurer-eclairement-lux).

:::caution[Keep the figures separate]
3,000 K is not an illuminance level or proof of comfort or compliance. These examples help you read a datasheet. They are not a lighting assessment or a replacement for applicable requirements.
:::

For the origin of the kelvin and the story of warm and cool light, read [BATIVOLT’s blog: what does kelvin mean in lighting?](https://www.bativolt.com/en/post/kelvin-lighting-warm-cool-white). Find related guides in the [electrical library](/bibliotheque-electricite).

## Compare two whites without mixing variables {#comparer-deux-blancs}
Compare the lamps side by side on the same material, with stable ambient light and similar illuminance. Start on matte grey or white to compare tint, then look at the materials the lights will actually illuminate. Note separately if the new spot is brighter or more directional: you cannot attribute the whole difference to its kelvin value. Use [the same measurement method before and after](/mesurer-eclairement-lux#avant-apres) to check the light level.

**Sources:** BIPM, [SI Brochure](https://www.bipm.org/en/si-brochure-9); CIE, [CCT definition](https://cie.co.at/eilvterm/17-23-068), [Duv definition and example in the CIE proceedings](https://files.cie.co.at/x047_2020/x047_CIE_2020_Open_Access_Papers.pdf#page=16), [technical note on chromaticity differences](https://www.cie.co.at/publications/chromaticity-difference-specification-light-sources) and [colour rendering method](https://cie.co.at/publications/method-measuring-and-specifying-colour-rendering-properties-light-sources).
