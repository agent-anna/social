import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const catalog = JSON.parse(fs.readFileSync(path.join(root, "catalog.json"), "utf8"));
const songs = Array.isArray(catalog.songs) ? catalog.songs : [];
const minSeconds = Number(catalog.minSeconds ?? 70);
const songsBiblePath = path.join(root, "bible", "SONGS-BIBLE.md");
const outDir = path.join(root, "campaign-output");

const now = new Date();
const bkkDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
const bkkMonth = Number(bkkDate.slice(5, 7));

const toAscii = (s) => String(s || "").replace(/[\u2013\u2014]/g, "-").replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/[<>]/g, "");
const capLen = (s, max) => s.length <= max ? s : s.slice(0, max - 1).trimEnd();
const cleanSpoken = (s) => toAscii(s).replace(/\bSTRAYD\b/gi, "Strayed").replace(/\bVeg Anna\b/gi, "Vegch Anna").replace(/https?:\/\/\S+|#\S+/g, "").replace(/\s+/g, " ").trim();

function isEligible(song) {
  if (!song || typeof song !== "object") return false;
  if (song.socialEnabled === false) return false;
  const title = String(song.title || "").trim();
  if (!title) return false;
  const meta = `${title} ${song.sourceType || ""} ${song.promoStatus || ""}`.toLowerCase();
  if (/\bdemo\b/.test(meta)) return false;
  if (typeof song.month === "number" && song.month !== bkkMonth) return false;
  const isYtOnly = String(song.sourceType || "").toLowerCase().includes("youtube");
  const dur = Number(song.durationSeconds ?? song.duration ?? minSeconds);
  if (isYtOnly && Number.isFinite(dur) && dur < minSeconds) return false;
  return true;
}

const eligible = songs.filter(isEligible);
if (!eligible.length) throw new Error("No eligible songs found in catalog.json.");

const daySeed = Number(bkkDate.replaceAll("-", ""));
const chosen = eligible[daySeed % eligible.length];
const songId = String(chosen.id || chosen.catalogCode || chosen.title).trim();
const title = String(chosen.title).trim();

let songBibleSlice = "";
if (chosen.doc) {
  const docPath = path.join(root, chosen.doc);
  if (fs.existsSync(docPath)) songBibleSlice = fs.readFileSync(docPath, "utf8").trim();
}
if (!songBibleSlice && fs.existsSync(songsBiblePath)) {
  const md = fs.readFileSync(songsBiblePath, "utf8");
  const escaped = songId.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const m = new RegExp(`^### SONG:\\s*${escaped}\\b.*$`, "m").exec(md);
  if (m) {
    const rest = md.slice(m.index + m[0].length);
    const next = rest.search(/^### SONG:\s+/m);
    songBibleSlice = (next >= 0 ? md.slice(m.index, m.index + m[0].length + next) : md.slice(m.index)).trim();
  }
}
if (!songBibleSlice) songBibleSlice = `Catalogue ID: ${songId} | Title: ${title}`;
const safeSlice = toAscii(songBibleSlice);

const plugs = {
  ownAndShare: "Buy the MP3, keep it, share your purchased copy for noncommercial purposes.",
  stayTuned: "Stay tuned."
};
const reachLine = "11 COUNTRIES - 6 CONTINENTS - 12 RADIO SPINS";

const xPost = capLen(`"${title}" by Martin Strayd: built to spark a reply or built to test your focus? ${plugs.stayTuned} #MartinStrayd #DailyVeryShow`, 280);
const tiktokPost = capLen(`Veg Anna here with "${title}" from Martin Strayd. Catch the opening beat first and tell me what detail brings you back on replay. ${plugs.stayTuned}\n\n#MartinStrayd #DailyVeryShow #DVSRadio #SingleOfTheDay`, 2200);
const instagramPost = capLen(`"${title}" by Martin Strayd carries its own mood on The Daily Very Show with Veg Anna. Save it for the moments that call for character. ${plugs.ownAndShare}\n\n#MartinStrayd #VegAnna #DVSRadio #SingleOfTheDay`, 2200);
const facebookPost = capLen(`"${title}" by Martin Strayd is today's feature on The Daily Very Show with Veg Anna. Where does this track fit in your day, and what stands out first? ${plugs.stayTuned}\n\n#MartinStrayd #VegAnna #DVSRadio #SingleOfTheDay`, 63206);

const ytTitle = capLen(`${title} - Martin Strayd | The Daily Very Show`, 100);
const ytDescription = capLen([
  `${title} by Martin Strayd featured as Single of the Day on The Daily Very Show with Veg Anna across DVS RADIO.`,
  `Verified international radio reach: ${reachLine}.`,
  `Song Notes (${songId}):`,
  safeSlice,
  `Support independent music discovery: ${plugs.ownAndShare} ${plugs.stayTuned}`,
  `#MartinStrayd #DailyVeryShow #DVSRadio #SingleOfTheDay`
].join("\n\n"), 5000);

const djIntroVisible = `Veg Anna here on The Daily Very Show with "${title}" by Martin Strayd. ${plugs.ownAndShare} ${plugs.stayTuned}`;
const ttsScript = cleanSpoken(djIntroVisible);

const pressRelease = toAscii([
  "FOR IMMEDIATE RELEASE",
  bkkDate,
  `SINGLE OF THE DAY: ${title} BY MARTIN STRAYD`,
  `Presented on The Daily Very Show with Veg Anna (DVS RADIO)`,
  `Catalogue ID: ${songId} | Verified Radio Reach: ${reachLine}`,
  "",
  safeSlice,
  "",
  `${plugs.ownAndShare} ${plugs.stayTuned}`
].join("\n"));

const payload = {
  date_bkk: bkkDate,
  selected_song: { id: songId, title, doc: chosen.doc || null, eligible_count: eligible.length, total_songs: songs.length },
  bible_slice_bytes: Buffer.byteLength(safeSlice, "utf8"),
  full_catalog_loaded: false,
  radio_plugs: plugs,
  dj_intro_visible: djIntroVisible,
  tts_script: ttsScript,
  social_posts: {
    x: xPost,
    tiktok: tiktokPost,
    instagram: instagramPost,
    facebook: facebookPost,
    youtube_video: { title: ytTitle, description: ytDescription }
  },
  press_release_a4_ascii: pressRelease
};

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "daily-single.json"), JSON.stringify(payload, null, 2), "utf8");
fs.writeFileSync(path.join(outDir, "daily-single-press.txt"), pressRelease, "utf8");
console.log(JSON.stringify({ picked: `${songId} | ${title}`, slice_bytes: payload.bible_slice_bytes, tts_script: payload.tts_script }));
