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
  // Small copies of the photographs and scene renders, made by tools/make_thumbnails.py.
  const small = (folder, name, width) => `${IMG}${folder}/${width}/${name}.webp`;
  // What a scene's viewer shows first, from tools/render_viewer_posters.mjs. Increase the ?v= after rendering them again.
  const viewerPoster = (slug, suffix = '') => `${IMG}viewers/${slug}${suffix}.webp?v=1`;
  // A button in the middle of a viewer's `frame`, for starting it. It is only visible
  // where the viewer does not also start by itself, or when it has the keyboard focus.
  const startButton = (frame, startsByItself) => {
    const button = el('button', { class: `viewer-start load${startsByItself ? ' quiet' : ''}`, type: 'button', text: 'Tap to explore in 3D' });
    frame.append(button);
    return button;
  };
  // Calls `start` when a finger swipes sideways over `element`, while it is still down. Swiping up or
  // down scrolls the page, see `touch-action` in the style sheet.
  const onSwipe = (element, start) => {
    const DISTANCE = 12;  // CSS pixels; a tap can move a little
    let from = null;
    element.addEventListener('pointerdown', e => { from = e.pointerType !== 'mouse' && e.isPrimary ? { x: e.clientX, y: e.clientY } : null; });
    element.addEventListener('pointermove', e => {
      if (!from || !e.isPrimary) return;
      const dx = Math.abs(e.clientX - from.x), dy = Math.abs(e.clientY - from.y);
      if (dx < DISTANCE || dx < dy) return;
      from = null;
      start();
    });
    for (const type of ['pointerup', 'pointercancel']) element.addEventListener(type, () => { from = null; });
  };
  // Resolves when the code of the viewers has loaded, which all of them share: when it was downloaded in
  // advance, or when the first viewer sends a message. Their maps and scenes may still be loading.
  let viewerCodeLoaded;
  const viewerCode = new Promise(resolve => { viewerCodeLoaded = resolve; });
  addEventListener('message', e => {
    if (e.origin === location.origin && e.data && e.data.type === 'colmap-review') viewerCodeLoaded();
  });
  // A finger above a viewer, to show that one can drag the scene. It is there from the start, and moves back
  // and forth from when the viewers' code has loaded until somebody uses the viewer.
  const movingFinger = frame => {
    const finger = el('div', { class: 'viewer-hint', 'aria-hidden': 'true' });
    finger.innerHTML = `<span class="hint-hand"><i></i><svg viewBox="0 0 24 24"><path d="M6 14V4a2 2 0 0 1 4 0v5a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.3l-3.6-3.6a2 2 0 0 1 2.8-2.8z"/><path d="M10 9v3M14 10v2M18 11v1.5"/></svg></span>`;
    frame.append(finger);
    let used = false;
    const inView = new IntersectionObserver(entries => {
      if (!entries[entries.length - 1].isIntersecting) return;
      finger.classList.add('play');
      inView.disconnect();
    }, { threshold: 1 });
    viewerCode.then(() => inView.observe(finger));
    const dismiss = () => { used = true; finger.classList.remove('shown'); };
    const watched = new WeakSet();
    return {
      dismiss,
      show() { if (!used) finger.classList.add('shown'); },
      hide() { finger.classList.remove('shown'); },
      // To be called when the viewer in `iframe` starts loading. It is on the same origin, so its events can be observed.
      watch(iframe) {
        const view = iframe.contentWindow;
        if (watched.has(view.document)) return;
        watched.add(view.document);
        for (const type of ['pointerdown', 'keydown']) {
          view.addEventListener(type, dismiss, { capture: true, passive: true, once: true });
        }
        // Not when it scrolls the page. The viewer decides that later, and then prevents the default.
        view.addEventListener('wheel', e => setTimeout(() => { if (e.defaultPrevented) dismiss(); }), { capture: true, passive: true });
      },
      // To be called when the viewer has loaded, or failed to.
      loaded(iframe) {
        if (iframe.contentDocument.querySelector('.colmap-review-status-error')) this.hide();
      },
    };
  };
  // A progress bar for the picture that covers a viewer while it loads.
  const loadingBar = text => {
    const bar = el('i'), percent = el('span', { text: '0%' });
    return {
      element: el('div', { class: 'viewer-progress', role: 'status' }, el('div', {}, document.createTextNode(`${text} `), percent), el('div', { class: 'track' }, bar)),
      set(fraction) { bar.style.width = percent.textContent = `${Math.round(100 * fraction)}%`; },
    };
  };
  const fortepanUrl = id => `https://fortepan.hu/en/photos/?id=${id}`;

  /* ------------------------------------------------------------------ */
  /* Data (from the paper and its supplementary material)                */
  /* ------------------------------------------------------------------ */

  // Table S3 statistics and Section 4 scene descriptions, in benchmark order.
  const SCENES = [
    { slug: 'heroes-square', testId: 39757, photoIds: [51013, 4462, 67623, 19912, 5500, 54585], photoHeights: [525, 1113, 584, 1095, 660, 611], name: 'Heroes’ Square', short: 'Heroes’ Sq.',
      desc: 'Compact scene with simple geometry and one large temporary scaffolding; stable despite sparse coverage.',
      cams: 208, points: 174752, area: '160K', track: 3.50, reproj: 0.81 },
    { slug: 'ferenciek-square', testId: 227836, photoIds: [15187, 130654, 253574, 253424, 95210, 253269], photoHeights: [1268, 1338, 1102, 893, 592, 755], name: 'Ferenciek Square', short: 'Ferenciek Sq.',
      desc: 'Long, linear street opening toward the Danube; depth discontinuities and limited overlap.',
      cams: 553, points: 819988, area: '90K', track: 2.77, reproj: 0.79 },
    { slug: 'deak-ferenc-square', testId: 209230, photoIds: [91417, 252190, 195381, 200291, 252084, 121068], photoHeights: [614, 885, 934, 590, 698, 600], name: 'Deák Ferenc Square', short: 'Deák Sq.',
      desc: 'Several prominent buildings and a small park with few observations; hard for open-space consistency.',
      cams: 170, points: 298045, area: '78K', track: 2.94, reproj: 0.80 },
    { slug: 'fishermens-bastion', testId: 53042, photoIds: [100933, 96590, 74973, 195125, 50423, 46923], photoHeights: [720, 589, 737, 861, 577, 561], name: 'Fishermen’s Bastion', short: 'Fishermen’s B.',
      desc: 'Locally accurate but globally inconsistent geometry: repeated architecture and strong viewpoint diversity.',
      cams: 593, points: 859369, area: '50K', track: 3.22, reproj: 0.80 },
    { slug: 'blaha-lujza-square', testId: 201867, photoIds: [183723, 97163, 252300, 252477, 207303, 129553], photoHeights: [597, 841, 811, 657, 548, 578], name: 'Blaha Lujza Square', short: 'Blaha Lujza Sq.',
      desc: 'An extended version of the National Theatre scene from Coloring the Past: longer time span, more varied viewpoints.',
      cams: 607, points: 1043938, area: '135K', track: 2.85, reproj: 0.79 },
    { slug: 'szell-kalman-square', testId: 253524, photoIds: [206799, 42501, 253525, 96620, 16775, 253609], photoHeights: [664, 564, 577, 763, 576, 701], name: 'Széll Kálmán Square', short: 'Széll Kálmán Sq.',
      desc: 'Large, dynamic urban square with constant structural change at its centre.',
      cams: 218, points: 340112, area: '50K', track: 2.96, reproj: 0.81 },
    { slug: 'puskas-stadium', testId: 218357, photoIds: [185553, 185555, 51082, 115358, 41821, 114880], photoHeights: [601, 600, 553, 673, 561, 540], name: 'Ferenc Puskás Stadium', short: 'Puskás Stadium',
      desc: 'Dense coverage, but strong occlusion from crowds.',
      cams: 119, points: 151796, area: '126K', track: 2.85, reproj: 0.80 },
    { slug: 'buda-hill-overview', testId: 191163, photoIds: [54118, 21412, 277670, 3992, 19065, 44485], photoHeights: [616, 619, 575, 759, 592, 592], name: 'Buda Hill Overview', short: 'Buda Hill',
      desc: 'Wide panorama of the hilly side of the city from a single vantage point; strong terrain variation.',
      cams: 112, points: 136935, area: '840K', track: 3.01, reproj: 0.82 },
    { slug: 'parliament', testId: 197064, photoIds: [47439, 265147, 20774, 118606, 24419, 31899], photoHeights: [557, 608, 610, 558, 650, 637], name: 'Parliament', short: 'Parliament',
      desc: 'Highly photographed landmark with doppelganger issues, plus a neighbouring square through a narrow street.',
      cams: 293, points: 378939, area: '180K', track: 3.25, reproj: 0.80 },
    { slug: 'kalvin-square', testId: 3559, photoIds: [209183, 82658, 265787, 66187, 82567, 25752], photoHeights: [789, 707, 595, 836, 566, 657], name: 'Kálvin Square', short: 'Kálvin Sq.',
      desc: 'Multiple temporal changes: two buildings differ significantly across decades.',
      cams: 275, points: 487031, area: '66K', track: 2.84, reproj: 0.79 },
  ];

  // Scenes outside the benchmark that the 3D viewer can also show ("Beyond Budapest", Figure S2).
  const EXTRA_SCENES = [
    { slug: 'vienna', name: 'Vienna', short: 'Vienna' },
    { slug: 'prague', name: 'Prague', short: 'Prague' },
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
    // The map costs money and several megabytes, so it does not start with the page: with a mouse,
    // it starts when the pointer moves over it; on phones and slow links, a tap or click starts it.
    // data-autoload: "hover" (default), "desktop" (with the page, on desktops without data
    // saver), "always" or "never".
    const mode = box.dataset.autoload || 'hover';
    const conn = navigator.connection || {};
    const cheap = !conn.saveData && !/2g|3g/.test(conn.effectiveType || '');
    const desktop = matchMedia('(pointer: fine) and (min-width: 821px)').matches;
    const placeholder = $('.viewer-placeholder', box);
    const progress = loadingBar('Loading the 3D map');
    const SHOW_ANYWAY_MS = 25000;
    const finger = movingFinger(box);
    finger.show();
    let iframe = null, waiting = false, started = false, button = null;

    // With `wait`, the viewer gets ready behind the placeholder, but loads the map only once it is told to.
    function addViewer(wait) {
      iframe = el('iframe', {
        src: wait ? `${src}?start=wait` : src, title: 'Interactive 3D viewer of historic camera positions in Budapest',
        allow: 'fullscreen; xr-spatial-tracking', loading: 'eager',
      });
      box.prepend(iframe);
    }
    const tellToStart = () => iframe.contentWindow.postMessage({ type: 'colmap-review', event: 'start' }, location.origin);
    function start() {
      if (started) return;
      started = true;
      // The placeholder shows the same view as the viewer, so its picture stays until the map has loaded.
      placeholder.classList.add('starting');
      placeholder.append(progress.element);
      button?.remove();
      if (!iframe) addViewer(false);
      else if (waiting) tellToStart();
      setTimeout(finish, SHOW_ANYWAY_MS);
    }
    function finish() {
      placeholder.classList.add('done');
      setTimeout(() => placeholder.remove(), 500);
    }
    addEventListener('message', e => {
      if (!iframe || e.source !== iframe.contentWindow || e.origin !== location.origin || !e.data || e.data.type !== 'colmap-review') return;
      finger.watch(iframe);
      if (e.data.event === 'waiting') {
        waiting = true;
        if (started) tellToStart();
      }
      if (e.data.event === 'progress') progress.set(e.data.fraction);
      if (e.data.event === 'ready' || (e.data.event === 'used' && started)) finish();
      if (e.data.event === 'ready') finger.loaded(iframe);
    });

    if (mode === 'always' || (mode === 'desktop' && desktop && cheap)) return start();
    button = startButton(box, mode === 'hover' && cheap && matchMedia('(hover: hover) and (pointer: fine)').matches);
    const startByHand = () => { finger.dismiss(); start(); };
    box.addEventListener('click', startByHand);
    onSwipe(box, startByHand);
    // Not for touch, where a scrolling finger would start it.
    if (mode === 'hover' && cheap) box.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') start(); });
    // Once the page has loaded, get the viewer ready in the background. This requests nothing from
    // Google. Phones only download its code, because a running viewer needs memory.
    if (cheap && mode !== 'never') addEventListener('load', () => setTimeout(async () => {
      if (iframe) return;
      if (desktop) return addViewer(true);
      const get = url => fetch(url, { priority: 'low' });
      const page = new URL(src, document.baseURI);
      const doc = new DOMParser().parseFromString(await (await get(page)).text(), 'text/html');
      const script = doc.querySelector('script[src]');
      if (script) await (await get(new URL(script.getAttribute('src'), page))).blob();
      viewerCodeLoaded();
    }, 500), { once: true });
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
    const go = () => Lightbox.open([{ src: im.dataset.full || im.currentSrc || im.src, caption: im.dataset.caption || im.alt, alt: im.alt }]);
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
  SCENES.forEach(s => { for (let j = 1; j <= 6; j++) PHOTOS.push({ src: `${IMG}photos/${s.slug}-${j}.jpg`, name: `${s.slug}-${j}`, height: s.photoHeights[j - 1], caption: `${s.name} · CC BY-SA 3.0`, scene: s.name, fortepan: s.photoIds[j - 1] }); });
  (function initPhotoWall() {
    const wall = $('#photowall');
    if (!wall) return;
    // interleave scenes so the wall mixes places and decades
    const order = [];
    for (let j = 0; j < 6; j++) for (let k = 0; k < SCENES.length; k++) order.push(k * 6 + j);
    order.forEach(i => {
      const p = PHOTOS[i];
      const a = el('a', { href: p.src, 'aria-label': `Historic photograph, ${p.scene}` },
        // With the size, the browser knows which photos are in view, and loads only those. `loading` must come first.
        el('img', { loading: 'lazy', width: 900, height: p.height, src: small('photos', p.name, 480), alt: `Historic photograph of ${p.scene}` }),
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
  /* 3D viewers of the reconstructions                                   */
  /* All of them are viewer/index.html (by Benaco) in an iframe:         */
  /* ?scene=<slug>&ui=page for the big one, ui=compact for the small     */
  /* ones on the renders. The models are in scenes/<slug>/, listed in    */
  /* scenes/index.json; tools/prepare_viewer_scene.py writes them.       */
  /* ------------------------------------------------------------------ */
  const VIEWER_SCENES = SCENES.concat(EXTRA_SCENES);
  const WEBGL2 = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch (e) { return false; } })();
  const HOVER_MS = 300;  // passing over a render does not start its viewer
  // slug -> {bytes, counts}
  const sceneIndex = location.protocol === 'file:' ? Promise.resolve({}) :
    fetch(new URL('scenes/index.json', document.baseURI)).then(r => (r.ok ? r.json() : {})).then(j => j.scenes || {}).catch(() => ({}));
  const viewerFrame = (slug, name, ui) => el('iframe', {
    src: `viewer/index.html?scene=${encodeURIComponent(slug)}&ui=${ui}`, title: `3D reconstruction of ${name}`, allow: 'fullscreen',
  });

  // With a mouse and a good connection, the viewers start by themselves once they are in view and
  // the page stops scrolling. `onStill(f)` calls `f` each time that it stopped; `poke()` lets it
  // happen again without scrolling, e.g. after the layout changed.
  const startsOnScroll = (() => {
    const conn = navigator.connection || {};
    return matchMedia('(hover: hover) and (pointer: fine)').matches && !conn.saveData && !/2g|3g/.test(conn.effectiveType || '');
  })();
  const scrollWatch = (function () {
    // The page has stopped when it stayed in place for this many ticks. Scroll events alone
    // do not tell, because they come late when the page is busy.
    const TICK_MS = 100, STILL_TICKS = 4;
    const callbacks = [];
    let timer = 0, stillTicks = 0, lastY = 0;
    function poke() {
      if (!startsOnScroll) return;
      stillTicks = 0;
      if (!timer) timer = setInterval(() => {
        if (scrollY !== lastY) {
          lastY = scrollY;
          stillTicks = 0;
        }
        if (++stillTicks < STILL_TICKS) return;
        clearInterval(timer);
        timer = 0;
        callbacks.forEach(f => f());
      }, TICK_MS);
    }
    if (startsOnScroll) {
      addEventListener('scroll', poke, { passive: true });
      document.addEventListener('visibilitychange', poke);
    }
    return { poke, onStill: f => callbacks.push(f), scrolling: () => timer !== 0 };
  })();

  const SceneViewer = (function () {
    const root = $('#scene-viewer');
    if (!root) return null;
    const host = $('#sv-host'), cover = $('#sv-cover'), poster = $('#sv-poster');
    const card = $('.sv-card', cover), title = $('#sv-title'), msg = $('#sv-msg'), finger = movingFinger(cover.parentElement), loadBtn = startButton(cover, startsOnScroll);
    loadBtn.id = 'sv-load';
    const note = $('#sv-note'), chips = $('#sv-chips');

    let index = {};
    let current = -1, shown = -1, loadable = false, hoverTimer = 0, inView = false, progress = null;

    VIEWER_SCENES.forEach((s, i) => {
      if (i === SCENES.length) chips.append(el('span', { class: 'label sv-sep', text: 'Beyond' }));
      const b = el('button', { class: 'choice', type: 'button', 'aria-pressed': 'false', text: s.short });
      b.addEventListener('click', () => select(i));
      chips.append(b);
    });

    const ready = sceneIndex.then(ix => { index = ix; });

    function showPoster(s) {
      const src = viewerPoster(s.slug, '-large');
      if (poster.getAttribute('src') !== src) poster.src = src;
    }

    function showCover(name, text, canLoad = false) {
      cover.hidden = false;
      cover.classList.remove('starting');
      progress?.element.remove();
      title.textContent = name;
      msg.textContent = text;
      loadBtn.hidden = !canLoad;
      card.hidden = canLoad;  // only for telling why there is no 3D view
      if (canLoad) finger.show();
      else finger.hide();
      loadable = canLoad;
      cover.classList.toggle('loadable', canLoad);
      scrollWatch.poke();
    }

    async function select(i, opts = {}) {
      current = i;
      const s = VIEWER_SCENES[i];
      chips.querySelectorAll('.choice').forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
      await ready;
      if (current !== i || shown === i) return;
      const info = index[s.slug];
      // Once the visitor has started the viewer, choosing a scene loads it directly.
      if (info && WEBGL2 && (shown >= 0 || opts.load)) return load(i);
      host.replaceChildren();
      shown = -1;
      note.textContent = '';
      showPoster(s);
      if (location.protocol === 'file:') return showCover(s.name, 'Serve the page over HTTP (for example python3 -m http.server) to load the 3D models.');
      if (!WEBGL2) return showCover(s.name, 'The 3D viewer needs a browser with WebGL2.');
      if (!info) return showCover(s.name, 'The 3D model of this scene will be published with the dataset.');
      showCover(s.name, '', true);
    }

    function load(i) {
      const s = VIEWER_SCENES[i], c = index[s.slug].counts;
      clearTimeout(hoverTimer);
      shown = i;
      loadable = false;
      loadBtn.hidden = true;
      finger.show();
      host.replaceChildren(viewerFrame(s.slug, s.name, 'page'));
      // The picture shows the same as the viewer, so it stays until the scene has loaded.
      showPoster(s);
      progress?.element.remove();
      progress = loadingBar('Loading the scene');
      cover.append(progress.element);
      cover.classList.add('starting');
      cover.hidden = false;
      note.textContent = `${s.name}: ${fmt(c.images)} cameras and ${fmt(c.points3D)} points` +
        (c.points3D < c.points3D_in_source ? ` (thinned from ${fmt(c.points3D_in_source)} for the web).` : '.');
    }
    addEventListener('message', e => {
      if (e.origin !== location.origin || !e.data || e.data.type !== 'colmap-review' || e.source !== host.querySelector('iframe')?.contentWindow) return;
      finger.watch(e.source.frameElement);
      if (e.data.event === 'progress') progress.set(e.data.fraction);
      if (e.data.event === 'ready' || e.data.event === 'used') cover.hidden = true;
      if (e.data.event === 'ready') finger.loaded(e.source.frameElement);
    });
    loadBtn.addEventListener('click', e => { e.stopPropagation(); finger.dismiss(); if (loadable) load(current); });
    new IntersectionObserver(entries => {
      inView = entries[entries.length - 1].intersectionRatio >= 0.5;
      scrollWatch.poke();
    }, { threshold: [0, 0.5] }).observe(cover.parentElement);
    scrollWatch.onStill(() => { if (inView && loadable && !document.hidden) load(current); });
    // The poster also starts the viewer when hovered (after a short pause) or clicked.
    cover.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse' && loadable) hoverTimer = setTimeout(() => { if (loadable) load(current); }, HOVER_MS);
    });
    cover.addEventListener('pointerleave', () => clearTimeout(hoverTimer));
    const loadByHand = () => { if (loadable) { finger.dismiss(); load(current); } };
    cover.addEventListener('click', loadByHand);
    onSwipe(cover, loadByHand);

    // Start on the first scene that has a published model (or the first scene if none has one).
    ready.then(() => { if (current < 0) select(Math.max(0, VIEWER_SCENES.findIndex(s => index[s.slug]))); });
    return {
      ready,
      has: slug => !!index[slug],
      show(slug) {
        const i = VIEWER_SCENES.findIndex(s => s.slug === slug);
        if (i < 0) return;
        root.scrollIntoView({ behavior: 'smooth', block: 'start' });
        select(i, { load: true });
      },
    };
  })();

  /* ------------------------------------------------------------------ */
  /* Small viewers on the renders (scene cards, Beyond figures).         */
  /* With a mouse, a render turns into its 3D view once it is in view    */
  /* and the page stops scrolling, or when hovered for a moment. These   */
  /* load only a light preview of the model; pressing in one, or         */
  /* clicking or tapping a render, loads the full model.                 */
  /* Only a few stay live, because browsers limit the WebGL contexts.    */
  /* ------------------------------------------------------------------ */
  const MiniViewer = (function () {
    if (!WEBGL2 || location.protocol === 'file:') return null;
    const MAX_LIVE = 3;
    const IN_VIEW = 0.6;          // share of a render that must be visible to start it
    const START_TIMEOUT_MS = 8000;
    const minis = [];
    const live = [];  // the minis that have a viewer, oldest first
    let starting = null, startTimer = 0;

    // Frees a place for another viewer: out of view before in view, unused before used, old before new.
    function makeRoom(onlyOutOfView) {
      if (live.length < MAX_LIVE) return true;
      const rank = m => (m.share > 0 ? 2 : 0) + (m.used ? 1 : 0);
      const victim = live.reduce((best, m) => (rank(m) < rank(best) ? m : best));
      if (onlyOutOfView && victim.share > 0) return false;
      victim.remove();
      return true;
    }

    // Starts the renders in view one after the other, those closest to the middle first.
    function startNext() {
      if (!startsOnScroll || starting || scrollWatch.scrolling() || document.hidden) return;
      const distance = m => { const r = m.target.getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - innerHeight / 2); };
      const next = minis.filter(m => !m.box && m.share >= IN_VIEW).map(m => [Math.round(distance(m)), m]).sort((a, b) => a[0] - b[0])[0];
      if (!next || !makeRoom(true)) return;
      starting = next[1];
      starting.start('preview');
      startTimer = setTimeout(started, START_TIMEOUT_MS);
    }
    function started() {
      clearTimeout(startTimer);
      starting = null;
      startNext();
    }
    const inView = new IntersectionObserver(entries => {
      entries.forEach(e => {
        const m = minis.find(x => x.target === e.target);
        m.share = e.isIntersecting ? e.intersectionRatio : 0;
        if (m.box && !m.used && m.share === 0) m.remove();
      });
      scrollWatch.poke();
    }, { threshold: [0, IN_VIEW, 1] });
    scrollWatch.onStill(startNext);

    // The viewers tell when they show their scene, and when somebody presses in them.
    addEventListener('message', e => {
      if (e.origin !== location.origin || !e.data || e.data.type !== 'colmap-review') return;
      const m = live.find(x => x.iframe.contentWindow === e.source);
      if (!m) return;
      if (e.data.event === 'used') m.used = true;
      if (e.data.event === 'ready') {
        m.show();
        if (m === starting) started();
      }
    });

    // target: the render to cover, inside the positioned element `frame`.
    function attach(target, frame, slug, name, { cls = '' } = {}) {
      let timer = 0;
      const m = { target, box: null, iframe: null, share: 0, used: false, start, show, remove };
      const place = () => {
        let top = 0, left = 0;
        for (let e = target; e && e !== frame; e = e.offsetParent) {
          top += e.offsetTop;
          left += e.offsetLeft;
          // Offsets do not include the border of the element that they are relative to.
          if (e !== target) { top += e.clientTop; left += e.clientLeft; }
        }
        Object.assign(m.box.style, { top: `${top}px`, left: `${left}px`, width: `${target.offsetWidth}px`, height: `${target.offsetHeight}px` });
      };
      const resizes = new ResizeObserver(() => { if (m.box) place(); });

      function start(detail) {
        m.used = detail === 'full';
        m.iframe = viewerFrame(slug, name, `compact&detail=${detail}`);
        m.box = el('div', { class: `mini3d ${cls}`.trim() }, m.iframe);
        place();
        frame.append(m.box);
        resizes.observe(target);
        live.push(m);
        // A preview stays invisible until it shows its scene, so that the render does not flash away.
        if (m.used) show();
      }
      function show() {
        m.box.classList.add('ready');
        frame.classList.add('mini-on');
      }
      function remove() {
        live.splice(live.indexOf(m), 1);
        m.box.remove();
        m.box = m.iframe = null;
        m.used = false;
        frame.classList.remove('mini-on');
        resizes.disconnect();
        if (m === starting) {
          clearTimeout(startTimer);
          starting = null;
          setTimeout(startNext);  // later, because the caller may use the free place itself
        }
      }
      function activate(detail) {
        clearTimeout(timer);
        if (m.box) {
          if (detail !== 'full') return;
          remove();
        }
        makeRoom(false);
        start(detail);
      }

      minis.push(m);
      inView.observe(target);
      target.classList.add('mini3d-target');
      target.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !m.box) timer = setTimeout(() => activate('preview'), HOVER_MS); });
      target.addEventListener('pointerleave', () => clearTimeout(timer));
      // A click (or tap) on the render loads the model instead of opening the image.
      target.addEventListener('click', e => { e.preventDefault(); e.stopImmediatePropagation(); activate('full'); }, true);
      target.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopImmediatePropagation(); activate('full'); }
      }, true);
    }
    return { attach };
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
        el('img', { loading: 'lazy', src: small('photos', `${s.slug}-${j}`, 120), alt: '' })));
      const thumb = el('div', { class: 'thumb' }, el('img', { loading: 'lazy', src: viewerPoster(s.slug), alt: `Sparse reconstruction of ${s.name} with camera positions` }));
      const card = el('button', { class: 'scene', type: 'button', 'aria-label': `${s.name}: open the reconstruction and example photographs` },
        thumb,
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
      grid.append(cell);
      if (SceneViewer) {
        const b3d = el('button', { class: 'scene-3d', type: 'button', hidden: '', 'aria-label': `Open ${s.name} in the full 3D viewer`, text: 'Full viewer' });
        b3d.addEventListener('click', () => SceneViewer.show(s.slug));
        cell.append(b3d);
        SceneViewer.ready.then(() => {
          if (!SceneViewer.has(s.slug)) return;
          b3d.hidden = false;
          if (MiniViewer) MiniViewer.attach(thumb, cell, s.slug, s.name, { cls: 'in-card' });
        });
      }
    });
    function fact(v, l) { return el('span', {}, el('b', { text: v }), document.createTextNode(` ${l}`)); }
    function compact(n) { return n >= 1e6 ? `${(n / 1e6).toFixed(2)}M` : `${Math.round(n / 1000)}K`; }
  })();

  // The Vienna and Prague renders in "Beyond Budapest": 3D on hover or click, plus a link to the full viewer.
  if (SceneViewer) document.querySelectorAll('[data-scene3d]').forEach(fig => {
    const slug = fig.dataset.scene3d, name = fig.querySelector('figcaption').textContent.trim();
    const b3d = el('button', { class: 'scene-3d', type: 'button', hidden: '', 'aria-label': `Open ${name} in the full 3D viewer`, text: 'Full viewer' });
    b3d.addEventListener('click', () => SceneViewer.show(slug));
    fig.append(b3d);
    SceneViewer.ready.then(() => {
      if (!SceneViewer.has(slug)) return;
      b3d.hidden = false;
      if (MiniViewer) MiniViewer.attach(fig.querySelector('img'), fig, slug, name);
    });
  });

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
