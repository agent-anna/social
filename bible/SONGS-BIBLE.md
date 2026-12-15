# SONG PAGE BIBLE - RULES FOR INDIVIDUAL CATALOGUE PAGES

**Authority:** root `catalog.json` is the single source of truth for structured catalogue information. This Bible defines the evidence and presentation rules for songbook pages and selected-song editorial records. Each record is matched by immutable stable ID.

## Controlling JSON-first Songbook architecture

The following rules govern the live Songbook and Social Maker and supersede any older wording below that could imply duplicated structured song data:

- One master `catalog.json` owns each recording's exact title, stable ID, artist, artwork URL, release/store destinations, source classification, identifiers and Social eligibility.
- The Songbook reads those fields directly from the matching JSON record. Artwork and structured metadata must never be separately retyped or maintained in individual pages. A JSON change propagates to the Songbook and Maker on refresh.
- Individual `songs/<stable-id>.md` pages are editorial/evidence extensions: verified facts, artist-approved story context and song-specific radio history. They do not own or override JSON fields.
- The Maker loads the master JSON and shared operating Bibles, then loads only the selected recording's editorial page. A SINGLE OF THE DAY campaign receives only that one selected recording's context, never all song pages or the full catalogue.
- The Songbook selector may browse the complete catalogue, but opening a record resolves that record's own ID, artwork and information. Similar titles and alternate recordings are never merged.
- A songbook page is a presentation of master data, not a second database. The GitBook index is navigation, not another catalogue.

## 1. The two-source contract

- `catalog.json` is the one and only JSON catalogue. It owns song identity, stable ID, exact title, artwork URL, source classification, release/store destinations and Social eligibility.
- Each catalogue record's individual Markdown page in `songs/` is its editorial/evidence extension. It owns song-specific verified facts, artist-approved story context, and verified radio-play history, but not structured catalogue fields.
- The stable ID is the link between a JSON catalogue record and its individual Markdown page. The exact title on that page must match the JSON title.
- This rules file is not a second catalogue: it does not replace, reorder, classify, enable, remove or redefine song records. Individual song pages contain the evidence.
- Social Maker and Groq load the root JSON and both shared rule Bibles from this Social repository. They read only the individual Markdown page named by the selected record's `doc` field.
- Each catalogue record has one individual editorial Markdown page in `songs/`, referenced by its `doc` field in `catalog.json`. These pages feed GitBook but do not duplicate JSON-owned artwork, title or destination data. Do not create per-song JSON or a competing catalogue.

## 2. One entry for every song

Each catalogue song must have exactly one Markdown page in `songs/`. That page must contain exactly one heading in the form:

`### SONG: <unique stable ID> | Exact artist-approved title`

The heading ID must exist once in `catalog.json`; its title must match the JSON title exactly. The automated contract test rejects missing, duplicate, orphaned or mismatched pages.

Each individual song page contains these subsections:

- **Verified song facts:** factual claims about the song, with source and verification status.
- **Radio play history:** song-specific radio plays only. A station playing the artist or a different song does not count.
- **Artist-approved editorial notes:** context and story material supplied or approved by the artist, with evidence where it is externally verifiable.

An empty subsection is explicitly marked `[none]`. This means no verified information is recorded on that song page; it does not claim that the event never happened.

## 3. Evidence format - append, never guess

### Verified song fact

One bullet per fact:

`- [verified] | concise fact | source name / evidence description | https://source-url`

A `[verified]` fact must have a traceable source and a working source URL. Use `[pending]` when evidence is incomplete. Use `[disputed]` when sources conflict. Only verified facts may be presented as established facts in campaigns.

### Radio play

One bullet per confirmed play:

`- [verified] | YYYY-MM-DD | station | country | programme/show | presenter/DJ or unknown | https://source-url | optional precise note`

Use the actual broadcast date, not the date someone entered the record. Keep station, country, programme and presenter exact. Each verified entry needs a source URL that supports the play. Use `[pending]` while awaiting evidence and `[disputed]` when records conflict. Do not invent a station, country, date, show, presenter, number of plays or audience.

Where a station confirms multiple plays but supplies no individual dates, record the confirmed period and number exactly in the note, mark it pending until the source is clear, and do not convert it into dated individual plays.

### Artist-approved editorial note

One bullet per note:

`- [verified] | approved wording | artist confirmation / source | source URL or "artist supplied"`

A statement directly supplied by the artist may identify the artist as its source. Lyrics, recording details, instruments, collaborators, genre and backstory remain unknown unless specifically confirmed.

## 4. How Social uses new radio history

- The selected song's verified radio entries are read from that song's individual Markdown page at campaign-generation time.
- Verified plays may inform the song's TikTok, Instagram, X, Facebook, Reels, Shorts, YouTube and SINGLE OF THE DAY press story where the detail is editorially relevant.
- A radio play is song-specific evidence, not automatic permission, endorsement, chart status, playlist placement or proof of audience size.
- Count only the entries or totals explicitly supported by their evidence. Do not inflate one play into multiple spins or one station into multiple stations.
- Pending and disputed entries are not factual campaign claims. They may be flagged for operator review, never published as established fact.
- Updating this selected song's individual Markdown page is sufficient. The next Social Maker load and the next manually launched Groq campaign read the revised entry; no second database, Home repository, Radio repository or code edit is required.
- A new fact must be committed in this Social repository before generation. Social does not silently poll, scrape or depend on Radio.

