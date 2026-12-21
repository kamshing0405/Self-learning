# Server Anatomy

> Part of **Server Hardware** · [Back to AWS DCO review](/datacenter/00_AWS_DCO_Interview)

A server is a computer built to run **24/7**, to be **managed remotely**, and to keep working when one part fails. Inside, it has the same parts as a desktop (CPU, memory, storage, power), but almost every part is built for **redundancy** and **easy replacement**.

## Server vs desktop

| | Desktop PC | Server |
|---|---|---|
| Uptime | Turned off at night | Runs 24/7 for years |
| Power supply | One | Two or more (**redundant**) |
| Memory | Non-ECC | **ECC** (detects and fixes bit errors) |
| Drives | Inside the case | **Hot-swap** bays at the front |
| Management | Keyboard and screen | **BMC**: remote power, console and logs over the network |
| Mounting | Tower on a desk | Slides into a **rack** |

## Form factors

- **Rack server**: the most common in data centers. Height is measured in **rack units (U)**.
  - **1U = 1.75 in = 44.45 mm**. Typical servers are 1U, 2U or 4U.
  - A standard rack is **19 in wide** and often **42U** tall.
- **Blade server**: thin servers that slide into a shared chassis, which supplies power, cooling and networking.
- **Tower server**: looks like a desktop; used in small offices, not in large data centers.

## Rack vs blade

**Analogy:** a rack server is a **detached house**, with its own power, water and air conditioning; if one breaks, the neighbours are fine. A blade is a **flat in an apartment building**: the building's utilities are **shared**, which saves space and money, but a building-wide failure hits every flat.

### What is shared?

| Component | Rack server | Blade server |
|---|---|---|
| CPU, memory | Own | Own |
| Drives | Own, many bays at the front | Own, but **few** (often 0–2) |
| **PSUs** | **Own** (usually 2) | **Shared**, in the chassis |
| **Fans** | **Own** | **Shared**, in the chassis |
| **Network switch** | External **ToR switch**, connected by cables | **Built into** the chassis (switch / interconnect module) |
| **Management** | Its own **BMC** | Its own BMC **plus** the chassis **management module** (e.g. HPE Onboard Administrator, Dell CMC) |

### Comparison

| | Rack server | Blade server |
|---|---|---|
| **Density** | High | **Higher** (e.g. 16 blades in a 10U chassis) |
| **Cabling** | **Many cables**: power × 2, network × 2, BMC for every server | **Few**: only the chassis is cabled; blades connect when inserted |
| **Failure domain** | **Small**: one failure affects one server | **Large**: a chassis backplane or module fault can affect **every blade** |
| **Expansion** | Good: many drive bays, PCIe slots, GPUs | Limited: little room for drives or large GPUs |
| **Vendor lock-in** | Low: any brand fits a standard 19-inch rack | **High**: blades only fit the same vendor's chassis |
| **Upfront cost** | Buy one server at a time | Must **buy the chassis first**, even before it is full |
| **Power & cooling** | Spread out | **Concentrated**: the room must support high power density |
| **Deployment** | Rails and cables for each server | Slide in and go |

### What changes for a DCO technician

| Task | Rack server | Blade server |
|---|---|---|
| Replace a drive | Pull it from the front | Often no drives, or **pull the whole blade** |
| Replace memory / CPU | Slide the server out on its rails, open the lid | **Pull the whole blade** out to a workbench |
| Replace a PSU / fan | That server's own PSU | The **chassis** PSU: first confirm the others can carry the **whole chassis** |
| Network issue | Cable, optic, ToR switch port | The chassis **switch / interconnect module** |
| Read logs | That server's **BMC / SEL** | The blade's BMC **and** the chassis management module |

::: warning
Shared chassis parts affect **every blade** in the chassis. Check redundancy before touching them.
:::

### Why large clouds mostly use rack servers

1. **Smaller failure domain**: each server fails on its own.
2. **No vendor lock-in**: hyperscalers design their own servers to control cost.
3. **Flexibility**: different services need different builds (GPUs, lots of storage).
4. They get blade-like benefits in other ways, e.g. **OCP Open Rack** uses a shared **busbar** at the back of the rack to power every server, which cuts cables and raises density without the lock-in.

Blades are still common in **traditional enterprise data centers** (banks, government, corporate IT).

::: tip Interview answer
"A **rack server** is self-contained, with its own PSUs, fans and NICs, cabled to a top-of-rack switch. A **blade** keeps only compute and memory and **shares power, cooling, networking and management** through the **chassis**. Blades give **higher density and less cabling**, but a **larger failure domain**, **vendor lock-in** and limited expansion, which is why large cloud providers mostly use rack-based, often custom, designs."
:::

## Front of a rack server

<img style="border-radius: 25px;" src="/image/server_front.svg" alt="Front of a rack server: drive bays, status LEDs, UID LED, power button, LCD and USB/VGA ports">

