# Test Equipment

> Part of **Fiber & Optics**

## Quick reference

| Tool | Answers the question | When to use it |
|---|---|---|
| **Inspection scope** | Is the end face clean and undamaged? | **Before every connection** |
| **VFL** (Visual Fault Locator) | Where is the break, or which fiber is which? | Short runs, patch cords, tracing |
| **Light source + power meter** (OLTS) | How much light is lost end to end? | Certifying or checking a link against its loss budget |
| **OTDR** | Where along the fiber is the loss or break? | Long runs, finding a fault location |

## Inspection scope

A small microscope (handheld or a probe on a phone/tablet) that shows the connector's end face. Many probes **auto-grade** it as pass or fail against **IEC 61300-3-35**.

- Inspect **both** sides: the patch cord end **and** the port or bulkhead it plugs into.
- See [Cleaning & Inspection](/datacenter/fiber-optics/05_CleaningInspection) for the full procedure.

## VFL (Visual Fault Locator)

A pen that shines **visible red laser light** (650 nm) into the fiber. Light leaks out wherever the fiber is broken or bent too tightly, so the jacket glows at the fault.

- Good for patch cords, short runs and **identifying a fiber** in a bundle.
- Not useful through thick or dark jackets, or over long distances.
- Still a laser: don't look into the end of the fiber.

## Light source + power meter (OLTS)

Put a known light source on one end and a power meter on the other. The difference is the **link loss** in dB.

```
 [Light source] ─── fiber link under test ─── [Power meter]
   −20.0 dBm out                                −22.1 dBm in
                     loss = 2.1 dB
```

1. **Reference** (zero) the meter with test cords first.
2. Use the **same wavelength** as the link (850 nm for MMF; 1310 / 1550 nm for SMF).
3. Compare the measured loss with the **loss budget**. See [Loss Budget](/datacenter/fiber-optics/06_LossBudget).

A quick alternative on a live link: read the optic's **DOM Rx power** with `ethtool -m` or the switch CLI.

## OTDR (Optical Time-Domain Reflectometer)

Sends pulses into one end and measures the light that reflects back over time. The result is a **trace** showing distance on one axis and signal level on the other.

```
 dB
  │╲                 ┆ connector
  │ ╲________________┆╲_______________   ← gradual slope = fiber attenuation
  │                  ┆                ╲
  │                  ┆                 ╲__ end / break (big drop)
  └─────────────────────────────────────── distance
```

- Shows **where** each connector, splice, bend or break is, from **one end** only.
- Has a **dead zone** near the start where it can't see events, so use a **launch cable** (a spool of extra fiber) between the OTDR and the link.
- Mostly for long runs and trunk cables; less common for short in-row patching.

## Copper tools

For copper links: a **cable tester** checks wiremap (opens, shorts, crossed pairs); a **certifier** tests the link against its category (Cat6/Cat6a) for length, NEXT and insertion loss.

::: info 📝 My notes

:::
