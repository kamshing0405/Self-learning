# 2.0 Network Implementation

## 2.1 Routing technologies

Routing is the process of `selecting paths` in a network along which to send network traffic.

### Static and Dynamic Routing

| Type    | Description                                                                                |
| ------- | ------------------------------------------------------------------------------------------ |
| Static  | `Manually` configured / no overhead / no auto-update / Lack of flexibility and scalability |
| Dynamic | Routes learned `automatically` via protocols                                               |

### Dynamic Routing Protocols

| Protocol                              | Type / Metric                                        | Standard                           | Note                                                                                                              |
| ------------------------------------- | ---------------------------------------------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Border Gateway Protocol (BGP)         | `Path` vector / `AS` path / Unlimited hops           | Open (internet routing between AS) |                                                                                                                   |
| Routing Information Protocol (RIP) v1 | `Distance` vector / `Hop count`                      | Open / `classful` / no VLSM        |                                                                                                                   |
|                                       | Easy to configure and has low overhead / 15 hops     |                                    |                                                                                                                   |
| RIP v2                                | `Distance` vector / `Hop count` / low cost / 15 hops | Open /`classless` / VLSM           |                                                                                                                   |
| OSPF                                  | `Link` state / `Cost` / Unlimited hops               | Unlimited / Open / VLSM            | IPv4 / Scalability / Quick / Large Enterprise Network / OSPF area - A logical division of the OSPF network / ECMP |
|                                       |                                                      |                                    | OSPF area - A logical division of the OSPF network / ECMP                                                         |
| EIGRP                                 | `Hybrid` / Composite (`bandwidth + delay`)           | `Cisco`/ `DUAL` /                  | Automatic summarization                                                                                           |
|                                       | Minimizes bandwidth / Unlimited hops                   |                                    |                                                                                                                   |

#### Concept for routing

| Concept                     | Description                                                                                       |
| --------------------------- | ------------------------------------------------------------------------------------------------- |
| Administrative Distance     | Learn and determine the trustworthiness of routes / `lowest` administrative distance is preferred |
| `Exterior` Gateway Protocol | BGP(EGP)                                                                                          |
| `Interior` Gateway Protocol | RIP / OSPF / EIGRP / IS-IS(IGP)                                                                   |
| Classless routing protocol  | RIPv2 / EIGRP / OSPF / IS-IS / BGP                                                                |
| Route poisoning             | Configure the routers to advertise failed routes with the addition of an infinite metric          |

### Route Selection

| Criterion                    | Description                                                                                   |
| ---------------------------- | --------------------------------------------------------------------------------------------- |
| Route Selection              | Determines the best path                                                                      |
| Administrative distance (AD) | `Trustworthiness` of routing source — lower = more preferred / used in many routing protocols |
| Prefix length                | Longer prefix wins (route selection process)                                                  |
| Metric                       | Protocol-specific cost (hop count, bandwidth, etc.) / determines the `best path`              |
| Optimize routing             | Configurate default Routes + Routing Tables                                                   |
| Convergence                  | All routers `learn` the route to all connected networks                                       |

### Address Translation

| Type                              | Description                                                                                                                                    |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Network Address Translation (NAT) | Maps private IP to public IP                                                                                                                   |
|                                   | Instances -> NAT gateway -> route in the route table that directs traffic to the NAT gateway                                                   |
| Port Address Translation (PAT)    | Many private IPs share one public IP (also called NAT overload)                                                                                |
| Port forwarding                   | `Redirects` a communication request from one address and port number combination to another while the packets are traversing a network gateway |

### First Hop Redundancy Protocol (FHRP)

| Concept          | Description                                                                                                                             |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| FHRP             | Provides a virtual `gateway` IP shared by `multiple` routers / If the active router `fails`, standby takes over automatically           |
| HSRP(Cisco)      | Allows multiple routers to `work together`, providing a `VIP address` to ensure continuous connectivity even if the active router fails |
|                  | VRRP (open standard), GLBP                                                                                                              |
| Virtual IP (VIP) | Shared IP address used by `FHRP` or `load balancers` / not tied to a specific physical network interface on a device                    |
|                  | Offer a single, consistent point of entry for clients                                                                                   |
| Subinterfaces    | Allow a `single physical interface` to be divided into `multiple logical interfaces`, enabling VLAN segmentation and routing            |

---

## 2.2 Switching technologies and Features

### VLAN (Virtual Local Area Network)

