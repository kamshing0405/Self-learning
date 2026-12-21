# 1.0 Networking Concepts

## 1.1 OSI model (Open System interconnection)

| Layer         | Number     | Type of data | Description                                                              |
| ------------- | ---------- | ------------ | ------------------------------------------------------------------------ |
| Physical      | 1          | Bits         | Transmission of raw `bits` over a medium / Signaling, cabling, connectors |
| Data link     | 2          | Frames       | Node-to-node data transfer / `LLC` + `MAC`                               |
| Network       | 3          | Packets      | Logical `addressing`+ `routing` / best path                              |
| Transport     | 4          | Segments     | `End-to-end` communication/ reliable + transparent transfer / TCP or UDP |
| Session       | 5          | Data         | Setup, manages, termination of sessions <br> H.323 / RTP / NetBIOS       |
| Presentation  | 6          | Data         | Translation (ASCII / GIF / JPG) <br> `Data encryption`                   |
| Application   | 7          | Data         | User-facing network services <br> HTTP / POP3 / DNS / RDP                |
| Encapsulation | Lv7 to Lv1 |              |                                                                          |
| Decapsulation | Lv1 to Lv7 |              |                                                                          |

### Other concept

| Term                               | Description                                                                                                               |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Multiplexing                       | Enables simultaneous usage of baseband connection by `multiple users`                                                     |
| Windowing                          | `TCP Flow Control` / increase Throughput / Allows the clients to `adjust the amount` of data in each segment / before ACK |
|                                    | `Windowing size` / Allows the clients to `adjust the amount` of data in each segment / before ACK                         |
| Mac Table / CAM table              | Network switches to map physical MAC addresses to specific hardware switch `ports`                                        |
| Logical Link Control (LLC)         | Bridge between layers 3 and MAC layers / `flow + error control` / ensuring data integrity                                 |
| Media Access Control (MAC)         | Govern how multiple devices share a single physical communication / protocol access to the physical network               |
|                                    | CSMA/CA / CSMA/CD                                                                                                         |
| Address Resolution Protocol (ARP)  | link a device's IP address to MAC address on a LAN                                                                        |
|                                    |                                                                                                                           |
| Local Area Network (LAN)           | Covers a small geographic area like home and office / sharing resources like files and printers                           |
| Wide Area Network (WAN)            | Large geographic area like country                                                                                        |
|                                    |                                                                                                                           |
| Client machine                     | Device that accesses services, application                                                                                |
| Workstation                        | High-performance computer for specific work                                                                               |
| Data Terminal Equipment (DTE)      | Endpoint devices that connect to a piece of data communications equipment of DCE                                          |
| Data Communication Equipment (DCE) | Thing like switches, modems, hubs and bridge                                                                              |

---

## 1.2 Networking appliances, applications, and functions

### Physical and Virtual Appliances

| Device                         | Layer | Function                                                                                                      |
| ------------------------------ | ----- | ------------------------------------------------------------------------------------------------------------- |
| NICs                           | 1     | Network interface cards / Record MAC address                                                                  |
| Hub                            | 1     | Passive(Repeat) / active(Repeat + Boost) / Smart(Active) / `Broadcasts` all traffic to every port             |
| Switch                         | 2     | `Learning` / `Forwards` frames to specific port                                                               |
|                                |       | `Separate collision domains` / `Full-Duplex` / 1 broadcast                                                    |
| Router                         | 3     | Routes traffic between networks using `IP address`                                                            |
| Firewall                       | 3–7   | First configure / Use `ACL` / Filters traffic by rules / implicit deny                                        |
|                                |       | `Web Application Firewall`(WAF)                                                                               |
| IDS/IPS                        |       | Monitor + Detect / Respond + Prevent                                                                          |
|                                |       | `Snort` - Evaluate the entire packet and `check all` the alert rule                                           |
| Load balancer                  | 4–7   | `Round-robin` - distributes traffic equally                                                                   |
|                                |       | `Weighted round-robin` - Based on weight                                                                      |
| Proxy server                   | 7     | Intermediary for client requests / filtering website / May change IP                                          |
| Network-attached storage (NAS) | —     | `file-level` access / centralized data management                                                             |
| Storage area network (SAN)     | —     | `block-level` network / Fibre Channel over Ethernet(`FCoE`)(fibre / no Wan / layer 2) / `iSCSI`(Wan layer3,4) |
|                                |       | `FCoE` (Fibre Channel over Ethernet) - (fibre / no Wan / layer 2)                                             |
|                                |       | `iSCSI`(Internet Small Computer System Interface) - (Wan layer 3 / 4)                                         |
| Wireless access point (WAP)    | 2     | Hardware device that lets Wi-Fi devices connect to a wired local area network (LAN)                           |
| Wireless LAN Controller        | —     | Manages multiple APs centrally                                                                                |
| Remote Procedure Call (RPC)    | 5     | Lets a computer program run a function or procedure on another computer across a network                      |
|                                |       |                                                                                                               |
| Collision domain               |       | `Switch` / `Bridge` / `Router` / `NIC`                                                                        |
| Content delivery network (CDN) | —     | Group of distributed proxy servers / Caches content `closer to users`                                         |
| Repeater                       |       | Receives a signal and then rebroadcasts it to extend the distance covered by a network                         |

