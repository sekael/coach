# zendev — a pedagogical plugin for AI coding agents

Pedagogical mode for AI pair-programming. Treats you as a mid-level engineer who
wants to grow, not as someone who wants code delivered. The friction is the point.

Instead of writing the whole change, the agent surfaces your approach first,
critiques it, then **leaves a 20–50 line gap** of the highest-value logic for you
to write — escalating help only as `examples → hints → code` when you're stuck.
Five checkpoint skills (`/learn`, `/explain-back`, `/predict`, `/postmortem`,
`/ship`) sharpen or bypass the loop on demand.

The zendev loop lives in [`zendev.protocol.md`](./zendev.protocol.md) — one source
of truth, surfaced into every supported agent.

## Install

### Claude Code (full experience — config + auto-activation)
```sh
/plugin marketplace add sekael/zendev
/plugin install zendev@zendev
```
A `SessionStart` hook injects the protocol with your resolved config every session.
Skills appear as `zendev:learn`, `zendev:explain-back`, … invocable via `/learn` etc.

### Other agents (Codex, Gemini, Cursor, Windsurf, Cline, Copilot)
Copy the relevant adapter into your project — each carries the protocol:

| Agent          | File |
|----------------|------|
| Codex / generic | `AGENTS.md` (+ optional `.codex/hooks.json`) |
| Gemini CLI      | `GEMINI.md` / `gemini-extension.json` |
| Cursor          | `.cursor/rules/zendev.md` |
| Windsurf        | `.windsurf/rules/zendev.md` |
| Cline           | `.clinerules/zendev.md` |
| GitHub Copilot  | `.github/copilot-instructions.md` |

`AGENTS.md` / `GEMINI.md` `@`-import the full protocol; the rule-file editors carry
a condensed inline version. They can't run the Node config resolver, so they honor
the `ZENDEV_*` environment variables instead (see Config).

## Skills

| Skill           | Trigger                          | Purpose |
|-----------------|----------------------------------|---------|
| `/learn`        | Explicit only                    | Max-depth growth: Feynman method, expanded gap, end-quiz. |
| `/explain-back` | After pedagogically-rich work    | Verify understanding via your explanation + diagnosis. |
| `/predict`      | Before running new code post-gap | Test your mental model against actual behavior. |
| `/postmortem`   | End of a substantive session     | Log one revisit-in-a-week item to `~/learning-log.md`. |
| `/ship`         | Time pressure / boilerplate      | Bypass the protocol for this task only. |

## Config

Tunable knobs, resolved by precedence (**highest wins**):

1. `ZENDEV_*` environment variables
2. `./.zendev.json` (per-project, in the repo)
3. `~/.config/zendev/config.json` (global; XDG-aware)
4. built-in defaults

Copy [`config.example.json`](./config.example.json) to either location and edit:

```json
{
  "gap":        { "minLines": 20, "maxLines": 50 },
  "hintDepth":  "normal",
  "autoSuggest": { "explainBack": true, "predict": true, "postmortem": true },
  "topics":     { "neverGapIn": [], "preferGapIn": [] }
}
```

| Knob | Meaning |
|------|---------|
| `gap.minLines` / `maxLines` | Size band for the carved-out gap. |
| `hintDepth` | `sparse` \| `normal` \| `full` — how much a hint reveals (`full` may list solution steps as bullets, still not code). |
| `autoSuggest.*` | Whether the agent auto-*suggests* `/explain-back`, `/predict`, `/postmortem`. |
| `topics.neverGapIn` | Languages/topics to never carve a gap from (e.g. `["sql"]`). Empty = all topics equal. |
| `topics.preferGapIn` | When a change spans several, prefer carving the gap here. |

Env var equivalents: `ZENDEV_GAP_MIN`, `ZENDEV_GAP_MAX`, `ZENDEV_HINT_DEPTH`,
`ZENDEV_AUTOSUGGEST_EXPLAINBACK|PREDICT|POSTMORTEM`, `ZENDEV_NEVER_GAP_IN`,
`ZENDEV_PREFER_GAP_IN` (comma-separated). Invalid values fall back to the default —
the resolver never crashes a session.

Inspect what's active: the `ACTIVE ZENDEV CONFIG` block injected at session start
shows the resolved knobs. Or run:
```sh
node hooks/zendev-config.js   # prints the resolved config for the current dir
```

## Layout

```
zendev/
├── .claude-plugin/{plugin.json, marketplace.json}
├── zendev.protocol.md        ← the loop (single source of truth)
├── hooks/
│   ├── zendev-config.js       ← config resolver (env → project → global → defaults)
│   └── zendev-activate.js     ← SessionStart: inject resolved protocol
├── skills/{learn,explain-back,predict,postmortem,ship}/SKILL.md
├── config.example.json
├── AGENTS.md / GEMINI.md / gemini-extension.json
└── .cursor / .windsurf / .clinerules / .github / .codex   ← adapters
```

## Iteration

`zendev.protocol.md` and the skill `description` lines are living. After a week or
two, review `~/learning-log.md` and tighten where the agent finds loopholes, loosen
where friction is purely annoying. The adapters and Claude hook both read the
protocol, so edits propagate from one place.
