# 4.0 Network Security

## 4.1 Basic network security concepts

### Logical Security

#### Encryption

| Concept               | Description                                                                 |
| --------------------- | --------------------------------------------------------------------------- |
| Data in transit       | Encrypt `data moving` across the network that it remains secure and private |
|                       | VPN, HTTPS, SSL/TLS                                                         |
| Data at rest          | Encrypt stored on `physical data` (disk encryption)                         |
|                       | only accessible via proper cryptographic `keys` / Bitlocker                 |
| Symmetric Encryption  | Same key for both encryption and decryption / Fast and efficiency           |
|                       | (N(N-1))/2                                                                  |
| Asymmetric Encryption | Pairs of keys (Public + Private)                                            |
|                       | No distribution problem / need more time                                    |

#### Certificates & PKI

| Concept                         | Description                                            |
| ------------------------------- | ------------------------------------------------------ |
| Public Key Infrastructure (PKI) | Framework for issuing/managing `digital certificates`  |
| Self-signed certificates        | Certificate signed by `itself`, not trusted by default |
| Digital Certificates            | 802.1X / EAP-TLS                                       |
| Hardware Security Module (HSM)  | Store keys                                             |

#### Identity and Access Management (IAM)

| Method                                              | Description                                                                                                          |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| MFA (Multifactor Authentication)                    | Two or more verification factors / you know + you have                                                               |
| SSO (Single Sign-On)                                | One login for multiple systems                                                                                       |
| Federation                                          | Same identity to access multiple applications or services                                                            |
| LDAP (Lightweight Directory Access Protocol)        | Application protocol / distributed directory information services                                                    |
| SAML (Security Assertion Markup Language )          | `Open standard` / Exchanging authentication and authorization data between trusted parties                           |
|                                                     |                                                                                                                      |
| AAA                                                 | Authentication(identity) / Authorization / Accounting (track of activities)                                          |
| RADIUS (Remote Authentication Dial-in User Service) | `Centralized` AAA / Shared secret key -> secure connection between the network device and the RADIUS server / UDP    |
| TACACS+                                             | `Cisco` / `AAA` for network devices (port 49) / HTTP / `encryption` entire authentication process                    |
|                                                     |                                                                                                                      |
| OAuth (Open Authorization)                          | Allows third-party apps to access resources on behalf of a user without sharing passwords (e.g. "Login with Google") |
| Time-based authentication                           | Time limited code / TOTP (Time-based One-Time Password)                                                              |
| PAP (Password Authentication Protocol)              | Sends credentials in `plaintext`, no encryption, insecure, legacy only                                               |
| CHAP (Challenge Handshake Authentication Protocol)  | three-way handshake with hashed challenge, never sends `password` over network                                       |
| EAP (Extensible Authentication Protocol)            | Framework supporting multiple auth methods, used with 802.1X and VPN                                                 |
|                                                     | EAP-TLS (`certificates`) / PEAP (`password` inside TLS tunnel) / EAP-TTLS                                            |

#### Authorization

| Concept                               | Description                                                                                                                                                   |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Least privilege                       | Grant only the minimum access required                                                                                                                        |
| Role-based access control (RBAC)      | Permissions assigned by `role`, not individual                                                                                                                |
| Attribute-based Access Control (ABAC) | Access granted based on `multiple attributes` — user, resource, environment (e.g. department, time of day, location) — most flexible and granular model       |
| Discretionary Access Control (DAC)    | `Resource owner` decides who can access — users can grant permissions to others (e.g. standard Linux/Windows file permissions)                                |
| Mandatory Access Control (MAC)        | Regulated by a central authority based on different levels — `users cannot change` permissions (e.g. SELinux, government systems) / Highly secure environment |
| Geofencing                            | Location-based service / trigger a pre-programmed action / use GPS + RFID + Wifi                                                                              |

### Physical Security

| Control                              | Description                                        |
| ------------------------------------ | -------------------------------------------------- |
| Camera                               | Surveillance and deterrence                        |
| Locks                                | Restrict physical access to equipment              |
| Access control `vestibule` / mantrap | Only a single authorized person can get in or out  |
| Motion detectors                     | Sensors to spot `movement` in a specific area      |
| Proximity badge                      | Badge embeds an `RFID chip` into the card or badge |
| False Rejection Rate(FRR)            | Authorized users being denied access               |
| False Acceptance Rate (FAR)          | Incorrectly grant access to an unauthorized person |

### Deception and disruption Technologies

| Technology | Description                                   |
| ---------- | --------------------------------------------- |
| Honeypot   | Attract and trap attackers                    |
| Honeynet   | Network of honeypots                          |
| Honeyfile  | Appear lefitimate and contain attractive data |

### Common Security Terminology

| Term                  | Definition                                                                            |
| --------------------- | ------------------------------------------------------------------------------------- |
| Risk                  | Potential for `loss / damage` / destruction / Based on likelihood / impact            |
| Vulnerability         | `Weakness` that could be exploited                                                    |
| Vulnerability scanner | Program designed to assess computer systems, networks, or applications for weaknesses |
| Exploit               | `Method` used to take advantage of a vulnerability                                    |
| Threat                | Potential cause of harm / `source` -> insiders / natural / system                     |
| `CIA triad`           | Confidentiality, Integrity, and Availability(uptime)                                  |

