import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const catalog = JSON.parse(fs.readFileSync(path.join(root, "catalog.json"), "utf8"));
const songs = Array.isArray(catalog.songs) ? catalog.songs : [];
const minSeconds = Number(catalog.minSeconds ?? 70);
const socialBiblePath = path.join(root, "bible", "SOCIAL-BIBLE.md");
const songsBiblePath = path.join(root, "bible", "SONGS-BIBLE.md");
const outDir = path.join(root, "campaign-output");

const now = new Date();
const bkkDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
const bkkMonth = Number(bkkDate.slice(5, 7));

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
if (!songBibleSlice) songBibleSlice = `Song: ${title} (${songId}) - no extra Bible notes found.`;

const ttsScript = `On DVS RADIO with Veg Anna, Single of the Day is ${title} by STRAYD.`
  .replace(/\bSTRAYD\b/gi, "Strayed")
  .replace(/\bVeg Anna\b/gi, "Vegch Anna")
  .replace(/https?:\/\/\S+|#\S+/g, "")
  .replace(/\s+/g, " ")
  .trim();

const pressRelease = [
  `SINGLE OF THE DAY - ${title.toUpperCase()} BY STRAYD`,
  `Presenter: Veg Anna (rate +0%, pitch +0Hz)`,
  `Catalogue ID: ${songId}`,
  ``,
  songBibleSlice.replaceAll("—", "-").replaceAll("–", "-")
].join("\n");

const payload = {
  date_bkk: bkkDate,
  selected_song: { id: songId, title, doc: chosen.doc || null, eligible_count: eligible.length, total_songs: songs.length },
  bible_slice_bytes: Buffer.byteLength(songBibleSlice, "utf8"),
  social_bible_loaded: fs.existsSync(socialBiblePath),
  tts_script: ttsScript,
  social_posts: {
    x: `Single of the Day on DVS RADIO: ${title} by STRAYD with Veg Anna.`,
    instagram: `Single of the Day: ${title} by STRAYD - spinning on DVS RADIO.\n\n#STRAYD #VegAnna #DVSRADIO`
  },
  press_release_a4_ascii: pressRelease
};

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "daily-single.json"), JSON.stringify(payload, null, 2), "utf8");
fs.writeFileSync(path.join(outDir, "daily-single-press.txt"), pressRelease, "utf8");
console.log(JSON.stringify({ picked: `${songId} | ${title}`, slice_bytes: payload.bible_slice_bytes, tts_script: payload.tts_script }));
