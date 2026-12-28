#!/usr/bin/env python3
"""Shrink the COLMAP models in docs/scenes/ to what the page's 3D viewer shows.

Run it after prepare_viewer_scene.py. It rewrites docs/scenes/<slug>/sparse/ in place, still as valid COLMAP files,
and updates the download sizes in manifest.json and docs/scenes/index.json:

  * 3D points are rounded to 1/32768 of the scene's extent, and sorted by place, so that they compress better;
  * keypoints keep their 3D point, but not their position in the photo;
  * tracks are cut to two entries: the viewer only checks that a point has at least two.

    python3 tools/compact_scene_models.py [--slugs heroes-square ...]
"""

import argparse
import gzip
import json
import math
import struct
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
NO_POINT = 2**64 - 1
OBSERVATION = np.dtype([("x", "<f8"), ("y", "<f8"), ("id", "<u8")])


def read_images(data):
    """[(header bytes including the name, image id, 3D point id per keypoint)]"""
    (count,), at, images = struct.unpack_from("<Q", data), 8, []
    for _ in range(count):
        start = at
        at = data.index(b"\0", at + 64) + 1
        header = data[start:at]
        (n,) = struct.unpack_from("<Q", data, at)
        ids = np.frombuffer(data, OBSERVATION, n, at + 8)["id"]
        at += 8 + n * OBSERVATION.itemsize
        images.append((header, struct.unpack_from("<I", header)[0], ids[ids != NO_POINT]))
    assert at == len(data)
    return images


def read_points(data):
    (count,), at = struct.unpack_from("<Q", data), 8
    ids, xyz, rgb = np.empty(count, np.uint64), np.empty((count, 3)), np.empty((count, 3), np.uint8)
    errors, lengths = np.empty(count), np.empty(count, np.int64)
    for i in range(count):
        pid, x, y, z, r, g, b, errors[i], lengths[i] = struct.unpack_from("<Q3d3BdQ", data, at)
        ids[i], xyz[i], rgb[i] = pid, (x, y, z), (r, g, b)
        at += 51 + 8 * int(lengths[i])
    assert at == len(data)
    return ids, xyz, rgb, errors, lengths


def morton_order(xyz):
    low, high = xyz.min(0), xyz.max(0)
    cells = ((xyz - low) / np.maximum(high - low, 1e-12) * 1023).astype(np.uint64)
    code = np.zeros(len(xyz), np.uint64)
    for bit in range(10):
        for axis in range(3):
            code |= ((cells[:, axis] >> np.uint64(bit)) & np.uint64(1)) << np.uint64(3 * bit + axis)
    return np.argsort(code, kind="stable")


def compact(sparse):
    images = read_images(gzip.decompress((sparse / "images.bin.gz").read_bytes()))
    ids, xyz, rgb, errors, lengths = read_points(gzip.decompress((sparse / "points3D.bin.gz").read_bytes()))
    extent = float(np.max(np.percentile(xyz, 98, 0) - np.percentile(xyz, 2, 0)))
    step = 2.0 ** math.floor(math.log2(extent / 32768))  # a power of two, so that the numbers end in zeros
    order = morton_order(xyz)
    ids, rgb, errors, lengths = ids[order], rgb[order], errors[order], np.minimum(lengths[order], 2)
    xyz = np.round(xyz[order] / step) * step
    errors = np.ceil(errors * 16) / 16  # rounded up to not get below the viewer's limit

    points = bytearray(struct.pack("<Q", len(ids)))
    track = struct.pack("<II", images[0][1], 0)
    for i in range(len(ids)):
        points += struct.pack("<Q3d3BdQ", i, *xyz[i], *(int(v) for v in rgb[i]), errors[i], lengths[i]) + track * int(lengths[i])

    by_id = np.argsort(ids)
    out = bytearray(struct.pack("<Q", len(images)))
    for header, _, seen in images:
        rows = np.zeros(len(seen), OBSERVATION)
        rows["id"] = np.sort(by_id[np.searchsorted(ids, seen, sorter=by_id)])
        out += header + struct.pack("<Q", len(rows)) + rows.tobytes()
    return {"images.bin.gz": bytes(out), "points3D.bin.gz": bytes(points)}


def write_atomically(path, data):
    temporary = path.with_name(path.name + ".tmp")
    temporary.write_bytes(data)
    temporary.replace(path)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--root", type=Path, default=ROOT / "docs" / "scenes")
    parser.add_argument("--slugs", nargs="*", help="default: all scenes in index.json")
    args = parser.parse_args()
    index = json.loads((args.root / "index.json").read_text())
    for slug in args.slugs or index["scenes"]:
        sparse = args.root / slug / "sparse"
        before = sum(f.stat().st_size for f in sparse.iterdir())
        for name, data in compact(sparse).items():
            write_atomically(sparse / name, gzip.compress(data, 9, mtime=0))
        size = sum(f.stat().st_size for f in sparse.iterdir())
        path = args.root / slug / "manifest.json"
        manifest = json.loads(path.read_text())
        manifest["bytes"]["model"] = size
        write_atomically(path, json.dumps(manifest, separators=(",", ":")).encode())
        index = json.loads((args.root / "index.json").read_text())
        index["scenes"][slug]["bytes"]["model"] = size
        write_atomically(args.root / "index.json", (json.dumps(index, indent=1) + "\n").encode())
        print(f"{slug}: {before / 1e6:.1f} -> {size / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
