# SONGS BIBLE - LIVING CATALOGUE KNOWLEDGE AND RADIO HISTORY

**Compatibility ledger:** the canonical song-by-song evidence records now live as individual linked pages in `bible/songs/`, matched by immutable stable ID and referenced by each `catalog.json` record's `doc` field. This aggregate file is retained as a synchronized index/compatibility ledger for the Maker's offline starter drafts and existing validation.

## 1. The two-source contract

- `catalog.json` is the one and only JSON catalogue. It owns song identity, stable ID, exact title, artwork URL, canonical per-song Bible page (`doc`), source classification, release/store destinations and Social eligibility.
- This Songs Bible is the one and only song-by-song editorial knowledge record. It owns song-specific verified facts, artist-approved story context, and verified radio-play history.
- The stable ID is the link between a JSON catalogue record and this Bible entry. The title must match exactly.
- The Songs Bible is not a second catalogue: it does not replace, reorder, classify, enable, remove or redefine song records. It contains one evidence entry per catalogue ID.
- Social Maker and Groq must load both Bibles and the root JSON from this Social repository. For a selected song, they must read the matching Songs Bible entry by stable ID.
- The canonical song-by-song Bible is the multi-page `bible/songs/` folder: exactly one Markdown evidence page per catalogue record, linked by that record's `doc` field. `bible/SONGS-INDEX.md` is the human-readable index. `bible/SONGS-BIBLE.md` is the synchronized aggregate compatibility ledger, not a competing source. Do not create per-song JSON, another song list, a radio database, or a second knowledge store.

## 2. One entry for every song

Each individual page in `bible/songs/` must have exactly one heading in the form:

`### SONG: <unique stable ID> | Exact artist-approved title`

The heading ID must exist once in `catalog.json`; its title must match the JSON title exactly. The automated contract test rejects missing, duplicate, orphaned or mismatched entries.

Each entry contains these subsections:

- **Verified song facts:** factual claims about the song, with source and verification status.
- **Radio play history:** song-specific radio plays only. A station playing the artist or a different song does not count.
- **Artist-approved editorial notes:** context and story material supplied or approved by the artist, with evidence where it is externally verifiable.

An empty subsection is explicitly marked `[none]`. This means no verified entry is recorded in this Social Bible; it does not claim that the event never happened.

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

- The selected song's verified radio entries are read from this Bible at campaign-generation time.
- Verified plays may inform the song's TikTok, Instagram, X, Facebook, Reels, Shorts, YouTube and SINGLE OF THE DAY press story where the detail is editorially relevant.
- A radio play is song-specific evidence, not automatic permission, endorsement, chart status, playlist placement or proof of audience size.
- Count only the entries or totals explicitly supported by their evidence. Do not inflate one play into multiple spins or one station into multiple stations.
- Pending and disputed entries are not factual campaign claims. They may be flagged for operator review, never published as established fact.
- Updating this selected song's entry in this Bible is sufficient. The next Social Maker load and the next manually launched Groq campaign read the revised entry; no second database, Home repository, Radio repository or code edit is required.
- A new fact must be committed in this Social repository before generation. Social does not silently poll, scrape or depend on Radio.

## 5. Catalogue maintenance and expansion

1. Add or update song identity and structured catalogue metadata only in root `catalog.json`.
2. Give each new song one permanent unique stable ID in an artist-specific namespace. Never recycle or renumber an ID. Existing STRAYD IDs remain unchanged; future artists use their own stable ID namespace.
3. Add the matching `SONG:` entry here using that ID and exact title. Start with `[none]` where there are no verified facts, plays or artist-approved notes.
4. Keep existing records and history. Append new evidence; do not silently overwrite or delete earlier plays.
5. Before committing, confirm `catalog.json`, the `bible/songs/` pages, `bible/SONGS-INDEX.md` and the aggregate compatibility ledger contain exactly the same set of IDs and exact titles.
6. The same structure supports the first artist and future multi-artist catalogues. The artist identity comes from the song record when supplied, otherwise from the catalogue default. Stable IDs remain globally unique within this Social catalogue.
7. A new artist or song never authorizes copying data from another repository. Import only supplied or verified source information into this Social repository.

## 6. Boundaries

### Optional operator campaign switch

- Catalogue artwork and public destination URLs stay in `catalog.json`. Each individual song page repeats the relevant artwork and direct store links for fast human access; `catalog.json` remains the machine-readable source of truth.
- Social eligibility is the `socialEnabled` flag in `catalog.json`. It is not Radio eligibility or a rights decision.
- A radio play does not grant music, advertising, sync, sublicensing, commercial, AI-training or other usage rights.
- Social Maker creates drafts only. Nothing is automatically published.
- Never infer genre, instruments, lyrics, mood, production, recording location, collaborators, events or reception from a title or URL.
- Keep unknown information unknown. Human evidence review remains mandatory.

---



### Additional catalogue maintenance laws

