# 3.0 Network Operations

## 3.1 Organizational processes and procedures

### Documentation

| Document                      | Description                                                                                                                          |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Physical diagrams             | Actual `hardware` locations and `physical connections`                                                                               |
| Logical diagrams              | Data flows / IP addresses, VLANs, routing between networking devices                                                                 |
| Rack diagrams                 | Equipment layout within racks                                                                                                        |
| Cable maps and diagrams       | Cable runs, labels, patch locations                                                                                                  |
| Network diagrams              | Layer 1 (physical), Layer 2 (switching), Layer 3 (routing) / device, port, route traffic                                             |
| Asset inventory               | Hardware, software, licensing, warranty support                                                                                      |
| IP address management (IPAM)  | Track and manage the allocation of IP addresses to ensure efficient usage                                                            |
| Service-level agreement (SLA) | Defines uptime / performance expectations / escalation process                                                                       |
| Wireless survey / Heat map    | Visual map of wireless signal coverage                                                                                               |
| Wiring diagram                | Clearly label which cables are connected to which ports                                                                              |
| Site survey                   | Wireless - planning and designing a wireless solution / wireless coverage, data rates, network capacity, roaming capability, and Qos |

### Life-Cycle Management

| Phase                | Description                                                                                                                               |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| EOL (End-of-life)    | Vendor stops selling the product                                                                                                          |
| EOS (End-of-support) | Vendor stops providing updates and support                                                                                                |
| Software management  | Patches / bug fixes, OS updates, firmware updates                                                                                         |
| Patch management     | Process of distributing and applying updates to software to prevent vulnerabilities from being exploited / no patching in zero-day threat |
| Decommissioning      | Proper removal and disposal of retired equipment                                                                                          |

### Change Management

| Phase                                      | Description                                                       |
| ------------------------------------------ | ----------------------------------------------------------------- |
| Request process tracking / service request | All changes must be documented and approved before implementation |

### Configuration Management

| Type                          | Description                                                                                   |
| ----------------------------- | --------------------------------------------------------------------------------------------- |
| Production configuration      | Active running config on devices / tested and approved settings and parameters when operating |
| Backup configuration          | Saved copy in case of failure                                                                 |
|                               | Image - Contain the firmware and its configurations / `ALL`                                   |
|                               | Archive - Backup of the `configurations` for the network device                               |
| Baseline/golden configuration | Known-good reference configuration, used to restore a device to a known state                 |

---

## 3.2 Network Monitoring Technologies

### SNMP (Simple Network Management Protocol)

Monitoring solution that tracks the health and performance of devices across the network,including bandwidth usage, uptime, and potential hardware failures.

| Component                         | Description                                                                                                       |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| SNMP Traps                        | `Unsolicited` alerts sent from agent to manager / Proactive monitoring                                            |
| Granular trap                     | Single key-pair value / Unique object identifier (OID) number and a value for that OID.                           |
| Verbose trap                      | Set of key-pair values / Contain all the information about a given alert or event as its payload                  |
| Management Information Base (MIB) | Manage data in hierarchical namespace containing OID                                                              |
| Object identifiers (OID)          | Variable that can be read or set using the SNMP protocol                                                          |
| SNMP v2c / extension of SNMP      | `Community strings` (plaintext), bulk queries / Simplicity and effectiveness in network monitoring and management |
| SNMP v3                           | `Authentication` + `encryption` — recommended                                                                     |
|                                   | `USM`(User-based Security Model) prevent tampering                                                                |

### Monitoring Methods

| Method                                           | Description                                                                                                                                                                                         |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Flow data                                        | Capturing and analyzing metadata about network traffic / Traffic patterns, bandwidth usage                                                                                                          |
| Packet capture (pcap)                            | Full packet `data capture file` for `deep` analysis                                                                                                                                                 |
| Baseline metrics                                 | Standard level of normal network perfoermance                                                                                                                                                       |
| `Anomaly alerting/notification`                  | Alerts when traffic `deviates from baseline` / thresholds                                                                                                                                           |
| Log aggregation — Syslog collector               | Centralized collection of syslog messages (UDP port `514`)                                                                                                                                          |
| Security Information and Event Management (SIEM) | Platform / Aggregate and analyze its `security logs` / `Real-time` correlation rules                                                                                                                |
| API integration                                  | Pull monitoring data programmatically                                                                                                                                                               |
| Port mirroring                                   | Copy traffic from one port to a monitoring port (SPAN) / withour impacting the network's performance                                                                                                |
| Traffic Access Point(TAP)                        | `Physical` inline device that passively copies all traffic — captures `both directions` without impacting network<br>Unlike port mirroring, TAP is `hardware-based` and cannot be disabled remotely |

