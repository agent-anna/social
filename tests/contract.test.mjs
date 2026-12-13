import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const workflow = await readFile(new URL("../.github/workflows/strayd-edge-tts.yml", import.meta.url), "utf8");
const voices = JSON.parse(await readFile(new URL("../voice-data/edge-tts-voices.json", import.meta.url), "utf8"));

test("the migrated production Social Maker script parses", () => {
  const scripts = [...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/g)];
  assert.ok(scripts.length, "inline application script exists");
  for (const script of scripts) assert.doesNotThrow(() => new vm.Script(script[1]));
});

test("the app retains the existing authoritative source connections", () => {
  for (const path of [
    "strayd/core-catalog.json",
    "strayd/campaign-manifest.json",
    "strayd/radio-schedule.json",
    "strayd/radio-allowlist.json"
  ]) assert.ok(html.includes(path), "missing canonical source reference: " + path);
  assert.match(html, /api\\.github\\.com\\/repos\\/agent-anna\\/home/);
  assert.match(html, /dahl-dispatch\\.yml/);
});

test("the campaign contains all seven platform outputs, mandatory press and presenter copy", () => {
  for (const id of ["tiktok","instagram","x","facebook","reels","shorts","youtube"]) {
    assert.ok(html.includes('id:"' + id + '"') || html.includes('id:"' + id + '",'), "missing platform: " + id);
  }
  assert.match(html, /pressEditor/);
  assert.match(html, /buildFallbackPressRelease/);
  assert.match(html, /djIntro/);
  assert.match(html, /buildFallbackDjIntro/);
  assert.match(html, /FOR IMMEDIATE RELEASE/);
});

test("the complete international voice catalogue is present without a reduced fallback", () => {
  assert.ok(voices.length >= 300, "expected the existing full catalogue, got " + voices.length);
  assert.ok(new Set(voices.map(v => v.ShortName)).size === voices.length, "voice IDs must be unique");
  assert.match(html, /agent-anna\\/social\\/main\\/voice-data\\/edge-tts-voices\\.json/);
  assert.match(html, /No reduced or invented voice list has been substituted/);
  assert.doesNotMatch(html, /Six Neural voice choices are available as fallback/);
});

test("MP3 generation uses the free Edge TTS GitHub Actions workflow in this repository", () => {
  assert.match(html, /TTS_REPO_API="https:\\/\\/api\\.githubusercontent\\.com\\/repos\\/agent-anna\\/social"/);
  assert.match(html, /strayd-edge-tts\\.yml/);
  assert.match(workflow, /pip install --upgrade 'edge-tts/);
  assert.match(workflow, /generate_mp3/);
  assert.match(workflow, /refresh_voice_catalogue/);
  assert.match(workflow, /voice-data\\/edge-tts-voices\\.json/);
  assert.doesNotMatch(workflow, /cloudflare|azure|elevenlabs/i);
});

test("the migrated Social application contains no legacy Azure or Cloudflare worker dependency", () => {
  assert.doesNotMatch(html, /cloudflare|AZURE_SPEECH_KEY|tts-worker/i);
  assert.doesNotMatch(workflow, /cloudflare|AZURE_SPEECH_KEY|elevenlabs/i);
});

test("drafts remain editable and manual approval is preserved", () => {
  assert.match(html, /function saveDraft/);
  assert.match(html, /publishing:"manual only"/);
  assert.match(html, /draft - not approved/);
  assert.match(html, /GITHUB PAT \/ SESSION ONLY/);
});