- This is a living artist catalogue, not a frozen release snapshot. Additions and edits are expected every month.
- YouTube-only, social-only, live recordings and other artist-approved material are normal selectable records. Social does not require, fetch, host or download song masters.
- Social campaigns do not require a downloadable master, release date or YouTube URL as a condition of Social selection. Missing information stays unknown and never blocks a campaign by itself.
- Research iTunes/Apple Music and the artist's official social/video posts when verifying original release dates or song-specific public facts. Record evidence and do not guess.
- New artist-approved source categories remain selectable. Recommended sourceType examples include `licensed`, `youtube_only`, `official-release`, `social_only`, `live_recording` and `artist_material`. Preserve existing values.
- do not infer or rewrite it from a YouTube URL, artwork URL or store listing; preserve the artist-confirmed `sourceType` exactly unless the artist approves a change.
- ID-121, **Anti Pop Rock (Invitation Only)**, remains distinct from ID-114, **Anti Pop Rocks (Invitation Only)**. Their Apple Music track IDs, collection IDs, artwork and release dates differ. Never merge these works.
- The operator catalogue page changes only the `socialEnabled` flag in `catalog.json`. Missing means enabled; false excludes the song from Social campaigns without deleting it or changing Radio eligibility.

## Song-by-song catalogue entries

The entries below are keyed to the matching stable IDs in the one root JSON. They are deliberately present even when no song-specific evidence has yet been entered.

## Incoming Airplay Radio records - catalogue match required

These artist-supplied records are preserved here because the track is not present in the current 125-song Social catalogue. Do not discard or silently attach them to another song.

- [pending] | Jul 3 (year not supplied) | RRI Pro 4 Denpasar (Denpasar, Indonesia) | programme/show not supplied | presenter/DJ not supplied | artist-supplied Airplay Radio dashboard record; source URL not supplied | track: A Soul on Sukhumvit | catalogue match required

