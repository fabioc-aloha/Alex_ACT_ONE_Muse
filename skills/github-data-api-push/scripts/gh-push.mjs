#!/usr/bin/env node
/**
 * gh-push.mjs: push a local directory to GitHub via the Git Data API.
 *
 * For environments where `git push` cannot authenticate (blocked egress,
 * no credential helper, token-only access): blobs -> trees -> commit -> ref.
 *
 * Usage:
 *   GITHUB_TOKEN=... node gh-push.mjs --repo owner/name --branch main \
 *     --workdir ./dir --message "commit message" [--base main] \
 *     [--delete path/to/gone.txt] [--all-files] [--force] [--dry-run]
 *
 * Semantics:
 *   --base <branch>   Build the new tree on that branch's current tree
 *                     (base_tree): files that exist only on the branch
 *                     survive, and the base commit becomes the parent.
 *                     Without --base the push replaces the branch tree
 *                     wholesale with the workdir contents (a warning is
 *                     printed), parented on the branch's current head.
 *   --delete <path>   Remove a path explicitly (repeatable). With --base
 *                     the path is deleted from the base tree; without it,
 *                     the path is simply excluded from the snapshot.
 *                     Deletion is verified after the push.
 *   --all-files       Push every file in the workdir. Default in a git
 *                     workdir: only tracked files (git ls-files) are
 *                     pushed. .env and .env.* files are never pushed.
 *   --dry-run         Compute the walk, blob hashes, and tree plan locally
 *                     and stop. No API call is made and no file content
 *                     leaves this machine.
 *
 * Must be EXECUTED, never imported: importing re-runs the push.
 */
import { pathToFileURL } from 'node:url';
if (import.meta.url !== pathToFileURL(process.argv[1]).href) {
  throw new Error('gh-push.mjs must be executed, never imported (importing would re-run the push)');
}

import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, lstatSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { blobSha, planTrees, parseArgs, fitsSingleTree } from './lib.mjs';

const API = (process.env.GITHUB_API_URL || 'https://api.github.com').replace(/\/+$/, '');
const BLOB_LIMIT = 40 * 1024 * 1024; // API 422s above ~41MB raw; stay under it
const TOTAL_LIMIT = 100 * 1024 * 1024; // cap the whole walk, not just each blob
const REQUEST_TIMEOUT_MS = 30000;
const WORKERS = 5;

const args = parseArgs(process.argv.slice(2));
for (const k of ['repo', 'branch', 'workdir', 'message']) {
  if (!args[k]) { console.error(`missing required --${k}`); process.exit(2); }
}
const token = process.env.GITHUB_TOKEN;
if (!token && !args['dry-run']) { console.error('GITHUB_TOKEN is not set'); process.exit(2); }

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(method, path, body, retries = 4) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    let res;
    try {
      res = await fetch(API + path, {
        method,
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'github-data-api-push',
          'X-GitHub-Api-Version': '2022-11-28',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
          ...(body ? { 'Content-Type': 'application/json' } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
    } catch (err) {
      // Transport failures (DNS, reset, timeout) retry like a 5xx; they used
      // to bypass the retry path entirely.
      if (attempt < retries) { await sleep(2 ** attempt * 1000); continue; }
      throw new Error(`${method} ${path} -> transport error after ${retries + 1} attempts: ${err.message}`);
    }
    if (res.ok) return res.json();
    const text = await res.text().catch(() => '');
    if ([429, 500, 502, 503].includes(res.status) && attempt < retries) {
      await sleep(2 ** attempt * 1000);
      continue;
    }
    // Error messages carry status and body length only, never body bytes:
    // an API error body is remote-controlled text and may echo secrets.
    // The one structured fact callers need (which blob SHA a 422 rejected)
    // is extracted onto the error object instead.
    const err = new Error(`${method} ${path} -> ${res.status} (response body ${text.length} bytes, not shown)`);
    err.status = res.status;
    err.blobShas = [...text.matchAll(/"([0-9a-f]{40})"\] is not a valid blob/g)].map((m) => m[1]);
    throw err;
  }
}

