---
title: "Electrical supplies in Belgium: 230 V single-phase, 3×230 V or 3×400 V + N"
description: "Compare Belgian domestic supplies: 230 V single-phase, 3×230 V without neutral, and 3×400 V + N, including typical uses and capacity at 25 A."
---
# Single-phase or three-phase? Four connection configurations in Belgium

:::tip[Quick answer]
A **230 V single-phase** supply can be **phase–neutral** or **phase–phase**: the nominal voltage and capacity formula are the same, but only one has a neutral. **3 × 230 V** brings three phases but no neutral to the service point. **3 × 400 V + N** brings three phases and a neutral; a compatible 230 V appliance is then supplied between one phase and neutral. Before changing the supply, check what the distribution operator offers at your address and what the equipment instructions allow.
:::

[Return to nominal supply voltages in Book 1, § 1.4.1](/docs/guide-rgie/partie-1-prescriptions-generales#raccordements-belges).

<span id="comparer-raccordements" className="library-jump-target" />

## Compare voltages and practical uses

| Connection | Nominal voltage and neutral | Benefit | What to check |
| --- | --- | --- | --- |
| **230 V single-phase, phase–neutral** | **230 V between phase and neutral**. A neutral is supplied. | Suitable for ordinary loads and compatible 230 V equipment requiring a neutral, subject to circuit limits. | A single phase is available to the customer. Check headroom when large loads run together. |
| **230 V single-phase, phase–phase** (also shown as 2 × 230 V) | **230 V between two phases**, with no neutral supplied to the customer. It is still a **single-phase** supply. | Many 230 V appliances work phase-to-phase if the manufacturer permits it. | Some equipment needs a neutral. The same nominal voltage does not establish compatibility. |
| **3 × 230 V three-phase**, no neutral | **230 V between phases**; no neutral is delivered at the service point. | Greater aggregate capacity than single-phase at the same connection current; an existing compatible installation can stay in use. | Some equipment needs 400 V and/or a neutral. For EV charging, check the car’s onboard charger too; the label “three-phase” alone does not establish compatibility. |
| **3 × 400 V + N three-phase** | **400 V between phases** and **230 V between any phase and neutral**. | Greater aggregate capacity at the same current and more options for compatible 400 V or neutral-dependent equipment. | Not available at every address. The installation must be suitable and the loads properly distributed. Conversion of an existing switchboard is not merely a meter swap. |

## How much capacity at 25 A?

**Apparent supply capacity** is expressed in **kVA**. Single-phase: `S = U × I`. For balanced three-phase loads: `S = √3 × line-to-line voltage × current per phase`.

| Same connection current: 25 A | Illustrative calculation | Apparent capacity |
| --- | --- | --- |
| 230 V single-phase (both variants) | 230 × 25 | **5.75 kVA** |
| 3 × 230 V three-phase | √3 × 230 × 25 | **9.96 kVA** |
| 3 × 400 V + N three-phase | √3 × 400 × 25 | **17.32 kVA** |

A single-phase appliance cannot draw the combined capacity of all three phases. On a **3 × 400 V + N, 25 A** supply, a single-phase 230 V appliance has at most **5.75 kVA on its phase in theory**, before allowing for other loads, its own circuit and equipment limits. Another load on that phase reduces the remaining capacity even if the other phases are lightly loaded. **kVA and kW are not interchangeable**: the numbers coincide only when the power factor is 1.

:::note[Why I may see 240 V]
**230 V** is the nominal value and actual voltage may vary. A one-off **240 V** reading does not identify a different connection type, change a socket’s current rating or establish what connection capacity to use when selecting equipment.
:::

<span id="choisir-raccordement" className="library-jump-target" />

## Which connection should you consider?

- **A typical home or smaller project:** if the existing supply has enough headroom and the equipment is compatible, keeping it is often the simplest option. Before an upgrade, check concurrent loads and whether load management would help.
- **Existing 3 × 230 V:** keep it if it meets your needs and equipment requirements. Before buying a charge point, heat pump or inverter, check which supply configurations the manufacturer explicitly supports for that model; for charging, check the vehicle too.
- **New installation or several major planned loads:** when your distribution operator offers **3 × 400 V + N** at the address, it is the first option to assess. Compare the cost of connection, possible changes to the switchboard and appliances, available current and your actual needs. It is not mandatory and does not guarantee savings.

Identify your distribution operator via your bill or EAN, and ask them to confirm the connection type, available current and upgrade options at the service point. Check your electrical records and equipment instructions **without opening the switchboard or a sealed enclosure to identify the supply**.

## Will 3 × 230 V disappear?

Belgian network operators do not follow a single national timetable. The **final ORES 2026–2030 plan** describes targeted conversion to 400 V and says ORES no longer builds new 230 V three-phase distribution circuits. It does not ban service connections to existing circuits or announce a date for your street. The **Sibelga 2027–2031 plan** prioritises 3 × 400 V + N for new networks and some renewals or reinforcement; 230 V replacements remain possible in certain cases. **Fluvius** offers an address-based voltage check and distinguishes voltage conversion from increasing capacity.

A 400 V **distribution network** does not mean every home becomes three-phase: phase–neutral single-phase remains possible where offered. Ask what is available or planned at your address before modifying a switchboard based on an assumed date.

## When does three-phase EV charging help?

On **3 × 400 V + N**, **11 kW** is approximately **16 A per phase** if the vehicle, charger, circuit and supply capacity all support it. Charging current is spread across the three phases instead of being concentrated on one. Your switchboard is not automatically balanced: an oven and a heat pump can already load one phase harder, and load management needs to consider the spare capacity of each phase. On **3 × 230 V**, check charger and vehicle compatibility. A **400 V + N** requirement is not interchangeable with 230 V between phases. Do not pay for conversion just to reach 11 kW if slower charging meets your needs.

## Related BATIVOLT guidance

For a practical project, see [Single-phase or three-phase in Belgium: which supply should you choose?](https://www.bativolt.com/en/post/electricity-connection-belgium-single-three-phase-230-400-v).

- [Supply voltage and installation characteristics, Book 1 § 1.4.1](/docs/guide-rgie/partie-1-prescriptions-generales#raccordements-belges).
- [Dedicated circuits and cable sizing, § 5.2.1.2](/docs/guide-rgie/partie-5-choix-mise-en-oeuvre#circuits-dedies-appareils).
- [Charging-point requirements, chapter 7.22](/docs/guide-rgie/partie-7-regles-installations-emplacements#chapter-722-power-supply-for-electric-road-vehicles) and [practical vehicle and charger examples on 3 × 230 V](https://www.bativolt.com/en/post/ev-charging-3x230-v-without-neutral-belgium).

## Sources for verification

- [ORES: identifying the connection type and available power (FR)](https://www.ores.be/particulier/reconnaitre-informations-techniques/).
- [Sibelga: electrical capacity, single-phase and three-phase (FR)](https://www.sibelga.be/fr/raccordements-compteurs/mon-raccordement/puissance-electrique).
- [Fluvius: connection availability and changes (NL)](https://www.fluvius.be/nl/veelgestelde-vragen/veelgestelde-vragen-over-aansluitingen).
- [FPS Economy: Belgian General Regulations for Electrical Installations, Book 1 (FR)](https://economie.fgov.be/fr/publications/reglement-general-sur-les).
- [ORES: final 2026–2030 plan, § 6.2.4 and § 6.2.6.3.2.1 (FR)](https://media.ores.be/ores-cms/nuuppfty/ores-pa-electricit%C3%A9-26-30-vdef.pdf#page=49).
- [Sibelga: 2027–2031 electricity network plan, pp. 5–6 (FR)](https://www.sibelga.be/asset/file/07df8deb-ddca-4100-96d8-70fd5525bb2c#page=5).
- [Fluvius: selecting a connection for an EV charge point (NL)](https://www.fluvius.be/nl/blog/elektrisch-rijden/aanpassing-aansluiting-plaatsen-laadpaal).

*Educational guide to Belgian low-voltage domestic connections. It is not permission to connect or convert an installation and does not replace the operator’s requirements, equipment instructions or any applicable inspection.*
