import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const operatorAdmin = await readFile(new URL("../operator-admin.html", import.meta.url), "utf8");
const stylesheet = await readFile(new URL("../social-maker.css", import.meta.url), "utf8");
const serviceWorker = await readFile(new URL("../sw.js", import.meta.url), "utf8");
const contractWorkflow = await readFile(new URL("../.github/workflows/social-contract.yml", import.meta.url), "utf8");
const previewWorkflow = await readFile(new URL("../.github/workflows/social-maker-preview.yml", import.meta.url), "utf8");
const ttsWorkflow = await readFile(new URL("../.github/workflows/strayd-edge-tts.yml", import.meta.url), "utf8");
const groqWorkflow = await readFile(new URL("../.github/workflows/groq-campaign.yml", import.meta.url), "utf8");

const voices = JSON.parse(await readFile(new URL("../voice-data/edge-tts-voices.json", import.meta.url), "utf8"));
const socialBible = await readFile(new URL("../bible/SOCIAL-BIBLE.md", import.meta.url), "utf8");
const pressStart = socialBible.indexOf("# PART II — PRESS RELEASE STANDARD");
const voiceStart = socialBible.indexOf("# PART III — PRESENTER AND SPOKEN AUDIO STANDARD");
const pressStandard = socialBible.slice(pressStart, voiceStart);
const voiceStandard = socialBible.slice(voiceStart);
const songsBible = await readFile(new URL("../bible/SONGS-BIBLE.md", import.meta.url), "utf8");
const manifestText = socialBible.split("<!-- SOCIAL_CAMPAIGN_MANIFEST_BEGIN -->")[1]?.split("<!-- SOCIAL_CAMPAIGN_MANIFEST_END -->")[0] || "";
const manifestSections = [...manifestText.matchAll(/^- SECTION: (.+)$/gm)].map(match => match[1].trim());
const manifestSubsections = {};
for (const match of manifestText.matchAll(/^- SUBSECTION: (.+?) :: (.+)$/gm)) {
  const parent = match[1].trim();
  (manifestSubsections[parent] ||= []).push(match[2].trim());
}
const campaignManifest = {
  platformPsychologyFile: "bible/SOCIAL-BIBLE.md",
  campaignSections: { "bible/SOCIAL-BIBLE.md": manifestSections },
  campaignSubsections: { "bible/SOCIAL-BIBLE.md": manifestSubsections }
};
const catalogue = JSON.parse(await readFile(new URL("../catalog.json", import.meta.url), "utf8"));
const bible = socialBible;