// --- collect ---
// In a git workdir, push tracked files only (git ls-files) unless
// --all-files overrides: an untracked local file is exactly the file most
// likely to be private material staged by accident.
let tracked = null;
if (!args['all-files']) {
  try {
    execFileSync('git', ['-C', args.workdir, 'rev-parse', '--is-inside-work-tree'], { stdio: 'pipe' });
    const out = execFileSync('git', ['-C', args.workdir, 'ls-files', '-z'], { maxBuffer: 64 * 1024 * 1024 }).toString('utf8');
    tracked = new Set(out.split('\0').filter(Boolean));
    console.log(`git workdir: pushing tracked files only (${tracked.size}); pass --all-files to override`);
  } catch {
    tracked = null;
  }
}
const deletes = [...new Set([].concat(args.delete || []))];
const deleteSet = new Set(deletes);
const entries = [];
let totalBytes = 0;
let skippedUntracked = 0;
function walk(dir) {
  for (const name of readdirSync(dir).sort()) {
    if (name === '.git') continue;
    const full = join(dir, name);
    const lst = lstatSync(full);
    if (lst.isSymbolicLink()) { console.log(`  skip (symlink): ${relative(args.workdir, full)}`); continue; }
    if (lst.isDirectory()) { walk(full); continue; }
    if (!lst.isFile()) continue;
    const rel = relative(args.workdir, full).split(sep).join('/');
    if (name === '.env' || name.startsWith('.env.')) {
      console.log(`  skip (.env file, never pushed): ${rel}`);
      continue;
    }
    if (tracked && !tracked.has(rel)) { skippedUntracked++; continue; }
    if (deleteSet.has(rel)) {
      console.log(`  skip (named in --delete): ${rel}`);
      continue;
    }
    const content = readFileSync(full);
    if (content.length > BLOB_LIMIT) {
      throw new Error(`blob too large for the API, split it first: ${rel} (${(content.length / 1048576).toFixed(1)}MB)`);
    }
    totalBytes += content.length;
    if (totalBytes > TOTAL_LIMIT) {
      throw new Error(`total walk exceeds the ${(TOTAL_LIMIT / 1048576).toFixed(0)}MB push cap at ${rel}; split the push`);
    }
    entries.push({ rel, mode: (lst.mode & 0o111) ? '100755' : '100644', sha: blobSha(content), content });
  }
}
walk(args.workdir);
console.log(`${entries.length} files, ${(totalBytes / 1048576).toFixed(2)}MB${skippedUntracked ? `, ${skippedUntracked} untracked skipped` : ''}${deletes.length ? `, ${deletes.length} deletes` : ''}`);

// --- blobs (parallel) ---
async function uploadBlobs() {
  const byRel = new Map();
  const queue = [...entries];
  const workers = Array.from({ length: WORKERS }, async () => {
    while (queue.length) {
      const e = queue.shift();
      const blob = await api('POST', `/repos/${args.repo}/git/blobs`, {
        content: e.content.toString('base64'), encoding: 'base64',
      }, 2);
      if (blob.sha !== e.sha) throw new Error(`SHA mismatch on upload: ${e.rel}`);
      byRel.set(e.rel, blob.sha);
    }
  });
  await Promise.all(workers);
  return byRel;
}

// --- trees ---
async function createTree(payload, bySha) {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      return await api('POST', `/repos/${args.repo}/git/trees`, payload);
    } catch (err) {
      const shas = err.blobShas || [];
      if (err.status === 422 && shas.length && attempt < 3) {
        // Replication lag: the blob exists but this shard hasn't seen it yet.
        for (const sha of shas) {
          const e = bySha.get(sha);
          if (!e) throw err;
          await api('POST', `/repos/${args.repo}/git/blobs`, {
            content: e.content.toString('base64'), encoding: 'base64',
          }, 2);
        }
        await sleep(5000);
        continue;
      }
      throw err;
    }
  }
}

