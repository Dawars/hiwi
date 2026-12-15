#!/usr/bin/env python3
"""Prepare one COLMAP sparse model for the project page's COLMAP 3D web viewer.

The page (docs/index.html, "Benchmark scenes") loads each scene from
docs/scenes/<slug>/manifest.json. This script writes that folder:

    docs/scenes/index.json                         (every scene published so far)
    docs/scenes/<slug>/manifest.json
    docs/scenes/<slug>/sparse/cameras.bin.gz, images.bin.gz, points3D.bin.gz
    docs/scenes/<slug>/images/<image_id>.jpg      (only with --images)

What it does to keep the download small enough for GitHub Pages:
  * keeps at most --max-points 3D points; points the viewer shows by default
    (track length >= 3, error <= 2 px) are kept first, picked at random;
  * drops 2D keypoints that have no kept 3D point;
  * with --images, writes photos downscaled to --image-size px (long side) and
    rescales the cameras and keypoints to match, so the viewer's keypoint
    overlays and observation crops line up with the small photos;
  * writes the legacy binary format (no rigs.bin / frames.bin), gzip-compressed.

Camera colours: the page colours each camera by its benchmark group, read from
  --split      a NeRF-W style .tsv (tab-separated, header with `filename` and
               `split` columns; split is train or test), as used by nerf_pl and
               nerfbaselines for Phototourism-style scenes;
  --test-list  and/or a text file with one test image name per line;
  --excluded-list  images removed by the cross-validation cleaning (one per line);
  --shown      image name(s) of the test view in the paper's comparison figure.
               Without it, a test image whose file name contains the scene's
               Fortepan id from the figure (e.g. 39757 for Heroes' Square) is used.
Names match the image names in images.bin, or just their file names.
Groups: train, test, shown, excluded, other (registered but not in the split).

Run with the pi3 conda env (torch is not needed):
    KMP_DUPLICATE_LIB_OK=TRUE ~/miniconda3/envs/pi3/bin/python tools/prepare_viewer_scene.py \
        --model path/to/sparse/0 --images path/to/images --slug heroes-square

Slugs used by the page: heroes-square, ferenciek-square, deak-ferenc-square,
fishermens-bastion, blaha-lujza-square, szell-kalman-square, puskas-stadium,
buda-hill-overview, parliament, kalvin-square.
"""

import argparse
import csv
import gzip
import json
import re
import struct
import sys
from pathlib import Path

import numpy as np
import pycolmap
from PIL import Image, ImageOps

INVALID_POINT3D_ID = 2**64 - 1
OBS_DTYPE = np.dtype([("x", "<f8"), ("y", "<f8"), ("id", "<u8")])
TRACK_DTYPE = np.dtype([("image_id", "<u4"), ("point2D_idx", "<u4")])
# slug -> Fortepan id of the test view shown in the paper's comparison figures
SHOWN_FORTEPAN_ID = {
    "heroes-square": 39757, "ferenciek-square": 227836, "deak-ferenc-square": 209230,
    "fishermens-bastion": 53042, "blaha-lujza-square": 201867, "szell-kalman-square": 253524,
    "puskas-stadium": 218357, "buda-hill-overview": 191163, "parliament": 197064, "kalvin-square": 3559,
}
SLUGS = set(SHOWN_FORTEPAN_ID)


def parse_args():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--model", required=True, type=Path, help="COLMAP sparse model folder (cameras.bin, images.bin, points3D.bin)")
    p.add_argument("--slug", required=True, help="scene slug used by the page, e.g. heroes-square")
    p.add_argument("--images", type=Path, help="image root; names in images.bin are relative to it. Omit to publish no photos")
    p.add_argument("--out-root", type=Path, default=Path(__file__).resolve().parent.parent / "docs" / "scenes")
    p.add_argument("--max-points", type=int, default=150_000, help="cap on 3D points (default 150000; 0 = keep all)")
    p.add_argument("--min-track", type=int, default=2, help="drop 3D points with a shorter track (default 2)")
    p.add_argument("--max-error", type=float, default=None, help="drop 3D points with a larger reprojection error in px")
    p.add_argument("--image-size", type=int, default=640, help="long side of published photos in px (default 640)")
    p.add_argument("--jpeg-quality", type=int, default=80)
    p.add_argument("--no-gzip", action="store_true", help="write plain .bin files")
    p.add_argument("--seed", type=int, default=0)
    p.add_argument("--split", type=Path, help="NeRF-W style .tsv with filename and split (train/test) columns")
    p.add_argument("--test-list", type=Path, help="text file, one test image name per line")
    p.add_argument("--excluded-list", type=Path, help="text file, one name per line: images removed by cross-validation")
    p.add_argument("--shown", nargs="*", default=None, help="name(s) of the test view(s) in the comparison figure")
    return p.parse_args()


