---
title: "Equipotential bonding, earthing conductors and PE under Belgian rules"
sidebar_label: "Equipotential Bonding"
description: "Understand earthing conductors, circuit PE and main and supplementary bonding: functions, cross-sections and references to Belgian electrical rules."
---

# Missing Equipotential Bonding

## Introduction

Does your electrical inspection report say equipotential bonding is missing? That is not necessarily the same as a missing foundation earth loop or a socket with no protective conductor. The different parts have distinct functions and are checked in different ways.

:::info[In brief]
The electrode makes contact with the ground. The **earthing conductor** connects the earth electrode arrangement to the main earthing terminal. The **PE** protects exposed conductive parts on a circuit. **Equipotential bonding** limits the potential difference between parts you could touch at the same time.
:::

## 1. What is Equipotential Bonding?

### 1.1. Definition

An **exposed conductive part** is an accessible conductive part of electrical equipment that can become live if insulation fails. An **extraneous conductive part** is not part of the electrical installation but can bring a potential into it. Where bonding is required, it brings their potentials closer together.

| Component | Purpose |
| --- | --- |
| **Earth electrode or foundation loop** | Makes electrical contact with the ground. The earth electrode arrangement may contain one or more elements. A foundation earth loop is one form of electrode, not the earthing conductor in every installation. |
| **Earthing conductor** | Connects the earth electrode arrangement to the main earthing terminal. The regulation includes any earth disconnecting link in this connection. |
| **Main protective conductor** | Brings together protection at the main level. It is distinct from the PE for an individual circuit, although both are protective conductors covered by § 5.4.3. |
| **Circuit PE** | Protective conductor for exposed conductive parts served by a circuit, such as the casing of a Class I appliance. |
| **Main equipotential bonding** | Bonds the relevant parts of the building to the main earthing terminal. |
| **Supplementary equipotential bonding** | Locally limits potential differences between simultaneously accessible parts and the relevant protective conductors where the rules require it. |

### 1.2. Importance of Equipotential Bonding

Circuit PE, earthing and equipotential bonding work together. They do not replace the automatic disconnection required on a fault for the system concerned. A green-and-yellow marking alone does not establish a conductor’s exact function or continuity.

## 2. Risks Associated with Missing Equipotential Bonding

### 2.1. Risk of Electrocution

A person touching two conductive parts at different potentials during a fault can receive an electric shock. Bonding helps reduce the difference. It does not remove all electrical risk.

:::caution[The measurements are different]
A low earth electrode resistance does not prove that the bonding or a protective conductor is continuous. Conversely, a continuity result does not tell you the resistance of the earth electrode to the surrounding ground.
:::

### 2.2. Equipment Malfunction

Flickering, tripping or failing equipment does not on its own establish a bonding defect. Separate the symptom you can observe from a result measured or recorded by an inspector.

### 2.3. Non-Compliance with Regulations

Check whether the report refers to **main bonding**, **local supplementary bonding**, a **circuit PE** or the **earth electrode**. Each points to a different requirement and check.

## 3. Regulatory Requirements

### 3.1. Belgian Electrical Regulations

