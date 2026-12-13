import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const workflow = await readFile(new URL("../.github/workflows/strayd-edge-tts.yml", import.meta.url), "utf8");
const voices = JSON.parse(await readFile(new URL("../voice-data/edge-tts-voices.json", import.meta.url), "utf8"));

test("the migrated production Social Maker script parses", () => {
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.ok(scripts.length, "inline application script exists");
  for (const script of scripts) assert.doesNotThrow(() => new vm.Script(script[1]));
});

test("the app retains the existing authoritative source connections", () => {
  for (const path of [
    "strayd/core-catalog.json",
    "strayd/campaign-manifest.json",
    "strayd/radio-schedule.json"
  ]) assert.ok(html.includes(path), "missing canonical source reference: " + path);
  assert.ok(html.includes("verifiedSongVideoSource"), "verified video allowlist must be resolved through the manifest");
  assert.ok(html.includes("api.github.com/repos/agent-anna/home"));
  assert.ok(html.includes("dahl-dispatch.yml"));
});

test("the campaign contains all seven platform outputs, mandatory press and presenter copy", () => {
  for (const id of ['id:"tiktok"', 'id:"instagram"', 'id:"x"', 'id:"facebook"', 'id:"reels"', 'id:"shorts"', 'id:"youtube"']) {
    assert.ok(html.includes(id), "missing platform definition: " + id);
  }
  assert.ok(html.includes("pressEditor"));
  assert.ok(html.includes("buildFallbackPressRelease"));
  assert.ok(html.includes("djIntro"));
  assert.ok(html.includes("buildFallbackDjIntro"));
  assert.ok(html.includes("FOR IMMEDIATE RELEASE"));
});

test("the complete international voice catalogue is present without a reduced fallback", () => {
  assert.ok(voices.length >= 300, "expected the existing full catalogue, got " + voices.length);
  assert.equal(new Set(voices.map(v => v.ShortName)).size, voices.length, "voice IDs must be unique");
  assert.ok(html.includes("agent-anna/social/main/voice-data/edge-tts-voices.json"));
  assert.ok(html.includes("No reduced or invented voice list has been substituted"));
  assert.ok(!html.includes("Six Neural voice choices are available as fallback"));
});

test("MP3 generation uses the free Edge TTS GitHub Actions workflow in this repository", () => {
  assert.ok(html.includes('TTS_REPO_API="https://api.github.com/repos/agent-anna/social"'));
  assert.ok(html.includes("strayd-edge-tts.yml"));
  assert.ok(workflow.includes("pip install --upgrade 'edge-tts"));
  assert.ok(workflow.includes("generate_mp3"));
  assert.ok(workflow.includes("refresh_voice_catalogue"));
  assert.ok(workflow.includes("voice-data/edge-tts-voices.json"));
  assert.ok(!/cloudflare|azure|elevenlabs/i.test(workflow));
});

test("the migrated Social application contains no legacy Azure or Cloudflare worker dependency", () => {
  assert.ok(!/cloudflare|AZURE_SPEECH_KEY|tts-worker/i.test(html));
  assert.ok(!/cloudflare|AZURE_SPEECH_KEY|elevenlabs/i.test(workflow));
});

test("drafts remain editable and manual approval is preserved", () => {
  assert.ok(html.includes("function saveDraft"));
  assert.ok(html.includes('publishing:"manual only"'));
  assert.ok(html.includes("draft - not approved"));
  assert.ok(html.includes("GITHUB PAT / SESSION ONLY"));
});