| Concept                        | Description                                                                                                                    |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| VLAN                           | Logical way to split a `single physical network` into multiple isolated virtual networks                                       |
|                                | Reduce broadcast traffic and isolate sensitive data                                                                            |
| Trunk link                     | `Traverse` the network to reach the router for internet access / allow multiple VLANs to pass through a single physical link   |
| VLAN Trunking Protocol (VTP)   | Allows VLAN created on `one switch` to be `propagated` to other switches / automatically synchronize VLAN configurations       |
| VLAN database                  | Configurations / Allows for the central management of VLANs across all switches                                                |
| SVI (Switch Virtual Interface) | `Virtual interface ` / `Layer 3` interface for a VLAN — enables inter-VLAN routing on a Layer 3 switch / connect to other VLAN |
| `Disable` auto-trunking(DTP)   | Prevent `VLAN hopping` attacks by ensuring that ports do not dynamically negotiate trunking                                    |
| Tagging                        | Allows multiple VLANs to be carried over a single physical link                                                                |
| VoIP Performance optimization  | improve the quality of its video and audio communications                                                                      |

### VXLAN (Virtual Extensible LAN)

| Feature                        | Description                                                            |
| ------------------------------ | ---------------------------------------------------------------------- |
| VXLAN                          | Encapsulates Layer 2 frames within Layer 3 `UDP` packets               |
|                                | 12-bit (4096) to 24-bit (16.78 million)                                |
| Data center interconnect (DCI) | Allows for `seamless` mobility of virtual machines between data center |
| VXLAN Network Identifier (VNI) | Differentiate between different VXLAN overlay networks / 24 bits       |

### Interface Configuration

| Setting                                  | Description                                                                                           |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `802.1Q` tagging                         | Standard for VLAN tagging on trunk links / used by bridges and switches in handling such frame        |
| `Native VLAN`                            | Default VLAN / Handle untagged `traffic` on a `trunk port` (on an 802.1Q)                                |
| Voice VLAN                               | Prioritize and separate voice traffic / QoS for voice over IP(VoIP)                                   |
| Link Aggregation Control Protocol (LACP) | Redundancy / Single logical link with more bandwidth / Combining multiple physical links              |
|                                          | Hashing algorithm -> Determines how `outbound traffic` is distributed across the aggregated links     |
| Speed                                    | Manually set or auto-negotiate interface speed                                                        |
| Duplex                                   | Switch ports and end devices / Half (one direction at a time) / Full (both directions simultaneously) |

### Spanning Tree Protocol(STP)

| Concept        | Description                                                          |
| -------------- | -------------------------------------------------------------------- |
| STP            | Prevents network loop                                                |
|                | One Designated Port is allowed per network segment in STP            |
| Root bridge    | lowest Bridge ID wins / Bridge Priority + MAC Address                |
| Port states    | Blocking → Listening → Learning → Forwarding (802.1D)                |
| Port roles     | Root / Designated / Alternate / Backup                               |
|                | blocked - does not forward user traffic but listens for STP messages |
| Alternate Port | Blocking / secondary path                                            |
|                | Can create redundant paths through the network                       |
| Backup Port    | Provide redundancy                                                   |

### MTU (Maximum Transmission Unit)

| Setting      | Size                                                               |
| ------------ | ------------------------------------------------------------------ |
| Standard MTU | 1500 bytes                                                         |
| Jumbo frames | 9000 bytes / used in data centers for storage / VM traffic / `SAN` |

---

## 2.3 Wireless Devices and Technology

### Channels

| Setting                  | Description                                                                         |
| ------------------------ | ----------------------------------------------------------------------------------- |
| Channel width            | 20 / 40 / 80 / 160 MHz —> wider = more `bandwidth` / faster but more `interference` |
| Non-overlapping channels | 2.4 GHz: 1, 6, 11 / 5 GHz: many                                                     |
| RSSI level               | Measure of the power level that a radio frequency / -90 -> bad coverage             |

### Frequency Options

| Band            | Notes                                                                                          |
| --------------- | ---------------------------------------------------------------------------------------------- |
| 2.4 GHz         | Longer range, more `interference`, 3 non-overlapping channels -> 1, 6, 11                      |
| 5 GHz           | Faster speeds, shorter range, more channels                                                    |
| 6 GHz           | Wi-Fi 6E / Wi-Fi 7, least congested                                                                |
| Band steering   | Automatically allocate devices between the 2.4GHz and 5GHz bands                               |
| Channel Bonding | Create a wider channel by merging two or more neighboring channels / increase channel `widths` |

### 802.11 Wireless Standards

