# Transceivers (Optics)

> Part of **Fiber & Optics** · Related: [NIC](/datacenter/server-hardware/09_NIC)

A **transceiver** (often just called an **optic**) plugs into a switch or NIC port and converts electrical signals to light and back. Optics are **hot-swappable**, so you can replace one without powering anything down.

## Form factors

| Form factor | Speed | Lanes |
|---|---|---|
| SFP | 1G | 1 |
| SFP+ | 10G | 1 |
| SFP28 | 25G | 1 |
| QSFP+ | 40G | 4 × 10G |
| QSFP28 | 100G | 4 × 25G |
| QSFP56 | 200G | 4 × 50G |
| QSFP-DD / OSFP | 400G / 800G | 8 lanes |

"Q" means **quad**: four lanes in one module. QSFP-DD is "double density", with eight lanes.

## Reading the name

The suffix tells you the reach and fiber type:

| Suffix | Meaning | Fiber | Typical reach |
|---|---|---|---|
| **SR** | Short reach | MMF | 70–400 m |
| **DR** | Data center reach | SMF | 500 m |
| **FR** | Far reach | SMF | 2 km |
| **LR** | Long reach | SMF | 10 km |
| **ER / ZR** | Extended | SMF | 40 km / 80 km+ |

A trailing number is the number of **parallel fiber pairs or wavelengths**:

- **100G-SR4**: 4 × 25G over **8 fibers** of an MPO-12 (4 Tx + 4 Rx), MMF
- **100G-LR4**: 4 wavelengths on **one duplex LC** pair, SMF
- **400G-DR4**: 4 × 100G over 8 fibers of an MPO-12, SMF

So an **SR4/DR4** optic needs an **MPO** cable; an **LR4/FR4/CWDM4** optic needs a **duplex LC** cable.

## Matching rules

Both ends of a link must agree on:

1. **Speed**
2. **Standard / wavelength** (SR to SR, LR to LR; never SR to LR)
3. **Fiber type** (MMF vs SMF)
4. **Connector** (LC vs MPO)

The optic's label shows its type and wavelength. Check both ends before you plug in.

## DAC, AOC and breakouts

| Cable | What it is | Use |
|---|---|---|
| **DAC** (Direct Attach Copper) | Twinax copper with module ends built on | Server ↔ ToR within a rack, up to ~3–5 m. Cheapest and lowest power |
| **AOC** (Active Optical Cable) | Fiber with optics built on both ends | Longer than DAC, up to tens of metres |
| **Breakout** | One QSFP end splits into four SFP ends | e.g. one 100G port → 4 × 25G servers |

## DOM / DDM

Most optics report live **Digital Optical Monitoring** values: **temperature, supply voltage, laser bias current, Tx power, Rx power**. This is the first thing to check when a fiber link misbehaves.

```bash
ethtool -m eth0                          # Linux: optic type, vendor, DOM readings
show interfaces transceiver details      # common switch CLI (varies by vendor)
```

## Handling

- **Remove**: unplug the fiber first, then pull the optic out by its **bail latch**. Never pull by the fiber.
- **Install**: seat the optic until it clicks, then inspect, clean and connect the fiber.
- Put **dust plugs** in empty optics and ports.
- Hold optics by the body, not the contacts. Wear your **ESD strap**.
- Optics are often **vendor-coded**: a switch may reject an optic not coded for it. Use the part the SOP specifies.

::: info 📝 My notes

:::
