#!/usr/bin/env node
/**
 * lint-innerhtml.mjs: enumerate every innerHTML/outerHTML assignment in a
 * surface and flag any whose value is not DOMPurify.sanitize output.
 *
 * Why: the checklist claim "no raw innerHTML without sanitization anywhere
 * in the surface" is a surface-wide structural claim. Verifying it by
 * reading code misses the one assignment nobody opened. This lint makes
 * the claim machine-checkable.
 *
 * An assignment passes when its right-hand side:
 *   - is exactly one DOMPurify.sanitize(...) call (a call concatenated with
 *     or wrapped in anything else is flagged, not passed), or
 *   - is exactly an identifier that currently holds DOMPurify.sanitize(...)
 *     output at that point in the file. Identifiers are tracked in file
 *     order, per scope: an identifier stops counting as sanitized as soon
 *     as it is reassigned to anything else, and identifiers defined inside
 *     a block stop counting when the block closes.
 * Anything else is flagged. Template literals and expressions that merely
 * contain a sanitized variable among other content are flagged: route them
 * through a named sanitized variable so the lint can verify them.
 *
 * Usage:
 *   node scripts/lint-innerhtml.mjs FILE [FILE...]
 *   node scripts/lint-innerhtml.mjs src/         (walks .js/.mjs/.cjs/.ts/.tsx/.jsx/.html)
 *
 * Output: one line per assignment (PASS or FLAG with file:line), then a
 * summary. Exit 0 = no flags, 1 = at least one flag or nothing checked,
 * 2 = usage error. When no input matches any file, the summary says so and
 * the exit is nonzero: an empty scan verifies nothing.
 */

import fs from 'node:fs';
import path from 'node:path';

const EXTS = new Set(['.js', '.mjs', '.cjs', '.ts', '.tsx', '.jsx', '.html']);
const ASSIGN_RE = /\.(innerHTML|outerHTML)\s*(\+?=)(?![=>])\s*/g;
const ID_ASSIGN_RE = /(?:^|[;{}\n])\s*(?:const\s+|let\s+|var\s+)?([A-Za-z_$][\w$]*)\s*(\+?=)(?![=>])\s*/g;

function fail(msg) {
  console.error(`[ERROR] ${msg}`);
  process.exit(2);
}

function collectFiles(inputs) {
  const out = [];
  for (const input of inputs) {
    let st;
    try {
      st = fs.statSync(input);
    } catch {
      fail(`cannot read ${input}`);
    }
    if (st.isDirectory()) {
      const stack = [input];
      while (stack.length) {
        const dir = stack.pop();
        for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
          if (e.name === 'node_modules' || e.name === '.git') continue;
          const full = path.join(dir, e.name);
          if (e.isDirectory()) stack.push(full);
          else if (EXTS.has(path.extname(e.name))) out.push(full);
        }
      }
    } else {
      out.push(input);
    }
  }
  return out;
}