### Functions

| Function                      | Description                                                                                               |
| ----------------------------- | --------------------------------------------------------------------------------------------------------- |
| Virtual private network (VPN) | Encrypted tunnel to connect a less secure network                                                        |
|                               | PPTP VPN - Outdated VPN solutions                                                                         |
|                               | IPsec VPN - Traditional VPN solutions / require dedicated VPN client software                             |
|                               | SSL VPN - Uses the Secure Sockets Layer protocol in a standard web browser to provide secure / Clientless |
| Clientless VPN                | Remote / web browser                                                                                      |
| Direct Connect                | Dedicated private connection to `cloud` provider                                                          |
|                               | Enhanced security / Decreased latency                                                                     |
| Quality of service (QoS)      | Traffic `prioritization` / Bandwidth + Latency + Packet loss                                              |
|                               | `DSCP` (Differentiated Services Code Point) (layer 3)                                                     |
|                               | `CoS` (Class of Service) (layer 2)                                                                        |
|                               | `Bandwidth throttling` - slowing down internet                                                            |
| Time to live (TTL)            | Limits packet lifetime                                                                                    |
|                               |                                                                                                           |
| PAP                           | Transmits passwords in `plaintext` / making it vulnerable to interception                                 |
| CHAP / MS-CHAP                | Provide `some security` by not sending passwords directly                                                 |
| EAP-TLS                       | Mutual `authentication` and strong encryption                                                             |

---

## 1.3 Summarize cloud concepts and connectivity options

### Cloud Networking and Gateways

| Concept                                | Description                                                                                          |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Network functions virtualization (NFV) | Replaces physical / dedicated networking hardware / Run network functions as software                |
|                                        |                                                                                                      |
| Virtual private cloud (VPC)            | Isolated cloud network space                                                                         |
| Network security groups (NSG)          | `Cloud` firewall rules / control inbound + outbound traffic                                          |
| Network security lists                 | `Cloud Subnet-level` firewall rules                                                                  |
|                                        |                                                                                                      |
| Internet gateway                       | `Exit point` connecting a VPC to the public internet                                                 |
| Network Address Translation (NAT)      | `Translates` private IP addresses to a public IP address / scalability and availability for outbound |
|                                        | Need to create a `route` in the route table that directs traffic to the `NAT gateway`                |
| Static NAT                             | Allows mapping internal private IP addresses to `specific` public IP addresses                       |
| Port Address Translation (PAT)         | Allows multiple internal devices to share `one` public IP address / Use `port`                       |
| Resource Pooling                       | Multitenancy - multiple customers share the same physical hardware -> may result security issue      |
| Virtual network computing (VNC)        | Remote / no secure                                                                                   |
| Cloud Gateways                         | Intermediary devices that connect cloud environments with different networks                         |

### Deployment Models

| Model     | Description                                        |
| --------- | -------------------------------------------------- |
| Public    | Shared infrastructure (AWS, Azure, GCP)            |
| Private   | Dedicated to one organization                      |
| Hybrid    | Mix of public and private                          |
| Community | Collaborative effort between several organizations |

### Service Models

| Model | Provider manages                                                                                  | Customer manages |
| ----- | ------------------------------------------------------------------------------------------------- | ---------------- |
| SaaS  | Everything / Software / over the internet                                                         | Usage only       |
| PaaS  | Complete development and deployment environment                                                   | Apps, data       |
| IaaS  | Offers essential compute, storage, and networking resources on-demand, on a `pay-as-you-go` basis | OS, apps, data   |
| DaaS  | Provides virtual desktop infrastructure, not applications and software                            |                  |

