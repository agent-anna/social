# STRAYD Social Maker

The independent Social campaign studio. This repository owns its application, two Bibles, one root-level master song JSON, voice catalogue and Groq workflow.

## One Social repository. Two Bibles. One JSON.

- **Social Media Bible** - `bible/SOCIAL-BIBLE.md`: DVS identity, operating laws, platform psychology, press rules, presenter rules, approved artist facts, links, rights and the Groq section manifest.
- **Songs Bible rules** - `bible/SONGS-BIBLE.md`: defines evidence format and maintenance rules.
- **Individual song pages** - `songs/<stable-id>.md`: one canonical Markdown page per catalogue record, containing verified facts, artist-approved editorial context and song-specific radio-play history. `SUMMARY.md` is the GitBook index.
- **One master JSON** - root `catalog.json`: the only song catalogue. It stores song identity, exact title, artwork, source classification, destination metadata and Social eligibility.

The JSON and individual song pages have distinct jobs: JSON owns identity and structured metadata; each page owns its editorial evidence. The Maker and Groq read the selected record's page. No `data/` catalogue folder, second song JSON, per-song sidecar, Home dependency or Radio dependency is used.

The campaign section manifest is inside the Social Media Bible. Catalogue validation is performed by the Social contract suite; no separate JSON schema or workflow-config JSON is required. The separate voice catalogue is for voice selection, not song data. Campaign usage ledgers are execution records, not song catalogues.

## Social Maker

- Accessible CD artwork grid with exact titles, search and source filtering.
- Seven distinct platform outputs, mandatory SINGLE OF THE DAY press release and DJ introduction.
- Selected-song context comes from that song's Songs Bible entry.
- Full international voice list and direct TEST VOICE audition.
- Optional MP3 export is separate from voice audition.
- Offline starter drafts remain available when Groq is unavailable.
- Human review and manual publishing only.

## Song Bible and radio history

Every record in `catalog.json` has one `SONG:` entry in `bible/SONGS-BIBLE.md`. Add verified radio plays to the selected song's entry using the evidence format defined there. The next Maker load and next manually launched Groq campaign can use the new verified information. Pending or disputed evidence is never stated as fact. A radio play is not proof of endorsement, chart status, audience size or rights.

## Operator catalogue admin

`operator-admin.html` is the unlisted Advanced Admin page. It edits catalogue metadata and Social eligibility in the same root `catalog.json`, and provides a separate selected-song editor for its Songs Bible facts and radio-play history. Both files are in this Social repository. Saves use optimistic concurrency checks and a session-only GitHub token with Contents write permission. GitHub Pages is public hosting; unlisted does not mean private.

## Voice audition and MP3 export

The browser-side Microsoft Edge Neural WebSocket preview lets the operator audition the selected voice directly. It does not dispatch an Actions job or create/download an MP3. The preview runs in the browser; optional MP3 exports are separate, user-initiated Actions jobs. It does not dispatch an Actions job or create/download an MP3. Optional single and batch MP3 exports are separate, user-initiated GitHub Actions jobs using the free open-source `edge-tts` package.

## Groq

`.github/workflows/groq-campaign.yml` reads the Social Media Bible, the Songs Bible, and root `catalog.json`. It has no dependency on Home or Radio. It uses only verified facts and radio plays from the selected song's Songs Bible entry.

## Catalogue baseline

The current Social JSON contains 125 records for the first artist. A song record may carry its own artist value; otherwise the catalogue-level artist is used. Stable IDs are the cross-Bible key, and future artists must receive unique artist-specific ID namespaces. Multi-artist biography, rights and destination profiles still require their own approved Bible sections before those artists are activated. The 125-record count is an operational snapshot, not a claim that the complete public 150+ catalogue has been reconciled. Preserve every record and stable ID. Unknown facts stay unknown. Each of the 125 current JSON records now has an individual Markdown page; the wider 150+ catalogue still requires reconciliation.

## Safety and deployment

- Contract tests validate the application, catalogue/Bible ID matching and embedded Groq Python without calling the Groq API.
- `social-contract.yml` runs the Node contract suite and compiles the embedded Groq Python without calling Groq.
- `social-maker-preview.yml` has a legacy filename: it publishes the live `/social/` website when `main` changes, and can also be started manually.
- `groq-campaign.yml` is manual-only. Code pushes and schedules do not start Groq.
- A passing test does not call Groq or publish social content. Social publishing and Radio changes remain separate and are never triggered by these workflows.
