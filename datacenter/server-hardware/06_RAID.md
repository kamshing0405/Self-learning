# RAID

> Part of **Server Hardware**

**RAID (Redundant Array of Independent Disks)** combines several drives into one logical drive, for **speed**, **protection**, or both.

## Three building blocks

- **Striping**: split data across drives → faster, but no protection.
- **Mirroring**: write the same data to two drives → one can fail.
- **Parity**: store a calculated value that can rebuild lost data → protection using less space than mirroring.

## RAID levels

| RAID | Min drives | Drives that can fail | Usable capacity (n drives) | Notes |
|---|---|---|---|---|
| **0** | 2 | **0** | n | Striping only. Fast, but one failure loses everything. |
| **1** | 2 | 1 | n / 2 | Mirroring. Simple, common for OS drives. |
| **5** | 3 | 1 | n − 1 | Striping + single parity. |
| **6** | 4 | 2 | n − 2 | Double parity. Safer for large drives. |
| **10** | 4 | 1 per mirror pair | n / 2 | Mirror, then stripe. Fast **and** safe. |

Example: 4 × 4 TB drives → RAID 0 = 16 TB, RAID 5 = 12 TB, RAID 6 = 8 TB, RAID 10 = 8 TB.

## Array states

| State | Meaning | What to do |
|---|---|---|
| **Optimal** | All drives healthy | Nothing |
| **Degraded** | A drive failed, data still available, **no more protection** (RAID 1/5) | Replace the drive soon |
| **Rebuilding** | Copying / recalculating data onto the new drive | Do not touch other drives |
| **Failed / Offline** | Too many drives lost | Data recovery / restore from backup |

- A **hot spare** is an unused drive that the controller uses automatically when one fails, so the rebuild starts without waiting for a technician.
- **Rebuild risk**: a rebuild reads every other drive heavily. On big drives this takes hours or days, and a second failure during that time can lose a RAID 5 array. This is why RAID 6 or RAID 10 is preferred for large drives.

## Hardware vs software RAID

| Hardware RAID | Software RAID |
|---|---|
| A **RAID controller card** does the work; it often has a cache with a battery / supercapacitor | The OS does the work (Linux `mdadm`, ZFS) |
| OS sees one drive | OS sees every drive |
| Tools: `storcli`, `perccli` (Dell), `ssacli` (HPE) | Tools: `mdadm`, `zpool` |

Many large cloud providers skip RAID inside the server and protect data **across servers** in software instead. You should still know RAID well for interviews.

::: warning RAID is not a backup
RAID protects against **drive failure**. It does **not** protect against deleted files, ransomware, or a fire. Those need backups.
:::

## Useful commands

```bash
cat /proc/mdstat              # software RAID status
mdadm --detail /dev/md0       # details of one array
storcli /c0 show              # hardware RAID controller (Broadcom/LSI)
```

::: info 📝 My notes

:::
