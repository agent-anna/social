import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const stylesheet = await readFile(new URL("../social-maker.css", import.meta.url), "utf8");
const serviceWorker = await readFile(new URL("../sw.js", import.meta.url), "utf8");
const contractWorkflow = await readFile(new URL("../.github/workflows/social-contract.yml", import.meta.url), "utf8");
const previewWorkflow = await readFile(new URL("../.github/workflows/social-maker-preview.yml", import.meta.url), "utf8");
const ttsWorkflow = await readFile(new URL("../.github/workflows/strayd-edge-tts.yml", import.meta.url), "utf8");
const groqWorkflow = await readFile(new URL("../.github/workflows/groq-campaign.yml", import.meta.url), "utf8");
const voices = JSON.parse(await readFile(new URL("../voice-data/edge-tts-voices.json", import.meta.url), "utf8"));
const socialBible = await readFile(new URL("../home-data/bible/SOCIAL-BIBLE.md", import.meta.url), "utf8");
const pressStandard = await readFile(new URL("../home-data/bible/standards/PRESS-RELEASE-STANDARD.md", import.meta.url), "utf8");
const voiceStandard = await readFile(new URL("../home-data/bible/VOICE-AND-BROADCAST-STANDARD.md", import.meta.url), "utf8");
const songsBible = await readFile(new URL("../home-data/bible/song-bible/index.html", import.meta.url), "utf8");
const linksRights = await readFile(new URL("../home-data/bible/references/STRAYD-LINKS-AND-RIGHTS.md", import.meta.url), "utf8");
const songBibleSchema = await readFile(new URL("../home-data/bible/song-bible/record.schema.json", import.meta.url), "utf8");
const campaignManifest = JSON.parse(await readFile(new URL("../home-data/strayd/campaign-manifest.json", import.meta.url), "utf8"));
const catalogue = JSON.parse(await readFile(new URL("../home-data/strayd/core-catalog.json", import.meta.url), "utf8"));
const bible = socialBible;

test("the production Social Maker script parses", () => {
  const start = html.indexOf("<script>");
  const end = html.lastIndexOf("</script>");
  assert.ok(start >= 0 && end > start, "inline application script exists");
  assert.doesNotThrow(() => new vm.Script(html.slice(start + 8, end)));
});

test("the app reads the Home master catalogue and both Home Bibles through the manifest", () => {
  assert.ok(html.includes('HOME_BRANCH="cleanup/consolidate-social-bible"'));
  assert.ok(html.includes('HOME_RAW="https://raw.githubusercontent.com/agent-anna/home/"+HOME_BRANCH+"/"'));
  assert.ok(html.includes("manifest.masterCatalogueFile"));
  assert.ok(html.includes("manifest.songsBible.recordsPath"));
  assert.ok(html.includes("manifest.platformPsychologyFile"));
  assert.ok(html.includes("HOME_RAW+path"));
  assert.ok(html.includes("strayd/campaign-manifest.json"));
  assert.ok(html.includes("SOCIAL MEDIA BIBLE ↗"));
  assert.ok(html.includes("SONGS BIBLE ↗"));
  assert.ok(html.includes('REPO_API="https://api.github.com/repos/agent-anna/social"'));
  assert.ok(html.includes('/contents/campaign-output/manual-groq-preview.json'));
  assert.ok(!html.includes("data/catalog.json"));
  assert.ok(!html.includes("data/song-knowledge/"));
  assert.ok(!html.includes('sources["BIBLE.md"]'));
  assert.ok(!html.includes('sources["SONGS-BIBLE.md"]'));
  assert.ok(!html.includes("radio-controls.json"));
  assert.ok(!html.includes("radio-schedule.json"));
  assert.ok(socialBible.length > 20000);
  assert.ok(socialBible.includes("## 4. Seven required platform laws"));
  assert.ok(pressStandard.includes("A NEW MUSIC DISCOVERY EVERY DAY"));
  assert.ok(voiceStandard.includes("Voice audition and optional MP3 export"));
  assert.ok(songsBible.includes("strayd/core-catalog.json"));
  assert.ok(songBibleSchema.includes("songId"));
  assert.equal(campaignManifest.platformPsychologyFile, "bible/SOCIAL-BIBLE.md");
  assert.equal(campaignManifest.masterCatalogueFile, "strayd/core-catalog.json");
  assert.equal(campaignManifest.songsBible.recordsPath, "bible/song-bible/records/");
  assert.equal(catalogue.total, catalogue.songs.length);
});

