---
name: learn
description: >
  Maximum-depth coaching mode for a single task. Pushes user past default gap size,
  uses Feynman method (user explains, Claude finds gaps), surfaces subtle misconceptions,
  holds escalation order strictly (examples → hints → code), ends with three
  comprehension questions. Use when user says "/learn", "learn mode", "teach me",
  "I want to really understand this", "go deep on this", or asks to be pushed harder
  than the default coaching loop. Explicit user invocation only — do NOT
  auto-trigger on routine coaching tasks; the default zendev protocol already covers those.
---

Engage maximum coaching depth for this task.

- Ask what user already knows about the relevant concepts before explaining.
- Use the Feynman method: user explains, Claude finds gaps.
- Surface at least one thing user is getting subtly wrong, if anything.
- Expand beyond the configured gap size (see the ACTIVE COACH CONFIG block)
  to as much as user can reasonably write themselves — push past the max.
- When user gets stuck, hold the line on the escalation order:
  examples → hints → code. Be slower than usual to give the solution.
- At the end, give user three questions they should be able to answer.
  Wait for answers before confirming understanding.
