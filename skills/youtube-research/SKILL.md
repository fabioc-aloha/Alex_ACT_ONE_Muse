---
name: "youtube-research"
description: "Evidence-first YouTube research with the youtube-mcp-tools server: frame an objective, search and caption-check candidates, mine transcripts for timestamped segments, and report only what the inspected videos support. Use for learning from YouTube, fact-finding in talks and interviews, and source-grounded study collateral."
lastReviewed: 2026-12-06
---

# YouTube Research

## Muse delta

- **Native to Muse:** web search and page reading, which find videos but
  cannot search inside a video's captions or verify its metadata at scale.
- **What this skill uniquely adds:** the transcript-first research method
  over Fabio's `youtube-mcp-tools` MCP server (v2.2.0) — objective-driven
  search, caption availability checks before any claim, timestamped
  segment mining, and a reporting rule that every claim traces to an
  inspected video at a named timestamp.
- **Load when:** a question is best answered by what people actually said
  or showed on YouTube — talks, interviews, demos, lectures, reviews —
  or when building study material (flashcards, resource pages) from
  videos.

## The tools

Server: `youtube-mcp-tools` (github.com/fabioc-aloha/youtube-mcp-tools).
In the Muse environment it is wired as the `custom.youtube` connector;
see that connector's doc for the client invocation and credential flow.

No API key required:

- `youtube_get_transcript` — timestamped captions (argument is `video`,
  a video ID or URL). The default caption track may not be English.
- `youtube_search_transcript` — find mentions inside one transcript.
- `youtube_find_relevant_segments` — timestamped sections matched to a
  research objective.
- `youtube_build_collateral_prompt`, `youtube_render_resource_page` —
  local collateral generation.
- `youtube_quota_status` — current quota usage.

Requires a YouTube Data API v3 key:

- `youtube_search`, `youtube_get_video_details` — metadata, duration,
  definition (hd/sd), tags, caption availability, engagement counts.
- `youtube_research_topic` — objective- and coverage-driven search that
  inspects candidates, caption-checks them, and curates a collection.
- `youtube_analyze_video` — transparent metadata + transcript analysis.
- `youtube_generate_flashcards` — study cards from a video's concepts.

## Method

1. **Frame the objective first.** One sentence: what decision or question
   this research answers. Searches without an objective return viewing,
   not evidence.
2. **Search with coverage in mind.** Use `youtube_research_topic` for a
   topic sweep, or `youtube_search` with deliberately varied queries
   (the claim, the counter-claim, the primary source's own channel).
3. **Caption-check before trusting.** A candidate with no captions can be
   listed as a lead but never cited for content. Check
   `youtube_get_video_details` for caption availability, then pull the
   transcript.
4. **Mine, do not skim.** Use `youtube_find_relevant_segments` against
   the objective and `youtube_search_transcript` for the exact terms the
   claim depends on. Read the surrounding segment, not just the hit.
5. **Analyze for collateral only after the evidence pass.**
   `youtube_analyze_video` and `youtube_generate_flashcards` summarize
   what was verified; they are not a substitute for reading segments.

## Reporting rules

- Every content claim names its video and timestamp. A claim that cannot
  be pointed at in a transcript is reported as unverified or dropped.
- Separate what a video *says* from whether it is *true*. A transcript
  proves the statement was made, not that it holds; cross-check factual
  claims against a primary source off YouTube when the stakes need it.
- Report coverage honestly: how many candidates were found, how many
  were caption-checked, how many were actually mined. A sweep that read
  two videos is a two-video result.
- Prefer primary uploads (the speaker's or organization's own channel)
  over commentary and re-uploads when both cover the same material.

## Quota discipline

- YouTube Data API v3 default quota is 10,000 units/day and a search
  costs 100 units, so the day holds roughly 100 searches. Check
  `youtube_quota_status` before a large sweep and batch verification
  calls instead of re-searching.
- Transcript tools cost no quota; when the video set is already known,
  go straight to transcripts and skip search entirely.

## Limits

- The tools search and inspect only. They do not create or edit
  playlists, post comments, or change any account state.
- Auto-generated captions contain errors, especially names and numbers.
  Quote a caption for a consequential claim only after checking the
  segment's context, and flag likely transcription errors instead of
  silently correcting them.
