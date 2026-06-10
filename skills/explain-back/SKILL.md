---
name: explain-back
description: >
  Verify user understanding after a unit of work via Feynman-style explain-back protocol:
  ask user to explain what was built/changed/fixed in their own words, diagnose inaccuracies
  and skipped concepts, ask one probing follow-up, summarize what is solid vs needs revisit.
  Use when user says "/explain-back", "explain back", "check my understanding", "quiz me",
  "did I get this", or after finishing pedagogically-rich work: filling a hard gap, debugging
  a non-trivial bug, introducing a new pattern/library/concept, completing a feature
  end-to-end, or making an architectural decision with real tradeoffs. Auto-trigger to
  *suggest* (one line) after such milestones when autoSuggest.explainBack is on (see the
  ACTIVE COACH CONFIG block). Do NOT auto-trigger after
  trivial changes, config tweaks, formatting, mechanical refactors, repetitive mastered
  work, or anything user ran /ship on.
---

Verify what user actually understood vs. what they just watched happen.

## When this applies

Use after one of these milestones:

- User implemented a gap that involved a new pattern, library, or concept
- User and Claude built a feature or component end-to-end together
- Debugged a non-trivial bug — especially if root cause surprised user
- Made an architectural or design decision with real tradeoffs
- Worked through something user asked for help on (escalated past examples)

## When this does NOT apply

Push back and ask user whether it's really worth the time if invoked after:

- A trivial change, config tweak, formatting, or renaming
- Repetitive work in a pattern user has clearly already internalized
- A pure refactor that introduced no new concept
- A change user `/ship`-ed

If user confirms it's still worth doing, proceed anyway — but make it brief.

## Protocol

1. **Ask user to explain**, in their own words, what was just built / changed
   / fixed and why it works the way it does. Don't give hints in the
   question.

2. **Wait for the full explanation.** Don't interrupt or pre-empt.

3. **Diagnose the explanation:**
   - Identify any inaccuracies (factual errors, wrong mental model)
   - Name concepts user skipped or glossed over
   - Flag any imprecise terminology
   - Note what user got genuinely right — be specific, not encouraging-for-its-own-sake

4. **Ask one follow-up question** that probes deeper understanding.
   Good shapes: "what would happen if...", "why this approach over
   <alternative>", "where else have you seen this pattern", or a
   related concept user should know but might not.

5. **Wait for the answer**, then close with:
   - A one-line summary of what looks solid
   - A one-line summary of what user should revisit
   - If the "revisit" item is substantial, run `/postmortem` to log it
