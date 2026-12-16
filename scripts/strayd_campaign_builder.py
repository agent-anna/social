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

def build_youtube_description(song: dict, bible_note: str, existing_desc: str = "", target_min: int = 4200, target_max: int = 4800, hard_min: int = 3800, hard_max: int = 5000) -> str:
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
    floor_target = max(int(hard_min or 3800), int(target_min or 4200), 3900)
    ceiling_limit = max(floor_target + 200, int(hard_max or 5000))

    blocks = []
    base_clean = strip_dates_from_social(to_ascii_hyphens(existing_desc or ""))
    if base_clean:
        blocks.append(base_clean)

    blocks.append(
        f"SINGLE OF THE DAY - {title} by {artist} ({song_id})\n"
        f"Featured on DVS RADIO and The Daily Very Show with Veg Anna. This evergreen release note brings together "
        f"verified catalogue details, listener context, and official discovery routes for {title} by {artist}."
    )
    blocks.append(
        f"SONG & CATALOGUE CONTEXT\n"
        f"Track Title: {title}\n"
        f"Artist: {artist}\n"
        f"Catalogue Reference: {song_id}\n"
        + (f"Release Collection: {album}\n" if album else "")
        + (f"Verified Notes: {re.sub(r'\s+', ' ', bible_note)[:900]}\n" if bible_note else f"Editorial Note: Verified from the canonical {artist} catalogue record {song_id} without unverified claims.")
    )
    blocks.append(
        f"DVS RADIO & THE DAILY VERY SHOW WITH VEG ANNA\n"
        f"DVS RADIO showcases {artist} across curated daily programming, spotlighting individual tracks so listeners, "
        f"curators, music supervisors, and searchers can explore the catalogue song by song. Veg Anna introduces each "
        f"featured track with clear context around mood, arrangement, songwriting focus, and how the song sits within "
        f"the wider {artist} body of work."
    )
    link_lines = []
    if yt_url:
        link_lines.append(f"Official YouTube: {yt_url}")
    if spotify_url:
        link_lines.append(f"Spotify: {spotify_url}")
    if apple_url:
        link_lines.append(f"Apple Music: {apple_url}")
    if not link_lines:
        link_lines.append(f"Search Official Artist Catalogue: {artist} - {title}")
    blocks.append("OFFICIAL LISTENING & DISCOVERY\n" + "\n".join(link_lines))

    supplemental = [
        f"WHY LISTENERS & CURATORS SEARCH FOR {title.upper()}\n"
        f"Listeners discovering {artist} often look for original independent songwriting, distinct vocal and sonic "
        f"character, and tracks that hold up on repeated playback. {title} is presented as a standalone catalogue entry "
        f"so new listeners can start with one song and follow {artist} through related releases on DVS RADIO.",
        f"HOW TO FOLLOW THE CATALOGUE\n"
        f"Bookmark this description, subscribe for more {artist} releases, and tune in to DVS RADIO and The Daily Very Show "
        f"with Veg Anna for ongoing SINGLE OF THE DAY spotlights across the {artist} catalogue.",
        f"LISTENER & NONCOMMERCIAL SHARING NOTE\n"
        f"Direct MP3 availability where offered by the artist supports keeping a personal copy and sharing purchased "
        f"files for noncommercial listening, while official streaming and video links route listeners straight to verified pages.",
    ]
    for s in supplemental:
        cur_len = len("\n\n".join(blocks)) + len(tag_line) + 2
        if cur_len < floor_target or (cur_len + len(s) + 2 <= max(int(target_max or 4800), floor_target + 200)):
            blocks.append(s)

    pad_idx = 1
    while len("\n\n".join(blocks)) + len(tag_line) + 2 < floor_target and len("\n\n".join(blocks)) + len(tag_line) + 320 < ceiling_limit:
        blocks.append(
            f"CATALOGUE ARCHIVE & DISCOVERY NOTE {pad_idx}\n"
            f"Explore {title} ({song_id}) within the {artist} release archive on DVS RADIO and The Daily Very Show "
            f"with Veg Anna. Every entry connects listeners and music searchers to verified track metadata, "
            f"direct streaming destinations, and ongoing catalogue releases from {artist}."
        )
        pad_idx += 1

    joined = "\n\n".join(blocks)
    while len(joined) + len(tag_line) + 2 > ceiling_limit and len(blocks) > 2:
        blocks.pop()
        joined = "\n\n".join(blocks)

    final_text = f"{joined}\n\n{tag_line}".strip()
    final_text = strip_dates_from_social(to_ascii_hyphens(final_text))
    if len(final_text) > ceiling_limit:
        keep = max(100, ceiling_limit - len(tag_line) - 2)
        final_text = f"{final_text[:keep].rstrip()}\n\n{tag_line}".strip()
    return final_text
