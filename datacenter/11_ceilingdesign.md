# Ceiling Design

> Part of **Infrastructure (DCEO)** · Related: [Floor Design](/datacenter/10_floordesign), [Data Center Cooling](/datacenter/04.01_Coolingconcept), [Fire Protection](/datacenter/13_Fireprotection), [Lighting](/datacenter/light)

The space above the racks is as busy as the floor below. It carries the **hot air return**, the main **power and network** routes, **fire protection**, **lighting** and **sensors**, all without getting in each other's way. On slab-floor sites, almost everything runs overhead.

## What lives in the ceiling

| Item | Design points |
|---|---|
| **Ceiling plenum** | The space above a suspended ceiling, used as the **hot air return** path back to the CRAHs |
| **Return grilles** | Placed **above the hot aisle**, so hot air has the shortest path out |
| **Cable trays and ladder racks** | Main network and power routes run overhead, keeping the under-floor space clear for air |
| **Busways** | Overhead power rails with tap-off boxes that drop power to each rack |
| **Fire protection** | Smoke detectors in the room and the ceiling void; gas suppression nozzles and piping; pre-action sprinkler pipes |
| **Lighting** | LED, usually with occupancy sensors; placed over the aisles so containment doesn't block the light |
| **Sensors** | Temperature, humidity, smoke and leak detection |
| **Clear height** | Typically **3–4 m or more**; high-density rooms need more height for hot air to rise and for overhead services |

## Open ceiling (structural ceiling grid)

<img style="border-radius: 25px;" src="/image/Structuredeck.jpg" alt="Structural ceiling grid">

Many modern halls have no suspended ceiling tiles. Instead, a **structural ceiling grid** hangs from the building structure.

- Made of **extruded aluminium** or **heavy-gauge steel**.
- **Integrated support (strut)**: the grid members have a continuous **T-slot**, so cable trays, fiber runners and power busways can be **bolted on anywhere**, with no drilling and no dust.
- **Optional panels**: white panels can be added to create a return **plenum**, so hot air is drawn into this "attic" space and back to the cooling units.

| | Open ceiling | Suspended ceiling with plenum |
|---|---|---|
| Access to services | Easy, everything visible | Need to lift tiles |
| Hot air return | Rises freely to high-level returns | Ducted through the plenum |
| Changes | Bolt new trays to the grid | Harder; tiles and hangers in the way |
| Dust | Less: no tiles to disturb | Lifting tiles can drop dust |

## Top containment ceiling

<img style="border-radius: 25px;" src="/image/TopContainmentCeiling.webp" alt="Top containment ceiling">

Containment roofs sit **on top of the rack rows** to close off an aisle. In high-end data centers they're usually **tempered glass** or **transparent polycarbonate** in aluminium frames, so light still passes through.

<img style="border-radius: 25px;" src="/image/airflow.jpg" alt="Separated hot and cold air streams">

- **Energy efficiency**: separating the hot and cold air streams lets the site run **higher supply air temperatures**, which cuts chiller load and saves a lot of energy.
- **Fire safety**: containment roofs must not block sprinklers or gas. Common designs use panels that **drop or open** when the fire system activates, or put sprinkler and gas nozzles **inside** the contained aisle.

::: warning Coordinate everything overhead
Trays, busways, lighting, containment, sprinkler pipes and gas nozzles all compete for the same space. Poor coordination leaves **lights blocked** by trays or **sprinklers blocked** by containment roofs.
:::

## DCO perspective

::: tip On shift
- Know which **tray** carries which cables (power and data are kept separate) before you add or remove anything.
- Don't overload trays or rest tools and parts on them.
- Use a proper **ladder or platform** for overhead work, and follow the site's work-at-height rules.
- Report **missing ceiling tiles**, open containment panels and anything blocking a sprinkler head or detector.
:::

::: info 📝 My notes

:::
