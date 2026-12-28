#!/usr/bin/env python3
"""Write light previews of the COLMAP models in docs/scenes/ for the small 3D viewers on the page.

Run it after compact_scene_models.py. It writes docs/scenes/<slug>/preview/ and adds it to manifest.json. A preview is a
valid COLMAP model too, with the same images and cameras as sparse/, but with only some of the 3D points and without
keypoints. The viewer loads the full model once a visitor presses in a small viewer.

    python3 tools/make_scene_previews.py [--slugs heroes-square ...] [--points 40000]
"""

import argparse
import gzip
import json
import math
import struct
from pathlib import Path

import numpy as np

from compact_scene_models import ROOT, morton_order, read_images, read_points, write_atomically

# The viewer hides points which fewer images see.
MIN_TRACK_LENGTH = 2
# Steps between coordinates, relative to the extent of the scene. A card is a few hundred pixels wide.
STEPS = 4096


def preview(sparse, count):
    images = read_images(gzip.decompress((sparse / "images.bin.gz").read_bytes()))
    _, xyz, rgb, errors, lengths = read_points(gzip.decompress((sparse / "points3D.bin.gz").read_bytes()))
    usable = np.flatnonzero(lengths >= MIN_TRACK_LENGTH)
    chosen = np.random.default_rng(0).permutation(usable)[:count]
    xyz, rgb, errors = xyz[chosen], rgb[chosen], errors[chosen]
    extent = float(np.max(np.percentile(xyz, 98, 0) - np.percentile(xyz, 2, 0)))
    step = 2.0 ** math.floor(math.log2(extent / STEPS))  # a power of two, so that the numbers end in zeros
    xyz = np.round(xyz / step) * step
    errors = np.ceil(errors * 2) / 2  # rounded up to not get below the viewer's limit
    order = morton_order(xyz)

    track = struct.pack("<II", images[0][1], 0) * MIN_TRACK_LENGTH
    points = bytearray(struct.pack("<Q", len(order)))
    for n, i in enumerate(order):
        points += struct.pack("<Q3d3BdQ", n, *xyz[i], *(int(v) for v in rgb[i]), errors[i], MIN_TRACK_LENGTH) + track
    out = struct.pack("<Q", len(images)) + b"".join(header + struct.pack("<Q", 0) for header, _, _ in images)
    return {"images.bin.gz": out, "points3D.bin.gz": bytes(points)}


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--root", type=Path, default=ROOT / "docs" / "scenes")
    parser.add_argument("--slugs", nargs="*", help="default: all scenes in index.json")
    parser.add_argument("--points", type=int, default=40000)
    args = parser.parse_args()
    for slug in args.slugs or json.loads((args.root / "index.json").read_text())["scenes"]:
        scene = args.root / slug
        (scene / "preview").mkdir(exist_ok=True)
        for name, data in preview(scene / "sparse", args.points).items():
            write_atomically(scene / "preview" / name, gzip.compress(data, 9, mtime=0))
        manifest = json.loads((scene / "manifest.json").read_text())
        files = {name: url if name.startswith("cameras") else url.replace("sparse/", "preview/") for name, url in manifest["files"].items()}
        manifest["preview"] = {"files": files, "bytes": sum((scene / url).stat().st_size for url in files.values())}
        write_atomically(scene / "manifest.json", json.dumps(manifest, separators=(",", ":")).encode())
        print(f"{slug}: {manifest['preview']['bytes'] / 1e6:.2f} MB")


if __name__ == "__main__":
    main()
