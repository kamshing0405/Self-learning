# Cleaning & Inspection

> Part of **Fiber & Optics**

**Dirty connectors are the most common cause of fiber link problems.** A single-mode core is about 9 µm wide, much thinner than a human hair (~70 µm), so one speck of dust can block or scatter a large part of the light. When two dirty connectors are mated, the dirt can also be pressed into the glass and **permanently scratch** both end faces.

## The rule: Inspect → Clean → Inspect → Connect

```
        ┌─────────┐
        │ Inspect │◄────────────┐
        └────┬────┘             │
       clean?│                  │
     ┌───────┴───────┐          │
    yes              no         │
     │               │          │
     ▼               ▼          │
 ┌────────┐     ┌────────┐      │
 │Connect │     │ Clean  │──────┘
 └────────┘     └────────┘
```

Inspect **both** sides of every connection: the cord end and the port. A new cord straight out of the bag, or one with a dust cap on, is **not** guaranteed clean.

## Cleaning tools

| Tool | For |
|---|---|
| **One-click cleaner** (pen) | Connectors **inside ports** and bulkheads, and loose connector ends. LC/SC and MPO versions |
| **Cassette / reel cleaner** | Loose connector end faces (wipe across the fresh cloth) |
| **Lint-free wipes + fiber cleaning fluid** | Wet cleaning of stubborn contamination |

## Procedure

1. **Inspect** with the scope. If it passes, connect.
2. **Dry clean** first with a one-click cleaner or cassette. Use a **fresh** cleaning surface every time.
3. **Inspect** again.
4. Still dirty? **Wet-to-dry clean**: touch the end face to a spot of fiber cleaning fluid (or 99% IPA) on a wipe, then drag it onto the dry part of the wipe in one motion.
5. **Inspect** again. If it still fails after a couple of attempts, the end face may be **scratched or pitted**: replace the cord, or escalate if it is a port.

## Reading the scope image

IEC 61300-3-35 divides the end face into **zones**:

| Zone | Rule (simplified) |
|---|---|
| **Core** | Must be clean: no scratches or defects allowed |
| **Cladding** | Only a few small defects allowed |
| **Adhesive / contact** | Loose debris must still be removed, because it migrates to the core |

Common faults: **dust** (dark spots, remove with cleaning), **oil/fingerprints** (smears, wet clean), **scratches/pits** (permanent damage, replace).

## Don'ts

- Don't touch an end face with your fingers.
- Don't blow on it or use canned air (moisture and oil).
- Don't reuse a wipe or a used section of cleaning cloth.
- Don't use ordinary tissue or your shirt.
- Don't look into a fiber or port to check it. Use the scope.

::: info 📝 My notes

:::
