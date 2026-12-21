# Physical Security in a Data Center

<br>

<img style='border-radius: 25px;' src="/image/depthofsecurity.png" alt="datacenterimage">

#### Defense in Depth

<br>

<img style='border-radius: 25px;' src="/image/datacenterprotection.png" alt="datacenterimage">

## 1. Perimeter / Site Layer

| Control                  | Description                                                       |
| ------------------------ | ----------------------------------------------------------------- |
| Site selection           | Avoid `flood` zones / `seismic` areas / Airport flight paths      |
|                          | No external signage identifying it as a "Data Center"             |
| Fencing                  | `Anti-climb` fences, `bollards`, vehicle barriers                 |
| Lighting                 | Full coverage with `no dark spots`                                |
| Landscaping              | Clear lines of sight / no vegetation that could conceal intruders |
| Guard house / checkpoint | Controlled entry, under-vehicle inspection                        |
|                          |                                                                   |

## 2. Building Layer

| Control                   | Description                                                                            |
| ------------------------- | -------------------------------------------------------------------------------------- |
| Entry control             | One or few `controlled entrances`; emergency exits open from the inside only           |
| Hardened structure        | `Reinforced` walls, bullet/impact-resistant glass, windowless or minimal-window design |
| Visitor management        | `Pre-registration`, ID verification, temporary `badges`, continuous escort             |
| Reception / security desk | Sign-in and item inspection                                                            |

## 3. Data Hall / Room Layer

| Control                             | Description                                                                           |
| ----------------------------------- | ------------------------------------------------------------------------------------- |
| Multi-factor authentication         | Badge + PIN, or badge + biometrics (fingerprint, iris, palm vein, facial recognition) |
| Anti-tailgating / anti-piggybacking | `Mantraps` (interlocking double doors), turnstiles, single-person portals             |
| Access levels                       | Access restricted by job role (least privilege)                                       |
| Item restrictions                   | No cameras / no storage media / screening where needed                                |

## 4. Rack / Cage Layer

| Control          | Description                                                     |
| ---------------- | --------------------------------------------------------------- |
| Rack locks       | Electronic or mechanical, with open-event logging               |
| Cages            | Physically isolated areas per customer (common in `colocation`) |
| In-rack sensors  | Door-open and vibration detection                               |
| Asset protection | Asset tags, RFID tracking                                       |

## 5. Surveillance and Detection

| Control                         | Description                                                                                                    |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| CCTV                            | Covers perimeter, entrances, corridors, and data halls; footage retained for a defined period (e.g., 90+ days) |
| Intrusion detection             | `Motion`, vibration, glass-break sensors, door contacts                                                        |
| 24×7 security operations center | Real-time monitoring and alarm response                                                                        |
| Audit logs                      | `Regular review` of badge swipe and visitor records                                                            |

## 6. People and Procedures

| Control                      | Description                                                                    |
| ---------------------------- | ------------------------------------------------------------------------------ |
| Security personnel           | On-site guards and patrols                                                     |
| Background checks            | For employees and contractors                                                  |
| Visitor / contractor control | Work orders and escort requirements                                            |
| Equipment movement           | `Approval` for move-in/move-out; secure drive disposal (degaussing, shredding) |
| Training                     | Social engineering awareness, emergency drills                                 |

## 7. Environmental and Infrastructure Protection

| Control                       | Description                                                                                     |
| ----------------------------- | ----------------------------------------------------------------------------------------------- |
| Fire protection               | Gas suppression (FM-200, Novec 1230), pre-action sprinklers, very early smoke detection (VESDA) |
| Power                         | UPS, generators, dual power feeds                                                               |
| Cooling                       | HVAC with temperature and humidity monitoring                                                   |
| Leak detection                | Sensors under raised floors and near cooling equipment                                          |
| Seismic / disaster resilience | Earthquake-resistant racks and structures                                                       |

## Related Standards

| Standard                             | Relevance                                                |
| ------------------------------------ | -------------------------------------------------------- |
| TIA-942                              | Data center infrastructure standard (Rated-1 to Rated-4) |
| Uptime Institute Tier Classification | Tier I–IV availability levels                            |
| ISO/IEC 27001                        | Annex A physical and environmental security controls     |
| SOC 2 / PCI DSS                      | Physical access requirements                             |

## Monitoring system

<img style='border-radius: 25px;' src='/image/DCIM.jpg'>

| DCIM                     | Description                                                 |
| ------------------------ | ----------------------------------------------------------- |
| Asset management         |                                                             |
| Power monitoring         |                                                             |
| Environmental monitoring |                                                             |
| Capacity planning        |                                                             |
| Change management        |                                                             |
|                          |                                                             |
| Notification             | Alert `persons` and `groups` relevant to the alarm detected |
|                          | Able to have `various thresholds                            |
|                          | By E-mail / SNMP / SMS / Audible alarm / Voice dialling     |
