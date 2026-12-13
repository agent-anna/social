# ANNA Social Campaign Studio

Dedicated Social Campaign Studio repository. The production app, campaign engine and free server-side Edge TTS workflow live here. The two authoritative Bibles and canonical catalogue data remain in Home.

## Operating architecture

- Social Media Bible: `agent-anna/home/bible/SOCIAL-BIBLE.md` is the single authority for campaign sequence, platform psychology, originality, social copy and the seven platform outputs. The app and Groq read it through the Home campaign manifest.
- Songs Bible: `agent-anna/home/bible/song-bible/` is the separate song-knowledge library. Its A-Z index is generated from the one `strayd/core-catalog.json`; per-song JSON records add sourced knowledge by stable song ID without duplicating catalogue metadata. The Social app and Groq load the selected song's record. Missing records remain placeholders; only verified facts may be used as facts.
- Groq: `.github/workflows/groq-campaign.yml` runs in this repository. It reads the Home Social Media Bible, Home Press and Voice standards, the selected Home Songs Bible record and canonical artist/rights references. It extracts task-relevant sections through the Home manifest within a bounded prompt budget and passes each selected platform's psychology rule from the same Social Media Bible. It generates only selected platform-native promotional outputs (up to seven), plus the mandatory SINGLE OF THE DAY press release and DJ intro. Each result carries its exact GitHub run ID and unique dispatch seed; the app verifies both before applying it, preventing stale or overlapping results.
- Legacy sales separation: the public martinstrayd/artist static store is not a Social or Radio source, rights authority or payment verifier. Its public buyer ZIP paths and client-side unlock flow must not be reused for paid delivery.
- Shared manifest: the Home campaign manifest identifies the canonical Social Media Bible, Press Release Standard, Voice/Broadcast Standard, artist profile, links-and-rights reference and verified-video source. The new Social app loads only the sources it needs; it does not load the legacy Home Master Bible as a third campaign rulebook.
- Canonical song data: `agent-anna/home/strayd/core-catalog.json` remains the only master catalogue and source of song identity/metadata. The Songs Bible is additive knowledge only. The workflow checks out the Home migration branch read-only under `home-data/`; it does not copy catalogue data into this repository.
- Other canonical references: artist profile, links/rights, Radio schedule, controls, allowlist and verified-video data remain in home and are read-only inputs.
- Optional purchase CTA: the MP3 + cover art bundle link is off by default and appears only when the operator explicitly selects the optional CTA. A purchase or download does not grant redistribution rights; the canonical rights reference remains authoritative.
- Results: manual Groq output and usage records are stored under campaign-output/ in this repository. The Social workflow has no schedule trigger and no Radio write path.
- Voice: the complete international voice catalogue and free open-source edge-tts GitHub Actions workflow are retained. TEST VOICE uses the current browser-side Microsoft Edge Neural WebSocket preview and plays the returned audio in the hosted app; it does not dispatch an Actions job or create/download an MP3. This live preview currently requires Microsoft Edge and an internet connection. Optional single and batch MP3 exports are separate, user-initiated GitHub Actions jobs using edge-tts. No local software, local server or paid TTS subscription is required.
- Accessibility: campaign text and press releases remain editable/selectable; READ uses the selected live Neural voice, SAVE TXT and SAVE HTML preserve text, and the current A4 PDF is a visual image-based export rather than a screen-reader-tagged PDF.
- Service worker: the app shell is network-first with a versioned cache and offline fallback, so a cached old page cannot permanently mask a newer deployment.
- Approval: drafts remain editable and are never auto-published. Reels and Shorts are promotional assets only, not Radio playback selections.

## Required GitHub configuration

- Add the existing Groq API key to this repository's Actions secrets under the exact name GROQ_KEY. GitHub does not expose or copy repository secrets when a workflow is migrated.
- The operator's session PAT must have Actions read/write and Contents read access to this repository to dispatch workflows, read run status and retrieve campaign results/artifacts.
- Do not store the PAT in the app, local storage, campaign data or repository files.

## Migration status

The Groq workflow and app dispatch are on the draft migration branch. This is not yet merged or production-deployed. End-to-end Groq and MP3 jobs still require a successful Actions run with the repository secret and operator token configured. No Radio runtime, catalogue, schedule, controls or allowlist files are modified.