async function buildTrees(byRel) {
  const bySha = new Map(entries.map((e) => [e.sha, e]));
  const plan = planTrees(entries.map((e) => ({ rel: e.rel, mode: e.mode, sha: e.sha })));
  const treeOf = new Map();
  // Deepest first; planTrees already orders bottom-up.
  for (const node of plan) {
    const treeEntries = node.files.map((f) => ({ path: f.name, mode: f.mode, type: 'blob', sha: byRel.get(`${node.dir ? node.dir + '/' : ''}${f.name}`) }));
    for (const sub of node.subdirs) {
      const childDir = node.dir ? `${node.dir}/${sub}` : sub;
      treeEntries.push({ path: sub, mode: '040000', type: 'tree', sha: treeOf.get(childDir) });
    }
    const t = await createTree({ tree: treeEntries }, bySha);
    treeOf.set(node.dir, t.sha);
  }
  return treeOf;
}

// Recursive tree read that survives truncation: when the API flags the
// recursive response as truncated, walk the tree level by level instead.
async function fetchTreeRecursive(treeSha, prefix = '') {
  const res = await api('GET', `/repos/${args.repo}/git/trees/${treeSha}?recursive=1`);
  if (!res.truncated) {
    return res.tree.map((e) => ({ ...e, path: prefix ? `${prefix}/${e.path}` : e.path }));
  }
  const top = await api('GET', `/repos/${args.repo}/git/trees/${treeSha}`);
  const out = [];
  for (const e of top.tree) {
    const full = prefix ? `${prefix}/${e.path}` : e.path;
    out.push({ ...e, path: full });
    if (e.type === 'tree') out.push(...await fetchTreeRecursive(e.sha, full));
  }
  return out;
}

