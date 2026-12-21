# Boot Process

> Part of **Server Hardware**

Knowing the boot order tells you **where** a failure happens, and so which part to suspect.

## Boot order

```
Power on
  → BMC is already running (standby power)
  → POST      : CPU, memory and devices are checked
  → BIOS/UEFI : firmware finds a boot device
  → Boot device: local disk, or network (PXE)
  → Bootloader: e.g. GRUB
  → Kernel + initramfs load
  → init system (systemd) starts services
  → Login / service running
```

## Key terms

| Term | Meaning |
|---|---|
| **POST** (Power-On Self-Test) | Firmware checks the hardware before loading anything |
| **BIOS** | Old firmware type. Boots from **MBR** disks. |
| **UEFI** | Modern firmware. Boots from **GPT** disks, supports **Secure Boot**, large disks, network stacks. |
| **Secure Boot** | Only loads signed bootloaders / kernels, blocks tampered software |
| **PXE** (Preboot Execution Environment) | Boot from the **network**: the NIC gets an IP from **DHCP** and downloads the boot image via **TFTP / HTTP**. Data centers use this to install OS on thousands of servers automatically. |
| **Bootloader** | Small program that loads the OS kernel (GRUB on Linux) |

## Where did it stop?

| Where it stops | Suspect |
|---|---|
| No power, no lights | Power: cords, PDU, PSUs |
| Fans spin, nothing on screen, no POST | CPU, memory, motherboard |
| POST error / beep code | The part named by the code or SEL |
| "No boot device found" | Drive, RAID controller, boot order, PXE / network |
| Kernel panic / OS fails | Software, drivers, or a disk / memory problem |

## When POST fails

1. Read the **SEL**, **POST codes** (shown on screen or a small display / LED), and **beep codes**.
2. Check the server's **status LEDs**.
3. **Reseat** the suspect part (remove and insert it again).
4. **Minimum configuration**: remove everything not needed to boot (1 CPU, 1 DIMM in the first slot, no extra cards, no drives). If it boots, add parts back **one at a time** until it fails: the last part added is the problem.
5. **Clear CMOS** (jumper or remove the battery) if settings may be corrupt.

::: info 📝 My notes

:::
