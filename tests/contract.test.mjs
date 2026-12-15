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
const socialBible = await readFile(new URL("../bible/SOCIAL-BIBLE.md", import.meta.url), "utf8");
const pressStart = socialBible.indexOf("# PART II — PRESS RELEASE STANDARD");
const voiceStart = socialBible.indexOf("# PART III — PRESENTER AND SPOKEN AUDIO STANDARD");
const pressStandard = socialBible.slice(pressStart, voiceStart);
const voiceStandard = socialBible.slice(voiceStart);
const songsBible = await readFile(new URL("../bible/SONGS-BIBLE.md", import.meta.url), "utf8");
const linksRights = await readFile(new URL("../data/links-and-rights.md", import.meta.url), "utf8");
const songBibleSchema = await readFile(new URL("../data/song-record.schema.json", import.meta.url), "utf8");
const campaignManifest = JSON.parse(await readFile(new URL("../data/social-config.json", import.meta.url), "utf8"));
const catalogue = JSON.parse(await readFile(new URL("../data/catalog.json", import.meta.url), "utf8"));
const catalogueSchema = JSON.parse(await readFile(new URL("../data/catalog.schema.json", import.meta.url), "utf8"));
const bible = socialBible;


test("the Bible architecture has one canonical home and exactly two rule authorities", async () => {
  const bibleIndex = await readFile(new URL("../bible/README.md", import.meta.url), "utf8");
  assert.ok(bibleIndex.includes("SOCIAL-BIBLE.md"));
  assert.ok(bibleIndex.includes("SONGS-BIBLE.md"));
  assert.ok(bibleIndex.includes("data/catalog.json"));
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
  assert.equal(catalogueSchema.$defs.song.properties.platforms.properties.appleMusic.properties.url.format, "uri");
  assert.equal(catalogueSchema.$defs.song.properties.platforms.properties.appleMusic.required.length, 8);
  assert.match(songsBible, /ID-121.*remains distinct from ID-114/);
});