const main = async () => {
  if (args['dry-run']) {
    // Local plan only: no endpoint is called, no content is transmitted.
    const plan = planTrees(entries.map((e) => ({ rel: e.rel, mode: e.mode, sha: e.sha })));
    console.log(`dry-run: ${entries.length} files in ${plan.length} trees, ${deletes.length} deletes, base: ${args.base || '(none)'}`);
    console.log('dry-run: no API calls made; stopping before any upload');
    return;
  }

  // Resolve the base before building anything: its tree is the overlay
  // base and its commit is the parent.
  let baseCommitSha = null;
  let baseTreeSha = null;
  if (args.base) {
    const ref = await api('GET', `/repos/${args.repo}/git/ref/heads/${args.base}`);
    baseCommitSha = ref.object.sha;
    const baseCommit = await api('GET', `/repos/${args.repo}/git/commits/${baseCommitSha}`);
    baseTreeSha = baseCommit.tree.sha;
    console.log(`base ${args.base}: commit ${baseCommitSha.slice(0, 7)}, tree ${baseTreeSha.slice(0, 7)}`);
  } else {
    console.log('WARNING: no --base given; this push replaces the branch tree wholesale. Files on the branch that are not in the workdir will be removed.');
  }

  const byRel = await uploadBlobs();
  console.log(`uploaded ${byRel.size} blobs`);
  const bySha = new Map(entries.map((e) => [e.sha, e]));
  const deleteEntries = deletes.map((path) => ({ path, mode: '100644', type: 'blob', sha: null }));

  let rootTree;
  if (baseTreeSha && fitsSingleTree(entries)) {
    const t = await createTree({
      base_tree: baseTreeSha,
      tree: [...entries.map((e) => ({ path: e.rel, mode: e.mode, type: 'blob', sha: byRel.get(e.rel) })), ...deleteEntries],
    }, bySha);
    rootTree = t.sha;
    console.log('single tree POST on base_tree');
  } else if (baseTreeSha) {
    const treeOf = await buildTrees(byRel);
    const plan = planTrees(entries.map((e) => ({ rel: e.rel, mode: e.mode, sha: e.sha })));
    const rootNode = plan.find((n) => n.dir === '');
    const rootEntries = [
      ...rootNode.files.map((f) => ({ path: f.name, mode: f.mode, type: 'blob', sha: byRel.get(f.name) })),
      ...rootNode.subdirs.map((sub) => ({ path: sub, mode: '040000', type: 'tree', sha: treeOf.get(sub) })),
      ...deleteEntries,
    ];
    const t = await createTree({ base_tree: baseTreeSha, tree: rootEntries }, bySha);
    rootTree = t.sha;
    console.log('per-directory trees, root overlaid on base_tree');
  } else if (fitsSingleTree(entries)) {
    const t = await createTree({
      tree: entries.map((e) => ({ path: e.rel, mode: e.mode, type: 'blob', sha: byRel.get(e.rel) })),
    }, bySha);
    rootTree = t.sha;
    console.log('single tree POST');
  } else {
    const treeOf = await buildTrees(byRel);
    rootTree = treeOf.get('');
    console.log('incremental per-directory trees');
  }
  console.log(`root tree ${rootTree.slice(0, 7)}`);

  // Resolve the target branch head for the no-base parent.
  let headSha = null;
  try {
    const ref = await api('GET', `/repos/${args.repo}/git/ref/heads/${args.branch}`);
    headSha = ref.object.sha;
  } catch (err) {
    if (err.status !== 404) throw err;
    console.log(`branch ${args.branch} does not exist; it will be created`);
  }

  const expectedParents = baseCommitSha ? [baseCommitSha] : (headSha ? [headSha] : []);
  const commit = await api('POST', `/repos/${args.repo}/git/commits`, {
    message: args.message,
    tree: rootTree,
    parents: expectedParents,
  });
  console.log(`commit ${commit.sha.slice(0, 7)}`);

  if (headSha) {
    await api('PATCH', `/repos/${args.repo}/git/refs/heads/${args.branch}`, {
      sha: commit.sha, ...(args.force ? { force: true } : {}),
    });
  } else {
    await api('POST', `/repos/${args.repo}/git/refs`, {
      ref: `refs/heads/${args.branch}`, sha: commit.sha,
    });
  }
  console.log(`updated refs/heads/${args.branch}`);

  // Verify the final branch state, not just the tree we created: read the
  // ref back, check the commit, its tree, its parents, every blob SHA and
  // mode, the requested deletes, and (with a base) that untouched base
  // files survived. A failure here means the push landed but does not
  // match the plan, which is a different problem from a failed push.
  try {
    const refNow = await api('GET', `/repos/${args.repo}/git/ref/heads/${args.branch}`);
    if (refNow.object.sha !== commit.sha) {
      throw new Error(`ref points at ${refNow.object.sha}, not the created commit ${commit.sha}`);
    }
    const headCommit = await api('GET', `/repos/${args.repo}/git/commits/${commit.sha}`);
    if (headCommit.tree.sha !== rootTree) {
      throw new Error(`commit tree ${headCommit.tree.sha} does not match the created tree ${rootTree}`);
    }
    const actualParents = (headCommit.parents || []).map((p) => p.sha);
    if (JSON.stringify(actualParents) !== JSON.stringify(expectedParents)) {
      throw new Error(`commit parents [${actualParents}] do not match expected [${expectedParents}]`);
    }
    const remoteEntries = await fetchTreeRecursive(rootTree);
    const seen = new Map(remoteEntries.filter((e) => e.type === 'blob').map((e) => [e.path, e]));
    const problems = [];
    for (const e of entries) {
      const r = seen.get(e.rel);
      if (!r || r.sha !== e.sha) problems.push(`missing or changed: ${e.rel}`);
      else if (r.mode !== e.mode) problems.push(`mode mismatch: ${e.rel}`);
    }
    for (const d of deletes) {
      if (seen.has(d)) problems.push(`delete did not land: ${d}`);
    }
    if (baseTreeSha) {
      const baseEntries = await fetchTreeRecursive(baseTreeSha);
      const localPaths = new Set(entries.map((e) => e.rel));
      for (const b of baseEntries) {
        if (b.type !== 'blob' || localPaths.has(b.path) || deleteSet.has(b.path)) continue;
        const r = seen.get(b.path);
        if (!r || r.sha !== b.sha || r.mode !== b.mode) problems.push(`base file lost or changed: ${b.path}`);
      }
    }
    if (problems.length) throw new Error(problems.slice(0, 10).join('; '));
  } catch (err) {
    throw new Error(`PUSH APPLIED BUT VERIFICATION FAILED: ${err.message} The branch WAS updated to commit ${commit.sha}; do not retry blindly.`);
  }
  console.log(`verified: ref, commit, tree, parents, ${entries.length} blobs with modes, ${deletes.length} deletes`);
  console.log(`pushed: ${commit.sha.slice(0, 7)}`);
};

main().catch((err) => { console.error(err.message); process.exit(1); });