### Audits and Regulatory Compliance

| Concept               | Description                                                                          |
| --------------------- | ------------------------------------------------------------------------------------ |
| Audits and regulatory | Legal and industry standards / Regular audits help verify compliance, weaknesses etc |
| Data locality         | `Laws` requiring data to stay within a specific country/region                       |
| PCI DSS               | `Payment Card` Industry Data Security Standards — for card payments                  |
| `GDPR`                | General Data Protection Regulation — `EU` data privacy law                           |
|                       |                                                                                      |
| HIPAA                 | Focused on `healthcare` data                                                         |
| SOX                   | Focused on `financial` reporting                                                     |

### Network Segmentation

| Segment Type                                     | Description                                                                                                           |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| Segmentation                                     | Splitting a computer network into `subnetworks` / increasing `performance` and improving `security through isolation` |
| IoT / IIoT (Internet of Things / Industrial)     | Isolate from main network                                                                                             |
|                                                  |                                                                                                                       |
| ICS (industrial control system)                  | Umbrella term                                                                                                         |
| SCADA (supervisory control and data acquisition) | Maintain sensors and control systems over large geographic areas                                                      |
|                                                  | Air-Gapped Network -> can physically separate SCADA systems from the corporate network                                |
| OT (operational technology)                      | Monitor, control, and automate physical devices, industrial equipment, and infrastructure                             |
| Guest                                            | Separate network for visitors — no access to internal resources                                                       |
| BYOD                                             | Policy for personal devices on corporate network / enrolled in an MDM system                                          |

---

## 4.2 Summarize various types of attacks and their impact to the network

### Network Attacks

| Attack                           | Description                                                                                                                       |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| DoS (Denial-of-service)          | Overwhelm one system to deny service / Disruption of legitimate user access to services                                           |
| DDoS                             | Attack from `many` sources simultaneously / Botnet(zombie) can be used to perform DDOS                                            |
|                                  | UDP floods / SYN floods                                                                                                           |
|                                  |                                                                                                                                   |
| Layer 2                          |                                                                                                                                   |
| VLAN hopping                     | Send packets from one VLAN to another                                                                                             |
|                                  | `Switch spoofing`(DTP) / `double tagging`                                                                                         |
| MAC Spoofing                     | Changing device's Media Access Control (MAC) address via software                                                                 |
|                                  | Solve: Configuring port security -> limit the number                                                                              |
|                                  |                                                                                                                                   |
| MAC flooding                     | Overflow switch `CAM table`, causing it to `broadcast` all traffic                                                                |
| ARP poisoning / spoofing         | Send `fake ARP` replies to associate attacker's `MAC` with victim's IP, on-path attack                                            |
|                                  | May cause ARP Cache Overflow / no administrative access                                                                           |
|                                  | Solve -> `DAI` / IPsec to encrypt ARP traffic                                                                                     |
|                                  |                                                                                                                                   |
| DNS spoofing                     | Return `fraudulent DNS responses` / redirect traffic                                                                              |
| DNS poisoning                    | Corrupt `DNS cache` to `redirect` users to malicious IP                                                                           |
|                                  |                                                                                                                                   |
| Rogue AP                         | `Unauthorized` access point on the network                                                                                        |
| Evil twin                        | Rogue AP mimicking a legitimate `SSID` to intercept traffic                                                                       |
| IP spoofing                      | Modifying the source address in the packet header to make the receiving computer system think the packet is from a trusted source |
| Rogue DHCP                       | `Unauthorized` DHCP server assigns wrong gateway / DNS to clients                                                                 |
|                                  | `DHCP snooping` - Mitigate the issue of a rogue DHCP server                                                                       |
|                                  |                                                                                                                                   |
|                                  |                                                                                                                                   |
| On-path attack                   | Positions `between` two communicating parties (formerly MitM)                                                                     |
|                                  | Intercepting communication / eavedropping / Session hijacking / manipulate data                                                   |
|                                  | ARP Poisoning, Spoofing / DNS Spoofing, Poisoning / Rogue Access Point / Evil twin / Rogue DHCP                                   |
|                                  |                                                                                                                                   |
| Advanced Persistent Threat (APT) | `prolonged`, stealthy cyberattack                                                                                                 |
| Hacktivist                       | Attacker that is motivated by a social issue or political cause                                                                   |
|                                  |                                                                                                                                   |
| Bluejacking                      | Sending of unsolicited messages over `Bluetooth` to Bluetooth-enabled devices                                                     |
| Frequency jamming                | Deliberately `flood RF signals` to disrupt wireless communication (Wi-Fi, Bluetooth, cellular)                                    |
|                                  |                                                                                                                                   |
| Malware                          | `Software` designed to harm, steal data, or gain unauthorized access                                                              |
| Viruses                          | `File` infector viruses / `Macro` viruses / `boost` sector viruses                                                                |
| Worm                             | Relicates itself in order to spread to other computers                                                                            |
| Spyware                          | Secretly `monitors` user activity and collects data without consent                                                               |
| Rootkit                          | Hides deep in the OS to give attackers `persistent` privileged access, hard to detect                                             |
| Trojan                           | Gain unauthorized access / steal sensitive data, and install other malicious software on a victim's device                        |
| Ransomware                       | Encrypts victim's files and demands `payment` to restore access (e.g. WannaCry)                                                   |
| Logic bomb                       | Code intentionally inserted into software / triggered by specific event                                                           |
| Deauthentication                 | Wireless client to disconnect from the wireless network and then reconnect                                                        |

