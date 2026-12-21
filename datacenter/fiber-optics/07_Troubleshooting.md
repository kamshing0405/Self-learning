# Fiber Link Troubleshooting

> Part of **Fiber & Optics** · Related: [Troubleshooting](/datacenter/server-hardware/11_Troubleshooting), [NIC](/datacenter/server-hardware/09_NIC)

## Symptoms and likely causes

| Symptom | Likely causes |
|---|---|
| **Link down, no light** | Optic not seated or failed, fiber unplugged or broken, polarity swapped, port disabled |
| **Link down, light present** | Mismatched optics (SR vs LR, speed), wrong fiber type, port config (speed/FEC) |
| **Link up but CRC / input errors** | Dirty or damaged connector, marginal Rx power, bad cord, tight bend |
| **Link flapping** (up/down) | Marginal light level, loose connector, failing optic, cord moved or pinched |

## Step by step

Change **one thing at a time** and check the result before moving on.

1. **Check the data first.** Read DOM values at **both ends** (`ethtool -m`, `show interfaces transceiver`). Is Tx present? Is Rx low, missing or normal? Check interface counters for CRC/input errors.
2. **Check the physical path.** Right port and right cable per the cabling records? Labels match? Cord seated and latched? Any visible bend or pinch?
3. **Check the match.** Optic type, speed and wavelength the same at both ends? Fiber type matches (yellow SMF vs aqua MMF)? Connector polish matches (blue vs green)?
4. **Inspect and clean** both ends and the ports. Re-check Rx power. This alone fixes many cases.
5. **Check polarity.** No Rx at either end with good Tx? Swap the duplex pair (or use the correct MPO cable).
6. **Swap the cord** for a known-good one.
7. **Swap the optic** for a known-good one of the same part number. Reseat first, then replace.
8. **Isolate further.** Use a VFL on short runs; use a power meter or OTDR on longer runs or permanent cabling.
9. **Escalate** to the network team if the port, switch config or backbone cabling is suspect.

## Log it

Record in the ticket what you checked, the readings before and after, what you replaced, and the part serial numbers. Return failed optics and cords according to the RMA/SOP.

## Interview answer outline

> "A link is flapping. How do you troubleshoot it?"

1. Check DOM light levels and error counters at both ends to see which side looks marginal.
2. Inspect and clean the connectors, then re-check the levels.
3. Reseat, then swap the patch cord, then the optic, one at a time.
4. Check for bends or pinches along the path, and confirm the optics match.
5. Escalate if it's the switch port or backbone cabling, and document everything.

::: info 📝 My notes

:::
