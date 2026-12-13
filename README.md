# STRAYD Social Maker

Dedicated Social campaign production repository. This repository owns the Social Maker app, Groq workflow, hosted voice audition and optional MP3 export. It does **not** own a second song catalogue or a duplicate set of Bibles.

## Two Home Bibles. One Home catalogue.

- **Social Media Bible:** `agent-anna/home/bible/SOCIAL-BIBLE.md`. It governs campaign sequence, platform psychology, originality, selected-channel output, the mandatory SINGLE OF THE DAY press release and DJ intro.
- **Songs Bible:** `agent-anna/home/bible/song-bible/`. Its A-Z index reads the master catalogue. Its per-song JSON knowledge records are keyed by stable song ID and contain additive, sourced research only.
- **Master catalogue:** `agent-anna/home/strayd/core-catalog.json`. This is the only structured song list and the authority for stable IDs, titles, artwork, release data and catalogue metadata.
- **Supporting Home references:** the campaign manifest, Press Release Standard, Voice/Broadcast Standard, artist profile and links/rights directory provide canonical paths and verified facts. They are supporting standards/references, not extra Bibles.

The Home campaign manifest declares the catalogue path, both Bibles, Song Bible record path/schema and supporting references. Social Maker and Groq load from that manifest. No catalogue, profile, rights file, Social Bible or Song Bible copy is maintained in this repository.

## Current catalogue baseline

The Home operational master JSON currently contains 124 structured records. This is a working catalogue baseline, not a replacement for the artist-approved public claim of 150+ songs. The app must show every record in the master JSON, including licensed and YouTube/social-only bonus records. No missing records or artwork may be invented or silently replaced.

## Social Maker

- Three stages: select, configure, produce.
- Visual CD-cover grid with exact song titles, search and source-type filtering. The artwork and song identity come from Home's one master JSON.
- Every master-catalogue record is selectable for Social, including Radio-OFF and YouTube/social-only bonus records. Radio allowlist and playback eligibility do not filter Social selection.
- Seven platform outputs: TikTok, Instagram feed, X, Facebook, Reels, YouTube Shorts and YouTube Video. Reels and Shorts are promotional assets, not song-playback records.
- The SINGLE OF THE DAY press release and short DJ intro are mandatory, regardless of platform selection.
- Offline starter copy remains editable if Groq is unavailable.
- Human approval and manual publishing only. No automatic social posting.

## Groq

`.github/workflows/groq-campaign.yml` runs from this repository and checks out Home read-only. It reads the Home Social Media Bible, Home Press and Voice standards, Home master catalogue, selected Home Songs Bible record, artist profile and links/rights reference. It uses the manifest's campaign-section map and selected song's stable ID. Only Song Bible entries marked verified may be used as factual claims; discovery suggestions are prompts, never proof. Missing Song Bible records remain placeholders.

An explicit song selected in the artwork grid is joined back to the canonical Home master JSON by stable ID and title. The Radio daily schedule can be used only as a default; it must never override an explicit Social selection. Radio allowlists and playback eligibility do not restrict Social campaigns.

The workflow writes only to `campaign-output/` in this repository. It is manual; it has no schedule trigger and no publishing action. A real Groq request requires the GitHub Actions secret `GROQ_KEY`. The secret's presence and a successful live Groq generation have not yet been verified.

## Voice and MP3

- The full international voice list is `voice-data/edge-tts-voices.json` in this repository.
- TEST VOICE is a direct hosted browser audition. It must not dispatch an MP3 workflow or create a file.
- Every voice in the loaded catalogue must be auditionable directly. The current live Neural audition requires Microsoft Edge and a supported online connection.
- MP3 creation is optional and separate. Single and batch exports are user-initiated GitHub Actions workflows using free `edge-tts`.
- No paid TTS service, Cloudflare worker or local server is required.

## Checks and deployment boundary

- `.github/workflows/social-contract.yml` checks out Home's migration branch read-only, runs Node contract tests against the canonical sources and compiles the embedded Groq Python without calling the API.
- `.github/workflows/social-maker-preview.yml` is manual-only and deploys an isolated, robots-disallowed preview if explicitly dispatched. It is not run by branch pushes.
- No merge, production deployment, public launch or live Radio change is authorised by this README or by a passing contract test.

## Working branch

The migration work is on `migration/real-social-maker` in draft PR #1. The Home source foundation is on `cleanup/consolidate-social-bible` in draft PR #30. Keep both drafts unmerged until the catalogue, app, Groq, voice audition and end-to-end behaviour have been separately verified and the artist authorises the next step.
