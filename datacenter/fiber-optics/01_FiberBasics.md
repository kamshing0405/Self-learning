# Fiber Basics

> Part of **Fiber & Optics** · Related: [Cabling](/datacenter/05_Cabling)

Optical fiber carries data as **pulses of light** through a glass core. Compared with copper it goes much further, carries more bandwidth, and is immune to EMI. In a data center almost every link above the rack (ToR → spine → core) is fiber.

## How light stays in the fiber

```
  ┌──────────── Jacket (colour = fiber type)
  │ ┌────────── Coating / buffer
  │ │ ┌──────── Cladding (125 µm): lower refractive index
  │ │ │ ┌────── Core: where the light travels
  ▼ ▼ ▼ ▼
 ═══════════════════════════════
 ───────────────────────────────   light bounces along the core
 ═══════════════════════════════   by total internal reflection
```

The cladding reflects light back into the core. Anything that breaks this, such as a tight bend, a crack or dirt on the end face, lets light escape and causes **loss**.

## Single-mode vs multi-mode

| | Single-mode (SMF) | Multi-mode (MMF) |
|---|---|---|
| Core | ~9 µm | 50 µm (62.5 µm on old OM1) |
| Light source | Laser, 1310 / 1550 nm | VCSEL, 850 nm |
| Reach | Kilometres | Up to a few hundred metres |
| Optics cost | Higher | Lower |
| Jacket colour | **Yellow** | **Aqua** (OM3/OM4), **lime** (OM5), orange (OM1/OM2) |
| Typical use | Spine ↔ core, between buildings and sites | Server ↔ ToR, ToR ↔ spine inside a hall |

Hyperscale data centers increasingly run **single-mode everywhere**, because new high-speed optics (100G/400G DR and FR) are designed for it and it doesn't limit future upgrades.

::: warning Never mix them
An SMF optic on MMF fiber (or the reverse) gives a weak or no link. Check the **jacket colour** and the **optic label** on both ends before you connect.
:::

## Grades and reach

| Grade | Type | 10G (SR) | 25G (SR) | 100G (SR4) |
|---|---|---|---|---|
| OM3 | MMF | 300 m | 70 m | 70 m |
| OM4 | MMF | 400 m | 100 m | 100 m |
| OM5 | MMF | 400 m | 100 m | 100 m (adds SWDM support) |
| OS2 | SMF | 10 km+ (LR) | 10 km+ (LR) | 500 m – 10 km+ (DR / FR / LR4) |

The faster the signal, the shorter multi-mode can carry it. That is the main reason high-speed links move to single-mode.

## Handling rules

- **Bend radius**: don't bend fiber tighter than its minimum radius (roughly 10× the cable diameter as a rule of thumb). Tight bends leak light and can crack the glass.
- **No crushing or pulling hard**: don't step on fiber, pinch it in a rack door, or zip-tie it tightly. Use Velcro.
- **Dust caps on** whenever a connector or port is not in use.
- **Eye safety**: never look into a fiber end or an optic port. Use an inspection scope.

::: info 📝 My notes

:::
