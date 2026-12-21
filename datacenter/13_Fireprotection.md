# Fire Protection

> Part of **Infrastructure (DCEO)** · Related: [Lighting](/datacenter/light) (emergency lighting), [Power Distribution](/datacenter/06.2_PowerDistributionhierarchy) (EPO, batteries), [Physical Security](/datacenter/08_PhysicalSecurity)

A data center is full of power, cables and batteries, and it runs 24/7, often with few people on site. Fire protection has three goals:

1. **Detect** a fire as early as possible
2. **Alert** occupants and the authorities
3. **Suppress** the fire while limiting damage to equipment and data

The design aim is to catch a problem at the **smouldering** stage, long before there are flames, and to put a fire out **without destroying the equipment** that is still working.

## Fire tetrahedron

The classic **fire triangle** is heat, oxygen and fuel. Modern fire science adds a fourth side, the **chemical chain reaction**, giving the **fire tetrahedron**. Remove any one and the fire goes out.

| Element | How suppression removes it |
|---|---|
| **Heat** | Water and water mist cool the fire; halocarbon agents (FM-200, Novec 1230) absorb heat. Cutting power (EPO, isolation) stops electricity from **keeping the fault hot** |
| **Oxygen** | Inert gases and CO₂ lower the oxygen level |
| **Fuel** | Keep combustibles out (no cardboard or packaging in the hall), close fuel valves on generators and day tanks |
| **Chain reaction** | Chemical agents capture the free radicals that keep burning going: Halon (now banned) strongly, dry chemical powder, and halocarbons to a smaller degree |

::: tip Why this matters
Clean agents like FM-200 and Novec 1230 do **not** work mainly by removing oxygen. They work mostly by **absorbing heat**, with some chemical effect on the chain reaction. That's why they work at concentrations (about 5–9%) that are safe for people to be briefly exposed to.
:::

## Classes of fire

Classes differ by region. US material uses NFPA; UK and EU material uses EN 2.

| Fuel | US (NFPA) | UK / EU (EN 2) |
|---|---|---|
| Ordinary combustibles (paper, wood, plastic, cable insulation) | A | A |
| Flammable liquids | B | B |
| Flammable gases | B | **C** |
| **Energized electrical equipment** | **C** | No class (shown with an electrical symbol) |
| Combustible metals | D | D |
| Cooking oils and fats | K | **F** |

In a data hall, a fire usually **starts as electrical** (a failed PSU, an overheated cable) and then burns **Class A** material such as cable insulation and plastics.

## Stages of fire

```
 Incipient ──► Smouldering / visible smoke ──► Flaming ──► Intense heat
 (overheating,     (smoke, little heat)        (flames)    (spreads fast)
  invisible        
  particles)
 ◄────── VESDA detects here ──────►  ◄─ spot smoke ─►  ◄─ heat / sprinkler ─►
```

The **incipient stage** can last minutes to hours, for example a cable slowly overheating. Detecting a fire here gives people time to find and remove the cause before anything burns.

## Detection

| Detector | How it works | Notes |
|---|---|---|
| **Photoelectric smoke** | Smoke scatters a light beam | Best for slow, smouldering fires; most common spot type |
| **Ionization smoke** | Smoke disrupts a small ionized current | Faster for flaming fires; being phased out in many places |
| **Heat** | Fixed temperature or rate-of-rise | Fewer false alarms but slow; used in dusty areas such as generator rooms |
| **Flame** | Senses UV / IR from flames | Fuel storage, generator rooms |
| **Multi-sensor** | Combines smoke, heat and sometimes CO | Fewer false alarms |
| **Aspirating (VESDA)** | Pipes draw air to a very sensitive central detector | Very early warning; standard in data halls |

### Where detectors go

Ceiling, **ceiling void**, **raised-floor void**, **hot aisle / CRAH return air**, and inside electrical and battery rooms. High airflow in a data hall dilutes smoke, which is why sensitive aspirating detection near the return air works well.

### VESDA alarm levels

Aspirating systems have several thresholds. Names and actions are set per site, but a typical setup:

| Level | Meaning | Typical response |
|---|---|---|
| **Alert** | Very small rise above normal | Investigate: walk the area, look for a hot or smelly component |
| **Action** | Rising further | Escalate, prepare; find and isolate the source if it's safe |
| **Fire 1** | Fire likely | Building fire alarm, **evacuate**, notify the fire service |
| **Fire 2** | Confirmed, high level | Can be one of the triggers that **releases suppression** |

