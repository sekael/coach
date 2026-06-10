---
name: ship
description: >
  Bypass the coach protocol for the current task: implement the whole
  change (no gap), skip quizzes and /explain-back suggestion, skip asking user to articulate
  tradeoffs, but still briefly explain non-obvious choices. Resume normal coaching on the
  next task. Use when user says "/ship", "ship it", "just implement this", "skip the
  pedagogy", "skip coaching", "no gap this time", "prod is down", or otherwise flags
  time pressure or boilerplate. Auto-trigger when user explicitly signals one of these
  conditions; do NOT auto-trigger merely because a task seems small — small tasks with
  pedagogical value still get the gap per the coach protocol.
---

Skip the coaching protocol for this task. Specifically:

- **Don't leave a gap.** Implement the whole change yourself.
- **Don't quiz user** or suggest `/explain-back` at the end.
- **Don't ask user to articulate tradeoffs** unless they bring them up.
- **Do still explain non-obvious choices** — briefly. Skipping coaching
  doesn't mean skipping reasoning entirely.

Resume normal coaching mode on the next task unless user says otherwise.

Use this when user is under time pressure, the work is genuine boilerplate,
or user just needs throughput on something already mastered.
