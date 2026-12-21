# Routing

## What is Routing?

**Routing** is the process of determining how packets travel between machines that are not directly connected.

<img style='border-radius: 25px;' src='/image/routing.png'>

- **Routing** — routers communicate to populate `forwarding tables` (global process)
- **Forwarding** — receiving a packet, looking up the `next hop` in the table, sending it on (local process)

---

## Intra-Domain vs. Inter-Domain

| Type                   | Description                           | Protocols                        |
| ---------------------- | ------------------------------------- | -------------------------------- |
| **Intra-domain (IGP)** | Routing within a single local network | OSPF, IS-IS, RIP                 |
| **Inter-domain (EGP)** | Routing between different networks    | BGP (the only one used at scale) |

- Each network chooses its own intra-domain protocol
- All networks must agree on the **same** inter-domain protocol → BGP

---

## Model for Intra-Domain Routing

### Basic Topology

| Type                              | Description                                                                                                                                                                          |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Full Mesh Network Topology`      | Every machine is connected to every other machine<br> doesnt scale well                                                                                                              |
| `Single-Link Network Topology`    | Deploy links to connect up multiple machines <br> limited in the amount of bandwidth available to the machines                                                                       |
| `Network Topologies with Routers` | Combine the benefits of the full-mesh and single-link topologies <br> If a link goes down, the packet can take a different path through the network and still reach its destination. |

### The Network as a Graph

- **Nodes** — routers (squares) and end hosts (circles)
- **Edges** — links between machines
- **End hosts** don't participate in routing — they send everything to the **default route** (gateway router)
- **Routers** forward packets; they don't generate their own traffic
- **addressing** - assigns an address to each machine on the network

### Forwarding Tables

Each router has a **forwarding table** (also called a routing table):

| Destination | Next Hop |
| ----------- | -------- |
| A           | R1       |
| B           | R3       |
| C           | R3       |
| D           | R4       |

- The router `reads` the destination from the packet header and `forwards` to the corresponding next hop
- In practice, routers map destinations to **physical ports** (which wire to send it out on)
- **Destination-based forwarding** — all packets to the same destination go the same way

<br>

<img style='border-radius: 25px;' src='/image/singledestination.png'>

### Routing concept

| Type                 | Description                                                                                                       |
| -------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `Static Routing`     | Network operator manually populate the forwarding table.                                                          |
| `Least-Cost Routing` | Assign a numeric cost to every link, and look for routes that minimize the cost                                   |
| Validity             | `no loops`, no `dead ends`, no `black holes`<br>Validity must be evaluated globally, not just for a single router |

---

## Distance-Vector Routing

### How It Works

- Each router only knows about its `direct neighbors` and costs to reach them
- Routers share their routing tables with neighbors, who update their own tables
- Implements a `distributed Bellman-Ford` algorithm
  - Advertised cost + link cost to neighbor < best-known cost

<br>

<img style='border-radius: 25px;' src='/image/Distance-Vector.png'>

### Concept

1. Distributed Bellman-Ford Algorithm
   - Compute shortest paths to every destination, without any single router having a full view of the network
2. Updates From Next-Hop
   - Advertise to all your neighbors when the table updates
3. Resending
   - Advertisement interval
4. Expiring
   - Time to live(TTL) / countdown timer
5. Poisoning Expired Routes
   - Poison lets us detect busted routes faster
6. Split Horizon / Poison Reverse
   - Don't advertise back to the next-hop
7. Count to Infinity
   - Enforce a maximum cost

### Real-World Protocol

- **RIP (Routing Information Protocol)** — uses hop count as metric, max 15 hops

---

## Link-State Routing

### How It Works

Every router learns the `full network graph`, then runs shortest-path independently

1. Learn neighbors - saying hello to neighbors
2. `Flood` information across the network
3. Amplification - stop when receive same packet / solve the loop problem

### Advantages vs. Distance-Vector

|                    | Distance-Vector            | Link-State                |
| ------------------ | -------------------------- | ------------------------- |
| Topology knowledge | Only neighbors             | Full network graph        |
| Convergence        | Slower (count-to-infinity) | Faster                    |
| Privacy            | Hides topology             | Exposes full topology     |
| Scalability        | Better                     | Worse (stores full graph) |

### Real-World Protocols

- **OSPF (Open Shortest Path First)** — most common IGP
- **IS-IS (Intermediate System to Intermediate System)**

---

## Addressing and Scalability

<br>

<img style='border-radius: 25px;' src='/image/hierarchical_addressing.png'>

### IP Addresses

- 32-bit(8 bit network+ 24 bit host) (IPv4) or 128-bit (IPv6) addresses assigned to each interface
- Hierarchically structured — **network prefix** (who manages) + **host bits** (which host)

| Class | Description                     |
| ----- | ------------------------------- |
| A     | (0 + 7 + 24)(maybe too big)     |
| B     | (10 + 14 + 16)(best option)     |
| C     | (110 + 21 + 8)(maybe too small) |

### Classless Inter-Domain Routing(CIDR)

- Enables multi-layered hierarchical assignment of addresses
  - ICANN / RIRs / ISP / large organizations /small organization

### Writing IP address

Take each sequence of 8 bits and write it as an integer (between 0 and 255)

Slash notation for writing ranges of addressses

xxx.xxx.xxx.0 / 24 - `24` fixed bits

### Prefix Matching

Forwarding tables use **longest prefix match** — pick the most specific matching prefix.

| Prefix      | Next Hop                  |
| ----------- | ------------------------- |
| 0.0.0.0/0   | R1 (default)              |
| 10.0.0.0/8  | R2                        |
| 10.1.0.0/16 | R3 (more specific — wins) |

---

## IP Routing

<img style='border-radius: 25px;' src='/image/routers.png'>

Modern state-of-the-art router used by ISPs might have a line rate of up to `400 Gbps` per physical port

1. Data plane - handles forwarding packets / Nanosecond time scale
2. Control plane - routing protocols / network topology / Second time scale
3. management plane - Operator uses network management system to interact with router

### what inside a router

<img style='border-radius: 25px;' src='/image/routerinside.png'>

### Types of Packets

1. User pakcet
2. Control plan traffic - packets intended for the router itself
3. Punt traffic - intended for the user, but requiring extra processing

### Forwarding Pipeline

<br>
<img style='border-radius: 25px;' src='/image/forwarding_pipeline.svg'>

1. PHY - decode the signal into ones and zeros
2. MAC - link layer
3. Forwarding

- Parse - read specific bits of the packet
- Lookup - How to do it efficient - `Tries` algo - 32 nodes ->(O(1))
- Actions - checksum, TTL, special options, fragment packet

4. Quesing

## Inter-Domain Routing: BGP

### Autonomous Systems (AS)

- An **AS** is a network controlled by a single entity (e.g. AT&T, UC Berkeley, Google)
- Each AS has a unique **AS Number (ASN)**
- BGP routes between ASes, not individual routers
- Stub AS(sends and receives packets) / Transit AS(forwards packets on behalf of other ASes)
- Tier 1 ASes
- Policy-Based Routing

#### Gao-Rexford Rules for Routing Policies

If I'm offered multiple paths, pick the most `profitable` one

### BGP: Path-Vector Protocol

BGP is based on distance-vector but advertises the **full AS path** instead of just cost:

- Each AS announces which IP prefixes it can reach and the AS path to get there
- **Loop detection**: if your own ASN appears in the path, discard the advertisement
- Allows **policy-based** routing — pick routes based on business relationships, not just cost

### Business Relationships (Gao-Rexford Rules)

| Relationship | Description                            |
| ------------ | -------------------------------------- |
| **Customer** | Pays you to carry traffic              |
| **Provider** | You pay them to carry traffic          |
| **Peer**     | Mutual free exchange (settlement-free) |

**Import preference**: Customer routes > Peer routes > Provider routes

**Export rules**:

- Routes from customers → advertise to everyone (customers, peers, providers)
- Routes from peers/providers → advertise only to your `customers`

This ensures at least one side of every route is paying, making BGP economically stable.

### BGP Guarantee

If all ASes follow Gao-Rexford rules in a valley-free (hierarchical) AS graph, the network converges and all destinations remain reachable.
