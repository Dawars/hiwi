#!/usr/bin/env node
// Renders the placeholder pictures of the scene viewers: docs/assets/img/viewers/<slug>.webp for the small viewers
// (white) and <slug>-large.webp for "Explore the sparse reconstructions" (black). Each shows exactly what the viewer
// shows first, so that the picture turns into the 3D view in place. Run it after changing a scene, its initial view
// or the viewer, while the page is served, e.g. with `python3 -m http.server 8765 --directory docs`.
//
//     node tools/render_viewer_posters.mjs <chromium> [<base URL, default http://127.0.0.1:8765/>] [<slug> ...]

import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const [chromium, base = "http://127.0.0.1:8765/", ...onlySlugs] = process.argv.slice(2);
const docs = path.join(import.meta.dirname, "..", "docs");
const out = path.join(docs, "assets", "img", "viewers");
const slugs = onlySlugs.length ? onlySlugs : Object.keys(JSON.parse(fs.readFileSync(path.join(docs, "scenes", "index.json"), "utf8")).scenes);
const VARIANTS = [
  { suffix: "", query: "ui=compact", width: 360, height: 234, scale: 2 },
  { suffix: "-large", query: "ui=page", width: 1600, height: 760, scale: 1 },
];
const PORT = 9333;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const profile = fs.mkdtempSync(path.join(os.tmpdir(), "viewer-posters-"));
const browser = spawn(chromium, ["--headless=new", "--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader",
  `--user-data-dir=${profile}`, `--remote-debugging-port=${PORT}`, "about:blank"], { stdio: "ignore" });
try {
  let page;
  for (let i = 0; i < 60 && !page; i++) {
    await sleep(250);
    page = await fetch(`http://127.0.0.1:${PORT}/json`).then(r => r.json()).then(l => l.find(t => t.type === "page")).catch(() => undefined);
  }
  const socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(resolve => { socket.onopen = resolve; });
  const replies = new Map();
  let id = 0;
  socket.onmessage = e => { const m = JSON.parse(e.data); replies.get(m.id)?.(m.result); };
  const send = (method, params = {}) => new Promise(resolve => { replies.set(++id, resolve); socket.send(JSON.stringify({ id, method, params })); });
  const evaluate = async expression => (await send("Runtime.evaluate", { expression, returnByValue: true })).result?.value;

  fs.mkdirSync(out, { recursive: true });
  for (const slug of slugs) {
    for (const { suffix, query, width, height, scale } of VARIANTS) {
      await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: scale, mobile: false });
      await send("Page.navigate", { url: `${base}viewer/index.html?scene=${slug}&${query}` });
      let shown = false;
      for (let i = 0; i < 300 && !shown; i++) {
        await sleep(100);
        shown = await evaluate(`location.search.includes("scene=${slug}&${query}") && !!document.querySelector(".colmap-review-nav")`);
      }
      if (!shown) throw new Error(`${slug} did not load`);
      // Only the scene, without buttons and texts.
      await evaluate(`document.head.insertAdjacentHTML("beforeend", "<style>.colmap-review-main > :not(.colmap-review-stage-host) { display: none !important; }</style>")`);
      await sleep(700);
      const { data } = await send("Page.captureScreenshot", { format: "webp", quality: 75 });
      const file = path.join(out, `${slug}${suffix}.webp`);
      fs.writeFileSync(`${file}.tmp`, Buffer.from(data, "base64"));
      fs.renameSync(`${file}.tmp`, file);
      console.log(`${slug}${suffix}: ${Math.round(fs.statSync(file).size / 1000)} kB`);
    }
  }
  await send("Browser.close");
} finally {
  browser.kill();
  await sleep(500);
  fs.rmSync(profile, { recursive: true, force: true });
}