### SONG: STRAYD-ID-001 | ADHD I Can Do That (Travillen Disorder)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-001`
- Exact catalogue title: ADHD I Can Do That (Travillen Disorder)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Adhd I Can Do That (Travillen Disorder).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/adhd-i-can-do-that-travillen-disorder/1863323315?i=1863323317&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-002 | Always Hard (Backstage Knee Pads)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-002`
- Exact catalogue title: Always Hard (Backstage Knee Pads)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Always Hard (Backstage Knee Pads).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-003 | Andaman Escape

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-003`
- Exact catalogue title: Andaman Escape
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Andaman Escape.png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/andaman-escape/1857927538?i=1857927848&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-004 | Angelic Gorilla (Fantasy Mix)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-004`
- Exact catalogue title: Angelic Gorilla (Fantasy Mix)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Angelic Gorilla (Fantasy Mix).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/angelic-gorilla-fantasy-mix/1855404889?i=1855404892&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-005 | Bad Habits (I Found Nun)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-005`
- Exact catalogue title: Bad Habits (I Found Nun)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Bad Habits (I Found Nun).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/bad-habits-i-found-nun/1863489548?i=1863489554&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-006 | Bloody Mary (Cool Hot Hot Shots)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-006`
- Exact catalogue title: Bloody Mary (Cool Hot Hot Shots)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Bloody Mary (Cool Hot Hot Shots).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-007 | Christmas Song (Yadda Ho Ho)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-007`
- Exact catalogue title: Christmas Song (Yadda Ho Ho)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Christmas Song (Yadda Ho Ho).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/christmas-song-yadda-ho-ho/1863478775?i=1863478779&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-008 | Click Bait Love Story (Internet Culture Club MIX)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-008`
- Exact catalogue title: Click Bait Love Story (Internet Culture Club MIX)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Click Bait Love Story (Internet Culture Club MIX).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/click-bait-love-story-internet-culture-club-mix/1875161961?i=1875161974&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-009 | Danny Penniman (Reward Offered)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-009`
- Exact catalogue title: Danny Penniman (Reward Offered)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Danny Penniman (Reward Offered).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/danny-penniman-reward-offered/1895345824?i=6763502802&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-010 | Debbie Diamond (Dudeist)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-010`
- Exact catalogue title: Debbie Diamond (Dudeist)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Debbie Diamond (Dudeist).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/debbie-diamond-dudeist/1858316132?i=1858316138&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-011 | Debbie Diamond (Succeed)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-011`
- Exact catalogue title: Debbie Diamond (Succeed)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Debbie Diamond (Succeed).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/debbie-diamond-succeed/1859061643?i=1859061655&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [pending] | Mar 30 (year not supplied) | Musichitz Looktung Station (Hat Yai, Thailand) | programme/show not supplied | presenter/DJ not supplied | artist-supplied Airplay Radio dashboard record; source URL not supplied | track: Debbie Diamond (Succeed)

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-012 | Dejavu (Crazy)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-012`
- Exact catalogue title: Dejavu (Crazy)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Dejavu (Crazy).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/dejavu-crazy/1860302716?i=1860302717&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-013 | Devils Goin Public (Beelzebub)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-013`
- Exact catalogue title: Devils Goin Public (Beelzebub)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Devils Goin Public (Beelzebub).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/devils-goin-public-beelzebub/1864048460?i=1864048462&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-014 | Down Under (Australian Land)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-014`
- Exact catalogue title: Down Under (Australian Land)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Down Under (Australian Land).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/down-under-australian-land/1864917578?i=1864917585&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-015 | Everybody Knows (It's Illegal)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-015`
- Exact catalogue title: Everybody Knows (It's Illegal)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Everybody Knows (It's Illegal).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/everybody-knows-its-illegal/1863117388?i=1863117389&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-016 | Factory Blues (Regency)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-016`
- Exact catalogue title: Factory Blues (Regency)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Factory Blues (Regency).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-017 | Factory Work (Night Shift)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-017`
- Exact catalogue title: Factory Work (Night Shift)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Factory Work (Night Shift).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-018 | Fall into the Circle (High School)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-018`
- Exact catalogue title: Fall into the Circle (High School)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Fall into the Circle (High School).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/fall-into-the-circle-high-school/1859193104?i=1859193110&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [pending] | Aug 14 (year not supplied) | Radio Ultimito Mix (Ecuador) | programme/show not supplied | presenter/DJ not supplied | artist-supplied Airplay Radio dashboard record; source URL not supplied | track: Fall into the Circle (High School)

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-019 | Favorite Home (Hyatt)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-019`
- Exact catalogue title: Favorite Home (Hyatt)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Favorite Home (Hyatt).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/favorite-home-hyatt/1855790788?i=1855790791&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-020 | Fool for a Good Time (Good to Be Alive)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-020`
- Exact catalogue title: Fool for a Good Time (Good to Be Alive)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Fool for a Good Time (Good to Be Alive).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-021 | Forgot (About You)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-021`
- Exact catalogue title: Forgot (About You)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Forgot (About You).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/forgot-about-you/1855405482?i=1855405485&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-022 | Four People on a Bike (Acoustic Guitar)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-022`
- Exact catalogue title: Four People on a Bike (Acoustic Guitar)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Four People on a Bike (Acoustic Guitar).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/four-people-on-a-bike-acoustic-guitar/1860850021?i=1860850024&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-023 | Golden Shore (Krabi)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-023`
- Exact catalogue title: Golden Shore (Krabi)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Golden Shore (Krabi).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/golden-shore-krabi/1855790322?i=1855790324&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-024 | Great Escape (Hotel Rock)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-024`
- Exact catalogue title: Great Escape (Hotel Rock)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Great Escape (Hotel Rock).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/great-escape-hotel-rock/1857927538?i=1857927551&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-025 | Happy Endings (Buy a Ticket)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-025`
- Exact catalogue title: Happy Endings (Buy a Ticket)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Happy Endings (Buy a Ticket).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/happy-endings-buy-a-ticket/1857927538?i=1857927762&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-026 | Have You Heard the One About (Bank Job)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-026`
- Exact catalogue title: Have You Heard the One About (Bank Job)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Have You Heard the One About (Bank Job).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-027 | Hell Aint a Bad Place

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-027`
- Exact catalogue title: Hell Aint a Bad Place
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Hell Aint a Bad Place.png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/hell-aint-a-bad-place/1863494205?i=1863494208&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-028 | Hit Song Tonight (Good Line Good Hook)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-028`
- Exact catalogue title: Hit Song Tonight (Good Line Good Hook)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Hit Song Tonight (Good Line Good Hook).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/hit-song-tonight-good-line-good-hook/1857927538?i=1857927759&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [pending] | May 21 (year not supplied) | Aligre FM 93.1 (Paris, France) | programme/show not supplied | presenter/DJ not supplied | artist-supplied Airplay Radio dashboard record; source URL not supplied | track: Hit Song Tonight (Good Line Good Hook)

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-029 | How Old Were You

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-029`
- Exact catalogue title: How Old Were You
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - How Old Were You.png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/how-old-were-you/1859391695?i=1859391699&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-030 | How to Write Hit Songs (On My Deck)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-030`
- Exact catalogue title: How to Write Hit Songs (On My Deck)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - How to Write Hit Songs (On My Deck).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-031 | I Can Do That (Didgeridoo)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-031`
- Exact catalogue title: I Can Do That (Didgeridoo)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - I Can Do That (Didgeridoo).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/i-can-do-that-didgeridoo/1863328770?i=1863328779&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-032 | I Had a Good Time (Welcome)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-032`
- Exact catalogue title: I Had a Good Time (Welcome)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - I Had a Good Time (Welcome).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-033 | Invisible Censorship (Ai Agent Predicts New President)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-033`
- Exact catalogue title: Invisible Censorship (Ai Agent Predicts New President)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Invisible Censorship (Ai Agent Predicts New President).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/invisible-censorship-ai-agent-predicts-new-president/1879348936?i=1879348941&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-034 | Japanese Holiday (Rock Roll)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-034`
- Exact catalogue title: Japanese Holiday (Rock Roll)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Japanese Holiday (Rock Roll).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-035 | Jewish Girls Yadda Yadda & Yada (Meshuggeneh)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-035`
- Exact catalogue title: Jewish Girls Yadda Yadda & Yada (Meshuggeneh)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Jewish Girls Yadda Yadda & Yada (Meshuggeneh).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/jewish-girls-yadda-yadda-yada-meshuggeneh/1861433265?i=1861433282&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-036 | Just a Cut (Healing)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-036`
- Exact catalogue title: Just a Cut (Healing)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Just a Cut (Healing).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/just-a-cut-healing/1855404911?i=1855404914&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-037 | Mary Had a Little (Bloody Virgin Mary)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-037`
- Exact catalogue title: Mary Had a Little (Bloody Virgin Mary)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Mary Had a Little (Bloody Virgin Mary).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/mary-had-a-little-bloody-virgin-mary/1861823619?i=1861823630&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-038 | Mile High Club (Guest Pass)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-038`
- Exact catalogue title: Mile High Club (Guest Pass)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Mile High Club (Guest Pass).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/mile-high-club-guest-pass/1857927538?i=1857927546&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-039 | Modern May Day (Stand Up)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-039`
- Exact catalogue title: Modern May Day (Stand Up)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Modern May Day (Stand Up).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-040 | Morning Rain (Aussie True Blue)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-040`
- Exact catalogue title: Morning Rain (Aussie True Blue)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Morning Rain (Aussie True Blue).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/morning-rain-aussie-true-blue/1857927538?i=1857927748&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-041 | Move It (Crazy)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-041`
- Exact catalogue title: Move It (Crazy)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Move It (Crazy).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/move-it-crazy/1860296744?i=1860296749&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-042 | Move It for the Lady

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-042`
- Exact catalogue title: Move It for the Lady
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Move It for the Lady.png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/move-it-for-the-lady/1842501014?i=1842501047&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-043 | No Romance in France (Eiffel Tower Twins)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-043`
- Exact catalogue title: No Romance in France (Eiffel Tower Twins)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - No Romance in France (Eiffel Tower Twins).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/no-romance-in-france-eiffel-tower-twins/1861250817?i=1861250819&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-044 | Old School Rock Star (Over 55)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-044`
- Exact catalogue title: Old School Rock Star (Over 55)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Old School Rock Star (Over 55).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-045 | Once Upon a Rock (Make Believe)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-045`
- Exact catalogue title: Once Upon a Rock (Make Believe)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Once Upon a Rock (Make Believe).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/once-upon-a-rock-make-believe/1857927538?i=1857927563&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-046 | Once Upon a Time

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-046`
- Exact catalogue title: Once Upon a Time
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Once Upon a Time.png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/once-upon-a-time/1714972563?i=1714972570&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-047 | One Two Threesome (Club Dominance MIX)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-047`
- Exact catalogue title: One Two Threesome (Club Dominance MIX)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - One Two Threesome (Club Dominance MIX).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/one-two-threesome-club-dominance-mix/1877541893?i=1877541898&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-048 | Paradise (Thailand)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-048`
- Exact catalogue title: Paradise (Thailand)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Paradise (Thailand).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/paradise-thailand/1863487265?i=1863487276&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-049 | Queen Meets King (Queen of Click Bait Free Drink)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-049`
- Exact catalogue title: Queen Meets King (Queen of Click Bait Free Drink)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Queen Meets King (Queen of Click Bait Free Drink).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/queen-meets-king-queen-of-click-bait-free-drink/1867423570?i=1867423587&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-050 | Queen Meets Millionaire (Monopoly Money)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-050`
- Exact catalogue title: Queen Meets Millionaire (Monopoly Money)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Queen Meets Millionaire (Monopoly Money).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/queen-meets-millionaire-monopoly-money/1867423570?i=1867423746&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-051 | Queen of Clickbait (I Made My First Million Dollars)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-051`
- Exact catalogue title: Queen of Clickbait (I Made My First Million Dollars)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Queen of Clickbait (I Made My First Million Dollars).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/queen-of-clickbait-i-made-my-first-million-dollars/1867128889?i=1867129193&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-052 | Really They Called Me Crazy

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-052`
- Exact catalogue title: Really They Called Me Crazy
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Really They Called Me Crazy.png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/really-they-called-me-crazy/1848326168?i=1848326361&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-053 | Scan Qr Pre Payment (Modern Love Ritual MIX)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-053`
- Exact catalogue title: Scan Qr Pre Payment (Modern Love Ritual MIX)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Scan Qr Pre Payment (Modern Love Ritual MIX).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-054 | Sex Education (Bangkok Crazy)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-054`
- Exact catalogue title: Sex Education (Bangkok Crazy)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Sex Education (Bangkok Crazy).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-055 | Sex with Everyone (Crazy Bitch)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-055`
- Exact catalogue title: Sex with Everyone (Crazy Bitch)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Sex with Everyone (Crazy Bitch).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-056 | Sex with Everyone (Sex Sex Sex)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-056`
- Exact catalogue title: Sex with Everyone (Sex Sex Sex)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Sex with Everyone (Sex Sex Sex).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-057 | Smile High Club Mix (Free Ride)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-057`
- Exact catalogue title: Smile High Club Mix (Free Ride)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Smile High Club Mix (Free Ride).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/smile-high-club-mix-free-ride/1857927538?i=1857927841&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-058 | The End (Addiction)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-058`
- Exact catalogue title: The End (Addiction)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - The End (Addiction).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/the-end-addiction/1855878402?i=1855878407&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-059 | They Called Me Crazy (Blues Version)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-059`
- Exact catalogue title: They Called Me Crazy (Blues Version)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - They Called Me Crazy (Blues Version).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/they-called-me-crazy-blues-version/1856123585?i=1856123587&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-060 | Threesome Secrets (Ménage À Trois MIX)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-060`
- Exact catalogue title: Threesome Secrets (Ménage À Trois MIX)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Threesome Secrets (Ménage À Trois MIX).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-061 | Tropical Island (Monkey)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-061`
- Exact catalogue title: Tropical Island (Monkey)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Tropical Island (Monkey).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/tropical-island-monkey/1858600500?i=1858600501&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-062 | Tropical Island

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-062`
- Exact catalogue title: Tropical Island
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Tropical Island.png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/tropical-island/1859391794?i=1859391795&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-063 | Tuk Tuk Secret Spice (Muay Thailand)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-063`
- Exact catalogue title: Tuk Tuk Secret Spice (Muay Thailand)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Tuk Tuk Secret Spice (Muay Thailand).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/tuk-tuk-secret-spice-muay-thailand/1862495633?i=1862495714&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-064 | Two Best Friends

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-064`
- Exact catalogue title: Two Best Friends
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Two Best Friends.png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/two-best-friends/6768087003?i=6768087007&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-065 | Untimely Overdose

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-065`
- Exact catalogue title: Untimely Overdose
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Untimely Overdose.png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-066 | Vegan Millionaire (Cool Hot Sauce)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-066`
- Exact catalogue title: Vegan Millionaire (Cool Hot Sauce)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Vegan Millionaire (Cool Hot Sauce).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/vegan-millionaire-cool-hot-sauce/1861633584?i=1861633588&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-067 | Vegan Millionaire (Crypto)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-067`
- Exact catalogue title: Vegan Millionaire (Crypto)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Vegan Millionaire (Crypto).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/vegan-millionaire-crypto/1860474509?i=1860474510&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-068 | Who Killed Fun (Pay the Rent)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-068`
- Exact catalogue title: Who Killed Fun (Pay the Rent)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Who Killed Fun (Pay the Rent).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-069 | Wonderful Day (Everyday)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-069`
- Exact catalogue title: Wonderful Day (Everyday)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Wonderful Day (Everyday).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/wonderful-day-everyday/1857577414?i=1857577415&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-070 | X Rated Algorithm (Drunken Disco Money)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-070`
- Exact catalogue title: X Rated Algorithm (Drunken Disco Money)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - X Rated Algorithm (Drunken Disco Money).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/x-rated-algorithm-drunken-disco-money/1865391149?i=1865391152&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-071 | You Know Me (Sunset Blues)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-071`
- Exact catalogue title: You Know Me (Sunset Blues)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - You Know Me (Sunset Blues).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/you-know-me-sunset-blues/1855103113?i=1855103115&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-072 | You Know What (Blues Version)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-072`
- Exact catalogue title: You Know What (Blues Version)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - You Know What (Blues Version).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-073 | Young and Dumb (Search Engine)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-073`
- Exact catalogue title: Young and Dumb (Search Engine)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Young and Dumb (Search Engine).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-074 | Zulu Dancers Like Me (You're Too Much)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-074`
- Exact catalogue title: Zulu Dancers Like Me (You're Too Much)
- Primary artwork: https://martinstrayd.github.io/artist/store-art/Martin Strayd - Zulu Dancers Like Me (You're Too Much).png
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-075 | Anti Pop Rock (Social Anarchy)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-075`
- Exact catalogue title: Anti Pop Rock (Social Anarchy)
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/87/ec/da/87ecda70-2124-ddf0-f264-9763b7c847b8/859727839178_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/anti-pop-rock-social-anarchy/1866282012?i=1866282534&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [pending] | Sep 25 (year not supplied) | DZRH News Radyo (Manila, Philippines) | programme/show not supplied | presenter/DJ not supplied | artist-supplied Airplay Radio dashboard record; source URL not supplied | track: Anti Pop Rock (Social Anarchy)
- [pending] | Aug 20 (year not supplied) | RPP FM 98.7 (Melbourne, Australia) | programme/show not supplied | presenter/DJ not supplied | artist-supplied Airplay Radio dashboard record; source URL not supplied | track: Anti Pop Rock (Social Anarchy)
- [pending] | Jul 21 (year not supplied) | Radio Milenaire FM 98.1 (Santiago, Chile) | programme/show not supplied | presenter/DJ not supplied | artist-supplied Airplay Radio dashboard record; source URL not supplied | track: Anti Pop Rock (Social Anarchy)

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-076 | You Know Me

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-076`
- Exact catalogue title: You Know Me
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/a6/4b/20/a64b2016-d154-4bdb-52c7-d5f93f68651d/859780135835_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/you-know-me/1715233323?i=1715233324&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-077 | Queen of Clickbait (Virgin Millionaire)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-077`
- Exact catalogue title: Queen of Clickbait (Virgin Millionaire)
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/1a/fd/6b/1afd6b15-25d4-2383-4b6d-741dad29ad68/859728154003_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/queen-of-clickbait-virgin-millionaire/1867128898?i=1867128900&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [pending] | Nov 11 (year not supplied) | Radio Skadar (Podgorica, Montenegro) | programme/show not supplied | presenter/DJ not supplied | artist-supplied Airplay Radio dashboard record; source URL not supplied | track: Queen of Clickbait (Virgin Millionaire)

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-078 | Dudeist Priest

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-078`
- Exact catalogue title: Dudeist Priest
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e4/40/ff/e440ff22-7207-3bc3-5bdb-de86118bb853/859718525035_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/dudeist-priest/1842079571?i=1842079573&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-079 | For God

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-079`
- Exact catalogue title: For God
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/62/dc/7f/62dc7fb3-3cb9-c9aa-af0b-7481d7bdcb9a/859718711261_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/for-god/1842501534?i=1842501536&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [pending] | Jul 16 (year not supplied) | CTBC (Toronto, Canada) | programme/show not supplied | presenter/DJ not supplied | artist-supplied Airplay Radio dashboard record; source URL not supplied | track: For God

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-080 | How Old Were You When You Gave Up

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-080`
- Exact catalogue title: How Old Were You When You Gave Up
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/5f/49/82/5f498206-7b72-e046-59e6-1e7dfdf81395/859718710790_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/how-old-were-you-when-you-gave-up/1842501617?i=1842501618&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-081 | Paradise Koh Lanta

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-081`
- Exact catalogue title: Paradise Koh Lanta
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/5b/d1/52/5bd152cf-1de9-8eba-16fd-eb26b9cee3d0/859719109357_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/paradise-koh-lanta/1843448957?i=1843448959&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-082 | One Cigarette

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-082`
- Exact catalogue title: One Cigarette
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/86/71/e3/8671e3ff-cbb9-543f-c7e4-241c70c961f1/859720183865_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/one-cigarette/1846194824?i=1846194825&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-083 | Queen of Clickbait (Pump & Dump)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-083`
- Exact catalogue title: Queen of Clickbait (Pump & Dump)
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d8/ae/9d/d8ae9d5d-6093-b765-d955-8048cb3a18d9/859728264276_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/queen-of-clickbait-pump-dump/1867423570?i=1867423755&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-084 | Hit Song Mini (Wet & Ready) [Outake]

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-084`
- Exact catalogue title: Hit Song Mini (Wet & Ready) [Outake]
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/62/89/24/628924eb-87cf-8b21-9914-89a493939857/859714386029_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/hit-song-mini-wet-ready-outake/1832453625?i=1832453628&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-085 | Fool for a Good Time (Live) [1988]

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-085`
- Exact catalogue title: Fool for a Good Time (Live) [1988]
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0a/83/d9/0a83d979-9e59-7a62-c4b8-2485829ebb42/859714533577_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/fool-for-a-good-time-live-1988/1832831200?i=1832831203&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-086 | Hit Song (Acapella), Pt.3

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-086`
- Exact catalogue title: Hit Song (Acapella), Pt.3
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/42/1a/99/421a9915-9b3d-8597-ea00-59adb80b73b5/859714534314_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/hit-song-acapella-pt-3/1832832460?i=1832832478&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-087 | Four People on a Bike (Acoustic)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-087`
- Exact catalogue title: Four People on a Bike (Acoustic)
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/4c/a8/9f/4ca89f01-a9f4-3171-3c2d-37b5d5b657ad/859714534413_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/four-people-on-a-bike-acoustic/1832849427?i=1832849435&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-088 | Gtbtk

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-088`
- Exact catalogue title: Gtbtk
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/69/b1/1b/69b11bd2-f56f-9aaa-ec15-525938569587/859714653817_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/gtbtk/1833116580?i=1833116581&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-089 | Aussie Oz Born

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-089`
- Exact catalogue title: Aussie Oz Born
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c3/da/ea/c3daea91-8e37-cdb0-3708-c79d73f436a9/859714654197_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/aussie-oz-born/1833117361?i=1833117362&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [pending] | Jul 27 (year not supplied) | WREK Atlanta - WREK (Atlanta, USA) | programme/show not supplied | presenter/DJ not supplied | artist-supplied Airplay Radio dashboard record; source URL not supplied | track: Aussie Oz Born

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-090 | Hit Song for You (Demo Tape)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-090`
- Exact catalogue title: Hit Song for You (Demo Tape)
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/7e/df/00/7edf00c4-111e-8b98-6dbb-6443044cc8a3/859714653992_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/hit-song-for-you-demo-tape/1833117860?i=1833117862&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-091 | What a Wonderful Day

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-091`
- Exact catalogue title: What a Wonderful Day
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/03/e0/9d/03e09d48-32be-34bc-478e-7303c90aaa16/859717070994_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/what-a-wonderful-day/1839071840?i=1839071844&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-092 | If You See Kay

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-092`
- Exact catalogue title: If You See Kay
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/78/c8/59/78c85964-ebe4-a8e1-ae1a-b2e577f1ad5c/859717553411_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/if-you-see-kay/1839885373?i=1839885381&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-093 | I Had a Good Time

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-093`
- Exact catalogue title: I Had a Good Time
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/92/28/f8/9228f823-544f-3c46-14cb-c8d783e1487e/859717927571_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/i-had-a-good-time/1840901925?i=1840901927&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-094 | Maybe Im Wronge

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-094`
- Exact catalogue title: Maybe Im Wronge
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ac/89/6e/ac896e5d-5267-d0e0-e0cd-29d064541a51/859717936023_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/maybe-im-wronge/1840928448?i=1840928452&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-095 | Going Down

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-095`
- Exact catalogue title: Going Down
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ba/95/18/ba95181c-7230-3286-475b-3668150cf6d5/859717936320_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/going-down/1840931410?i=1840931416&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-096 | Just a Cut (Demo)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-096`
- Exact catalogue title: Just a Cut (Demo)
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/19/d5/64/19d564e7-0167-b008-5b51-400500193555/859717936740_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/just-a-cut-demo/1840931965?i=1840931966&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-097 | Factory Blues

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-097`
- Exact catalogue title: Factory Blues
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/fa/58/48/fa584856-e737-f587-0477-24365561de96/859717936887_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/factory-blues/1840932092?i=1840932308&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-098 | Travillen

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-098`
- Exact catalogue title: Travillen
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/be/2f/26/be2f2678-718f-bb44-068f-70fcab503e16/859717937020_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/travillen/1840933969?i=1840933972&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-099 | Twisted (Live)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-099`
- Exact catalogue title: Twisted (Live)
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0a/e7/e9/0ae7e930-7301-a96c-3e0c-91829fe2cfb4/859718234524_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/twisted-live/1841344040?i=1841344045&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-100 | Two Girls Looking

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-100`
- Exact catalogue title: Two Girls Looking
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/de/f0/08/def0080f-7193-4d62-19fd-d7e0ef6c16f3/859718503231_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/two-girls-looking/1842043625?i=1842043627&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-101 | Mile High Club

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-101`
- Exact catalogue title: Mile High Club
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/7c/dd/00/7cdd0044-c165-388e-29aa-5ed894489788/859718503491_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/mile-high-club/1842043933?i=1842043934&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-102 | Golden Shore (Live)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-102`
- Exact catalogue title: Golden Shore (Live)
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/5a/43/69/5a4369ff-821e-3097-e4b6-0439fa4e3c17/859718585862_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/golden-shore-live/1842193403?i=1842193406&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-103 | No Romance in France

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-103`
- Exact catalogue title: No Romance in France
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/03/fb/44/03fb446d-1e52-72f3-31d1-0ce1d2aec78b/859718706304_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/no-romance-in-france/1842494418?i=1842494419&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-104 | Who Killed Fun

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-104`
- Exact catalogue title: Who Killed Fun
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ad/17/df/ad17df3c-2fca-d885-f21d-bd59b88026f6/859718711292_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/who-killed-fun/1842501270?i=1842501272&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-105 | Fu

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-105`
- Exact catalogue title: Fu
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/5d/64/1a/5d641ad6-5203-810f-7541-dced99c87cee/859718711414_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/fu/1842501358?i=1842501364&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-106 | Megalithic Conspiracy Theory

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-106`
- Exact catalogue title: Megalithic Conspiracy Theory
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/42/d5/03/42d5031d-f3c1-f04d-a85e-e53512a1d14b/859718710950_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/megalithic-conspiracy-theory/1842501386?i=1842501387&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-107 | Great Escape

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-107`
- Exact catalogue title: Great Escape
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ff/13/f3/ff13f398-d605-5971-f940-79cd37661aa6/859718711285_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/great-escape/1842501415?i=1842501421&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-108 | Black Box

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-108`
- Exact catalogue title: Black Box
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ac/4a/9e/ac4a9e32-5c84-053b-e992-1b2051753498/859719398669_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/black-box/1844176980?i=1844176983&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-109 | Natron Theory How to Rock

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-109`
- Exact catalogue title: Natron Theory How to Rock
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/af/c6/a7/afc6a7a6-372c-eb46-6fdf-edf8a087de7f/859719802333_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/natron-theory-how-to-rock/1845206120?i=1845206123&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-110 | Mary Had a Little

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-110`
- Exact catalogue title: Mary Had a Little
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d5/cb/2e/d5cb2e16-8558-9650-c7a4-4b93eb0746fa/859720198623_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/mary-had-a-little/1846225547?i=1846225548&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-111 | Anti Pop Rock (Private Party)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-111`
- Exact catalogue title: Anti Pop Rock (Private Party)
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/87/ec/da/87ecda70-2124-ddf0-f264-9763b7c847b8/859727839178_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/anti-pop-rock-private-party/1866282012?i=1866282013&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-112 | Anti Pop Rock (Rock Ready)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-112`
- Exact catalogue title: Anti Pop Rock (Rock Ready)
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/87/ec/da/87ecda70-2124-ddf0-f264-9763b7c847b8/859727839178_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/anti-pop-rock-rock-ready/1866282012?i=1866282524&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-113 | Anti Pop Rock (Start End Repeat)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-113`
- Exact catalogue title: Anti Pop Rock (Start End Repeat)
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/87/ec/da/87ecda70-2124-ddf0-f264-9763b7c847b8/859727839178_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/anti-pop-rock-start-end-repeat/1866282012?i=1866282529&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-114 | Anti Pop Rocks (Invitation Only)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-114`
- Exact catalogue title: Anti Pop Rocks (Invitation Only)
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/87/ec/da/87ecda70-2124-ddf0-f264-9763b7c847b8/859727839178_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/anti-pop-rocks-invitation-only/1866282012?i=1866282530&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [pending] | Nov 8 (year not supplied) | Impact Business Radio (Ibadan, Nigeria) | programme/show not supplied | presenter/DJ not supplied | artist-supplied Airplay Radio dashboard record; source URL not supplied | track: Anti Pop Rocks (Invitation Only)
- [pending] | Jan 29 (year not supplied) | Tonic Radio 100% Lounge (Lyon, France) | programme/show not supplied | presenter/DJ not supplied | artist-supplied Airplay Radio dashboard record; source URL not supplied | track: Anti Pop Rocks (Invitation Only)

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-115 | Click Bait Love Story (Anti Pop Club MIX)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-115`
- Exact catalogue title: Click Bait Love Story (Anti Pop Club MIX)
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d6/3c/36/d63c3625-7f77-cddb-9ecd-17615ecc49e8/859730780474_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/click-bait-love-story-anti-pop-club-mix/1875161961?i=1875161965&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-116 | Click Bait Love Story (Psychological Suduction MIX)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-116`
- Exact catalogue title: Click Bait Love Story (Psychological Suduction MIX)
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d6/3c/36/d63c3625-7f77-cddb-9ecd-17615ecc49e8/859730780474_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/click-bait-love-story-psychological-suduction-mix/1875161961?i=1875161970&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-117 | Click Bait Love Story (Unicorn Experience MIX)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-117`
- Exact catalogue title: Click Bait Love Story (Unicorn Experience MIX)
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d6/3c/36/d63c3625-7f77-cddb-9ecd-17615ecc49e8/859730780474_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/click-bait-love-story-unicorn-experience-mix/1875161961?i=1875161972&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-118 | We Just Had Contact (Ufo Invasion)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-118`
- Exact catalogue title: We Just Had Contact (Ufo Invasion)
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/52/44/e0/5244e008-b6ce-5bc0-6867-4e564e3c3f9b/859731505434_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/we-just-had-contact-ufo-invasion/1877541467?i=1877541468&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-119 | We Just Had Ufo Contact (Uap Arrival Angels)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-119`
- Exact catalogue title: We Just Had Ufo Contact (Uap Arrival Angels)
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/52/44/e0/5244e008-b6ce-5bc0-6867-4e564e3c3f9b/859731505434_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/we-just-had-ufo-contact-uap-arrival-angels/1877541467?i=1877541474&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-120 | What Is It You Cant Face

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-120`
- Exact catalogue title: What Is It You Cant Face
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/06/50/c7/0650c77b-99c4-38fb-9579-5ad94c9909cd/859718711506_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/what-is-it-you-cant-face/1842501629?i=1842501630&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-122 | Queen Meets King (Anti Pop Rock)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-122`
- Exact catalogue title: Queen Meets King (Anti Pop Rock)
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b2/c5/1b/b2c51b62-076f-77ea-66b8-798ab591eb03/859728153884_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Live album / performance reference: https://www.youtube.com/watch?v=_MdpkPUEl00
- Apple Music: https://music.apple.com/us/album/queen-meets-king-anti-pop-rock/1867129348?i=1867129360&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-123 | Nobody Was Ready For This Level of Emotion

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-123`
- Exact catalogue title: Nobody Was Ready For This Level of Emotion
- Primary artwork: https://i.ytimg.com/vi/V5_Rh7xAaHc/hqdefault.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- YouTube: https://www.youtube.com/watch?v=V5_Rh7xAaHc

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-124 | Let My Car Drive By Itself Tonight

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-124`
- Exact catalogue title: Let My Car Drive By Itself Tonight
- Primary artwork: https://i.ytimg.com/vi/R7rV0GR4JoQ/hqdefault.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- YouTube: https://www.youtube.com/watch?v=R7rV0GR4JoQ

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-125 | Moving Along (My Way)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-125`
- Exact catalogue title: Moving Along (My Way)
- Primary artwork: https://i.ytimg.com/vi/I35JNHcENyI/hqdefault.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- YouTube: https://www.youtube.com/watch?v=I35JNHcENyI

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-121 | Anti Pop Rock (Invitation Only)

**Catalogue artwork and online destinations:**
- Stable catalogue ID: `STRAYD-ID-121`
- Exact catalogue title: Anti Pop Rock (Invitation Only)
- Primary artwork: https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/c7/45/6a/c7456abe-843d-bc09-2f63-556e4f32e06b/859728044120_cover.jpg/1000x1000bb.jpg
- Artist catalogue portal: https://martinstrayd.github.io/artist/
- Apple Music: https://music.apple.com/us/album/anti-pop-rock-invitation-only/1866819791?i=1866819792&uo=4

**Metadata status:** These are source links copied from the Social master catalogue. A URL is a reference, not proof of a claim. Confirm the destination and its relevance before using it as campaign evidence.

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.



## 7. Public catalogue and artwork discovery

- The root `catalog.json` contains `artistSources`, the verified artist-level discovery directory for Apple Music, Amazon Music, Qobuz, triple j Unearthed and Label Signal.
- Artist-level discovery links are entry points only. Never present an artist profile or discography as proof that a particular track is listed.
- Add a song-level platform URL only when the exact track or release listing has been identified. Record whether the URL is a track listing or an album track listing.
- Prefer the high-resolution Apple Music artwork URL in `platforms.appleMusic.artworkUrlHighRes` for the catalogue `art` field when it exists. Retain the existing artwork source when no verified replacement is available.
- Do not mark a song as unavailable merely because one platform field is blank. Search the artist catalogue, other music services, label release pages and artist-approved video/social sources before recording a source gap.
- Keep the original catalogue ID and exact artist-approved title. Never merge similarly titled versions without confirming they are the same recording.
