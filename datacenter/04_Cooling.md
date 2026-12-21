# Cooling Fundamentals

## What is Heat

| Concept | Description                                                         |
| ------- | ------------------------------------------------------------------- |
| Heat    | Simply a form of energy, transferred by a difference in temperature |
| Measure | Relative to any reference temperature, body or environment          |
| Flow    | Only flow in `one direction` (hot → cold)                           |
|         | Cannot be destroyed — only transferred from one object to another   |

### Heat Transfer Mechanisms

| Mechanism  | Description                                                                  |
| ---------- | ---------------------------------------------------------------------------- |
| Conduction | Through solids                                                               |
| Convection | Through liquid/gas                                                           |
| Radiation  | Through electromagnetic waves                                                |
|            |                                                                              |
| Pressure   | Basic physical property of gas                                               |
|            | Measured as the `force` exerted by the gas per unit area on its surroundings |

## Refrigerant Cycle

```
              High-pressure, high-temp gas
    ┌──────────► Condenser ───────────┐
    │        (rejects heat outside)   │ High-pressure liquid
Compressor                            ▼
    ▲                          Expansion valve
    │        (absorbs heat from room) │ Low-pressure, low-temp (liquid + vapor mix)
    └────────── Evaporator ◄──────────┘
              Low-pressure, low-temp gas
```

| Stage        | Description                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------------- |
| Evaporation  | Cold refrigerant absorbs heat from the air, causing the liquid to "boil" and turn back into a gas |
| Compression  | The refrigerant is compressed to a `higher pressure` and temperature                              |
| Condensation | The refrigerant is cooled and liquefied                                                           |
| Expansion    | A sudden "flash evaporation" — the rapid drop in pressure causes the temperature to plummet       |

## Humidity

| Condition     | Issues                                                      |
| ------------- | ----------------------------------------------------------- |
| High humidity | Tape/surface deterioration, condensation, corrosion         |
|               | paper handling problems, gold/silver migration              |
| Low humidity  | Static electricity (ESD), corrupt data and damaged hardware |
| Target range  | `40–60% RH`                                                 |

### Humidification Systems

| Type                      | Description                                                                  |
| ------------------------- | ---------------------------------------------------------------------------- |
| Steam canister humidifier | Boils water electrically to generate steam vapor directly into the airstream |
| Infrared humidifier       | Uses infrared lamps to evaporate water into vapor 　                         |
| Ultrasonic humidifier     | Uses high-frequency vibration to create a fine water mist                    |

## Terms for Cooling

| Term            | Description                                                                          |
| --------------- | ------------------------------------------------------------------------------------ |
| Bypass air      | Cold supply air that returns to the CRAC/CRAH `without` passing through IT equipment |
| Recirculation   | Hot exhaust air that mixes back into the cold supply `before` reaching IT equipment  |
| Blanking panels | Cover unused rack U-space to prevent hot/cold air bypass and recirculation           |

## Common Cooling Issue: Short Cycling

- A common cause of overheating
- Occurs when cold air from the cooling unit (CRAC/CRAH) returns to the intake of the cooling unit `without` ever passing through the IT equipment
- Wastes cooling capacity and can leave IT equipment starved of cold air even while the room appears cool
