# ESD & Safety

> Part of **Server Hardware** · Always mention this in interviews: safety comes first at Amazon.

## What is ESD?

**ESD (Electrostatic Discharge)** is a sudden flow of static electricity, like the small shock you feel when touching a door handle.

- You only **feel** a discharge above about **3,000 V**.
- Electronic parts can be damaged by **less than 100 V**.
- So you can **damage a part without feeling anything**.

Damage can be:
- **Catastrophic**: the part dies immediately.
- **Latent**: the part works today but fails weeks later. This is worse, because nobody links the failure to the repair.

## How to prevent ESD

1. **Wrist strap**: wear it on your skin and clip it to bare metal on the server chassis (or a grounded ESD mat). It has a **1 MΩ resistor** inside, so charge drains slowly and safely.
2. **ESD mat**: work on a grounded mat, not on a desk or carpet.
3. **Anti-static bags**:
   - **Pink bag**: anti-static, stops the bag itself from building charge, but does **not** shield the part.
   - **Silver (metallic) bag**: **static-shielding**, protects the part from outside fields. Use this for CPUs, DIMMs and boards.
4. **Handle parts by the edges**. Never touch gold contacts, pins or chips.
5. Keep the new part in its bag until you install it, and put the failed part into the same bag.
6. Avoid synthetic clothing and dry air (low humidity increases static).

## Physical safety

- **Heavy servers**: a 2U–4U server can weigh 25–40 kg. Use a **team lift** or a lift tool, and keep rails extended safely.
- **Rails and sharp edges**: wear gloves when installing rail kits.
- **Power**: before touching parts inside, power off and **remove the power cords** unless the part is hot-swap.
- **Hot parts**: heatsinks can be very hot right after shutdown.
- **Fiber optics**: never look into a fiber or optic port. The laser is invisible and can damage your eyes.
- **Trip hazards**: keep cables and tools off the floor in aisles.

::: tip Interview tip
When you describe any repair, start with "I put on my wrist strap and verified the server and part". Interviewers notice when safety and ESD come first without being asked.
:::

::: info 📝 My notes

:::
