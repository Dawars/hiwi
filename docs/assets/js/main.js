/* History in the Wild (HiWi) project page */
(function () {
  'use strict';

  const IMG = 'assets/img/';
  const $ = (s, el = document) => el.querySelector(s);
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    for (const c of kids) if (c != null) n.append(c);
    return n;
  };
  const fmt = n => n.toLocaleString('en-US');
  const fortepanUrl = id => `https://fortepan.hu/en/photos/?id=${id}`;

  /* ------------------------------------------------------------------ */
  /* Data (from the paper and its supplementary material)                */
  /* ------------------------------------------------------------------ */

  // Table S3 statistics and Section 4 scene descriptions, in benchmark order.
  const SCENES = [
    { slug: 'heroes-square', testId: 39757, photoIds: [51013, 4462, 67623, 19912, 5500, 54585], name: 'Heroes’ Square', short: 'Heroes’ Sq.',
      desc: 'Compact scene with simple geometry and one large temporary scaffolding; stable despite sparse coverage.',
      cams: 208, points: 174752, area: '160K', track: 3.50, reproj: 0.81 },
    { slug: 'ferenciek-square', testId: 227836, photoIds: [15187, 130654, 253574, 253424, 95210, 253269], name: 'Ferenciek Square', short: 'Ferenciek Sq.',
      desc: 'Long, linear street opening toward the Danube; depth discontinuities and limited overlap.',
      cams: 553, points: 819988, area: '90K', track: 2.77, reproj: 0.79 },
    { slug: 'deak-ferenc-square', testId: 209230, photoIds: [91417, 252190, 195381, 200291, 252084, 121068], name: 'Deák Ferenc Square', short: 'Deák Sq.',
      desc: 'Several prominent buildings and a small park with few observations; hard for open-space consistency.',
      cams: 170, points: 298045, area: '78K', track: 2.94, reproj: 0.80 },
    { slug: 'fishermens-bastion', testId: 53042, photoIds: [100933, 96590, 74973, 195125, 50423, 46923], name: 'Fishermen’s Bastion', short: 'Fishermen’s B.',
      desc: 'Locally accurate but globally inconsistent geometry: repeated architecture and strong viewpoint diversity.',
      cams: 593, points: 859369, area: '50K', track: 3.22, reproj: 0.80 },
    { slug: 'blaha-lujza-square', testId: 201867, photoIds: [183723, 97163, 252300, 252477, 207303, 129553], name: 'Blaha Lujza Square', short: 'Blaha Lujza Sq.',
      desc: 'An extended version of the National Theatre scene from Coloring the Past: longer time span, more varied viewpoints.',
      cams: 607, points: 1043938, area: '135K', track: 2.85, reproj: 0.79 },
    { slug: 'szell-kalman-square', testId: 253524, photoIds: [206799, 42501, 253525, 96620, 16775, 253609], name: 'Széll Kálmán Square', short: 'Széll Kálmán Sq.',
      desc: 'Large, dynamic urban square with constant structural change at its centre.',
      cams: 218, points: 340112, area: '50K', track: 2.96, reproj: 0.81 },
    { slug: 'puskas-stadium', testId: 218357, photoIds: [185553, 185555, 51082, 115358, 41821, 114880], name: 'Ferenc Puskás Stadium', short: 'Puskás Stadium',
      desc: 'Dense coverage, but strong occlusion from crowds.',
      cams: 119, points: 151796, area: '126K', track: 2.85, reproj: 0.80 },
    { slug: 'buda-hill-overview', testId: 191163, photoIds: [54118, 21412, 277670, 3992, 19065, 44485], name: 'Buda Hill Overview', short: 'Buda Hill',
      desc: 'Wide panorama of the hilly side of the city from a single vantage point; strong terrain variation.',
      cams: 112, points: 136935, area: '840K', track: 3.01, reproj: 0.82 },
    { slug: 'parliament', testId: 197064, photoIds: [47439, 265147, 20774, 118606, 24419, 31899], name: 'Parliament', short: 'Parliament',
      desc: 'Highly photographed landmark with doppelganger issues, plus a neighbouring square through a narrow street.',
      cams: 293, points: 378939, area: '180K', track: 3.25, reproj: 0.80 },
    { slug: 'kalvin-square', testId: 3559, photoIds: [209183, 82658, 265787, 66187, 82567, 25752], name: 'Kálvin Square', short: 'Kálvin Sq.',
      desc: 'Multiple temporal changes: two buildings differ significantly across decades.',
      cams: 275, points: 487031, area: '66K', track: 2.84, reproj: 0.79 },
  ];

  const METHODS = [
    { key: 'nerfw', label: 'NeRF-W', col: 0 },
    { key: 'gsw', label: 'GS-W', col: 1 },
    { key: 'wg', label: 'Wild-Gaussians', col: 2 },
    { key: 'sfw', label: 'Splatfacto-W', col: 3 },
    { key: 'neus', label: 'NeuSFacto', col: 4 },
    { key: 'year8', label: 'SF-W + year (8)', col: null },
    { key: 'year16', label: 'SF-W + year (16)', col: null },
  ];
  const TABLE_METHODS = METHODS.filter(m => m.col !== null);

  // Table 2. Columns: NeRF-W, GS-W, Wild-Gaussians, Splatfacto-W, NeuSFacto. null = failed (N/A).
  const RESULTS = {
    psnr: [
      [11.88, 11.37, 12.28, 15.25, 12.15],
      [null, 11.37, 12.05, 13.38, 11.34],
      [null, 12.73, 13.87, 15.14, 13.14],
      [null, 12.08, 11.37, 13.36, 11.38],
      [null, 11.66, 11.51, 14.04, 12.00],
      [13.48, 12.69, 12.89, 16.78, 12.83],
      [13.28, 13.55, 13.71, 17.27, 13.58],
      [10.62, 13.64, 13.57, 15.33, 12.72],
      [null, 11.16, 12.29, 16.56, 12.54],
      [null, 11.83, 11.76, 16.00, 12.71],
    ],
    ssim: [
      [0.542, 0.640, 0.640, 0.636, 0.535],
      [null, 0.494, 0.498, 0.528, 0.377],
      [null, 0.576, 0.594, 0.590, 0.472],
      [null, 0.556, 0.548, 0.544, 0.430],
      [null, 0.484, 0.481, 0.496, 0.380],
      [0.574, 0.599, 0.605, 0.636, 0.491],
      [0.596, 0.609, 0.609, 0.694, 0.545],
      [0.514, 0.589, 0.587, 0.546, 0.481],
      [null, 0.544, 0.552, 0.582, 0.470],
      [null, 0.543, 0.541, 0.606, 0.452],
    ],
    lpips: [
      [0.668, 0.625, 0.631, 0.513, 0.434],
      [null, 0.764, 0.761, 0.643, 0.616],
      [null, 0.716, 0.683, 0.480, 0.524],
      [null, 0.750, 0.757, 0.668, 0.573],
      [null, 0.788, 0.799, 0.629, 0.615],
      [0.699, 0.683, 0.657, 0.518, 0.512],
      [0.677, 0.655, 0.654, 0.480, 0.412],
      [0.771, 0.708, 0.694, 0.593, 0.471],
      [null, 0.738, 0.728, 0.534, 0.508],
      [null, 0.716, 0.723, 0.496, 0.523],
    ],
  };
  // "Average" row exactly as printed in Table 2.
  const AVERAGE = {
    psnr: [null, 12.21, 12.53, 14.24, 12.44],
    ssim: [null, 0.563, 0.565, 0.587, 0.463],
    lpips: [null, 0.714, 0.709, 0.602, 0.519],
  };
  // Table 3 (averages over all scenes; per-scene values are not reported).
  const YEAR = {
    year8: { psnr: 15.21, ssim: 0.635, lpips: 0.413 },
    year16: { psnr: 15.13, ssim: 0.632, lpips: 0.413 },
  };
  // Figure 2: photos per five-year period (sums to the 202,545 total of Table S1).
  const PERIODS = [
    ['1900–1904', 4545, 2334], ['1905–1909', 2170, 482], ['1910–1914', 3340, 575],
    ['1915–1919', 5896, 521], ['1920–1924', 1900, 266], ['1925–1929', 3551, 684],
    ['1930–1934', 8009, 1565], ['1935–1939', 14861, 3219], ['1940–1944', 17551, 4198],
    ['1945–1949', 6985, 4002], ['1950–1954', 7176, 2921], ['1955–1959', 21957, 9937],
    ['1960–1964', 25344, 9895], ['1965–1969', 24044, 8643], ['1970–1974', 25016, 11295],
    ['1975–1979', 14245, 6074], ['1980–1984', 9363, 3942], ['1985–1989', 5589, 2600],
    ['1990–1994', 1003, 438],
  ];
  // Table S5: median absolute position error (m) of feed-forward registration.
  const FEEDFWD = [
    [41.2, 30.8, 77.0], [null, 176.4, 186.8], [56.3, 14.2, 93.9], [null, 57.5, 124.1], [null, 107.0, 174.0],
    [56.7, 19.7, 77.1], [14.1, 13.0, 111.4], [201.2, 106.0, 287.7], [null, 251.8, 260.7], [null, 25.3, 103.7],
  ];
  const FEEDFWD_AVG = [73.9, 80.2, 149.6];

  /* ------------------------------------------------------------------ */
  /* Viewer slot: swap the placeholder for the real viewer when present  */
  /* ------------------------------------------------------------------ */
  (function initViewer() {
    const box = $('#viewer');
    if (!box) return;
    const src = box.dataset.src;
    if (!src || location.protocol === 'file:') return;
    // The viewer pulls camera thumbnails and map tiles, so it starts by itself only on a
    // desktop-class device without data saver; phones and slow links get a button.
    // data-autoload: "desktop" (default), "always" or "never"; data-size: shown on the button.
    const mode = box.dataset.autoload || 'desktop';
    const conn = navigator.connection || {};
    const cheap = !conn.saveData && !/2g|3g/.test(conn.effectiveType || '');
    const desktop = matchMedia('(pointer: fine) and (min-width: 821px)').matches;
    const auto = mode === 'always' || (mode === 'desktop' && desktop && cheap);
    const start = () => box.replaceChildren(el('iframe', {
      src, title: 'Interactive 3D viewer of historic camera positions in Budapest',
      allow: 'fullscreen; xr-spatial-tracking', loading: 'eager',
    }));
    fetch(src, { method: 'HEAD', cache: 'no-store' })
      .then(r => {
        if (!r.ok) return;
        if (auto) return start();
        const size = box.dataset.size ? ` (${box.dataset.size})` : '';
        const btn = el('button', { class: 'pill load', type: 'button', text: `Load the 3D viewer${size}` });
        btn.addEventListener('click', start);
        $('.viewer-card .pill', box)?.replaceWith(btn);
        $('.viewer-card .viewer-alt', box)?.remove();
      })
      .catch(() => { /* keep placeholder */ });
  })();

  /* ------------------------------------------------------------------ */
  /* Lightbox                                                            */
  /* ------------------------------------------------------------------ */
  const Lightbox = (function () {
    const box = $('#lightbox');
    const img = $('img', box);
    const cap = $('.cap', box);
    let items = [], idx = 0, lastFocus = null;
    function show() {
      const it = items[idx];
      img.src = it.src;
      img.alt = it.alt || it.caption || '';
      cap.textContent = it.caption || '';
      if (it.fortepan) {
        cap.append(document.createTextNode(' · '));
        cap.append(el('a', { href: fortepanUrl(it.fortepan), target: '_blank', rel: 'noopener', text: `Fortepan ${it.fortepan}` }));
      }
      if (items.length > 1) cap.append(el('span', { class: 'count', text: `${idx + 1} / ${items.length}` }));
    }
    function open(list, i = 0) {
      items = list; idx = i; lastFocus = document.activeElement;
      box.classList.toggle('single', items.length < 2);
      show();
      box.classList.add('open');
      document.body.style.overflow = 'hidden';
      $('.close', box).focus();
    }
    function close() {
      box.classList.remove('open');
      document.body.style.overflow = '';
      img.removeAttribute('src');
      if (lastFocus) lastFocus.focus();
    }
    const step = d => { idx = (idx + d + items.length) % items.length; show(); };
    $('.close', box).addEventListener('click', close);
    $('.prev', box).addEventListener('click', e => { e.stopPropagation(); step(-1); });
    $('.next', box).addEventListener('click', e => { e.stopPropagation(); step(1); });
    box.addEventListener('click', e => { if (e.target === box) close(); });
    document.addEventListener('keydown', e => {
      if (!box.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight' && items.length > 1) step(1);
      else if (e.key === 'ArrowLeft' && items.length > 1) step(-1);
    });
    return { open };
  })();

  document.querySelectorAll('img.zoomable').forEach(im => {
    im.tabIndex = 0;
    im.setAttribute('role', 'button');
    const go = () => Lightbox.open([{ src: im.currentSrc || im.src, caption: im.dataset.caption || im.alt, alt: im.alt }]);
    im.addEventListener('click', go);
    im.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });

  /* ------------------------------------------------------------------ */
  /* Period chart (stacked columns: Budapest + rest of archive)          */
  /* ------------------------------------------------------------------ */
  (function initPeriodChart() {
    const card = $('#period-chart');
    if (!card) return;
    const body = $('.chart-body', card);
    const tip = $('.chart-tip', card);
    const NS = 'http://www.w3.org/2000/svg';
    const svgEl = (tag, attrs = {}) => {
      const n = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
      return n;
    };
    const cBud = getComputedStyle(document.documentElement).getPropertyValue('--s-budapest').trim() || '#b23a1e';
    const cRest = getComputedStyle(document.documentElement).getPropertyValue('--s-rest').trim() || '#5b86cf';
    const yMax = 30000, ticks = [0, 10000, 20000, 30000];
    const peak = PERIODS.reduce((a, b) => (b[1] > a[1] ? b : a));

    // Column with a 4px rounded data end on top, square at the baseline.
    const topRounded = (x, y, w, h, r) => {
      r = Math.min(r, h, w / 2);
      return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`;
    };

    function render() {
      const W = Math.max(320, body.clientWidth);
      const H = W < 560 ? 240 : 300;
      const m = { l: 40, r: 6, t: 22, b: 28 };
      const pw = W - m.l - m.r, ph = H - m.t - m.b;
      const band = pw / PERIODS.length;
      const bw = Math.min(24, band * 0.64);
      const y = v => m.t + ph - (v / yMax) * ph;
      const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Column chart of Fortepan photographs per five-year period, 1900 to 1994, split into Budapest and the rest of the archive. Peak: 25,344 photographs in 1960 to 1964.' });

      const grid = svgEl('g', { class: 'grid' });
      const axis = svgEl('g', { class: 'axis' });
      ticks.forEach(t => {
        if (t > 0) grid.append(svgEl('line', { x1: m.l, x2: W - m.r, y1: y(t), y2: y(t) }));
        const tx = svgEl('text', { x: m.l - 8, y: y(t) + 4, 'text-anchor': 'end' });
        tx.textContent = t === 0 ? '0' : `${t / 1000}K`;
        axis.append(tx);
      });
      svg.append(grid);

      const every = band < 22 ? 4 : band < 34 ? 2 : 1;
      PERIODS.forEach(([label, total, bud], i) => {
        const cx = m.l + band * i + band / 2;
        const x = cx - bw / 2;
        const rest = total - bud;
        const g = svgEl('g', { class: 'col', tabindex: '0', role: 'img',
          'aria-label': `${label}: ${fmt(total)} photographs, ${fmt(bud)} in Budapest, ${fmt(rest)} elsewhere` });
        g.append(svgEl('rect', { class: 'hit', x: m.l + band * i, y: m.t, width: band, height: ph }));
        const hb = Math.max(0, y(0) - y(bud));
        g.append(svgEl('rect', { class: 'm', x, y: y(bud), width: bw, height: hb, fill: cBud }));
        const gap = 2;
        const yTop = y(total), hRest = Math.max(0, y(bud) - gap - yTop);
        if (hRest > 0.5) g.append(svgEl('path', { class: 'm', d: topRounded(x, yTop, bw, hRest, 4), fill: cRest }));
        g.dataset.i = i;
        svg.append(g);
        if (i % every === 0) {
          const tx = svgEl('text', { x: cx, y: H - m.b + 18, 'text-anchor': 'middle' });
          tx.textContent = label.slice(0, 4);
          axis.append(tx);
        }
      });
      svg.append(svgEl('line', { class: 'baseline', x1: m.l, x2: W - m.r, y1: y(0), y2: y(0) }));
      svg.append(axis);

      // Selective direct label: the peak only.
      const pi = PERIODS.indexOf(peak);
      const pl = svgEl('text', { class: 'lbl', x: m.l + band * pi + band / 2, y: y(peak[1]) - 7, 'text-anchor': 'middle' });
      pl.textContent = fmt(peak[1]);
      svg.append(pl);

      body.replaceChildren(svg);

      svg.querySelectorAll('.col').forEach(g => {
        const show = (evt) => {
          const [label, total, bud] = PERIODS[+g.dataset.i];
          tip.replaceChildren(
            el('div', { class: 't', text: label }),
            row('Budapest', bud, cBud),
            row('Rest of the archive', total - bud, cRest),
            (() => { const r = row('Total', total, null); r.classList.add('tot'); return r; })()
          );
          const cr = card.getBoundingClientRect();
          let px, py;
          if (evt && evt.clientX != null) { px = evt.clientX - cr.left; py = evt.clientY - cr.top; }
          else { const br = g.getBoundingClientRect(); px = br.left - cr.left + br.width / 2; py = br.top - cr.top + 40; }
          tip.classList.add('show');
          const tw = tip.offsetWidth, th = tip.offsetHeight;
          let left = px + 14; if (left + tw > cr.width - 8) left = px - tw - 14;
          let top = Math.max(8, py - th - 10);
          tip.style.left = `${left}px`; tip.style.top = `${top}px`;
        };
        const hide = () => tip.classList.remove('show');
        g.addEventListener('pointermove', show);
        g.addEventListener('pointerleave', hide);
        g.addEventListener('focus', () => show(null));
        g.addEventListener('blur', hide);
      });
    }
    function row(name, val, color) {
      const r = el('div', { class: 'r' });
      const left = el('span');
      if (color) { const k = el('i', { class: 'k' }); k.style.background = color; left.append(k); }
      left.append(document.createTextNode(name));
      r.append(left, el('b', { text: fmt(val) }));
      return r;
    }
    // Table view
    const tbl = $('.chart-table table', card);
    tbl.append(el('thead', {}, el('tr', {},
      el('th', { text: 'Period' }), el('th', { class: 'num', text: 'Budapest' }),
      el('th', { class: 'num', text: 'Rest of archive' }), el('th', { class: 'num', text: 'Total' }))));
    const tb = el('tbody');
    let sb = 0, st = 0;
    PERIODS.forEach(([p, t, b]) => {
      sb += b; st += t;
      tb.append(el('tr', {}, el('td', { text: p }), el('td', { class: 'num', text: fmt(b) }),
        el('td', { class: 'num', text: fmt(t - b) }), el('td', { class: 'num', text: fmt(t) })));
    });
    tb.append(el('tr', { class: 'avg' }, el('td', { text: 'All periods' }), el('td', { class: 'num', text: fmt(sb) }),
      el('td', { class: 'num', text: fmt(st - sb) }), el('td', { class: 'num', text: fmt(st) })));
    tbl.append(tb);

    render();
    let rt;
    new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(render, 60); }).observe(body);
  })();

  /* ------------------------------------------------------------------ */
  /* Photo wall (Figure S4)                                              */
  /* ------------------------------------------------------------------ */
  const PHOTOS = [];
  SCENES.forEach(s => { for (let j = 1; j <= 6; j++) PHOTOS.push({ src: `${IMG}photos/${s.slug}-${j}.jpg`, caption: `${s.name} · CC BY-SA 3.0`, scene: s.name, fortepan: s.photoIds[j - 1] }); });
  (function initPhotoWall() {
    const wall = $('#photowall');
    if (!wall) return;
    // interleave scenes so the wall mixes places and decades
    const order = [];
    for (let j = 0; j < 6; j++) for (let k = 0; k < SCENES.length; k++) order.push(k * 6 + j);
    order.forEach(i => {
      const p = PHOTOS[i];
      const a = el('a', { href: p.src, 'aria-label': `Historic photograph, ${p.scene}` },
        el('img', { src: p.src, alt: `Historic photograph of ${p.scene}`, loading: 'lazy' }),
        el('span', { text: p.scene }));
      a.addEventListener('click', e => { e.preventDefault(); Lightbox.open(PHOTOS, i); });
      wall.append(a);
    });
    const btn = $('#photowall-toggle');
    const clip = $('#photowall-clip');
    btn.addEventListener('click', () => {
      const open = clip.classList.toggle('collapsed') === false;
      btn.textContent = open ? 'Show fewer' : 'Show all 60 photographs';
      btn.setAttribute('aria-expanded', String(open));
      if (!open) clip.scrollIntoView({ block: 'nearest' });
    });
  })();

  /* ------------------------------------------------------------------ */
  /* Pipeline steps                                                      */
  /* ------------------------------------------------------------------ */
  const STEPS = [
    { name: 'Metadata extraction', tool: 'LLM + geocoding',
      text: 'Fortepan metadata is free-form text plus coarse location fields (country, city, district). An LLM (Llama 3) extracts structured locations, such as street names and building identifiers, as JSON from each description, and a geocoding service turns them into GPS coordinates. Images without usable metadata are kept and later grouped by visual similarity.',
      chips: ['Llama 3', 'JSON addresses', 'Geocoding'] },
    { name: 'Filtering & clustering', tool: 'Tags, Mask2Former, K-Means',
      text: 'Portraits, documents and interiors are removed by their tags (verso, portrait, interior). Semantic segmentation masks transient regions (people, cars, vegetation, sky) while keeping background features. K-Means on the geocoded positions splits Budapest into about 30 spatially coherent subsets, which limits memory, geometric drift and doppelganger matches.',
      chips: ['Mask2Former', 'K-Means', '≈30 clusters'] },
    { name: 'Feature matching', tool: 'DISK + MASt3R',
      text: 'Sparse DISK features are combined with dense MASt3R correspondences, subsampled to 10k per pair, to cope with variable texture and scale. Pairs with fewer than 1k RANSAC inliers are discarded. Candidate pairs come from an ensemble of AnyLoc and MegaLoc retrieval, with thresholds calibrated by ROC analysis.',
      chips: ['DISK', 'MASt3R', 'AnyLoc t = 0.40', 'MegaLoc t = 0.25', '≥ 1k inliers'] },
    { name: 'Structure-from-Motion', tool: 'COLMAP + VGGSfM refinement',
      text: 'Each cluster is reconstructed independently with COLMAP and global bundle adjustment; tracks and cameras above 2.5 px reprojection error are discarded. Dense matchers work at low resolution (224 or 512 px), so keypoints along tracks with large errors are refined with the VGGSfM point tracker to reach sub-pixel accuracy.',
      chips: ['COLMAP', 'Global BA', '2.5 px threshold', 'VGGSfM tracker'] },
    { name: 'Dense reconstruction & verification', tool: 'MVS + monocular priors',
      text: 'Depth maps come from multi-view stereo (MVSAnywhere) where overlap permits and from monocular priors (Metric3D v2) in sparser regions, aligned to the SfM points with an L1 scale-and-offset fit. Every model is inspected visually; scenes with major artifacts or registration errors are corrected or discarded.',
      chips: ['MVSAnywhere', 'Metric3D v2', 'Manual inspection'] },
    { name: 'Georeferencing', tool: 'Helmert + Google 3D Tiles',
      text: 'Clusters are aligned to metric coordinates from GPS initialization and a Helmert transformation to reference meshes such as Google 3D Tiles. OrienterNet refines the geocoded positions and estimates heading, separating photos that geocoded to the same address (for example the middle of a square). Images without a location are matched to visually similar located ones.',
      chips: ['Helmert transform', 'Google 3D Tiles', 'OrienterNet'] },
    { name: 'Ground extraction', tool: 'DEM + ground plane',
      text: 'The ground is often unreliable in historic reconstructions because of occlusion, weak texture and missing depth. Each georeferenced scene gets a terrain mesh from a Digital Elevation Model: at about 25 m resolution it is coarse, but enough for slopes such as Buda Hill. A dominant ground plane, hand-fit to the point cloud, gives a stable base for scale normalization and regularization.',
      chips: ['DEM ≈25 m', 'Terrain mesh', 'Ground plane'] },
  ];
  (function initPipeline() {
    const list = $('#pipeline-steps');
    const detail = $('#step-detail');
    if (!list) return;
    const items = STEPS.map((s, i) => {
      const li = el('li', { role: 'tab', tabindex: i === 0 ? '0' : '-1', 'aria-selected': String(i === 0), id: `step-${i}` },
        el('span', { class: 'step', text: `0${i + 1}` }),
        el('span', { class: 'name', text: s.name }),
        el('span', { class: 'tool', text: s.tool }));
      li.addEventListener('click', () => select(i));
      li.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); select((i + 1) % STEPS.length, true); }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); select((i - 1 + STEPS.length) % STEPS.length, true); }
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(i); }
      });
      list.append(li);
      return li;
    });
    function select(i, focus) {
      items.forEach((li, j) => { li.setAttribute('aria-selected', String(i === j)); li.tabIndex = i === j ? 0 : -1; });
      if (focus) items[i].focus();
      const s = STEPS[i];
      detail.setAttribute('aria-labelledby', `step-${i}`);
      detail.replaceChildren(
        el('h4', { text: `${i + 1}. ${s.name}` }),
        el('p', { text: s.text }),
        el('div', { class: 'chips' }, ...s.chips.map(c => el('span', { class: 'chip', text: c }))));
    }
    select(0);
  })();

  /* ------------------------------------------------------------------ */
  /* COLMAP 3D Web Viewer for the benchmark scenes                       */
  /* Models: <data-base>/index.json, <data-base>/<slug>/manifest.json,   */
  /* written by tools/prepare_viewer_scene.py. Plain static files.       */
  /* ------------------------------------------------------------------ */
  const SceneViewer = (function () {
    const root = $('#scene-viewer');
    if (!root) return null;
    const host = $('#colmap-host'), cover = $('#sv-cover'), poster = $('#sv-poster');
    const title = $('#sv-title'), msg = $('#sv-msg'), bar = $('#sv-progress'), loadBtn = $('#sv-load');
    const note = $('#sv-note'), chips = $('#sv-chips'), legend = $('#sv-legend');
    const base = new URL(root.dataset.base || 'scenes/', document.baseURI);
    const COMPONENT = new URL('assets/colmap-viewer/component.js', document.baseURI).href;
    const MODEL_FILES = ['cameras.bin', 'images.bin', 'points3D.bin'];
    const MB = b => `${(b / 1e6).toFixed(b < 1e7 ? 1 : 0)} MB`;
    // Camera colours per benchmark group (4th field of manifest.images), as in the scene renders' legend.
    const GROUPS = [
      ['train', 'training cameras', '#e33b2e'],
      ['test', 'test cameras', '#2d3fd3'],
      ['shown', 'test view shown in the comparison', '#2fb84a'],
      ['excluded', 'removed by cross-validation', '#e0a100'],
      ['other', 'not in the benchmark split', '#9a9a9a'],
    ];
    const SELECTED = '#cc00cc';  // the viewer's own selection colour
    const rgb = hex => [1, 3, 5].map(k => parseInt(hex.slice(k, k + 2), 16) / 255);
    const STYLE = Object.fromEntries(GROUPS.map(([g, , hex]) => {
      const c = rgb(hex);
      return [g, { frame: [...c.map(v => v * 0.85), 1], plane: [...c, 0.6] }];
    }));
    const webgl2 = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch (e) { return false; } })();

    let index = {};          // slug -> {bytes, counts}, from index.json
    let handle = null, mounting = null;
    let current = -1, shown = -1, autoLoad = false, token = 0;
    let photos = new Map();  // image id -> [name in images.bin, photo URL]
    let requested = new Set();

    SCENES.forEach((s, i) => {
      const b = el('button', { class: 'choice', type: 'button', 'aria-pressed': 'false', text: s.short });
      b.addEventListener('click', () => select(i));
      chips.append(b);
    });

    const ready = (async () => {
      if (location.protocol === 'file:') return;
      try {
        const r = await fetch(new URL('index.json', base));
        if (r.ok) index = (await r.json()).scenes || {};
      } catch (e) { /* nothing published yet */ }
    })();

    function showCover(name, text, { button = null, progress = null } = {}) {
      cover.hidden = false;
      title.textContent = name;
      msg.textContent = text;
      loadBtn.hidden = !button;
      if (button) loadBtn.textContent = button;
      bar.hidden = progress === null;
      if (progress !== null) bar.firstElementChild.style.width = `${Math.round(progress * 100)}%`;
    }

    async function select(i, opts = {}) {
      current = i;
      const s = SCENES[i];
      chips.querySelectorAll('.choice').forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
      await ready;
      if (current !== i) return;
      token++;  // cancel a load of another scene that is still running
      if (shown === i && handle) { cover.hidden = true; return; }
      poster.src = `${IMG}scenes/${s.slug}.jpg`;
      const info = index[s.slug];
      if (location.protocol === 'file:') return showCover(s.name, 'Serve the page over HTTP (for example python3 -m http.server) to load the 3D models.');
      if (!webgl2) return showCover(s.name, 'The 3D viewer needs a browser with WebGL2.');
      if (!info) return showCover(s.name, 'The 3D model of this scene will be published with the dataset.');
      if (autoLoad || opts.load) return load(i);
      showCover(s.name, `${fmt(info.counts.images)} cameras and ${fmt(info.counts.points3D)} points, a ${MB(info.bytes.model)} download.`, { button: 'Load the 3D model' });
    }
    loadBtn.addEventListener('click', () => { if (current >= 0) load(current); });

    function mount() {
      return mounting ??= import(COMPONENT).then(mod => {
        handle = mod.mountColmapViewer(host, { title: 'COLMAP 3D Web Viewer' });
        const original = handle.viewer.onSelection;
        handle.viewer.onSelection = sel => { original(sel); if (sel) fetchPhotos(sel); };
        return handle;
      });
    }

    async function fetchOk(url) {
      const r = await fetch(url);
      if (!r.ok) throw new Error(`HTTP ${r.status} for ${new URL(url).pathname}`);
      return r;
    }
    async function download(url, onBytes) {
      const r = await fetchOk(url);
      if (!r.body) { const b = await r.blob(); onBytes(b.size); return b; }
      const reader = r.body.getReader(), parts = [];
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        parts.push(value);
        onBytes(value.byteLength);
      }
      return new Blob(parts);
    }
    async function gunzip(blob) {
      const head = new Uint8Array(await blob.slice(0, 2).arrayBuffer());
      if (head[0] !== 0x1f || head[1] !== 0x8b) return blob;  // plain .bin, or the server already decoded it
      return new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).blob();
    }

    function colourCameras(v, m) {
      const styles = new Map(m.images.filter(r => STYLE[r[3]]).map(r => [r[0], STYLE[r[3]]]));
      if (typeof v.viewer.setCameraStyles === 'function') v.viewer.setCameraStyles(styles.size ? styles : null);
      const counts = (m.counts && m.counts.groups) || {};
      const item = (hex, text) => el('span', {}, el('i', { style: `background:${hex}` }), document.createTextNode(text));
      legend.replaceChildren(...GROUPS.filter(([g]) => counts[g] && styles.size).map(([g, label, hex]) => item(hex, `${label} (${fmt(counts[g])})`)));
      if (styles.size) legend.append(item(SELECTED, 'selected camera'));
    }

    async function load(i) {
      const s = SCENES[i], my = ++token;
      autoLoad = true;
      try {
        const sceneBase = new URL(`${s.slug}/`, base);
        const m = await (await fetchOk(new URL('manifest.json', sceneBase))).json();
        const total = m.bytes.model;
        let got = 0;
        const progress = () => { if (my === token) showCover(s.name, `Downloading the model: ${MB(Math.min(got, total))} of ${MB(total)}`, { progress: Math.min(1, got / total) }); };
        progress();
        const viewer = mount();
        const files = await Promise.all(MODEL_FILES.map(async name => {
          const blob = await download(new URL(m.files[name], sceneBase), n => { got += n; progress(); });
          return { path: `${s.slug}/sparse/${name}`, file: new File([await gunzip(blob)], name) };
        }));
        const v = await viewer;
        if (my !== token) return;
        showCover(s.name, 'Building the 3D scene…', { progress: 1 });
        photos = new Map(m.images.filter(r => r[2]).map(r => [r[0], [r[1], new URL(r[2], sceneBase).href]]));
        requested = new Set();
        shown = -1;  // the viewer's contents are being replaced
        await v.load(files);
        if (my !== token) return;
        const t = host.querySelector('[data-viewer="title"]');
        if (t) t.textContent = `${s.name} · COLMAP 3D Web Viewer`;
        colourCameras(v, m);
        shown = i;
        cover.hidden = true;
        const c = m.counts;
        note.textContent = `${s.name}: ${fmt(c.images)} cameras and ${fmt(c.points3D)} points` +
          (c.points3D < c.points3D_in_source ? ` (thinned from ${fmt(c.points3D_in_source)} for the web)` : '') +
          (m.image_size ? `. Photographs and keypoints are shown at ${m.image_size} px.` : '. Photographs are not included.');
      } catch (err) {
        if (my !== token) return;
        console.error('[scene viewer]', err);
        shown = -1;
        showCover(s.name, `Could not load the model (${err.message}).`, { button: 'Try again' });
      }
    }

    // The viewer only reads local File objects, so photos for the inspector
    // are fetched when a camera or point is selected and handed over as files.
    async function fetchPhotos(sel) {
      const ids = sel.type === 'image' ? [sel.value.id] : sel.value.track.map(t => t.imageId);
      const todo = [...new Set(ids)].filter(id => photos.has(id) && !requested.has(id)).slice(0, 60);
      if (!todo.length) return;
      const my = token;
      todo.forEach(id => requested.add(id));
      const entries = (await Promise.all(todo.map(async id => {
        const [name, url] = photos.get(id);
        try {
          const blob = await (await fetchOk(url)).blob();
          return { path: name, file: new File([blob], name.split('/').pop(), { type: 'image/jpeg' }) };
        } catch (e) { requested.delete(id); return null; }
      }))).filter(Boolean);
      if (my === token && entries.length) await handle.load(entries).catch(() => {});
    }

    select(0);
    return {
      ready,
      has: slug => !!index[slug],
      show(i) { root.scrollIntoView({ behavior: 'smooth', block: 'start' }); select(i, { load: true }); },
    };
  })();

  /* ------------------------------------------------------------------ */
  /* Scene gallery (Figure 5 + Table S3 + Figure S4)                     */
  /* ------------------------------------------------------------------ */
  (function initScenes() {
    const grid = $('#scene-grid');
    if (!grid) return;
    SCENES.forEach((s, i) => {
      const gallery = [
        { src: `${IMG}scenes/${s.slug}.jpg`, caption: `${s.name}: sparse point cloud, training cameras (red) and test cameras (blue).` },
        { src: `${IMG}scenes/${s.slug}-top.jpg`, caption: `${s.name}: top-down view of the reconstruction.` },
      ].concat([1, 2, 3, 4, 5, 6].map(j => ({ src: `${IMG}photos/${s.slug}-${j}.jpg`, caption: `${s.name} · CC BY-SA 3.0`, fortepan: s.photoIds[j - 1] })));
      const mini = el('div', { class: 'mini' }, ...[1, 2, 3, 4, 5, 6].map(j =>
        el('img', { src: `${IMG}photos/${s.slug}-${j}.jpg`, alt: '', loading: 'lazy' })));
      const card = el('button', { class: 'scene', type: 'button', 'aria-label': `${s.name}: open the reconstruction and example photographs` },
        el('div', { class: 'thumb' }, el('img', { src: `${IMG}scenes/${s.slug}.jpg`, alt: `Sparse reconstruction of ${s.name} with camera positions`, loading: 'lazy' })),
        el('div', { class: 'meta' },
          el('span', { class: 'idx', text: String(i + 1).padStart(2, '0') }),
          el('h4', { text: s.name }),
          el('p', { text: s.desc }),
          el('div', { class: 'facts' },
            fact(fmt(s.cams), 'cameras'), fact(compact(s.points), 'points'), fact(`${s.area} m²`, 'area'),
            fact(s.reproj.toFixed(2), 'px error')),
          mini));
      card.addEventListener('click', () => Lightbox.open(gallery, 0));
      const cell = el('div', { class: 'scene-cell reveal' }, card);
      if (SceneViewer) {
        const b3d = el('button', { class: 'scene-3d', type: 'button', hidden: '', 'aria-label': `Open ${s.name} in the 3D viewer`, text: 'View in 3D' });
        b3d.addEventListener('click', () => SceneViewer.show(i));
        SceneViewer.ready.then(() => { b3d.hidden = !SceneViewer.has(s.slug); });
        cell.append(b3d);
      }
      grid.append(cell);
    });
    function fact(v, l) { return el('span', {}, el('b', { text: v }), document.createTextNode(` ${l}`)); }
    function compact(n) { return n >= 1e6 ? `${(n / 1e6).toFixed(2)}M` : `${Math.round(n / 1000)}K`; }
  })();

  /* ------------------------------------------------------------------ */
  /* Comparison slider (Figures 6, S5, S11)                              */
  /* ------------------------------------------------------------------ */
  const Compare = (function () {
    const root = $('#compare');
    if (!root) return null;
    const stage = $('#compare-stage');
    const gt = $('#cmp-gt'), mi = $('#cmp-m'), over = $('.over', stage), handle = $('.handle', stage);
    const range = $('input[type=range]', stage);
    const label = $('#cmp-label'), metrics = $('#cmp-metrics'), strip = $('#cmp-strip'), credit = $('#cmp-credit');
    const sceneChips = $('#scene-chips'), methodChips = $('#method-chips');
    let si = 0, mk = 'sfw';
    const has = (sIdx, key) => key !== 'nerfw' || RESULTS.psnr[sIdx][0] !== null;
    const src = (sIdx, key) => `${IMG}qualitative/${SCENES[sIdx].slug}/${key}.jpg`;

    SCENES.forEach((s, i) => {
      const b = el('button', { class: 'choice', type: 'button', 'aria-pressed': String(i === si), text: s.short });
      b.addEventListener('click', () => setScene(i));
      sceneChips.append(b);
    });
    METHODS.forEach(m => {
      const b = el('button', { class: 'choice', type: 'button', 'aria-pressed': String(m.key === mk), text: m.label, 'data-key': m.key });
      b.addEventListener('click', () => setMethod(m.key));
      methodChips.append(b);
    });

    function setSplit(v) {
      over.style.clipPath = `inset(0 0 0 ${v}%)`;
      handle.style.left = `${v}%`;
    }
    range.addEventListener('input', () => setSplit(range.value));
    setSplit(range.value);

    function setScene(i) { si = i; if (!has(si, mk)) mk = 'sfw'; update(); }
    function setMethod(k) { if (!has(si, k)) return; mk = k; update(); }

    function update() {
      [...sceneChips.querySelectorAll('.choice')].forEach((b, i) => b.setAttribute('aria-pressed', String(i === si)));
      [...methodChips.querySelectorAll('.choice')].forEach(b => {
        const k = b.dataset.key;
        b.setAttribute('aria-pressed', String(k === mk));
        const ok = has(si, k);
        b.disabled = !ok;
        b.title = ok ? '' : 'NeRF-W failed to converge on this scene';
        b.style.opacity = ok ? '' : '.4';
        b.style.cursor = ok ? '' : 'not-allowed';
      });
      const m = METHODS.find(x => x.key === mk);
      gt.src = src(si, 'gt');
      gt.alt = `Ground-truth test photograph, ${SCENES[si].name}`;
      mi.src = src(si, mk);
      mi.alt = `${m.label} rendering of the same view`;
      label.textContent = m.label;
      credit.replaceChildren(document.createTextNode('Test photograph: '),
        el('a', { href: fortepanUrl(SCENES[si].testId), target: '_blank', rel: 'noopener', text: `Fortepan ${SCENES[si].testId}` }),
        document.createTextNode(', CC BY-SA 3.0'));
      // metrics line
      if (m.col !== null) {
        const v = k => RESULTS[k][si][m.col];
        metrics.textContent = `${SCENES[si].name} · ${m.label}: PSNR ${v('psnr').toFixed(2)} dB · SSIM ${v('ssim').toFixed(3)} · LPIPS ${v('lpips').toFixed(3)}`;
      } else {
        const y = YEAR[mk];
        metrics.textContent = `${m.label}: per-scene scores not reported. Average over all scenes: PSNR ${y.psnr.toFixed(2)} dB · SSIM ${y.ssim.toFixed(3)} · LPIPS ${y.lpips.toFixed(3)}`;
      }
      // strip
      strip.replaceChildren(...METHODS.map(x => {
        const ok = has(si, x.key);
        const b = el('button', { type: 'button', 'aria-pressed': String(x.key === mk), 'aria-label': ok ? `Show ${x.label}` : `${x.label}: failed to converge` });
        if (ok) b.append(el('img', { src: src(si, x.key), alt: '', loading: 'lazy' }));
        else { b.append(el('div', { class: 'empty-panel', text: 'failed' })); b.disabled = true; b.style.cursor = 'not-allowed'; }
        b.append(el('span', { text: x.label }));
        b.addEventListener('click', () => setMethod(x.key));
        return b;
      }));
    }
    update();
    return { setScene: i => { setScene(i); } };
  })();

  /* ------------------------------------------------------------------ */
  /* Results table (Table 2)                                             */
  /* ------------------------------------------------------------------ */
  (function initResults() {
    const table = $('#results-table');
    if (!table) return;
    const toggle = $('#metric-toggle');
    let metric = 'psnr';
    const lowerBetter = { psnr: false, ssim: false, lpips: true };
    const digits = { psnr: 2, ssim: 3, lpips: 3 };

    function rank(vals) {
      const ok = vals.map((v, i) => [v, i]).filter(([v]) => v !== null);
      ok.sort((a, b) => lowerBetter[metric] ? a[0] - b[0] : b[0] - a[0]);
      return { best: ok[0] ? ok[0][1] : -1, second: ok[1] ? ok[1][1] : -1 };
    }
    function cells(vals) {
      const { best, second } = rank(vals);
      return vals.map((v, i) => {
        if (v === null) return el('td', { class: 'num na', text: 'N/A' });
        const cls = ['num'];
        if (i === best) cls.push('best'); else if (i === second) cls.push('second');
        return el('td', { class: cls.join(' '), text: v.toFixed(digits[metric]) });
      });
    }
    function render() {
      const head = el('thead', {}, el('tr', {}, el('th', { text: 'Scene' }), ...TABLE_METHODS.map(m => el('th', { class: 'num', text: m.label }))));
      const body = el('tbody');
      SCENES.forEach((s, i) => {
        const tr = el('tr', { tabindex: '0', title: 'Show this scene in the comparison above', style: 'cursor:pointer' },
          el('td', { text: s.name }), ...cells(RESULTS[metric][i]));
        const go = () => { if (Compare) { Compare.setScene(i); $('#compare').scrollIntoView({ behavior: 'smooth', block: 'start' }); } };
        tr.addEventListener('click', go);
        tr.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
        body.append(tr);
      });
      body.append(el('tr', { class: 'avg' }, el('td', { text: 'Average' }), ...cells(AVERAGE[metric])));
      table.replaceChildren(head, body);
    }
    toggle.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      metric = b.dataset.metric;
      toggle.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      render();
    }));
    render();
  })();

  /* ------------------------------------------------------------------ */
  /* Feed-forward table (Table S5)                                       */
  /* ------------------------------------------------------------------ */
  (function initFF() {
    const tb = $('#ff-table');
    if (!tb) return;
    const cell = v => el('td', { class: v === null ? 'num na' : 'num', text: v === null ? 'OOM' : v.toFixed(1) });
    SCENES.forEach((s, i) => tb.append(el('tr', {}, el('td', { text: s.short }), ...FEEDFWD[i].map(cell))));
    tb.append(el('tr', { class: 'avg' }, el('td', { text: 'Average' }), ...FEEDFWD_AVG.map(cell)));
  })();

  /* ------------------------------------------------------------------ */
  /* BibTeX copy                                                         */
  /* ------------------------------------------------------------------ */
  (function initCopy() {
    const btn = $('#copy-bib');
    if (!btn) return;
    btn.addEventListener('click', async () => {
      const text = $('#bib').textContent;
      try { await navigator.clipboard.writeText(text); btn.textContent = 'Copied'; }
      catch { const r = document.createRange(); r.selectNodeContents($('#bib')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Press ⌘C'; }
      setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
    });
  })();

  /* ------------------------------------------------------------------ */
  /* Nav highlighting and reveal-on-scroll                               */
  /* ------------------------------------------------------------------ */
  (function initScroll() {
    const links = [...document.querySelectorAll('.topnav a.navlink')];
    const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        links.forEach(a => a.classList.remove('active'));
        const a = map.get(e.target.id);
        if (a) a.classList.add('active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(s => io.observe(s));

    const rev = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rev.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(n => rev.observe(n));
  })();
})();
