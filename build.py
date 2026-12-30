"""Joins the files in src/ into one playable index.html. Run: python build.py"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent
# The order matters: later files use things defined in earlier ones.
FILES = [
    "art_base.js", "cast.js", "core.js", "art_people.js", "art_bunker.js", "art_road.js",
    "art_levels.js", "levels.js", "events.js", "events2.js", "events3.js", "ui.js", "music.js", "run.js",
]

read = lambda name: (ROOT / "src" / name).read_bytes()
page = read("head.html") + b"{\n" + b"".join(read(f) for f in FILES) + b"}\n</script>\n</body></html>\n"
(ROOT / "index.html").write_bytes(page)
print(f"Built index.html ({len(page):,} bytes)")
