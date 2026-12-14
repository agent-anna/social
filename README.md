# STRAYD Social Maker

Independent Social campaign production system. This repository owns its app, catalogue, two Bibles, factual reference data, Groq workflow, voice catalogue, live voice audition and optional MP3 export.

## The two Bibles and one catalogue

- **Social Media Bible - `bible/SOCIAL-BIBLE.md`:** identity, operating laws, platform psychology, campaign sequence, SINGLE OF THE DAY press standard, presenter and spoken-audio rules.
- **Songs Bible - `bible/SONGS-BIBLE.md`:** catalogue structure, field definitions, stable IDs, song classifications, artwork rules, evidence/verification rules and the one-song-add workflow.
- **Master catalogue - `data/catalog.json`:** the one structured song list. The artwork grid, app and Groq read these exact records.
- **Song knowledge - `data/song-knowledge/<stable-id>.json`:** additive, sourced research only. It must not duplicate catalogue metadata.

Supporting data is stored locally in `data/artist-profile.md`, `data/links-and-rights.md`, and `data/social-config.json`. The config is not a third Bible.

## Current catalogue baseline

The reconciled independent Social catalogue contains 125 records: 124 from the prior core catalogue plus one legacy-only record (STRAYD-ID-121) retained as a distinct release. It has 125 unique stable IDs and no duplicate exact titles. The operational JSON is not yet a complete reconciliation of the public 150+ song catalogue. Do not calculate or change the public campaign claim from this working count.

All 125 records contain an artwork reference. All 74 legacy artist-store artwork paths match files in the artist repository; 51 other records use external HTTPS artwork references. There are 118 unique artwork URLs. Live HTTP availability of external artwork is not yet confirmed. Missing or broken artwork must be reported, never silently assigned another song's cover.

Apple Music track, collection, preview, artwork, release-date and genre metadata is preserved in `platforms.appleMusic` for 101 records with populated Apple Music listings. ID-121, "Anti Pop Rock (Invitation Only)", remains distinct from ID-114, "Anti Pop Rocks (Invitation Only)", because their platform identifiers, artwork and release dates differ.

**Living catalogue, not a delivery library:** Social Maker creates campaigns from the master JSON; it does not need downloadable song masters. YouTube-only/social-only releases and live recordings are normal selectable catalogue entries. Release dates and individual video URLs are enriched when found in iTunes/Apple Music or the artist's official social/video posts; ask the artist when a date matters and cannot be verified. Unknown metadata stays blank without blocking selection. The catalogue is updated monthly in this same JSON, with no fixed record limit.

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

`.github/workflows/groq-campaign.yml` runs from this repository. It reads `bible/SOCIAL-BIBLE.md`, `bible/SONGS-BIBLE.md`, `data/catalog.json`, the selected song's optional knowledge record, and the local artist/link references. It does not check out or fetch another repository. Explicit artwork-grid selections are validated against the canonical Social JSON by stable ID and exact title.

The workflow writes only to `campaign-output/`. It is manual; it has no schedule trigger and no publishing action. A real Groq request requires the GitHub Actions secret `GROQ_KEY`. The secret's presence and a successful live Groq generation have not yet been verified.

## Purchased MP3 sharing offer

The public offer is **free to share once bought**. A customer who buys an MP3 may share that purchased copy for noncommercial purposes. The DVS RADIO CTA is **BUY THE MP3. KEEP IT. SHARE IT.** This does not grant commercial, advertising, brand, sync, sublicensing or AI-training rights.

## Voice and MP3

- The full international voice list is `voice-data/edge-tts-voices.json`.
- TEST VOICE is a direct hosted browser audition. It must not dispatch an MP3 workflow or create a file.
- The current browser-side Microsoft Edge Neural WebSocket preview requires Microsoft Edge and a supported online connection. TEST VOICE streams directly for listening; it does not dispatch an Actions job or create/download an MP3.
- Optional single and batch MP3 exports are separate, user-initiated GitHub Actions jobs using free `edge-tts`.
- No paid TTS service, Cloudflare worker or local server is required.

## Checks and deployment boundary

- `.github/workflows/social-contract.yml` runs Node contract tests and compiles the embedded Groq Python without calling the API.
- `.github/workflows/social-maker-preview.yml` is manual-only and deploys an isolated, robots-disallowed preview if explicitly dispatched. It is not run by branch pushes.
- No merge, production deployment, public launch or live Radio change is authorised by this README or by a passing contract test.

## Single working home

This repository's `main` branch is the one Social Maker home and working build. The application, master catalogue, both authoritative Bibles, voice catalogue and workflows live here at the repository root. Do not build a second copy on a parallel branch or depend on another repository.

All changes are tested in this repository before any public launch. The preview workflow is manual-only. No preview deployment, production launch, automatic social publishing or Radio change happens unless the artist explicitly authorises it.
