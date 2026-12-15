# Canonical authority: `bible/SONGS-BIBLE.md`.

# SONGS BIBLE - CATALOGUE AUTHORITY

**Authority:** this document governs the structure, maintenance and factual integrity of the Social repository's one master catalogue and the verified facts stored inside each song record.

## 1. One catalogue, one structured source

- The only master song list is `data/catalog.json`.
- Every song has one permanent, unique stable ID. Use `STRAYD-ID-NNN`; never recycle or renumber an ID.
- The JSON record is the authority for song identity and structured metadata: title, artist, artwork, source classification, release metadata and source links.
- The artwork grid, search, Social Maker, campaign generation and exports read the same JSON records. Never hard-code song choices into HTML, JavaScript, workflow files or a second list.
- The Songs Bible defines the rules; it is not a second song list.
- Do not silently discard records, merge similar titles, normalize distinct versions into one song, or infer that two titles are the same work.

## 2. Required record fields

Each `songs[]` object must contain:

| Field | Rule |
|---|---|
| `id` | Required stable unique ID. |
| `catalogCode` | Must equal `id`; retained for compatibility. |
| `title` | Exact complete artist-approved title, including parentheses, subtitles and version text. |
| `sourceType` | Required non-empty classification. Preserve existing values. Recommended values include `licensed`, `youtube_only`, `official-release`, `social_only`, `live_recording` and `artist_material`. This field is intentionally open so future artist-approved source categories do not require app/schema changes. Do not infer a category. |
| `promoStatus` | Existing workflow state; never treat as proof of rights or Radio eligibility. |
| `releaseDate` | Original release date or empty string when unknown. Research iTunes/Apple Music and the artist's official social/video release posts. Record a date only with a traceable source; if unresolved and material, ask the artist. Never replace it with campaign date. |
| `art` | Original artwork URL or null. Do not substitute generic artwork as the catalogue value. |
| `audio` | Optional artist-master reference for other authorised workflows, or null. Social Maker does not require, fetch, host or download song masters. A missing `audio` value is normal and never blocks a campaign. |
| `portal` | Artist destination or null. |
| `youtube` | Exact official/social video URL when known, otherwise null. YouTube-only and social-only releases are first-class catalogue entries; a missing video URL does not block selection or campaign drafting. Add the exact URL when found or supplied. |
| `isrc`, `iswc` | Exact identifiers or empty strings when not supplied. |
| `doc`, `liveAlbum` | Verified source reference or null. |

The current reconciled operational baseline is 125 structured records. That is an operational record count, not the public catalogue-scale claim. Public campaign wording remains governed by the Social Media Bible and the artist-approved recurring headline. Do not claim that this JSON contains all 150+ works until reconciliation proves it.

## 3. Adding and updating songs - ongoing artist workflow

The catalogue is a living artist catalogue, not a frozen migration snapshot or a fixed-size release database. Additions and edits are expected every month as new releases, YouTube-only works, social-only releases, live recordings and other artist-approved material arrive.

1. Confirm the work is a distinct artist-approved catalogue entry. Search by exact title and existing stable ID before adding.
2. Assign the next unused stable ID. Never reuse an ID, even for a different version.
3. Add or update the one record in `data/catalog.json`. This is the only master song list used by Social Maker.
4. Keep exact title punctuation and version wording. Preserve existing metadata and provenance.
5. YouTube-only, social-only, live recordings and other artist-approved material are normal selectable records. Use a clear `sourceType` such as `youtube_only`, `social_only`, `live_recording` or `artist_material`; add artwork and exact destination when known. A missing URL does not make a record invalid or unselectable.
6. Research release dates from iTunes/Apple Music and the artist's official social/video posts. Store the source and verification status in that same song's `facts` array in `data/catalog.json`. Never guess or substitute the campaign date. If the date remains unknown and matters, ask the artist; otherwise leave it blank.
7. Audio/master download URLs are not required by Social Maker. Keep `audio` null unless a verified reference is useful to another authorised workflow. Streaming previews are not master files.
8. Add any sourced song fact to the same song object in `data/catalog.json`, inside its `facts` array. Each fact must carry its text, source and verification status. Do not create a second file for a song.
9. Run catalogue validation and no-loss tests. Confirm unique IDs, valid fields, exact title preservation and that every new record appears in the artwork grid. Do not require a downloadable master, release date or YouTube URL as a condition of Social selection.
10. Commit the JSON and any verified knowledge record together. The monthly maintenance pass updates this same catalogue; never create another song list or migration-only catalogue.

## 4. Song facts and evidence - inside the same JSON

- Every song-specific fact belongs inside that song's object in `data/catalog.json`, under an optional `facts` array.
- Each fact must contain `text`, `source` and `verificationStatus` (`pending`, `verified` or `disputed`). Include `sourceUrl` when available.
- Groq may use only facts marked `verified` as factual claims. Pending or disputed material is never presented as established fact.
- Creative suggestions are not facts and must never be used as proof of genre, sound, lyrics, recording details or backstory.
- A missing `facts` array is normal. Use the confirmed catalogue fields and artist-approved global facts; do not manufacture a record or backstory.
- Lyrics must have an explicit source and rights basis. Never scrape, reconstruct or invent lyrics.
- No per-song Markdown files, JSON sidecars, separate knowledge database or parallel song list are permitted.

