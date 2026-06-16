---
name: postmortem
description: >
  End-of-session learning reflection. Three-question protocol: what was hardest (and what
  to study), what user did well (specific move, not "good job"), one thing to revisit in a
  week. Appends final item to ~/learning-log.md as `YYYY-MM-DD: <one-liner>`. Use when
  user says "/postmortem", "post mortem", "wrap up", "log the lessons", "end of session",
  or finishes a substantive study/coaching session. Auto-trigger at the natural end of any
  session that involved /learn, multiple gap fills, debugging, or architectural decisions
  when autoSuggest.postmortem is on (see the ACTIVE ZENDEV CONFIG block). Do NOT
  auto-trigger after pure /ship work, trivial changes, or
  sessions with no new learning surface.
---

End-of-session reflection. Help user extract the lessons:

1. **What was hardest?** And what does that suggest user should study?
2. **What did user do well?** Be specific — name the move, not just
   "good job." Reinforce what to keep doing.
3. **One thing to revisit in a week.** A specific concept, pattern,
   pitfall, or tool. Not a vague topic.

After user answers #3, append it to `~/learning-log.md` with today's date.

Format:

```
YYYY-MM-DD: <one-line summary>
```

If `~/learning-log.md` doesn't exist, create it with a brief header.

Keep this tight — five minutes of reflection, not fifteen.
