---
title: "Earth resistance: reading the measurement and Belgian limits"
sidebar_label: "Earth Resistance Testing"
description: "Interpret an earth-resistance measurement in a Belgian electrical inspection: 30 Ω, the strict 100 Ω limit, shared earth electrodes, PE continuity and RCD protection."
---

# Earth resistance: reading the measurement and Belgian limits

<span id="introduction" className="anchor" aria-hidden="true"></span>

Earth electrode resistance **Rₑ** (Ω) describes the opposition to current passing from the earth electrode into the surrounding soil. It is not the continuity of a protective conductor. The Belgian rules require resistance to be as low as possible, regardless of any additional protective measures.

For a practical example, see [why 30 ohms matters and how to read an inspection report](https://www.bativolt.com/en/post/earth-resistance-30-ohms-belgian-electrical-inspection).

## Three situations, different thresholds {#belgian-limits}

<span id="images-earth-resistance-test-results" className="anchor" aria-hidden="true"></span>
<span id="1-why-test-earth-resistance" className="anchor" aria-hidden="true"></span>

| Situation under Book 1 | How to interpret the result |
| --- | --- |
| Domestic installation or common areas of a residential complex | **Rₑ strictly below 100 Ω** (§ 4.2.3.2). **Exactly 100 Ω does not meet the limit.** |
| Protection against indirect contact under § 4.2.4.3(b) | At **Rₑ ≤ 30 Ω**, the extra requirements for exceeding 30 Ω are not triggered. At **30 Ω &lt; Rₑ &lt; 100 Ω**, see the extra protective measures below, subject to any applicable special rule or exception. |
| Shared earth electrode for several domestic installations, under § 5.4.2.1(c) | **Rₑ ≤ 30 Ω** (§ 5.4.2.1(c.2), 1°). This specific maximum is not the general limit for an installation serving only the common areas. |

**23 Ω** is not proof that the whole installation passes. In a house, **47 Ω** calls for a check of the applicable protective arrangements. The same number exceeds the limit for a shared electrode under § 5.4.2.1(c.2).

### What is checked above 30 Ω? {#above-30-ohms}

In the baseline arrangement under § 4.2.4.3(b), downstream of the incoming RCD rated no higher than 300 mA, the circuits in paragraph five are divided between **at least two high- or very-high-sensitivity RCDs (≤ 30 mA)**. Each relevant RCD protects at most **16 single, multiple or equivalent socket outlets**. A fixed appliance, or a set of fixed appliances operated by one common control, counts as one outlet. The limit of **eight final circuits** per relevant RCD is a separate count. In a domestic installation, § 5.3.5.2(b) separately limits a socket-outlet or mixed final circuit to eight outlets, subject to applicable exceptions.

For the circuits in paragraph eight, § 4.2.4.3(b) also requires a protective device rated at **no more than 100 mA** per circuit or group of circuits. Review the relevant wording, non-exhaustive examples in figures 4.10–4.11 and the installation history. Do not modify the protective devices yourself.

Electrical installations in common areas of residential complexes have been non-domestic since 1 June 2023. Section 4.2.4.4(e) nonetheless applies the rules on indirect contact in § 4.2.4.3, with the specified exception for safety or critical circuits. Check the transitional provisions and exceptions in Parts 6 and 8 against the date and nature of the works. Technical rooms are defined separately; do not extend the rules for common areas to them solely because they serve several households.

### When is an earth electrode shared? {#shared-earth-electrode}

Section 5.4.2.1(c.1) requires a shared electrode for apartment buildings constructed from **1 June 2020**, including buildings with some non-domestic installations. The rule also permits a shared electrode for certain new developments of multiple houses and/or apartment buildings designed with common foundations, or for individual dwellings owned by the owner of the holiday park or campsite, under the conditions in the text. In that last case, a dwelling owned separately retains its own electrode with an earth disconnecting link; it may still be connected to the shared electrode. Section 5.4.2.1(c.2) sets the **30 Ω** maximum and rules on access, identification and documentation of the shared link. The report notes that a shared electrode is present and any access-related infringements.

## What does each report entry mean? {#reading-the-report}

<span id="33-reading-and-interpreting-results" className="anchor" aria-hidden="true"></span>

- **Rₑ (Ω)**: electrode resistance to the surrounding soil.
- **PE continuity (Ω or finding)**: whether the part requiring protection is connected to the protective system. A low Rₑ does not prove that connection exists.
- **Fault loop impedance Zₛ (Ω)**: the entire return path a fault current would take back to its source. Zₛ is not Rₑ.
- **RCD test (finding, possibly mA and ms)**: the device’s response during the test. Its rated residual operating current (mA) is not a resistance. Insulation resistance (MΩ) is also a separate test.

Note **the circuit or location reference, the unit, where it was measured, the inspection scope and the regulatory reference**. Ask the inspection body which quantity was measured if the report is unclear. [See worked examples for reading inspection findings](https://docs.bativolt.com/en/questions-controle-electrique) or [read about inspecting common areas](https://docs.bativolt.com/en/docs/checklist/controle-parties-communes).

## Professional methods: what the value represents {#professional-methods}

<span id="2-required-equipment-earth-resistance-tester" className="anchor" aria-hidden="true"></span>
<span id="operation-and-usage" className="anchor" aria-hidden="true"></span>
<span id="alternative-using-a-jackhammer-for-ground-rod-installation" className="anchor" aria-hidden="true"></span>
<span id="example-image-using-a-jackhammer-for-ground-rod-installation" className="anchor" aria-hidden="true"></span>
<span id="3-step-by-step-testing-procedure" className="anchor" aria-hidden="true"></span>
<span id="31-site-preparation" className="anchor" aria-hidden="true"></span>
<span id="32-configuring-the-tester" className="anchor" aria-hidden="true"></span>
<span id="5-calculation-method-ohms-law" className="anchor" aria-hidden="true"></span>

Measurements using auxiliary electrodes rely on current and changes in soil potential. A clamp measurement without auxiliary electrodes requires a parallel return path and measures a **loop**; its reading is not necessarily the resistance of the electrode alone. The professional selects a method that fits the installation, considers parallel paths and documents the result and its limitations. An ordinary multimeter, socket tester or RCD test button does not measure earth electrode resistance.

## What to do about an unclear finding {#after-the-inspection}

<span id="4-associated-costs" className="anchor" aria-hidden="true"></span>
<span id="41-equipment-rental" className="anchor" aria-hidden="true"></span>
<span id="42-installation-and-additional-materials" className="anchor" aria-hidden="true"></span>
<span id="43-professional-services" className="anchor" aria-hidden="true"></span>
<span id="conclusion" className="anchor" aria-hidden="true"></span>

Read the other findings before commissioning work. Investigating the fault may involve the electrode itself, conductor continuity, equipotential bonding or residual-current protection. Have an electrical professional investigate; statutory inspection is the role of an approved inspection body. Do not open the panel or equipment in an attempt to reproduce a measurement.

**References:** [Belgian RGIE Book 1, §§ 4.2.3.2, 4.2.4.3(b), 4.2.4.4(e), 5.4.2.1(c) and Parts 6–8 (FPS Economy, FR)](https://economie.fgov.be/fr/publications/reglement-general-sur-les); [official FAQ on the 2023 changes (FR)](https://economie.fgov.be/sites/default/files/Files/Energy/rgie-faq.pdf).

*Educational guidance only. It does not replace professional work or a statutory inspection. Sources checked 9 December 2026.*
