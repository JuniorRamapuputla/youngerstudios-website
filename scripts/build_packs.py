"""
build_packs.py: turns your pack folders into src/data/packs.json for the website.

Run from the website folder:
    python scripts/build_packs.py "C:/Dev/packs"

It never changes your pack folders; it only READS them and WRITES one JSON file.
"""

# ---------- Imports (all built into Python, nothing to install) ----------
import json      # read info.json / write packs.json
import re        # regular expressions: pattern matching on text
import sys       # sys.argv = command-line arguments, sys.exit = stop with an error code
from datetime import date        # to check "released" is a real date
from pathlib import Path         # modern, cross-platform way to work with file paths

# ---------- Settings ----------
# Where the result goes. Path(__file__) = this script's own location,
# .parent = scripts/, .parent again = the website folder. So this works
# no matter which folder you run the command from.
WEBSITE = Path(__file__).resolve().parent.parent
OUTPUT = WEBSITE / "src" / "data" / "packs.json"   # "/" joins path parts (pathlib magic)

# The only allowed level-1 folder names (after "(YNG) " is removed).
# A set {} is used because checking "x in set" is instant, and order doesn't matter.
CATEGORIES = {"Drums", "Drum Loops", "One Shots", "808", "Loops",
              "Vocals", "Vox", "FX", "MIDI", "Presets", "Projects"}

PACK_TYPES = {"Sample Pack", "Vocal Pack", "FLP"}

# Files that are about the pack, not IN the pack, plus junk Windows/Mac create
# by themselves (desktop.ini, Thumbs.db, .DS_Store). Lower-case for easy comparison.
SKIP_FILES = {"info.json", "readme.txt", "desktop.ini", "thumbs.db", ".ds_store"}

# Friendly names for file types, shown on the pack page.
FILE_TYPES = {".wav": "WAV", ".mp3": "MP3", ".mid": "MIDI", ".midi": "MIDI",
              ".flp": "FL Studio project", ".fst": "FL preset"}

# Matches a "(YNG)" tag at the START of a name, plus any spaces after it.
#   ^      = start of the text
#   \(     = a literal "(" (brackets are special in regex, so escape with \)
#   \s*    = zero or more spaces
PREFIX = re.compile(r"^\(YNG\)\s*")
OLD_PREFIX = re.compile(r"^\[YNG\]\s*")   # the old square-bracket style, to warn about

warnings = []   # collected problems that don't stop the build, printed at the end


def clean_name(name: str, where: str) -> str:
    """Remove the (YNG) tag from a folder name. Warn if the old [YNG] style is used."""
    if OLD_PREFIX.match(name):
        warnings.append(f'{where}: uses [YNG]; rename to (YNG)')
        return OLD_PREFIX.sub("", name)
    return PREFIX.sub("", name)          # .sub("", ...) = replace the match with nothing


def slugify(text: str) -> str:
    """'Lets Go Brother Sample Pack' -> 'lets-go-brother-sample-pack' (used in the URL)."""
    text = text.lower()
    text = re.sub(r"[^a-z0-9]+", "-", text)   # [^...] = anything NOT a-z or 0-9; + = one or more
    return text.strip("-")                     # remove dashes at the start/end


def pack_files(folder: Path):
    """Every real file inside folder, at ANY depth (rglob = recursive search)."""
    return [f for f in folder.rglob("*")
            if f.is_file() and f.name.lower() not in SKIP_FILES]


