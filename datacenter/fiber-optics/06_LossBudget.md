# Loss Budget

> Part of **Fiber & Optics**

Every part of a fiber link loses some light. The **loss budget** checks that, after all those losses, enough light still reaches the receiver.

## dB and dBm

- **dBm** is an **absolute** power level: 0 dBm = 1 mW. Optic power is usually negative, e.g. −2 dBm.
- **dB** is a **relative** change (a loss or gain) between two levels.

| Change | Power |
|---|---|
| −3 dB | about half |
| −10 dB | one tenth |
| −20 dB | one hundredth |

So: **Rx power (dBm) = Tx power (dBm) − link loss (dB)**

## Typical losses

| Item | Typical | TIA-568 maximum |
|---|---|---|
| Mated connector pair | 0.2–0.5 dB | 0.75 dB |
| Fusion splice | ~0.1 dB | 0.3 dB |
| MMF at 850 nm | — | 3.0–3.5 dB / km |
| SMF at 1310 nm | ~0.35 dB / km | 0.4–1.0 dB / km (outside / inside plant) |
| SMF at 1550 nm | ~0.25 dB / km | 0.3–1.0 dB / km |

In a data center the runs are short, so **connectors usually dominate**: every patch panel adds a connector pair.

## Worked example

A 100 m OM4 link at 850 nm that passes through three patch panels (**three mated connector pairs**):

| Item | Loss |
|---|---|
| Fiber: 0.1 km × 3.5 dB/km | 0.35 dB |
| 3 connector pairs × 0.75 dB | 2.25 dB |
| **Total (worst case)** | **2.60 dB** |

The optic's datasheet gives its **power budget** (minimum Tx power − Rx sensitivity). 100GBASE-SR4 on OM4, for example, allows only **1.9 dB** of channel loss, so this link would **fail** on paper using worst-case connector values. That is why high-speed MMF links limit the number of patch panels and use **low-loss** connectors.

## On a live link

Read the optic's DOM values:

```bash
ethtool -m eth0     # look for "Receiver signal average optical power"
```

- **Rx power far below normal** (or below the optic's sensitivity): dirty or damaged connector, bad patch cord, tight bend, wrong fiber type, wrong polarity.
- **Rx power too high** (some long-reach optics on a short fiber): the receiver can saturate. An **attenuator** fixes it.
- Compare with the **other end** and with **neighbouring ports** of the same optic type.

::: info 📝 My notes

:::