// Read an assignment RHS starting at `start` in the full text, tracking
// strings and nesting; stops at a semicolon or newline at depth 0.
function readRhs(text, start) {
  let i = start;
  let depth = 0;
  let quote = null;
  while (i < text.length) {
    const ch = text[i];
    if (quote) {
      if (ch === '\\') { i += 2; continue; }
      if (quote === '`' && ch === '$' && text[i + 1] === '{') { depth++; i += 2; continue; }
      if (quote === '`' && ch === '}' && depth > 0) { depth--; i++; continue; }
      if (ch === quote) quote = null;
      i++;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') { quote = ch; i++; continue; }
    if (ch === '(' || ch === '[' || ch === '{') depth++;
    if (ch === ')' || ch === ']' || ch === '}') {
      if (depth === 0) break;
      depth--;
    }
    if ((ch === ';' || ch === '\n') && depth === 0) break;
    i++;
  }
  return text.slice(start, i).trim();
}

// True only when the whole RHS is one DOMPurify.sanitize(...) call:
// `DOMPurify.sanitize(x) + y` and `wrap(DOMPurify.sanitize(x))` are false.
function isSanitizeCall(rhs) {
  const start = rhs.match(/^DOMPurify\.sanitize\s*\(/);
  if (!start) return false;
  let depth = 1;
  let quote = null;
  for (let i = start[0].length; i < rhs.length; i++) {
    const ch = rhs[i];
    if (quote) {
      if (ch === '\\') i++;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') quote = ch;
    else if (ch === '(') depth++;
    else if (ch === ')' && --depth === 0) return rhs.slice(i + 1).trim() === '';
  }
  return false;
}

// Naive brace depth at a position (strings and comments not parsed; this
// lint is a heuristic aid, and the depth only decides when block-scoped
// identifiers fall out of the sanitized set, never whether a sink passes).
function braceDepthAt(text, index) {
  let depth = 0;
  for (let i = 0; i < index; i++) {
    if (text[i] === '{') depth++;
    else if (text[i] === '}') depth--;
  }
  return depth;
}

function lintFile(file) {
  const text = fs.readFileSync(file, 'utf8');
  const lineOf = (index) => text.slice(0, index).split('\n').length;

  // Events are positioned at their right-hand side: the match start of an
  // assignment can sit on an earlier line or brace (the regex prefix eats
  // a preceding '{'), which would corrupt the scope-depth bookkeeping.
  const events = [];
  let m;
  ID_ASSIGN_RE.lastIndex = 0;
  while ((m = ID_ASSIGN_RE.exec(text)) !== null) {
    const rhsStart = m.index + m[0].length;
    events.push({ index: rhsStart, kind: 'assign', id: m[1], op: m[2], rhs: readRhs(text, rhsStart) });
  }
  ASSIGN_RE.lastIndex = 0;
  while ((m = ASSIGN_RE.exec(text)) !== null) {
    const rhsStart = m.index + m[0].length;
    events.push({ index: rhsStart, kind: 'sink', prop: m[1], op: m[2], rhs: readRhs(text, rhsStart) });
  }
  events.sort((a, b) => a.index - b.index);

  // Sanitized identifiers in scope at the current event: id -> brace depth
  // at which it was defined. Entries deeper than the current depth have
  // fallen out of scope and are dropped before each event is judged.
  const sanitized = new Map();
  const results = [];
  for (const event of events) {
    const depth = braceDepthAt(text, event.index);
    for (const [id, definedAt] of sanitized) {
      if (definedAt > depth) sanitized.delete(id);
    }
    if (event.kind === 'assign') {
      if (event.op === '=' && isSanitizeCall(event.rhs)) sanitized.set(event.id, depth);
      else sanitized.delete(event.id);
      continue;
    }
    let ok = false;
    let why = '';
    if (isSanitizeCall(event.rhs)) {
      ok = true;
      why = 'direct DOMPurify.sanitize call';
    } else if (/^[A-Za-z_$][\w$]*$/.test(event.rhs) && sanitized.has(event.rhs)) {
      ok = true;
      why = `variable "${event.rhs}" holds DOMPurify.sanitize output`;
    }
    results.push({
      line: lineOf(event.index), prop: event.prop, ok, why,
      rhs: event.rhs.split('\n')[0].slice(0, 80),
    });
  }
  return results;
}

function main() {
  const inputs = process.argv.slice(2);
  if (inputs.length === 0) fail('usage: node scripts/lint-innerhtml.mjs FILE [FILE...]');
  const files = collectFiles(inputs);
  if (files.length === 0) {
    console.log('summary: no files were checked (0 files matched the inputs)');
    console.log('UNVERIFIED: an empty scan checks nothing; refusing to report OK');
    process.exit(1);
  }
  let total = 0;
  let flagged = 0;
  for (const file of files) {
    for (const r of lintFile(file)) {
      total++;
      if (r.ok) {
        console.log(`PASS ${file}:${r.line} ${r.prop} = ${r.rhs} (${r.why})`);
      } else {
        flagged++;
        console.log(`FLAG ${file}:${r.line} ${r.prop} = ${r.rhs} (not DOMPurify.sanitize output)`);
      }
    }
  }
  console.log(`summary: ${total} assignment(s) in ${files.length} file(s), ${flagged} flagged`);
  if (flagged > 0) {
    console.log('FAIL: raw innerHTML/outerHTML without sanitization found');
    process.exit(1);
  }
  console.log('OK: every innerHTML/outerHTML assignment is fed by DOMPurify.sanitize');
}

main();