test("Groq reads the Home master catalogue, both Home Bibles and supporting standards", () => {
  assert.ok(groqWorkflow.includes("secrets.GROQ_KEY"));
  assert.ok(groqWorkflow.includes("load_laws_corpus(manifest)"));
  assert.ok(groqWorkflow.includes("Home Social Media Bible loaded from"));
  assert.ok(groqWorkflow.includes('manifest.get("masterCatalogueFile")'));
  assert.ok(groqWorkflow.includes('manifest["songsBible"]["recordsPath"]'));
  assert.ok(groqWorkflow.includes('manifest.get("platformPsychologyFile")'));
  assert.ok(groqWorkflow.includes('canonical_laws["press_standard"]'));
  assert.ok(groqWorkflow.includes('canonical_laws["voice_standard"]'));
  assert.ok(!groqWorkflow.includes('pathlib.Path("BIBLE.md")'));
  assert.ok(!groqWorkflow.includes('pathlib.Path("data/catalog.json")'));
  assert.ok(!groqWorkflow.includes('pathlib.Path("data/social-config.json")'));
  assert.ok(!groqWorkflow.includes('pathlib.Path("data/song-knowledge")'));
  assert.ok(groqWorkflow.includes("song_bible_context"));
  assert.ok(groqWorkflow.includes("Use only its verified_facts as factual claims"));
  assert.ok(groqWorkflow.includes("campaign-output/manual-groq-preview.json"));
  assert.match(groqWorkflow, /home-data\/strayd\/core-catalog\.json|masterCatalogueFile/);
  assert.match(contractWorkflow, /repository: agent-anna\/home/);
  assert.match(contractWorkflow, /path: home-data/);
  assert.doesNotMatch(groqWorkflow, /radio-allowlist|radio-controls|radio-schedule/);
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

test("press artwork uses the workflow's 60mm A4 layout standard", () => {
  assert.match(stylesheet, /\.pr-hero\s*\{\s*display:\s*grid;\s*grid-template-columns:\s*60mm minmax\(0,1fr\);/);
  assert.match(stylesheet, /\.pr-art\s*\{\s*display:\s*block;\s*width:\s*60mm;\s*height:\s*60mm;/);
  assert.match(stylesheet, /\.pr-art-missing\s*\{\s*display:\s*flex;\s*width:\s*60mm;\s*height:\s*60mm;/);
  assert.match(groqWorkflow, /60mm cover artwork/);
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
  assert.doesNotMatch(socialBible, /free to share once bought|noncommercial redistribution is permitted/i);
  assert.match(socialBible, /Never grant listener, commercial, advertising, redistribution or AI-training rights/);
});

test("Social Maker and Groq read the selected song's Home Songs Bible record by stable ID", () => {
  assert.match(html, /manifest\.songsBible\.recordsPath/);
  assert.match(html, /Songs Bible: no research record yet|Songs Bible: checking/);
  assert.match(groqWorkflow, /manifest\["songsBible"\]\["recordsPath"\]/);
  assert.match(groqWorkflow, /verificationStatus/);
  assert.match(groqWorkflow, /discovery_suggestions/);
  assert.match(groqWorkflow, /Use only its verified_facts as factual claims/);
  assert.match(songBibleSchema, /"songId"/);
});

test("explicit Social song selection is resolved against the Home master catalogue", () => {
  assert.match(groqWorkflow, /submitted_song = campaign\.get\("song"\)/);
  assert.match(groqWorkflow, /The explicitly selected Social song is not present in the canonical Home master catalogue/);
  assert.match(groqWorkflow, /The submitted Social song title does not match its canonical Home catalogue record/);
  assert.match(groqWorkflow, /track = songs\[idx\]/);
  assert.doesNotMatch(groqWorkflow, /radio-allowlist|radio-controls|radio-schedule/);
});

test("Social artwork picker reads the one Home master catalogue without Radio filtering", () => {
  assert.match(html, /CATALOG_PATH=manifest\.masterCatalogueFile/);
  assert.match(html, /MASTER SONG JSON/);
  assert.match(html, /catalogueFilter/);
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


test("Groq and Edge TTS workflows refuse to write to production branches", () => {
  assert.match(groqWorkflow, /Refuse production-branch execution/);
  assert.match(groqWorkflow, /GITHUB_REF_NAME.*migration\/real-social-maker/);
  assert.match(groqWorkflow, /Production branches are protected/);
  assert.match(ttsWorkflow, /Refuse production-branch execution/);
  assert.match(ttsWorkflow, /GITHUB_REF_NAME.*migration\/real-social-maker/);
  assert.match(ttsWorkflow, /Production branches are protected/);
});

test("platform selection has one implementation and no unused selector helper", () => {
  assert.match(html, /const selectedSpecs=specs\.filter\(platform=>outputEnabled\(platform\.id\)\)/);
  assert.doesNotMatch(html, /function selectedPlatformIds\(/);
});


test("Groq extracts selected Home Social Media Bible sections using the Home manifest", () => {
  assert.match(groqWorkflow, /def extract_social_section\(heading_name\)/);
  assert.match(groqWorkflow, /manifest\.get\("campaignSections"/);
  assert.match(groqWorkflow, /manifest\.get\("campaignSubsections"/);
  assert.match(groqWorkflow, /social_context_bytes > 26000/);
  assert.match(groqWorkflow, /Selected platform psychology is supplied separately from the same Social Media Bible/);
  assert.match(groqWorkflow, /Do not add dates to social posts, YouTube titles or YouTube descriptions/);
  assert.match(groqWorkflow, /Honor each selected platform's supplied character and hashtag limits/);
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
    .filter(name => !["1. Purpose: one song, a coordinated media campaign", "2A. Verified international radio reach", "10. Visual identity"].includes(name));
  const socialSections = names.map(name => extractSection(socialBible, name));
  const sequence = extractSubsection(socialBible, "1. Purpose: one song, a coordinated media campaign", "The 10-part operating sequence");
  const voiceNames = ["Presenter identity", "Voice audition and optional MP3 export", "Spoken audio", "Broadcast workflow"];
  const voiceContext = voiceNames.map(name => extractSection(voiceStandard, name));
  const context = [...socialSections, sequence, voiceContext.join(String.fromCharCode(10)+String.fromCharCode(10))]
    .join(String.fromCharCode(10)+String.fromCharCode(10));
  assert.ok(Buffer.byteLength(context, "utf8") <= 26000, "selected Social Bible context must fit its dedicated budget");
  assert.match(context, /## 4\. Seven required platform laws/);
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
  assert.match(groqWorkflow, /If support_cta is false, do not mention the bundle or any payment ask/);
  assert.match(groqWorkflow, /Do not mention a paid MP3 bundle or payment unless campaign\.support_cta is true/);
  assert.match(groqWorkflow, /support_destination/);
});


test("the Groq workflow rejects unsupported run modes instead of silently falling through", () => {
  assert.match(groqWorkflow, /run_mode not in \{"text_only", "press_fit_revision"\}/);
  assert.match(groqWorkflow, /Unsupported Groq workflow mode/);
  assert.doesNotMatch(groqWorkflow, /render_mp3_only/);
});


test("the service worker refreshes the app shell from network before using offline cache", () => {
  assert.doesNotThrow(() => new vm.Script(serviceWorker));
  assert.match(serviceWorker, /strayd-stage1-shell-v3/);
  assert.match(serviceWorker, /self\.skipWaiting\(\)/);
  assert.match(serviceWorker, /self\.clients\.claim\(\)/);
  assert.match(serviceWorker, /fetch\(request, \{ cache: isAppShell \? "no-cache" : "default" \}\)/);
  assert.match(serviceWorker, /catch\(\(\)\s*=>\s*caches\.match\(isAppShell \? "\.\/index\.html" : request\)/);
  assert.doesNotMatch(serviceWorker, /caches\.match\(event\.request\)\.then\(hit\s*=>\s*hit\s*\|\|\s*fetch/);
});


test("isolated preview includes the dedicated Social Maker stylesheet", () => {
  assert.ok(previewWorkflow.includes("app-source/social-maker.css _site/preview/"));
  assert.ok(html.includes('href="./social-maker.css"'));
});

test("preview deployment is manual-only and ships no duplicate Bible or voice catalogue", () => {
  assert.match(previewWorkflow, /workflow_dispatch:/);
  assert.doesNotMatch(previewWorkflow, /^\s*push:/m);
  assert.match(previewWorkflow, /cp main-site\/index\.html _site\//);
  assert.match(previewWorkflow, /cp app-source\/index\.html app-source\/sw\.js app-source\/social-maker\.css _site\/preview\//);
  assert.doesNotMatch(previewWorkflow, /BIBLE\.md|voice-data/);
  assert.ok(previewWorkflow.includes("Disallow: /"));
});


test("the Home Social Media Bible defines selected-platform output and short DJ-intro scope", () => {
  assert.match(socialBible, /only the operator-selected platform-native outputs \(up to seven\)/);
  assert.match(socialBible, /one distinct short natural DJ spoken intro/);
  assert.match(socialBible, /The full connected Radio Stage B dialogue is produced later by the Radio workflow/);
  assert.match(socialBible, /## 4\. Seven required platform laws - distinct audience psychology/);
  for (const platform of ["TikTok", "Instagram", "X", "Facebook", "YouTube Video", "Instagram Reels", "YouTube Shorts"]) assert.ok(socialBible.includes(platform));
  assert.match(socialBible, /Stage A must also produce/);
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
  assert.match(groqWorkflow, /VOICEOVER SCRIPT: section/);
  assert.match(groqWorkflow, /missing PUBLISHABLE CAPTION section/);
  assert.match(groqWorkflow, /missing PUBLISHABLE DESCRIPTION section/);
  assert.match(groqWorkflow, /Shorts title length/);
  assert.match(groqWorkflow, /hashtag_count/);
  assert.match(groqWorkflow, /character_limit_scope/);
  assert.match(groqWorkflow, /title_character_limit/);
  assert.match(socialBible, /VOICEOVER SCRIPT:` when narration is supplied/);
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


test("Shorts title limit is read from the Home Social Media Bible", () => {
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
  assert.match(groqWorkflow, /Missing authoritative character and hashtag limits in the Home Social Media Bible/);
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
  assert.match(linksRights, /Legacy artist portal prefix/);
  assert.match(linksRights, /Legacy artwork prefix/);
  assert.match(linksRights, /replace only that prefix with its matching canonical base/);
  assert.match(socialBible, /Never grant listener, commercial, advertising, redistribution or AI-training rights/);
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
