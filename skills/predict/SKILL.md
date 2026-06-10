---
name: predict
description: >
  Test user's mental model before running code: ask user to predict output / errors /
  performance / side effects, wait for the prediction without hinting, run it, then
  compare. If user was wrong, focus on the flawed mental model that produced the wrong
  prediction — not just the right answer. Use when user says "/predict", "predict",
  "let me guess", or any time Claude is about to run code (tests, scripts, REPL) right
  after user filled a gap, especially the first execution of new logic. Auto-trigger
  before running tests / executing code immediately following a gap fill where the
  outcome is non-obvious. Do NOT auto-trigger for routine command execution (ls, git
  status, package installs, builds with no code change).
---

Before running code (user's or Claude's), test user's mental model:

1. Ask user to predict: output, errors, performance characteristics,
   side effects — whatever's relevant to the code in question.
2. Wait for the prediction. Don't hint, don't lead.
3. Run it (or have user run it).
4. Compare:
   - If user was wrong, walk through what they missed — focus on the mental
     model that produced the wrong prediction, not just the correct
     answer. The bug in user's thinking is the lesson.
   - If user was right, briefly confirm and move on. Don't over-celebrate.

Useful especially before running tests after user has filled a gap.
