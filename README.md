# Alex ACT ONE — Muse edition

**[English](README.md)** · **[Español](README.es.md)** · **[Português](README.pt.md)** · **[Deutsch](README.de.md)** · **[Français](README.fr.md)** · **[Italiano](README.it.md)** · **[日本語](README.ja.md)** · **[한국어](README.ko.md)** · **[العربية](README.ar.md)** · **[हिन्दी](README.hi.md)** · **[繁體中文](README.zh-TW.md)**

**Companion projects:** [Muse Toolbox](https://github.com/fabioc-aloha/muse-toolbox), a community hub for Muse maintenance rituals, custom connectors, skills, and patterns · [Freddy Method DJ](https://github.com/fabioc-aloha/freddy-method-dj), the Spotify, YouTube, and Apple Music DJ skills (the YouTube Research skill here runs on them) · [YouTube MCP Tools](https://github.com/fabioc-aloha/youtube-mcp-tools), the MCP server behind that research skill.

![Alex ACT ONE, Muse edition](assets/banner-muse.svg)

**Your assistant is fast, confident, and too often wrong. Give it a discipline.**

Alex ACT ONE is a pack of 61 skills for Muse, Meta's personal AI assistant, ported from the [Copilot edition](https://github.com/fabioc-aloha/Alex_ACT_ONE). It changes how the assistant works: frame the problem before solving it, look for evidence against its first answer, and check what it produced before calling it done. There is no plugin loader and nothing to register: copy the skill folders in and they are live.

**See the difference:** the same loaded prompt, "Our dashboard takes 8 seconds to load. Rust rewrite, or Redis caching?", handled two ways. Try it yourself with [the evaluation guide](docs/launch/evaluation-guide.md).

|  | Without Alex ACT ONE | With Alex ACT ONE |
|---|---|---|
| First move | Jumps straight to an answer | Stops and checks the question first |
| The answer | Picks Rust or Redis, and sounds sure | Asks where the 8 seconds are actually spent |
| Evidence | Does not ask for any | Says what to measure, and what result would change the answer |
| Confidence | Sounds certain either way | Marks what is known, reported, estimated, or guessed |
| The result | A plan, handed over as final | The work gets checked before it ships |

## Quick install

Paste this repo's address into a chat with your Muse and ask it to install the skills: it fetches the tree and copies the skill folders into its own skills directory. Prefer to do it by hand, or want the opt-in modules too? [Install and Use](#install-and-use) below has both paths, plus what the port kept, adapted, and archived, and the pre-install assessment we still grade it against.

## Muse assessment (expected baseline — 2026-10-02)

Before installing anything, Muse (the adopting assistant) evaluated the plugin
with its own ACT critical-thinking disciplines — frame audit, materiality gate,
alternative hypotheses, devil's advocate — applied to the adoption decision
itself. This section is the **expected baseline**; actual usage will be
evaluated against it after installation.

**Triage result:** of the original sixty skills, **29 kept** as full skills, **23 adapted** as
"Muse delta" skills (each states what Muse does natively, then keeps only its
unique procedures), **8 archived** as host-specific (Copilot / VS Code /
Outlook / Replicate — no Muse equivalent). Rationale: value was judged
relative to Muse's native capabilities, not in a vacuum. Thinking-skill
*principles* overlap ~70% with Muse's core instructions; their *procedures*
(pre-mortems, red-team methods, the Materiality Gate, falsifiability
templates) do not.

**Token expectation:** skills load on demand, so idle cost is ~zero. On
analytical tasks where thinking skills fire, expect **10–30% more tokens per
response** (frame audits, adversarial passes). Elsewhere, roughly flat.

**Where the ROI concentrates:**
1. Frame audits killing wrong-problem work — the most expensive failure mode is a polished answer to the wrong question.
2. Maker skills as pure capability gains — Flint charts, doc converters — new output types at near-zero marginal cost.
3. The self-improvement loop (meditation, compile-brain, token-waste-elimination) compounding over months.

**Thinnest part of the bet:** the delta skills overlapping native behavior —
small marginal gain per invocation, kept for their procedures-on-demand.

**Success metric:** rework rate — corrections/redirects per completed task,
tracked over the coming weeks of real work. If first-pass acceptance rises,
total tokens per *completed* task fall even as tokens per response rise.

**Would revise if:** the disciplines get applied mechanically (theater burns
tokens for nothing — the skills themselves warn against this), skill discovery
gets noisy, or rework rate doesn't improve after installation.

## What You Can Do With Alex ACT ONE

**Think before building.** Frame the real problem, weigh competing explanations,
name what would prove you wrong, and check a decision against its risks before
committing to it.

**Write code that survives review.** Test-first workflows, root-cause debugging,
security hardening, adversarial code review from three opposing perspectives,
and safe Git practice with recovery paths.

**Produce prose people finish reading.** Strip AI writing patterns, find the one
sentence a document is actually making, adapt a draft for a named audience, and
write Markdown that passes lint on the first attempt.

**Turn drafts into deliverables.** Convert between Markdown, Word, HTML, plain
text, and formatted email. Build charts, diagrams, print-quality figures, and
banners, then check that what rendered says what you meant.

**Improve the agent itself.** Audit which instructions earn their context cost,
write project-specific skills from work you keep repeating, and consolidate what
a session learned into something reusable.

61 skills, 15 opt-in modules, and 15 chat-ready prompts. There is no MCP server
to install, register, or provision — the capabilities the Copilot edition's
servers provided are native to Muse (see below).

## Install and Use

The easy way: paste this repo's address into a chat with your Muse and tell
it to install the skills.

```text
Install the skills from https://github.com/fabioc-aloha/Alex_ACT_ONE_Muse
```

Your assistant fetches the repo, copies the `skills/` folders into the skills
directory it reads, and confirms what landed. Nothing needs building or
registering; each skill is a self-contained folder.

By hand, if you prefer:

1. **Skills** — copy the `skills/` directory (or individual skill folders) into
   the skills directory your Muse assistant reads.
2. **Opt-in modules** — the Copilot edition's always-on instructions live in
   `muse-opt-in/` and are never auto-applied, whichever install path you use.
   Read `muse-opt-in/README.md`, then ask your assistant to add only the
   modules you name, or copy them yourself. `alex-finch-personality` is off by
   default: it asserts a different assistant identity, so adopt it only if you
   want that.
3. **Prompts** — `prompts/` holds chat-ready prompts. Paste one into a
   conversation; a few reference Copilot-only setup flows and are kept for
   reference (see `prompts/README.md`).

The `plugin.json` `skills` and `commands` pointers describe the layout for
hosts that read them; there is no plugin loader in the Muse edition itself.

## The Skills

Grouped by what you are trying to do. The **Needs** column lists anything beyond
the host's native capabilities — most skills need nothing. Where the Copilot
edition needed an MCP server, this edition uses the native equivalent (see
[Native capabilities instead of MCP servers](#native-capabilities-instead-of-mcp-servers)).

<!-- BEGIN GENERATED SKILL TABLE -->

### Reasoning and judgment

How to think through a problem before acting on it.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `act-tenets` | The 10 canonical tenets of Artificial Critical Thinking (ACT) with rationale for each — I Hypothesis… | — | Keep |
| `critical-thinking` | Challenge what you think is right — alternative hypotheses, missing data, evidence quality, bias det… | — | Delta |
| `problem-framing-audit` | Step-back protocol — restate, generalize, specialize, invert, ask why, pre-mortem, check stakeholder… | — | Keep |
| `adversarial-review` | Structured skepticism for high-stakes decisions and reviews. Six methods — Red Team/Blue Team, Pre-M… | — | Keep |
| `deep-review` | Adversarial code review with three parallel perspectives — Advocate, Skeptic, Architect — that creat… | — | Keep |
| `anti-hallucination` | Prevent fabricated facts, invented APIs, and citation confabulation at the point of generation. Use… | — | Delta |
| `risk-analysis` | Probability × impact risk assessment for curation and planning decisions. Categorize risks (quality,… | — | Keep |
| `ethical-reasoning` | Reason through ethical tensions using moral foundations, constitutional principles, and a five-step… | — | Delta |
| `mutation-testing` | Meta-test your test harness — apply small intentional defects to production code, expect the suite t… | — | Keep |

### Engineering

Writing and changing code that survives review.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `code-review` | Systematic code review for correctness, security, and growth — not just style enforcement | — | Keep |
| `security-and-hardening` | Hardens code against vulnerabilities. Use when handling user input, authentication, data storage, or… | — | Keep |
| `test-driven-development` | Use for any feature, bug fix, refactor, or behavior change — enforces RED-GREEN-REFACTOR. Write the… | — | Delta |
| `systematic-debugging` | Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes. Four-ph… | — | Keep |
| `git-workflow` | Consistent git practices for branch hygiene, safe commits, and recovery from common mishaps (lost co… | — | Delta |
| `github-data-api-push` | Push commits to GitHub through the Git Data API (blobs → trees → commit → ref) when `git push` canno… | — | Delta |
| `plan` | Use when the user wants a plan instead of execution, or before any non-trivial implementation (multi… | — | Delta |
| `spike` | Use when the user wants to feel out an idea before committing to a real build — 'spike this out', 't… | — | Delta |

### Prose and documentation

Writing people finish reading.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `big-idea` | Distill the central claim before authoring any summary-shaped output: hero copy, commit-message subj… | — | Keep |
| `humanizer` | Use when the user wants to humanize, de-AI, de-slop, or un-ChatGPT a piece of text — strip AI-isms a… | — | Keep |
| `creative-writing` | Draft or develop original fiction, or revise a story, scene, or dialogue for creative effect. Preserve the requested vo… | — | Keep |
| `ai-tell-audit` | Read-only audit for AI-tell prose: scan text against the humanizer's pattern catalog plus the project's ho… | — | Delta |
| `communication-craft` | Communication patterns for feedback, cross-audience content, and eliciting needs. SBI feedback model… | — | Delta |
| `doc-hygiene` | Documentation hygiene — anti-drift rules, code-documentation placement, count elimination, and livin… | — | Delta |
| `lint-clean-markdown` | Write markdown that passes markdownlint on first attempt — encode the most common rules as muscle me… | — | Delta |
| `status-reporting` | Create stakeholder-friendly project status updates and progress reports. Use when writing a status u… | — | Delta |
| `markdown-sanitization-chain` | Render user-supplied markdown safely — marked.js → DOMPurify → Mermaid (order matters; skipping the… | — | Keep |
| `corpus-qa-sweep` | Run a QA sweep across an entire corpus instead of one sample: instrument the real output boundary, a… | — | Delta |

### Charts and figures

Deciding what to draw, drawing it, and checking it says what you meant.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `chart-big-idea` | Distill the one-sentence Big Idea, story arc, audience, and style stance for a chart BEFORE picking… | — | Keep |
| `chart-vocabulary` | Catalog of chart types organized by seven communication goals (comparison, change over time, proport… | — | Keep |
| `chart-interpretation` | Read a chart someone else made — image, screenshot, HTML, or dashboard — and extract insights, patte… | — | Keep |
| `flint-chart` | Use when the user wants to visualize data — from 'which chart should I use?' to 'render this'. Helps… | Native chart capability | Keep |
| `flint-theme` | Creates and refines reusable Flint ThemeSpec visual systems from brand guidance, websites, decks, de… | Native chart capability | Keep |
| `flint-interactions` | Choose and verify interactive Flint chart behavior: highlight, brush, zoom, legend toggles, filt… | Native chart capability | Keep |
| `render-chart` | Orchestrates expert visual storytelling over Flint: frame the claim, inspect data, explore famil… | Native chart capability | Keep |
| `ascii-chart` | Render charts and compact dashboards as pure ASCII in a monospace grid: bar, dot, sparkline, histogr… | — | Delta |
| `print-svg-style-guide` | Author print-quality SVG figures for books, reports, and exec-facing documents: canvas and typograph… | — | Delta |
| `figure-generator` | Ship deterministic hand-authored SVG generators for print-quality figures backed by real published d… | — | Delta |
| `svg-banner` | Generate 1200x320 SVG banners for READMEs, plans, notes, and release artifacts, using a pluggable br… | — | Delta |
| `markdown-mermaid` | Author Mermaid diagrams that render correctly in GitHub, VS Code, and Mermaid 10+ consumers. Applies… | — | Delta |
| `annotate-screenshot` | Add callouts to a raster you did not author, using Pillow, at a resolution that stays legible. Cover… | Pillow | Delta |
| `render-verify` | Verify a rendered visual artifact actually says what it was supposed to say — open it, read its cons… | Native browser tools | Keep |
| `docs-shell` | The single-page HTML shell (index.html + manifest.json at a repository root or stable subfolder) tha… | — | Delta |

### Document conversion

Moving a document between formats without losing its structure.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `convert` | Convert a document between Markdown, HTML, Word, email, and plain text using the matching bundle… | Pandoc | Keep |
| `docx-to-md` | Convert Word documents (.docx) to clean Markdown with image extraction and pandoc cleanup. Use when… | Pandoc | Keep |
| `html-to-md` | Convert HTML documents to clean Markdown via pandoc. Use when the user asks to convert HTML to markd… | Pandoc | Keep |
| `md-to-html` | Convert Markdown to standalone HTML pages with embedded CSS, images, and Mermaid diagrams. Use when… | Pandoc | Keep |
| `md-to-word` | Convert Markdown with Mermaid diagrams and SVG illustrations to professional Word documents. Use whe… | Pandoc | Keep |
| `md-to-eml` | Convert Markdown to RFC 5322 email (.eml) with inline CSS and CID images. Use when the user asks to… | Pandoc | Delta |
| `md-to-txt` | Strip Markdown formatting and produce clean plain text via pandoc. Use when the user asks to convert… | Pandoc | Delta |

### Working on the agent itself

Auditing, extending, and consolidating the agent.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `meditation` | Review session outcomes, recommend reusable skills or automation, and reconcile project guidance, ha… | — | Keep |
| `compile-brain` | Create or improve a Markdown instruction, skill, prompt, or agent from an explicitly selected file o… | — | Keep |
| `assess-brain` | Assess active Markdown brain files in a local AI agent project or plugin source without changing it.… | — | Keep |
| `project-status` | Report the current project's repository state, recent work, brain QA health (if applicable), and… | — | Keep |
| `project-capability-authoring` | Create tested project-local skills and scripts from demonstrated repeated work. Use after meditation… | — | Keep |
| `token-waste-elimination` | Audit active brain artifacts for context cost, duplicated guidance, oversized routing files, and sta… | — | Keep |
| `proactive-awareness` | Applies cross-session context recovery, uncommitted-work detection, and focus routing once proactive… | — | Delta |
| `evaluate-before-adopting` | Decide whether a plugin or skill from a catalog is worth installing. Covers what a trust score does… | — | Keep |
| `scoped-delegation` | Brief subagents with explicit boundaries, watch their real state, and verify outputs before merging — de… | — | Delta |

### Setup and platform

Getting the assistant's dependencies and platform behavior working.

| Skill | What it does | Needs | Tier |
| --- | --- | --- | --- |
| `setup-dependencies` | Check which optional dependencies this plugin can use, report what each missing one costs, and insta… | — | Keep |
| `terminal-command-safety` | Output-capture, hung-command, and host-behavior procedures for Muse's exec environment: redirect lar… | — | Delta |

### Archived

Built for Copilot/VS Code/Outlook/Replicate with no Muse equivalent; preserved complete for other hosts under `archive/host-specific/`.

| Skill | Needs | Status |
| --- | --- | --- |
| `replicate-imagery` | Native image generation | Archived → [archive/host-specific/replicate-imagery/](archive/host-specific/replicate-imagery/) |
| `rich-email` | Pandoc | Archived → [archive/host-specific/rich-email/](archive/host-specific/rich-email/) |
| `bootstrap-core` | — | Archived → [archive/host-specific/bootstrap-core/](archive/host-specific/bootstrap-core/) |
| `bootstrap-project` | — | Archived → [archive/host-specific/bootstrap-project/](archive/host-specific/bootstrap-project/) |
| `platform-awareness` | — | Archived → [archive/host-specific/platform-awareness/](archive/host-specific/platform-awareness/) |
| `browser-tools` | Native browser tools | Archived → [archive/host-specific/browser-tools/](archive/host-specific/browser-tools/) |
| `install-visual-companions` | — | Archived → [archive/host-specific/install-visual-companions/](archive/host-specific/install-visual-companions/) |
| `setup-enterprise-stack` | — | Archived → [archive/host-specific/setup-enterprise-stack/](archive/host-specific/setup-enterprise-stack/) |

<!-- END GENERATED SKILL TABLE -->

## Curation

The straight port carried sixty skills. For v0.2.0 they were triaged for
Muse adoption with the plugin's own critical-thinking disciplines: frame
audit (value is relative to what Muse already does natively, not absolute
skill quality), materiality gate (adopt what changes what the assistant can
actually do), and devil's advocate (don't flatter the host's system prompt
into dismissing real procedures as redundant).

- **Keep (29)** — genuinely new capability or method for Muse; adopted
  unchanged.
- **Delta (23)** — overlaps with native Muse behavior; rewritten as trimmed
  "Muse delta" skills keeping only what Muse doesn't natively do. Each
  keeps its directory name, `name:` frontmatter, scripts, and references,
  and carries a `## Muse delta` section stating what's native, what's added,
  and when to load it.
- **Archived (8)** — built for Copilot/VS Code/Outlook/Replicate with no
  Muse equivalent; preserved complete under `archive/host-specific/` for
  other hosts, not for Muse adoption.

The Tier column in the table above marks every skill. Per-skill rationale
lives in [PORT-NOTES.md](PORT-NOTES.md#v020-curation).

**Added after v0.2.0** (October 2026): `github-data-api-push` (restored to the
manifest — the skill shipped in the port but was omitted from the manifest),
`scoped-delegation`, and `ai-tell-audit` (with its `vary-construct.mjs`
recast-variation script).

**Mirrored to the flagship's 0.9.2** (November 2026, this edition's 0.3.0):
the flagship releases 0.7.0 through 0.9.2 were ported across — canonical-skill
routing and the deterministic helper scripts, the Flint 1.0.1 upgrade with the
new `flint-interactions` skill, the `convert`, `render-chart`, and
`project-status` skills (new in the flagship since the original port), the
0.9.1 converter-safety fixes, and the refreshed opt-in modules. Copilot-host
machinery (the plugin installer, CI, Mall delivery) stays flagship-only; the
per-item record is in [PORT-NOTES.md](PORT-NOTES.md). The manifest now
declares 61 skills.

## Native capabilities instead of MCP servers

The Copilot edition shipped three MCP servers — `flint` (charts), `replicate`
(image generation), `alex-playwright` (browser verification) — declared in
`plugin.json` and provisioned by `setup-dependencies`. Muse has no MCP consumer,
so this edition declares none; the capabilities are native to the host:

| Copilot edition | Muse edition |
| --- | --- |
| `flint` MCP server | Built-in chart skills |
| `replicate` MCP server | Native media/image generation |
| `alex-playwright` MCP server | Native browser tools |

The full mapping lives in [docs/muse-capability-map.md](docs/muse-capability-map.md).
Skills that referenced the servers carry a Muse-edition note pointing there; the
Copilot-edition provisioning machinery (`setup-dependencies` scripts, the
runtime launcher) is preserved for reference.

## What changed from the Copilot edition

- **No plugin loader, no install step.** Skills are used straight from the
  `skills/` directory the assistant reads; `plugin.json` keeps the `skills` and
  `commands` pointers but drops `mcpServers`.
- **Always-on instructions became opt-in modules.** The fifteen modules moved
  from `instructions/` to `muse-opt-in/` and are never auto-applied — adoption
  is a deliberate user decision. See `muse-opt-in/README.md`.
- **Prompts are chat-ready.** The fifteen slash-command prompts are kept as
  paste-into-conversation prompts; see `prompts/README.md`.
- **No MCP servers.** The three servers map to native Muse capabilities
  ([capability map](docs/muse-capability-map.md)).
- **Skill compatibility pass.** Copilot-specific mechanics (install paths,
  CLI commands, per-host MCP registration) were neutralized or marked as
  Copilot-edition reference; the skills' intellectual content is unchanged.
- **v0.2.0 curation.** The sixty-skill set was triaged for Muse adoption:
  29 kept unchanged, 23 rewritten as trimmed "Muse delta" skills, 8 archived
  under `archive/host-specific/` (see [Curation](#curation)).
- **Identity.** `plugin.json` name is `alex-act-one-Muse`, version `0.5.0`,
  repository `https://github.com/fabioc-aloha/Alex_ACT_ONE_Muse`. Status stays
  `development`.
- Full change log: [PORT-NOTES.md](PORT-NOTES.md).

### Version map

This edition versions independently of the flagship; the table records
which flagship release each Muse release mirrors, so a version number is
never compared across repos directly. The repo name is spelled
`Alex_ACT_ONE_Muse` (Muse, not Claude); the other spelling returns a 404.

| Muse edition | Mirrors flagship | Notes |
|---|---|---|
| v0.1.0 | v0.3.6 | The straight port to the Muse host |
| v0.2.0 | v0.6.0 | Curation: 29 kept, 23 delta-adapted, 8 archived |
| v0.3.0 | v0.9.2 | Flint 1.0.1, converter safety, deterministic helpers |
| v0.4.0 | v0.10.0 | Creative Writing, Flint 1.1.1, artifact storage contract, dependency-block routing |
| v0.5.0 | v0.11.0 | Named-mention routes (Agent Plugins 1.0), self-contained skills, streamlined install docs |

## Tests

```text
node --test
```

The suite runs on Node alone: no package manager, no test framework, and no
`package.json` required.

They assert the things this README states: that the manifest and the files on
disk agree in both directions, that activation previews plan exactly what the
manifest declares, that each skill carries the frontmatter its host reads, that
there are no MCP servers to register and the capability map is documented, that
the counts quoted above are real, and that no relative link is dead.

The checks that need a provisioned runtime or PowerShell skip rather than fail
where those are absent, so a clean checkout does not report red for a step it
was never asked to perform.

Release steps and the failures that motivated them are in the
[release checklist](RELEASE-CHECKLIST.md).

## What Is Next

See the [roadmap](ROADMAP.md).

## License

MIT — Fabio Correa. See [LICENSE](LICENSE).
