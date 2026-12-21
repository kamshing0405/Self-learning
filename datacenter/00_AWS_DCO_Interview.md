# Data Center Operations (DCO)

[[toc]]

---

## Prologue

**DCO** stands for **Data Center Operations**: the engineers who work on the floor of an AWS data center. AWS services run on physical machines, and DCO looks after them. They replace a failed disk at 3 a.m., land new racks for more capacity, and remove old servers and their storage media without letting customer data leave the building.

The job is **hands-on with hardware and cabling**. It is not software development or cloud architecture. Typical work:

- **Break-fix**: find which part has failed (disk, DIMM, PSU, motherboard, NIC, optic) and replace it by following the SOP.
- **Incident response**: be the first responder on a 24/7 roster, mitigate the problem first, then escalate if needed.
- **Capacity**: rack, cable and power on new servers (landing), and take old ones out (decommissioning).
- **Media and security**: keep a chain of custody for every disk and destroy media on site.
- **Site and process**: keep the floor tidy (5S), manage spare parts, and make routine work faster and safer.

Interviews test two things at about equal weight: **technical fundamentals** (sections 1–9) and **Amazon's Leadership Principles** (section 10), both in English.

::: tip How to use this page
Read each section, then write the key points, your own examples and anything still unclear in the **📝 My notes** box below it. Answer the practice questions in section 11 out loud before you open the hints.
:::

---

## 1. Server Hardware (the core)

> This topic has its own pages under **Server Hardware** in the sidebar. Suggested reading order:

| # | Page | Focus |
|---|---|---|
| 1 | [Server Anatomy](/datacenter/server-hardware/01_ServerAnatomy) | Front, back and inside of a server; how tall 1U is |
| 2 | [ESD & Safety](/datacenter/server-hardware/02_ESDSafety) | Anti-static and safe lifting (always mention it in the interview) |
| 3 | [CPU](/datacenter/server-hardware/03_CPU) | Sockets, cores, threads, thermal throttling |
| 4 | [Memory (RAM)](/datacenter/server-hardware/04_Memory) | ECC, CE vs UE, finding a bad DIMM |
| 5 | [Storage](/datacenter/server-hardware/05_Storage) | HDD / SSD / NVMe, SMART, safe drive swaps |
| 6 | [RAID](/datacenter/server-hardware/06_RAID) | RAID 0/1/5/6/10, degraded state, rebuilds |
| 7 | [Power Supply (PSU)](/datacenter/server-hardware/07_PowerSupply) | 1+1 redundancy, A/B feeds |
| 8 | [Motherboard & BMC](/datacenter/server-hardware/08_MotherboardBMC) | BMC, IPMI, iDRAC / iLO, reading the SEL |
| 9 | [NIC](/datacenter/server-hardware/09_NIC) | Link speeds, link lights, link-down troubleshooting |
| 10 | [Boot Process](/datacenter/server-hardware/10_BootProcess) | POST → UEFI → PXE → OS |
| 11 | [Troubleshooting](/datacenter/server-hardware/11_Troubleshooting) | The 5-step method (a common interview question) |

::: info 📝 My notes

:::

---

## 2. Networking

> Related notes: [Network+](/networkplus/00_Overview), [CS 168](/cs168/01_Overview)

### 2.1 Fundamentals

- **OSI (7 layers)** and **TCP/IP (4 layers)**: L1 cables, L2 switch/MAC, L3 router/IP, L4 TCP/UDP
- **IPv4, CIDR and subnetting**; private ranges 10/8, 172.16/12, 192.168/16; IPv6 basics
- **MAC addresses and ARP**
- **VLANs**, trunk vs access ports
- **TCP vs UDP**, the three-way handshake
- **Common ports**: 22 SSH, 53 DNS, 67/68 DHCP, 80/443 HTTP/S, 161 SNMP
- How **DNS** and **DHCP** work
- Routing: static vs dynamic; know what **BGP** and **OSPF** are for

### 2.2 Subnetting cheat sheet

| CIDR | Subnet mask | Usable hosts |
|---|---|---|
| /24 | 255.255.255.0 | 254 |
| /25 | 255.255.255.128 | 126 |
| /26 | 255.255.255.192 | 62 |
| /27 | 255.255.255.224 | 30 |
| /28 | 255.255.255.240 | 14 |
| /29 | 255.255.255.248 | 6 |
| /30 | 255.255.255.252 | 2 |

Formula: usable hosts = 2^(32 − prefix) − 2

### 2.3 Data center network design

- **Spine-leaf** topology with a **ToR (Top of Rack) switch** in each rack
- Redundancy: dual uplinks, **LACP / link aggregation**

### 2.4 Troubleshooting tools

`ping`, `traceroute`, `ip addr` / `ifconfig`, `ethtool`, `show interface` (look for CRC errors, input errors and link flapping)

