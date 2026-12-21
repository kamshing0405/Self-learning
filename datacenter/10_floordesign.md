# Floor Design

> Part of **Infrastructure (DCEO)** · Related: [Data Center Cooling](/datacenter/04.01_Coolingconcept), [Rack Design](/datacenter/09_rackdesign), [Ceiling Design](/datacenter/11_ceilingdesign), [Grounding Design](/datacenter/12_Groundingdesign), [Fire Protection](/datacenter/13_Fireprotection)

The floor of a data hall does three jobs: it **carries the weight** of racks and equipment, it shapes the **airflow** that cools them, and its grid gives every rack an **address**. There are two main approaches: a **raised floor** or a solid **slab floor**.

<img style="border-radius: 25px;" src="/image/data_center_floor.png" alt="Data center floor airflow">

## Airflow on a raised floor

| Step | What happens |
|---|---|
| **1. Supply** | The CRAH blows cold air into the **under-floor plenum** (the space under the tiles) |
| **2. Cold aisle** | Cold air rises through **perforated tiles** in front of the racks |
| **3. Containment** | Doors and roof panels keep the cold air in the aisle, so it can only go through the racks, front to back |
| **4. Exhaust** | Hot air leaves the back of the racks into the hot aisle and rises to **return grilles** in the ceiling |
| **5. Return** | Hot air travels back through the **ceiling plenum** to the CRAH to be cooled again |

## Raised floor vs slab floor

<img style="border-radius: 25px;" src="/image/flooring.jpeg" alt="Raised floor tiles and pedestals">

| | Raised floor | Slab floor (slab-on-grade) |
|---|---|---|
| Structure | Tiles on adjustable pedestals above the concrete slab | Racks stand directly on the concrete slab |
| Cooling | Cold air through the under-floor plenum and perforated tiles | Cold air from the side or above; usually **hot aisle containment** |
| Cabling and power | Under the floor, overhead, or both | **Overhead** only (cable trays, busways) |
| Weight | Limited by tile and pedestal ratings | Very high: the slab carries the load |
| Cost and build time | Higher | Lower and faster |
| Flexibility | Move perforated tiles to change airflow | Airflow set by containment and cooling layout |
| Risks | Air leaks, under-floor clutter, blocked airflow, harder to inspect | Overhead congestion; liquid cooling pipes run overhead too |

::: tip Hyperscale trend
Most new **hyperscale** data halls are built on **slab floors** with overhead power, overhead cabling and hot aisle containment. Raised floors are still common in enterprise and colocation sites, and in older halls. Be ready to talk about both.
:::

## Raised floor components

| Item | Design points |
|---|---|
| **Tiles** | Standard **600 × 600 mm** (24 × 24 in in the US), on adjustable **pedestals** with **stringers** connecting them |
| **Under-floor height** | Commonly **30–90 cm**. Taller gives better airflow but costs more; 45–60 cm or more is typical when the floor is used for cooling |
| **Perforated tiles** | Only in the **cold aisle**, in front of racks. Airflow is set by the **open area**, e.g. **25%** (perforated) or **56%** (grate) |
| **Cutout tiles** | Openings for cables, sealed with **brush grommets** or seal pads |
| **Anti-static surface** | Conductive or static-dissipative tiles, **bonded** to the grounding system |
| **Under-floor layout** | Airflow comes first. Power, network and chilled water run in separate **layers** or zones so they don't block air |
| **Leak detection** | Sensing cable under the floor near CRAHs and chilled water pipes |

## Floor loading

Floor tiles and the slab are rated in several different ways. Know the difference:

| Load type | Meaning | Example |
|---|---|---|
| **Concentrated (point) load** | Weight a tile can take on a **small area** (tested on about 25 × 25 mm) without bending too far | A rack leveling foot |
| **Uniform (distributed) load** | Weight spread evenly over the whole area, in kN/m² or kPa | Rows of racks over the slab |
| **Rolling (dynamic) load** | Weight a tile can take as a **wheel rolls across it** | A pallet jack or a rack on its casters |
| **Ultimate load** | Load at which the tile actually **fails** | Safety margin |

- **8.9 kN** (about **900 kg**, 2,000 lbf) is a common concentrated load rating quoted for data center tiles from TIA-942. It is per **point**, not per rack.
- A rack's weight is split over its **four feet or casters**. A 1,200 kg rack puts about **300 kg on each**.
- TIA-942 also gives slab loading: a minimum of about **7.2 kPa** (150 lbf/ft²), with **12 kPa** (250 lbf/ft²) recommended.

::: warning Moving heavy equipment
Rolling loads are often the **weakest** rating. When moving a loaded rack or a heavy pallet across a raised floor, lay **hardboard or plywood** to spread the load, follow the approved route, and never take a pallet jack over perforated tiles.
:::

## Rack layout

- **Hot aisle / cold aisle**: rack fronts face each other across the **cold aisle**; rack backs face each other across the **hot aisle**.
- **Aisle widths**: a cold aisle is usually **2 tiles (about 1.2 m)**, so a perforated tile sits in front of every rack. TIA-942 gives at least **1 m** clearance in front of racks (1.2 m recommended) and at least **0.6 m** behind (1 m recommended).
- **End of row**: leave room to bring equipment in, and keep **escape routes** clear.

### Containment