- **Drive bays** with hot-swap caddies (sleds)
- **Power button**
- **Status LEDs**: health (green / amber), drive activity
- **UID / Locate LED** (blue): you can turn it on remotely so the technician finds the right server
- Sometimes a small LCD or USB / VGA port for local access

## Rear of a rack server

<img style="border-radius: 25px;" src="/image/server_rear.svg" alt="Rear of a rack server: two PSUs, NIC ports, BMC port, PCIe slots and UID LED">

- **PSUs** (power supply units), usually two, each with its own power cord
- **NIC ports** for data traffic
- **BMC management port** (a separate network port just for remote management)
- **PCIe slots** for extra cards (network cards, GPUs, RAID controllers)
- A second **UID LED**, so you can find the server from the hot aisle as well

## Inside the chassis

<img style="border-radius: 25px;" src="/image/server_top_view.svg" alt="Top view of a dual-socket rack server with the lid off: front drive bays and backplane, a row of fans, two CPUs with DIMM slots on both sides, BMC chip, M.2 boot SSD and VRM on the motherboard, and at the rear two PSUs, PCIe risers, an OCP NIC and rear I/O. Air flows from front to rear.">

The parts are laid out along the airflow, front to rear:

- **Front**: hot-swap drives and the backplane that connects them.
- **Fans**: pull cool air in through the drives.
- **Middle**: CPUs with DIMM slots on both sides. DIMMs stand parallel to the airflow so air can pass between them. Each CPU controls the DIMMs next to it.
- **Motherboard**: BMC chip, M.2 boot SSD (the OS lives here, separate from the data drives) and VRMs (voltage regulators that feed the CPUs).
- **Rear**: PSUs (feed A and feed B), PCIe risers, the NIC and the BMC port: everything that needs a cable.

| Component | What it does | Detailed page |
|---|---|---|
| Motherboard | Connects everything | [Motherboard & BMC](./08_MotherboardBMC) |
| CPU + heatsink | Runs instructions | [CPU](./03_CPU) |
| DIMM slots | Hold the memory | [Memory](./04_Memory) |
| Drive backplane | Connects the front drive bays | [Storage](./05_Storage) |
| RAID controller / HBA | Manages the drives | [RAID](./06_RAID) |
| PSUs | Convert AC to DC power | [Power Supply](./07_PowerSupply) |
| NIC | Network connection | [NIC](./09_NIC) |
| Fans (fan wall) | Push air through the server | — |
| Riser cards | Turn PCIe slots sideways so cards fit in a short chassis | — |
| M.2 boot SSD | Holds the operating system | [Storage](./05_Storage) |
| VRM | Converts 12 V from the PSUs to the low voltage the CPU needs | — |

### How the parts connect

<img style="border-radius: 25px;" src="/image/server_connections.svg" alt="How server hardware connects: the CPU sits in the middle with RAM above it; over PCIe it connects to the NIC, the RAID card or HBA (which connects to the drives) and an optional GPU. Power flows from PDU A/B to the PSUs, the VRM and the CPU. The BMC connects to a separate management network and watches everything.">

The CPU is the hub. Three paths run through the server:

| Path | Flow | What to check when it breaks |
|---|---|---|
| **Data** | Network ⇄ NIC ⇄ CPU ⇄ RAM, and CPU ⇄ RAID card / HBA ⇄ drives | Link down, ECC errors, drive fault LEDs |
| **Power** | PDU A/B → PSUs → VRM → CPU and other parts | PSU failure or input lost |
| **Management** | Management network ⇄ BMC, which watches every part | SEL, sensors |

The BMC uses a **separate network** from customer data (**out-of-band management**), so you can still reach a server through the BMC when its data network is down.

## Airflow

Air goes **front to back**: cool air enters at the front (cold aisle), passes over the drives, CPUs and memory, and leaves hot at the back (hot aisle). This is why:

- **Blanking panels** must fill empty rack spaces, so hot air does not loop back to the front.
- **Missing fans or open lids** cause overheating: always close the lid after a repair.

## Hot-swap vs cold-swap

| Hot-swap (replace while running) | Cold-swap (power off first) |
|---|---|
| Drives (in caddies) | CPU |
| PSUs (if the other PSU is working) | Memory (DIMMs) |
| Fans (on most servers) | Motherboard |
| | Most PCIe cards |

A part you can replace on site is called a **FRU (Field Replaceable Unit)**. Most DCO tickets are "replace this FRU".

::: tip Interview tip
If asked "what is in a server?", go from the front to the back: drives → CPU and memory in the middle → PSUs, NICs and the BMC port at the rear. Then mention redundancy (2 PSUs, RAID, ECC) and remote management (BMC). This shows you understand **why** a server is built this way.
:::

::: info 📝 My notes

:::