::: info 📝 My notes

:::

---

## 3. Cabling, Fiber and Test Equipment

> Fiber and optics have their own pages under **Fiber & Optics** in the sidebar. Copper and structured cabling are in [Cabling](/datacenter/05_Cabling).

| # | Page | Focus |
|---|---|---|
| 1 | [Fiber Basics](/datacenter/fiber-optics/01_FiberBasics) | SMF vs MMF, OM/OS grades and reach, bend radius |
| 2 | [Connectors & Polarity](/datacenter/fiber-optics/02_ConnectorsPolarity) | LC / SC / MPO, UPC vs APC, Tx→Rx, MPO gender and polarity |
| 3 | [Transceivers](/datacenter/fiber-optics/03_Transceivers) | SFP → QSFP-DD, SR/DR/FR/LR, DAC / AOC, DOM |
| 4 | [Test Equipment](/datacenter/fiber-optics/04_TestEquipment) | Scope, VFL, power meter, OTDR |
| 5 | [Cleaning & Inspection](/datacenter/fiber-optics/05_CleaningInspection) | Inspect → clean → inspect → connect |
| 6 | [Loss Budget](/datacenter/fiber-optics/06_LossBudget) | dB vs dBm, typical losses, a worked example |
| 7 | [Troubleshooting](/datacenter/fiber-optics/07_Troubleshooting) | Link down, CRC errors, flapping |

Quick recall: copper runs reach 100 m (Cat6a for 10G); **DAC** is for short in-rack runs; keep cables **labeled** and routed through patch panels and cable managers.

::: info 📝 My notes

:::

---

## 4. Data Center Facilities

> Related notes: [Power Distribution](/datacenter/06.2_PowerDistributionhierarchy), [Cooling](/datacenter/04.01_Coolingconcept), [Rack Design](/datacenter/09_rackdesign), [Fire Protection](/datacenter/13_Fireprotection), [Standard](/datacenter/07_Standard)

- **Power**: utility → **UPS** → **PDU** → rack, with a **generator** as backup and **A/B feeds** to each rack
- **Redundancy**: what N, N+1, 2N and 2N+1 mean
- **Cooling**: **hot aisle / cold aisle**, containment, CRAC / CRAH; ASHRAE recommends about 18–27 °C inlet air
- **PUE** = total facility power ÷ IT power; closer to 1 is better
- **Tier I–IV** (Uptime Institute)
- **Racks**: 1U = 1.75 in; 42U / 48U; heavy equipment at the bottom
- **Safety**: fire suppression (FM-200, pre-action sprinklers), **LOTO (Lockout/Tagout)**, safe lifting, PPE

::: info 📝 My notes

:::

---

## 5. Linux Basics

| Command | Purpose |
|---|---|
| `lscpu` | CPU details |
| `free -h` | Memory usage |
| `lsblk`, `df -h` | Disks and partitions |
| `dmidecode` | Hardware inventory (serial numbers, DIMMs) |
| `lspci` | PCI devices (NIC, RAID card) |
| `dmesg`, `journalctl` | System logs |
| `smartctl -a /dev/sda` | Disk health |
| `ipmitool sel list` | BMC event log |
| `ipmitool sensor` | Temperatures, fans, voltages |
| `ssh`, `grep`, `tail -f` | Everyday work |

::: info 📝 My notes

:::

---

## 6. Incident Response

- **Severity levels** (Sev1–Sev5): how many customers are affected, and is redundancy still covering it?
- Flow: **Detect → Triage → Mitigate → Resolve → Post-mortem**
- **Mitigate first, find the root cause later**
- **Escalation**: know when to call your lead or another team
- **COE (Correction of Errors)**: Amazon's post-mortem format, using the **5 Whys**
- Communication: post status updates at a regular interval during an incident

::: info 📝 My notes

:::

---

## 7. Security and Customer Data Protection

> Related notes: [Physical Security](/datacenter/08_PhysicalSecurity)

- **Media destruction**: drives never leave the data center intact; they are degaussed or shredded on site
- **Chain of custody**: every piece of media is tracked from removal to destruction
- Physical security: badge access, CCTV, man-traps, no **tailgating**
- **Least privilege**
- In one line: **customer data comes before everything else**

::: info 📝 My notes

:::

---

## 8. Cloud Concepts

- **Region → Availability Zone → data center** (the Hong Kong region is `ap-east-1`)
- IaaS / PaaS / SaaS
- What EC2, S3, EBS and VPC are, roughly
- Why redundancy and fault isolation matter so much

::: info 📝 My notes

:::

---

## 9. Process Improvement

- **Lean**, **Six Sigma (DMAIC)**, **Kaizen**, **5S**
- Metrics: **MTTR**, **MTBF**, SLA
- Prepare one story: "I improved a process, and here are the numbers that show it"

