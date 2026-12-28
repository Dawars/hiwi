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

The hero shows a 3D viewer by Benaco (historic cameras with their photos) from `docs/viewer/`:
`fortepan3d.html`, see "Fortepan 3D" below. `assets/js/main.js` replaces the
placeholder with an iframe once the mouse moves over it (on phones, after a tap). To point at another URL, change `data-src` on `#viewer` in `index.html`.

`docs/viewer/colmapReview.js` is a proprietary build by Benaco. Its source code is not in this repository and must not be
added to it. Licenses of the open-source libraries in it are in `docs/viewer/LICENSES.txt`.

The whole-globe view is not embedded: the hero button and the caption bar under the viewer link to the
UrbanHistory4D group's UH4D Browser, https://4dbrowser.urbanhistory4d.org/.

## Fortepan 3D

`docs/viewer/fortepan3d.html` is a lean version of the same viewer: all posed Fortepan photos of Budapest on Google 3D
Tiles, without a point cloud. Clicking a photo flies into its camera, where a before/after divider uncovers the same
view today.

The poses are in `docs/scenes/fortepan-3d/poses.json.gz` (432 KB for 20,305 photos). After replacing it, update
`poses.bytes` in `fortepan3d.html` (used for the progress bar), and increase the `?v=` there, so that browsers do not
combine it with an old version of the viewer. The page's first view and `tilesHeightOffset` (metres;
raises the tiles if the photos sit too high) are set there too.

The viewer first shows a small copy of a photo from `docs/photos/` (480 px, AVIF), and then the 1600 px version from
Fortepan, whose server is sometimes slow. After adding photos to `poses.json.gz`, run
`python3 tools/make_photo_previews.py --source <folder with the 480 px photos>` (needs Pillow).

The map starts to load before `poses.json.gz` has arrived. For that, `poses.map` in `fortepan3d.html` repeats the `reference`
of that file, and has a `radius` in metres around it that covers all photos.

For most photos the file also has a distance in `clip` (decimetres; 0 for none), somewhat less than to the nearest building
in the photo. While a photo is open, the viewer hides what stands on the map within that distance, such as trees and
newer buildings, but not the ground. It needs the camera's `heightAboveGround` (decimetres) for that.

The photos are not in this repository: visitors' browsers load them from Fortepan's image server, 480 px first, then
1600 px. That server sends no CORS headers, so the viewer shows them as plain images above the 3D view and cannot
correct lens distortion.

The Google Maps Platform key is in `tiles.apiKey` in `docs/viewer/fortepan3d.html`. Every visitor can read it, so it must
be restricted to the Map Tiles API and to the site's address (HTTP referrers), with a daily quota. Google bills root tile
requests: about one each time a visitor loads the viewer. Without a key, the photos are shown without a map.

`docs/viewer/draco-gltf/` is three.js' Draco decoder, which Google's tiles need.

## Loading speed

- The page downloads the viewer's script and the photo positions in the background after it has loaded (`initViewer` in
  `main.js`). Google is only contacted when a visitor starts the viewer.
- The pages in `docs/viewer/` show a progress bar themselves until the script has loaded, and request the script and the
  data at the same time. When you replace `colmapReview.js`, increase its `?v=`, which each page has twice.
- The grids show small WebP copies. After changing photographs, the teaser or the viewer's placeholder, run
  `python3 tools/make_thumbnails.py` (needs Pillow), and update `photoHeights` in `main.js` if it prints other values.

## Viewer of the reconstructions

`docs/viewer/index.html` shows the point cloud and the cameras of one reconstruction in the same viewer by Benaco. The
page embeds it in iframes (`SceneViewer` and `MiniViewer` in `assets/js/main.js`):

- `?scene=<slug>&ui=page` in "Explore the sparse reconstructions". The page has its own scene list, so the viewer shows none.
- `?scene=<slug>&ui=compact` for the small viewers on the scene cards and on the Vienna and Prague figures, without logo,
  legend and scene list, and on white like the renders. They zoom only after a press inside them, so scrolling over one scrolls the page. At most 3 stay
  live, because browsers limit WebGL contexts.
- Without `ui`, it shows everything, for opening it directly.

With a mouse, the small viewers start by themselves once most of a render is in view and the page stops scrolling. They
load `docs/scenes/<slug>/preview/`, about 0.5 MB with 40,000 points, and the full model once somebody presses in them.
On phones, and with a slow connection or a data saver, a tap or click starts them. The big viewer starts in the same way, but always with the full model. The page's JSON block lists the scenes and the camera
colours. The scenes are read from `docs/scenes/<slug>/`, on the same origin. Photos are downloaded when their camera is
selected, and capture years are looked up at Fortepan by the visitor's browser. No API key is needed.

