#!/usr/bin/env python3
"""Make the small copies of the pictures that the page shows in its grids and above the fold.

Writes WebP files to a folder named after their width next to the originals, e.g. docs/assets/img/photos/480/.
index.html and main.js refer to them; the lightbox shows the originals. It also prints the photographs' heights
at a width of 900 px, for `photoHeights` in main.js: with them, the browser knows which photos are in view.

    python3 tools/make_thumbnails.py
"""

import argparse
import collections
from pathlib import Path

from PIL import Image

IMG = Path(__file__).resolve().parent.parent / "docs" / "assets" / "img"
WIDTHS = {"photos": (120, 480), "scenes": (720,), "teaser": (720,), "figures": (1400,)}


def main():
    argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter).parse_args()
    heights = collections.defaultdict(list)
    for folder, widths in WIDTHS.items():
        for src in sorted((IMG / folder).glob("*.jpg")):
            if folder == "scenes" and src.stem.endswith("-top"):  # only shown in the lightbox
                continue
            if folder == "figures" and src.stem != "viewer-poster":
                continue
            with Image.open(src) as im:
                im = im.convert("RGB")
            if folder == "photos":
                heights[src.stem.rsplit("-", 1)[0]].append(round(900 * im.height / im.width))
            for width in widths:
                out = IMG / folder / str(width) / f"{src.stem}.webp"
                out.parent.mkdir(exist_ok=True)
                im.resize((width, round(width * im.height / im.width)), Image.LANCZOS).save(out, "WEBP", quality=75, method=6)
    for folder, widths in WIDTHS.items():
        for width in widths:
            files = list((IMG / folder / str(width)).glob("*.webp"))
            print(f"{folder}/{width}: {len(files)} files, {sum(f.stat().st_size for f in files) / 1e6:.2f} MB")
    for slug, values in heights.items():
        print(slug, values)


if __name__ == "__main__":
    main()