### Other Key Concepts

| Concepts     | Description                                      |
| ------------ | ------------------------------------------------ |
| Scalability  | Ability to `grow` resources to meet demand       |
| Elasticity   | Automatically `scale` up/down based on load      |
| Multitenancy | Multiple customers share the same infrastructure |

---

## 1.4 Explain common networking ports, protocols, services, and traffic types

### Protocols and Ports

| Concept                             | Number                                                                   |
| ----------------------------------- | ------------------------------------------------------------------------ |
| Well-Known Ports                    | (0 – `1023`) 2^10                                                        |
|                                     | Port numbers range from 0 to 1023 and are reserved for specific services |
| Registered Port                     | (1024 - `49151`) 65536/4\*3=49152                                        |
| Dynamic, private or ephemeral ports | (49152 - `65535`) 2^16                                                   |
| Connectionless protocol             | ICMP / UDP / IP / IPX                                                    |

| Protocol                                     | Port      | Info                                                                                            |
| -------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------- |
| FTP                                          | 20/21     | 20 -> data transfer / 21 -> sending control (command + responses)                               |
| SFTP                                         | 22        | utilize SSH to encrypt                                                                          |
| TFTP                                         | 69        | No secure / fast / use UDP                                                                      |
| SMB (Server Message Block)                   | 445       | Sharing files, printers, and serial ports between devices on a LAN                              |
| SSH                                          | 22        | Secure `remote` login / encrypted tunnel -> may use in RPC                                      |
| Telnet                                       | 23        | No secure / Virtual terminal connection                                                         |
| SMTP                                         | 25        | Insecure / Sending outgoing emails from a client to a mail server                               |
| SMTPS                                        | 465 / 587 | Encrypt                                                                                         |
| POP3                                         | 110       | Download incoming emails from a remote server to a single local device                          |
| POP3S                                        | 995       |                                                                                                 |
| IMAP                                         | 143       | Retrieving emails from a server to a client at the Application layer                            |
| IMAP over SSL                                | 993       |                                                                                                 |
| DNS                                          | 53        | `DNS cache` - temporary local database stored by an OS / Speed up website loading times         |
| DHCP                                         | 67/68     | UDP - 67 / Client - 68 / IP address + subnet + gateways + DNS                                   |
| HTTP                                         | 80        | TCP / Stateless                                                                                 |
| HTTPS                                        | 443       |                                                                                                 |
| NTP                                          | 123       | UDP / Stratum 0 - atomic clock or GPS / 1 - Normal clock inquire / Symmetric Key Authentication |
| NTS                                          | 4460      | Network Time Security                                                                           |
| PTP                                          |           | Nanosecond                                                                                      |
| SNMP (Simple Network Management Protocol)    | 161/162   | `Proactive notification` / 161 -> manager polls agent / 162 -> agent sends `traps` to manager   |
| LDAP (Lightweight Directory Access Protocol) | 389       | Centralized authentication and directory services                                               |
| LDAPS                                        | 636       |                                                                                                 |
| Syslog                                       | 514       | Track and record system messages / use for monitor + troubleshooting + auditing                 |
| SQL Server                                   | 1433      |                                                                                                 |
| SQLnet                                       | 1521      |                                                                                                 |
| MySQL                                        | 3306      |                                                                                                 |
| RDP                                          | 3389      | TCP / Encrypt                                                                                   |
| SIP                                          | 5060/5061 | Real-time sessions / layer 7 / 5061 - secure                                                    |

### IP (Internet Protocol) Types

