# ANNA Social Campaign Studio

The dedicated Social application repository. The existing production Social Maker is being transferred here from `agent-anna/home/social/`, preserving its working campaign interface and workflows.

## Migration boundary

- The master song catalogue remains authoritative in `agent-anna/home/strayd/core-catalog.json`. It is not copied or duplicated.
- The existing campaign manifest, Bible source documents, artist/radio profile, verified links, radio schedule and approved video allowlist remain in `agent-anna/home` during this controlled migration. The app reads those canonical sources.
- The existing Groq campaign writer remains in `agent-anna/home` during this phase. The app dispatches it there; it is not silently replaced.
- The free Edge TTS workflow and international voice catalogue are moved into this repository. No paid voice subscription is introduced.
- DVS RADIO remains separate. Radio runtime and operational files are not modified.

## Campaign outputs

For each selected song, the existing app produces seven platform-specific outputs, a mandatory professional SINGLE OF THE DAY press release, and a separate DJ Anna spoken adaptation. Reels and Shorts are promotional assets, not Radio playback selections.

## Voice system

- Existing open-source `edge-tts` Python package on GitHub Actions.
- Existing full international voice catalogue is stored in `voice-data/edge-tts-voices.json`.
- MP3 jobs run through this repository's `.github/workflows/strayd-edge-tts.yml`.
- No Azure Speech subscription, ElevenLabs subscription, Cloudflare Worker or reduced hardcoded voice fallback.
- Existing direct Neural voice preview is retained from the working application pending the final end-to-end migration audit.

## Safety rules

- One master song catalogue; no duplicate song records.
- Preserve existing per-song drafts and human approval. Nothing is auto-published.
- No invented song facts, links, lyrics, statistics or rights claims.
- Do not declare the migration complete until all source dependencies, GitHub Actions and production flows pass verification.