### Social Engineering

| Attack           | Description                                                                            |
| ---------------- | -------------------------------------------------------------------------------------- |
| Phishing         | `Fake emails` / `messages` / `social media` to steal credentials or install malware    |
| Dumpster diving  | Searching `trash` for sensitive information                                            |
| Shoulder surfing | `Watching` someone enter credentials or PINs                                           |
| Piggybacking     | `Trick` employees into helping them gain unauthorized access into the company premises |
| Tailgating       | `Following` authorized person into restricted area                                     |
| Insider Threat   | Accidentally or inadvertently                                                          |

---

## 4.3 Network security features, defense techniques, and solutions

### Device Hardening

| Practice                            | Description                      |
| ----------------------------------- | -------------------------------- |
| Endpoint protection                 | Security software                |
| Encryption                          |                                  |
|                                     |                                  |
| Disable `unused` ports and services | Reduce attack surface            |
| Change default `passwords`          | Prevent easy unauthorized access |

### Network Access Control (NAC)

| Feature                                  | Description                                                                                 |
| ---------------------------------------- | ------------------------------------------------------------------------------------------- |
| Port security                            | Limits the number of valid MAC addresses / Regulates who and what can connect to a network  |
|                                          | User are `physically` in the right place                                                    |
| `802.1X` authentication                  | Requires credentials before network access / `EAP` to facilitate authentication processed   |
|                                          | Supplicant ←→ Authenticator ←→ Authentication Server                                        |
| MAC filtering                            | Only allow listed MAC addresses to connect                                                  |
| Quarantine network                       | Secure / isolated network segment -> restricts access for devices that fail security checks |
| Non-persistent agent / Dissolvable Agent | Used to access the device during a one-time check-in at login                               |

### Key Management

| Feature        | Description                                                              |
| -------------- | ------------------------------------------------------------------------ |
| Key Management | Creation, distribution, storage, and maintenance of `cryptographic keys` |
|                | Maintain the integrity and confidentiality                               |

### Firewall

| Feature                    | Description                                                                 |
| -------------------------- | --------------------------------------------------------------------------- |
| Packet filtering           | Inspects packets and permits (IP address / ports / protocols)               |
| Stateful Inspection        | State Table for the active connections                                      |
| WAF                        |                                                                             |
| UTM                        | All in one solution in a single device / ease of management                 |
| NGFW                       | Deep Packet Inspection / customizable                                       |
| Application-aware firewall | Make decisions about what applications are allowed or blocked by a firewall |

### Security Rules

| Feature                    | Description                                                                                                            |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Rule                       | Specific configurations / allowed or blocked                                                                           |
| ACL (Access Control List)  | Allowing or denying `packets` based on `IP addresses`, protocols, and port numbers                                     |
|                            | Wrong order of the `ACEs` may blocked legitimate traffic                                                               |
| `Implicit Deny`            | Any traffic `not explicitly permitted` by an ACL rule is automatically `denied` — default behavior at end of every ACL |
| URL filtering              | Block access to specific websites or categories                                                                        |
| Content filtering          | Inspect and filter traffic based on content                                                                            |
| Data Loss Prevention (DLP) | Monitors and blocks sensitive data from leaving the network — ensure no leaked                                         |

### Zones

| Zone                   | Description                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------------- |
| Trusted                | Internal network — higher trust                                                                   |
| Untrusted              | External network (internet) — no trust                                                            |
| Screened subnet(DMZ)   | semi-trusted /`Buffer zone` between trusted and untrusted networks / Hosts public-facing services |
| Administrative network | Allow the technicians access at work                                                              |

## Data destory

| Feature           | Description                                                                                                |
| ----------------- | ---------------------------------------------------------------------------------------------------------- |
| Wiping / clearing | Overwrite the data on a hard drive to destroy all electronic data on a hard disk or other media            |
| Purging           | Removing sensitive data / hard drive / using own electronics or an outside source / generally not reusable |
| Degaussing        | `Hard drive` involves demagnetizing a hard drive to erase its stored data / Destroy                        |
| Shredding         | Physical `destruction` of the hard drive                                                                   |

## Other Concept

| Concept              | Description                                                                                   |
| -------------------- | --------------------------------------------------------------------------------------------- |
| Separation of Duties | Having more than one person required to complete a particular task to prevent fraud and error |
| Dual control         | Requires both people to act together                                                          |
| `Kerberos`           | Send data over insecure networks while using strong encryption to protect the information     |