| Protocol                                 | Description                                                                                                                |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Internet Control Message Protocol (ICMP) | Type + code + checksum / report error /`diagnostic` status                                                                 |
| Transmission Control Protocol (TCP)      | Reliable / connection-oriented / RFC 793 (now RFC 9293)                                                                    |
|                                          | Acknowledgements (verify) / flow control (prevent overflow) / Windowing (define amount of data) / sequence numbers (order) |
|                                          | RDP                                                                                                                        |
| User Datagram Protocol (UDP)             | Fast / `connectionless` / low latency / stateless                                                                          |
|                                          | DNS / DHCP / TFTP / NTP / SNMP / VXLAN / RADIUS                                                                            |
| Generic Routing Encapsulation (GRE)      | Cisco / Tunnel protocol / wrap data packets / P2P network connection                                                       |
|                                          | Need IPSec / Commonly use VPNs                                                                                             |
| IPSec                                    | Transport mode (encrypts payload)/ Tunnel Mode (encrypt header / payload)                                                  |
|                                          | Authentication `Header`(AH) -> `Integrity` + `authentication` + `no encryption`                                            |
|                                          | Encapsulating Security `Payload`(ESP) -> `Encryption` + `integrity`                                                        |
|                                          | Internet Key Exchange (IKE) -> Setup secure communication                                                                  |
|                                          | Automates authentication and the `exchange of encryption keys` between two network peers                                   |

#### TCP Three-Way Handshake

Establishes a connection before data transfer:

| Step | Sender | Message   | Description                       |
| ---- | ------ | --------- | --------------------------------- |
| 1    | Client | `SYN`     | Client requests connection        |
| 2    | Server | `SYN-ACK` | Server acknowledges and responds  |
| 3    | Client | `ACK`     | Client confirms — connection open |

#### TCP Connection Termination (FIN)

Graceful close — both sides agree to end the connection:

| Step | Sender | Message | Description                         |
| ---- | ------ | ------- | ----------------------------------- |
| 1    | Client | `FIN`   | Client done sending, requests close |
| 2    | Server | `ACK`   | Server acknowledges                 |
| 3    | Server | `FIN`   | Server also done sending            |
| 4    | Client | `ACK`   | Client confirms — connection closed |

#### Other Flag

| Flag  | Description                                                |
| ----- | ---------------------------------------------------------- |
| `RST` | Stop communicating and drop the connection                 |
| `PSH` | Bypass internal buffers and process data immediately       |
| `URG` | Packet contains priority data that should "jump the queue" |

### Traffic Types

| Type      | Description                                                            |
| --------- | ---------------------------------------------------------------------- |
| Unicast   | One sender → `one` receiver                                            |
|           | HTTP / HTTPS / TCP / FTP / SSH / Telnet / SMTP                         |
| Multicast | One sender → `group` of receivers                                      |
| Anycast   | One sender → `nearest` receiver in a group / `IPv6` (also IPv4, e.g. DNS)|
|           | Efficient routing of data / Reduced latency / Improved fault tolerance |
| Broadcast | One sender → `all` devices on segment / only `Ipv4`                    |

---

## 1.5 Compare and contrast transmission media and transceivers

### Wireless

| Type             | Notes                                                                                                         |
| ---------------- | ------------------------------------------------------------------------------------------------------------- |
| 802.11 standards | Wi-Fi                                                                                                         |
| Cellular         | 5G `NR` + 3 frequency bands / 4G `LTE`/ 3G `HSPA+` / `EV-DO`                                                  |
|                  | LTE-Advanced vs 4G LTE -> Higher Spectral Efficiency / Lower Latency / Carrier Aggregation                    |
| Satellite        | Long range, high latency affected by `weather` conditions                                                     |
| Microwave        | Ideal for `mountainous` regions / need line-of-sight                                                          |
| HF Radio         | `Long-distance` or intercontinental communication without relying on cell towers, the internet, or satellites |
| Transmit Power Control (TPC) | Wi-Fi (802.11h) / devices adjust their transmitting power levels |
| Channel bonding  | Combines network or internet connections / increase speed and reliability                                     |

### Wired