def pose_of(image):
    cfw = image.cam_from_world
    cfw = cfw() if callable(cfw) else cfw
    x, y, z, w = (float(v) for v in cfw.rotation.quat)  # Eigen order
    return (w, x, y, z), tuple(float(v) for v in cfw.translation)


def has_pose(image):
    hp = image.has_pose
    return bool(hp() if callable(hp) else hp)


def read_names(path):
    return {line.strip() for line in path.read_text(encoding="utf-8").splitlines() if line.strip() and not line.startswith("#")}


def read_split_tsv(path):
    with path.open(newline="", encoding="utf-8") as f:
        rows = list(csv.DictReader(f, delimiter="\t"))
    if not rows or "filename" not in rows[0] or "split" not in rows[0]:
        sys.exit(f"{path}: expected a tab-separated header with 'filename' and 'split' columns")
    return {r["filename"].strip(): r["split"].strip().lower() for r in rows if r.get("filename")}


def image_groups(rec, image_ids, args):
    """image id -> group name, or {} when no split information was given."""
    if not (args.split or args.test_list or args.excluded_list or args.shown):
        return {}
    split = read_split_tsv(args.split) if args.split else {}
    tests = read_names(args.test_list) if args.test_list else set()
    excluded = read_names(args.excluded_list) if args.excluded_list else set()
    shown = set(args.shown or [])

    def lookup(name, table):
        base = name.rsplit("/", 1)[-1]
        if isinstance(table, dict):
            return table.get(name, table.get(base))
        return name in table or base in table

    groups = {}
    for iid in image_ids:
        name = rec.images[iid].name
        if lookup(name, shown):
            groups[iid] = "shown"
        elif lookup(name, excluded):
            groups[iid] = "excluded"
        elif lookup(name, tests) or lookup(name, split) == "test":
            groups[iid] = "test"
        elif lookup(name, split) == "train" or (not split and (tests or excluded)):
            groups[iid] = "train"
        else:
            groups[iid] = "other"

    if args.shown is None and args.slug in SHOWN_FORTEPAN_ID:
        pattern = re.compile(rf"(?<!\d){SHOWN_FORTEPAN_ID[args.slug]}(?!\d)")
        hits = [i for i in image_ids if groups[i] == "test" and pattern.search(rec.images[i].name.rsplit("/", 1)[-1])]
        for i in hits:
            groups[i] = "shown"
        if len(hits) != 1:
            print(f"  note: {len(hits)} test images match Fortepan id {SHOWN_FORTEPAN_ID[args.slug]}; "
                  f"pass --shown NAME to mark the comparison view", file=sys.stderr)
    counts = {}
    for g in groups.values():
        counts[g] = counts.get(g, 0) + 1
    print(f"  camera groups: {counts}")
    return groups


def select_points(rec, args, rng):
    ids = np.fromiter(rec.points3D.keys(), dtype=np.uint64, count=rec.num_points3D())
    track_len = np.empty(len(ids), dtype=np.int64)
    error = np.empty(len(ids), dtype=np.float64)
    for i, pid in enumerate(ids):
        pt = rec.points3D[int(pid)]
        track_len[i] = pt.track.length()
        error[i] = pt.error
    ok = track_len >= args.min_track
    if args.max_error is not None:
        ok &= error <= args.max_error
    cand = np.flatnonzero(ok)
    if args.max_points and len(cand) > args.max_points:
        shown = cand[(track_len[cand] >= 3) & (error[cand] <= 2.0)]  # the viewer's default filters
        rest = np.setdiff1d(cand, shown, assume_unique=True)
        rng.shuffle(shown)
        rng.shuffle(rest)
        cand = np.concatenate([shown, rest])[: args.max_points]
    return np.sort(ids[cand])


