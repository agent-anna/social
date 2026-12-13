import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const bible = await readFile(new URL("../BIBLE.md", import.meta.url), "utf8");
const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");

test("Social app reads the one authoritative master catalogue", () => {
  assert.match(html, /raw\.githubusercontent\.com\/agent-anna\/home\/main\/strayd\/core-catalog\.json/);
  assert.match(html, /data\.songs/);
  assert.match(html, /data\.total!==songs\.length/);
  assert.doesNotMatch(html, /fallbackSongs|hardcodedCatalogue/i);
});

test("All required campaign deliverables have dedicated editable fields", () => {
  for (const id of ["tiktok","instagram","xpost","facebook","youtube","reels","shorts","press","spoken"]) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  assert.match(html, /Mandatory SINGLE OF THE DAY press release/);
  assert.match(html, /DJ Anna spoken campaign adaptation/);
});

test("The page does not use browser speech or prohibited TTS providers", () => {
  assert.doesNotMatch(html, /speechSynthesis|SpeechSynthesisUtterance|edge-tts|cloudflare|Microsoft Edge/i);
  assert.match(bible, /No browser speech/i);\n  assert.match(bible, /No Cloudflare services or Workers/i);\n  assert.match(bible, /No Edge TTS/i);
  assert.match(readme, /No browser speech, Cloudflare or Edge TTS/i);
});

test("Campaign drafts save locally and are not auto-published", () => {
  assert.match(html, /localStorage\.setItem/);
  assert.match(html, /It has not been published/);
  assert.match(bible, /human approval/i);
});

// Contract rerun after consolidating the explicit TTS prohibitions into BIBLE.md.
