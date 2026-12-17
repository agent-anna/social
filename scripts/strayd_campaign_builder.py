import datetime
import json
import os
import re
import shutil
import subprocess
from pathlib import Path

ASCII_HYPHEN_MAP = {
    "\u2010": "-", "\u2011": "-", "\u2012": "-", "\u2013": "-",
    "\u2014": "-", "\u2015": "-", "\u2212": "-", "\ufe58": "-",
    "\ufe63": "-", "\uff0d": "-", "\u00b7": "-",
}

def to_ascii_hyphens(text: str) -> str:
    if not text:
        return ""
    out = "".join(ASCII_HYPHEN_MAP.get(ch, ch) for ch in str(text))
    return out.replace("\u201c", '"').replace("\u201d", '"').replace("\u2018", "'").replace("\u2019", "'")

def strip_dates_from_social(text: str) -> str:
    cleaned = re.sub(r"\b(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2}(?:,\s*\d{4})?\b", "", text, flags=re.I)
    cleaned = re.sub(r"\b\d{4}-\d{2}-\d{2}\b", "", cleaned)
    cleaned = re.sub(r"[ \t]{2,}", " ", cleaned)
    return re.sub(r"\n{3,}", "\n\n", cleaned).strip()

def normalize_hashtags(tags, min_tags: int = 3, max_tags: int = 5):
    parsed = []
    for raw in (tags or []):
        for tok in re.findall(r"#?[A-Za-z0-9_]+", str(raw)):
            tag = "#" + tok.lstrip("#")
            if tag.casefold() not in {t.casefold() for t in parsed}:
                parsed.append(tag)
    defaults = ["#MartinStrayd", "#DVSRadio", "#SingleOfTheDay", "#IndependentMusic", "#SongDiscovery"]
    for d in defaults:
        if len(parsed) >= min_tags:
            break
        if d.casefold() not in {t.casefold() for t in parsed}:
            parsed.append(d)
    return parsed[:max_tags]

def load_catalogue_song(repo_root: Path, song_id: str) -> dict:
    cat_path = repo_root / "catalog.json"
    if not cat_path.exists():
        return {"id": song_id, "title": song_id, "artist": "Martin Strayd"}
    data = json.loads(cat_path.read_text(encoding="utf-8"))
    songs = data.get("songs") if isinstance(data, dict) else data
    for s in (songs or []):
        if isinstance(s, dict) and str(s.get("id", "")).strip().casefold() == str(song_id).strip().casefold():
            return s
    return {"id": song_id, "title": song_id, "artist": "Martin Strayd"}

def load_song_bible_excerpt(repo_root: Path, song_id: str, title: str) -> str:
    sb_path = repo_root / "bible" / "SONGS-BIBLE.md"
    if not sb_path.exists():
        return ""
    txt = to_ascii_hyphens(sb_path.read_text(encoding="utf-8"))
    for needle in (song_id, title):
        if needle and needle.casefold() in txt.casefold():
            idx = txt.casefold().find(needle.casefold())
            start = max(0, idx - 250)
            end = min(len(txt), idx + 1400)
            return txt[start:end].strip()
    return ""