| Standard   | Frequency       | Max Speed  | Notes                                               |
| ---------- | --------------- | ---------- | --------------------------------------------------- |
| 802.11a    | `5` GHz         | `54` Mbps  | Early 5 GHz, short range                            |
| 802.11b    | 2.4 GHz         | `11` Mbps  | Early 2.4 GHz, long range                           |
| 802.11g    | 2.4 GHz         | `54` Mbps  | Backward compatible with 802.11b                    |
| `802.11n`  | 2.4 / 5 GHz     | `600` Mbps | Introduced `MIMO`                                   |
| `802.11ac` | `5` GHz only    | 3.5 Gbps   | `MU-MIMO`, beamforming                              |
| 802.11ax   | 2.4 / 5 / 6 GHz | 9.6 Gbps   | OFDMA, better in dense environments                 |
| 802.11be   | 2.4 / 5 / 6 GHz | 46 Gbps    | Multi-Link Operation (MLO)                          |
| 802.11h    |                 |            | Dynamic Frequency Selection(more time needed) / TPC |

`MIMO` uses multiple antennas for transmission and reception, which results in `higher speeds`

### SSID

| Term                                    | Description                                                                                                                          |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| SSID                                    | Name assigned to a wireless network                                                                                                 |
| Basic Service Set Identifier (BSSID)    | `Unique identifier` that serves as the MAC address for a wireless AP                                                                 |
| Extended Service Set Identifier (ESSID) | Name covering multiple APs / allow wireless devices to roam seamlessly between different access points without needing to reconnect. |
| BSS                                     | Group of wireless devices operating with the same Access Point                                                                       |
| ESS                                     | Adding more APs to one Service Set                                                                                                   |

### Wireless Network Types

| Type           | Description                                                                                                             |
| -------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Infrastructure | Clients connect through an `AP` / common type of network for residential and commercial                                 |
| Ad hoc         | Direct peer-to-peer between devices / `no AP` / no internet access                                                      |
| Mesh           | APs connect wirelessly to each other                                                                                    |
| Point to point | Directional link between two buildings/locations                                                                        |
| Peer-to-Peer   | `No differentiate` between the clients and the servers, and every node can become a client and a server when requesting |
| Client-server  | Utilizes `specific` devices (servers) to provide services to requesters (clients)                                       |

### Encryption

| Protocol | Security Level                                                                                                |
| -------- | ------------------------------------------------------------------------------------------------------------- |
| WEP      | Uses `pre-shared key` / 24-bit IV                                                                               |
| `WPS`    | Push-button / Easy device pairing via `PIN` / brute-force attack (11,000 combinations)                        |
| WPA      | Use `TKIP`                                                                                                    |
| WPA2     | Use `CCMP` (AES-based) / Personal mode -> PSK / Enterprise -> centralized auth                                   |
| WPA3     | `SAE` / against offline dictionary attacks                                                                    |
|          | WPA2-PSK and WPA3-SAE do not utilize digital certificates / rely on pre-shared keys or password-based methods |

### Guest Networks

| Networks        | Description                                                                                              |
| --------------- | -------------------------------------------------------------------------------------------------------- |
| Guest           | Separate access networks that allow visitors limited internet                                            |
| Captive portals | user must go to specific `web page` / web-based login (not 802.1X; may use RADIUS behind it) / HTTP or DNS redirect |

### Authentication in Wireless Networks

| Type                               | Description                                       |
| ---------------------------------- | ------------------------------------------------- |
| Pre-shared key (PSK)               | Password `shared` with all users / lower security |
| Enterprise Authentication (802.1X) | Per-user authentication via `RADIUS` server       |

### Wireless Antennas

| Type                         | Radiation Pattern                                                |
| ---------------------------- | ---------------------------------------------------------------- |
| Omnidirectional / whip       | 360° — radiates in all directions                                |
| Unidirectional / Directional | Broadcast radio frequencies in a single direction                |
| Directional Patch            | Low profile / Mounted to a `wall` or a mast                      |
| bidirectional                | Two directions                                                   |
| Yagi                         | Specific type of Directional / high signal                       |
| `Parabolic`                  | Satellite TV / Curved dish                                       |
| High-gain vs Low-gain        | High -> longer range, narrower coverage / Low -> wider coverage, shorter range |

### AP Deployment Modes

| Mode        | Description                                                                                    |
| ----------- | ---------------------------------------------------------------------------------------------- |
| Autonomous  | Self-managed, standalone AP                                                                    |
| Lightweight | Managed centrally by a wireless controller / better performance in `high-density` environments |

---

#### IEEE 802 Standards Reference