def load_info(pack: Path) -> dict:
    """Read and CHECK info.json. Any mistake stops the whole build with a clear message.
    Failing loudly here is better than publishing a broken pack page."""
    info_file = pack / "info.json"
    if not info_file.exists():
        sys.exit(f"❌ {pack.name}: missing info.json")

    try:
        # encoding="utf-8" matters on Windows: its default encoding can mangle é, ’, emoji
        info = json.loads(info_file.read_text(encoding="utf-8"))
    except json.JSONDecodeError as e:
        # e.g. a missing comma. e.lineno tells you exactly where.
        sys.exit(f"❌ {pack.name}/info.json is not valid JSON (line {e.lineno}): {e.msg}")

    problems = []
    for field in ("title", "artist", "type", "released", "bpm", "original"):
        if field not in info:
            problems.append(f"missing '{field}'")

    if info.get("type") not in PACK_TYPES:
        problems.append(f"type must be one of {sorted(PACK_TYPES)}")

    # isinstance checks the TYPE: "113" (text) is not 113 (number).
    # bool is excluded because in Python True counts as the number 1.
    bpm = info.get("bpm")
    if not isinstance(bpm, int) or isinstance(bpm, bool) or not 100 <= bpm <= 130:
        problems.append("bpm must be a whole number between 100 and 130")

    if not isinstance(info.get("original"), bool):
        problems.append("original must be true or false (no quotes)")

    try:
        date.fromisoformat(str(info.get("released")))   # fails on "2026-13-40" or "7 Dec"
    except ValueError:
        problems.append("released must be a date like 2026-12-07")

    for field in ("youtube", "drive"):
        url = info.get(field, "")
        if url and not url.startswith("https://"):      # empty is allowed (not live yet)
            problems.append(f"{field} must start with https://")

    if problems:
        sys.exit(f"❌ {pack.name}/info.json:\n   - " + "\n   - ".join(problems))
    return info


def describe_categories(pack: Path) -> list:
    """Sample/vocal packs: one entry per level-1 category folder."""
    result = []
    for folder in sorted(p for p in pack.iterdir() if p.is_dir()):
        name = clean_name(folder.name, f"{pack.name}/{folder.name}")
        if name not in CATEGORIES:
            warnings.append(f'{pack.name}: unknown category "{name}" (allowed: {", ".join(sorted(CATEGORIES))})')
        subfolders = [clean_name(s.name, s.name) for s in sorted(folder.iterdir()) if s.is_dir()]
        result.append({
            "name": name,
            "files": len(pack_files(folder)),
            "subfolders": subfolders,       # e.g. ["Bass", "Chords"]; shown on the page
        })
    return result


def describe_file_types(pack: Path) -> list:
    """FLP packs are flat, so group by file type instead of folder."""
    counts = {}
    for f in pack_files(pack):
        label = FILE_TYPES.get(f.suffix.lower(), f.suffix.upper().lstrip("."))
        counts[label] = counts.get(label, 0) + 1   # .get(key, 0) = 0 if not counted yet
    return [{"name": k, "files": v, "subfolders": []} for k, v in sorted(counts.items())]


def main():
    # Git Bash on Windows often runs Python with an old text encoding (cp1252) that
    # can't print emoji like ✅ and crashes. Force UTF-8 for normal output and errors.
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")

    # sys.argv[0] is the script name; [1] is the first thing you typed after it.
    if len(sys.argv) != 2:
        sys.exit('Usage: python scripts/build_packs.py "C:/Dev/packs"')
    packs_dir = Path(sys.argv[1])
    if not packs_dir.is_dir():
        sys.exit(f"❌ Folder not found: {packs_dir}")

    packs = []
    for pack in sorted(p for p in packs_dir.iterdir() if p.is_dir()):
        info = load_info(pack)
        clean_name(pack.name, pack.name)    # only to warn about [YNG] on the pack folder

        contents = (describe_file_types(pack) if info["type"] == "FLP"
                    else describe_categories(pack))
        files = pack_files(pack)

        packs.append({
            "slug": slugify(info["title"]),
            **info,                          # ** = copy every field from info.json in here
            "contents": contents,
            "totalFiles": len(files),
            "sizeMB": round(sum(f.stat().st_size for f in files) / 1_000_000, 1),
        })

    # Two packs with the same title would get the same URL; the second would overwrite the first.
    slugs = [p["slug"] for p in packs]
    duplicates = {s for s in slugs if slugs.count(s) > 1}
    if duplicates:
        sys.exit(f"❌ Two packs have the same title/slug: {duplicates}")

    packs.sort(key=lambda p: p["released"], reverse=True)   # newest first

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)       # create src/data/ if needed
    # ensure_ascii=False keeps characters like é readable instead of \u00e9
    OUTPUT.write_text(json.dumps(packs, indent=2, ensure_ascii=False), encoding="utf-8", newline="\n")

    for p in packs:
        print(f"✅ {p['title']}: {p['totalFiles']} files, {p['sizeMB']} MB")
    for w in warnings:
        print(f"⚠️  {w}")
    print(f"\nWrote {len(packs)} packs to {OUTPUT.relative_to(WEBSITE)}")


# Only run main() when this file is run directly (not when imported by another script).
if __name__ == "__main__":
    main()