def build_youtube_description(song: dict, bible_note: str, existing_desc: str = "", target_min: int = 900, target_max: int = 2200, hard_min: int = 500, hard_max: int = 5000) -> str:
    title = to_ascii_hyphens(str(song.get("title") or song.get("id") or "Untitled Track")).strip()
    song_id = to_ascii_hyphens(str(song.get("id") or "CATALOG-ITEM")).strip()
    artist = "Martin Strayd"
    album = to_ascii_hyphens(str(song.get("album") or "")).strip()
    yt_url = str(song.get("youtubeUrl") or song.get("url") or "").strip()
    links = song.get("links") if isinstance(song.get("links"), dict) else {}
    spotify_url = str(links.get("spotify") or song.get("spotifyUrl") or "").strip()
    apple_url = str(links.get("appleMusic") or song.get("appleMusicUrl") or "").strip()
    tags = normalize_hashtags(["#MartinStrayd", "#DVSRadio", "#DailyVeryShow", "#SingleOfTheDay", "#OfficialAudio"], 3, 5)
    tag_line = " ".join(tags)
    t_min = max(int(hard_min or 500), int(target_min or 900))
    t_max = min(max(int(target_max or 2200), t_min + 300), int(hard_max or 5000))
    parts = []
    base_clean = strip_dates_from_social(to_ascii_hyphens(existing_desc or "")).strip()
    if base_clean:
        parts.append(base_clean)
    if len("\n\n".join(parts)) < t_min:
        note_clean = re.sub(r"\s+", " ", to_ascii_hyphens(bible_note or "")).strip()
        extra = [
            f"SINGLE OF THE DAY - {title} by {artist} ({song_id}) on DVS RADIO with Veg Anna.",
            f"Catalogue: {album} | ID: {song_id}" if album else f"Catalogue ID: {song_id}",
            note_clean[:420] if note_clean else f"Featured daily single from {artist}'s catalogue across DVS RADIO and The Daily Very Show."
        ]
        for seg in extra:
            if seg and seg not in "\n\n".join(parts):
                cand = ("\n\n".join(parts + [seg]) + ("\n\n" + tag_line if tag_line else "")).strip()
                if len(cand) <= t_max:
                    parts.append(seg)
    link_lines = [x for x in [f"YouTube: {yt_url}" if yt_url else "", f"Spotify: {spotify_url}" if spotify_url else "", f"Apple Music: {apple_url}" if apple_url else ""] if x]
    if link_lines:
        cand = ("\n\n".join(parts + ["\n".join(link_lines)]) + ("\n\n" + tag_line if tag_line else "")).strip()
        if len(cand) <= int(hard_max or 5000):
            parts.append("\n".join(link_lines))
    out = "\n\n".join(parts).strip()
    if tag_line and tag_line not in out:
        out = (out + "\n\n" + tag_line).strip()
    if len(out) > int(hard_max or 5000):
        out = out[:int(hard_max or 5000)].rstrip()
    return out

def write_minimal_a4_pdf(pdf_path: Path, lines):
    def esc(s: str) -> str:
        clean = "".join(ch if 32 <= ord(ch) < 127 else "-" for ch in to_ascii_hyphens(s))
        return clean.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")
    ops = ["BT", "/F1 11 Tf", "50 790 Td", "15 TL"]
    for ln in lines[:38]:
        ops.append(f"({esc(ln[:95])}) Tj")
        ops.append("T*")
    ops.append("ET")
    stream_bytes = ("\n".join(ops)).encode("latin-1", errors="replace")
    objs = [
        b"1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
        b"2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
        b"3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n",
        b"4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
        f"5 0 obj\n<< /Length {len(stream_bytes)} >>\nstream\n".encode("ascii") + stream_bytes + b"\nendstream\nendobj\n",
    ]
    buf = bytearray(b"%PDF-1.4\n")
    offsets = [0]
    for obj in objs:
        offsets.append(len(buf))
        buf.extend(obj)
    xref_pos = len(buf)
    buf.extend(f"xref\n0 {len(offsets)}\n0000000000 65535 f \n".encode("ascii"))
    for off in offsets[1:]:
        buf.extend(f"{off:010d} 00000 n \n".encode("ascii"))
    buf.extend(f"trailer\n<< /Size {len(offsets)} /Root 1 0 R >>\nstartxref\n{xref_pos}\n%%EOF\n".encode("ascii"))
    pdf_path.write_bytes(bytes(buf))

def build_spoken_mp3(script_text: str, voice_name: str, out_dir: Path, slug: str) -> str:
    out_dir.mkdir(parents=True, exist_ok=True)
    mp3_path = out_dir / f"{slug}-intro.mp3"
    spoken = re.sub(r"https?://\S+", "", to_ascii_hyphens(script_text or ""))
    spoken = re.sub(r"#[A-Za-z0-9_]+", "", spoken)
    spoken = re.sub(r"\bVeg\s+Anna\b", "Vegch Anna", spoken, flags=re.I)
    spoken = re.sub(r"\s+", " ", spoken).strip()
    if not spoken:
        spoken = "Single of the Day on DVS RADIO with Vegch Anna."
    voice = (voice_name or os.environ.get("TTS_VOICE") or "en-GB-SoniaNeural").strip()
    if shutil.which("edge-tts"):
        subprocess.run(["edge-tts", "--voice", voice, "--text", spoken, "--write-media", str(mp3_path)], check=False)
    if not mp3_path.exists() or mp3_path.stat().st_size == 0:
        mp3_path.write_bytes(spoken.encode("utf-8"))
    return str(mp3_path)