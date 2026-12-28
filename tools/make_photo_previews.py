#!/usr/bin/env python3
"""Make the small copies of the Fortepan photos that the Budapest viewer shows first.

Fortepan's image server is sometimes slow, and does not let browsers keep its files. So the viewer first shows a small
copy from this website, until the 1600 px version from Fortepan has arrived. This script writes one AVIF file per photo
in docs/scenes/fortepan-3d/poses.json.gz to docs/photos/<last two digits of the id>/<id>.avif, and deletes the copies
of photos that are not in it anymore. Existing copies are kept.

The source folder needs fortepan_<id>.jpg for each photo, e.g. from
https://fortepan.download/file/fortepan-eu/480/fortepan_<id>.jpg.

    python3 tools/make_photo_previews.py --source <folder>
"""

import argparse
import gzip
import itertools
import json
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image

DOCS = Path(__file__).resolve().parent.parent / "docs"
QUALITY = 40


def make(source, target):
    if not target.exists():
        target.parent.mkdir(parents=True, exist_ok=True)
        temporary = target.with_suffix(".tmp")
        with Image.open(source) as image:
            image.convert("RGB").save(temporary, "AVIF", quality=QUALITY, speed=4, max_threads=1)
        temporary.replace(target)
    return target.stat().st_size


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--source", type=Path, required=True)
    parser.add_argument("--processes", type=int, default=40)
    args = parser.parse_args()
    poses = json.loads(gzip.decompress((DOCS / "scenes" / "fortepan-3d" / "poses.json.gz").read_bytes()))
    ids = list(itertools.accumulate(poses["mid"]))
    targets = [DOCS / "photos" / f"{i % 100:02}" / f"{i}.avif" for i in ids]
    with ProcessPoolExecutor(args.processes) as executor:
        sizes = list(executor.map(make, [args.source / f"fortepan_{i}.jpg" for i in ids], targets, chunksize=20))
    for path in set((DOCS / "photos").glob("*/*.avif")) - set(targets):
        path.unlink()
    print(f"{len(sizes)} photos, {sum(sizes) / 1e6:.0f} MB, {sum(sizes) / len(sizes) / 1e3:.1f} kB on average, largest {max(sizes) / 1e3:.0f} kB")


if __name__ == "__main__":
    main()
