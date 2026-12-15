# HiWi project page

Static site for "History in the Wild: A Novel View Synthesis Benchmark". No build step.

## Preview locally

```bash
python3 -m http.server 8765 --directory docs
```

Then open http://localhost:8765.

## Deploy on GitHub Pages

Push the repository and set **Settings → Pages → Build and deployment** to *Deploy from a branch*, folder `/docs`.
`.nojekyll` is included so files are served as-is.
The repository's `.gitignore` keeps `paper/` (review PDFs, LaTeX source, rebuttal) out of the repo.

## Interactive viewer slot

The hero has a placeholder for the Benaco 3D viewer (historic cameras with photo thumbnails).
Put the viewer at `docs/viewer/index.html`. On load, `assets/js/main.js` sends a `HEAD` request for that file and,
if it exists, replaces the placeholder with an iframe. To point at another URL, change `data-src` on `#viewer` in `index.html`.
If the viewer needs an API key (for example for map tiles), restrict it to the Pages domain (HTTP referrer restriction) before publishing it.

The whole-globe view is not embedded: the hero button, the viewer card and the caption bar under the viewer link to the
UrbanHistory4D group's UH4D Browser, https://4dbrowser.urbanhistory4d.org/.

## COLMAP viewer in "Benchmark scenes"

The scenes section embeds the COLMAP 3D Web Viewer: a build of COLMAP 4.2.1's `doc/viewer_src` in
`assets/colmap-viewer/` (license notices in `LICENSES.txt` there). It has one addition, `setCameraStyles()`, which
colours cameras per image. The patch is `tools/colmap-viewer-camera-styles.patch`: to rebuild, apply it to
`doc/viewer_src/viewer.ts` from the 4.2.1 tag, run `npm ci && npm run build` in `doc/`, and copy `_static/viewer/`
(except `viewer.js`) over `assets/colmap-viewer/`. It runs entirely in the browser, so plain GitHub Pages is enough;
no server code is needed.

The viewer itself only reads files the visitor drops in. The page therefore downloads each scene's model and hands
the files to the viewer. Photos are fetched one camera or point at a time, when the visitor double-clicks it.
Add a scene with:

```bash
KMP_DUPLICATE_LIB_OK=TRUE ~/miniconda3/envs/pi3/bin/python tools/prepare_viewer_scene.py \
    --model path/to/sparse/0 --images path/to/images --slug heroes-square \
    --split path/to/heroes-square.tsv --excluded-list path/to/removed.txt
```

Cameras are coloured by benchmark group, as in the scene renders: training (red), test (blue), the test view shown
in the comparison figure (green), removed by cross-validation (amber), and registered but not in the split (grey).
`--split` takes a NeRF-W style `.tsv` (tab-separated, `filename` and `split` columns); `--test-list` and
`--excluded-list` take one image name per line. The comparison view is found by its Fortepan id in the file name,
or set with `--shown NAME`. Without split options all cameras stay red.

This writes `docs/scenes/<slug>/` (gzipped model, 640 px photos, `manifest.json`) and updates
`docs/scenes/index.json`, which tells the page which scenes have a model. By default it keeps at most 150,000 points
and drops keypoints without a 3D point. It also rescales cameras and keypoints to match the 640 px photos, so the
viewer's overlays still line up. Options: `--max-points`, `--image-size`, `--min-track`, `--max-error`, `--no-gzip`;
leave out `--images` to publish no photos. The slugs are listed in the script.

Size budget: GitHub Pages allows 1 GB per site and a soft 100 GB of traffic a month. The script prints the total.
To host the models elsewhere, upload `docs/scenes/` to any static host that sends CORS headers
(for example a Hugging Face dataset repo or an S3/R2 bucket). Then set `data-base` on `#scene-viewer` in
`index.html` to that URL.

## Things to fill in

Search `index.html` for `TODO`:

- Paper, Supplementary, Dataset and Code links (buttons are disabled until set)
- the venue line, once accepted
- the BibTeX entry

## Where the content comes from

- Numbers: the paper and supplementary (Tables 1–3, S2–S6, Figure 2 values).
- Images: `paper/_ECCV_26__History_in_the_Wild_Dataset/figures` and figures extracted from the PDFs.
- Photographs: Fortepan, CC BY-SA 3.0. Each photo links to its archive page (`https://fortepan.hu/en/photos/?id=<id>`), which names the donor.
