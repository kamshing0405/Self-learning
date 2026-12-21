# CPU

> Part of **Server Hardware**

The **CPU (Central Processing Unit)** runs the instructions of every program. Servers often have **two CPUs** (dual-socket).

## Key terms

| Term | Meaning |
|---|---|
| **Socket** | The slot on the motherboard that holds the CPU. "Dual-socket" = 2 CPUs. |
| **Core** | An independent processing unit inside the CPU. One CPU may have 32–128 cores. |
| **Thread** | With **SMT / Hyper-Threading**, each core runs 2 threads, so the OS sees twice as many "CPUs". |
| **Clock speed** | How many cycles per second, in GHz. |
| **Cache (L1 / L2 / L3)** | Very fast memory inside the CPU. L1 is the smallest and fastest; L3 is shared by all cores. |
| **TDP** | Thermal Design Power: how much heat (in watts) the cooling must remove. |
| **NUMA** | In a dual-socket server, each CPU has its "own" memory. Reaching the other CPU's memory is slower. |

## Cooling

<img style="border-radius: 25px;" src="/image/cpu_cooling.svg" alt="CPU cooling side view: a fan blows cool air through the heatsink fins, heat moves from the CPU through thermal paste into the heatsink, and hot air leaves the other side. As temperature rises the CPU goes from normal to throttling to thermal trip.">

- The CPU sits under a **heatsink**. Between them is **thermal paste (TIM, Thermal Interface Material)**, which fills tiny air gaps.
- Fans push air through the heatsink fins.
- If the CPU gets too hot it **throttles** (slows itself down) to protect itself. If it is still too hot, it triggers a **thermal trip** and the server shuts down.

## Failure symptoms

### Terms you need first

| Term | Meaning |
|---|---|
| **POST** | Power-On Self-Test: the checks the firmware runs right after power-on (CPU, memory, devices). If POST fails, the OS never starts. See [Boot Process](/datacenter/server-hardware/10_BootProcess). |
| **BMC** | Baseboard Management Controller: a small separate computer on the motherboard (iDRAC, iLO, XCC). It keeps running even when the server is off or crashed. See [Motherboard & BMC](/datacenter/server-hardware/08_MotherboardBMC). |
| **SEL** | System Event Log: the BMC's hardware "black box". It records events such as temperature alarms, fan failures, power loss, memory errors and CPU errors, with a timestamp. You can read it even if the OS is dead. |
| **IERR** | Internal Error: the CPU reports an error inside itself that it cannot recover from. |
| **CATERR** | Catastrophic Error: a serious error that stops the CPU. The server usually hangs or resets. Intel CPUs have a dedicated CATERR signal wired to the BMC, so it lands in the SEL. |
| **MCE** | Machine Check Exception: the CPU tells the **OS** about a hardware error. It appears in the Linux kernel log, not the SEL. It can be **corrected** (the system keeps running) or **uncorrected** (crash). |
| **Throttling** | The CPU lowers its own speed to cool down. See [Cooling](#cooling). |

::: tip SEL vs OS log
- **SEL** lives in the **BMC**: works when the server is off, frozen or has no OS. Read it with `ipmitool sel elist` or the iDRAC / iLO web page.
- **OS log** (`dmesg`, `journalctl`) lives in **Linux**: only exists if the OS was running. MCE messages show up here.

Check both: they often tell the same story from two sides.
:::

### Symptom table

| Symptom | Likely cause | What to check first |
|---|---|---|
| Server will not **POST** (no boot) | Dead CPU, bent socket pins, CPU not seated correctly | SEL, POST code or LCD error, any recent work on the server (was the CPU just replaced?) |
| **IERR / CATERR** in the SEL | Internal or catastrophic CPU error | Other SEL entries at the same time: memory, thermal, PCIe, power. The CPU may only be the **reporter**. |
| **MCE** in the OS log | Hardware error reported by the CPU; can also come from memory or cache | `dmesg \| grep -i mce`, `ras-mc-ctl --errors`: which bank / DIMM does it point to? |
| Slow performance + high temperature | Throttling: bad fan, dried paste, blocked airflow | BMC temperature and fan sensors, lid closed, blanking panels in place |
| Only half the memory shows up | One CPU not detected (each CPU controls its own DIMM slots) | `lscpu` socket count, SEL for CPU2 errors, CPU2 seating |

### Reading the SEL

Example output of `ipmitool sel elist` (format varies by vendor):

```text
  1a | 12/18/2026 | 03:14:07 | Temperature CPU2 Temp | Upper Critical going high | Asserted
  1b | 12/18/2026 | 03:14:09 | Processor CPU2 Status | Thermal Trip             | Asserted
  1c | 12/18/2026 | 03:14:09 | Processor CPU2 Status | IERR                     | Asserted
```

How to read it:
- Each line = one event: **ID, date, time, sensor, what happened, Asserted** (started) or **Deasserted** (cleared).
- Read the lines **in time order**. Here the temperature went critical first, then a thermal trip, then IERR. So the real problem is **cooling**, not a bad CPU. Replacing the CPU would not fix it.

::: warning The CPU is often the reporter, not the cause
IERR, CATERR and MCE mean "the CPU saw a serious error". The cause can be the CPU, but also a DIMM, a PCIe card, overheating, unstable power (PSU or VRM) or a firmware bug. Look at the events around it and follow the vendor's diagnostics before deciding which part to replace.
:::

::: danger Don't clear the SEL
Do not run `ipmitool sel clear` unless the process says so. The SEL is evidence for the next engineer and for the vendor (RMA).
:::

## Replacing a CPU (outline)

1. Confirm the ticket: server serial number, which socket (CPU1 / CPU2).
2. Shut down, **remove power cords**, wear the **wrist strap**.
3. Remove the heatsink: loosen the screws in the **order printed on it** (often a cross pattern).
4. Open the socket lever, lift the CPU straight up by the edges.
5. Check the socket for **bent pins** (LGA sockets have pins on the motherboard; they bend easily).
6. Clean the old thermal paste from the heatsink with isopropyl alcohol.
7. Seat the new CPU using the **notch / triangle mark** to align it. Never force it.
8. Apply new paste (if the heatsink does not come with it), refit the heatsink in the printed screw order.
9. Power on, check POST, check the SEL and that all cores and memory are detected.

## Useful commands (Linux)

```bash
lscpu                     # sockets, cores, threads, model
cat /proc/cpuinfo         # details for each logical CPU
dmesg | grep -i mce       # machine check errors in the kernel log
ras-mc-ctl --errors       # hardware errors recorded by rasdaemon
sensors                   # temperatures (lm-sensors)
```

::: tip Interview tip
If asked "the server is slow and hot", answer in layers: check the BMC temperature sensors → fans working? → airflow blocked or lid open? → thermal paste / heatsink seated? Only then suspect the CPU itself.
:::

::: info 📝 My notes

:::
