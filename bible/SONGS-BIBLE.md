# SONGBOOK AND CATALOGUE DATA LAW

**Authority:** root `catalog.json` is the single source of truth for catalogue identity and structured song information. This file defines how the Social Songbook and Social Maker consume it.

## 1. One master record, many automatic views

- `catalog.json` is the only master catalogue. Never create a second song JSON, shadow catalogue, copied list, or manually maintained artwork register.
- Each distinct recording/version has its own permanent stable ID. Demos, alternate mixes, live recordings, official releases and YouTube-only material remain separate records when they are distinct recordings.
- The master JSON owns each record's ID, exact title, artist, artwork URL, source classification, release date, identifiers, platform destinations, video destinations, Social eligibility and any other structured metadata.
- The Songbook is a presentation of the master JSON, not another database. Artwork, title, identifiers and links must be read from the matching JSON record. Do not retype or hard-code song-specific values in the Songbook interface.
- A change to a record in `catalog.json` must appear automatically in the Songbook and Social Maker after refresh. No separate artwork edit, title edit or page-by-page copy operation is permitted for structured catalogue fields.
- Songbook selection resolves one stable ID and displays that recording's own artwork and information. A selected song's page must never show another recording's details.
- Individual Markdown pages are editorial/evidence extensions for GitBook: artist-approved story context, verified song facts and song-specific radio evidence. They are not a second source for title, artwork, identifiers or destination URLs. Where a Markdown page displays structured fields, those fields are generated from or resolved against the matching JSON record.
- The GitBook index is navigation only. It must not become a second catalogue.

## 2. Social Maker selection law

- Social Maker loads the master JSON and shared operating Bibles.
- The operator selects exactly one recording by stable ID.
- The campaign brief, artwork, song facts, links and evidence must resolve against that one selected record only.
- Never send the full catalogue or all song pages as the content context for a SINGLE OF THE DAY campaign. The catalogue is a selector; it is not the campaign brief.
- When the selected record changes, discard the previous song's campaign context and load only the newly selected record's editorial/evidence page.
- No song may be substituted because its title looks similar. Preserve distinct recording IDs, including ID-121 Anti Pop Rock (Invitation Only) and ID-114 Anti Pop Rocks (Invitation Only).

## 3. Editorial evidence

Each song's editorial page may contain:
- Verified song facts, each with source and HTTPS evidence URL.
- Song-specific radio play history, with exact date, station, country, programme, presenter and evidence status.
- Artist-approved editorial notes.

Use `[verified]`, `[pending]`, `[disputed]` or `[none]` accurately. Unknown facts remain unknown. A station play is not an endorsement, chart position, audience figure or grant of rights.

## 4. Catalogue maintenance

1. Add or edit structured catalogue fields in root `catalog.json` only.
2. Preserve every existing stable ID. Never renumber, recycle, merge or silently delete a recording.
3. Preserve the artist-confirmed `sourceType`; never infer it from a URL.
4. Add new records with a unique ID and the verified fields available. Missing information remains empty or null; do not invent it.
5. Keep `total` equal to the actual number of records.
6. Update song-specific editorial evidence in the corresponding page without duplicating JSON-owned fields.
7. Validate IDs, exact titles, artwork URLs and page associations before committing.
8. All catalogue additions and edits remain in this Social repository. Do not introduce a Home or Radio dependency.

## 5. Artwork and links

- Use the artwork URL on the selected JSON record. Prefer its high-resolution platform artwork when that field is present and verified; otherwise use the record's primary `art` URL.
- Never guess artwork URLs or replace one recording's cover with another's.
- Render a clear accessible fallback if an artwork URL fails. Announce the failure rather than silently showing unrelated artwork.
- Keep all official destination links attached to the exact song record. A link is a destination, not proof of an editorial claim.

## 6. Rights and campaign boundaries

- Social Maker creates drafts only. Human review and manual publishing remain mandatory.
- All artist-owned/licensed rights statements must follow the approved Social Media Bible. Never describe catalogue material as royalty-free or free-use.
- A radio play does not grant music, advertising, sync, sublicensing, commercial, AI-training or other usage rights.
- YouTube-only, social-only, live and other artist-approved materials may remain selectable. Social selection does not require a downloadable master, release date or YouTube URL.

