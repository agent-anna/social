# ANNA Social Campaign Studio

Dedicated repository for the Social campaign production platform.

## Authority and data

- [BIBLE.md](BIBLE.md) is the one authoritative Social operating Bible.
- The master song catalogue remains in `agent-anna/home/strayd/core-catalog.json`; do not create a duplicate song list.
- The international voice catalogue is reused from `agent-anna/home/social/voice-data/edge-tts-voices.json`; do not create a second voice catalogue.
- DVS RADIO remains separate. Radio runtime and operational files are protected.

## Required output for every selected song

1. Seven platform-native campaign outputs: TikTok, Instagram, X, Facebook, YouTube Video, Reels and Shorts.
2. One mandatory professional SINGLE OF THE DAY press release.
3. A separate natural spoken presenter adaptation for DJ Anna.
4. MP3 generation and voice previews using the existing free server-side Edge Neural TTS workflow.

## Non-negotiable engineering rules

- Preserve the existing open-source `edge-tts` Python package workflow on GitHub Actions. No paid voice subscription.
- Run all synthesis server-side. No browser speech or direct browser-to-provider WebSocket.
- No Cloudflare or Cloudflare Workers.
- One shared server-side TTS implementation for previews and MP3 exports.
- Reuse the existing international voice catalogue; never hardcode a smaller fallback list.
- One song identity source; no duplicate catalogue.
- One Bible; no parallel standards or duplicate rule files.
- No guessed facts, links, lyrics, statistics or voice/provider claims.
- Reels and Shorts are promotional outputs, never Radio playback selections.
- Drafts remain editable and require human approval. No automatic publishing.
- Do not call a feature complete until code exists and tests pass.
- Preserve `agent-anna/home` and all Radio operational files during migration.
