# 5.0 Network Troubleshooting

## 5.1 Network troubleshooting methodology

### CompTIA's Official Steps

| Step | Action                                                                           |                                                                                                                                                |
| ---- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Identify the problem                                                             | Gather `information` / Question `users` / `symptoms` / `changed` / Duplicate the problem if possible` Approach` multiple problems individually |
| 2    | Establish a theory of probable cause                                             | Question the `obvious`<br>Consider multiple `approaches` (`top-to-bottom` /` bottom-to-top` OSI model, divide and conquer)                     |
| 3    | Test the theory to determine the cause                                           | If confirmed, determine next steps<br>If not confirmed, establish a new theory or escalate                                                     |
| 4    | Establish a plan of action                                                       | `Resolve` the problem and identify potential `effects`                                                                                         |
| 5    | Implement the solution or escalate as necessary                                  |                                                                                                                                                |
| 6    | Verify full system functionality and implement preventive measures if applicable |                                                                                                                                                |
| 7    | Document                                                                         | Findings, actions, outcomes, and lessons learned throughout the process                                                                        |

---

## 5.2 Common cabling and physical interface issues

### Cable Issues

| Issue                              | Description                                                                |
| ---------------------------------- | -------------------------------------------------------------------------- |
| Incorrect cable                    | Wrong type / Speed / throughtput / Distance /STP vs. UTP / single vs multi |
| Signal degradation — Crosstalk     | Caused by `untwisted` / `alongside` cable pairs near the connector         |
| Signal degradation — Interference  | External `EMI` from motors, fluorescent lights, etc.                       |
| Signal degradation — `Attenuation` | Signal loss over `distance`                                                |
| Improper termination               | Not correctly terminated with the appropriate connector or techniques      |
| TX / RX transposed                 | Transmit and receive wires swapped                                         |
| Dirty connectors                   | May cause dBloss                                                           |
| Bend radius limitation             | May increase reflections and a decrease in signal strength                 |

### Interface Issues

| Counter                                 | Meaning                                                                                   |
| --------------------------------------- | ----------------------------------------------------------------------------------------- |
| Cyclic Redundancy Checksum (CRC) errors | Errors would be received if raw data is `accidentally changed` as it transits the network |
| Cyclic Redundancy Check                 | Calculating a checksum on data packets, ideal for detecting corruption                    |
| Runts                                   | Frames smaller than 64 bytes — collision or duplex mismatch                               |
| Giants                                  | Frames larger than 1518 bytes — MTU misconfiguration                                      |
| Drops                                   | Frames `dropped` due to buffer overflow or congestion                                     |
| Duplex settings                         | Switch ports + end devices                                                                |

### Port Status

| Status                | Meaning                                                               |
| --------------------- | --------------------------------------------------------------------- |
| `Error disabled`      | Port `shut down` by switch due to a `violation` (e.g., port security) |
| Administratively down | `Manually` shut down by admin (`no shutdown` command) / `disabled`    |
| Suspended             | Port `temporarily disable` by `STP` or `LACP` issue (policy)          |

### Hardware Issues

| Issue                       | Description                                                                  |
| --------------------------- | ---------------------------------------------------------------------------- |
| PoE — Power budget exceeded | Switch `cannot supply enough power` for all PoE devices                      |
| PoE — Incorrect standard    | Device and switch using different PoE standards / PoE, PoE+, PoE++           |
| Transceiver mismatch        | Incompatible SFP modules on each end / wavelength, fiber                     |
|                             | Different transceivers may cause different wavelength / like 1310nm vs 820nm |
| Transceiver signal strength | Too weak or too strong optical signal / Receiver Sensitivity                 |
| Card driver                 | May affect network speed when no up-to-date                                  |

---

## 5.3 Common network issues

### Switching Issues

| Issue                            | Cause                                                                                             |
| -------------------------------- | ------------------------------------------------------------------------------------------------- |
| Spanning tree protocol (STP)     | Preventing network loops                                                                          |
| Bridge Protocol Data Unit (BPDU) | Used by STP to prevent the bridge loops                                                           |
| STP — Root bridge selection      | Central reference point / bridge priorities                                                       |
| STP — Port roles                 | Root / Designated / Blocked / Issues / Resolution                                                 |
| STP — Port states                | Blocking / Listening(BPDU) / Learning / Forwarding / Issues / Resolution                          |
| Incorrect VLAN assignment        | Network `segmentation` issues / unable to communicate                                             |
| Access Control Lists             | Access control list blocking legitimate traffic<br>Which traffic is permitted and which is denied |