def camera_scales(rec, args, image_ids):
    """Per camera: (new_width, new_height, sx, sy). Identity without --images."""
    used = {rec.images[i].camera_id for i in image_ids}
    out = {}
    for cid in used:
        cam = rec.cameras[cid]
        w, h = int(cam.width), int(cam.height)
        if args.images and args.image_size:
            s = min(1.0, args.image_size / max(w, h))
            nw, nh = max(1, round(w * s)), max(1, round(h * s))
        else:
            nw, nh = w, h
        out[cid] = (nw, nh, nw / w, nh / h)
    return out


def write_cameras(rec, scales):
    buf = bytearray(struct.pack("<Q", len(scales)))
    for cid in sorted(scales):
        cam = rec.cameras[cid]
        nw, nh, sx, sy = scales[cid]
        params = np.array(cam.params, dtype=np.float64)
        f_idx, pp_idx = list(cam.focal_length_idxs()), list(cam.principal_point_idxs())
        if len(f_idx) == 1:
            params[f_idx[0]] *= (sx + sy) / 2
        elif len(f_idx) == 2:
            params[f_idx[0]] *= sx
            params[f_idx[1]] *= sy
        if len(pp_idx) == 2:
            params[pp_idx[0]] *= sx
            params[pp_idx[1]] *= sy
        buf += struct.pack("<IiQQ", cid, int(cam.model.value), nw, nh)
        buf += params.astype("<f8").tobytes()
    return bytes(buf)


def write_images_and_tracks(rec, image_ids, kept, scales):
    """images.bin bytes, plus (image_id, old point2D idx) -> new idx."""
    kept_set = set(int(p) for p in kept)
    remap = {}
    buf = bytearray(struct.pack("<Q", len(image_ids)))
    n_obs = 0
    for iid in image_ids:
        im = rec.images[iid]
        (qw, qx, qy, qz), (tx, ty, tz) = pose_of(im)
        _, _, sx, sy = scales[im.camera_id]
        rows, idx_map = [], {}
        for old_idx, p2 in enumerate(im.points2D):
            pid = int(p2.point3D_id)
            if pid != INVALID_POINT3D_ID and pid in kept_set:
                idx_map[old_idx] = len(rows)
                rows.append((p2.xy[0] * sx, p2.xy[1] * sy, pid))
        remap[iid] = idx_map
        obs = np.zeros(len(rows), dtype=OBS_DTYPE)
        if rows:
            arr = np.array(rows, dtype=np.float64)
            obs["x"] = np.round(arr[:, 0] * 256) / 256  # 1/256 px: invisible, but compresses far better
            obs["y"] = np.round(arr[:, 1] * 256) / 256
            obs["id"] = np.array([r[2] for r in rows], dtype=np.uint64)
        n_obs += len(rows)
        buf += struct.pack("<I4d3dI", iid, qw, qx, qy, qz, tx, ty, tz, im.camera_id)
        buf += im.name.encode("utf-8") + b"\0"
        buf += struct.pack("<Q", len(rows)) + obs.tobytes()
    return bytes(buf), remap, n_obs


def write_points(rec, kept, remap):
    buf = bytearray(struct.pack("<Q", len(kept)))
    for pid in kept:
        pt = rec.points3D[int(pid)]
        track = [(e.image_id, remap[e.image_id][e.point2D_idx]) for e in pt.track.elements
                 if e.image_id in remap and e.point2D_idx in remap[e.image_id]]
        x, y, z = (float(v) for v in pt.xyz)
        r, g, b = (int(v) for v in pt.color)
        err = round(float(pt.error) * 1024) / 1024
        buf += struct.pack("<Q3d3BdQ", int(pid), x, y, z, r, g, b, err, len(track))
        buf += np.array(track, dtype=TRACK_DTYPE).tobytes()
    return bytes(buf)


def write_photo(src, dst, size, quality):
    with Image.open(src) as im:
        if im.size != size:
            im = ImageOps.exif_transpose(im)
        if im.size[0] / im.size[1] - size[0] / size[1] > 0.02:
            print(f"  warning: {src.name} is {im.size}, camera says {size}", file=sys.stderr)
        if im.mode not in ("L", "RGB"):
            im = im.convert("RGB")
        im = im.resize(size, Image.LANCZOS)
        im.save(dst, "JPEG", quality=quality, optimize=True, progressive=True)