| Type                          | Notes                                                                                                      |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 802.3 standards               | Ethernet                                                                                                   |
| Properties                    | Transmission speeds / distance / duplex                                                                    |
|                               | EMI / Frequency / Attenuation                                                                              |
|                               |                                                                                                            |
| Coaxial cable                 | `Cable` TV / medium-speed + protect against EMI / copper + insulation + shield                             |
|                               | `RG-59` not used / `RG-6` -> 1gb 300 meters                                                                |
|                               | F-type connector / `BNC` - Push and twist                                                                  |
| `DOCSIS`                      | Optimize data transmission over the existing `cable infrastructure`, offering compatibility and efficiency |
|                               |                                                                                                            |
| Unshielded Twisted Pair (UTP) | Cost-effective / Flexible / lightweight / no shielding / susceptible to EMI                                |
| Shielded Twisted Pair (STP)   | Shielding / reduces EMI + crosstalk                                                                        |
|                               |                                                                                                            |
| Fiber optic                   | Long-range / high-speed applications                                                                       |
| Single-mode fiber (SMF)       | Long distance (>500 meters) / immune to interference                                                       |
| Multimode fiber (MMF)         | High-speed / short distance / immune to interference                                                       |
|                               |                                                                                                            |
| Twinaxial cable               | Cost efficiency / `short-range` / high-speed / 10 Gbps or more at 10 meters / SATA 3.0                      |
| Direct attach copper (DAC)    | Switches to routers or servers / `Product` / `Short-range`(1-10m) / SFP+、QSFP+ / 10, 40, 100Gbps          |
|                               |                                                                                                            |
| Plenum vs. non-plenum         | Plenum-rated cables are `fire-resistant`, required in `air spaces`                                         |
|                               |                                                                                                            |
| `RS-232`                      | Legacy `serial` standard for point-to-point communication / `DB-9` connector                               |

### Connector Types

<br>
ST, SC, LC(single), LC(duplex), FC

<img style='border-radius: 25px;' src='/image/cable.png'>
<br>

| Connector                      | Use                                                                  |
| ------------------------------ | -------------------------------------------------------------------- |
| SC (Subscriber connector)      | Square share / `larger` and less space-efficient / push-pull / fiber |
| LC (Lucent connector)          | Small form factor / ideal for `modern` / push-pull / fiber           |
| ST (Straight tip)              | `Old` standard / Twist-lock / mostly MMF / Tx port + Rx port         |
| MTRJ                           | Transmit and receive fibers into a `single` ferrule / TX+RX          |
| `MPO`                          | Multi-fiber push on / use in `high-density`                          |
|                                |                                                                      |
| RJ11                           | `Phone lines` / 6P2C                                                 |
| RJ45                           | Ethernet / with cat 5e or higher / 8P8C                              |
|                                |                                                                      |
| Punch-down block / `110 block` | Used to connect `Cat 5e` or above networks in an MDF or IDF          |

```
Transmission Media

│────────────────────────
├── Copper —— transmits electrical signals, affected by EMI
│ ├── UTP (Unshielded Twisted Pair)
│ ├── STP (Shielded Twisted Pair)
│ ├── Coaxial Cable —— cable TV / legacy Ethernet
│ └── Twinaxial Cable —— commonly used to make DAC
│
├── Fiber Optic —— transmits light signals, unaffected by EMI
│ ├── SMF (Single-Mode Fiber) —— long distance
│ └── MMF (Multi-Mode Fiber) —— short distance, lower cost
└────────────────────────
```

### Cable Type Identification

| Type                                 | Notes                                                                                    |
| ------------------------------------ | ---------------------------------------------------------------------------------------- |
| Patch Cable / Straight-through       | 1→1, 2→2 / different type of device / T568A↔T568A or T568B↔T568B /                       |
| Crossover                            | 1↔3, 2↔6 / same type of device / T568A↔T568B                                             |
| Rollover                             | 1↔8, 2↔7, 3↔6, 4↔5 / Console Port (management)                                           |
| RJ-45 / T-568A                       | White/green, Green, orange/white, Blue, white/blue, Orange, white/brown, Brown<br>`GBOB` |
| RJ-45 / T-568B                       | White/Orange, Orange, white/green, Blue, white/blue, Green, white/brown, Brown<br>`OBGB` |
| `Plain Old Telephone Service` (POTS) | Short for plain old telephone service / middle two pins (pins 4 and 5)                   |
| Auto-MDIX                            | Modern switches auto-sense and adjust — no need to choose                                |

#### Ethernet Standards (IEEE 802.3)