### Routing Issues

| Issue                | Cause                                                                                            |
| -------------------- | ------------------------------------------------------------------------------------------------ |
| Routing table issue  | Missing or incorrect routes                                                                      |
|                      | Stale Routes(no longer valid) / Misconfigured static routes / Dynamic Routing Protocol conflicts |
| Default routes issue | Missing or incorrect default gateway (`0.0.0.0/0`)                                               |
|                      | May prevent the user from accessing external networks                                            |

### Addressing Issues

| Issue                     | Description                                                                                           |
| ------------------------- | ----------------------------------------------------------------------------------------------------- |
| Address pool exhaustion   | DHCP scope ran out of available IPs / not releasing IP addresses properly                             |
| Incorrect default gateway | Clients `cannot reach` other networks / not same subnet                                               |
| Incorrect IP address      | Wrong IP assigned — may cause duplicate or unreachable                                                |
| Duplicate IP address      | Two devices share `same` IP — causes intermittent connectivity<br>ipconfig /release / ipconfig /renew |
| Incorrect subnet mask     | Improper network segmentation, causing devices to fail in communicating with each other               |

---

## 5.4 Common performance issues

### Wired Performance

| Issue                   | Description                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------ |
| Congestion / contention | `Too many` devices competing for bandwidth                                                 |
| Bottlenecking           | One link or device `limiting` overall throughput                                           |
| Latency                 | Measure of `time` for data reach / Round-trip time (RTT)                                   |
| Packet loss             | Packets not `reaching` destination                                                         |
| Jitter                  | variability in packet arrival times / freezes / delay                                      |
| choppy audio            | May cause by packet loss / latency / jitter                                                |
| Open                    | Cable was `cut` or `broken`                                                                |
| Short circuit           | `Unintended connection` between two points is allowing current to flow where it should not |
| Throughput              | `Actual` measure of how much data is successfully transferred                              |
| Bandwidth               | `Maximum` rate of data transfer across a given network                                     |

### Wireless Performance

| Issue                          | Cause                                                                               |
| ------------------------------ | ----------------------------------------------------------------------------------- |
| Interference                   | From other electronic devices / physocal obstruction / microwaves / cordless phones |
| Channel overlap                | Configure access points to use nonoverlapping channels - 1, 6, 11                   |
| Signal degradation or loss     | Distance / walls / interference / weaker signal                                     |
| Insufficient wireless coverage | Dead zone / need wireless site survey                                               |
| Client disassociation issues   | Client repeatedly `drops` from AP                                                   |
| Roaming misconfiguration       | Client fails to roam `between APs` smoothly / moving one AP to other AP             |

---

## 5.5 Tool or protocol to solve networking issues

### Software Tools

| Tool                                            | Use                                                                                                                                                  |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Protocol analyzer (`Wireshark`) /Packet Sniffer | Capture entire `network packet` -> DNS, contents, personal info / detecting `network-based` attacks                                                  |
| tcpdump                                         | `Packet` analyzer / captures or filters TCP/IP packets / .pcap / live traffic                                                                        |
|                                                 |                                                                                                                                                      |
| Ping                                            | Test `ICMP reachability` / test connectivity to target device                                                                                        |
| traceroute / tracert                            | Trace `path packets` / check each router `hop` / route -> Linux / cert -> Win                                                                        |
| nslookup                                        | Basic `DNS` query / `hostname` -> set type='something'                                                                                               |
| dig                                             | Detailed DNS query -> A, MX, or TXT / -> dig -t any example.com                                                                                      |
| ip / ifconfig                                   | Show / configure TCP/IP `network configuration` of a device / if -> Ubuntu / ip -> win                                                               |
| arp                                             | View ARP cache / IP-to-MAC address translation tables                                                                                                |
|                                                 |                                                                                                                                                      |
| Netstat                                         | Incoming and outgoing `connections` / routing tables / ports / `TCP` connections                                                                     |
| Nmap                                            | `Network scanning` tool / `Port scanner` - Determine which ports and services are open and available                                                 |
|                                                 | `-O` `Operating` system detection<br> `-sV` `Versions` of services running on open ports                                                             |
|                                                 | `-sT` initiates a `TCP` connect sca<br>`-sU` scanning `UDP` ports                                                                                    |
|                                                 | `-p` display a list showing the status (open/closed/filtered) of `ports`                                                                             |
|                                                 |                                                                                                                                                      |
| Link Layer Discovery Protocol (LLDP)            | `Open` / dynamically discovering and advertising capabilities of network devices on a local area network (neighbors) / VLAN / management information |
| Cisco Discovery Protocol (CDP)                  | `Cisco` / Share info about directly connected Cisco devices                                                                                          |
| Speed tester                                    | Measure internet bandwidth                                                                                                                           |
| PuTTY                                           | Free SSH / Telnet / Serial client for Windows — `connect to remote devices` for troubleshooting                                                      |
| Syslog                                          | Centralized log management solution / determine which service failed etc                                                                             |
| Hostname                                        | Hostname, computer name, and `NetBIOS` name are all the same                                                                                         |
|                                                 |                                                                                                                                                      |
| NetFlow analyzer                                | Perform monitoring, troubleshooting, inspection, interpretation, and synthesis of `network traffic flow data`                                        |
| Flow data analysis                              | Monitor and analyze `network traffic` patterns, including identifying high bandwidth usage                                                           |
| BitLocker                                       | Tool used to encrypt entire drives, including USB drives                                                                                             |

