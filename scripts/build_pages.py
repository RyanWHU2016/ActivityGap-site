"""Validate local website references and build the Pages artifact using only static presentation files."""
import argparse
import hashlib
import json
import shutil
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]


class References(HTMLParser):
    def __init__(self):
        super().__init__()
        self.values = []

    def handle_starttag(self, tag, attrs):
        self.values.extend(value for key, value in attrs if key in {"href", "src"} and value)


def build(output):
    output = output.resolve()
    if output.exists():
        raise ValueError("Choose a fresh output directory")
    record = json.loads((ROOT / "publication.json").read_text())
    if hashlib.sha256((ROOT / "atlas.html").read_bytes()).hexdigest() != record["atlas"]["sha256"]:
        raise ValueError("County atlas does not match the approved publication checksum")
    files = sorted(ROOT.glob("*.html"))
    files += sorted(path for path in (ROOT / "assets").rglob("*") if path.is_file())
    files += [ROOT / "publication.json", ROOT / ".nojekyll"]
    for path in files:
        relative = path.relative_to(ROOT)
        if path.is_symlink() or not path.resolve().is_relative_to(ROOT):
            raise ValueError(f"Symlink or escaping file: {relative}")
        if path.suffix not in {".html", ".png", ".css", ".js"} and str(relative) not in {
            "publication.json", ".nojekyll"
        }:
            raise ValueError(f"Unexpected file in static website: {relative}")
    output.mkdir(parents=True)
    for path in files:
        target = output / path.relative_to(ROOT)
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(path, target)
    for path in output.glob("*.html"):
        parser = References()
        parser.feed(path.read_text())
        for value in parser.values:
            url = urlsplit(value)
            if url.scheme or url.netloc or not url.path:
                continue
            target = (path.parent / unquote(url.path)).resolve()
            if not target.is_relative_to(output) or not target.is_file():
                raise ValueError(f"Broken local reference in {path.name}: {value}")
    print(f"Validated {len(files)} static presentation files")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, required=True)
    build(parser.parse_args().output)
