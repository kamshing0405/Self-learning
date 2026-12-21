# Memory (RAM)

> Part of **Server Hardware** · Memory errors are one of the most common DCO tickets.

**RAM (Random Access Memory)** holds the data programs are using right now. It is fast but **volatile**: everything is lost when power is off. Each memory stick is a **DIMM (Dual Inline Memory Module)**.

## Server memory types

| Type | Notes |
|---|---|
| **UDIMM** | Unbuffered. Desktops. |
| **RDIMM** | Registered: a register chip buffers signals so the server can hold more DIMMs. Most common in servers. |
| **LRDIMM** | Load-reduced: even higher capacity. |
| **DDR4 / DDR5** | Generations. They have different notches and **are not interchangeable**. |

## ECC (Error-Correcting Code)

Server memory stores extra check bits with the data. With these bits the memory controller can:

- **Correct** a single-bit error automatically → **CE (Correctable Error)**
- **Detect** (but not fix) a multi-bit error → **UE (Uncorrectable Error)**

| | CE (Correctable) | UE (Uncorrectable) |
|---|---|---|
| Effect | Fixed silently, server keeps running | Data is wrong → server usually **crashes / halts** |
| Action | Watch the count. If it passes a **threshold** (e.g. many CEs in 24 h), replace the DIMM | Replace the DIMM |
| Why replace for CEs? | A DIMM with growing CEs often turns into UEs later | — |

## Channels and population rules

- Each CPU has several **memory channels** (e.g. 8 on modern servers), each with 1–2 slots.
- Slots are labelled, e.g. `A1, A2, B1, …` or `DIMM_A1 (CPU1)`.
- Follow the vendor's **population guide**: fill slot 1 of each channel first, balance both CPUs, use identical DIMMs (same size, speed, rank).
- Wrong population = lower performance, or the server refuses to boot.

## Finding the bad DIMM

1. Read the **SEL** in the BMC. It names the slot, e.g. `Correctable ECC @ DIMM_B3 (CPU1)`.
2. Check the OS log: `dmesg | grep -i edac` or `ras-mc-ctl --errors`.
3. Match the slot name with the **diagram on the inside of the lid**.
4. Some servers light an **amber LED next to the failed slot**.

::: warning Common mistake
Slot names differ between vendors and between the BMC and the OS. Always confirm with the lid diagram or the vendor manual before pulling a DIMM.
:::

## Replacing a DIMM

1. Shut down, remove power cords, wrist strap on.
2. Open the latches at both ends of the slot; the DIMM pops up.
3. Line up the **notch** on the new DIMM with the key in the slot.
4. Press down evenly with both thumbs until **both latches click**.
5. Power on → check POST, the total memory size and the SEL.

## Useful commands (Linux)

```bash
free -h                      # total and used memory
dmidecode -t memory          # each slot: size, speed, part number, serial
edac-util -v                 # ECC error counts per DIMM
dmesg | grep -i -e edac -e mce
```

::: info 📝 My notes

:::