Book 1 requires main bonding in each building ([§ 4.2.3.4.a.4](/docs/guide-rgie/partie-4-mesures-protection#bonding-main-requirement)) and defines the elements to consider in [§ 4.2.3.2](/docs/guide-rgie/partie-4-mesures-protection#bonding-parts). These include the building’s main metallic water and gas pipes, principal metallic heating and air-conditioning risers, and fixed, accessible metalwork in the building structure or principal metallic parts of other piping, where they can spread a potential and are regarded as exposed conductive parts. **Being made of metal does not by itself mean any particular pipe or object must be bonded.**

Where supplementary bonding is required, what it covers depends on the location and applicable rule. See [the bathroom example, Chapter 7.1](/docs/guide-rgie/partie-7-regles-installations-emplacements#bath-equipment).

### 3.2. Exemptions for Older Installations

For qualifying existing parts of domestic installations carried out on site **before 1 October 1981**, Book 1 allows a copper earthing conductor of at least **6 mm²** to remain in service and, in that specific context, allows the absence of main bonding ([§ 8.2.1](/docs/guide-rgie/partie-8-prescriptions-installations-existantes#bonding-existing-parts), points 11 and 13). The age of the building does not establish the age of every part of its wiring. These allowances are not sizing rules for new work and do not automatically apply to renovation work.

### 3.3. Implementation Standards

Identify the **function** first, then read the conditions. These figures explain general rules: they do not select a conductor for a particular site.

| Function | Book 1 reference |
| --- | --- |
| **Foundation loop covered by the rule** (§ 5.4.2.1.b.1.3) | Geometric cross-section of at least **35 mm²** for the loop itself. This is not a universal rule for the earthing conductor or other electrode types. |
| **Earthing conductor** (§ 5.4.2.2) | Size as a protective conductor, with minimums of **16 mm²** for copper with a corrosion-protective coating, **25 mm²** for copper in other cases, and **50 mm²** for aluminium or steel. Aluminium cannot be buried, including when insulated. |
| **Main protective conductor and circuit PE** (§ 5.4.3.2) | Protective-conductor calculation or table 5.10 where its conditions are met. The table compares the live conductor and PE cross-sections and applies directly to the same metal. Outside the supply wiring system, the PE must also be at least **2.5 mm²** with mechanical protection or **4 mm²** without it. |
| **Main bonding** ([§ 5.4.4.1](/docs/guide-rgie/partie-5-choix-mise-en-oeuvre#bonding-main-sizing)) | At least half the cross-section of the largest PE in the installation, **excluding the earthing conductor**, with at least **6 mm² in copper**. Required cross-section may be limited to **25 mm² in copper** or the electrically equivalent cross-section in a different metal. |
| **Supplementary bonding** ([§ 5.4.4.2](/docs/guide-rgie/partie-5-choix-mise-en-oeuvre#bonding-supplementary-sizing)) | Exposed to extraneous conductive part: at least half the PE of the exposed part, excluding the earthing conductor. Between two exposed conductive parts: at least the smaller of the affected PEs, with thermal stress checked when the sizes differ greatly. At least **2.5 mm²** with mechanical protection or **4 mm²** without it. |

:::note[Corrosion protection and mechanical protection differ]
A protective coating on an earthing conductor and protection from mechanical damage are not interchangeable. Insulation alone does not demonstrate either condition.
:::

## 4. Implementation of Equipotential Bonding

### 4.1. Necessary Equipment

**Reading example, not a cable specification:** A fictional file shows **16 mm²** as the largest PE and **25 mm²** as the earthing conductor. For main bonding, the relevant figure is **16 mm²**, not 25. Half is 8 mm² before checking applicable standard sizes or site conditions. The example does not validate any particular cable or route.

**Different functions in practice:** a Class I appliance casing is on the circuit PE side. A principal metallic water pipe is an element covered by main bonding. Both may be metal, but they serve different roles.

<span id="42-installation-procedure" />

### 4.2. Have a bonding connection checked

Keep the exact wording of the inspection finding, details of the circuits concerned, the date of the work and any existing documents. An electrician or recognised inspection body can assess the matter, including continuity, the parts concerned and the location’s protection requirements. Do not open the distribution board or disconnect any protective conductor to investigate it yourself.

#### Example Image 📸

![Functional diagram: the earthing conductor connects the earth electrode to the main earthing terminal; circuit protective conductors and equipotential bonding serve distinct purposes.](/img/equipotentialite-roles-en.svg)

*Functional diagram only. No live conductors, wiring instructions or installation plan.*

## 5. Costs Associated with Implementation

### 5.1. Material Costs

The cost of materials depends on the conductor’s function, access and the protection required. A label such as “earth cable” does not define the scope of work.

### 5.2. Installation Costs

Ask for a quotation that distinguishes assessment, any work needed and the inspection. [Electrical compliance services at BATIVOLT](https://www.bativolt.com/en/expertises/conformite-electrique-rgie).

## Conclusion

Read about [earth electrode resistance](/docs/infractions/resistance-terre-non-conforme), [unearthed sockets](/docs/infractions/absence-terre-sur-prises) and [appliance protection classes](/docs/guide-rgie/partie-2-termes-definitions#section-243-classification-of-equipment-for-protection-against-electric-shocks).

**Sources:** FPS Economy, consolidated Belgian wiring rules, Book 1 (2026, French): [§ 4.2.3.2, earthing components](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=97) and [§ 4.2.3.4.a.4, requirement for main bonding](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=101), [§§ 5.4.2–5.4.4, conductors and cross-sections](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=186), and [§ 8.2.1, allowances for qualifying existing parts](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=285).

*This guide explains the general rules. It is not a design, instruction for work or compliance report.*
