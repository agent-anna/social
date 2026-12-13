# SONGS BIBLE - CATALOGUE AUTHORITY

**Authority:** this document governs the structure, maintenance and factual integrity of the Social repository's one master catalogue and its additive song-knowledge records.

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
| `sourceType` | `licensed`, `youtube_only` or `official-release`; do not infer. |
| `promoStatus` | Existing workflow state; never treat as proof of rights or Radio eligibility. |
| `releaseDate` | Original release date or empty string when unknown. Never replace it with campaign date. |
| `art` | Original artwork URL or null. Do not substitute generic artwork as the catalogue value. |
| `audio` | Downloadable artist master URL or null. A streaming preview is not a downloadable master. |
| `portal` | Artist destination or null. |
| `youtube` | Exact official/social video URL or null. Do not infer approval from a URL alone. |
| `isrc`, `iswc` | Exact identifiers or empty strings when not supplied. |
| `doc`, `liveAlbum` | Verified source reference or null. |

The current migration baseline is 124 structured records. That is an operational record count, not the public catalogue-scale claim. Public campaign wording remains governed by the Social Media Bible and the artist-approved recurring headline. Do not claim that this JSON contains all 150+ works until reconciliation proves it.

## 3. Adding a song - one operation

1. Confirm the work is a distinct artist-approved catalogue entry. Search by exact title and existing stable ID before adding.
2. Assign the next unused stable ID. Never reuse an ID, even for a different version.
3. Add one complete record to `data/catalog.json` using `data/catalog.schema.json`.
4. Keep exact title punctuation and version wording. Preserve all existing metadata.
5. Add artwork and source links only when the exact destination is known. Unknown values remain null or empty as defined above.
6. Add additive research, lyrics or history only in `data/song-knowledge/<stable-id>.json`, using `data/song-record.schema.json`. Do not copy catalogue fields into that record.
7. Run the catalogue validator and no-loss tests. Confirm record count, unique IDs, required fields, artwork and exact title preservation.
8. Commit the JSON and any verified knowledge record together. Do not maintain a separate app list.

## 4. Song knowledge and evidence

- Song knowledge is additive and keyed by stable ID. It is not a parallel song catalogue.
- Every factual research entry must include a source/provenance and one status: `pending`, `verified` or `disputed`.
- Groq may use only `verified` entries as factual claims. Pending or disputed material is never presented as established fact.
- Discovery suggestions (themes, moods, genres, keywords and editorial angles) are creative prompts, not proof.
- A missing knowledge record is normal. The app displays a clear empty state; do not manufacture a record or backstory.
- Lyrics must have an explicit source and rights basis. Never scrape, reconstruct or invent lyrics.

## 5. Classification boundaries

- `sourceType` describes the catalogue source class, not Radio eligibility.
- Licensed releases and YouTube/social-only bonus works may both be selected for Social campaigns.
- Reels and Shorts are promotional outputs, never song-playback catalogue records.
- This repository's Social Maker does not read or depend on Radio controls, schedules, allowlists or runtime code.
- A song's appearance in Social does not grant a use licence, change ownership, or imply a Radio approval.

## 6. Artwork and accessibility

- Every record should carry the best verified cover-art URL available. Missing or broken artwork must be reported; do not silently substitute a different song's cover.
- The artwork grid must show the cover and exact complete title together.
- Every cover selection must also be keyboard operable, screen-reader named with the song title, and mirrored by an accessible text selection/search path.
- New catalogue records automatically appear in the grid because the grid reads `data/catalog.json`.

## 7. Data protection and change control

- Before any catalogue edit, record the current count, ID set and file hash in the change evidence.
- A change must preserve every unaffected record byte-for-byte where practical.
- No bulk title matching, fuzzy merging, silent URL rewriting or automatic rights inference.
- Conflicts remain explicit and unresolved until the artist confirms them.
- The Social repository is the independent authority after the migration is accepted. Legacy repositories are migration evidence only, never runtime dependencies.

## 8. Current migration baseline

Imported from the prior canonical catalogue as a one-time migration snapshot:

- Source: `agent-anna/home/strayd/core-catalog.json`, branch `main`.
- Imported records: 124.
- Stable IDs: 124 unique; no duplicate IDs found.
- Duplicate exact titles: none found in this snapshot.
- Artwork fields: populated on all 124 records; URLs require a separate live-availability audit.
- The snapshot preserves source fields as imported. Legacy URLs and unresolved audio paths are not silently rewritten or represented as verified downloads.

This baseline must be reconciled against the broader 150+ artist catalogue before claiming completeness.
