# Structured Cabling

## Type of cable and item

| Type            | Typical Use            |
| --------------- | ---------------------- |
| Copper Cable    | Cat 5 to 8 / DAC       |
| Fiber           | Multimode / Singlemode |
| Fiber connector | LC / SC / MPO / MTP    |
| Connector       | RJ45 / RJ11            |
| Transceiver     | SFP / SFP+ / QSFP+     |
| Power cable     | C13/14 / C19/20        |
| Labeling system |                        |

## Copper cable categories

| Type                            | Typical Use                                                                                      |
| ------------------------------- | ------------------------------------------------------------------------------------------------ |
| Coax                            | Less use now / use in `CCTV` or `DOCSIS` device                                                  |
| Twisted Pair (Cat5e-Cat8)       | Main category of Ethernet copper cable, classified by speed rating                               |
|                                 | Minize the effect of Crosstalk/EMI                                                               |
| Twinax (DAC internal structure) | Short-distance high-speed connections (within a rack) — the physical structure inside DAC cables |
|                                 |                                                                                                  |
| Cable design (Shielding Type)   |                                                                                                  |
| Unshielded (UTP)                | No shielding, low cost, typical office environments                                              |
| Shielded (STP)                  | Each pair individually shielded, protects against EMI/RFI                                        |
| Foiled (FTP / F/UTP)            | Overall foil wrap around all pairs                                                               |
| Screened + Shielded (S/FTP)     | Overall shield + individually shielded pairs, highest level of protection                        |

### Stranded / Solid cable

