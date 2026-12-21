# NIC (Network Interface Card)

> Part of **Server Hardware** · Related: [Cabling](/datacenter/05_Cabling)

The **NIC** connects the server to the network. Every NIC port has a unique **MAC address**.

## Where NICs live

- **Onboard (LOM, LAN on Motherboard)**: built into the board, often 1 GbE.
- **PCIe card**: plugged into a slot or riser.
- **OCP mezzanine card**: a standard small card at the rear, easy to swap.
- Plus the separate **BMC management port** (not for data traffic).

## Speeds and ports

| Speed | Typical port / optic |
|---|---|
| 1 GbE | RJ45 (copper) |
| 10 GbE | SFP+ or RJ45 |
| 25 GbE | **SFP28** |
| 40 / 100 GbE | **QSFP+ / QSFP28** |
| 200 / 400 GbE | QSFP56 / **QSFP-DD** |

Data center servers commonly use **25 GbE or 100 GbE** with **DAC** (copper) cables or **optics + fiber**.

## Link lights

Exact colours vary by vendor, but usually:

- **Link LED** on = cable connected and link negotiated
- **Activity LED** blinking = traffic flowing
- **Off** = no link (cable, optic, switch port or NIC problem)
- Amber / different colour = lower speed than expected, or fault

## Redundancy: bonding

Servers often connect two NIC ports to **two different switches** and combine them (**bonding / teaming**, or **LACP** link aggregation). If one cable, optic or switch fails, traffic continues on the other.

## Troubleshooting "link down"

Work through the path, one piece at a time:

1. **Cable**: seated firmly? Damaged? Try a known-good cable.
2. **Optic / transceiver**: correct type and speed on **both** ends? Try a known-good optic.
3. **Clean the fiber ends**: dirty connectors are a very common cause.
4. **Switch port**: enabled? Correct speed / VLAN? (ask the network team)
5. **NIC**: try another port; check the NIC appears in the OS.

```bash
ip link show                 # link state of every interface
ethtool eth0                 # speed, duplex, "Link detected: yes/no"
ethtool -m eth0              # optic info and light levels (if supported)
```

::: info 📝 My notes

:::