### Cross-zoning

To avoid an accidental gas discharge, suppression usually needs **two independent detectors** (or two zones, or VESDA Fire 2 plus a spot detector) to confirm the fire before it releases.

## Alarms and cause and effect

When the fire alarm activates, a **cause and effect matrix** defines what the building does automatically. Typical effects:

- **Audible and visual alarms** (horns, sounders, strobes) in the affected area
- Notify the **fire service** and the site's monitoring team (BMS / security)
- **Release access-controlled doors** on escape routes
- **Stop fresh-air supply and exhaust, and close dampers** on ducts into gas-protected rooms, so the agent can't leak out or be diluted by outside air. In-room CRAH units that only recirculate air may keep running, depending on the design
- Recall **lifts** to the ground floor
- Start the **pre-discharge countdown** for gas suppression

## Gas suppression

### Clean agents

Gas (clean agent) systems are preferred in data halls: they put the fire out **without water and without residue**, so equipment that wasn't burning usually survives.

| Agent | Type | Notes |
|---|---|---|
| **FM-200** (HFC-227ea) | Halocarbon | Widely installed. High global warming potential, so being phased down under HFC rules (Kigali Amendment, EU F-gas) |
| **Novec 1230** (FK-5-1-12) | Fluoroketone | Very low global warming potential. 3M stopped making Novec at the end of 2025 as part of its PFAS exit; other manufacturers still supply FK-5-1-12 |
| **HFC-125** (e.g. ECARO-25) | Halocarbon | Similar use to FM-200 |
| **Inert gases** (IG-541 Inergen, IG-55, IG-01 argon, IG-100 nitrogen) | Natural gases | Lower oxygen from ~21% to about **12–14%**. Zero environmental impact, but need many high-pressure cylinders and pressure relief vents |
| **CO₂** | Gas | **Lethal** at extinguishing concentrations. Not used in occupied data halls; sometimes in unoccupied spaces |

Halocarbons discharge in about **10 seconds**; inert gases take about **60–120 seconds**. The room then has to **hold** the concentration, usually for at least **10 minutes**.

### Discharge sequence

```
 Detection (cross-zoned)
        │
        ▼
 Pre-discharge alarm  ──► sounders + "do not enter" signs light up
        │
        ▼
 Countdown (~30 s)    ──► Hold / Abort switch can pause it
        │
        ▼
 Discharge            ──► room floods with agent
        │
        ▼
 Hold time (≥10 min)  ──► then ventilate before anyone re-enters
```

| Control | What it does |
|---|---|
| **Hold / Abort switch** | Pauses the countdown while held (e.g. a confirmed false alarm). Usually **blue** |
| **Manual release** | Triggers discharge immediately. Usually **yellow** (sometimes red), with a cover |
| **Manual / auto selector** | Puts the system in manual-only mode when people work inside, e.g. during maintenance |

::: danger When the pre-discharge alarm sounds
**Leave immediately.** Don't finish the task, don't save equipment. Know where the **abort** and **manual release** controls are before you start work, and never confuse the two.
:::

### Room integrity

Gas only works if the room **keeps the concentration** for the hold time. That means:

- Walls, floor void and ceiling void sealed; cable penetrations **firestopped**
- **Door fan test** (room integrity test), typically every year
- Doors kept **closed**; no propped fire doors

::: warning Small changes break integrity
A new hole for a cable, a ceiling tile left out, or a door wedged open can make the gas system fail. Report it if you see one.
:::

### Discharge noise and disks

A fast gas discharge through the nozzles is **very loud**. The sound vibration can make **spinning hard drives** error or fail. Modern designs use **silencer nozzles** and careful nozzle placement to reduce this.

## Water-based systems

Many local fire codes require sprinklers even where gas is installed. Data centers use designs that minimise the risk of water on equipment:

| Type | How it works | Data center use |
|---|---|---|
| **Wet pipe** | Pipes always full of water; heads open on heat | Offices, corridors; rarely over IT |
| **Dry pipe** | Pipes hold air; water flows when a head opens | Cold areas where pipes could freeze |
| **Pre-action, single interlock** | Detector fills the pipes; a head must then open to spray | Reduces leak risk |
| **Pre-action, double interlock** | Water enters only when **both** a detector **and** a sprinkler head activate | **Most common over IT**: lowest risk of accidental discharge |
| **Water mist** | Very fine droplets at high pressure; cools and displaces oxygen locally | Uses far less water; generator rooms, some data halls |

