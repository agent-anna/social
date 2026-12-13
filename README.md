# STRAYD Social Maker

Independent Social campaign production system. This repository owns its app, catalogue, two Bibles, factual reference data, Groq workflow, voice catalogue, live voice audition and optional MP3 export.

## The two Bibles and one catalogue

- **Social Media Bible - `BIBLE.md`:** identity, operating laws, platform psychology, campaign sequence, SINGLE OF THE DAY press standard, presenter and spoken-audio rules.
- **Songs Bible - `SONGS-BIBLE.md`:** catalogue structure, field definitions, stable IDs, song classifications, artwork rules, evidence/verification rules and the one-song-add workflow.
- **Master catalogue - `data/catalog.json`:** the one structured song list. The artwork grid, app and Groq read these exact records.
- **Song knowledge - `data/song-knowledge/<stable-id>.json`:** additive, sourced research only. It must not duplicate catalogue metadata.

Supporting data is stored locally in `data/artist-profile.md`, `data/links-and-rights.md`, and `data/social-config.json`. The config is not a third Bible.

## Current catalogue baseline

The initial independent Social snapshot contains 124 records copied once from the previous working catalogue. The import preserved the record fields and stable IDs. It has 124 unique IDs and no duplicate exact titles in that snapshot. The operational JSON is not yet a complete reconciliation of the public 150+ song catalogue. Do not calculate or change the public campaign claim from this working count.

All 124 current records contain an artwork reference, but image availability and legacy artwork URL migration still require a separate live check. Missing or broken artwork must be reported, never silently assigned another song's cover.

## Social Maker

- Three stages: select, configure, produce.
- Visual CD-cover grid with exact song titles, search and source-type filtering.
- Every record in `data/catalog.json` is selectable for Social, including licensed and YouTube/social-only bonus entries.
- Radio schedules, allowlists, controls and playback eligibility are not loaded or used.
- Seven platform outputs: TikTok, Instagram feed, X, Facebook, Reels, YouTube Shorts and YouTube Video. Reels and Shorts are promotional assets, not song-playback records.
- A mandatory SINGLE OF THE DAY press release and a separate DJ intro.
- Offline starter copy remains editable if Groq is unavailable.
- Human approval and manual publishing only. No automatic social posting.

## Groq

`.github/workflows/groq-campaign.yml` runs from this repository. It reads `BIBLE.md`, `SONGS-BIBLE.md`, `data/catalog.json`, the selected song's optional knowledge record, and the local artist/link references. It does not check out or fetch another repository. Explicit artwork-grid selections are validated against the canonical Social JSON by stable ID and exact title.

The workflow writes only to `campaign-output/`. It is manual; it has no schedule trigger and no publishing action. A real Groq request requires the GitHub Actions secret `GROQ_KEY`. The secret's presence and a successful live Groq generation have not yet been verified.

## Voice and MP3

- The full international voice list is `voice-data/edge-tts-voices.json`.
- TEST VOICE is a direct hosted browser audition. It must not dispatch an MP3 workflow or create a file.
- The current browser-side Microsoft Edge Neural WebSocket preview requires Microsoft Edge and a supported online connection.
- Optional single and batch MP3 creation is a separate, user-initiated GitHub Actions workflow using free `edge-tts`.
- No paid TTS service, Cloudflare worker or local server is required.

## Checks and deployment boundary

- `.github/workflows/social-contract.yml` runs Node contract tests and compiles the embedded Groq Python without calling the API.
- `.github/workflows/social-maker-preview.yml` is manual-only and deploys an isolated, robots-disallowed preview if explicitly dispatched. It is not run by branch pushes.
- No merge, production deployment, public launch or live Radio change is authorised by this README or by a passing contract test.

## Working branch

The migration work is on `migration/real-social-maker` in draft PR #1. Keep the PR in draft until the catalogue, app, Groq, voice audition and end-to-end behaviour have been separately verified and the artist authorises the next step.