| | Cold aisle containment (CAC) | Hot aisle containment (HAC) |
|---|---|---|
| What's enclosed | The cold aisle | The hot aisle |
| Rest of the room | Hot | Cool: comfortable for people |
| Works with | Raised floor (cold air comes up into the aisle) | Slab floor or raised floor; ducts hot air to the ceiling or directly back to coolers |
| Note | Easier to retrofit into an existing raised-floor room | Common in hyperscale builds; the enclosed hot aisle can be **very hot** to work in |

## Grid coordinates

The floor tiles form a **grid**: letters along one wall, numbers along the other. A rack's location is the tile under its **front-left corner**, for example **AJ-05**.

```
      01   02   03   04   05   06
 AH  [  ] [  ] [  ] [  ] [  ] [  ]
 AJ  [  ] [  ] [  ] [  ] [R ] [  ]   ← rack at AJ-05
 AK  [  ] [  ] [  ] [  ] [  ] [  ]
```

Tickets, cabling records and DCIM use these coordinates (often with room, row and rack number too), so you can find a rack without guessing. See [Rack Design](/datacenter/09_rackdesign) for rack numbering and labels.

## Airflow problems to look for

| Problem | Cause | Fix |
|---|---|---|
| **Bypass airflow** | Cold air returns to the cooler **without passing through equipment** | Seal cable cutouts, remove perforated tiles from wrong places |
| **Recirculation** | Hot exhaust loops back to the **front** of racks | Install **blanking panels**, close gaps between racks, fix containment doors |
| **Perforated tile in the hot aisle** | Tiles moved during work | Put tiles back where the airflow plan says |
| **Under-floor blockage** | Abandoned cables, boxes, stored items | Remove old cables, keep the plenum clear |
| **Missing tiles** | Tiles left open after work | Replace every tile when the job is done |

## Working with floor tiles

::: warning Lifting tiles safely
- Use a proper **tile lifter** (suction cups). Never lever tiles up with tools.
- Lift only what you need. Removing **several adjacent tiles** weakens the floor grid and lets a lot of cold air escape.
- **Barrier off** the open area with cones or a sign; an open tile is a fall hazard.
- Check for **cables, pipes and leak detection** before you put anything down there.
- Put tiles back **the right way round** (perforated tiles in the right place) as soon as you finish.
:::

## Under-floor risks

- **Water**: chilled water pipes and CRAH condensate drains run under the floor. **Leak detection cable** raises an alarm; respond fast.
- **Zinc whiskers**: tiny metal filaments that grow from some older **zinc-electroplated** tiles and pedestals. Disturbed by work, they get blown into equipment and cause short circuits.
- **Dust and debris**: under-floor spaces need periodic professional cleaning; dust is drawn straight into servers.
- **Fire**: under-floor detection (smoke detectors or VESDA pipes) covers the void. See [Fire Protection](/datacenter/13_Fireprotection).

## Seismic design

In earthquake zones (Japan, Taiwan, US West Coast), floors and racks need extra protection:

- **Braced pedestals** under raised floors
- Racks **anchored** to the slab, or to a steel frame below the raised floor
- **Seismic isolation platforms** under critical racks in high-risk areas
- Overhead trays and busways braced so they can't swing

Hong Kong has low seismic risk, but Japanese and Taiwanese sites design for it carefully.

## Heavy equipment path

A rack's route runs from the **loading dock** → **ramp or lift** → **corridors** → **data hall door** → **position**. Every step needs enough **load rating, width and height**. Doors and lifts usually need at least **2.4 m** (8 ft) of clear height for tall racks on pallets.

## DCO perspective

::: tip On shift
- Find racks by **grid coordinates**, and confirm with the rack label before working.
- On walk-throughs, look for **missing or misplaced tiles**, perforated tiles in the hot aisle, unsealed cutouts and missing blanking panels.
- When you lift tiles, use a tile lifter, barrier the area and replace every tile afterwards.
- Respond to **leak detection** alarms immediately; water under a raised floor near live power is a serious risk.
- Move heavy equipment only on the approved route, with floor protection.
:::

## Quick check

1. A tile is rated for an 8.9 kN concentrated load. Can it take a 1,500 kg rack?
2. Why do perforated tiles go only in the cold aisle?
3. What is the difference between bypass airflow and recirculation?
4. Why do many hyperscale sites use slab floors?
5. What is the risk of lifting many adjacent floor tiles at once?
6. Where is the rack at grid position AJ-05?

::: details Answers
1. Probably, if the weight is spread over **four feet** (about 375 kg each), which is under 8.9 kN (~900 kg) per point. But check the **rolling load** rating when moving it, and the **uniform load** rating for the whole area.
2. Rack **intakes** are at the front, in the cold aisle. A perforated tile in the hot aisle wastes cold air and mixes it with exhaust.
3. **Bypass**: cold air goes back to the cooler without cooling any equipment. **Recirculation**: hot exhaust gets pulled back into rack intakes.
4. Higher load capacity, lower cost, faster build, no under-floor clutter; cooling and cabling go overhead with hot aisle containment.
5. The floor grid loses **structural stability**, and a lot of **cold air escapes**, starving nearby racks. Open tiles are also a fall hazard.
6. Its **front-left corner** sits on the tile in row **AJ**, column **05**.
:::

::: info 📝 My notes

:::