test("Social catalogue treats YouTube-only releases as normal and never requires downloadable masters or release dates", () => {
  assert.match(songsBible, /living artist catalogue/i);
  assert.match(songsBible, /YouTube-only, social-only, live recordings and other artist-approved material are normal selectable records/i);
  assert.match(songsBible, /does not require, fetch, host or download song masters/i);
  assert.match(songsBible, /do not require a downloadable master, release date or YouTube URL as a condition of Social selection/i);
  assert.match(songsBible, /iTunes\/Apple Music and the artist's official social\/video posts/i);
  assert.match(songsBible, /Additions and edits are expected every month/i);
  assert.match(songsBible, /Add or update the one record in `data\/catalog\.json`/i);
  assert.equal(catalogue.songs.filter(song => song.sourceType === "youtube_only").length, 4);
  assert.ok(catalogue.songs.every(song => song.audio === null || typeof song.audio === "string"));
  assert.ok(catalogue.songs.every(song => song.releaseDate === null || typeof song.releaseDate === "string"));
  assert.deepEqual(catalogueSchema.$defs.song.properties.releaseDate.type, ["string", "null"]);
  assert.ok(catalogue.songs.filter(song => song.sourceType === "youtube_only").every(song => song.id && song.title));
});

test("new artist-approved source categories remain selectable without app or schema rewrites", () => {
  assert.equal(catalogueSchema.$defs.song.properties.sourceType.type, "string");
  assert.equal(catalogueSchema.$defs.song.properties.sourceType.minLength, 1);
  assert.match(songsBible, /social_only.*live_recording.*artist_material/);
  assert.ok(html.includes("function populateCatalogueFilter()"));
  assert.ok(html.includes("populateCatalogueFilter();"));
  assert.ok(html.includes("types=[...new Set("));
  const start = html.indexOf("function validateMasterCatalogue(data){");
  const end = html.indexOf("function populateCatalogueFilter()", start);
  const context = vm.createContext({});
  vm.runInContext(html.slice(start, end), context);
  for (const sourceType of ["social_only", "live_recording", "artist_material", "future_artist_category"]) {
    const sample = { artist: "STRAYD", total: 1, songs: [{ id: "STRAYD-ID-999", catalogCode: "STRAYD-ID-999", title: "Test", sourceType }] };
    assert.equal(context.validateMasterCatalogue(sample).songs[0].sourceType, sourceType);
  }
});

test("the app reads both Social-owned Bibles and the one Social catalogue", () => {
  assert.ok(html.includes('SOCIAL_BRANCH="main"'));
  assert.ok(html.includes('SOCIAL_RAW="https://raw.githubusercontent.com/agent-anna/social/"+SOCIAL_BRANCH+"/"'));
  assert.ok(html.includes('CATALOG_PATH="data/catalog.json"'));
  assert.ok(html.includes('PROFILE_PATH="data/artist-profile.md"'));
  assert.ok(html.includes('LINKS_PATH="data/links-and-rights.md"'));
  assert.ok(html.includes('function socialBibleText(){return sources["bible/SOCIAL-BIBLE.md"]?.text||""}'));
  assert.ok(html.includes('function pressStandardText(){return sources["bible/SOCIAL-BIBLE.md"]?.text||""}'));
  assert.ok(html.includes("data/song-knowledge/"));
  assert.ok(html.includes("bible/SONGS-BIBLE.md"));
  assert.ok(html.includes("data/catalog.schema.json"));
  assert.ok(!html.includes("agent-anna/home"));
  assert.ok(!html.includes("home-data/"));
  assert.ok(!html.includes("radio-controls.json"));
  assert.ok(!html.includes("radio-schedule.json"));
  assert.ok(html.includes("SOCIAL MEDIA BIBLE ↗"));
  assert.ok(html.includes("SONGS BIBLE ↗"));
  assert.ok(html.includes('REPO_API="https://api.github.com/repos/agent-anna/social"'));
  assert.ok(html.includes('/contents/campaign-output/manual-groq-preview.json'));
  assert.ok(socialBible.length > 20000);
  assert.ok(socialBible.includes("## 4. Seven supported platform laws"));
  assert.ok(pressStandard.includes("A NEW MUSIC DISCOVERY EVERY DAY"));
  assert.ok(voiceStandard.includes("Presenter identity"));
  assert.ok(songsBible.includes("data/catalog.json"));
  assert.ok(songBibleSchema.includes("songId"));
  assert.equal(campaignManifest.platformPsychologyFile, "bible/SOCIAL-BIBLE.md");
  assert.equal(catalogue.total, catalogue.songs.length);
});

test("Groq reads only the Social-owned Bibles, catalogue and local factual data", () => {
  assert.ok(groqWorkflow.includes("secrets.GROQ_KEY"));
  assert.ok(groqWorkflow.includes("load_laws_corpus(manifest)"));
  assert.ok(groqWorkflow.includes("Social Media Bible loaded from this repository"));
  assert.ok(groqWorkflow.includes('pathlib.Path("bible/SOCIAL-BIBLE.md")'));
  assert.ok(groqWorkflow.includes('pathlib.Path("data/catalog.json")'));
  assert.ok(groqWorkflow.includes('pathlib.Path("data/social-config.json")'));
  assert.ok(groqWorkflow.includes('pathlib.Path("data/song-knowledge")'));
  assert.ok(groqWorkflow.includes("song_bible_context"));
  assert.ok(groqWorkflow.includes('manifest.get("songsBibleParagraphs"'));
  assert.ok(groqWorkflow.includes("campaign-output/manual-groq-preview.json"));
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

test("Groq press API and JSON failures fall back to the Bible-approved offline story", () => {
  assert.match(groqWorkflow, /Groq press story unavailable; using the Bible-approved offline fallback/);
  assert.match(groqWorkflow, /Groq press story transport failed; using the Bible-approved offline fallback/);
  assert.match(groqWorkflow, /Groq press story was not valid JSON; using the Bible-approved offline fallback/);
  assert.match(groqWorkflow, /Using Bible-approved offline press story fallback/);
  assert.match(groqWorkflow, /if not _press_story\.strip\(\)/);
  assert.doesNotMatch(groqWorkflow, /raise RuntimeError\("Groq press-release generation failed:/);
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
  assert.match(socialBible, /free to share once bought/i);
  assert.match(socialBible, /share their purchased copy for noncommercial purposes/i);
  assert.match(socialBible, /does not grant commercial, advertising, brand, sync, sublicensing or AI-training rights/i);
  assert.match(linksRights, /Buy the MP3, own your copy and share it for noncommercial purposes/i);
  assert.doesNotMatch(socialBible, /Never grant listener, commercial, advertising, redistribution or AI-training rights/);
});

test("Social Maker and Groq read the selected song's Social Songs Bible record by stable ID", () => {
  assert.match(html, /data\/song-knowledge\//);
  assert.match(html, /Songs Bible: no research record yet|Songs Bible: checking/);
  assert.match(groqWorkflow, /pathlib\.Path\("data\/song-knowledge"\)/);
  assert.match(groqWorkflow, /verificationStatus/);
  assert.match(groqWorkflow, /discovery_suggestions/);
  assert.ok(groqWorkflow.includes('manifest.get("songsBibleParagraphs"'));
  assert.match(songBibleSchema, /"songId"/);
});

test("explicit Social song selection is resolved against the Social master catalogue", () => {
  assert.match(groqWorkflow, /submitted_song = campaign\.get\("song"\)/);
  assert.match(groqWorkflow, /The explicitly selected Social song is not present in the canonical Social master catalogue/);
  assert.match(groqWorkflow, /The submitted Social song title does not match its canonical Social catalogue record/);
  assert.match(groqWorkflow, /track = songs\[idx\]/);
  assert.doesNotMatch(groqWorkflow, /radio-allowlist|radio-controls|radio-schedule/);
});

test("Social artwork picker reads the one Social master catalogue without Radio filtering", () => {
  assert.match(html, /CATALOG_PATH="data\/catalog\.json"/);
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


test("Groq runs only on main or its explicitly approved draft review branch; Edge TTS remains main-only", () => {
  assert.match(groqWorkflow, /Refuse production-branch execution/);
  assert.match(groqWorkflow, /GITHUB_REF_NAME.*main/g);
  assert.match(groqWorkflow, /GITHUB_REF_NAME.*fix\/groq-prompt-budget/);
  assert.match(groqWorkflow, /explicitly named Social draft review branches/);
  assert.match(ttsWorkflow, /Refuse production-branch execution/);
  assert.match(ttsWorkflow, /GITHUB_REF_NAME.*main/);
  assert.match(ttsWorkflow, /Production branches are protected/);
});
test("app workflow dispatch targets main and voice labels omit provider branding", () => {
  assert.match(html, /const BRANCH_NAME="main"/);
  assert.match(html, /const TTS_BRANCH_NAME="main"/);
  assert.match(html, /voiceChoiceName\(chosen\)/);
  assert.match(html, /voiceChoiceCountry\(chosen\)/);
  assert.doesNotMatch(html, /chosen\.FriendlyName/);
  assert.doesNotMatch(html, /Microsoft Neural/);
});

test("platform selection has one implementation and no unused selector helper", () => {
  assert.match(html, /const selectedSpecs=specs\.filter\(platform=>outputEnabled\(platform\.id\)\)/);
  assert.doesNotMatch(html, /function selectedPlatformIds\(/);
});


test("Groq compiles full Bible sections once and binds selected platform laws separately", () => {
  assert.match(groqWorkflow, /def extract_social_section\(heading_name\)/);
  assert.match(groqWorkflow, /manifest\.get\("campaignSections"/);
  assert.match(groqWorkflow, /manifest\.get\("campaignParagraphs"/);
  assert.match(groqWorkflow, /social_context_bytes > 26000/);
  assert.match(groqWorkflow, /all 19 complete master-law sections/);
  assert.match(groqWorkflow, /One pass through the manifest, one copy of each full source section/);
  assert.match(groqWorkflow, /selected platform's exact Bible paragraph is attached once in platform_requirements/);
  assert.ok(socialBible.includes("Do not add dates to social posts, YouTube titles or descriptions."));
  assert.match(groqWorkflow, /respect those limits and never silently truncate/);
  assert.match(groqWorkflow, /manifest\.get\("campaignSubsections"/);
});
test("the Groq prompt receives full laws and only the exact operational Bible excerpts within budget", () => {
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
    assert.ok(active, "required Bible section exists: " + headingName);
    return found.join(String.fromCharCode(10)).trim();
  };
  const extractSubsection = (source, sectionHeading, subsectionHeading) => {
    const section = extractSection(source, sectionHeading);
    const rows = section.split(String.fromCharCode(10));
    let active = false;
    const found = [];
    for (const row of rows) {
      const heading = row.match(/^\s*###+\s+(.+?)\s*$/);
      if (heading) {
        if (active) break;
        active = heading[1].trim() === subsectionHeading;
        if (active) found.push(row);
        continue;
      }
      if (active) found.push(row);
    }
    assert.ok(active, "required Bible subsection exists: " + subsectionHeading);
    return "## " + sectionHeading + String.fromCharCode(10) + String.fromCharCode(10) +
      found.join(String.fromCharCode(10)).trim();
  };
  const names = campaignManifest.campaignSections[campaignManifest.platformPsychologyFile];
  const socialSections = names.map(name => extractSection(socialBible, name));
  const videoSubsection = extractSubsection(
    socialBible,
    "4A. Reels and Shorts - promotional video, not playback selection",
    "Required video-production brief structure"
  );
  const paragraphAnchors = campaignManifest.campaignParagraphs[campaignManifest.platformPsychologyFile];
  const sourceRows = socialBible.split(String.fromCharCode(10));
  const selectedParagraphs = paragraphAnchors.map(anchor => {
    const matches = sourceRows.filter(line => line.includes(anchor));
    assert.equal(matches.length, 1, "Bible paragraph anchor is unique: " + anchor);
    return matches[0].trim();
  });
  const voiceContext = [extractSection(voiceStandard, "Presenter identity")];
  const songsAnchors = campaignManifest.songsBibleParagraphs["bible/SONGS-BIBLE.md"];
  const songsRows = songsBible.split(String.fromCharCode(10));
  const songsParagraphs = songsAnchors.map(anchor => {
    const matches = songsRows.filter(line => line.includes(anchor));
    assert.equal(matches.length, 1, "Songs Bible paragraph anchor is unique: " + anchor);
    return matches[0].trim();
  });
  const songsContext = [
    ...songsParagraphs,
    extractSection(songsBible, "5. Classification boundaries")
  ];
  const context = [...socialSections, videoSubsection, ...selectedParagraphs, ...voiceContext, ...songsContext]
    .join(String.fromCharCode(10)+String.fromCharCode(10));
  assert.ok(campaignManifest.videoBriefRequirements.reels.includes("9:16"));
  assert.ok(campaignManifest.videoBriefRequirements.reels.includes("PUBLISHABLE CAPTION:"));
  assert.ok(campaignManifest.videoBriefRequirements.shorts.includes("SHORTS TITLE:"));
  assert.ok(campaignManifest.videoBriefRequirements.shorts.includes("PUBLISHABLE DESCRIPTION:"));
  assert.ok(campaignManifest.videoBriefRequirements.reels.includes("ARTIST-APPROVED SONG EXCERPT:"));
  assert.ok(Buffer.byteLength(context, "utf8") <= 26000, "selected full-text Bible context must fit its dedicated budget");
  assert.equal(names.filter(name => /^LAW #\d+\s+-/.test(name)).length, 19);
  assert.equal(names.length, new Set(names).size, "no configured Bible section is duplicated");
  for (let i = 1; i <= 19; i++) assert.ok(context.includes("LAW #" + i + " -"), "missing complete master law " + i);
  assert.match(context, /Required video-production brief structure/);
  assert.match(context, /PUBLISHABLE CAPTION:/);
  assert.match(context, /PUBLISHABLE DESCRIPTION:/);
  assert.match(context, /SHORTS TITLE:/);
  assert.match(context, /VOICEOVER SCRIPT:/);
  assert.match(context, /Originality law - mandatory, measurable/);
  assert.match(context, /Daily originality across campaign dates/);
  assert.match(context, /Treat the catalogue `title` field as the exact identity/);
  assert.match(context, /A subtitle or parenthetical phrase is metadata attached/);
  assert.match(context, /Never invent lyrics, sound, instruments, arrangement/);
  assert.match(context, /Rights, publishing and final approval/);
  assert.match(context, /Every publishable social caption must include relevant, searchable hashtags/);
  assert.match(context, /Prefer a useful mix of artist identity, the daily Single of the Day campaign/);
  assert.match(context, /Place hashtags at the end of the publishable caption or description/);
  assert.match(context, /Groq may use only `verified` entries as factual claims/);
  assert.match(context, /Discovery suggestions .* are creative prompts, not proof/);
  assert.doesNotMatch(context, /## 4B\. Hashtag requirement/);
  assert.match(context, /share your purchased copy for noncommercial purposes/i);
  assert.match(context, /Vegch Anna/);
  assert.match(context, /sourceType.*describes the catalogue source class/i);
  assert.doesNotMatch(context, /## 4\. Seven supported platform laws - distinct audience psychology/);
  assert.match(groqWorkflow, /item\["binding_psychology_rule"\] = platform_rule_texts/);
  assert.match(groqWorkflow, /Return each output field as one plain-text string/);
  assert.match(groqWorkflow, /response_properties\[field\]\["description"\]/);
  assert.match(groqWorkflow, /repair_system = \(/);
  assert.doesNotMatch(groqWorkflow, /repair_system = sys_msg/);
  assert.match(groqWorkflow, /current_assets_to_rewrite/);
  assert.match(groqWorkflow, /reference_drafts/);
  assert.doesNotMatch(groqWorkflow, /all_current_platform_drafts/);
  assert.match(groqWorkflow, /repair_max_tokens = 1500/);
  assert.match(groqWorkflow, /repair_estimated_input_tokens \+ repair_max_tokens > 7000/);
  assert.match(groqWorkflow, /time\.sleep\(65\)/);
  assert.match(groqWorkflow, /required_video_labels/);
  assert.match(groqWorkflow, /video_label_instruction/);
  assert.match(groqWorkflow, /video_brief_rule/);
  assert.match(groqWorkflow, /required_labels/);
  assert.match(groqWorkflow, /video_component_instruction/);
  assert.match(groqWorkflow, /video_required_components/);
  assert.match(groqWorkflow, /_find_video_brief_issues/);
  assert.match(groqWorkflow, /missing full video brief components/);
  assert.match(groqWorkflow, /required_video_components/);
  assert.match(groqWorkflow, /songsBibleParagraphs/);
  assert.match(groqWorkflow, /strict JSON generation failed; one bounded retry using JSON-object mode/);
  assert.match(groqWorkflow, /set\(repair_result\.keys\(\)\) != set\(repair_targets\)/);
  assert.match(groqWorkflow, /def _ensure_pending_excerpt_approval/);
  assert.match(groqWorkflow, /def _video_editorial_text/);
  assert.match(groqWorkflow, /closing_source = _video_editorial_text/);
  assert.match(groqWorkflow, /distinctness_pairs/);
  assert.match(groqWorkflow, /first eight editorial words/);
  assert.match(groqWorkflow, /PENDING ARTIST APPROVAL - DO NOT ASSUME A TIME RANGE when no approved excerpt range is supplied/);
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
  assert.match(groqWorkflow, /campaignParagraphs/);
  assert.match(groqWorkflow, /social_paragraph_context = \[extract_social_paragraph/);
  assert.match(socialBible, /not controlled by the optional social-post bundle CTA/i);
  assert.match(socialBible, /share your purchased copy for noncommercial purposes/i);
  assert.match(groqWorkflow, /Stage A also produces a short DJ intro/);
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
  assert.match(groqWorkflow, /otherwise omit the bundle and payment ask/);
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
  assert.ok(previewWorkflow.includes("social-home/index.html social-home/social-maker.css social-home/sw.js"));
  assert.ok(html.includes('href="./social-maker.css"'));
});

test("preview deployment is manual-only and carries the complete Social Maker package", () => {
  assert.match(previewWorkflow, /workflow_dispatch:/);
  assert.ok(previewWorkflow.includes("ref: main"));
  assert.doesNotMatch(previewWorkflow, /^\s*push:/m);
  assert.match(previewWorkflow, /mkdir -p _site\/social-preview/);
  assert.match(previewWorkflow, /cp -a social-home\/bible social-home\/data social-home\/voice-data/);
  assert.match(previewWorkflow, /bible\/SOCIAL-BIBLE\.md/ );
  assert.match(previewWorkflow, /voice-data\/edge-tts-voices\.json/);
  assert.ok(previewWorkflow.includes("Disallow: /"));
});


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
  assert.match(groqWorkflow, /VOICEOVER SCRIPT: section/);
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
  assert.match(linksRights, /Legacy artist portal prefix/);
  assert.match(linksRights, /Legacy artwork prefix/);
  assert.match(linksRights, /replace only that prefix with its matching canonical base/);
  assert.match(socialBible, /noncommercial purposes/);
  assert.match(socialBible, /does not grant commercial, advertising, brand, sync, sublicensing or AI-training rights/);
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


test("Facebook exception and DJ TTS law are sourced from the Bible and enforced", () => {
  assert.ok(socialBible.includes("FACEBOOK EXCEPTION: Facebook copy must contain absolutely no URL"));
  assert.ok(bible.includes("SINGLE OF THE DAY"));
  assert.ok(bible.includes("Vegch Anna"));
  assert.ok(bible.includes("Buy the MP3, keep it, share your purchased copy for noncommercial purposes"));
  assert.ok(groqWorkflow.includes("def _find_policy_issues():"));
  assert.ok(groqWorkflow.includes("Facebook must contain no URL, hyperlink or HTML"));
  assert.ok(groqWorkflow.includes("def _validate_dj_intro():"));
  assert.ok(groqWorkflow.includes("mandatory spoken DVS RADIO purchase/share call to action"));
});

test("Social operator page edits the same canonical catalogue used by Social Maker", async () => {
  const operator = await readFile(new URL("../operator-admin.html", import.meta.url), "utf8");
  const start = operator.indexOf("<script>");
  const end = operator.lastIndexOf("</script>");
  assert.ok(start >= 0 && end > start, "operator application script exists");
  assert.doesNotThrow(() => new vm.Script(operator.slice(start + 8, end)));
  assert.ok(operator.includes("/contents/data/catalog.json"));
  assert.ok(operator.includes('data/catalog.json'));
  assert.ok(operator.includes('BRANCH=requestedRef==="fix/groq-prompt-budget"?"fix/groq-prompt-budget":"main"'));
  assert.ok(operator.includes('Authorization:"Bearer "+token()'));
  assert.ok(operator.includes('method:"PUT"'));
  assert.ok(operator.includes('song.socialEnabled!==false'));
  assert.ok(!/localStorage|sessionStorage/.test(operator));
  assert.match(operator, /noindex,nofollow,noarchive/);
  assert.match(operator, /GitHub Pages is public hosting/);
  assert.ok(html.includes('song.socialEnabled!==false'));
  assert.ok(html.includes('s.socialEnabled!==false'));
  assert.ok(html.includes('socialEnabled!==undefined&&typeof song.socialEnabled!=="boolean"'));
  assert.equal(catalogueSchema.$defs.song.properties.socialEnabled.type, "boolean");
  assert.equal(catalogueSchema.$defs.song.properties.socialEnabled.default, true);
  assert.match(songsBible, /Optional operator campaign switch/);
  assert.match(socialBible, /operator-admin\.html/);
});

test("Reels and Shorts cannot invent scenes, footage, sound or genre claims", () => {
  for (const platform of ["reels", "shorts"]) {
    assert.ok(campaignManifest.videoBriefRequirements[platform].includes("VISUAL SOURCE:"));
  }
  assert.match(socialBible, /official catalogue CD-cover artwork is the only permitted visual source/i);
  assert.match(socialBible, /PENDING ARTIST APPROVAL - DO NOT INVENT FOOTAGE/);
  assert.ok(groqWorkflow.includes("def _enforce_cover_art_only_video(value, field):"));
  assert.ok(groqWorkflow.includes("Official catalogue cover artwork only."));
  assert.ok(groqWorkflow.includes("UNAPPROVED OR INVENTED VISUAL SCENE"));
  assert.ok(groqWorkflow.includes("hip[- ]hop|rap|soul|alternative"));
  assert.ok(groqWorkflow.includes("first note|opening line|opening chord|lyrics?"));
  assert.ok(groqWorkflow.includes("unverified_genre_tags"));
  assert.ok(groqWorkflow.includes("unverified backstory"));
});

test("Social eligibility is enforced by both the UI and Groq workflow", () => {
  assert.match(html, /song\.socialEnabled!==false/);
  assert.match(html, /s\.socialEnabled!==false/);
  assert.match(groqWorkflow, /eligible_songs = \[item for item in songs if item\.get\("socialEnabled"\) is not False\]/);
  assert.match(groqWorkflow, /The selected song is EXCLUDED from Social by the operator/);
  assert.match(groqWorkflow, /Social catalogue socialEnabled must be a boolean when present/);
});

test("Operator saves target the same branch as Social Maker by default and detect concurrent edits", async () => {
  const operator = await readFile(new URL("../operator-admin.html", import.meta.url), "utf8");
  assert.match(operator, /requestedRef=new URLSearchParams\(window\.location\.search\)\.get\("ref"\)\|\|"main"/);
  assert.match(operator, /BRANCH=requestedRef==="fix\/groq-prompt-budget"\?"fix\/groq-prompt-budget":"main"/);
  assert.match(operator, /originalEligibility=new Map/);
  assert.match(operator, /Another operator changed Social eligibility/);
  assert.match(operator, /main-branch save updates the live catalogue/i);
});

test("Press reach validation uses only the approved fact line and respects Groq TPM", () => {
  assert.match(groqWorkflow, /_radio_reach_section = read_markdown_section/);
  assert.match(groqWorkflow, /approved_radio_reach = radio_reach/);
  assert.match(groqWorkflow, /Press generation waiting 65 seconds/);
});

test("Groq has a deterministic Bible-safe fallback when targeted JSON repair fails", () => {
  assert.ok(groqWorkflow.includes("def _safe_repair_asset(field):"));
  assert.ok(groqWorkflow.includes("Targeted Groq repair unavailable; using Bible-bounded deterministic fallback"));
  assert.ok(groqWorkflow.includes('"model": "openai/gpt-oss-120b"'));
  assert.ok(groqWorkflow.includes("_enforce_cover_art_only_video(final_d[field], field)"));
  assert.ok(groqWorkflow.includes("PENDING ARTIST APPROVAL - DO NOT ASSUME A TIME RANGE"));
  assert.ok(groqWorkflow.includes('"FORMAT": "Vertical 9:16"'));
  assert.ok(groqWorkflow.includes('"SOURCE SONG ID": str(song_brief.get("id") or song_brief.get("catalogCode") or "")'));
});
