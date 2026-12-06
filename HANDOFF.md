# Handoff

## Current State

- This repository is the Muse edition of Alex ACT ONE, a hand-maintained
  mirror of the flagship (`fabioc-aloha/Alex_ACT_ONE`). [PORT-NOTES.md](PORT-NOTES.md)
  records what each mirror changed and why;
  [docs/edition-parity.json](docs/edition-parity.json) is the
  machine-checkable record of how the editions differ.
- Releases follow [RELEASE-CHECKLIST.md](RELEASE-CHECKLIST.md): a fresh-clone
  `node --test` gate, and the edition parity check (step 9) before any
  release and after any flagship mirror. An undocumented difference between
  the editions is drift, and drift gets a decision, not silence.
- Decisions: edition-specific records live in this repository (port notes,
  parity record, `docs/plans/`). Cross-edition decisions live in the
  flagship's decision register
  ([Alex_ACT_ONE/decisions](https://github.com/fabioc-aloha/Alex_ACT_ONE/tree/main/decisions)).
  Alex_ACT_ONE_Steward was retired on 2026-12-06 (flagship ADR-039) and is
  archived on GitHub as provenance; it is no longer a coordination point.
- Open work: [TODO.md](TODO.md) is the session-level backlog;
  [ROADMAP.md](ROADMAP.md) holds direction.
- Before editing, verify the workdir is in sync with remote `main`
  (see [AGENTS.md](AGENTS.md), "Before editing"). Pushes go through the
  Git Data API onto a branch with a pull request, never directly to `main`
  without the owner's explicit go.