| Standard  | Name                         | Description                                                                          |
| --------- | ---------------------------- | ------------------------------------------------------------------------------------ |
| `802.3`   | Ethernet                     | Wired LAN — defines Ethernet frame format and physical layer                         |
| `802.3ad` | Link Aggregation (LACP)      | Combines multiple physical links into one logical link — redundancy + load balancing |
| `802.3af` | PoE                          | Power over Ethernet — up to `15.4W` per port                                         |
| 802.3at   | PoE+                         | Enhanced PoE — up to `30W` per port                                                  |
| 802.3bt   | PoE++                        | Up to `60W` / `100W` per port — for high-power devices                               |
| `802.1D`  | Spanning Tree Protocol (STP) | Prevents Layer 2 loops by blocking redundant paths                                   |
| 802.1w    | Rapid STP (RSTP)             | Faster convergence than 802.1D — replaces blocked ports quickly                      |
| `802.1Q`  | VLAN Tagging                 | Adds `4-byte` VLAN tag to Ethernet frames on trunk links                             |
| `802.1X`  | Port-Based Authentication    | Requires credentials before network access — uses `EAP + RADIUS`                     |
| `802.11`  | Wi-Fi (general)              | Wireless LAN standard family                                                         |

---

## 2.4 Important factors of physical installations

### Installation Locations

| Location                              | Description                                                                              |
| ------------------------------------- | ---------------------------------------------------------------------------------------- |
| Intermediate Distribution Frame (IDF) | Floor/closet level wiring / distribute network connections closer                        |
| Main Distribution Frame (MDF)         | Building's main termination point                                                        |
| Demarcation point                     | Where the `provider's responsibility ends` and the customer's begins / usually near the MDF |

### Rack Considerations

| Factor                   | Description                                                                           |
| ------------------------ | ------------------------------------------------------------------------------------- |
| Switch racks             | Housing network switches and routers / `airflow` management                           |
| Server racks             | Designed for `denser` configurations / `higher` power load and cooling considerations |
| Rack size                | Measured in rack units (U), standard `42U` -> height                                  |
| Port-side exhaust/intake | Equipment airflow direction matters for cooling                                       |

### Cabling

| Component                | Description                                                                                                          |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| Patch panel              | Organizes and terminates structured cabling / centralized cable management/ Can be equipped with lockable mechanisms |
| Fiber distribution panel | Terminates and organizes fiber cables                                                                                |
| Lockable cabinets        | Secure physical access to equipment                                                                                  |

### Power

| Component                          | Description                                                                |
| ---------------------------------- | -------------------------------------------------------------------------- |
| Uninterruptible power supply (UPS) | Battery backup / `Safe shutdown` software integration                      |
| Redundant Power Supply             | Device has `two PSUs`, each fed from a separate A / B power source         |
| PDU                                | Power distribution unit — distributes power in rack / 42U                  |
|                                    | Metered PDU - provides real-time power usage data for each outlet          |
| HVAC                               | Heating Ventilation and Air Conditioning                                   |
| Generator                          | Converts motive power into electrical power for use in an external circuit |
| Power load                         | Electrical demand on a system                                              |
| Power level                        | Range of power travel                                                      |
| Voltage                            | Must match equipment requirements / 208 Volts(data center)                 |

### Environmental Factors

| Factor           | Description                                                                            |
| ---------------- | -------------------------------------------------------------------------------------- |
| Humidity         | Too high = condensation, too low = static / Corrosion and static buildup               |
| Fire suppression | `Clean agent systems` no water / halocarbon or inert gas                               |
|                  | `Pre-action system` sprinkler system / actuator and the sprinklers to be tripped prior |
|                  | `Wet pipe system` sprinkler system and pipes /avoid to use                             |
| Temperature      | Maintain 18–27°C for equipment health                                                  |

## Other concept

| Concept                            | Description                                                                                                                                                     |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dedicated leased line              | Special design for one company / Ensuring constant bandwidth and minimal latency                                                                                |
| SOCKS                              | layer 5 / network protocol that facilitates communication with servers through a firewall by routing network traffic to the actual server on behalf of a client |
| Session initiation protocol(SIP)   | Signaling protocol for initiating, maintaining, and terminating real-time sessions that include voice, video, and messaging applications                        |
| H.323                              | addresses `call signaling` and control, multimedia transport and control, and bandwidth control for point-to-point and multi-point conferences                  |
| Real-time Transport Protocol (RTP) | Network protocol for delivering audio and video over IP networks                                                                                                |
| Modulation                         | Process of varying one or more properties of a periodic `waveform` / OFDM, QAM, and QPSK                                                                        |
| Abnormal traffic                   | Unusual data or activity on a computer network                                                                                                                  |
| Smart lock                         | Integrates with network systems for remote access control and can log entry attempts                                                                            |
| Traffic Shaping                    | Delays certain network packets to smooth out traffic                                                                                                            |
