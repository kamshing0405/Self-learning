# Connectors & Polarity

> Part of **Fiber & Optics**

## Connector types

| Connector | Fibers | Where you see it |
|---|---|---|
| **LC** | 1 (usually paired as **duplex LC**) | Most common. SFP/SFP28 optics, and duplex QSFP optics (LR4, FR4, CWDM4) |
| **SC** | 1 | Older patch panels and carrier hand-offs |
| **MPO / MTP** | 8, 12, 16 or 24 in one ferrule | Parallel optics (SR4, DR4, SR8) and high-density trunk cables |

MTP is a brand of MPO with tighter tolerances; the two mate with each other.

## Polish: UPC vs APC

| Polish | Colour | End face | Use |
|---|---|---|---|
| **UPC** | **Blue** | Flat (slightly domed) | Most data center links |
| **APC** | **Green** | Angled 8° | Low-reflection links (PON, some long-haul and SMF trunks) |

::: danger Never mate APC with UPC
The angled and flat faces don't touch properly. You get high loss, and the end faces can be **damaged**. Green goes to green, blue goes to blue.
:::

## Duplex polarity (Tx → Rx)

A duplex link needs each side's **transmit** to reach the other side's **receive**.

```
 Switch optic           Patch cord (A-to-B)          Server optic
  Tx ●──────────────────────────────────────────────● Rx
  Rx ●──────────────────────────────────────────────● Tx
```

Standard duplex LC patch cords are **A-to-B** (crossed), so this works by default. If a link has **no light on Rx** at both ends but the optics are good, polarity is a likely cause. Many LC duplex clips let you swap the two fibers without re-terminating.

## MPO polarity and gender

**Gender**: one side of an MPO connection must have **guide pins (male)** and the other **holes (female)**. Optics are usually pinned, so the cord that plugs into an optic is usually unpinned. Two pinned ends won't mate; two unpinned ends mate badly and lose light.

**Key**: the MPO body has a raised key on one side ("key up" or "key down").

| TIA-568 method | Trunk cable | Fiber 1 goes to |
|---|---|---|
| **Type A** | Key up → key down | Fiber 1 |
| **Type B** | Key up → key up | Fiber 12 (flipped) |
| **Type C** | Key up → key down, pairs flipped | Fiber 2 |

For parallel optics such as 100G-SR4 or 400G-DR4 linked directly over a trunk, **Type B** is the usual choice. On the job you don't need to design this: you need to **use the cable the SOP specifies** and know that the wrong polarity or gender is a reason a link won't come up.

::: info 📝 My notes

:::