| Type     | Typical Use                                                          |
| -------- | -------------------------------------------------------------------- |
| Stranded | many thin copper strands twisted together                            |
|          | Conductivity - slightly worse                                        |
|          | More flexible - can bend                                             |
|          | Fatigue resistance - Good                                            |
|          | Use in `Patch cables` + RJ45                                         |
|          | Usually slightly more expensive                                      |
|          |                                                                      |
|          |                                                                      |
| Solid    | Single, continuous piece of copper wire                              |
|          | Conductivity - better / lower signal attenuation                     |
|          | Stiffer, more brittle                                                |
|          | Fatigue resistance - Poor                                            |
|          | In-wall / horizontal cabling (fixed, doesn't move) + punch-down tool |
|          | Usually cheaper                                                      |

## Fiber

| Type                                  | Typical Use                                                                                                  |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Multimode (MMF)                       | Short range, lower module cost — common inside the data center (server-to-ToR, ToR-to-Spine)                 |
| Singlemode (SMF)                      | Long range, higher module cost — inter-building, inter-datacenter, core backbone                             |
|                                       |                                                                                                              |
| **Multimode Sub-types (OM Rating)**   |                                                                                                              |
| OM3                                   | 10G up to 300m, 40/100G up to 100m                                                                           |
| OM4                                   | 10G up to 400m, 40/100G up to 150m — most common in modern data centers                                      |
| OM5                                   | Wideband multimode, supports SWDM (multiple wavelengths on one fiber), extends 100G+ reach slightly over OM4 |
|                                       |                                                                                                              |
| **Singlemode Sub-types (OS Rating)**  |                                                                                                              |
| OS1                                   | Older indoor-rated singlemode, shorter reach                                                                 |
| OS2                                   | Standard for outdoor/long-haul, supports km-range distances (used for inter-DC, WAN)                         |
|                                       |                                                                                                              |
| **Fiber Structure (physical layers)** |                                                                                                              |
| Core                                  | Glass center where light travels — diameter determines MMF (50/62.5µm) vs SMF (~9µm)                         |
| Cladding                              | Surrounds the core, reflects light back inward via total internal reflection                                 |
| Coating/Buffer                        | Protective layer around cladding, protects fiber from moisture/physical damage                               |
| Strength Member (Aramid yarn/Kevlar)  | Adds tensile strength, prevents stretching/breakage during install                                           |
| Outer Jacket                          | Color-coded by type (orange=OM1/OM2, aqua=OM3/OM4, lime=OM5, yellow=SMF)                                     |
|                                       |                                                                                                              |
| **Fiber Connector Types**             |                                                                                                              |
| LC                                    | Small form-factor, most common in data centers (duplex LC for most transceivers)                             |
| SC                                    | Larger, older standard, less common now                                                                      |
| MPO/MTP                               | Multi-fiber connector (8/12/24 strands), used for high-density trunk cabling and parallel optics (40G/100G+) |
|                                       |                                                                                                              |
| **Cable Construction Types**          |                                                                                                              |
| Tight-Buffered                        | Fiber coating directly bonded, common indoors, easier to terminate                                           |
| Loose-Tube                            | Fiber floats in a protective gel-filled tube, common outdoors, better temperature/moisture resistance        |
|                                       |                                                                                                              |
| **Polish Type (connector end-face)**  |                                                                                                              |
| PC (Physical Contact)                 | Standard polish, general use                                                                                 |
| UPC (Ultra Physical Contact)          | Better return loss, common in data centers (blue connector)                                                  |
| APC (Angled Physical Contact)         | Angled 8°, lowest reflection, used in high-precision/long-haul links (green connector)                       |

## Connector

| Type | Typical Use                              |
| ---- | ---------------------------------------- |
| RJ45 | 8P8C / T-568A / T-568B / 10GB            |
| RJ11 | 6P4C / Tel line / not use in data center |

## Ethernet

| Type     | Typical Use                                                |
| -------- | ---------------------------------------------------------- |
| Ethernet | Collection of network protocols and standards / IEEE 802.3 |
|          | 1 bytes = 8 bits                                           |

### IEE Standard

| IEEE Standard    | Speed        | Common Name                 | Medium                                |
| ---------------- | ------------ | --------------------------- | ------------------------------------- |
| 802.3i           | 10 Mbps      | 10BASE-T                    | Cat3 copper                           |
| 802.3u           | 100 Mbps     | 100BASE-TX                  | Cat5 copper                           |
| 802.3z / 802.3ab | 1 Gbps       | 1000BASE-T / 1000BASE-SX/LX | Cat5e copper / fiber                  |
| 802.3an          | 10 Gbps      | 10GBASE-T                   | Cat6a copper                          |
| 802.3ae          | 10 Gbps      | 10GBASE-SR/LR               | Fiber                                 |
| 802.3by          | 25 Gbps      | 25GBASE-T/SR                | Cat8 / fiber                          |
| 802.3ba          | 40/100 Gbps  | 40GBASE / 100GBASE          | Fiber (QSFP+/QSFP28)                  |
| 802.3bs          | 200/400 Gbps | 200GBASE / 400GBASE         | Fiber (QSFP-DD/OSFP)                  |
| 802.3df (new)    | 800 Gbps     | 800GBASE                    | Fiber (next-gen data center standard) |

```
IEEE 802.3 (standards body/series)
    ↓ defines
Speed + naming convention (10GBASE-T, 100GBASE-SR4...)
    ↓ determines
What cable to use (Cat6a / MMF / SMF)
    ↓ determines
What connector to use (RJ45 / LC / MPO)
    ↓ determines
What transceiver to use (SFP+ / QSFP28)
```

### What is EMI/Crosstalk

| Type                  | Typical Use                                                                                                                              |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Electromagnetic waves | Only affect conductor material + Electrical signal / fiber not affect                                                                    |
| Shielding             | Aluminum / Braided Copper Shield / Enclose devices or cables in metal casing or film to block emission                                   |
| Filters               | Install noise filters on power or signal lines                                                                                           |
|                       |                                                                                                                                          |
| Crosstalk             | Parallel wire/ one wire will disorting the singnal on that second wire                                                                   |
| Twisted               | Common mode noise / differential (balanced) signaling / making noise appear equally on both wires, then canceling it out at the receiver |

### Structured Cabling Hierarchy

| Segment            | Connects                                      | Cable Type                             | Notes                                                       |
| ------------------ | --------------------------------------------- | -------------------------------------- | ----------------------------------------------------------- |
| Backbone Cabling   | Entrance Room → MDA → HDA                     | Fiber (OM4 multimode / OS2 singlemode) | Long-distance, high-bandwidth core links                    |
| Horizontal Cabling | HDA → EDA (rack)                              | Copper (Cat6A/Cat8) or Fiber           | `≤100m` distance limit for copper                           |
| Equipment Cabling  | EDA → Server / Storage / Switch (patch cords) | Copper (Cat6A) or DAC/AOC              | Short patch cords inside the rack                           |
| Cross-connect      | MDA / HDA patch panels                        | Fiber or Copper patch cords            | Allows flexible re-patching without disturbing the backbone |

| Type                               | Typical Use                                                                                                                        |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Entrance Room                      | Where external carrier/ISP lines enter the building; demarcation point between outside plant and internal cabling                  |
| Main Distribution Area (MDA)       | Core hub of the data center; houses core routers/switches, main cross-connect, often co-located with or near the Entrance Room     |
| Horizontal Distribution Area (HDA) | Serves as the distribution point for a group of racks (a row or zone); houses horizontal cross-connects and ToR/row-level switches |
| Equipment Distribution Area (EDA)  | The actual server racks — where servers, storage, and switches are physically installed and cabled                                 |

```
[External network]
     │
Entrance Room
     │  ← Backbone Cabling (Fiber)
    MDA ────[Cross-connect: Patch Panel]
     │  ← Backbone Cabling (Fiber)
    HDA ────[Cross-connect: Patch Panel]
     │  ← Horizontal Cabling (Copper ≤100m or Fiber)
    EDA (Rack)
     │  ← Equipment Cabling (Short patch cords/DAC/AOC)
[Servers/Switches/Storage devices]
```

### Typical Connections

| Link                                  | Recommended Cable                                    | Reason                                                                 |
| ------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------------------------- |
| Server NIC → ToR (Top-of-Rack) switch | Copper Cat6A, or `DAC` (Direct Attach Copper)        | Short in-rack run, low cost, low latency                               |
| ToR switch → Aggregation/Spine switch | Fiber (multimode for `<100m`, singlemode for longer) | Higher bandwidth (25/40/100GbE) over longer distances                  |
| Spine switch → Core/Entrance Room     | Singlemode fiber (OS2)                               | Long-haul, carrier handoff, highest bandwidth                          |
| Storage array → SAN switch            | Fiber (Fibre Channel) or Cat6A (iSCSI)               | Fibre Channel favored for low-latency, high-throughput storage traffic |
| PDU → Rack                            | Power whip / busway (not data)                       | Power delivery, routed separately from data cabling                    |

```
[Entrance Room] ←── Singlemode Fiber ──→ [Core/Spine]
                                              │
                                    Fiber (<100m multimode, longer singlemode)
                                              │
                                         [ToR Switch]
                                              │
                              ┌───────────────┼───────────────┐
                   Cat6a/DAC  │                               │  Fiber (FC) or Cat6a (iSCSI)
                              │                               │
                        [Server NIC]                    [SAN Switch]
                                                              │
                                                        [Storage Array]

[PDU] ──power whip/busway──→ [Rack] (independent of the data cabling above)

[Server]                          ← bottom tier
    │  Uplink (this segment is usually just called the NIC connection)
[ToR Switch]
    │  ← ToR's Uplink
[Spine / Aggregation Switch]
    │  ← Spine/Agg's Uplink
[Core Router]
    │  ← Core Router's Uplink
[External Network / Entrance Room]

```

### Bandwidth / Throughput

| Item         | Description                                                       |
| ------------ | ----------------------------------------------------------------- |
| Bandwidth    | meaning how many oscillations (repeating cycles) occur per second |
| 1 Hz         | 1 oscillation per second                                          |
| 100 Hz       | 100 oscillations per second                                       |
| 1,000,000 Hz | 1,000,000 oscillations per second = 1 MHz                         |
| Higher MHz   | Enables higher theoretical data transmission speed                |
| Throughput   | actual, measured data rate achieved in transfer                   |

```
How Bandwidth look like

Voltage
  ↑
  │╱╲    ╱╲    ╱╲    ╱╲
  │  ╲  ╱  ╲  ╱  ╲  ╱  ╲
  └───────────────────────→ time
```

## Modulation

| Item                                  | Description                                                                                          |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Carrier wave                          | Stable, fixed-frequency, high-frequency wave that carries no information on its own                  |
| PSK (Phase Shift Keying)              | Uses only phase shifts (a digital version of PM) to represent bit patterns                           |
| QAM (Quadrature Amplitude Modulation) | Combines BOTH amplitude AND phase variation simultaneously, allowing far more distinct signal states |
