---
title: "Home Wi-Fi in Belgium: signal, mesh, Ethernet and powerline"
description: "Diagnose weak Wi-Fi, compare repeaters, mesh, Ethernet and powerline, and measure network performance before and after work."
---

# Home Wi-Fi in Belgium: signal, mesh, Ethernet and powerline

A phone can show full Wi-Fi bars and still have slow Internet. **Wi-Fi signal describes the local radio link; Internet throughput depends on the entire path**, including your subscription, modem, the link between access points (backhaul) and the remote server. Measure those links separately before buying equipment.

A strong signal between the phone and the satellite does not prove that the satellite has a strong link back to the network.

## 2.4 GHz, 5 GHz and Wi-Fi 6 {#bandes}

| Technology | Typical advantage | Limitation |
| --- | --- | --- |
| 2.4 GHz | Often penetrates some obstacles better | Crowded band, lower potential speed |
| 5 GHz | Higher potential speed at short range | More affected by walls and distance |
| Wi-Fi 6 (802.11ax) | More efficient handling of multiple compatible devices | Does not guarantee coverage or Internet speed |

Deco X50 is an example of a dual-band AX3000 Wi-Fi 6 mesh. Its advertised PHY rates are 574 Mbps on 2.4 GHz and 2,402 Mbps on 5 GHz with compatible equipment and settings. The commercial aggregate is neither one phone's throughput nor the subscription speed. Gigabit Ethernet ports likewise do not guarantee that level of useful throughput.

## Repeater, mesh or Ethernet cable? {#choisir}

| Option | When to consider it | Pitfall |
| --- | --- | --- |
| Wi-Fi repeater | One isolated area with a strong upstream signal | Repeating an already weak link; sometimes a separate network |
| Wireless mesh | Several rooms and flexible placement | Nodes too far apart; backhaul and clients share radio resources |
| Mesh with Ethernet | Existing RJ45 or accessible cable route | Observe router or access-point mode topology |
| Powerline (PLC) | Radio difficult, network cabling impractical | Variable performance due to wiring and interference |

Mesh coordinates several nodes, typically under one network name. Roaming also depends on the client device; uninterrupted transitions are not guaranteed.

## Connect the mesh correctly {#topologie}

Connect the main Deco to the provider's modem or router via Ethernet. In router mode, wired satellites belong downstream of the main Deco, directly or through a switch on its LAN. In access-point mode, the existing router keeps its role and wiring options are more flexible. Avoid cascading two routers without considering double NAT.

Every X50 satellite needs mains power; its backhaul can be Wi-Fi or Ethernet. **The wall socket powers the X50, but it does not carry its network data.** The PX50 also supports G.hn powerline backhaul. Not all powerline adapters are compatible; phases, circuits, cable lengths, filters and interfering appliances can reduce or prevent the link. For PX50, use a wall socket rather than a power strip as the manufacturer recommends, then verify the actual link. Never alter electrical protective devices to improve powerline. Deco powerline units cannot pair over PLC with standalone powerline adapters, even using the same protocol.

![Conceptual diagram: modem connected by Ethernet to the main node, then satellites by radio or Ethernet. The 230 V socket powers the nodes. PX50 powerline is a different technology.](/img/wifi-mesh-principle-en.svg)

## Placement and before/after measurements {#mesures}

1. Measure download, upload and latency on a computer connected to the router via Ethernet: this is your Internet reference.
2. Repeat via Wi-Fi in the important rooms, with the same device, test server and comparable conditions. Record bars or RSSI (dBm, closer to zero means stronger signal), the node and the band if available.
3. Position the satellite in an open area between the previous node and the poorly covered area, where it still receives a good upstream link. Test with doors open and closed and adjust.
4. Repeat the measurements at the same points and test video calls, streaming and moving around. If possible, measure local throughput between a wired and wireless device to distinguish the local network from Internet speed.
5. If backhaul remains unstable, test existing Ethernet or an accessible cable route before considering wall chasing. Mesh can avoid some work, but savings and coverage are not guaranteed.

Illustrative readings: 500 Mbps near the router and 25 in a bedroom suggest investigating the local link; also getting 25 Mbps via Ethernet at the router points first to the modem, upstream network or test. These are not site measurements.

If a provider TV set-top box is present, test the specific service, including live and catch-up TV, rather than assuming compatibility.

## Measurement record to complete {#releves}

Use the same device, points and comparable conditions before and after. Record the server and date.

| Point | Before/after | Node / backhaul | Down/up, latency | Use / observation |
| --- | --- | --- | --- | --- |
| Modem, Ethernet | | | | |
| Corner of L | | | | |
| TV | | | | |
| Other room | | | | |

[Belgian BIPT: measuring fixed Internet speed (FR)](https://www.ibpt.be/utilisateurs/faq/mon-internet-fixe-me-semble-plus-lent-que-promis-2-comment-mesurer-sa-vitesse).


Looking for an Internet subscription instead of a Wi-Fi solution? [Belgian Internet providers and address-level coverage](/fournisseurs-internet-belgique).

## Sources and practical case {#sources}

Manufacturer documentation: [TP-Link Deco X50](https://www.tp-link.com/uk/home-networking/deco/deco-x50/), [Ethernet topology](https://www.tp-link.com/uk/support/faq/1794/), [node placement](https://www.tp-link.com/uk/support/faq/1446/), [Deco PX50 powerline and limitations (FR)](https://www.tp-link.com/fr-be/support/faq/2401/). A [real proposed installation in an L-shaped home, not yet completed](https://www.bativolt.com/en/post/wifi-l-shaped-home-mesh-deco-x50) illustrates the approach without measured outcomes or performance promises. This guide concerns home networking, not Belgian RGIE certification; electrical work on 230 V remains a separate matter. [Return to the planning guide](/parcours-electricite#preparer-travaux).