## 5. Catalogue maintenance and expansion

1. Add or update song identity and structured catalogue metadata only in root `catalog.json`.
2. Give each new song one permanent unique stable ID in an artist-specific namespace. Never recycle or renumber an ID. Existing STRAYD IDs remain unchanged; future artists use their own stable ID namespace.
3. Create the editorial/evidence page for the stable ID and add its path to the JSON `doc` field and `SUMMARY.md`. The Songbook obtains title, artwork and structured details directly from JSON; do not copy them into a separately maintained record.
4. Keep existing records and history. Append new evidence; do not silently overwrite or delete earlier plays.
5. Before committing, confirm every JSON record points to exactly one page and the page IDs/titles match the catalogue exactly.
6. The same structure supports the first artist and future multi-artist catalogues. The artist identity comes from the song record when supplied, otherwise from the catalogue default. Stable IDs remain globally unique within this Social catalogue.
7. A new artist or song never authorizes copying data from another repository. Import only supplied or verified source information into this Social repository.

## 6. Boundaries

### Optional operator campaign switch

- Catalogue artwork and public destination URLs stay in `catalog.json`; this Bible records evidence and editorial knowledge, not duplicated catalogue fields.
- Social eligibility is the `socialEnabled` flag in `catalog.json`. It is not Radio eligibility or a rights decision.
- A radio play does not grant music, advertising, sync, sublicensing, commercial, AI-training or other usage rights.
- Social Maker creates drafts only. Nothing is automatically published.
- Never infer genre, instruments, lyrics, mood, production, recording location, collaborators, events or reception from a title or URL.
- Keep unknown information unknown. Human evidence review remains mandatory.

---



### Additional catalogue maintenance laws

- This is a living artist catalogue with individual Markdown records, not a frozen release snapshot. Additions and edits are expected every month.
- YouTube-only, social-only, live recordings and other artist-approved material are normal selectable records. Social does not require, fetch, host or download song masters.
- Social campaigns do not require a downloadable master, release date or YouTube URL as a condition of Social selection. Missing information stays unknown and never blocks a campaign by itself.
- Research iTunes/Apple Music and the artist's official social/video posts when verifying original release dates or song-specific public facts. Record evidence and do not guess.
- New artist-approved source categories remain selectable. Recommended sourceType examples include `licensed`, `youtube_only`, `official-release`, `social_only`, `live_recording` and `artist_material`. Preserve existing values.
- do not infer or rewrite it from a YouTube URL, artwork URL or store listing; preserve the artist-confirmed `sourceType` exactly unless the artist approves a change.
- ID-121, **Anti Pop Rock (Invitation Only)**, remains distinct from ID-114, **Anti Pop Rocks (Invitation Only)**. Their Apple Music track IDs, collection IDs, artwork and release dates differ. Never merge these works.
- The operator catalogue page changes only the `socialEnabled` flag in `catalog.json`. Missing means enabled; false excludes the song from Social campaigns without deleting it or changing Radio eligibility.

## Official release audit - duration verification required

The current Social catalogue is an incomplete 125-record operational snapshot. Absence from that JSON does not mean a track is unofficial.

- **A Soul on Sukhumvit** is confirmed as an official Martin Strayd single. MusicBrainz lists an official digital single release and links the exact Apple Music, Spotify and YouTube destinations. Apple Music describes the single as one track with a displayed duration of 1 minute. That rounded storefront display does not establish the exact seconds, so it is not enough to decide whether the track passes the strict Social selection minimum of greater than 1:10. Do not call it eligible or duration-excluded until the exact recording duration is checked. It must remain documented as an official release under duration review - never as an unknown or unmatched song.
  - MusicBrainz release record: https://musicbrainz.org/release-group/d4d30161-cdd7-425c-a395-0f492d361307
  - Apple Music: https://music.apple.com/us/album/a-soul-on-sukhumvit-single/1842501722
  - Spotify: https://open.spotify.com/track/6lF6CBmmo4Bj7UCuNm6BUV
  - YouTube: https://www.youtube.com/watch?v=YPp0q1n4n5M
  - Apple Music displayed duration: 1 minute (rounded storefront display; exact seconds not independently established here). Social eligibility: pending exact duration check.
- [pending] | Jul 3 (year not supplied) | RRI Pro 4 Denpasar (Denpasar, Indonesia) | programme/show not supplied | presenter/DJ not supplied | artist-supplied Airplay Radio dashboard record; source URL not supplied | track: A Soul on Sukhumvit | official release identified; Social duration exclusion pending exact seconds

## 7. Individual song pages and GitBook

- Every master catalogue record has one editorial Markdown page in `songs/`, referenced by its `doc` field in root `catalog.json`.
- Each editorial page is matched to the exact stable ID and title and contains verified song facts, song-specific radio-play history and artist-approved editorial notes. Structured title, artwork and destination fields remain JSON-owned.
- The individual page is the source of song-specific editorial evidence. The JSON remains the single source of structured catalogue information. Do not duplicate song facts in a second all-songs file.
- `SUMMARY.md` is the GitBook navigation index and links to every individual song page.
- Social Maker and Groq read only the selected record's `doc` page. They must not download or send every song page as a campaign context. This policy file and the Social Media Bible remain the shared operating rules.
- Advanced Admin edits the selected song's own Markdown page and saves it to the same path.