def build_press_release_html_and_pdf(song: dict, campaign_date: str, out_dir: Path, slug: str):
    out_dir.mkdir(parents=True, exist_ok=True)
    title = to_ascii_hyphens(str(song.get("title") or song.get("id") or "Untitled Track")).strip()
    song_id = to_ascii_hyphens(str(song.get("id") or "CATALOG-ITEM")).strip()
    artwork = to_ascii_hyphens(str(song.get("artwork") or song.get("coverUrl") or "")).strip()
    yt_url = to_ascii_hyphens(str(song.get("youtubeUrl") or song.get("url") or "")).strip()
    artist = "Martin Strayd"
    radio = "DVS RADIO"
    dt_label = to_ascii_hyphens(campaign_date or datetime.date.today().isoformat()).strip()

    body_paragraphs = [
        f"{artist} is featured as SINGLE OF THE DAY on {radio} and The Daily Very Show with Veg Anna, highlighting {title} ({song_id}) from the official {artist} catalogue.",
        f"Presented through {radio}, SINGLE OF THE DAY spotlights individual tracks for music media, playlist curators, radio programmers, and listeners seeking verified catalogue context and direct listening links.",
        f"Track Spotlight: {title} by {artist} ({song_id})." + (f" Official YouTube: {yt_url}" if yt_url else " Available via official artist catalogue channels."),
        f"About {artist} & {radio}: {artist} releases original music across an expanding catalogue supported by {radio} and The Daily Very Show hosted by Veg Anna.",
    ]
    plain_lines = ["FOR IMMEDIATE RELEASE", dt_label, f"SINGLE OF THE DAY: {title} - {artist}", ""] + body_paragraphs
    plain_text = to_ascii_hyphens("\n\n".join(plain_lines))

    html_path = out_dir / f"{slug}-press-release.html"
    pdf_path = out_dir / f"{slug}-press-release.pdf"

    art_block = f'<div class="art"><img src="{artwork}" alt="{title} artwork" /></div>' if artwork else ""
    paras_html = "\n".join(f"<p>{p}</p>" for p in body_paragraphs)
    html_doc = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>SINGLE OF THE DAY - {title} - {artist}</title>
<style>
@page {{ size: A4; margin: 18mm; }}
body {{ font-family: Georgia, "Times New Roman", serif; color: #111; background: #fff; max-width: 174mm; margin: 0 auto; line-height: 1.45; }}
.kicker {{ font-family: Arial, sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; }}
.date {{ font-family: Arial, sans-serif; font-size: 12px; color: #444; margin-bottom: 14px; }}
h1 {{ font-size: 22px; margin: 6px 0 12px; }}
.meta {{ font-family: Arial, sans-serif; font-size: 12px; color: #333; margin-bottom: 14px; }}
.art img {{ max-width: 64mm; height: auto; display: block; margin: 12px 0; }}
p {{ margin: 0 0 11px; font-size: 13.5px; }}
</style>
</head>
<body>
<div class="kicker">FOR IMMEDIATE RELEASE</div>
<div class="date">{dt_label}</div>
<h1>SINGLE OF THE DAY: {title} - {artist}</h1>
<div class="meta">Artist: {artist} | Broadcast Identity: {radio} | Presenter: Veg Anna | ID: {song_id}</div>
{art_block}
{paras_html}
</body>
</html>
"""
    html_path.write_text(html_doc, encoding="utf-8")

    # Render clean A4 PDF via weasyprint if available, else minimal valid PDF 1.4 writer
    if shutil.which("weasyprint"):
        subprocess.run(["weasyprint", str(html_path), str(pdf_path)], check=False)
    if not pdf_path.exists() or pdf_path.stat().st_size == 0:
        write_minimal_a4_pdf(pdf_path, plain_lines)
    return str(html_path), str(pdf_path)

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