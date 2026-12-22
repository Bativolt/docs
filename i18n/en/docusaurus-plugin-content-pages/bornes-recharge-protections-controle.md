---
title: "Belgian EV charging: 30 mA RCD, DC detection and inspection"
description: "Understand dedicated circuits, residual current protection and DC fault detection, and prepare the paperwork for a Belgian electrical inspection."
---
# EV charging stations: electrical protection and Belgian inspection

[Back to the Belgian EV charging guide](/en/bornes-recharge-belgique).

For a fixed station within Chapter 7.22, the RGIE/AREI calls for **one dedicated circuit per connection point**. One enclosure can serve more than one point. The diagrams and manufacturer’s documentation must make it possible to account for each point’s protection, whether it is provided in the fixed installation, inside the station, or in both. [Division of the installation, § 7.22.3](/en/docs/guide-rgie/partie-7-regles-installations-emplacements#section-7223-determining-general-characteristics--installation-division).

## 30 mA residual current protection and DC faults {#differentiel-dc}

Where protective measures use automatic disconnection, [§ 7.22.4.1](/en/docs/guide-rgie/partie-7-regles-installations-emplacements#subsection-72241-protection-against-indirect-contact) generally calls for an **individual residual current device (RCD) of no more than 30 mA** for each dedicated AC circuit. Protection must also address an insulation fault with an interfering direct-current component. The regulation provides for an RCD designed to remain effective in that fault, or an RCD coordinated with residual DC detection that takes the charging station out of service under that fault. Electrical separation and IT earthing arrangements are examples where specific provisions apply; do not use this summary to select protection for them.

| What the documentation says | What it shows and what it does not |
| --- | --- |
| **30 mA** | The maximum residual operating current for the RCD in the case above, not an overcurrent rating. It does not on its own establish what happens in a DC fault. |
| **RDC-DD ‘6 mA DC’** | A residual DC detection function described for some devices. It is not the 30 mA RCD function and is not evidence that the whole protective arrangement is coordinated. The Belgian subsection states a functional requirement and does not state the 6 mA figure there. |
| **Circuit breaker or fuse** | Overload and short-circuit protection serve a separate function. The exception in § 7.22.4.2 for some points that cannot operate together concerns **overcurrent**; it is not blanket permission to share RCDs. |

:::tip[Example: two data sheets, different evidence]
One sheet only advertises built-in DC detection. A second describes an integrated RCD and specifies its type and limits. Look for the exact reference, the functions listed in the instructions, and how the overall protection is documented. A brand name or a test button does not establish those things.
:::

## Conformity inspection before use {#controle}

Adding a circuit to a domestic installation is an example of a major modification. Arrange the **conformity inspection before use** with an approved inspection body. The inspection covers the altered part and any characteristics of the existing installation affected by it. A report for the charger does not make the entire building compliant. A genuinely like-for-like replacement is not the same as changing the point, its supply or protective equipment. Section 7.22.1 also contains transitional provisions for some stations, projects and work started before **1 November 2022**. Keep records of the relevant dates and have the scope assessed.

**Gather:** model and instructions for each station, number of points and whether they can run together, up-to-date electrical diagrams and plans, previous report, location, and details of protection and any emergency power cut-off. Keep the report with the installation records. [Notifying the DSO is separate](/en/bornes-recharge-reseau-copropriete#declaration).

Sources: [Book 1, §§ 7.22.1–7.22.4 (French)](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=260) · [inspection after a change or extension, § 6.4.7.3](/en/docs/guide-rgie/partie-6-controles-installations#controle-modification-extension) · [IEC 62955, scope of the RDC-DD standard](https://webstore.iec.ch/en/publication/32963) · [manufacturer documentation example for 6 mA RDC-DD (French)](https://www.se.com/be/fr/faqs/FAQ000234461/). Checked **9 December 2026**.

*This is not a wiring diagram or a protection device specification. Selection, measurement and compliance must be assessed for the actual installation.*

If you park on the street, an electrical inspection does not give you permission to cross the pavement. [See the highway rules and alternatives for drivers without private parking](https://www.bativolt.com/en/post/ev-charging-cable-across-pavement-belgium).