| Standard    | Speed    | Medium              | Max Distance | Notes                                       |
| ----------- | -------- | ------------------- | ------------ | ------------------------------------------- |
| 10BaseT     | 10 Mbps  | UTP (Cat 3+)        | 100 m        | Legacy                                      |
| 100BaseTX   | 100 Mbps | UTP (Cat 5+)        | 100 m        | Fast Ethernet — most common legacy standard |
| 100BaseFX   | 100 Mbps | Multimode fiber     | 2 km         | Fast Ethernet over fiber                    |
| 1000BaseT   | 1 Gbps   | UTP (Cat 5e+)       | 100 m        | Gigabit Ethernet — standard today           |
| 1000BaseSX  | 1 Gbps   | Multimode fiber     | 550 m        | Short wavelength                            |
| 1000BaseLX  | 1 Gbps   | Single-mode fiber   | 5 km         | Long wavelength                             |
| 10GBaseT    | 10 Gbps  | UTP (Cat 6a+)       | 100 m        | 10 Gigabit over copper                      |
| 10GBaseSR   | 10 Gbps  | Multimode fiber     | 400 m        | Short range                                 |
| `10GBaseLR` | 10 Gbps  | `Single-mode fiber` | 10 km        | Long range                                  |

#### Summary

Ends in ("T"), distance is always 100m / Ethernet

S(Short) / L(Long) / F(fiber)

S-prefix (SX/SR) = short-range fiber (MMF) / L-prefix (LX/LR) = long-range fiber (SMF)

#### Twisted-Pair Cable Categories (ethernet)

| Category | Max Speed  | Max Distance | Notes                                      |
| -------- | ---------- | ------------ | ------------------------------------------ |
| Cat 5    | `100` Mbps | `100` m      | Obsolete                                   |
| Cat 5e   | `1` Gbps   | `100` m      | Reduced crosstalk vs Cat 5, block 110      |
| Cat 6    | `10` Gbps  | `55 m`       | Internal separator reduces crosstalk       |
| Cat 6a   | `10` Gbps  | `100 m`      | Augmented — supports full 100 m at 10 Gbps |
| Cat 7    | `10` Gbps  | `100 m`      | 600 Mhz                                    |
| Cat 8    | `40` Gbps  | `30 m`       | Data centers, short runs                   |

### Transceivers

| Form factor                   | Description                                                                                                   |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------- |
| SFP                           | Small form-factor pluggable / `single-channel` data link /`1` Gbps                                            |
| SFP+                          | Enhanced SFP - `10` Gbps / `single-channel` data link                                                         |
| QSFP                          | Quad small form-factor pluggable / `4` channel data link / `40/100` Gbps                                      |
| QSFP 28 / 56                  | Quad small form factor pluggable 28/ 56 `100 / 200` Gbps                                                      |
| Ethernet / Fibre Channel (FC) | Protocol carried by transceiver / High-speed networking technology designed specifically for storage networks |

### Fiber Connector Polish Types

| Type | Use                                 |
| ---- | ----------------------------------- |
| PC   | Slightly convex / 40 dB             |
| UPC  | More finely polished / blue / 50 dB |
| APC  | 8-degree angle / green / 60 dB      |

---

## 1.6 Compare and contrast network topologies, architectures, and types

### Topologies

| Topology             | Description                                                                       |
| -------------------- | --------------------------------------------------------------------------------- |
| Mesh                 | Every device connects to multiple others — high redundancy                        |
| Hybrid               | Combination of topologies                                                         |
| Star / Hub and spoke | All devices connect to a `central` node -> Switch / hub                           |
| bus                  | Connects directly to one `single central cable`                                   |
| Spine and leaf       | `Data center` architecture / `minimizes latency`                                  |
| Point to point       | Direct link between two devices                                                   |
| Ring                 | `FDDI` ring / `redundancy` using a minimum of two cables / passing around a token |

### Three-Tier Hierarchical Model

| Tier           | Function                                                                      |
| -------------- | ----------------------------------------------------------------------------- |
| Core           | High-speed `backbone` / responsible for `fast and reliable` routing           |
| Distribution   | Routing / `aggregates data` / routing between network segments                |
| Access         | Connecting endpoint / `end devices` (PCs, phones)                             |
| Collapsed core | Core and distribution combined into one layer / small to medium-size networks |

### Traffic Flows

| Flow        | Description                                                                                |
| ----------- | ------------------------------------------------------------------------------------------ |
| North-south | Traffic between inside network and `outside` (internet) / `South` - enter / `North` - exit |
| East-west   | Traffic between servers/services `within` the data center                                  |

---

## 1.7 Given a scenario, use appropriate IPv4 network addressing

### Public vs. Private

Benefit: Conservation of public IP addresses

