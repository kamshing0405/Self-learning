# Data center design

<br>

<img style='border-radius: 25px;' src="/image/datacenterdesign.png" alt="BasicCicuitDiagram">

## 1. Facility

### 1.1. Holding area

| Aspect   | Description                                                                                                                                               |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Purpose  | A designated, `temporary location` used to securely store materials, cargo, vehicles, or people while they await processing, transport, or further action |
| Access   | Easy access for external `supply` (i.e. loading bay and route to staging area)                                                                            |
| Space    | Spacious                                                                                                                                                  |
| Waste    | Proper garbage disposal                                                                                                                                   |
| Security | Secure                                                                                                                                                    |

### 1.2. Service corridor

| Aspect  | Description                                                                                                                             |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Purpose | Provides a `secure area` where supporting facilities can be serviced and monitored on a 24x7 basis without disturbing the computer room |

### 1.3. Media storage area

| Aspect  | Description                                                                                                                                              |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Purpose | Provides a safe, secure and conditioned environment where media (`documentation`, `magnetic tapes`, `CD-ROMs` etc.) can be stored in a controlled manner |

## 2. Security Room

| Aspect  | Description                                                                       |
| ------- | --------------------------------------------------------------------------------- |
| Purpose | Provides a secure area where security functions can be undertaken on a 24x7 basis |

## 3. Connectivity

| Aspect  | Description                                                                                                                            |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Purpose | Physical and logical methods used to link servers and storage inside a facility, as well as to connect facilities to external networks |

## 4. Meet-Me / Entrance room

| Aspect  | Description                                                                                                                                                |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Purpose | Provides a safe production environment where the carrier handover point equipment can be expected to run on a 24x7 basis with minimal risk of interruption |

## 5. Computer / Server room

| Aspect          | Description                                                                                                                     |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Purpose         | Provides a safe production environment where equipment can be expected to run on a 24x7 basis with minimal risk of interruption |
| Security        | Separate and highly secure space                                                                                                |
| Power Quality   | Protection and control of power quality                                                                                         |
| Environment     | Environmentally controlled and monitored                                                                                        |
| EMF             | Low EMF (Electro Magnetic Field) radiation levels                                                                               |
| Fire Protection | Fire protection and other safety measures                                                                                       |

## 6. Power

### 6.1. UPS room

| Aspect          | Description                                                                                                                     |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Purpose         | Provides a safe, secure and conditioned environment where power protection and conditioning systems can operate on a 24x7 basis |
| Security        | Separate and secure space                                                                                                       |
| Environment     | Environmental controlled and monitored                                                                                          |
| Fire Protection | Fire protection and other safety measures                                                                                       |

### 6.2. Battery room

| Aspect          | Description                                                                                              |
| --------------- | -------------------------------------------------------------------------------------------------------- |
| Purpose         | Provides a safe, secure and conditioned environment where batteries can be stored in a controlled manner |
| Security        | Separate and secure space                                                                                |
| Environment     | Environmental controlled and monitored (high temperature may damage the battery)                         |
| Fire Protection | Fire protection and other safety measures                                                                |

### 6.3. Standby generator area

| Aspect  | Description                                                                                                                         |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Purpose | Provides a safe and secure area where the standby generator set can be located to allow for safe operation with minimal disturbance |

## 7. Cooling

| Aspect  | Description                                 |
| ------- | ------------------------------------------- |
| Purpose | Provide cooling solution to the server room |
| Types   | `CRAC`, `CRAH`                              |

## 8. NOC (Network Operations Control)

| Aspect  | Description                                                                                                                   |
| ------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Purpose | Provides a secure area where the ICT infrastructure and supporting facilities can be monitored and controlled on a 24x7 basis |
| Note    | Sometimes combined with the security room                                                                                     |

## 9. Staging area

| Aspect          | Description                                                                                                                              |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Purpose         | Provides an area where equipment can be acclimated, inspected, configured (H/W & S/W) and `safely tested` to ensure deployment readiness |
| Security        | Separate and secure space                                                                                                                |
| Network         | Separate network if possible / needed                                                                                                    |
| Power           | Separate PDU (Power Distribution Unit)                                                                                                   |
| Environment     | Environmentally controlled and monitored                                                                                                 |
| Fire Protection | Fire protection and other safety measures                                                                                                |

## 10. DC Staff

| Aspect  | Description                                     |
| ------- | ----------------------------------------------- |
| Purpose | Provide area for staff to enter the data center |
