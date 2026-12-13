# ANNA Social Campaign Studio

Dedicated repository for the migration of the existing production Social Maker from `agent-anna/home/social/`. The full application has been brought into this repository on a draft migration branch for review.

## Migration status - not yet complete

- The production Social Maker UI, its service worker, free Edge TTS GitHub Actions workflow and 315-entry voice catalogue are present on the migration branch.
- The app still reads the master catalogue, campaign manifest, schedule, approved-video allowlist and the existing source Bible/profile documents from `agent-anna/home`. Those remain canonical and have not been duplicated.
- Groq campaign generation still dispatches to the existing workflow in `agent-anna/home`. That backend has not yet been migrated.
- `BIBLE.md` is the consolidated Social Bible migration target. The existing app has not yet been switched from the source manifest's multiple Bible/profile documents to this single file. Do not call that consolidation complete until the app and Groq workflow both consume the same authoritative Bible.
- The direct Neural voice-preview path in the existing app is retained for compatibility and currently requires Microsoft Edge. MP3 generation runs through the free GitHub Actions workflow in this repository.
- No changes have been made to the master catalogue, Radio runtime, schedule, controls or allowlist.

## Required campaign outputs

For each selected song, the existing app provides seven platform-specific outputs, a mandatory professional SINGLE OF THE DAY press release, and a separate DJ Anna spoken adaptation. Reels and Shorts are promotional assets, not Radio playback selections.

## Voice system

- Existing open-source `edge-tts` Python package on GitHub Actions.
- Existing 315-entry international voice catalogue in `voice-data/edge-tts-voices.json`.
- MP3 jobs run through `.github/workflows/strayd-edge-tts.yml`.
- No paid voice subscription, Azure Speech resource, Cloudflare Worker or reduced hardcoded voice fallback.

## Migration laws

- One master song catalogue; no duplicate song records.
- One authoritative Bible once all readers are migrated.
- Preserve existing per-song drafts and human approval. Nothing is auto-published.
- No invented song facts, links, lyrics, statistics or rights claims.
- Do not declare the migration complete until the Groq workflow, Bible source dependencies, voice previews and MP3 generation have been tested end to end.
