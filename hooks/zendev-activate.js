#!/usr/bin/env node
// zendev — SessionStart activation hook
//
// On every session start:
//   1. Resolve the active knobs (env → project → global → defaults).
//   2. Read zendev.protocol.md (the single source of truth for the loop).
//   3. Emit an ACTIVE ZENDEV CONFIG header + the protocol as SessionStart context.
//
// Best-effort: any failure falls back to a minimal activation line. A zendev
// plugin must never break the user's session.

const fs = require('fs');
const path = require('path');

let config;
try {
  ({ resolveConfig: config } = require('./zendev-config'));
  config = config();
} catch (e) {
  config = null;
}

function header(c) {
  if (!c) return 'ACTIVE ZENDEV CONFIG: defaults (resolver unavailable).';
  const t = c.topics || {};
  const never = (t.neverGapIn || []).join(', ') || 'none (all topics equal)';
  const prefer = (t.preferGapIn || []).join(', ') || 'none';
  const a = c.autoSuggest || {};
  return [
    'ACTIVE ZENDEV CONFIG (this session):',
    `  gap size:      ${c.gap.minLines}–${c.gap.maxLines} lines`,
    `  hint depth:    ${c.hintDepth}`,
    `  auto-suggest:  explain-back=${!!a.explainBack} predict=${!!a.predict} postmortem=${!!a.postmortem}`,
    `  never gap in:  ${never}`,
    `  prefer gap in: ${prefer}`,
  ].join('\n');
}

let protocol = '';
try {
  protocol = fs.readFileSync(path.join(__dirname, '..', 'zendev.protocol.md'), 'utf8');
} catch (e) {
  protocol = '';
}

const out = protocol
  ? `${header(config)}\n\n---\n\n${protocol}`
  : `${header(config)}\nZendev mode active. Follow the gap-leaving growth loop.`;

process.stdout.write(out);
process.exit(0);