## 5. Classification boundaries

- `sourceType` describes the catalogue source class, not Radio eligibility. Preserve the recorded value; do not infer or rewrite it from a YouTube URL, artwork host, Apple Music metadata or any other platform listing.
- `youtube` is the song-specific YouTube video URL field. Its presence or absence describes video-link availability only; it does not prove or change the release class.
- `platforms.appleMusic` is separate store-listing metadata, not an automatic source-class override or rights determination. Display it separately if useful, but do not treat it as proof that a `youtube_only` record is misclassified; preserve the artist-confirmed `sourceType`.
- `liveAlbum` is a separate album/collection reference, not a substitute for the song-specific `youtube` URL.
- Licensed releases and YouTube/social-only bonus works may both be selected for Social campaigns. YouTube-only/social-only releases are expected to grow as the artist adds material; they are not exceptional or incomplete entries.
- A record can be campaign-ready with no downloadable audio, no confirmed original release date and no individual YouTube URL yet. Those fields are enriched as evidence becomes available; they are not Social Maker eligibility gates.
- Reels and Shorts are promotional outputs, never song-playback catalogue records.
- This repository's Social Maker does not read or depend on Radio controls, schedules, allowlists or runtime code.
- A song's appearance in Social does not grant a use licence, change ownership, or imply a Radio approval.

## 6. Optional operator campaign switch

- `socialEnabled` is an optional boolean in the same song record in `data/catalog.json`.
- Missing means enabled. `false` means excluded from Social Maker campaigns; the song remains in the master catalogue and can be restored by the operator.
- This switch is Social campaign eligibility only. It does not change ownership, licensing, public-performance permissions or Radio eligibility.
- The operator artwork grid edits this field in the same master JSON. It must never create a second selection list or approval JSON.

## 7. Artwork and accessibility

- Every record should carry the best verified cover-art URL available. Missing or broken artwork must be reported; do not silently substitute a different song's cover.
- The artwork grid must show the cover and exact complete title together.
- Every cover selection must also be keyboard operable, screen-reader named with the song title, and mirrored by an accessible text selection/search path.
- New catalogue records automatically appear in the grid because the grid reads `data/catalog.json`.

## 8. Data protection and change control

- Before any catalogue edit, record the current count, ID set and file hash in the change evidence.
- A change must preserve every unaffected record byte-for-byte where practical.
- No bulk title matching, fuzzy merging, silent URL rewriting or automatic rights inference.
- Conflicts remain explicit and unresolved until the artist confirms them.
- The Social repository is the independent authority after the migration is accepted. Legacy repositories are migration evidence only, never runtime dependencies.

## 9. Current migration baseline

Imported from the prior canonical catalogue as a one-time migration snapshot:

- One-time migration provenance: the initial snapshot was imported from `agent-anna/home/strayd/core-catalog.json`, branch `main`. This is historical provenance only; the Social app and Groq do not read or depend on that repository.
- Reconciled records: 125 stable IDs, with no duplicate IDs or duplicate exact titles.
- Reconciliation sources: 124 records from the prior core catalogue and 122 records from the legacy platform catalogue; 121 IDs are shared, three core-only IDs (123-125) are retained, and one legacy-only ID (121) is now retained separately.
- ID-121, **Anti Pop Rock (Invitation Only)**, remains distinct from ID-114, **Anti Pop Rocks (Invitation Only)**. Their Apple Music track IDs, collection IDs, artwork and release dates differ. Do not merge these versions.
- Apple Music metadata from the legacy source is preserved under `platforms.appleMusic` for all 101 records with a populated Apple Music listing. Null Spotify/YouTube platform placeholders are not copied.
- All 125 records have artwork references. All 74 legacy artist-store artwork paths match files in the artist repository; 51 other records use external HTTPS artwork references. Live HTTP availability is not yet confirmed.
- ID-121 is classified as `licensed` under the artist's standing confirmation that the catalogue is licensed/artist-owned; its promo status remains `unqueued`. No Radio eligibility is inferred.
- No downloadable master URL is required for Social Maker. The current `audio` fields are null; this is normal for a campaign-production platform. Apple Music preview URLs remain platform previews and are not treated as master downloads.
- Seven original release dates are currently unresolved. This is an enrichment queue, not a defect or campaign blocker. Research iTunes/Apple Music and the artist's official social/video release history; ask the artist when the date is needed and cannot be verified.
- Four `youtube_only` records currently lack an individual top-level `youtube` URL. YouTube-only releases are an expected and growing category. Keep them selectable; add the exact link when found or supplied. A shared `liveAlbum` URL must not be misrepresented as an individual song video.
- Three `official-release` records have exact YouTube URLs in the master JSON.
- This catalogue is maintained and expanded monthly. The 125-record count is only the current snapshot, not a completeness target or cap. New artist-approved songs, YouTube/social releases and live recordings are added to this same JSON under the one-catalogue rules. The public 150+ positioning is governed separately by the artist-approved Social Media Bible.

Legacy URLs and unresolved source references remain explicit; never invent or silently rewrite them.
