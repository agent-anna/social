# STRAYD Social Maker

Independent, accessible Social campaign studio. This repository owns the application, shared operating Bibles, one master catalogue JSON, the songbook presentation, editorial evidence pages, voice catalogue and Groq workflow.

## The simple architecture

- **One master catalogue:** root `catalog.json` is the only source of truth for every recording and all structured song data.
- **One Songbook:** `songbook.html` reads `catalog.json` directly. Artwork, titles, IDs, dates, source types and platform destinations are rendered from each exact record. It does not maintain a duplicate song list.
- **Individual editorial pages:** `songs/<stable-id>.md` hold song-specific verified facts, artist-approved context and radio evidence. They are not a second catalogue and must not override JSON-owned fields.
- **Two shared rule Bibles:** `bible/SOCIAL-BIBLE.md` defines campaign, platform, press, voice, rights and identity laws. `bible/SONGS-BIBLE.md` defines catalogue, songbook and evidence laws.
- **One campaign selection:** Social Maker uses the chosen stable ID. A SINGLE OF THE DAY campaign must contain only that recording's data, not the whole catalogue.

## Useful links

- [Social Maker](https://agent-anna.github.io/social/)
- [Songbook](https://agent-anna.github.io/social/songbook.html)
- [Advanced Admin](https://agent-anna.github.io/social/operator-admin.html)
- [Master catalogue JSON](catalog.json)
- [Social Media Bible](bible/SOCIAL-BIBLE.md)
- [Songbook and catalogue laws](bible/SONGS-BIBLE.md)
- [GitBook song index](SUMMARY.md)

## Catalogue maintenance

Add and edit structured song information in `catalog.json` only. The Songbook reads the JSON directly, so artwork and metadata changes propagate on refresh. Preserve stable IDs and keep different recordings, demos, mixes and live versions distinct. Add editorial facts and sourced radio evidence to the matching song page; do not duplicate artwork, titles or destination URLs as independently maintained facts.

The current JSON count is the number of records actually present in the repository, not a claim that the artist's complete 150+ catalogue has been reconciled. Preserve the existing records and IDs while completing that reconciliation.

## Social Maker

- Artwork and exact titles load from the master JSON.
- The operator chooses one recording before campaign configuration.
- Seven platform outputs, SINGLE OF THE DAY press release and DJ introduction are produced as drafts.
- The Social Media Bible supplies the campaign laws and platform-specific standards.
- Song-specific editorial evidence belongs to the selected record only.
- TEST VOICE auditions in the browser. MP3 export is a separate, optional, user-initiated action.
- Offline starter drafts remain available when Groq is unavailable.
- Human review and manual publishing only.

## Advanced Admin

The separate admin edits the master catalogue and Social eligibility in the same `catalog.json`, and edits the selected song's editorial/evidence page. Social eligibility is not a rights decision and does not delete catalogue records.

## Groq and tests

Groq is manual-only and must never run because of a code push or schedule. Contract tests validate the repository without calling Groq. A passing test does not generate campaign copy or publish content.
