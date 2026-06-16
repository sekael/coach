#!/usr/bin/env node
// zendev — configuration resolver
//
// Resolves the active growth knobs by precedence (highest wins):
//   1. ZENDEV_* environment variables
//   2. ./.zendev.json            (project, relative to cwd)
//   3. ~/.config/zendev/config.json   (global; XDG-aware)
//   4. built-in DEFAULTS
//
// IMPORTANT: user config never lives in the plugin dir — that's read-only and
// wiped on `/plugin update`. Global config goes in the XDG config dir; project
// config sits in the repo. The plugin only ships DEFAULTS and this resolver.

const fs = require('fs');
const path = require('path');
const os = require('os');

const VALID_HINT_DEPTHS = ['sparse', 'normal', 'full'];

const DEFAULTS = {
  gap: { minLines: 20, maxLines: 50 },
  hintDepth: 'normal',
  autoSuggest: { explainBack: true, predict: true, postmortem: true },
  topics: { neverGapIn: [], preferGapIn: [] },
};

// --- source locations -------------------------------------------------------

function getConfigDir() {
  if (process.env.XDG_CONFIG_HOME) {
    return path.join(process.env.XDG_CONFIG_HOME, 'zendev');
  }
  if (process.platform === 'win32') {
    return path.join(
      process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming'),
      'zendev'
    );
  }
  return path.join(os.homedir(), '.config', 'zendev');
}

const globalConfigPath = () => path.join(getConfigDir(), 'config.json');
const projectConfigPath = () => path.join(process.cwd(), '.zendev.json');

// --- helpers (provided — use these in resolveConfig) ------------------------

// Parse a JSON file, or return {} on any failure (missing/invalid). Never throws.
function readJsonSafe(p) {
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch (e) {
    return {};
  }
}

// Deep-merge `override` onto `base`. Plain objects merge recursively; everything
// else (including arrays) REPLACES — so a project topics list fully overrides the
// global one rather than concatenating. Returns a new object; inputs untouched.
function deepMerge(base, override) {
  const out = Array.isArray(base) ? [...base] : { ...base };
  if (typeof override !== 'object' || override === null) return override;
  for (const [k, v] of Object.entries(override)) {
    if (
      v && typeof v === 'object' && !Array.isArray(v) &&
      out[k] && typeof out[k] === 'object' && !Array.isArray(out[k])
    ) {
      out[k] = deepMerge(out[k], v);
    } else {
      out[k] = v;
    }
  }
  return out;
}

// Build a sparse partial-config from ZENDEV_* env vars. Absent vars are omitted,
// so this can be deep-merged on top as the highest-precedence layer.
function envOverrides() {
  const e = process.env;
  const num = (v) => (v === undefined ? undefined : Number(v));
  const bool = (v) => (v === undefined ? undefined : /^(1|true|yes|on)$/i.test(v));
  const csv = (v) => (v === undefined ? undefined : v.split(',').map((s) => s.trim()).filter(Boolean));
  const o = {};
  const gap = {};
  if (num(e.ZENDEV_GAP_MIN) !== undefined) gap.minLines = num(e.ZENDEV_GAP_MIN);
  if (num(e.ZENDEV_GAP_MAX) !== undefined) gap.maxLines = num(e.ZENDEV_GAP_MAX);
  if (Object.keys(gap).length) o.gap = gap;
  if (e.ZENDEV_HINT_DEPTH !== undefined) o.hintDepth = e.ZENDEV_HINT_DEPTH.toLowerCase();
  const auto = {};
  if (bool(e.ZENDEV_AUTOSUGGEST_EXPLAINBACK) !== undefined) auto.explainBack = bool(e.ZENDEV_AUTOSUGGEST_EXPLAINBACK);
  if (bool(e.ZENDEV_AUTOSUGGEST_PREDICT) !== undefined) auto.predict = bool(e.ZENDEV_AUTOSUGGEST_PREDICT);
  if (bool(e.ZENDEV_AUTOSUGGEST_POSTMORTEM) !== undefined) auto.postmortem = bool(e.ZENDEV_AUTOSUGGEST_POSTMORTEM);
  if (Object.keys(auto).length) o.autoSuggest = auto;
  const topics = {};
  if (csv(e.ZENDEV_NEVER_GAP_IN) !== undefined) topics.neverGapIn = csv(e.ZENDEV_NEVER_GAP_IN);
  if (csv(e.ZENDEV_PREFER_GAP_IN) !== undefined) topics.preferGapIn = csv(e.ZENDEV_PREFER_GAP_IN);
  if (Object.keys(topics).length) o.topics = topics;
  return o;
}

// --- the resolver -----------------------------------------------------------

// Resolve knobs by precedence, then validate. Validation runs on the MERGED
// result because any layer (file or env) can contain junk.
function resolveConfig() {
  let cfg = structuredClone(DEFAULTS);
  cfg = deepMerge(cfg, readJsonSafe(globalConfigPath()));
  cfg = deepMerge(cfg, readJsonSafe(projectConfigPath()));
  cfg = deepMerge(cfg, envOverrides());
  return validate(cfg);
}

// Defend the merged config against bad values from any source. Falls back to
// the corresponding DEFAULT (never throws) so the session always gets a sane config.
function validate(c) {
  const d = DEFAULTS;

  const posInt = (v, fallback) => {
    const n = Math.trunc(Number(v));
    return Number.isFinite(n) && n > 0 ? n : fallback;
  };
  let minLines = posInt(c.gap && c.gap.minLines, d.gap.minLines);
  let maxLines = posInt(c.gap && c.gap.maxLines, d.gap.maxLines);
  if (minLines > maxLines) [minLines, maxLines] = [maxLines, minLines];

  const hintDepth = VALID_HINT_DEPTHS.includes(c.hintDepth) ? c.hintDepth : d.hintDepth;

  const a = c.autoSuggest || {};
  const autoSuggest = {
    explainBack: Boolean(a.explainBack),
    predict: Boolean(a.predict),
    postmortem: Boolean(a.postmortem),
  };

  const cleanList = (v) =>
    Array.isArray(v)
      ? [...new Set(v.map((s) => String(s).trim().toLowerCase()).filter(Boolean))]
      : [];
  const t = c.topics || {};
  const topics = {
    neverGapIn: cleanList(t.neverGapIn),
    preferGapIn: cleanList(t.preferGapIn),
  };

  return { gap: { minLines, maxLines }, hintDepth, autoSuggest, topics };
}

// CLI: `node hooks/zendev-config.js` prints the resolved config for the cwd.
if (require.main === module) {
  process.stdout.write(JSON.stringify(resolveConfig(), null, 2) + '\n');
}

module.exports = {
  resolveConfig,
  DEFAULTS,
  VALID_HINT_DEPTHS,
  getConfigDir,
  globalConfigPath,
  projectConfigPath,
  readJsonSafe,
  deepMerge,
  envOverrides,
};
