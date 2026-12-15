# STRAYD Social Maker

The independent Social campaign studio. This repository owns the application, one master song catalogue, two Bibles, the voice catalogue and the Groq workflow.

## One catalogue. Two Bibles.

- **Social Media Bible** - `bible/SOCIAL-BIBLE.md`: DVS identity, laws, platform psychology, campaign rules, press-release standard, presenter rules, verified artist facts, canonical links and rights.
- **Songs Bible** - `bible/SONGS-BIBLE.md`: the structure, evidence, maintenance and protection rules for the catalogue.
- **Master song catalogue** - `data/catalog.json`: the only song list and the only place for song-specific metadata and verified song facts.

The artwork grid, Social Maker, Groq and Advanced Admin all use that same JSON. No per-song Markdown files, JSON sidecars, duplicate approval lists or second catalogue are permitted.

`data/catalog.schema.json` validates the catalogue structure. `data/social-config.json` is execution configuration only; it is not a catalogue or a rule authority.

## Social Maker

- Visual CD artwork grid with exact song titles, search and source filtering.
- Seven distinct platform outputs, plus the mandatory SINGLE OF THE DAY press release and DJ introduction.
- Full international voice list and direct TEST VOICE audition.
- Optional MP3 export is separate from voice audition.
- Offline starter drafts remain available if Groq fails.
- Human review and manual publishing only.

## Voice audition and MP3 export

The browser-side Microsoft Edge Neural WebSocket preview lets the operator audition the selected voice directly. It does not dispatch an Actions job or create/download an MP3. Optional single and batch MP3 exports are separate, user-initiated GitHub Actions jobs.

## Operator catalogue admin

`operator-admin.html` is the unlisted Advanced Admin page. It restores the CD-artwork grid, search and source filters, multi-song selection, selected-record metadata editor (title, source type, artwork URL and official YouTube URL), plus separate SAVE MASTER CATALOGUE and SAVE SOCIAL ELIGIBILITY actions. Both actions write directly to the same live `data/catalog.json` on `main`: metadata remains in the record and eligibility is stored as `socialEnabled`. The Social Maker reads that same JSON. The Admin reads the Social Bible for canonical artwork URL rules and does not depend on Home or create `social-selection.json`. Saves use optimistic concurrency checks and a session-only GitHub token; a GitHub token with repository Contents write permission is required. GitHub Pages is public hosting; unlisted does not mean private.

## Groq

`.github/workflows/groq-campaign.yml` reads the two Bibles and `data/catalog.json`. It does not check out Home or Radio and does not use per-song sidecar files. Verified facts inside a song's `facts` array may be used as factual claims; pending or disputed facts may not.

## Catalogue baseline

The current operational JSON contains 125 records. That is not a claim that the complete public 150+ catalogue has been reconciled. Preserve every record and stable ID. Unknown facts stay unknown.

## Safety and deployment

- Contract tests validate the app and embedded Groq Python without calling the Groq API.
- `social-contract.yml` runs the Node contract suite and compiles the embedded Groq Python without calling Groq.
- `social-maker-preview.yml` has a legacy filename: it publishes the live `/social/` website when `main` changes, and can also be started manually. It is not a preview-only deployment.
- `groq-campaign.yml` is manual-only. Code pushes and schedules do not start Groq. Each manual run has its own result file and usage record, so runs do not need a workflow concurrency lock.
- A passing test does not call Groq or publish social content. A push to `main` does deploy the Social Maker website. Social publishing and Radio changes remain separate and are never triggered by these workflows.
