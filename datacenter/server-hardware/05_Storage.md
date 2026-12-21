# Storage

> Part of **Server Hardware** · Drive replacement is the most frequent DCO task.

## Drive types

| | HDD | SATA / SAS SSD | NVMe SSD |
|---|---|---|---|
| How it stores data | Spinning magnetic platters | Flash memory | Flash memory |
| Moving parts | Yes (fails mechanically) | No | No |
| Speed | Slowest | Fast | Fastest |
| Connects through | SATA or SAS | SATA or SAS | **PCIe** directly |
| Cost per TB | Lowest | Medium | Highest |
| Typical use | Large cheap storage | General use | Databases, high performance |

## Interfaces

- **SATA**: up to 6 Gb/s. Cheap, single path.
- **SAS**: 12 or 24 Gb/s, **dual-port** (two paths to the drive, for redundancy), works with **expanders** to connect many drives. A SAS controller can also use SATA drives, but not the other way round.
- **NVMe**: a protocol that runs over **PCIe lanes**, so there is no slow controller in the middle. Form factors: **U.2 / U.3** (2.5-inch hot-swap), **M.2** (small stick on the board), **E1.S / E3.S** (new data center form factors).

## Hot-swap drive bays

- Each drive sits in a **caddy / sled** that slides into the front.
- The **backplane** behind the bays connects all drives to the controller.
- Drive LEDs (varies by vendor):
  - Green / blinking = activity
  - **Amber = fault**
  - **Blue (or blinking amber) = locate**, turned on remotely to show which drive to pull

## SMART

**SMART (Self-Monitoring, Analysis and Reporting Technology)** is the drive's own health report.

| Attribute | Meaning |
|---|---|
| Reallocated Sector Count | Bad sectors replaced by spares. Rising = drive is dying. |
| Current Pending Sector | Sectors waiting to be checked. Should be 0. |
| UDMA CRC Error Count | Communication errors: often a **bad cable or backplane**, not the drive. |
| Percentage Used / Wear Level (SSD) | How much of the flash's write life is used. |
| Temperature | Too hot shortens life. |

## Replacing a failed drive: the safe way

1. **Confirm the slot AND the serial number** from the ticket.
2. Turn on the **locate LED**, then check that the amber fault LED is on the same drive.
3. Check the **RAID state**: if the array is already degraded, pulling the **wrong** drive can destroy the whole array.
4. Pull the failed drive, insert the new one. The RAID controller should start a **rebuild** automatically.
5. Confirm the rebuild started and the new drive's serial is recorded in the ticket.

::: danger Customer data
A failed drive still holds **customer data**. It must **never leave the secure area**. Follow the media destruction process (degauss / shred), with chain-of-custody records. See section 7 of the [AWS DCO review](/datacenter/00_AWS_DCO_Interview).
:::

## Useful commands (Linux)

```bash
lsblk                         # list block devices
smartctl -a /dev/sda          # SMART data for a SATA/SAS drive
nvme list                     # list NVMe drives
nvme smart-log /dev/nvme0     # NVMe health
```

::: info 📝 My notes

:::
