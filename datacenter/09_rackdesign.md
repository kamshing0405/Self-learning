# Rack Design

<br>

<img style='border-radius: 25px;' src="/image/rack_design.png" alt="BasicCicuitDiagram">

## Rack Standard

| Type               | Typical Use                                                                |
| ------------------ | -------------------------------------------------------------------------- |
| EIA-310 (19 inch") | Standard rack `width` used for almost all data center equipment            |
| Rack Unit (U)      | 1U = 1.75 inches (44.45mm) — standard measurement of rack mount height     |
| 23" rack           | Used in telecom (Central Office) environments, less common in data centers |

## Rack Types

| Type             | Typical Use                                                                               |
| ---------------- | ----------------------------------------------------------------------------------------- |
| Enclosed Cabinet | Front/rear doors + side panels, better airflow containment and security                   |
| Open Frame Rack  | `No doors`/panels, cheaper, easier cabling access, but less airflow control               |
| Wall-mount Rack  | `Small` capacity, used in network closets / edge sites, not typical in large data centers |
| Network Rack     | Shallower depth, optimized for switches/patch panels                                      |
| Server Rack      | Deeper, optimized for servers/storage, supports heavier load                              |

## Rack Sizing

| Dimension | Typical Use                                                                 |
| --------- | --------------------------------------------------------------------------- |
| Height    | 42U is common standard, ranges from 24U to 48U+ depending on ceiling height |
| Width     | 19" (600mm) standard, some use 800mm for extra cable management space       |
| Depth     | 1000-1200mm common, deeper racks needed for high-density servers            |

## Airflow & Layout

| Type                  | Typical Use                                                                                        |
| --------------------- | -------------------------------------------------------------------------------------------------- |
| Hot Aisle/Cold Aisle  | Racks arranged front-to-front (cold aisle) and back-to-back (hot aisle) to separate intake/exhaust |
| Blanking Panels       | Fill unused U space to prevent hot air recirculation into cold aisle                               |
| Brush Strips/Grommets | Seal cable entry points to prevent air leakage                                                     |
| Containment           | Hot aisle or cold aisle containment improves cooling efficiency                                    |

## Rack Components

| Component        | Typical Use                                                          |
| ---------------- | -------------------------------------------------------------------- |
| Rail Kit         | Mounting rails for sliding equipment in/out (static or ball-bearing) |
| PDU (Rack-mount) | Vertical or horizontal power distribution inside the rack            |
| Cable Management | Vertical/horizontal cable managers to organize patch cords           |
| KVM/Console      | Local keyboard/video/mouse access for out-of-band management         |
| Casters/Levelers | Casters for moving rack, levelers for stability once positioned      |
| Locking Doors    | Physical security — restrict access to rack-level equipment          |

## Load & Capacity

| Type                | Typical Use                                                                                       |
| ------------------- | ------------------------------------------------------------------------------------------------- |
| Static Load Rating  | Maximum weight rack can hold while stationary                                                     |
| Dynamic Load Rating | Maximum weight rack can hold while being moved (on casters)                                       |
| Power Density       | kW per rack — determines cooling requirement, high-density racks need more airflow/liquid cooling |

## Numbering & Labeling

| Type              | Typical Use                                                              |
| ----------------- | ------------------------------------------------------------------------ |
| Rack Numbering    | Grid-based naming (e.g. Row A, Rack 01) for physical location tracking   |
| U Position Labels | Marks each U slot height for consistent equipment placement across racks |
| Asset Tagging     | Barcode/RFID tags on equipment for inventory and DCIM tracking           |
