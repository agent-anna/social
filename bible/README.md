# Social Maker Bible Index

This directory is the single canonical home for the Social system's two rule authorities. The master song list is shared with Radio and lives in agent-anna/home.

## The two authorities

1. **[Social Media Bible](SOCIAL-BIBLE.md)** - artist and campaign identity, operating laws, platform psychology, campaign sequence, originality, SEO and AI discovery, the SINGLE OF THE DAY press-release standard, presenter and spoken-audio rules, rights and approval.
2. **[Songs Bible](SONGS-BIBLE.md)** - the master catalogue contract, stable IDs, song classifications, artwork and metadata rules, evidence standards, and the one-record maintenance procedure.

## The one structured catalogue

- **[Shared master catalogue](https://github.com/agent-anna/home/blob/main/strayd/core-catalog.json)** is the sole structured song list used by Social, Radio, the artwork selector and Groq workflow. `data/catalog.json` is a generated CI compatibility snapshot, not an editable source.
- **[Song record schema](../data/song-record.schema.json)** and **[catalogue schema](../data/catalog.schema.json)** validate that data.
- `data/song-knowledge/<stable-id>.json` is optional, additive, sourced research. It never replaces or duplicates catalogue metadata.

## Authority and change control

- The two files above are the only Bibles. Do not create competing rulebooks, copies, or shadow manifests.
- The Social Media Bible governs campaign behavior and editorial output. The Songs Bible governs song records and catalogue maintenance. Where a song fact is concerned, the Songs Bible and verified catalogue data control; campaign copy must not invent or override facts.
- `data/social-selection.json` stores operator-approved stable IDs for Social campaigns only; it does not grant Radio playback permission. `radio-admin-advanced.html` is the separate operator page for catalogue edits and Social eligibility.\n- `data/social-config.json` is execution configuration only. It points to the Social Media Bible and selects the campaign sections; it is not a third authority.
- The app and Groq workflow must load these exact paths. Tests enforce the paths and reject root-level duplicate Bibles.
- Update the relevant authority first, then update its consumers and contract tests in the same change. Never silently fork a rule.
- Preserve unknown facts as unknown. Never invent release dates, lyrics, credits, artwork, rights, or platform URLs.
- Social Maker is a campaign production system. It does not inherit Radio playback eligibility or Radio scheduling rules. Reels and Shorts are promotional outputs, not playback selections.
- Publishing remains manual and requires human approval. A passing test is not permission to deploy, merge, publish, or change Radio.

## Maintenance sequence

1. Confirm whether a change belongs to campaign law or song/catalogue law.
2. Edit only the responsible Bible and, if needed, the single catalogue record.
3. Update the app, Groq workflow, configuration, and tests to consume the canonical authority.
4. Run the contract workflow and inspect its result.
5. Keep this index accurate; do not add another policy document.
