# Lighting

> Part of **Infrastructure (DCEO)** · Related: [Fire Protection](/datacenter/13_Fireprotection), [Power Distribution](/datacenter/06.2_PowerDistributionhierarchy), [Data Center Cooling](/datacenter/04.01_Coolingconcept)

Lighting looks like a small topic, but it affects three things in a data center: **safety** (people working on live equipment), **operations** (reading labels, cable colours and status LEDs), and **energy** (every watt of light is also heat the cooling system has to remove).

## Units of light

| Unit | Measures | Shower analogy |
|---|---|---|
| **Lumen (lm)** · 流明 | **Total** light a fixture gives out (luminous flux) | Total water coming out of the shower head |
| **Candela (cd)** · 燭光 | How strong the light is in **one direction** (luminous intensity) | How hard one single jet sprays |
| **Lux (lx)** · 照度 | How much light **lands on a surface** (illuminance) | How much water lands on each m² of floor |

**Illuminance (lx) = Luminous flux (lm) ÷ Area (m²)**

Example: a 5,000 lm fixture spreading its light evenly over 10 m² gives 500 lux. The same fixture in a bigger room gives fewer lux.

::: tip Why standards use lux
What matters is how much light reaches the place where someone works, not how bright the fixture itself is.
:::

## How much light: TIA-942

TIA-942 sets the requirement for the **computer room**:

| Plane | Where it's measured | Minimum |
|---|---|---|
| **Horizontal** | At floor level | **500 lux** |
| **Vertical** | 1 m above the floor | **200 lux** |

Both apply in **cold and hot aisles**.

::: tip For DCO work
The **vertical** figure matters most: it's the light falling on the **front and back of the racks**, where you read labels and plug in cables.
:::

### Other areas (typical design values)

These are common practice, based on general standards such as EN 12464-1, not TIA-942:

| Area | Typical | Why |
|---|---|---|
| Electrical rooms, switchgear | 200–300 lux | Safe visibility when operating and maintaining switchgear |
| Mechanical rooms (chillers, CRAH) | 200 lux | Maintenance access |
| Loading dock, storage | 150–300 lux | Moving and checking equipment |
| Unoccupied computer room | 10–50 lux | Enough for CCTV, minimum energy |

## Light quality

- **Colour temperature**: about **4000–5000 K** (neutral to cool white). Warm light makes colours harder to tell apart.
- **CRI (colour rendering index)**: **≥ 80**. You need to tell **cable colours** (aqua vs green fiber, blue vs green connectors) and **amber vs green LEDs** apart.
- **Glare**: use diffused fixtures so glossy rack doors and screens don't reflect bright spots.

## Fixture placement

- Mount lights **over the aisles**, not over the tops of racks. Light over the aisle falls on the rack faces; light over a rack is blocked by it and by cable trays.
- Coordinate with **cable trays, busways and containment** so nothing casts long shadows.
- Never block **sprinkler heads, gas suppression nozzles or smoke detectors**.
- In **hot/cold aisle containment**, the lights must be inside the contained aisle, because the roof panels or doors block light from outside.

## Why LED

| Benefit | Why it matters in a data center |
|---|---|
| **Low heat** | Less cooling load; lighting is part of the "non-IT" power in **PUE** |
| **Low power** | Direct energy saving |
| **Long life** (50,000 h+) | Fewer replacements, so fewer people working above live equipment |
| **Instant on and dimmable** | Works with occupancy sensors without delay or wear |

## Lighting control

- **Occupancy sensors with zoning**: each aisle or zone lights up only when someone walks in, then dims to the unoccupied level. Data halls are empty most of the time, so this saves a lot.
- **Manual override**: for long jobs that need full light, or when a sensor fails.
- **Integration**: lighting can be linked to the **BMS** and the **access control** system, so a zone lights up when a badge is used at its door.

## Special rooms

Some rooms need fixtures with an **IP rating** (Ingress Protection). Read **IP65** as: the first digit is **dust** protection (6 = dust-tight), the second is **water** (5 = water jets).

| Room | Concern | Fixture |
|---|---|---|
| Generator room | Dust, oil mist, vibration | High IP rating, vibration-resistant |
| Fuel storage | Flammable vapour | Hazardous-area (explosion-proof) rated |
| Battery room, **vented lead-acid (VLA)** | **Hydrogen** released while charging | Often explosion-proof, plus ventilation |
| Battery room, VRLA / lithium-ion | Much less gas; fire risk instead | Usually standard fixtures, with ventilation and detection per code |

::: warning Not every battery room
Whether explosion-proof fixtures are required depends on the **battery type, ventilation and local code**, not on "battery room" alone.
:::

## Emergency lighting

When normal power fails, people must still be able to see and leave safely.

| Type | How it works | Trade-off |
|---|---|---|
| **Self-contained** | Each fixture has its own battery | Simple to install; every battery must be tested and replaced |
| **Central battery** | One battery system feeds all emergency fixtures | Easier to maintain and monitor; needs fire-rated wiring |
| **Generator-backed** | Fed from the standby generator | Generators take seconds to start, so usually combined with batteries |

::: danger Exit signs
**Exit signs** stay lit at all times, and must never be blocked by equipment or stored boxes.
:::

- **Duration**: depends on the code. NFPA 101 requires **90 minutes**; EN 1838 sets a minimum of **1 hour** (BS 5266 often specifies 3 hours). In Hong Kong, follow the **FSD** Codes of Practice.
- **Testing**: typically a short **monthly** function test and an **annual** full-duration test, with results logged.
- Cover escape routes, exits, **fire equipment**, and critical plant such as **switchgear** and **UPS rooms**, where someone may need to work during an outage.

## DCO perspective

::: tip On shift
- Report failed or flickering lights in your walk-through and raise a ticket. A dark aisle is a safety issue.
- If a rack is too dark to work in safely, use a **head torch** and raise it, rather than working by guesswork.
- Check that **emergency lights and exit signs** are on and not blocked by new equipment or stored boxes.
- Don't prop open containment doors or remove panels to "get more light".
:::

## Quick check

1. A 2,000 lm fixture lights 4 m² evenly. What is the illuminance?
2. What does TIA-942 require for horizontal and vertical illuminance in the computer room?
3. Why does lighting affect PUE?
4. Why might a vented lead-acid battery room need explosion-proof fixtures?
5. What does IP65 mean?

::: details Answers
1. 2,000 ÷ 4 = **500 lux**.
2. **500 lux** horizontal (at floor level) and **200 lux** vertical (1 m above the floor), in both cold and hot aisles.
3. Lighting is non-IT power, and its heat adds to the cooling load. Both raise total facility power without raising IT power, so PUE goes up.
4. Vented lead-acid batteries release **hydrogen** while charging. A spark from an ordinary fixture could ignite it.
5. **6** = dust-tight, **5** = protected against water jets.
:::

::: info 📝 My notes

:::
