# Motherboard & BMC

> Part of **Server Hardware** · The BMC is how you see what happened inside a server before you touch it.

## Motherboard

The **motherboard** (also "system board" or "mainboard") connects every component.

- **CPU sockets** and **DIMM slots**
- **PCIe slots** (often on **riser cards**)
- **Chipset (PCH)**: handles slower I/O like USB and SATA
- **BIOS / UEFI firmware chip**
- **CMOS battery** (coin cell): keeps settings and the clock when unplugged
- **TPM**: security chip for keys and Secure Boot
- **BMC**: a separate small computer on the board

Replacing a motherboard is the biggest repair: every part moves to the new board. Afterwards the **serial number / asset tag** and **firmware versions** often need to be set again.

## BMC (Baseboard Management Controller)

The **BMC** is a small, independent computer on the motherboard with its **own network port**. It runs on **standby power**, so it works even when the server is "off".

What it lets you do remotely:

- **Power** on / off / cycle / reset
- **Remote console (KVM)**: see the screen and use the keyboard over the network
- **Sensors**: temperatures, fan speeds, voltages, PSU status
- **SEL (System Event Log)**: hardware event history
- **Virtual media**: mount an ISO to reinstall the OS
- **Firmware updates**

## Names you will hear

| Name | What it is |
|---|---|
| **IPMI** | The older industry **standard** for talking to a BMC |
| **Redfish** | The modern standard: a **REST API** over HTTPS |
| **iDRAC** | Dell's BMC |
| **iLO** | HPE's BMC |
| **XCC (XClarity Controller)** | Lenovo's BMC |

## Reading the SEL

Example (format varies by vendor):

```
 1a | 12/18/2026 | 03:14:07 | Memory #0x02 | Correctable ECC @ DIMM_B3 (CPU1) | Asserted
 1b | 12/18/2026 | 03:20:41 | Power Supply #0x51 | Power Supply AC lost (PSU2) | Asserted
```

How to read it: **when** (date, time) → **which sensor / part** → **what happened** → **Asserted** (problem started) or **Deasserted** (problem cleared).

## Useful ipmitool commands

```bash
ipmitool sel elist                 # SEL with readable descriptions
ipmitool sdr list                  # all sensors and their values
ipmitool chassis power status      # is the server on?
ipmitool chassis identify 60       # turn on the locate LED for 60 s
ipmitool fru print                 # serial numbers and part numbers

# the same, remotely over the BMC network (-a asks for the password)
ipmitool -I lanplus -H <bmc-ip> -U <user> -a sel elist
```

::: warning
Do not run `ipmitool sel clear` unless the process says so. The SEL is evidence: clearing it loses the history the next engineer needs.
:::

::: info 📝 My notes

:::