| Range (RFC1918)                   | Class       | Use                                                        |
| --------------------------------- | ----------- | ---------------------------------------------------------- |
| `10`.0.0.0/8                      | A / 1-127   | Private / 3 octet -> host / small number of large networks |
| `172`.16.0.0 to 172.31.255.255/12 | B / 128-191 | Private / 2 octet -> host                                  |
| `192`.168.0.0/16                  | C / 192-223 | Private / 1 octet -> host                                  |
| 224.0.0.0 to 239.255.255.255      | D / 224-239 | `Multicast`                                                |
| 240.0.0.0 to 255.255.255.255      | E / 240-255 | Reserved / experimental                                    |
| `169`.254.x.x                     | —           | `APIPA` (Auto-assigned when DHCP fails) / 0.1 to 255.254   |
| `127.0.0.1`/ `::1`                | —           | Loopback / localhost                                       |

### Other concept

| Term                | Description                                                 |
| ------------------- | ----------------------------------------------------------- |
| Private IP          | `Reserved` for internal use behind a router or other NAT    |
| Octet               | 8 bit                                                       |
| IPv4 - Egress Flow  | Sends a packet to another device on a different subnet      |
| IPv4 - Ingress Flow | Receives a packet from another device on a different subnet |
| RFC1918             | Conservation of public IP addresses                         |

### Subnetting

| Term                                  | Description                                                                |
| ------------------------------------- | -------------------------------------------------------------------------- |
| Classless Inter-domain Routing (CIDR) | Notation like `/24` to determine size                                      |
| Variable Length Subnet Mask (VLSM)    | Use different mask sizes within a network                                  |
| Usable host                           | 2ⁿ − 2 / n = 32 - mask                                                     |
| Subnets                               | 2ⁿ s = number of bits borrowed from host portion (25 - 24 = 1)             |
| Network address                       | First address in a subnet — identifies the subnet (not assignable)         |
| Broadcast address                     | Last address in a subnet — sends to all hosts (not assignable)             |
| Default gateway                       | Router IP that hosts use to reach other networks (usually first usable IP) |

#### Subnet Cheat Sheet

| CIDR | Subnet Mask     | Subnets (from /24) | Usable Hosts | Host Range Example (192.168.1.0) |
| ---- | --------------- | ------------------ | ------------ | -------------------------------- |
| /24  | 255.255.255.0   | 1                  | 254          | .1 – .254                        |
| /25  | 255.255.255.128 | 2                  | 126          | .1 – .126 / .129 – .254          |
| /26  | 255.255.255.192 | 4                  | 62           | .1 – .62                         |
| /27  | 255.255.255.224 | 8                  | 30           | .1 – .30                         |
| /28  | 255.255.255.240 | 16                 | 14           | .1 – .14                         |
| /29  | 255.255.255.248 | 32                 | 6            | .1 – .6                          |
| /30  | 255.255.255.252 | 64                 | 2            | .1 – .2 (point-to-point links)   |
| /32  | 255.255.255.255 | —                  | 1            | Single host / loopback           |

#### How to Subnet — Step by Step

Given: `192.168.1.0/26`

1. **Subnet mask**: /26 → `255.255.255.192`
2. **Block size**: 256 − 192 = **64** (each subnet has 64 addresses)
3. **Usable hosts**: 64 − 2 = **62**
4. **Subnets**:

| Subnet | Network Address | First Host    | Last Host     | Broadcast     |
| ------ | --------------- | ------------- | ------------- | ------------- |
| 1      | 192.168.1.0     | 192.168.1.1   | 192.168.1.62  | 192.168.1.63  |
| 2      | 192.168.1.64    | 192.168.1.65  | 192.168.1.126 | 192.168.1.127 |
| 3      | 192.168.1.128   | 192.168.1.129 | 192.168.1.190 | 192.168.1.191 |
| 4      | 192.168.1.192   | 192.168.1.193 | 192.168.1.254 | 192.168.1.255 |

---

## 1.8 Summarize evolving use cases for modern network environments

### Software-Defined Networking (SDN) & SD-WAN

