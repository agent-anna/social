# ANNA Social Campaign Studio

This is the dedicated repository for the Social campaign production platform.

## Current state

- The repository is being established as the production home.
- The existing Social Maker application has **not** yet been migrated here.
- [BIBLE.md](BIBLE.md) is the one authoritative operating document for social psychology, press releases and spoken-presenter rules.
- The master song catalogue remains authoritative in `agent-anna/home` until a tested integration is built. No duplicate song list is permitted here.
- DVS RADIO remains separate and its runtime is not modified.

## Required output for every selected song

1. Seven platform-native campaign outputs: TikTok, Instagram, X, Facebook, YouTube Video, Reels and Shorts.
2. One mandatory professional SINGLE OF THE DAY press release.
3. A separate, natural presenter dialogue adaptation for DJ Anna.
4. Premium server-side TTS using one selected and auditioned provider.

## Non-negotiable engineering rules

- No browser speech, Cloudflare or Edge TTS.
- One song identity source; no duplicate catalogue.
- One Bible; no parallel standards or duplicate rule files.
- No guessed facts, links, lyrics, statistics or voice/provider claims.
- Reels and Shorts are promotional outputs, never Radio playback tracks.
- Drafts remain editable and require human approval. No automatic publishing.
- Do not call a feature complete until code exists and tests pass.
- Preserve `agent-anna/home` and all Radio operational files during migration.
