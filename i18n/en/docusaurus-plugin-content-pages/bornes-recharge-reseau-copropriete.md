---
title: "EV charging: grid connection, DSO notification and second charger"
description: "Plan a second EV charging point or shared garage installation: capacity per phase, load management, car park safety and ORES, Fluvius and Sibelga notification."
---
# EV charging: grid supply, a second point and shared buildings

[Back to the Belgian EV charging guide](/en/bornes-recharge-belgique).

## Verify your supply before choosing a charger {#raccordement}

An ‘11 kW’ or ‘22 kW’ rating is a nominal capability, not a promise for your address. Confirm the **supply configuration**, the charger and the vehicle’s **onboard charger**. On a [Belgian 3 × 230 V supply without neutral](/en/types-raccordement-electrique-belgique#compare-voltages-and-practical-uses), a charger or car described as “three-phase” may not support that supply. Your distribution system operator (DSO) confirms what connection or upgrade is available for the address. Do not infer the supply configuration from the face of the meter alone.

See the BATIVOLT blog: [charging on 3 × 230 V without neutral](https://www.bativolt.com/en/post/ev-charging-3x230-v-without-neutral-belgium) and [phase loading and dynamic load balancing](https://www.bativolt.com/en/post/smart-ev-charging-phase-load-balancing-solar-smappee).

## Adding a second point: share capacity without hiding the limit {#deux-points}

Two cars arrive together while the oven and heat pump are running. The second car adds a need for **energy in kWh** and can increase **simultaneous power in kW**. These are different questions: can you supply the energy each car needs by departure without exceeding a limit at any moment? On a three-phase connection, the total is not the whole story; one phase may already be busier than the others. Single-phase also has a limit. Dynamic load management can slow or postpone charging as needed. It cannot increase the supply capacity or replace protection and inspection.

Ask the designer to document point count, concurrent use, energy needed and departure time for each car, supply limits, load sharing, what happens if metering or communications become unavailable, and room for expansion. A second charger like the first does not mean you can duplicate the installation. [Check dedicated circuits and each point’s protection](/en/bornes-recharge-protections-controle#differentiel-dc).

## In a shared building, the parking space is not the whole story {#copropriete}

Before ordering, work with the building manager or **co-owners’ association (ACP/VME)** to identify private and common areas, cable routes, existing and reserved capacity, access and cost allocation. Decide who keeps plans, reports and proof of registration. A private meter does not remove shared-area considerations. Review both the electrical supply arrangement and the building.

The [emergency power cut-off in § 7.22.5.2](/en/docs/guide-rgie/partie-7-regles-installations-emplacements#subsection-72252-emergency-power-cut-off) applies to charging stations installed in buildings, with an exclusion for those forming part of a **dwelling’s electrical installation**. Having a private parking space in a shared garage does not by itself establish the exclusion. Fire safety and permit conditions can also apply separately. For example, [Brussels Environment’s guidance for covered and underground car parks](https://environnement.brussels/pro/reglementation-et-inspection/obligations-et-autorisations/parkings-couverts-et-en-sous-sol) (French) depends on the type, use and conditions of the car park.

See [common-area inspection checklist](/en/docs/checklist/controle-parties-communes) and [the electrical dossier for common areas](/en/docs/guide-rgie/partie-6-controles-installations#dossier-communs-residentiels).

## Notify your distribution system operator {#declaration}

| Your DSO | Which procedure? |
| --- | --- |
| **ORES** | ORES requires notifying installation and removal on its network. [ORES notification](https://www.ores.be/particulier/declarer-borne) (French). For a different Walloon DSO, use that operator’s procedure. |
| **Fluvius** | Fluvius says a private charger connected to its low-voltage network must be notified if rated at **5 kVA or more**. Follow the relevant one-way or bidirectional procedure. Do not apply that threshold to other regions. [Fluvius notification](https://www.fluvius.be/nl/elektrisch-rijden/wat-doet-fluvius/laadpaal-melden) (Dutch). |
| **Sibelga** | Sibelga requires notifying installation, alteration and removal in Brussels. Check its connection and metering conditions for shared buildings too. [Sibelga notification](https://www.sibelga.be/fr/raccordements-compteurs/mon-raccordement/demande-de-travaux/demande/notification-charging-station) · [charging in a shared building](https://www.sibelga.be/fr/raccordements-compteurs/recharge-electrique/recharge-dans-un-immeuble) (French). |

Have the EAN number and product data ready, and file the notification with the inspection report. Bidirectional equipment that can return power to the upstream fixed installation also falls under the decentralised generation rules in § 7.22.5.4 and applicable DSO procedures. **Using surplus solar electricity to charge, without exporting power from the car, is not the same thing.**

Sources checked **9 December 2026**. [Official Book 1, §§ 7.22.5.2–7.22.5.5 (French)](https://economie.fgov.be/sites/default/files/Files/Publications/files/RGIE-Annexe-Livre-1-Installations-a-basse-tenstion-et-a-tres-basse-tension-2026.pdf#page=263).

*The equipment, scope, available capacity and building requirements must be assessed for each project. This page is not a co-owners’ approval or an inspection.*
