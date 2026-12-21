# Power Supply (PSU)

> Part of **Server Hardware** · Related: [Power Distribution](/datacenter/06.2_PowerDistributionhierarchy)

The **PSU (Power Supply Unit)** converts **AC** power from the rack into the **DC** voltages the server uses (mainly 12 V).

## Redundancy

- **1+1**: two PSUs, either one can run the whole server alone.
- **2+2** (bigger servers): four PSUs, any two can run the server.
- PSUs are **hot-swap**: you can replace one while the server runs on the other.

## A/B power feeds

Redundant PSUs only help if they are fed from **different sources**:

```
Utility A → UPS A → PDU A → PSU 1 ┐
                                   ├─ Server
Utility B → UPS B → PDU B → PSU 2 ┘
```

If PDU A fails, the server keeps running on PSU 2. If **both** cords go to the same PDU, one PDU failure takes the server down.

## Connectors

| Connector | Typical use |
|---|---|
| **C13 / C14** | Most 1U–2U servers and switches (up to about 10 A) |
| **C19 / C20** | High-power servers, PDUs (up to about 16 A) |

(C13 is the female end on the cord; C14 is the male socket on the PSU.)

## Efficiency

PSUs are rated by **80 PLUS** levels (Bronze → Silver → Gold → Platinum → **Titanium**). Higher efficiency = less power wasted as heat = lower cooling cost.

## Troubleshooting a PSU alert

1. Read the SEL / BMC: "PSU 2 failure" or "PSU 2 input lost"?
2. **Input lost**: the PSU may be fine. Check the **power cord**, the **PDU outlet** and whether the **breaker** tripped.
3. Check the PSU LED (vendor-specific; usually green = OK, amber = fault, off = no input).
4. Swap the cord to a known-good one, or try a known-good outlet on the **same feed**.
5. If the PSU itself is faulty, hot-swap it. Confirm the new one shows OK in the BMC.

::: danger Never pull both cords
Before unplugging anything, confirm the **other** PSU is healthy. Pulling the only working PSU turns the server off.
:::

::: info 📝 My notes

:::