Sprinkler heads open **one by one** with heat, so water falls only where the fire is, not across the whole hall.

## Fire extinguishers

For electrical equipment use **CO₂** or **clean agent** extinguishers. They leave no residue and don't conduct electricity. **Never use water or foam on live equipment.**

Remember **PASS**:

1. **Pull** the pin
2. **Aim** at the base of the fire
3. **Squeeze** the handle
4. **Sweep** side to side

Only fight a fire that is **small, contained, and with a clear exit behind you**, and only if you're trained. Otherwise, leave and raise the alarm.

## Emergency Power Off (EPO)

An **EPO** button cuts power to the IT equipment in a room, so firefighters aren't working near live electrical equipment.

- Usually near the room's exits, under a **protective cover**
- An accidental press takes down **everything** in the room, which is a major outage
- Some sites add a second confirmation step, or limit what the EPO cuts

::: warning EPO is a last resort
Know where it is, but never press it unless your site's emergency procedure tells you to. Report a missing or damaged cover.
:::

## Lithium-ion batteries

Lithium-ion batteries are replacing lead-acid in many UPS systems. They bring a different fire risk:

- **Thermal runaway**: a failed cell heats up, then sets off its neighbours
- They release **flammable and toxic gases**, and can **reignite** after being put out
- Gas agents can stop the flame but may not stop the runaway

Mitigation: a battery management system (BMS) monitoring each cell, **off-gas detection**, separate fire-rated battery rooms, and design to standards such as **NFPA 855**.

## Standards

| Standard | Covers |
|---|---|
| **NFPA 75 / NFPA 76** | Fire protection of IT equipment and telecom facilities |
| **NFPA 2001** · **EN 15004** · **ISO 14520** | Clean agent (gas) suppression systems |
| **NFPA 13** · **NFPA 750** | Sprinklers · water mist |
| **NFPA 72** | Fire alarm and detection |
| **NFPA 855** | Energy storage systems (lithium-ion) |
| **Hong Kong FSD** Codes of Practice | Local fire service installations requirements |

## DCO perspective

::: tip On shift
- **Alarm sounds: leave.** Follow the escape route to the assembly point and report to the person doing the headcount. Don't go back in until the fire service or site lead says it's safe; after a gas discharge the room must be ventilated first.
- **Before working in a gas-protected room**, know where the exits, the **abort** switch and the **manual release** are.
- **VESDA Alert / Action**: walk the area and use your senses (burning smell, heat, smoke, a hot PSU). Report what you find with the exact location.
- **Walk-through checks**: extinguishers in place and in date; gas cylinder pressure gauges in the green; fire doors closed; no boxes or packaging left in the hall (it's fuel); detectors and sprinkler heads not blocked or covered.
- **Hot work** (welding, cutting) needs a permit and usually isolation of detection in that zone, which must be restored afterwards.
:::

## Quick check

1. What is the fourth element of the fire tetrahedron, and how do FM-200 and Novec 1230 mainly put out a fire?
2. Why is a double-interlock pre-action system preferred over IT equipment?
3. The gas pre-discharge alarm starts while you're working in the room. What do you do?
4. Why does a gas-protected room need a door fan test?
5. VESDA goes to **Alert** in your hall. What do you do?
6. Which extinguisher would you use on a burning PSU, and which should you never use?

::: details Answers
1. The **chemical chain reaction**. FM-200 and Novec 1230 mainly **absorb heat**, with some chemical effect on the chain reaction (Halon and dry powder are the strongly chemical ones).
2. Water enters the pipes only when **both** a detector and a sprinkler head activate, so a damaged pipe or one false detector can't spray water on equipment.
3. **Leave immediately** and close the door behind you. Use the **abort** switch only if you are sure it's a false alarm and that's your site's procedure. Report to the assembly point.
4. To prove the room is **sealed enough** to hold the agent concentration for the hold time. Leaks mean the fire could reignite.
5. Investigate: walk the area, look and smell for overheating equipment, report the location and findings, and escalate if the level rises.
6. **CO₂ or clean agent**. Never **water or foam** on live electrical equipment.
:::

::: info 📝 My notes

:::
