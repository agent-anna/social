# SONGS BIBLE - LIVING CATALOGUE KNOWLEDGE AND RADIO HISTORY

**Authority:** this Bible is the song-by-song editorial and evidence record for the independent Social repository. It contains one entry for every song in the root `catalog.json`, matched by immutable stable ID.

## 1. The two-source contract

- `catalog.json` is the one and only JSON catalogue. It owns song identity, stable ID, exact title, artwork URL, source classification, release/store destinations and Social eligibility.
- This Songs Bible is the one and only song-by-song editorial knowledge record. It owns song-specific verified facts, artist-approved story context, and verified radio-play history.
- The stable ID is the link between a JSON catalogue record and this Bible entry. The title must match exactly.
- The Songs Bible is not a second catalogue: it does not replace, reorder, classify, enable, remove or redefine song records. It contains one evidence entry per catalogue ID.
- Social Maker and Groq must load both Bibles and the root JSON from this Social repository. For a selected song, they must read the matching Songs Bible entry by stable ID.
- Do not create per-song files, per-song JSON, another song list, a radio database, or a second knowledge store.

## 2. One entry for every song

Each catalogue song must have exactly one heading in the form:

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
5. Before committing, confirm the JSON and Bible contain exactly the same set of IDs and exact titles.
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

### SONG: STRAYD-ID-001 | ADHD I Can Do That (Travillen Disorder)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-002 | Always Hard (Backstage Knee Pads)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-003 | Andaman Escape

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-004 | Angelic Gorilla (Fantasy Mix)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-005 | Bad Habits (I Found Nun)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-006 | Bloody Mary (Cool Hot Hot Shots)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-007 | Christmas Song (Yadda Ho Ho)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-008 | Click Bait Love Story (Internet Culture Club MIX)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-009 | Danny Penniman (Reward Offered)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-010 | Debbie Diamond (Dudeist)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-011 | Debbie Diamond (Succeed)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-012 | Dejavu (Crazy)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-013 | Devils Goin Public (Beelzebub)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-014 | Down Under (Australian Land)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-015 | Everybody Knows (It's Illegal)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-016 | Factory Blues (Regency)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-017 | Factory Work (Night Shift)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-018 | Fall into the Circle (High School)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-019 | Favorite Home (Hyatt)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-020 | Fool for a Good Time (Good to Be Alive)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-021 | Forgot (About You)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-022 | Four People on a Bike (Acoustic Guitar)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-023 | Golden Shore (Krabi)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-024 | Great Escape (Hotel Rock)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-025 | Happy Endings (Buy a Ticket)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-026 | Have You Heard the One About (Bank Job)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-027 | Hell Aint a Bad Place

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-028 | Hit Song Tonight (Good Line Good Hook)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-029 | How Old Were You

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-030 | How to Write Hit Songs (On My Deck)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-031 | I Can Do That (Didgeridoo)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-032 | I Had a Good Time (Welcome)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-033 | Invisible Censorship (Ai Agent Predicts New President)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-034 | Japanese Holiday (Rock Roll)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-035 | Jewish Girls Yadda Yadda & Yada (Meshuggeneh)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-036 | Just a Cut (Healing)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-037 | Mary Had a Little (Bloody Virgin Mary)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-038 | Mile High Club (Guest Pass)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-039 | Modern May Day (Stand Up)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-040 | Morning Rain (Aussie True Blue)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-041 | Move It (Crazy)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-042 | Move It for the Lady

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-043 | No Romance in France (Eiffel Tower Twins)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-044 | Old School Rock Star (Over 55)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-045 | Once Upon a Rock (Make Believe)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-046 | Once Upon a Time

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-047 | One Two Threesome (Club Dominance MIX)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-048 | Paradise (Thailand)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-049 | Queen Meets King (Queen of Click Bait Free Drink)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-050 | Queen Meets Millionaire (Monopoly Money)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-051 | Queen of Clickbait (I Made My First Million Dollars)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-052 | Really They Called Me Crazy

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-053 | Scan Qr Pre Payment (Modern Love Ritual MIX)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-054 | Sex Education (Bangkok Crazy)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-055 | Sex with Everyone (Crazy Bitch)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-056 | Sex with Everyone (Sex Sex Sex)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-057 | Smile High Club Mix (Free Ride)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-058 | The End (Addiction)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-059 | They Called Me Crazy (Blues Version)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-060 | Threesome Secrets (Ménage À Trois MIX)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-061 | Tropical Island (Monkey)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-062 | Tropical Island

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-063 | Tuk Tuk Secret Spice (Muay Thailand)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-064 | Two Best Friends

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-065 | Untimely Overdose

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-066 | Vegan Millionaire (Cool Hot Sauce)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-067 | Vegan Millionaire (Crypto)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-068 | Who Killed Fun (Pay the Rent)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-069 | Wonderful Day (Everyday)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-070 | X Rated Algorithm (Drunken Disco Money)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-071 | You Know Me (Sunset Blues)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-072 | You Know What (Blues Version)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-073 | Young and Dumb (Search Engine)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-074 | Zulu Dancers Like Me (You're Too Much)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-075 | Anti Pop Rock (Social Anarchy)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-076 | You Know Me

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-077 | Queen of Clickbait (Virgin Millionaire)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-078 | Dudeist Priest

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-079 | For God

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-080 | How Old Were You When You Gave Up

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-081 | Paradise Koh Lanta

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-082 | One Cigarette

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-083 | Queen of Clickbait (Pump & Dump)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-084 | Hit Song Mini (Wet & Ready) [Outake]

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-085 | Fool for a Good Time (Live) [1988]

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-086 | Hit Song (Acapella), Pt.3

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-087 | Four People on a Bike (Acoustic)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-088 | Gtbtk

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-089 | Aussie Oz Born

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-090 | Hit Song for You (Demo Tape)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-091 | What a Wonderful Day

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-092 | If You See Kay

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-093 | I Had a Good Time

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-094 | Maybe Im Wronge

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-095 | Going Down

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-096 | Just a Cut (Demo)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-097 | Factory Blues

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-098 | Travillen

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-099 | Twisted (Live)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-100 | Two Girls Looking

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-101 | Mile High Club

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-102 | Golden Shore (Live)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-103 | No Romance in France

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-104 | Who Killed Fun

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-105 | Fu

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-106 | Megalithic Conspiracy Theory

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-107 | Great Escape

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-108 | Black Box

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-109 | Natron Theory How to Rock

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-110 | Mary Had a Little

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-111 | Anti Pop Rock (Private Party)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-112 | Anti Pop Rock (Rock Ready)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-113 | Anti Pop Rock (Start End Repeat)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-114 | Anti Pop Rocks (Invitation Only)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-115 | Click Bait Love Story (Anti Pop Club MIX)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-116 | Click Bait Love Story (Psychological Suduction MIX)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-117 | Click Bait Love Story (Unicorn Experience MIX)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-118 | We Just Had Contact (Ufo Invasion)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-119 | We Just Had Ufo Contact (Uap Arrival Angels)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-120 | What Is It You Cant Face

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-122 | Queen Meets King (Anti Pop Rock)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-123 | Nobody Was Ready For This Level of Emotion

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-124 | Let My Car Drive By Itself Tonight

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-125 | Moving Along (My Way)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

### SONG: STRAYD-ID-121 | Anti Pop Rock (Invitation Only)

- Artist: Martin Strayd

#### Verified song facts
- [none] No song-specific verified editorial facts are recorded in this Bible yet.

#### Radio play history
- [none] No song-specific verified radio-play entries are recorded in this Social Bible yet.

#### Artist-approved editorial notes
- [none] No artist-approved song-specific editorial notes are recorded in this Bible yet.

