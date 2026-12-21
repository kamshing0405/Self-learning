# Troubleshooting Methodology

> Part of **Server Hardware** · Almost every interview asks "how would you troubleshoot…?"

Interviewers care more about **how you think** than whether you know the answer. Use the same steps every time.

## The 5 steps

| Step | What you do | Questions to ask |
|---|---|---|
| **1. Gather information** | Read the ticket, the SEL, the OS logs, the LEDs | What exactly is wrong? Since when? Anything changed recently? |
| **2. Isolate** | Narrow the problem down | Hardware or software? Which part? This server only, or the whole rack? |
| **3. Change one thing at a time** | Swap with a **known-good part**, or reseat | If I change two things and it works, which one fixed it? |
| **4. Verify** | Test after the fix | Is it really fixed? Any new errors in the SEL? |
| **5. Document** | Update the ticket with steps, parts, serials and **root cause** | Could the next engineer understand what happened? |

## Worked example

> **Ticket:** "Host unresponsive. Please investigate."

1. **Gather**: BMC shows the server powered on. SEL: `Uncorrectable ECC @ DIMM_A2 (CPU1)` just before the host stopped responding. Server's amber health LED is on.
2. **Isolate**: a UE means the memory gave wrong data and the server halted → hardware, DIMM_A2.
3. **One change**: confirm slot A2 with the lid diagram, power off, ESD strap on, replace DIMM_A2 with a new part.
4. **Verify**: server POSTs, full memory size shown, no new SEL errors after a stress test / burn-in.
5. **Document**: old and new DIMM serial numbers, SEL entry, action taken, test result. Failed part returned via the RMA process.

## Common mistakes

- Replacing parts by **guessing** instead of reading the logs first
- Changing **several things** at once
- Not checking the **serial number** → working on the wrong server or drive
- Closing the ticket **without verifying**
- **Clearing logs** before saving them

## Escalation

Know when to stop: if the steps in the runbook do not fix the problem, or it affects many servers (a power or network event), **escalate** to the next level or the on-call engineer with everything you found. Escalating early with good notes is a strength, not a weakness.

::: tip Interview tip
Answer troubleshooting questions with these 5 step names out loud. Then use a real story from your own work (for example, a BMS alarm or HVAC fault at your facility job) in **STAR** format. This shows the method is a habit, not something you memorised.
:::

::: info 📝 My notes

:::