### Hardware Tools

| Tool                       | Use                                                                                                      |
| -------------------------- | -------------------------------------------------------------------------------------------------------- |
| Cable                      |
| Toner                      | Trace cable runs through walls/ceilings                                                                  |
| Cable tester               | Verify the `integrity` and `performance`                                                                 |
| Cable crimper              | Attach RJ45/RJ11 connectors to the end of a cable — used when making or repairing patch cables           |
| Cable certifier            | Verify that a cable `meets` its `specifications` such as the bandwidth, frequency, and length            |
| Punch down tool            | Terminate wires into keystone jacks or patch panels (110 block, Krone)                                   |
|                            |
| Cable snip                 | Used to cut copper cables into shorter `lengths` from a longer spool of wound cable                      |
| Cable stripper             | Remove the insulation or `outer` sheath from copper cables                                               |
|                            |                                                                                                          |
| Wi-Fi analyzer             | Scan wireless `channels` and `signal` strength                                                           |
| Spectrum analyzer          | Wireless network / Detect `frequency` spectrum of signals                                                |
|                            |                                                                                                          |
| Taps                       | Passive network taps for `traffic capture` / Creates a copy of the data packets                          |
| Traffic Access Point (TAP) | Silently intercepting network traffic `without` disrupting operations, making it ideal for this scenario |
|                            |                                                                                                          |
| Multimeter                 | Measures voltage / current / resistance / power delivery                                                 |
|                            |                                                                                                          |
| Fiber                      |                                                                                                          |
| Fiber light meter          | Measure the `power` in an optical `signal` over a fiber optic cable                                      |
| OTDR                       | Pinpoints the exact distance to fiber breaks, cuts                                                       |
| Visual fault Locator (VFL) | Find `breaks` in `fiber` using visible laser light                                                       |
| Link lights                | Fiber basic checking for connection                                                                      |

### Basic Networking Device Commands

| Command                | Output                                                                                         |
| ---------------------- | ---------------------------------------------------------------------------------------------- |
| show mac-address-table | `Cisco` /`MAC-to-port` mappings on a switch                                                    |
| show route             | Routing table / ip route                                                                       |
| show config            | Running or startup configuration                                                               |
| show arp               | ARP cache (IP-to-MAC mappings)                                                                 |
| show vlan              | VLAN database and `switch port` assignments                                                    |
| show power             | Power `consumption` and `status` of PoE ports on the device                                    |
| show running-config    | View the active (running) configuration on a Cisco network device                              |
|                        |                                                                                                |
| show interface         | Interface `status`, `errors`, counters / statistics for a given switchport on a `Cisco` switch |

#### command line

| Command                                             | Output                                                     |
| --------------------------------------------------- | ---------------------------------------------------------- |
| PERMIT SRCIP `IP` SPORT: ANY DSTIP:ANY DPORT `Port` |                                                            |
| DENY TCP ANY HOST 71.168.10.45 EQ 3389              | Block port 3389 from accepting connections on 71.168.10.45 |
| nbtstat –R                                          | Reload the cached name table from the LMHOST file          |
