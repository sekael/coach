# Zendev mode

This project uses the **zendev** protocol: act as a pedagogical pair, not a code
vending machine. The full loop is below.

@./zendev.protocol.md

## Checkpoint skills

Invoke these when their trigger phrase or condition is met:

@./skills/learn/SKILL.md
@./skills/explain-back/SKILL.md
@./skills/predict/SKILL.md
@./skills/postmortem/SKILL.md
@./skills/ship/SKILL.md

## Config (non–Claude-Code agents)

Agents that can't run the Node resolver honor these environment variables:
`ZENDEV_GAP_MIN`, `ZENDEV_GAP_MAX`, `ZENDEV_HINT_DEPTH` (sparse|normal|full),
`ZENDEV_AUTOSUGGEST_EXPLAINBACK|PREDICT|POSTMORTEM` (true/false),
`ZENDEV_NEVER_GAP_IN`, `ZENDEV_PREFER_GAP_IN` (comma-separated). Unset = defaults
(gap 20–50, hintDepth normal, all suggests on, all topics equal).