#### Syslog Severity Levels

| Level | Name          | Description                        |
| ----- | ------------- | ---------------------------------- |
| 0     | Emergency     | System is `unusable`               |
| 1     | Alert         | Immediate `action` required        |
| 2     | Critical      | Critical `conditions`              |
| 3     | Error         | Error `conditions`                 |
| 4     | Warning       | Warning `conditions`               |
| 5     | Notice        | Normal but `significant` condition |
| 6     | Informational | General `informational` messages   |
| 7     | Debug         | `Debug`-level messages             |

### Monitoring Solutions

| Solution                 | Description                                                                                         |
| ------------------------ | --------------------------------------------------------------------------------------------------- |
| Network discovery        | Find devices maintaining an updated inventory of network `assets`                                   |
|                          | `Ad hoc`(manually) or `scheduled`(regular) scanning                                                 |
| Traffic analysis         | Examining the `data packets` flowing thhrough the network<br>Usage patterns, bandwidth, bottlenecks |
| Performance monitoring   | Track CPU, memory, interface utilization<br>Evaluate the health and efficiency of the network       |
| Availability monitoring  | Operational nad accessible                                                                          |
| Configuration monitoring | Tracking changes / alerts administrators to change                                                  |

---

## 3.3 Disaster recovery (DR) concepts

### DR Metrics

| Metric | Description                                                |
| ------ | ---------------------------------------------------------- |
| RPO    | Recovery Point Objective — max acceptable data loss (time) |
| RTO    | Recovery Time Objective — max acceptable downtime          |
| MTTR   | Mean Time To Repair — average time to fix a failure        |
| MTBF   | Mean Time Between Failures — average time between failures |

### DR Sites

| Site      | Description                                          |
| --------- | ---------------------------------------------------- |
| Cold site | Empty facility, no equipment — longest recovery time |
| Warm site | Facility with some equipment, not fully operational  |
| Hot site  | Fully operational mirror site — fastest recovery     |

### High-Availability Approaches

| Mode           | Description                                                         |
| -------------- | ------------------------------------------------------------------- |
| Active-active  | Both systems handle traffic simultaneously                          |
| Active-passive | Primary handles traffic, secondary is on standby / Failover Cluster |

### Testing

| Type                      | Description                                                   |
| ------------------------- | ------------------------------------------------------------- |
| Disaster Recovery testing | Ensuring the procedures are effective and up-to-date          |
| Tabletop exercises        | `Discussion-based` walkthrough of DR procedures               |
| Validation tests          | Actually `execution` of the disaster recovery processes       |
| Maintenance window        | Prepare in advance for the `scheduled` work to be carried out |

---

## 3.4 Implement IPv4 and IPv6 network services

### Dynamic Addressing — DHCP

| Concept             | Description                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------ |
| DHCP                | Assignment of IP addresses, subnets, mass gateways, and other networking parameters        |
| Reservations        | Reserved for use by a `specific` device                                                    |
| Scope               | `Range` of IP addresses available for assignment                                           |
| Lease time          | `How long` a client can use an IP before renewing                                          |
| Options             | Additional settings (gateway, DNS, NTP)                                                    |
| `Relay` / IP helper | Forward DHCP requests and responses between clients and servers across `different subnets` |
| Exclusions          | Not used for dynamic assignment / reserved for manual assignment                           |
| Name resolution     | Converting human-readable domain names into IP addresses                                   |

### Name Resolution — DNS