::: info 📝 My notes

:::

---

## 10. Amazon Leadership Principles

About **half of an Amazon interview is behavioral questions**. Answer each one with **STAR** (Situation, Task, Action, Result). Say "I", not "we", and give numbers in the result where you can.

These are the principles most often asked for DCO roles:

| LP | Prepare a story about… | My story (title) |
|---|---|---|
| **Customer Obsession** | Going beyond what a customer or user expected | |
| **Ownership** | Following something through when it wasn't your job | |
| **Dive Deep** | Finding a hard root cause | |
| **Insist on the Highest Standards** | Sticking to the process or quality bar under pressure | |
| **Bias for Action** | Deciding quickly under pressure | |
| **Deliver Results** | Hitting a goal despite obstacles | |
| **Learn and Be Curious** | Teaching yourself a new technology | |
| **Earn Trust** | Admitting a mistake | |
| **Invent and Simplify** | Making a process simpler | |
| **Frugality** | Doing more with fewer resources | |

The full list has 16 principles; also skim Are Right, A Lot; Hire and Develop the Best; Think Big; Have Backbone, Disagree and Commit; Strive to be Earth's Best Employer; and Success and Scale Bring Broad Responsibility.

### STAR template

**Story title:**

- **Situation:**
- **Task:**
- **Action:**
- **Result:**
- **Leadership Principle:**

::: info 📝 My notes

:::

---

## 11. Practice Questions

Answer out loud first, then open the hint.

1. A server won't power on. What do you do?
2. What is the difference between single-mode and multi-mode fiber?
3. A link keeps going up and down (flapping). How do you troubleshoot it?
4. In RAID 5, what happens when one disk fails? What about two?
5. How many usable IPs are in a /26 subnet?
6. You get three tickets of different severities at once. How do you prioritize them?
7. What is a hot aisle / cold aisle layout?
8. Why must you inspect and clean fiber connectors?
9. A disk needs to be decommissioned. How do you handle it?
10. Tell me about a time you made a mistake. (Earn Trust)
11. On your night-shift walk-through, several lights are out in a cold aisle and one exit sign is dark. A technician is due to replace hard drives in that aisle in 30 minutes. What do you do? (see [Lighting](/datacenter/light))

::: details Hints
1. Check the outside first: power cords, PDU, A/B feeds, PSU LEDs. Then the BMC/SEL, then reseat parts, then swap parts. Follow the SOP and log every step.
2. Core size (9 µm vs 50/62.5 µm), distance (km vs hundreds of metres), light source and wavelength (laser at 1310/1550 nm vs 850 nm), jacket colour (yellow vs orange/aqua/lime).
3. Check interface counters (CRC, input errors), then inspect and clean the connectors, reseat or swap the optic, swap the cable, then try another port. Change one thing at a time.
4. One failure: the array runs degraded with no data lost; replace the disk and it rebuilds. Two failures: the array fails and data is lost (RAID 6 survives two).
5. 62 (2^6 − 2).
6. Highest customer impact first (Sev1 before Sev3), and check whether redundancy is still holding. Tell the others about the delay and escalate if you can't cover them.
7. Racks face each other so fronts draw cold air from one aisle and backs exhaust hot air into the next. Containment stops the two from mixing.
8. A speck of dust on the end face adds loss and can damage the other connector when you mate them. "Inspect before you connect."
9. Verify the asset, record it in the chain of custody, keep it inside the secure area, then destroy it (degauss or shred) by the SOP and record that too.
10. A real mistake, what you did right away to fix it, what you changed so it won't happen again, and what you learned.
11. **Prioritize**: the dark exit sign is life safety, so raise it first (high-priority ticket, tell the shift lead). **Diagnose** the aisle lights (failed fixtures, tripped circuit or failed sensor; try the manual override) and ticket them with the exact location. **Don't work by guesswork**: if the rack face is too dark to read labels and serials, use task lighting or a head torch per the SOP, or reschedule; pulling the wrong drive from a degraded RAID array is far worse than a 30-minute delay. **Document** it and hand it over at shift change (Ownership, Insist on the Highest Standards). Likely follow-up: TIA-942 asks for 500 lux horizontal (at floor level) and 200 lux vertical (1 m above the floor).
:::

::: info 📝 My answers

:::

---

## 4-Week Study Plan

| Week | Topics | Done |
|---|---|---|
| 1 | Server hardware + Linux commands | |
| 2 | Networking fundamentals + subnetting practice | |
| 3 | Fiber / cabling / optics + facilities + incident response | |
| 4 | Write the LP stories, practise them in English, mock interviews | |

## Resources

- CompTIA **A+** (hardware) and **Network+** (networking): Professor Messer, free on YouTube
- AWS **Cloud Practitioner Essentials** (free)
- The Leadership Principles and interview tips pages on amazon.jobs
