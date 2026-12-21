# Standards

| Standard                   | Publisher               | Primary Focus                               | Certification              |
| -------------------------- | ----------------------- | ------------------------------------------- | -------------------------- |
| ANSI/TIA-942               | TIA (US)                | Design — structure, power, cooling, cabling | Yes (`Rated 1–4`)          |
| Uptime Institute Tier I–IV | Uptime Institute (US)   | Operations — availability, redundancy       | Yes (`Tier` certification) |
| ISO/IEC 22237              | ISO/IEC (International) | Whole-facility, international baseline      | No (guideline only)        |
| EN 50600                   | CENELEC (Europe)        | European DC standard                        | Yes (`Class 1–4`)          |
| ISO/IEC 27001              | ISO (International)     | Information security management             | Yes (`ISMS` certification) |

## ANSI/TIA-942

<img style='border-radius: 25px;' src='/image/datacentertiers.webp'>

Covers four main areas:

1. Building `structure`
2. `Power` distribution
3. `Cooling` systems
4. `Telecommunications` cabling

Defines four `Rated` levels (aligned conceptually with Uptime Tiers):

| Rated   | Description                                                        |
| ------- | ------------------------------------------------------------------ |
| Rated-1 | Basic site infrastructure — single path, no redundancy             |
| Rated-2 | Redundant components, still single distribution path               |
| Rated-3 | Concurrently maintainable — redundant paths, one active            |
| Rated-4 | Fault tolerant — multiple independent, simultaneously active paths |

## Uptime Institute Tier Classification

The most widely referenced availability standard in the industry.

| Tier     | Description                                                           | Typical Availability |
| -------- | --------------------------------------------------------------------- | -------------------- |
| Tier I   | Basic capacity, single path for power/cooling, no redundancy          | ~99.671%             |
| Tier II  | Tier I + redundant components (N+1)                                   | ~99.741%             |
| Tier III | Concurrently maintainable — multiple paths, only one active at a time | ~99.982%             |
| Tier IV  | Fault tolerant — multiple active paths, tolerates any single failure  | ~99.995%             |

- Certification is issued for both `Design Documents` and the completed `Facility` (Constructed Facility certification), and separately for `Operational Sustainability`

## ISO/IEC 22237

- International standard for data center facilities and infrastructure
- Covers general concepts, building construction, power distribution, environmental control, telecommunications cabling, and security systems
- Functions as a `guideline/framework` rather than a formal pass/fail certification scheme

## EN 50600

- European standard for data center facilities and infrastructure, closely aligned with ISO/IEC 22237
- Defines four `Availability Classes` (roughly analogous to Uptime Tiers) covering resilience of power, cooling, and telecom infrastructure
- Used widely across the EU for design and construction compliance

## ISO/IEC 27001

- International standard for an `Information Security Management System` (ISMS) — not specific to data centers, but commonly required for colocation/cloud providers
- Certification demonstrates that an organization has a systematic, risk-based approach to protecting information assets