| Record Type | Description                                                                                                                                                                     |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DNS         | Naming system                                                                                                                                                                   |
| `DNSSEC`    | Designed to protect the `integrity` and authenticity of DNS data / no secure                                                                                                    |
| DoH         | DNS over HTTPS — encrypts DNS queries via HTTPS                                                                                                                                 |
| DoT         | DNS over TLS — encrypts DNS queries via TLS                                                                                                                                     |
| A           | IPv4 address                                                                                                                                                                    |
| AAAA        | IPv6 address                                                                                                                                                                    |
| CNAME       | Canonical name — `alias` to another name                                                                                                                                        |
| MX          | `Mail` exchange — specify the mail servers                                                                                                                                      |
| TXT         | human-readable information about a domain / hold text info for sources outside of the domain                                                                                    |
|             | Verifying domain ownership / implementing email security<br>Sender Policy Framework(SPF), DomainKeys Identified Mail(DKIM), DMARC                                               |
| NS          | Name server / delegating subdomains / specify the authoritative DNS servers for a domain or subdomain                                                                           |
| PTR         | Pointer — `map` an IP address to a domain name / reverse DNS lookup                                                                                                             |
| SRV         | Service record — `specifies` a `hostname` and `port` for `specific services` (e.g. SIP, XMPP, LDAP)<br>Format: `_service._proto.name TTL class SRV priority weight port target` |
| SOA         | Start of Authority - Indicates which Domain Name Server (DNS) is the `best source of information` for the specified domain                                                      |

#### Zone Type

| Zone Type             | Description                                                                                                                                                                |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Forward               | Resolves name → `IP`                                                                                                                                                       |
| Reverse               | Resolves IP → `name`                                                                                                                                                       |
| Authoritative         | Have final authority over its own `records` / directly answers the queries for domains it is responsible for / up-to-date                                                  |
| Non-authoritative     | `Cached` results from other servers / responsible for resolving domain names by storing and providing cached responses from authoritative DNS servers for external domains |
| Primary               | `Main` copy of zone data                                                                                                                                                   |
| Secondary             | `Read-only` copy of zone data                                                                                                                                              |
| Recursive DNS Queries | DNS server `queries` on behalf of the client<br>Performing the necessary steps to retrieve the definitive answer from an authoritative source                              |
| Hosts file            | Local file that overrides DNS (`/etc/hosts`) / simple form of local DNS / testing web site deplotments                                                                     |
| `Caching Server`      | Stores copies of frequently requested data                                                                                                                                 |
| Stub                  | `Necessary information` to identify the authoritative DNS servers of a zone / Aiding in DNS `queries`                                                                      |

### Time Protocols

| Protocol | Description                                                             |
| -------- | ----------------------------------------------------------------------- |
| NTP      | Network Time Protocol — synchronizes clocks (port 123)                  |
| PTP      | Precision Time Protocol — microsecond accuracy for industrial/financial |
| NTS      | Network Time Security — secure, authenticated NTP                       |

---

## 3.5 Network access and management methods

### VPN Types

| Type               | Description                                                                          |
| ------------------ | ------------------------------------------------------------------------------------ |
| Site-to-site VPN   | Connects two `entire` networks over the internet                                     |
| Client-to-site VPN | Individual user connects to `company` network                                        |
| Clientless         | `Browser-based` VPN, no software needed                                              |
| Split tunnel       | Only some traffic goes through VPN                                                   |
| Full tunnel        | All traffic goes through VPN / increase security / higher usage / slower performance |

### Connection Methods

| Method  | Description                                                                                                                |
| ------- | -------------------------------------------------------------------------------------------------------------------------- |
| SSH     | Encrypted command-line access / remote / secure channel                                                                    |
| GUI     | Graphical management interface (web UI)                                                                                    |
| API     | Real-time data exchange / `software` applications -> interact network devices / configuration / management                 |
| Console | Direct `physical connection` via serial/console cable                                                                      |
| PuTTY   | Free SSH/Telnet client for Windows(terminal emulator) — commonly used to `connect to routers, switches, and Linux servers` |

### Management Approaches

| Approach               | Description                                                                                                         |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Jump box / host        | First connect / intermediary / Providing secure access to and from isolated network segments                        |
| In-band management     | `Same` network paths for traffic and administrative tasks / performed when the network is operational               |
| Out-of-band management | `Separate` channels for traffic and administrative tasks / Allows for device management even if the network is down |

### Other concept

| Concept                           | Description                                                                                                                     |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Memorandum of Understanding(MOU)  | Non-binding / Provide some administrative controls to help mitigate the threat of data loss or theft                            |
| Non-Disclosure Agreement (NDA)    | Agreement between two parties that define what data is considered confidential and cannot be shared outside                     |
| Acceptable Use Policy (AUP)       | Set of rules that defines what users can and cannot do when using a company's computer network                                  |
| Chain of custody                  | Documentation that identifies `all changes` in the control, handling, possession, ownership, or custody of a piece of evidencee |
| Digital Signature Algorithm (DSA) | Used primarily for digital signatures                                                                                           |