| Feature                   | Description                                                                                       |
| ------------------------- | ------------------------------------------------------------------------------------------------- |
| `Application aware`       | Intelligently identifies / `Routes traffic` / Prioritize traffic                                  |
| Zero-touch provisioning   | Devices configure themselves `automatically` / Remote deployment / need central                   |
| Transport agnostic        | Works over `any link type` (MPLS, broadband, LTE) / Simplifying management of the transport layer |
| Central policy management | `Single` pane of glass for all WAN policies                                                       |
|                           |                                                                                                   |
| Management Plane          | `Monitor` traffic conditions / status / administrators -> oversee the network                     |
| Control layer             | Decide how to route a `data` packet / how traffic should be prioritized                           |
| Application layer         | `Communication` resource requests or information about the network                                |
| Data plane                | Responsible for packet `forwarding`                                                               |

### Zero Trust Architecture (ZTA)

| Principle                     | Description                                                                                           |
| ----------------------------- | ----------------------------------------------------------------------------------------------------- |
| Least privilege access in ZTA | Deny by default / never trust, always verify                                                          |
| Policy-based authentication   | Every access request must be `authenticated` -> MFA, biometrics etc                                   |
| Authorization in ZTA          | Dynamic and strictly enforced before access / `context-aware` -> identity, location etc / per session |
| Least privilege access        | Grant `minimum access needed`                                                                         |

### SASE / SSE

```
SASE
    │
    ├── SD-WAN
    │
    └── SSE（Security Service Edge）
        │
        ├── SWG（Secure Web Gateway）
        ├── CASB（Cloud Access Security Broker）
        ├── ZTNA（Zero Trust Network Access）
        └── FWaaS（Firewall as a Service）
```

| Concept                          | Description                                                                                                                |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Secure Access Service Edge (SASE) | Combines WAN and `cloud-delivered` / provide `secure access` to applications and data for `remote users and branch office` |
| Security Service Edge (SSE)      | Security subset of SASE / Integrates `threat intelligence` / Leverages cloud-based security services / SWG / CASB / ZTNA   |
|                                  | SWG / CASB / ZTNA                                                                                                          |

### Infrastructure as Code (IaC)

| Concept                          | Description                                                                           |
| -------------------------------- | ------------------------------------------------------------------------------------- |
| Automation                       | Playbooks - Used to define `tasks` or `actions` to be executed in an automated manner |
|                                  | Templates - Predefined configurations or `patterns` that can be reused to automate    |
|                                  | Reusable tasks                                                                        |
|                                  |                                                                                       |
| `Configuration drift`/compliance | The gradual `misalignment` of network device configurations from their intended state |
| Upgrades                         | Automated version management                                                          |
| Dynamic inventories              | `Auto-discover` network devices                                                       |
| Source control                   | System for tracking changes / 4 item below                                            |
| Version control                  | Managing variations of configuration files to track changes over time                 |
| Central Repository               | Single source of truth                                                               |
| Conflict Identification          | Detect conflicts and preventing overwrites                                            |
| Branching                        | Allows developers to work on different features or fixes in isolation                 |
| Orchestration                    | Automation of network device configurations                                           |

### IPv6 Addressing

| Feature                                     | Description                                                                                                                                                                                                                                                                 |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mitigating address exhaustion               | `128-bit` addresses / Mitigating address exhaustion                                                                                                                                                                                                                         |
|                                             | 64 (48 (Global routing prefix) + 16 (subnet-ID)) + 64(interface-ID)                                                                                                                                                                                                         |
| Teredo `tunneling`                          | Transmit IPv6 `packets` over an existing IPv4 networks                                                                                                                                                                                                                      |
| `Dual` stack                                | Device can runs both IPv4 and IPv6                                                                                                                                                                                                                                          |
| `NAT64`                                     | Translates between IPv6 and IPv4                                                                                                                                                                                                                                            |
| SLAAC (Stateless Address Autoconfiguration) | Device generates its own IPv6 address using `EUI-64` + router prefix, no DHCP needed                                                                                                                                                                                        |
| `EUI-64`                                    | Auto-generates a 64-bit `IPv6 interface ID` from a `48-bit MAC address`                                                                                                                                                                                                     |
| Link-local                                  | `FE80::/10` — auto-assigned, used only within local network segment, not routable                                                                                                                                                                                           |
| Neighbor Discovery Protocol (NDP)           | IPv6 replacement for `ARP` — uses ICMPv6 messages to discover neighbors and routers<br>**NS** (Neighbor Solicitation) — find MAC for an IPv6 address<br>**NA** (Neighbor Advertisement) — reply with MAC<br>**RS/RA** — Router Solicitation / Advertisement for prefix info |