test("the Bible architecture has one canonical home and exactly two rule authorities", async () => {
  assert.ok(socialBible.includes("exactly two Bibles"));
  assert.ok(socialBible.includes("catalog.json"));
  assert.ok(socialBible.includes("No per-song Markdown notes, per-song JSON sidecars"));
  assert.ok(socialBible.length > 20000);
  assert.ok(songsBible.length > 5000);
  assert.doesNotMatch(socialBible, /root-level `bible\//);
  assert.equal(campaignManifest.platformPsychologyFile, "bible/SOCIAL-BIBLE.md");
  assert.ok(!Object.hasOwn(campaignManifest.campaignSections, "BIBLE.md"));
  assert.ok(Object.hasOwn(campaignManifest.campaignSections, "bible/SOCIAL-BIBLE.md"));
  await assert.rejects(readFile(new URL("../BIBLE.md", import.meta.url), "utf8"));
  await assert.rejects(readFile(new URL("../SONGS-BIBLE.md", import.meta.url), "utf8"));
});

test("the production Social Maker script parses", () => {
  const start = html.indexOf("<script>");
  const end = html.lastIndexOf("</script>");
  assert.ok(start >= 0 && end > start, "inline application script exists");
  assert.doesNotThrow(() => new vm.Script(html.slice(start + 8, end)));
});

test("reconciled catalogue preserves the distinct legacy ID-121 release and Apple Music source metadata", () => {
  assert.equal(catalogue.total, 125);
  assert.equal(catalogue.songs.length, 125);
  assert.equal(new Set(catalogue.songs.map(song => song.id)).size, 125);
  const antiPopRocks = catalogue.songs.find(song => song.id === "STRAYD-ID-114");
  const antiPopRock = catalogue.songs.find(song => song.id === "STRAYD-ID-121");
  assert.equal(antiPopRocks.title, "Anti Pop Rocks (Invitation Only)");
  assert.equal(antiPopRock.title, "Anti Pop Rock (Invitation Only)");
  assert.notEqual(antiPopRocks.platforms.appleMusic.trackId, antiPopRock.platforms.appleMusic.trackId);
  assert.match(antiPopRock.platforms.appleMusic.url, /^https:\/\/music\.apple\.com\//);
  assert.equal(catalogue.songs.filter(song => song.platforms?.appleMusic?.url).length, 101);
  assert.match(antiPopRock.platforms.appleMusic.url, /^https:\/\/music\.apple\.com\//);
  assert.equal(Object.keys(antiPopRock.platforms.appleMusic).length, 8);
  assert.match(songsBible, /ID-121.*remains distinct from ID-114/);
});

test("Social catalogue treats YouTube-only releases as normal and never requires downloadable masters or release dates", () => {
  assert.match(songsBible, /living artist catalogue/i);
  assert.match(songsBible, /YouTube-only, social-only, live recordings and other artist-approved material are normal selectable records/i);
  assert.match(songsBible, /does not require, fetch, host or download song masters/i);
  assert.match(songsBible, /do not require a downloadable master, release date or YouTube URL as a condition of Social selection/i);
  assert.match(songsBible, /iTunes\/Apple Music and the artist's official social\/video posts/i);
  assert.match(songsBible, /Additions and edits are expected every month/i);
  assert.match(songsBible, /Add or update song identity and structured catalogue metadata only in root `catalog\.json`/i);
  assert.equal(catalogue.songs.filter(song => song.sourceType === "youtube_only").length, 2);
  assert.ok(catalogue.songs.every(song => song.audio === null || typeof song.audio === "string"));
  assert.ok(catalogue.songs.every(song => song.releaseDate === null || typeof song.releaseDate === "string"));
  assert.ok(catalogue.songs.every(song => song.releaseDate === null || typeof song.releaseDate === "string"));
  assert.ok(catalogue.songs.filter(song => song.sourceType === "youtube_only").every(song => song.id && song.title));
});

test("new artist-approved source categories remain selectable without app or schema rewrites", () => {
  assert.ok(catalogue.songs.every(song => typeof song.sourceType === "string" && song.sourceType.trim().length > 0));
  assert.match(songsBible, /social_only.*live_recording.*artist_material/);
  assert.doesNotMatch(html, /catalogueFilter|populateCatalogueFilter|RELEASE CLASS/);
  const start = html.indexOf("function validateMasterCatalogue(data){");
  const end = html.indexOf("function readProfileSection", start);
  const context = vm.createContext({});
  vm.runInContext(html.slice(start, end), context);
  for (const sourceType of ["social_only", "live_recording", "artist_material", "future_artist_category"]) {
    const sample = { artist: "STRAYD", total: 1, songs: [{ id: "STRAYD-ID-999", catalogCode: "STRAYD-ID-999", title: "Test", sourceType }] };
    assert.equal(context.validateMasterCatalogue(sample).songs[0].sourceType, sourceType);
  }
});

test("the app reads both Social-owned Bibles and the one Social catalogue", () => {
  assert.ok(html.includes('const SOCIAL_BRANCH="main"'), "the live Social Maker reads only its own main branch");
  assert.ok(!html.includes("sourceBranch")&&!html.includes("social-preview"), "no migrated preview branch or query override remains");
  assert.ok(html.includes('SOCIAL_RAW="https://raw.githubusercontent.com/agent-anna/social/"+SOCIAL_BRANCH+"/"'));
  assert.ok(html.includes('CATALOG_PATH="catalog.json"'));
  assert.ok(!html.includes("artist-profile.md"));
  assert.ok(!html.includes("links-and-rights.md"));
  assert.ok(html.includes('function socialBibleText(){return sources["bible/SOCIAL-BIBLE.md"]?.text||""}'));
  assert.ok(html.includes('function pressStandardText(){return sources["bible/SOCIAL-BIBLE.md"]?.text||""}'));
  assert.ok(html.includes('radio_reach:readPressAnchor(profile,"Approved international radio fact")'), "campaign brief uses the exact Bible-approved radio fact anchor");
  assert.ok(!html.includes("song-knowledge"));
  assert.ok(html.includes("bible/SONGS-BIBLE.md"));
  assert.ok(html.includes('"Press release destinations"')||html.includes("Press release destinations"));
  assert.ok(html.includes('const CATALOG_PATH="catalog.json"'));
  assert.ok(html.includes("blob/main/catalog.json"));
  assert.doesNotMatch(html, /data\/catalog\.json/);
  assert.ok(html.includes("validateSongBibleAgainstCatalogue"));
  assert.ok(!html.includes("agent-anna/home"));
  assert.ok(!html.includes("home-data/"));
  assert.ok(!html.includes("radio-controls.json"));
  assert.ok(!html.includes("radio-schedule.json"));
  assert.ok(html.includes("SOCIAL MEDIA BIBLE ↗"));
  assert.ok(html.includes("SONGS BIBLE ↗"));
  assert.ok(html.includes('REPO_API="https://api.github.com/repos/agent-anna/social"'));
  assert.ok(socialBible.length > 20000);
  assert.ok(socialBible.includes("## 4. Seven supported platform laws"));
  assert.ok(pressStandard.includes("A NEW MUSIC DISCOVERY EVERY DAY"));
  assert.ok(voiceStandard.includes("Presenter identity"));
  assert.ok(songsBible.includes("catalog.json"));
  assert.ok(songsBible.includes("Radio play history"));
  assert.equal(campaignManifest.platformPsychologyFile, "bible/SOCIAL-BIBLE.md");
  assert.equal(catalogue.total, catalogue.songs.length);
});

test("Groq reads only the Social-owned Bibles, catalogue and local factual data", () => {
  assert.ok(groqWorkflow.includes("workflow_dispatch:"), "Groq must remain manually initiated");
  assert.doesNotMatch(groqWorkflow, /^\s{2}(?:push|schedule):/m, "code pushes and schedules must never launch Groq");
  assert.ok(groqWorkflow.includes("secrets.GROQ_KEY"));
  assert.ok(groqWorkflow.includes("load_laws_corpus(manifest)"));
  assert.match(groqWorkflow, /bible_chars, bible_tags = extract_bible_limits\(social_bible_text\)/, "platform limits must always be parsed from the full canonical Social Bible");
  assert.ok(groqWorkflow.includes('read_markdown_section(pathlib.Path("bible/SONGS-BIBLE.md"), heading)'), "Songs Bible rules are read from the Bible.");
  assert.match(groqWorkflow, /source_line = re\.sub\(r"\^\\s\*\[-\*\]\\s\+", "", ln\)/, "Bible limit extraction must parse Markdown bullet lines");
  assert.match(groqWorkflow, /"response_format": \{[\s\S]{0,420}"type": "json_schema"[\s\S]{0,220}"strict": True[\s\S]{0,260}"properties": response_properties[\s\S]{0,140}"required": response_required[\s\S]{0,120}"additionalProperties": False/, "main campaign uses strict JSON schema for every selected asset field");
  assert.ok(groqWorkflow.includes("estimated_total_tokens > 7900"), "main campaign reserves input and output within a bounded request budget");
  assert.ok(groqWorkflow.includes('locals().get("finish_reason") == "length"'), "truncated Groq responses are rejected instead of accepted as complete");
  assert.match(groqWorkflow, /request_body = json\.dumps\([\s\S]{0,120}"model": "openai\/gpt-oss-120b"/, "main campaign uses the original Groq GPT-OSS 120B model");
  assert.match(groqWorkflow, /repair_body = json\.dumps\([\s\S]{0,120}"model": "openai\/gpt-oss-120b"/, "targeted originality repair uses the same original Groq GPT-OSS 120B model");
  assert.match(groqWorkflow, /press_request = json\.dumps\([\s\S]{0,120}"model": "openai\/gpt-oss-120b"/, "press copy remains on the original Groq GPT-OSS 120B model");
  assert.doesNotMatch(groqWorkflow, /TWO-SOURCE SONGS BIBLE LAW:|DAILY ORIGINALITY LAW:|VIDEO BRIEF LAW:/, "workflow must not carry a second copy of Bible rules.");
  const titleNormalizerStart = groqWorkflow.indexOf("def normalize_title_spacing(");
  const titleNormalizerEnd = groqWorkflow.indexOf("\\n          def clean_line", titleNormalizerStart);
  const titleNormalizer = groqWorkflow.slice(titleNormalizerStart, titleNormalizerEnd);
  assert.ok(titleNormalizer.includes("re.sub(title_pattern"), "title normalizer canonicalizes spacing with a bounded regex");
  assert.ok(!titleNormalizer.includes("return normalize_title_spacing"), "title normalizer must not recurse into itself");
  assert.ok(groqWorkflow.includes('"type": "json_schema"') && groqWorkflow.includes('"strict": True') && groqWorkflow.includes('"additionalProperties": False'), "main campaign enforces a strict object schema and validates the returned fields locally");
  assert.match(groqWorkflow, /press_request = json\.dumps\([\s\S]{0,120}"model": "openai\/gpt-oss-120b"/, "dedicated press story uses the original Groq GPT-OSS 120B model");
  assert.ok(groqWorkflow.includes("def flatten_campaign_value(value):"), "nested video brief objects must be converted into editable text");
  assert.ok(groqWorkflow.includes("Social Media Bible loaded from this repository"));
  assert.ok(groqWorkflow.includes('pathlib.Path("bible/SOCIAL-BIBLE.md")'));
  assert.ok(groqWorkflow.includes('pathlib.Path("catalog.json")'));
  assert.ok(groqWorkflow.includes('manifest_path = pathlib.Path("bible/SOCIAL-BIBLE.md")'));
  assert.ok(groqWorkflow.includes("SOCIAL_CAMPAIGN_MANIFEST_BEGIN"));
  assert.ok(groqWorkflow.includes('pathlib.Path("bible/SOCIAL-BIBLE.md")'));
  assert.doesNotMatch(groqWorkflow, /artist-profile\.md|links-and-rights\.md/);
  assert.ok(!groqWorkflow.includes("data/song-knowledge"));
  assert.ok(groqWorkflow.includes("parse_song_bible_record"));
  assert.ok(groqWorkflow.includes("verified_radio_plays"));
  assert.ok(groqWorkflow.includes('verified_facts = song_bible_context["verified_facts"]'), "selected song claims are sourced from the linked Songs Bible evidence.");
  assert.equal(groqWorkflow.split("usage_path.parent.mkdir(parents=True, exist_ok=True)").length - 1, 4, "every usage-ledger write must create campaign-output first");
  assert.ok(groqWorkflow.includes('"manual-groq-preview-" + run_id + ".json"'));
  assert.ok(groqWorkflow.includes('"manual-groq-preview-" + source_run_id + ".json"'));
  assert.ok(groqWorkflow.includes("A4 revision also requires source_run_id"));
  assert.ok(!groqWorkflow.includes("concurrency:"), "manual campaign runs must not be serialized by a concurrency lock");
  assert.ok(groqWorkflow.includes('"campaign-usage-" + (os.environ.get("GITHUB_RUN_ID") or "manual") + ".json"'));
  assert.ok(groqWorkflow.includes('glob("campaign-usage-*.json")'));
  assert.doesNotMatch(groqWorkflow, /agent-anna\/home|home-data\//);
  assert.doesNotMatch(groqWorkflow, /radio-allowlist|radio-controls|radio-schedule/);
  assert.doesNotMatch(contractWorkflow, /repository: agent-anna\/home|path: home-data/);
});

test("the campaign contains seven platform outputs, mandatory press and presenter copy", () => {
  for (const id of ['id:"tiktok"', 'id:"instagram"', 'id:"x"', 'id:"facebook"', 'id:"reels"', 'id:"shorts"', 'id:"youtube"']) {
    assert.ok(html.includes(id), "missing platform definition: " + id);
  }
  assert.ok(html.includes("pressEditor"));
  assert.ok(html.includes("buildFallbackPressRelease"));
  assert.ok(html.includes("djIntro"));
  assert.ok(html.includes("buildFallbackDjIntro"));
  assert.ok(html.includes("FOR IMMEDIATE RELEASE"));
});

test("Groq generation refuses an unlocked or changed presenter voice", () => {
  const start = html.indexOf("function campaignRequest(){");
  const end = html.indexOf("async function runGroqCampaign()", start);
  const request = html.slice(start, end);
  assert.match(request, /if\(!campaignVoice\|\|campaignVoice!==\$\("voiceSelect"\)\.value\)/);
  assert.ok(request.includes("voice:campaignVoice"));
  assert.ok(!request.includes('voice:campaignVoice||$("voiceSelect").value'));
  assert.match(html, /campaignVoice=""[\s\S]{0,120}VOICE NOT LOCKED/);
});

test("the complete international voice catalogue is present without a reduced fallback", () => {
  assert.ok(voices.length >= 300, "expected the existing full catalogue, got " + voices.length);
  assert.equal(new Set(voices.map(v => v.ShortName)).size, voices.length, "voice IDs must be unique");
  assert.ok(html.includes('SOCIAL_RAW+"voice-data/edge-tts-voices.json"'));
  assert.ok(html.includes("No reduced or invented voice list has been substituted"));
  assert.ok(!html.includes("Six Neural voice choices are available as fallback"));
});

test("all catalogue records are selectable from a visual CD artwork grid", () => {
  assert.ok(html.includes('id="songGrid"'));
  assert.ok(html.includes('class="record-grid"'));
  assert.ok(html.includes('function renderSongList(filter="")'));
  assert.ok(html.includes('button.className="record-card"'));
  assert.ok(html.includes('image.alt="Cover artwork for "+song.title'));
  assert.ok(html.includes('title.className="record-title"'));
  assert.ok(html.includes('grid.append(button)'));
  assert.ok(html.includes('matches.length+" of "+catalogue.songs.length+" records shown'));
});

test("all voices can be auditioned live without an MP3 export; MP3 is optional", () => {
  const previewStart = html.indexOf("async function previewCampaignText");
  const previewEnd = html.indexOf("function campaignAudioIdentity", previewStart);
  const preview = html.slice(previewStart, previewEnd);
  assert.ok(html.includes("function streamEdgePreview"));
  assert.ok(preview.includes("streamEdgePreview("));
  assert.ok(!preview.includes("runTts("), "live audition must not dispatch an MP3 job");
  assert.ok(!preview.includes("downloadBlob("), "live audition must not export an MP3");
  assert.ok(html.includes('TTS_REPO_API="https://api.github.com/repos/agent-anna/social"'));
  assert.ok(html.includes('runTts({task:"generate_mp3",text,voice:lock.voice,filename})'), "MP3 export remains optional");
  assert.ok(ttsWorkflow.includes("pip install --upgrade 'edge-tts"));
  assert.ok(ttsWorkflow.includes("generate_mp3"));
  assert.ok(ttsWorkflow.includes("refresh_voice_catalogue"));
  assert.ok(ttsWorkflow.includes("voice-data/edge-tts-voices.json"));
  assert.ok(!/cloudflare|azure|elevenlabs/i.test(ttsWorkflow));
});

test("README accurately separates live browser audition from optional MP3 export", async () => {
  const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");
  assert.match(readme, /browser-side Microsoft Edge Neural WebSocket preview/i);
  assert.match(readme, /does not dispatch an Actions job or create\/download an MP3/i);
  assert.match(readme, /Optional single and batch MP3 exports are separate, user-initiated GitHub Actions jobs/i);
  assert.doesNotMatch(readme, /Voice preview, single MP3 and batch MP3 generation all run server-side through Actions/i);
});

test("standalone press HTML export loads the dedicated external stylesheet", () => {
  assert.ok(html.includes('fetch("./social-maker.css",{cache:"no-cache"})'));
  assert.ok(html.includes("const styles=await response.text()"));
  assert.ok(html.includes('download("STRAYD-SINGLE-OF-THE-DAY-PRESS-RELEASE.html",standalone'));
});

test("offline press fallback uses the same exact radio fact and verified single CTA", () => {
  const start = html.indexOf("function buildFallbackPressRelease(song){");
  const end = html.indexOf("function fillStarterExtras", start);
  const fallback = html.slice(start, end);
  assert.ok(fallback.includes('readPressAnchor(standard,"Approved international radio fact")'));
  assert.ok(fallback.includes("song.platforms?.appleMusic"));
  assert.ok(fallback.includes("LISTEN TO THE SINGLE - APPLE MUSIC"));
  assert.ok(fallback.includes("WATCH THE OFFICIAL SONG VIDEO"));
  assert.ok(!fallback.includes("CATALOGUE VIDEO LINK:"));
});
test("press release adds only a verified song-specific listening destination from the master catalogue", () => {
  assert.ok(socialBible.includes("platforms.appleMusic.url"));
  assert.ok(socialBible.includes("top-level `youtube` field"));
  assert.ok(socialBible.includes("Never substitute `liveAlbum`, `portal`"));
  assert.ok(groqWorkflow.includes('track.get("platforms")'));
  assert.ok(groqWorkflow.includes("LISTEN TO THE SINGLE - APPLE MUSIC"));
  assert.ok(groqWorkflow.includes('_apple_metadata.get("trackId")'));
  assert.ok(groqWorkflow.includes("[?&]i="), "Apple Music destination must be a track URL, not an album or artist page");
  assert.ok(groqWorkflow.includes("WATCH THE OFFICIAL SONG VIDEO"));
  assert.ok(groqWorkflow.includes("https://www.youtube.com/"));
  assert.ok(!groqWorkflow.includes("CATALOGUE VIDEO LINK:"));
});
test("A4 press-fit revision validates the exact Bible radio fact rather than stale paraphrased wording", () => {
  assert.ok(groqWorkflow.includes('_revision_anchor("Approved international radio fact")'));
  assert.ok(!groqWorkflow.includes("11 countries across six continents, with 12 radio spins"));
});
test("press release reads the exact approved radio fact from the Press Release Standard", () => {
  assert.ok(groqWorkflow.includes('press_anchor("Approved international radio fact")'));
  assert.ok(!groqWorkflow.includes("Verified world radio reach"));
  assert.ok(groqWorkflow.includes("exact approved artist biography and international radio fact"));
  assert.ok(pressStandard.includes("**Approved international radio fact**"));
});

test("press PDF uses the designed A4 HTML publication rather than the legacy canvas renderer", () => {
  const start = html.indexOf("function savePdf(title,text,kind){");
  const end = html.indexOf("function printOneAsset", start);
  const save = html.slice(start, end);
  const pressStart = save.indexOf("if(pressMode)");
  const pressEnd = save.indexOf("const song=campaignSong||selected", pressStart);
  const press = save.slice(pressStart, pressEnd);
  assert.ok(press.includes("renderPressPreview();"));
  assert.ok(press.includes("window.print();"));
  assert.ok(!press.includes("makePdfBlob("));
  assert.ok(press.includes("Choose SAVE AS PDF as the destination"));
  assert.ok(stylesheet.includes("min-height:297mm"));
  assert.ok(html.includes('id="pressPreview"'));
});

test("press artwork uses the workflow's 60mm A4 layout standard", () => {
  assert.match(stylesheet, /\.pr-hero\s*\{\s*display:\s*grid;\s*grid-template-columns:\s*60mm minmax\(0,1fr\);/);
  assert.match(stylesheet, /\.pr-art\s*\{\s*display:\s*block;\s*width:\s*60mm;\s*height:\s*60mm;/);
  assert.match(stylesheet, /\.pr-art-missing\s*\{\s*display:\s*flex;\s*width:\s*60mm;\s*height:\s*60mm;/);
  assert.ok(groqWorkflow.includes("PRESS RELEASE STANDARD:\\n") && groqWorkflow.includes("press_standard_text"), "the dedicated press stage receives the complete Bible A4 layout standard");
});

test("drafts remain editable and manual approval is preserved", () => {
  assert.ok(html.includes("function saveDraft"));
  assert.ok(html.includes('publishing:"manual only"'));
  assert.ok(html.includes("draft - not approved"));
  assert.ok(html.includes("GITHUB PAT / SESSION ONLY"));
});

test("voice labels correctly extract country and clean fallback display names", () => {
  const nameStart = html.indexOf("function voiceChoiceName(v){");
  const countryStart = html.indexOf("function voiceChoiceCountry(v){", nameStart);
  const nextStart = html.indexOf("function voiceSearchRender(){", countryStart);
  assert.ok(nameStart >= 0 && countryStart > nameStart && nextStart > countryStart, "voice label formatters exist");
  const context = vm.createContext({});
  vm.runInContext(html.slice(nameStart, nextStart), context);
  assert.equal(context.voiceChoiceCountry({ LocaleName: "English (Australia)", Locale: "en-AU" }), "Australia");
  assert.equal(context.voiceChoiceCountry({ LocaleName: "Thai (Thailand)", Locale: "th-TH" }), "Thailand");
  assert.equal(context.voiceChoiceName({ ShortName: "en-AU-NatashaNeural" }), "Natasha");
  assert.equal(context.voiceChoiceName({ ShortName: "", FriendlyName: "Microsoft Aria Online (Natural) - English (United States)" }), "Aria");
});


test("the operator-facing help correctly separates live voice audition from MP3 export", () => {
  assert.ok(html.includes("TEST VOICE and READ audition the selected Neural voice directly in Microsoft Edge"));
  assert.ok(html.includes("without creating an MP3 or dispatching a GitHub Actions job"));
  assert.ok(html.includes("Optional MP3 export uses the session token to dispatch the free GitHub Actions workflow"));
  assert.ok(!html.includes("Server-side voice previews"));
  assert.match(html, /id="ghPat" type="password"/);
});


test("only selected social platforms are sent to Groq and validated", () => {
  assert.match(html, /only selected channels are sent to Groq and generated/i);
  assert.match(html, /const selectedSpecs=specs\.filter\(platform=>outputEnabled\(platform\.id\)\)/);
  assert.match(html, /platforms:selectedSpecs/);
  assert.match(html, /selectedIds=campaign\.platforms\.map\(platform=>platform\.id\)/);
  assert.match(html, /const missingSelected=selectedIds\.filter/);
  assert.match(groqWorkflow, /requested_platforms = campaign\.get\("platforms"\)/);
  assert.match(groqWorkflow, /response_properties = \{"djIntro": \{"type": "string"\}\}/);
  assert.match(groqWorkflow, /response_required = \["djIntro"\]/);
  assert.match(groqWorkflow, /response_properties\[field\] = \{"type": "string"\}/);
  assert.match(groqWorkflow, /for _platform_id in selected_platform_ids/);
  assert.match(groqWorkflow, /_platform_texts = \["ytDesc" if pid == "youtube" else pid for pid in selected_platform_ids\]/);
  assert.doesNotMatch(groqWorkflow, /Write the seven platform-native social posts/);
  assert.doesNotMatch(groqWorkflow, /render_mp3_only/);
});


test("the Social Media Bible and press section carry the approved campaign facts", () => {
  assert.match(socialBible, /11 COUNTRIES · 6 CONTINENTS · 12 RADIO SPINS/);
  for (const country of ["Montenegro", "Nigeria", "Philippines", "Australia", "Chile", "Canada", "Indonesia", "France", "Thailand", "USA", "Ecuador"]) {
    assert.ok(socialBible.includes(country), "missing artist-confirmed radio country: " + country);
  }
  assert.match(socialBible, /12 radio spins is not 12 radio stations/i);
  assert.match(pressStandard, /ONE ARTIST\. 150\+ SONGS\. A NEW MUSIC DISCOVERY EVERY DAY\./);
  assert.doesNotMatch(pressStandard, /A NEW STRAYD DISCOVERY EVERY DAY/);
  assert.match(pressStandard, /11 COUNTRIES · 6 CONTINENTS · 12 RADIO SPINS/i);
  assert.match(socialBible, /free to share once bought/i);
  assert.match(socialBible, /share their purchased copy for noncommercial purposes/i);
  assert.match(socialBible, /does not grant commercial, advertising, brand, sync, sublicensing or AI-training rights/i);
  assert.match(socialBible, /Buy the MP3, own your copy and share it for noncommercial purposes/i);
  assert.doesNotMatch(socialBible, /Never grant listener, commercial, advertising, redistribution or AI-training rights/);
});

test("Songs Bible has exactly one evidence and radio-history entry for every root catalogue song", () => {
  const entries = [...songsBible.matchAll(/^### SONG: ([^|]+) \| (.+)$/gm)].map(match => ({ id: match[1].trim(), title: match[2].trim() }));
  assert.equal(entries.length, catalogue.songs.length);
  assert.equal(new Set(entries.map(entry => entry.id)).size, entries.length);
  for (const song of catalogue.songs) {
    const matches = entries.filter(entry => entry.id === song.id);
    assert.equal(matches.length, 1, "one Songs Bible entry for " + song.id);
    assert.equal(matches[0].title, song.title, "exact title match for " + song.id);
  }
  assert.match(songsBible, /#### Verified song facts/);
  assert.match(songsBible, /#### Radio play history/);
  assert.match(songsBible, /#### Artist-approved editorial notes/);
  assert.match(songsBible, /\[verified\].*YYYY-MM-DD/);
  assert.match(groqWorkflow, /parse_song_bible_record/);
  assert.match(groqWorkflow, /verified_radio_plays/);
  assert.match(groqWorkflow, /Songs Bible verified radio-play history/);
  assert.match(groqWorkflow, /song_bible_context = parse_song_bible_record\(songs_bible_text, song_id, title\)/);
  assert.match(html, /getSongBibleInfo\(song\)\.radioPlays/);
  assert.doesNotMatch(groqWorkflow, /track\.get\("facts"\)/);
  assert.doesNotMatch(html, /track\\.get\\("facts"\\)/);
});

test("explicit Social song selection is resolved against the Social master catalogue", () => {
  assert.match(groqWorkflow, /submitted_song = campaign\.get\("song"\)/);
  assert.match(groqWorkflow, /The explicitly selected Social song is not present in the canonical Social master catalogue/);
  assert.match(groqWorkflow, /The submitted Social song title does not match its canonical Social catalogue record/);
  assert.match(groqWorkflow, /track = songs\[idx\]/);
  assert.doesNotMatch(groqWorkflow, /radio-allowlist|radio-controls|radio-schedule/);
});

test("Social artwork picker reads the one Social master catalogue without Radio filtering", () => {
  assert.match(html, /CATALOG_PATH="catalog\.json"/);
  assert.match(html, /getSongBibleInfo\(song\)\.radioPlays/);
  assert.match(html, /MASTER SONG JSON/);
  assert.doesNotMatch(html, /catalogueFilter|populateCatalogueFilter|RELEASE CLASS|Source type:/);
  assert.doesNotMatch(html, /radioFilter|RADIO OFF|radio-controls\.json|radio-schedule\.json/);
  assert.match(html, /button\.dataset\.songId/);
  assert.match(html, /song\.art/);
});

test("rendered selected platform cards fall back to offline starter copy when saved copy is blank", () => {
  assert.match(html, /const defaults=selected\?buildDrafts\(selected\):\{\}/);
  assert.match(html, /savedValue\.trim\(\)\?savedValue:String\(defaults\[p\.id\]\|\|""\)/);
  assert.match(html, /String\(defaults\.youtubeTitle\|\|""\)/);
});

test("the full master-catalogue title is preserved as one complete song identity", () => {
  assert.match(socialBible, /Catalogue title integrity - mandatory/);
  assert.match(socialBible, /Preserve it exactly, including every parenthetical phrase/);
  assert.match(socialBible, /Never split a title into two conceptual halves/);
  assert.match(socialBible, /Use the complete title as an identification and discovery clue/);
});


test("Groq campaign and Edge TTS workflows run only from the public Social main branch", () => {
  assert.match(groqWorkflow, /Refuse production-branch execution/);
  assert.match(groqWorkflow, /GITHUB_REF_NAME.*main/);
  assert.doesNotMatch(groqWorkflow, /cleanup\/two-bibles-one-catalogue/);
  assert.match(groqWorkflow, /Production branches are protected/);
  assert.match(ttsWorkflow, /Refuse production-branch execution/);
  assert.match(ttsWorkflow, /GITHUB_REF_NAME.*main/);
  assert.doesNotMatch(ttsWorkflow, /cleanup\/two-bibles-one-catalogue/);
  assert.match(ttsWorkflow, /Production branches are protected/);
});;

test("app workflow dispatch follows the selected Social source branch and voice labels omit provider branding", () => {
  assert.match(html, /const BRANCH_NAME=SOCIAL_BRANCH/);
  assert.match(html, /const TTS_BRANCH_NAME=SOCIAL_BRANCH/);
  assert.match(html, /voiceChoiceName\(chosen\)/);
  assert.match(html, /voiceChoiceCountry\(chosen\)/);
  assert.doesNotMatch(html, /chosen\.FriendlyName/);
  assert.doesNotMatch(html, /Microsoft Neural/);
});

test("platform selection has one implementation and no unused selector helper", () => {
  assert.match(html, /const selectedSpecs=specs\.filter\(platform=>outputEnabled\(platform\.id\)\)/);
  assert.doesNotMatch(html, /function selectedPlatformIds\(/);
});


test("Groq extracts selected Social Media Bible sections using the Social config", () => {
  assert.match(groqWorkflow, /def extract_social_section\(heading_name\)/);
  assert.match(groqWorkflow, /manifest\.get\("campaignSections"/);
  assert.match(groqWorkflow, /manifest\.get\("campaignSubsections"/);
  assert.match(groqWorkflow, /social_context_bytes > 32000/);
  assert.ok(groqWorkflow.includes("Every manifest entry is a selector into the authoritative Bible."));
  assert.ok(groqWorkflow.includes("social_sections = [extract_social_section(name) for name in section_names]"));
  assert.ok(groqWorkflow.includes("voice_standard_context, songs_bible_prompt"));
  assert.doesNotMatch(groqWorkflow, /Selected platform psychology is supplied separately|Do not put dates in social posts|obey every supplied character and hashtag limit/);
  assert.ok(socialBible.includes("Do not add dates to social posts, YouTube titles or descriptions."));
  assert.ok(socialBible.includes("Every publishable social caption must include relevant, searchable hashtags within the exact platform limits below."));
  assert.ok(groqWorkflow.includes('"4. Seven supported platform laws - distinct audience psychology"'));
  assert.ok(groqWorkflow.includes('"4A. Reels and Shorts - promotional video, not playback selection"'));
  assert.ok(groqWorkflow.includes('"9. Platform limits"'));
  assert.doesNotMatch(groqWorkflow, /item\["binding_psychology_rule"\]/);
  assert.ok(groqWorkflow.includes('item["character_limit"] = bible_limits["character_limit"]'));
  assert.ok(groqWorkflow.includes("youtube_description_length_match"));
  assert.ok(groqWorkflow.includes("strategic_law_sections = [name for name in section_names if name.startswith(\"LAW #\")]"));
  assert.ok(groqWorkflow.includes("must select all 19 strategic laws"));
  assert.doesNotMatch(groqWorkflow, /and not name\.startswith\("LAW #"/, "the writer must not filter out the strategic laws");
  assert.ok(groqWorkflow.includes("YouTube Video description is only"));
  assert.ok(socialBible.includes("target 4,200-4,800 characters"));
  assert.ok(socialBible.includes("hard minimum 3,800"));
  assert.ok(groqWorkflow.includes('return "\\n".join('), "nested platform fields use real line breaks, not literal backslash-n text");
  assert.ok(groqWorkflow.includes('key_text.casefold() == "platforms"'), "nested platform JSON is explicitly unpacked into Social asset fields");
  assert.ok(groqWorkflow.includes('key_text.casefold() in ("youtube", "youtubevideo", "yt")'), "nested and top-level YouTube fields map to the exact title and description assets");
  assert.ok(groqWorkflow.includes("do not nest them inside a platforms object"), "Groq is asked for the exact flat response keys");
  assert.ok(groqWorkflow.includes("replace_video_publishable_section"), "original Reels/Shorts production sections survive caption repair");
  assert.ok(groqWorkflow.includes('return original.rstrip() + "\\n\\n" + heading + ": " + replacement_text'), "missing publishable video sections are added without replacing the production brief");
  assert.ok(groqWorkflow.includes('VOICEOVER SCRIPT: NONE'), "video briefs receive the explicit NONE fallback when no voiceover is supplied");
  assert.ok(groqWorkflow.includes("comparison_drafts"), "targeted repair receives only the drafts involved in failed comparisons");
  assert.ok(groqWorkflow.includes('extract_social_section("4A. Reels and Shorts - promotional video, not playback selection")'), "targeted repair reads the video production standard from the Bible.");
  assert.ok(groqWorkflow.includes("repair_estimated_input_tokens + 1300 > 4000"), "targeted repair reserves sufficient output within its bounded budget");
  assert.ok(groqWorkflow.includes('"canonical_originality_standards"'), "targeted repair receives originality standards read from the Bible.");
  assert.ok(groqWorkflow.includes('"canonical_originality_standards"'), "repair reads originality standards from the Bible.");
  assert.ok(groqWorkflow.includes('"max_tokens": 1300'), "targeted repair has enough output room for all selected platform repairs");
  assert.ok(groqWorkflow.includes("time.sleep(65)"), "a single 429 retry waits long enough for the model TPM window to clear");
});

test("the Social Media Bible and presenter context fit the Groq prompt budget", () => {
  const extractSection = (source, headingName) => {
    const rows = source.split(String.fromCharCode(10));
    let active = false;
    const found = [];
    for (const row of rows) {
      const heading = row.match(/^\s*##\s+(.+?)\s*$/);
      if (heading) {
        if (active) break;
        active = heading[1].trim() === headingName;
        if (active) found.push(row);
        continue;
      }
      if (active) found.push(row);
    }
    assert.ok(active, "required Social Bible section exists: " + headingName);
    return found.join(String.fromCharCode(10)).trim();
  };
  const extractSubsection = (source, sectionName, subsectionName) => {
    const section = extractSection(source, sectionName).split(String.fromCharCode(10));
    let active = false;
    const found = [];
    for (const row of section) {
      const heading = row.match(/^\s*###+\s+(.+?)\s*$/);
      if (heading) {
        if (active) break;
        active = heading[1].trim() === subsectionName;
        if (active) found.push(row);
        continue;
      }
      if (active) found.push(row);
    }
    assert.ok(active, "required Social Bible subsection exists: " + subsectionName);
    return found.join(String.fromCharCode(10)).trim();
  };
  const names = campaignManifest.campaignSections[campaignManifest.platformPsychologyFile]
    .filter(name => ![
      "1. Purpose: one song, a coordinated media campaign",
      "2. Authority and source of truth",
      "3. The campaign's psychological sequence",
      "2A. Verified international radio reach",
      "6. Ethical promotional click psychology",
      "4A. Reels and Shorts production brief - mandatory",
      "4B. Hashtag requirement - mandatory for publishable social copy",
      "5. Originality law",
      "5A. Daily originality across campaign dates - mandatory",
      "8. Spoken-readiness and later radio dialogue",
      "11. Rights, publishing and final approval",
      "10. Visual identity"
    ].includes(name))
    .filter(name => !name.startsWith("LAW #"));
  const socialSections = names.map(name => extractSection(socialBible, name));
  const dailyOriginality = "DAILY ORIGINALITY LAW (condensed from Social Media Bible sections 5 and 5A): Write every day's five core written platforms from a fresh song-specific angle and confirmed context. Do not recycle prior hooks, openings, metaphors, questions, story angles, sentence structures, calls to action or sign-offs with only the title or date changed. Keep each platform genuinely native; never recycle one caption with only tags or format changed. Keep each platform's distinct audience psychology. Reels and Shorts need separate visual hooks, edit plans, excerpts and on-screen text. Compare recent approved campaign records when available; otherwise never claim a cross-day comparison was performed. Always apply the within-day originality gate. Shared verified factual anchors are allowed. Use curiosity gaps, surprise, contrast, belonging and discovery ethically; never deceive or make false claims. Strategy: make each song a fresh entry into the wider STRAYD scene via verified destinations; use natural SEO and AI-discoverable context; adapt verified ideas to each platform without copying captions; sequence attention, trust, engagement, streaming and direct support.";
  const sequence = extractSubsection(socialBible, "1. Purpose: one song, a coordinated media campaign", "The 10-part operating sequence");
  const voiceNames = ["Presenter identity", "Spoken audio", "Broadcast workflow"];
  const voiceContext = voiceNames.map(name => extractSection(voiceStandard, name));
  const videoBrief = "VIDEO BRIEF LAW: Reels and Shorts are distinct vertical 9:16 production briefs, not captions alone. Include opening frame and first-second hook, shot-by-shot visual sequence, exact on-screen text, optional VOICEOVER SCRIPT (or NONE), artist-approved excerpt instruction, end card, and separate publishable caption/description. Shorts also requires a separate title. Keep the two formats creatively distinct.";
  const songsRules = "SONGS BIBLE - CATALOGUE AND EVIDENCE RULES:\n\n" + [
    "1. The two-source contract",
    "2. One entry for every song",
    "3. Evidence format - append, never guess",
    "4. How Social uses new radio history",
    "5. Catalogue maintenance and expansion",
    "6. Boundaries"
  ].map(name => extractSection(songsBible, name)).join(String.fromCharCode(10)+String.fromCharCode(10));
  const context = [...socialSections, dailyOriginality, videoBrief, sequence, voiceContext.join(String.fromCharCode(10)+String.fromCharCode(10)), songsRules]
    .join(String.fromCharCode(10)+String.fromCharCode(10));
  assert.ok(Buffer.byteLength(context, "utf8") <= 32000, "selected Social Bible, presenter and Songs Bible context must fit its dedicated budget");
  assert.match(context, /## 4\. Seven supported platform laws - distinct audience psychology/);
  assert.match(context, /Required video-production brief structure/);
  assert.match(context, /Originality law - mandatory, measurable/);
});

test("press release HTML and PDF do not append ownership or rights footers", () => {
  assert.match(pressStandard, /Do not add an ownership paragraph, legal footer or rights statement/);
  assert.match(html, /if\(!pressMode\)ctx\.fillText\(approvedOwnershipFooter\(\)/);
  assert.match(html, /if\(block\.toLowerCase\(\)\.startsWith\(\("© "\+catalogueArtist\(\)\)\.toLowerCase\(\)\)\)return ""/);
  assert.doesNotMatch(html, /hasFooter/);
  assert.doesNotMatch(html, /approvedOwnershipFooter\(\)\)<\/div>'\)\+'<\/article>/);
});


test("the mandatory spoken DJ intro includes the DVS RADIO noncommercial MP3 share CTA", () => {
  assert.match(socialBible, /DVS RADIO purchase\/share call to action/i);
  assert.match(socialBible, /Keep URLs and hashtags out of speech/i);
  assert.match(socialBible, /not controlled by the optional social-post bundle CTA/i);
  assert.match(socialBible, /share your purchased copy for noncommercial purposes/i);
  assert.match(socialBible, /share your purchased copy for noncommercial purposes/i);
  assert.match(html, /function buildFallbackDjIntro[\s\S]*?share your purchased copy for noncommercial purposes/i);
});

test("MP3 bundle purchase CTA is opt-in and never a default press destination", () => {
  assert.match(html, /id="outBundle"/);
  assert.doesNotMatch(html, /id="outBundle" checked/);
  assert.match(html, /support_cta:outputEnabled\("bundle"\)/);
  assert.match(html, /pressDestinations\(rights,outputEnabled\("bundle"\)\)/);
  const start = html.indexOf("function pressDestinations(rights,includeBundle=false){");
  const end = html.indexOf("function buildFallbackDjIntro", start);
  assert.ok(start >= 0 && end > start, "optional destination filter exists");
  const context = vm.createContext({});
  vm.runInContext(html.slice(start, end), context);
  const rights = [
    "## Press release destinations",
    "- DVS RADIO / STRAYD SCENE: https://radio.strayd.com/",
    "- MP3 + cover art bundle: https://tinyurl.com/martinstrayd",
    "- Official website: https://strayd.com"
  ].join(String.fromCharCode(10));
  assert.doesNotMatch(context.pressDestinations(rights), /MP3 \+ cover art bundle/);
  assert.match(context.pressDestinations(rights, true), /MP3 \+ cover art bundle: https:\/\/tinyurl\.com\/martinstrayd/);
  assert.match(groqWorkflow, /support_cta = campaign\.get\("support_cta"\) is True/);
  assert.match(groqWorkflow, /if not support_cta:/);
  assert.match(socialBible, /Never force a payment ask into every post/i);
  assert.match(socialBible, /only when appropriate, make an optional, transparent MP3 \+ cover art bundle invitation/i);
  assert.match(groqWorkflow, /support_destination/);
});


test("the Groq workflow rejects unsupported run modes instead of silently falling through", () => {
  assert.match(groqWorkflow, /run_mode not in \{"text_only", "press_fit_revision"\}/);
  assert.match(groqWorkflow, /Unsupported Groq workflow mode/);
  assert.doesNotMatch(groqWorkflow, /render_mp3_only/);
});


test("the service worker refreshes the app shell from network before using offline cache", () => {
  assert.doesNotThrow(() => new vm.Script(serviceWorker));
  assert.match(serviceWorker, /social-maker-shell-v5/);
  assert.match(serviceWorker, /strayd-stage1-shell-/);
  assert.match(serviceWorker, /self\.skipWaiting\(\)/);
  assert.match(serviceWorker, /self\.clients\.claim\(\)/);
  assert.match(serviceWorker, /fetch\(request, \{ cache: isAppShell \? "no-cache" : "default" \}\)/);
  assert.match(serviceWorker, /catch\(\(\)\s*=>\s*caches\.match\(isAppShell \? "\.\/index\.html" : request\)/);
  assert.doesNotMatch(serviceWorker, /caches\.match\(event\.request\)\.then\(hit\s*=>\s*hit\s*\|\|\s*fetch/);
});


test("Social root package includes the dedicated Social Maker stylesheet", () => {
  assert.ok(html.includes('href="./social-maker.css"'));
  assert.match(previewWorkflow, /social-maker\.css/);
  assert.match(previewWorkflow, /_site\/index\.html/);
});;

test("Social Pages workflow checks the full master catalogue and voice package", () => {
  assert.match(previewWorkflow, /catalog\.json/);
  assert.match(previewWorkflow, /_site\/catalog\.json/);
  assert.doesNotMatch(previewWorkflow, /data\/catalog|social-config|catalog\.schema/);
  assert.match(previewWorkflow, /voice-data\/edge-tts-voices\.json/);
  assert.match(previewWorkflow, /operator-admin\.html/);
  assert.match(previewWorkflow, /bible\/SOCIAL-BIBLE\.md/);
  assert.match(previewWorkflow, /bible\/SONGS-BIBLE\.md/);
  assert.match(previewWorkflow, /for path in README\.md bible campaign-output catalog\.json index\.html operator-admin\.html social-maker\.css sw\.js voice-data/);
  assert.match(previewWorkflow, /cp -a "\$path" _site\//);
  assert.match(previewWorkflow, /cp -a "\$path" _site\//);
});;


test("the Social Media Bible defines selected-platform output and short DJ-intro scope", () => {
  assert.match(socialBible, /only the selected platform-native promotional outputs \(up to seven\)/);
  assert.match(socialBible, /a distinct short natural DJ spoken intro/);
  assert.match(socialBible, /Full connected Radio Stage B dialogue is produced later by the Radio workflow/);
  assert.match(socialBible, /## 4\. Seven supported platform laws - distinct audience psychology/);
  for (const platform of ["TikTok", "Instagram", "X", "Facebook", "YouTube Video", "Instagram Reels", "YouTube Shorts"]) assert.ok(socialBible.includes(platform));
  assert.match(socialBible, /Stage A also produces/);
});


test("press release and short DJ intro are mandatory, not misleading toggles", () => {
  assert.match(html, /PRESS RELEASE - REQUIRED/);
  assert.match(html, /SHORT DJ INTRO - REQUIRED/);
  assert.doesNotMatch(html, /id="outPress"|id="outDj"/);
  assert.match(html, /const outputCheckboxes=\{bundle:'outBundle'/);
  assert.match(html, /function outputEnabled\(id\)\{const key=outputCheckboxes\[id\];return !key\|\|/);
});


test("video READ, Neural preview and MP3 use only the explicit voiceover section", () => {
  const start = html.indexOf("function speechText(text){");
  const end = html.indexOf("function campaignAudioIdentity()", start);
  assert.ok(start >= 0 && end > start, "spoken text helpers exist");
  const context = vm.createContext({});
  vm.runInContext(html.slice(start, end), context);
  const brief = [
    "VIDEO CONCEPT: A title-led vertical clip.",
    "VOICEOVER SCRIPT:",
    "The title makes you curious. This is ADHD by STRAYD.",
    "ARTIST-APPROVED SONG EXCERPT: Insert the approved music excerpt.",
    "END CARD: DVS RADIO."
  ].join(String.fromCharCode(10));
  assert.equal(context.spokenAssetText("reels", brief), "The title makes you curious. This is ADHD by Strayed.");
  assert.equal(context.spokenAssetText("shorts", ["VOICEOVER SCRIPT: NONE", "SHOT LIST: no narration"].join(String.fromCharCode(10))), "");
  assert.equal(context.spokenAssetText("tiktok", "A platform post #STRAYD"), "A platform post");
  assert.match(html, /spokenAssetText\(id,\$\("asset_"\+id\)\.value\)/);
  assert.match(html, /text:spoken\}/);
  assert.ok(groqWorkflow.includes("VOICEOVER SCRIPT: NONE"), "nested video briefs are normalized to an explicit voiceover section");
  assert.match(groqWorkflow, /missing PUBLISHABLE CAPTION section/);
  assert.match(groqWorkflow, /missing PUBLISHABLE DESCRIPTION section/);
  assert.match(groqWorkflow, /Shorts title length/);
  assert.match(groqWorkflow, /hashtag_count/);
  assert.match(groqWorkflow, /character_limit_scope/);
  assert.match(groqWorkflow, /title_character_limit/);
  assert.match(socialBible, /explicit `VOICEOVER SCRIPT:` section when narration is supplied/);
  assert.match(socialBible, /PUBLISHABLE CAPTION:/);
  assert.match(socialBible, /SHORTS TITLE:/);
  assert.match(socialBible, /PUBLISHABLE DESCRIPTION:/);
});


test("video publication counters isolate caption, description and Shorts title", () => {
  const start = html.indexOf("function labeledSectionText(raw,label){");
  const end = html.indexOf("function updateCount(el){", start);
  assert.ok(start >= 0 && end > start, "labeled section parser exists");
  const context = vm.createContext({});
  vm.runInContext(html.slice(start, end), context);
  const nl = String.fromCharCode(10);
  const reels = ["VIDEO CONCEPT: title first", "PUBLISHABLE CAPTION: One short caption #STRAYD", "Second caption line", "END CARD: DVS RADIO"].join(nl);
  const shorts = ["SHORTS TITLE: ADHD | STRAYD", "FORMAT: 9:16", "PUBLISHABLE DESCRIPTION: A separate description #STRAYD", "END CARD: DVS RADIO"].join(nl);
  assert.equal(context.labeledSectionText(reels, "PUBLISHABLE CAPTION"), "One short caption #STRAYD Second caption line");
  assert.equal(context.labeledSectionText(shorts, "SHORTS TITLE"), "ADHD | STRAYD");
  assert.equal(context.labeledSectionText(shorts, "PUBLISHABLE DESCRIPTION"), "A separate description #STRAYD");
});


test("Shorts title limit is read from the Social Media Bible", () => {
  const start = html.indexOf("function platformRule(p){");
  const end = html.indexOf("function outputUrl", start);
  assert.ok(start >= 0 && end > start, "platform rule parser exists");
  const context = vm.createContext({socialBibleText: () => socialBible});
  vm.runInContext(html.slice(start, end), context);
  const rule = vm.runInContext('platformRule({id:"shorts",ruleName:"YouTube Shorts"})', context);
  assert.equal(rule.titleLimit, 100);
  assert.equal(rule.titleHashtagsAllowed, false);
  assert.ok(rule.limit > 0);
  assert.ok(rule.hashtags >= 0);
});


test("Groq enforces platform character, hashtag and title limits from the Social Media Bible", () => {
  assert.match(groqWorkflow, /platform_limit_specs = \{\}/);
  assert.match(groqWorkflow, /limit_match = re\.match/);
  assert.match(groqWorkflow, /Missing authoritative character and hashtag limits in the Social Media Bible/);
  assert.match(groqWorkflow, /youtube_title_line = next/);
  assert.match(groqWorkflow, /shorts_title_line = next/);
  assert.match(groqWorkflow, /character_limit_scope/);
  assert.match(groqWorkflow, /hashtag_count = len\(re\.findall/);
  assert.match(groqWorkflow, /title_hashtags_allowed/);
  assert.match(groqWorkflow, /Shorts title must not contain hashtags/);
  assert.match(groqWorkflow, /YouTube title must not contain hashtags/);
  assert.match(bible, /YouTube Shorts title: maximum 100 characters; no hashtags/);
  assert.match(bible, /YouTube title: maximum 100 characters/);
});


test("GitHub Actions use Node 24-compatible action releases", () => {
  assert.match(contractWorkflow, /groq-campaign\.yml/);
  assert.doesNotMatch(contractWorkflow, /dahl-dispatch/);
  assert.match(contractWorkflow, /actions\/checkout@v7/);
  assert.match(contractWorkflow, /actions\/setup-node@v7/);
  assert.match(groqWorkflow, /actions\/checkout@v7/);
  assert.match(ttsWorkflow, /actions\/checkout@v7/);
  assert.match(ttsWorkflow, /actions\/setup-python@v7/);
  assert.match(ttsWorkflow, /actions\/upload-artifact@v7/);
  assert.match(previewWorkflow, /actions\/checkout@v7/);
  assert.match(previewWorkflow, /actions\/configure-pages@v6/);
  assert.match(previewWorkflow, /actions\/upload-pages-artifact@v5/);
  assert.match(previewWorkflow, /actions\/deploy-pages@v5/);
});


test("legacy catalogue URL prefixes are resolved centrally, not duplicated in song records", () => {
  assert.match(socialBible, /Legacy artist portal prefix/);
  assert.match(socialBible, /Legacy artwork prefix/);
  assert.match(socialBible, /replace only that prefix with its matching canonical base/);
  assert.match(socialBible, /noncommercial purposes/);
  assert.match(socialBible, /does not grant commercial, advertising, brand, sync, sublicensing or AI-training rights/);
});


test("Social app uses main-branch campaign wording and independently runnable MP3 jobs", () => {
  assert.doesNotMatch(html, /isolated branch workflow|isolated branch Actions run/i);
  assert.match(html, /Social main-branch workflow/);
  assert.doesNotMatch(ttsWorkflow, /^\s*concurrency:/m, "manual MP3 jobs must not be serialized by a workflow concurrency lock");
});

test("Groq result handoff is bound to the exact run and dispatch seed", () => {
  assert.match(html, /result\.run_id/);
  assert.match(html, /result\.dispatch_seed/);
  assert.match(html, /display_title/);
  assert.match(html, /includes\(seed\)/);
  assert.match(groqWorkflow, /run-name: Social campaign/);
  assert.match(html, /selectedIds\.length\+" selected social asset/);
  assert.doesNotMatch(html, /Seven posts, DJ intro/);
  assert.match(groqWorkflow, /"run_id": os\.environ\.get\("GITHUB_RUN_ID"/);
  assert.match(groqWorkflow, /"dispatch_seed": caller_seed/);
});


test("operator artwork admin edits the same catalogue at the correct root branch", async () => {
  const operator = await readFile(new URL("../operator-admin.html", import.meta.url), "utf8");
  const start = operator.indexOf("<script>");
  const end = operator.lastIndexOf("</script>");
  assert.ok(start >= 0 && end > start);
  assert.doesNotThrow(() => new vm.Script(operator.slice(start + 8, end)));
  assert.ok(operator.includes('CATALOG_PATH="catalog.json"'));
  assert.ok(operator.includes('id="grid"'));
  assert.ok(operator.includes('id="sourceFilter"'));
  assert.ok(operator.includes('id="selectVisible"'));
  assert.ok(operator.includes('id="clearVisible"'));
  assert.ok(operator.includes('id="saveMaster"'));
  assert.ok(operator.includes('id="saveSelection"'));
  assert.ok(operator.includes('id="selectionStats" role="status" aria-live="polite"'));
  assert.ok(operator.includes('id="saveSummary" role="status" aria-live="polite"'));
  assert.ok(operator.includes("socialEnabled:selectedIds.has(song.id)"));
  assert.ok(!operator.includes("agent-anna/home"));
  assert.ok(!operator.includes("social-selection.json"));
  assert.ok(operator.includes('BRANCH="main"'), "Advanced Admin reads and writes the live Social main catalogue");
  assert.ok(operator.includes('loadJson(raw(BRANCH,CATALOG_PATH))'), "Advanced Admin loads the same JSON path as Social Maker");
  assert.ok(operator.includes('apiWrite(CATALOG_PATH,BRANCH'), "Both Admin save actions update the one master JSON");
  assert.ok(operator.includes("live Social Maker reads this same main catalogue"));
  assert.ok(operator.includes('SONGS_BIBLE_PATH="bible/SONGS-BIBLE.md"'));
  assert.ok(operator.includes('id="saveSongBible"'));
  assert.ok(operator.includes("apiWriteText(SONGS_BIBLE_PATH,BRANCH"));
  assert.doesNotMatch(operator, /operator\/catalogue-review/);
  assert.ok(operator.includes('Authorization:"Bearer "+token()'));
  assert.ok(operator.includes('method:"PUT"'));
  assert.ok(operator.includes("Another operator changed the Social catalogue"));
  assert.ok(operator.includes('href="./index.html">BACK TO SOCIAL MAKER</a>'));
  assert.ok(!/localStorage|sessionStorage/.test(operator));
  assert.match(operator, /noindex,nofollow,noarchive/);
  assert.match(operator, /GitHub Pages is public hosting/);
});

test("Social Maker and Groq both enforce the operator switch in the one catalogue", () => {
  assert.ok(html.includes('song.socialEnabled!==false'));
  assert.ok(html.includes('song.socialEnabled!==undefined&&typeof song.socialEnabled!=="boolean"'));
  assert.ok(html.includes('const SOCIAL_BRANCH="main"'), "the live Social Maker reads only its own main branch");
  assert.ok(!html.includes("sourceBranch")&&!html.includes("social-preview"), "no migrated preview branch or query override remains");
  assert.ok(html.includes('const BRANCH_NAME=SOCIAL_BRANCH'));
  assert.ok(html.includes('const TTS_BRANCH_NAME=SOCIAL_BRANCH'));
  assert.ok(catalogue.songs.every(song => song.socialEnabled === undefined || typeof song.socialEnabled === "boolean"));
  assert.match(songsBible, /Optional operator campaign switch/);
  assert.ok(socialBible.includes("operator catalogue page changes only the `socialEnabled` field"));
  assert.match(groqWorkflow, /eligible_songs = \[item for item in songs if item\.get\("socialEnabled"\) is not False\]/);
  assert.match(groqWorkflow, /The selected song is EXCLUDED from Social by the operator/);
});

test("Social Maker publishes directly at the /social/ Pages root from main", () => {
  assert.match(previewWorkflow, /branches:\s*\n\s*- main/);
  assert.match(previewWorkflow, /name: Social Maker - publish the live \/social\/ root/);
  assert.match(previewWorkflow, /on:\s*\n\s*push:/);
  assert.match(previewWorkflow, /name: github-pages/);
  assert.match(previewWorkflow, /actions\/upload-pages-artifact/);
  assert.match(previewWorkflow, /path: _site/);
  assert.match(previewWorkflow, /for path in README\.md bible campaign-output catalog\.json index\.html operator-admin\.html social-maker\.css sw\.js voice-data/);
  assert.match(previewWorkflow, /cp -a "\$path" _site\//);
  assert.match(previewWorkflow, /_site\/index\.html/);
  assert.match(previewWorkflow, /_site\/operator-admin\.html/);
  assert.match(previewWorkflow, /workflow_dispatch:/);
  assert.doesNotMatch(previewWorkflow, /social-preview/);
});;

test("Social catalogue selection is a separate admin page and release class is distinct from video availability", () => {
  assert.equal(catalogue.songs.find(song => song.title === "One Two Threesome (Club Dominance MIX)")?.sourceType, "official-release");
  assert.equal(catalogue.songs.find(song => song.title === "Queen Meets King (Queen of Click Bait Free Drink)")?.sourceType, "official-release");

  assert.ok(html.includes('href="./operator-admin.html"'), "Social Maker links to the separate catalogue selection/admin page");
  assert.ok(operatorAdmin.includes("Choose which records Social Maker may use"));
  assert.ok(operatorAdmin.includes("song.socialEnabled!==false"));
  assert.ok(!operatorAdmin.includes("RELEASE CLASS: "), "release classification stays internal, not operator-facing");
  assert.ok(operatorAdmin.includes("YOUTUBE VIDEO LINK: "));
  assert.ok(operatorAdmin.includes("APPLE MUSIC LISTING: "));
  assert.ok(!operatorAdmin.includes("YOUTUBE-ONLY CLASS + APPLE MUSIC METADATA"));
  assert.ok(operatorAdmin.includes("REVIEW: NO SONG-SPECIFIC YOUTUBE URL"));
  assert.ok(!html.includes("RELEASE CLASSIFICATION (NOT VIDEO LINK)"));
  assert.ok(!html.includes("Source type: "));
  assert.ok(!html.includes("RELEASE CLASS: "));
  assert.ok(!html.includes("catalogueFilter"));
  assert.ok(!html.includes("YOUTUBE VIDEO LINK: "));
  assert.ok(!html.includes("APPLE MUSIC LISTING: "));
  assert.ok(!html.includes("REVIEW: NO SONG-SPECIFIC YOUTUBE URL"));
  assert.ok(songsBible.includes("do not infer or rewrite it from a YouTube URL"));
  assert.ok(songsBible.includes("preserve the artist-confirmed `sourceType`"));
  assert.ok(html.includes('const SOCIAL_BRANCH="main"'), "the standalone Social app has one production source branch");
  assert.ok(!html.includes("social-preview"), "the old preview route is removed from the standalone app");
  assert.match(previewWorkflow, /branches:\s*\n\s*- main/);
});


test("every artwork catalogue record links to its canonical multi-page Bible entry", async () => {
  for (const song of catalogue.songs) {
    assert.ok(String(song.doc || "").startsWith("bible/songs/") && String(song.doc || "").endsWith(".md"), "Bible path for " + song.id);
    const page = await readFile(new URL("../" + song.doc, import.meta.url), "utf8");
    assert.ok(page.includes("### SONG: " + song.id + " | " + song.title), "exact song heading for " + song.id);
  }
  assert.ok(html.includes("loadSelectedSongBible"));
  assert.ok(html.includes("selected.doc"));
  assert.ok(operatorAdmin.includes("apiWriteText(song.doc"));
  assert.ok(groqWorkflow.includes("pathlib.Path(song_doc)"));
});


test("the native song selector is available to screen readers and keyboard users", () => {
  assert.match(html, /id="songSelect" class="visually-hidden-select" tabindex="0" aria-label="Choose a song by exact title from the Social catalogue"/);
  assert.doesNotMatch(html, /id="songSelect"[^>]*aria-hidden="true"/);
  assert.match(stylesheet, /\.visually-hidden-select:focus\s*\{[^}]*position:static/s);
});