def write_index(out_root):
    """docs/scenes/index.json: the page reads it to know which scenes have a model."""
    scenes = {}
    for m in sorted(out_root.glob("*/manifest.json")):
        d = json.loads(m.read_text())
        scenes[d["slug"]] = {"bytes": d["bytes"], "counts": d["counts"]}
    (out_root / "index.json").write_text(json.dumps({"format": "hiwi-colmap-viewer/1", "scenes": scenes}, indent=1))
    return scenes


def main():
    args = parse_args()
    if args.slug not in SLUGS:
        print(f"note: '{args.slug}' is not one of the page's scene slugs: {sorted(SLUGS)}", file=sys.stderr)
    rng = np.random.default_rng(args.seed)
    rec = pycolmap.Reconstruction(str(args.model))
    image_ids = sorted(i for i, im in rec.images.items() if has_pose(im))
    print(f"read {args.model}: {len(image_ids)} registered images, {rec.num_points3D()} points")

    groups = image_groups(rec, image_ids, args)
    kept = select_points(rec, args, rng)
    scales = camera_scales(rec, args, image_ids)
    cameras = write_cameras(rec, scales)
    images, remap, n_obs = write_images_and_tracks(rec, image_ids, kept, scales)
    points = write_points(rec, kept, remap)

    out = args.out_root / args.slug
    (out / "sparse").mkdir(parents=True, exist_ok=True)
    files, model_bytes = {}, 0
    for name, data in (("cameras.bin", cameras), ("images.bin", images), ("points3D.bin", points)):
        rel = f"sparse/{name}" if args.no_gzip else f"sparse/{name}.gz"
        payload = data if args.no_gzip else gzip.compress(data, compresslevel=9, mtime=0)
        (out / rel).write_bytes(payload)
        for stale in (out / f"sparse/{name}", out / f"sparse/{name}.gz"):
            if stale != out / rel and stale.exists():
                stale.unlink()
        files[name] = rel
        model_bytes += len(payload)
        print(f"  {rel}: {len(data) / 1e6:.1f} MB raw, {len(payload) / 1e6:.1f} MB written")

    photos, photo_bytes = [], 0
    if args.images:
        (out / "images").mkdir(exist_ok=True)
        for iid in image_ids:
            im = rec.images[iid]
            src = args.images / im.name
            rel = f"images/{iid}.jpg"
            if not src.exists():
                print(f"  warning: missing photo {src}", file=sys.stderr)
                photos.append([iid, im.name, None, groups.get(iid)])
                continue
            nw, nh, _, _ = scales[im.camera_id]
            write_photo(src, out / rel, (nw, nh), args.jpeg_quality)
            photo_bytes += (out / rel).stat().st_size
            photos.append([iid, im.name, rel, groups.get(iid)])
    else:
        photos = [[iid, rec.images[iid].name, None, groups.get(iid)] for iid in image_ids]

    manifest = {
        "format": "hiwi-colmap-viewer/1",
        "slug": args.slug,
        "files": files,
        "bytes": {"model": model_bytes, "photos": photo_bytes},
        "counts": {"images": len(image_ids), "points3D": int(len(kept)),
                   "points3D_in_source": int(rec.num_points3D()), "observations": int(n_obs),
                   "groups": {g: sum(1 for v in groups.values() if v == g) for g in sorted(set(groups.values()))}},
        "image_size": args.image_size if args.images else None,
        "images": photos,  # [image id, name in images.bin, photo path or null, group or null]
        "pycolmap": pycolmap.__version__,
    }
    (out / "manifest.json").write_text(json.dumps(manifest, separators=(",", ":")))
    print(f"wrote {out}: model {model_bytes / 1e6:.1f} MB, photos {photo_bytes / 1e6:.1f} MB, "
          f"{len(kept)} of {rec.num_points3D()} points, {n_obs} observations")
    scenes = write_index(args.out_root)
    total = sum(v["bytes"]["model"] + v["bytes"]["photos"] for v in scenes.values())
    print(f"{args.out_root / 'index.json'}: {len(scenes)} scene(s), {total / 1e6:.0f} MB in total")


if __name__ == "__main__":
    main()