Add a scene with:

```bash
KMP_DUPLICATE_LIB_OK=TRUE ~/miniconda3/envs/pi3/bin/python tools/prepare_viewer_scene.py \
    --model path/to/sparse/0 --images path/to/images --slug heroes-square \
    --split path/to/heroes-square.tsv --excluded-list path/to/removed.txt
```

Cameras are coloured by benchmark group, as in the scene renders: training (red), test (blue), the test view shown
in the comparison figure (green), removed by the cross-validation clustering (light grey), and registered but not in the split (dark grey).
`--split` takes a NeRF-W style `.tsv` (tab-separated, `filename` and `split` columns); `--test-list` and
`--excluded-list` take one image name per line. The comparison view is found by its Fortepan id in the file name,
or set with `--shown NAME`. Without split options all cameras stay red.

The 10 Budapest scenes were made from `10_test_scenes_fortepan_1000_3000_100_noignore/<cluster>/dense/sparse` and
`dense/images` (undistorted, PINHOLE), with `--split <cluster>.tsv`. Their excluded list is the images in
`<cluster>.tsv` that are missing from `<cluster>_cleaned90.tsv`:
`comm -23 <(tail -n +2 <cluster>.tsv | cut -f1 | sort) <(tail -n +2 <cluster>_cleaned90.tsv | cut -f1 | sort)`.

This writes `docs/scenes/<slug>/` (gzipped model, 640 px photos, `manifest.json`) and updates
`docs/scenes/index.json`, which tells the page which scenes have a model. By default it keeps at most 150,000 points
and drops keypoints without a 3D point. It also rescales cameras and keypoints to match the 640 px photos, so the
viewer's overlays still line up. Options: `--max-points`, `--image-size`, `--min-track`, `--max-error`, `--no-gzip`;
leave out `--images` to publish no photos. The slugs are listed in the script.

The viewers start on the view of the scene's paper render, so the model takes over from the render in the same place.
`tools/fit_poster_view.py` recovers that view and adds it to the manifest as `view`. It fits the camera pose to the
render (25° perspective, as in the COLMAP GUI) by matching where the points and the red and blue frustums fall,
then fits the frustum size and measures the point size in render pixels from the full-size render. Run it after `prepare_viewer_scene.py`,
which keeps an existing `view`:

```bash
KMP_DUPLICATE_LIB_OK=TRUE ~/miniconda3/envs/pi3/bin/python tools/fit_poster_view.py \
    --model path/to/dense/sparse --slug heroes-square --render path/to/3_0_34view_closeup4_color.png \
    --check /tmp/heroes-check.jpg
```

`--check` writes the render with the fitted camera centres (circles), points (green) and frustum outlines (orange)
drawn over it: each circle should sit at the apex of a drawn frustum. A fit takes 2 to 7 minutes. When it misses:

- `--camera-weight 0.3` when buildings hide many frustums in the render (the COLMAP GUI depth-tests them; Deák);
- `--work-width 480 --seeds 40` (with `--camera-weight 0.5`) when the scene is small in its render or the fit
  lands too close (Prague, Parliament);
- `--refine` to polish a stored view, `--size-only` to redo only the camera and point size.

The full-size renders are the PNGs in each scene folder of `10_test_scenes_fortepan_1000_3000_100_noignore`
(`*_34view*_color.png`; `preview3.png` for Vienna and Prague).
Vienna and Prague (slugs `vienna`, `prague`) are extra viewer scenes from "Beyond Budapest"; they are listed in
`EXTRA_SCENES` in `assets/js/main.js`, and are shown in "Beyond Budapest".

Then run `python3 tools/compact_scene_models.py`, which makes the models about 3.5 times smaller by leaving out what the
viewer does not show (needs only numpy), and `python3 tools/make_scene_previews.py` for the previews of the small viewers.
Last, run `node tools/render_viewer_posters.mjs <chromium>` while the page is served. It renders the pictures that are shown
until a viewer has loaded (`docs/assets/img/viewers/`), from the same view.

Size budget: GitHub Pages allows 1 GB per site and a soft 100 GB of traffic a month. The script prints the total.
The viewer only loads scenes from the page's own origin.

## Things to fill in

Search `index.html` for `TODO`:

- Paper, Supplementary, Dataset and Code links (buttons are disabled until set)
- the venue line, once accepted
- the BibTeX entry

## Where the content comes from

- Numbers: the paper and supplementary (Tables 1–3, S2–S6, Figure 2 values).
- Images: `paper/_ECCV_26__History_in_the_Wild_Dataset/figures` and figures extracted from the PDFs.
- Photographs: Fortepan, CC BY-SA 3.0. Each photo links to its archive page (`https://fortepan.hu/en/photos/?id=<id>`), which names the donor.
