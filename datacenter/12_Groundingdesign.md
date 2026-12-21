# Grounding Design

> Part of **Infrastructure (DCEO)** · Related: [Floor Design](/datacenter/10_floordesign), [Electrical concepts](/datacenter/06.1_Electrical), [ESD & Safety](/datacenter/server-hardware/02_ESDSafety)

**Grounding** (earthing) is a low-resistance connection between the electrical system and the **earth**. **Bonding** connects metal parts **to each other**, so they all sit at the **same voltage** with no difference between them.

<img style="border-radius: 25px;" src="/image/grounding.png" alt="Data center grounding system">

## Why it matters

| Purpose | How grounding and bonding help |
|---|---|
| **Personnel safety** | Gives fault current a low-impedance path, so breakers **trip quickly** and rack frames don't stay live |
| **Equipment protection** | Diverts **lightning, surges and static discharge** to earth |
| **Noise reduction** | A stable reference voltage reduces **EMI** and common-mode noise on signal cables |
| **ESD protection** | Gives your **wrist strap** and anti-static flooring a path to ground |
| **Compliance** | Required by electrical codes and by standards such as **TIA-607** and **IEEE 1100** |

## The bonding hierarchy

```
 Building earth electrode (ground rods, foundation)
        │
 Main grounding busbar (TMGB / PBB)   ← in the entrance or main electrical room
        │  backbone bonding conductor
 Room grounding busbars (TGB / SBB)   ← one per data hall or telecom room
        │
 Signal Reference Grid / mesh under the floor or overhead
        │
 Each rack, tray, PDU, pedestal ── its own bonding conductor
```

**TIA-607** names: **TMGB / PBB** (primary bonding busbar), **TGB / SBB** (secondary bonding busbar). All metal in the building ties into one **common bonding network (CBN)**.

## Signal Reference Grid (SRG)

<img style="border-radius: 25px;" src="/image/SRG.jpeg" alt="Signal Reference Grid under a raised floor">

An **SRG** is a copper grid (typically about **0.6 m** squares, matching the floor tiles) laid under a raised floor or run overhead, built to support high-frequency digital equipment.

1. **Reduces electrical noise (EMI / RFI)** by giving high-frequency currents a low-impedance path.
2. **Equipotential bonding**: racks, cabinets, cable trays and raised-floor pedestals are all bonded to it, so there's **no voltage difference** between equipment. This prevents **ground loops** and signal disturbances.
3. **Safety**: carries fault current safely back to the main grounding system.
4. **Signal integrity**: provides a clean return path for high-speed signals.

## Rack bonding rules

- **Every rack bonds individually** to the grid or room busbar with its own conductor.
- **No serial (daisy-chain) bonding**: if rack 1 bonds through rack 2, removing rack 2 leaves rack 1 ungrounded.
- Bond **cable trays, ladder racks, PDUs** and **raised-floor pedestals** too.
- Use **listed** bonding hardware and remove paint where the connection is made, so metal touches metal.
- Label bonding conductors and keep them as **short and straight** as possible.

::: warning Never disconnect a bonding conductor
A loose or removed ground wire can leave a rack frame **live** during a fault. If you find one disconnected or damaged, report it; don't reconnect or remove it yourself unless that's your job and the SOP allows it.
:::

## DCO perspective

::: tip On shift
- Clip your **ESD wrist strap** to the rack's grounding point (or an ESD jack), not to painted metal.
- On walk-throughs, check rack bonding wires are present and tight, and green/yellow (or green) conductors aren't damaged.
- When a rack is installed, confirm it's bonded before equipment is powered on.
:::

::: info 📝 My notes

:::
