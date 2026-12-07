// Shared lo-fi plant drawing + tiny app helper for the Sprout prototypes.
// stage: 0 seed, 1 sprout, 2 seedling, 3 young plant, 4 in bloom
// kind: 'sun' (sunflower), 'oak', 'clover'
const STAGE_NAMES = ['Seed', 'Sprout', 'Seedling', 'Young plant', 'In bloom'];

function plantSVG(stage, kind, opts = {}) {
  const fresh = !!opts.fresh, resting = !!opts.resting;
  const g = (n) => (fresh && stage === n ? 'grow' : '');
  const show = (on) => (on ? '' : ' style="display:none"');
  const petals = [0, 45, 90, 135, 180, 225, 270, 315]
    .map((r) => `<ellipse cx="100" cy="50" rx="7" ry="13" fill="#fbfbf8" transform="rotate(${r} 100 72)"/>`).join('');
  const r = Math.random(), dur = (3.4 + r * 2.2).toFixed(2), del = (-r * 5).toFixed(2);
  const label = (STAGE_NAMES[stage] || 'Plant') + (resting ? ', resting' : '');
  return `<svg viewBox="0 0 200 220" role="img" aria-label="${label}" style="display:block;overflow:visible;width:100%;height:100%">
  <g fill="none" stroke="#222" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)">
    <path d="M20 196 Q100 184 180 196"/>
    <path d="M50 204 l6 -4 M80 206 l6 -4 M120 206 l6 -4 M150 204 l6 -4" stroke="#999" stroke-width="2"/>
    <g class="${g(0)}"${show(stage === 0)}><g class="${resting ? '' : 'breathe'}" style="animation-delay:${del}s"><ellipse cx="100" cy="188" rx="10" ry="7" fill="#d6d6d2"/><path d="M96 186 q4 -3 8 0" stroke-width="1.5"/></g></g>
    <g class="${resting ? '' : 'sway'}" style="animation-duration:${dur}s;animation-delay:${del}s">
      <g class="${g(1)}"${show(stage >= 1)}><path d="M100 192 Q99 178 100 166"/><path d="M100 174 Q88 160 78 166 Q88 178 100 174 Z" fill="#e4e4e0"/><path d="M100 170 Q112 156 122 162 Q112 174 100 170 Z" fill="#e4e4e0"/></g>
      <g class="${g(2)}"${show(stage >= 2)}><path d="M100 166 Q102 146 100 128"/><path d="M100 150 Q80 134 66 142 Q82 158 100 150 Z" fill="#e4e4e0"/><path d="M100 142 Q120 126 136 134 Q118 150 100 142 Z" fill="#e4e4e0"/></g>
      <g class="${g(3)}"${show(stage >= 3)}><path d="M100 128 Q98 108 100 88"/><path d="M100 114 Q78 96 60 104 Q78 122 100 114 Z" fill="#e4e4e0"/><path d="M100 104 Q124 86 142 94 Q122 114 100 104 Z" fill="#e4e4e0"/></g>
      <g class="${g(4)}"${show(stage >= 4 && kind === 'sun')}><g class="${resting ? '' : 'bob'}" style="animation-delay:${(del * 0.7).toFixed(2)}s">${petals}<circle cx="100" cy="72" r="13" fill="#bdbdb8"/></g></g>
      <g class="${g(4)}"${show(stage >= 4 && kind === 'oak')}><g class="${resting ? '' : 'bob'}" style="animation-delay:${(del * 0.7).toFixed(2)}s"><path d="M68 94 Q52 72 74 58 Q78 34 102 38 Q126 28 134 54 Q154 66 136 90 Q118 102 100 94 Q84 104 68 94 Z" fill="#e4e4e0"/><path d="M86 70 q4 -4 8 0 M110 60 q4 -4 8 0 M104 80 q4 -4 8 0" stroke-width="1.5"/></g></g>
      <g class="${g(4)}"${show(stage >= 4 && kind === 'rare')}><g class="${resting ? '' : 'bob'}" style="animation-delay:${(del * 0.7).toFixed(2)}s">${[0, 60, 120, 180, 240, 300].map((r) => `<path d="M100 72 L91 54 L100 30 L109 54 Z" fill="#cfcfca" transform="rotate(${r} 100 72)"/>`).join('')}${[30, 90, 150, 210, 270, 330].map((r) => `<path d="M100 72 L95 60 L100 48 L105 60 Z" fill="#fbfbf8" transform="rotate(${r} 100 72)"/>`).join('')}<circle cx="97" cy="70" r="2.6" fill="#222"/><circle cx="103" cy="70" r="2.6" fill="#222"/><circle cx="100" cy="75" r="2.6" fill="#222"/></g></g>
      <g class="${g(4)}"${show(stage >= 4 && kind === 'clover')}><g class="${resting ? '' : 'bob'}" style="animation-delay:${(del * 0.7).toFixed(2)}s"><circle cx="86" cy="76" r="14" fill="#e4e4e0"/><circle cx="114" cy="76" r="14" fill="#e4e4e0"/><circle cx="100" cy="54" r="14" fill="#e4e4e0"/><circle cx="100" cy="70" r="5" fill="#bdbdb8"/></g></g>
    </g>
  </g>
  <g${show(stage >= 4 && kind === 'rare')} fill="none" stroke="#222" stroke-width="1.8" stroke-linecap="round"><path d="M150 30 v14 M143 37 h14 M147 33 l6 8 M153 33 l-6 8"/><path d="M44 56 v9 M39.5 60.5 h9" stroke-width="1.5"/></g>
  <g class="zz" fill="#555" font-family="Patrick Hand, cursive"${show(resting)}><text x="138" y="70" font-size="22">z</text><text x="152" y="52" font-size="17">z</text><text x="164" y="38" font-size="13">z</text></g>
</svg>`;
}

// Sketchy-line filter, added once per page.
document.body.insertAdjacentHTML('afterbegin',
  '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="rough"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter></svg>');

// Minimal app helper: state + render(view) + delegated clicks on [data-do].
function makeApp(root, initial, view, handlers) {
  const app = { state: { ...initial } };
  app.set = (patch) => { app.state = { ...app.state, ...patch }; draw(); };
  function draw() {
    root.innerHTML = view(app.state); const end = root.querySelector('[data-scroll-end]'); root.scrollTop = end ? root.scrollHeight : 0; if (end) requestAnimationFrame(() => { root.scrollTop = root.scrollHeight; });
    if (window.mountRealMaps) mountRealMaps(root);
    if (app.onDraw) app.onDraw(app.state);
    const on = root.querySelector('.carousel .slot.on');
    if (on) { const c = on.parentElement; c.scrollLeft = on.offsetLeft - c.offsetLeft - (c.clientWidth - on.offsetWidth) / 2; }
  }
  root.addEventListener('click', (e) => {
    const el = e.target.closest('[data-do]');
    if (!el || !root.contains(el)) return;
    const fn = handlers[el.dataset.do];
    if (fn) fn(app, el.dataset.arg);
  });
  draw();
  return app;
}

// ---------- Garden map ----------
// City blocks are drawn as garden beds (furrow lines); each action is a little plant
// placed where it happened. Map space is 350 x 360.
const GLYPH = {
  flower: { label: 'Showed up', svg: '<circle cx="12" cy="8" r="3.5"/><circle cx="7" cy="11" r="3"/><circle cx="17" cy="11" r="3"/><path d="M12 13 v9 M12 18 q-4 -2 -5 -5"/>' },
  seeds: { label: 'Spread the word', svg: '<circle cx="7" cy="16" r="2.4"/><circle cx="13" cy="11" r="2.4"/><circle cx="17" cy="18" r="2.4"/><path d="M4 22 h16"/>' },
  sprout: { label: 'Added their name', svg: '<path d="M12 22 v-9 M12 15 q-6 -1 -7 -7 q6 0 7 7 M12 13 q5 -1 6 -6 q-5 0 -6 6"/>' },
  tree: { label: 'Brought someone in', svg: '<path d="M12 22 v-7"/><path d="M5 12 q-1 -7 7 -8 q8 1 7 8 q-3 4 -7 3 q-4 1 -7 -3 Z"/>' }
};
function glyph(type, mine) {
  const g = GLYPH[type];
  return `<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" fill="${mine ? '#222' : '#fbfbf8'}" stroke="${mine ? '#222' : '#777'}" stroke-width="${mine ? 2 : 1.6}" stroke-linecap="round" stroke-linejoin="round">${g.svg}</svg>`;
}
function mapBase(kind) {
  const beds = [];
  const xs = [10, 95, 180, 265], ys = [12, 104, 196];
  ys.forEach((y, r) => xs.forEach((x, c) => {
    if (r === 2 && c === 2) return; // park
    if (r === 2 && c === 3) return; // river bend
    const furrows = [18, 34, 50, 66].map((d) => `<path d="M${x + 6} ${y + d} q${36} ${(c + r) % 2 ? 2 : -2} 64 0" stroke="#d2d2cc" stroke-width="1.5"/>`).join('');
    beds.push(`<path d="M${x} ${y + 2} q38 -3 76 0 q2 36 0 74 q-38 3 -76 0 q-2 -36 0 -74 Z" fill="#f4f4f0" stroke="#222" stroke-width="2"/>${furrows}`);
  }));
  const park = '<path d="M180 198 q38 -4 76 0 q3 36 0 74 q-38 3 -76 0 q-3 -36 0 -74 Z" fill="#ecece8" stroke="#222" stroke-width="2" stroke-dasharray="5 4"/>' +
    [[198, 218], [232, 226], [210, 252], [240, 258]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#fbfbf8" stroke="#777" stroke-width="1.6"/>`).join('') +
    '<text x="218" y="244" font-size="13" text-anchor="middle" fill="#555">[Park]</text>';
  const river = '<path d="M265 196 q30 40 85 30 M260 232 q40 50 90 26 M0 300 q90 -20 175 10 t175 -10" fill="none" stroke="#999" stroke-width="2"/><path d="M0 318 q90 -20 175 10 t175 -10 M0 336 q90 -20 175 10 t175 -10" fill="none" stroke="#bbb" stroke-width="1.6"/><text x="300" y="352" font-size="13" text-anchor="end" fill="#555">[River]</text>';
  const streets = '<text x="172" y="98" font-size="12" fill="#555" text-anchor="middle">[Girard Ave]</text><text x="172" y="190" font-size="12" fill="#555" text-anchor="middle">[Norris St]</text>';
  const places = [[48, 26, 'Library'], [302, 26, 'School'], [132, 210, 'Rec center'], [218, 118, 'Cafe']]
    .map(([x, y, t]) => `<rect x="${x - 30}" y="${y - 11}" width="60" height="18" rx="3" fill="#fbfbf8" stroke="#222" stroke-width="1.5"/><text x="${x}" y="${y + 3}" font-size="12.5" text-anchor="middle">${t}</text>`).join('');
  const route = kind === 'march'
    ? '<path d="M20 60 C 90 60, 120 140, 172 150 S 250 160, 300 110" fill="none" stroke="#222" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/><text x="22" y="76" font-size="12.5">[Start]</text><text x="300" y="100" font-size="12.5" text-anchor="middle">[Rally point]</text>'
    : '';
  return `<svg viewBox="0 0 350 360" width="100%" height="100%" aria-hidden="true" style="display:block" font-family="Patrick Hand, cursive"><g filter="url(#rough)">${beds.join('')}${park}${river}</g>${streets}${places}${route}</svg>`;
}
// pins: [{x, y, type, mine, text, fresh}]
function mapView({ kind = 'hood', pins = [], selected = -1, tabs = '', caption = '', real = false }) {
  const sel = pins[selected];
  const legend = Object.entries(GLYPH).map(([k, g]) => `<span style="display:inline-flex;align-items:center;gap:2px">${glyph(k, false)}${g.label}</span>`).join('');
  return `${tabs}
  <div class="tabs" role="group" aria-label="Map style" style="border-width:1.5px;margin-top:-6px"><button class="${real ? 'on' : ''}" data-do="mapStyle" data-arg="real" style="font-size:15px;min-height:36px">Real streets</button><button class="${real ? '' : 'on'}" data-do="mapStyle" data-arg="sketch" style="font-size:15px;min-height:36px">Garden sketch</button></div>
  ${real ? realMap({ pins, route: kind === 'march' }) + `<div class="sk" style="font-size:18px;min-height:52px">${caption || 'Tap a plant to see what happened there.'}</div>` : `
  <div class="sk" style="position:relative;padding:0;overflow:hidden;aspect-ratio:350/360;background:#fbfbf8">
    ${mapBase(kind)}
    ${pins.map((p, i) => `<button class="pin ${p.fresh ? 'pop' : ''} ${i === selected ? 'sel' : ''}" data-do="pin" data-arg="${i}" aria-label="${p.mine ? 'You: ' : ''}${p.text}" style="left:${(p.x / 350 * 100).toFixed(1)}%;top:${(p.y / 360 * 100).toFixed(1)}%">${glyph(p.type, p.mine)}${p.mine ? '<span class="you">you</span>' : ''}</button>`).join('')}
  </div>
  <div class="sk" style="font-size:18px;min-height:52px">${sel ? `${sel.mine ? '<b>You</b> · ' : ''}${sel.text}` : (caption || 'Tap a plant to see what happened there.')}</div>`}
  <div class="small muted" style="display:flex;flex-wrap:wrap;gap:4px 12px">${legend}</div>`;
}

// ---------- The core loop: seed → care → share → garden ----------
const LOOP = ['Get a seed', 'Care for it', 'Share seeds', 'Join the garden'];
function journey(step) { // step = index of the current step; 4 = all done
  return `<ol class="journey" aria-label="Your progress">${LOOP.map((t, i) =>
    `<li class="${i < step ? 'done' : i === step ? 'now' : ''}" ${i === step ? 'aria-current="step"' : ''}><span class="jdot"></span>${t}</li>`).join('')}</ol>`;
}
function packet(label) {
  return `<svg viewBox="0 0 40 50" width="100%" height="100%" aria-hidden="true" fill="none" stroke="#222" stroke-width="2" stroke-linejoin="round"><path d="M6 8 L34 8 L34 46 L6 46 Z" fill="#fbfbf8"/><path d="M6 8 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l2 5"/><circle cx="20" cy="26" r="6" fill="#d6d6d2"/><text x="20" y="42" font-size="8" text-anchor="middle" fill="#222" stroke="none" font-family="Patrick Hand, cursive">${label || 'seeds'}</text></svg>`;
}
function howItWorks(seedFrom, kind = 'sun', bloomNote) {
  const mini = (html) => `<div style="height:84px;display:flex;align-items:flex-end;justify-content:center;gap:0">${html}</div>`;
  const p = (s, k, w) => `<div style="width:${w}px;height:${Math.round(w * 1.1)}px">${plantSVG(s, k)}</div>`;
  const panels = [
    [mini(p(0, kind, 76)), '1. Get a seed', seedFrom],
    [mini(p(2, kind, 76)), '2. Care for it', 'Do small things for your community. Each one helps it grow.'],
    [mini(`<div style="width:34px;height:44px;margin-bottom:6px">${packet()}</div>${p(4, kind, 62)}`), '3. Share seeds', bloomNote || 'Once it blooms, it makes seeds. Pass them on to people you know.'],
    [mini(kind === 'rare' ? p(4, 'rare', 40) + p(4, 'rare', 50) + p(2, 'rare', 40) : p(4, 'oak', 40) + p(4, 'sun', 50) + p(2, 'clover', 40)), '4. Join the garden', 'When their seeds sprout too, your patch joins the community garden.']
  ];
  return `<div class="how">${panels.map(([art, t, d]) => `<div class="sk" style="padding:8px 10px;display:flex;flex-direction:column;gap:4px">${art}<b style="font-weight:400;font-size:18px">${t}</b><span class="small" style="color:#444;line-height:1.25">${d}</span></div>`).join('')}</div>`;
}

// ---------- Snackable share cards ----------
// ctx: { kind, plantName, seedLine, place, gardenName, stage, careN, giveN, patch:[{n,kind,st}], planted }
function shareCards(ctx) {
  const P = (st, k, w) => `<div style="width:${w}px;height:${Math.round(w * 1.1)}px">${plantSVG(st, k)}</div>`;
  const cards = [{ id: 'seed', tag: 'Day 1', head: `I got a ${ctx.plantName} seed`, sub: ctx.seedLine, art: P(0, ctx.kind, 150) }];
  if (ctx.stage >= 1 && ctx.stage < 4) cards.push({ id: 'grow', tag: 'Growing', head: `It’s a ${STAGE_NAMES[ctx.stage].toLowerCase()}!`, sub: `${ctx.careN} small thing${ctx.careN > 1 ? 's' : ''} for ${ctx.place} so far.`, art: P(ctx.stage, ctx.kind, 150) });
  if (ctx.stage >= 4) cards.push({ id: 'bloom', tag: 'In bloom', head: `My ${ctx.plantName} bloomed`, sub: ctx.bloomLine || `${ctx.careN} small things for ${ctx.place} got it here.`, art: P(4, ctx.kind, 150) });
  if (ctx.giveN > 0) cards.push({ id: 'seeds', tag: 'Passing it on', head: `${ctx.giveN} ${ctx.giveN > 1 ? 'people are' : 'person is'} growing one because of me`, sub: 'Want a seed? Tap the link.', art: `<div style="display:flex;align-items:flex-end">${P(4, ctx.kind, 90)}${ctx.patch.slice(1, 1 + ctx.giveN).map((c) => P(1, c.kind, 52)).join('')}</div>` });
  if (ctx.planted) cards.push({ id: 'patch', tag: ctx.gardenName, head: 'Our patch made it into the garden', sub: ctx.patch.map((c) => c.n).join(' · '), art: `<div style="display:flex;align-items:flex-end">${ctx.patch.map((c) => P(c.st, c.kind, 52)).join('')}</div>` });
  if (ctx.careN >= 2) cards.push({ id: 'recap', tag: 'My recap', head: `${ctx.careN + ctx.giveN} things I grew`, sub: `${ctx.careN} actions · ${ctx.giveN} seeds shared · ${ctx.place}`, art: `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;font-size:30px;text-align:center"><b style="font-weight:400">${ctx.careN}</b><b style="font-weight:400">${ctx.giveN}</b><b style="font-weight:400">1</b><span style="font-size:13px">actions</span><span style="font-size:13px">seeds given</span><span style="font-size:13px">garden</span></div>` });
  return cards;
}
function storyCard(c, link) {
  return `<div class="story"><div class="row small" style="width:100%"><span>Marion · Sprout</span><span class="muted">${c.tag}</span></div>
    <div style="flex:1;display:flex;align-items:center;justify-content:center">${c.art}</div>
    <div style="font-size:24px;line-height:1.05;text-align:center">${c.head}</div>
    <div class="small" style="text-align:center;color:#444">${c.sub}</div>
    ${link ? `<div class="row small" style="width:100%;border-top:1.5px dashed #999;padding-top:6px;align-items:center"><span>Grow your own: [link]</span><span class="miniqr" aria-hidden="true"></span></div>` : ''}</div>`;
}
const SHARE_TARGETS = ['Instagram story', 'TikTok', 'Bluesky / X', 'Group chat', 'Save image', 'Copy link'];
function shareView(ctx, s) {
  const cards = shareCards(ctx), link = s.shareLink !== false;
  const pref = cards.findIndex((c) => c.id === s.sharePref);
  const sel = s.shareSel != null ? Math.min(s.shareSel, cards.length - 1) : pref >= 0 ? pref : cards.filter((c) => c.id !== 'recap').length - 1;
  return `<div class="col">
    <h2>Share your ${ctx.plantName}</h2>
    <p class="small muted" style="margin-top:-8px">Little cards for your story or group chat. Swipe to pick one.</p>
    <div class="carousel" role="list">${cards.map((c, i) => `<button class="slot ${i === sel ? 'on' : ''}" role="listitem" data-do="shareCard" data-arg="${i}" aria-pressed="${i === sel}">${storyCard(c, link)}</button>`).join('')}</div>
    <button class="opt ${link ? 'on' : ''}" data-do="shareLink" aria-pressed="${link}"><span class="check">${link ? '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M2 7 l3.5 3.5 L12 3"/></svg>' : ''}</span><span>Add a seed link<span class="meta">Anyone who taps it gets a seed, and it counts as you sharing one.</span></span></button>
    <div class="targets">${SHARE_TARGETS.map((t) => `<button class="btn ghost" data-do="shareTo" data-arg="${t}" style="font-size:17px;min-height:44px;padding:6px 8px">${t}</button>`).join('')}</div>
    ${s.sharedTo ? `<div class="sk pop" style="font-size:18px">Shared to ${s.sharedTo} <span class="muted small">(prototype)</span>${link ? '. 2 people already grabbed a seed from your link.' : '.'}</div>` : ''}
    <button class="btn ghost" data-do="shareBack">Back</button></div>`;
}

// ---------- Real-streets map (Leaflet + OpenStreetMap), same plant pins ----------
// Coordinates are approximate, for prototyping only.
const LANDMARKS = {
  Library: { ll: [39.9706, -75.1284], name: 'Library', below: true },
  School: { ll: [39.9718, -75.1273], name: 'Adaire School' },
  Cafe: { ll: [39.9712, -75.1334], name: '[Cafe]', below: true },
  'Rec center': { ll: [39.9711, -75.1296], name: 'Rec Center' },
  park: { ll: [39.9733, -75.1316], name: 'Palmer Park' },
  river: { ll: [39.9664, -75.1283], name: 'Penn Treaty Park' }
};
const MARCH_ROUTE = [[39.9664, -75.1283], [39.9672, -75.1302], [39.9679, -75.1323], [39.9686, -75.1345], [39.9697, -75.1336], [39.9708, -75.1325], [39.9718, -75.1313], [39.9726, -75.1305], [39.9733, -75.1316]];
function routePoint(t) { // t in 0..1 along the march route
  const segs = MARCH_ROUTE.length - 1, f = Math.min(t, 0.9999) * segs, i = Math.floor(f), u = f - i;
  const [a1, b1] = MARCH_ROUTE[i], [a2, b2] = MARCH_ROUTE[i + 1];
  return [a1 + (a2 - a1) * u, b1 + (b2 - b1) * u];
}
function pinLatLng(p, i) {
  const key = Object.keys(LANDMARKS).find((k) => new RegExp('\\b' + k + '\\b', 'i').test(p.text));
  const j = ((i * 37) % 11 - 5) * 0.00012, k = ((i * 53) % 9 - 4) * 0.00012;
  if (key) { const [a, b] = LANDMARKS[key].ll; return [a + j, b + k]; }
  // otherwise project the sketch coordinates onto the neighborhood
  return [39.9757 - (p.y / 360) * 0.0098, -75.1398 + (p.x / 350) * 0.0140];
}
function realMap(cfg) {
  return `<div class="realmap sk" data-cfg="${encodeURIComponent(JSON.stringify(cfg))}"><div class="maperr small muted">Loading the neighborhood map… (needs an internet connection)</div></div>`;
}
function mountRealMaps(root) {
  if (!window.L) return;
  root.querySelectorAll('.realmap').forEach((el) => {
    const cfg = JSON.parse(decodeURIComponent(el.dataset.cfg)); el.innerHTML = '';
    const map = L.map(el, { scrollWheelZoom: false, attributionControl: true, zoomSnap: 0.25 });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', className: 'lofi-tiles' }).addTo(map);
    const pts = [];
    Object.values(LANDMARKS).forEach((l) => L.marker(l.ll, { interactive: false, zIndexOffset: -1000, icon: L.divIcon({ className: 'lm' + (l.below ? ' below' : ''), html: `<span>${l.name}</span>`, iconSize: null }) }).addTo(map));
    if (cfg.route) { L.polyline(MARCH_ROUTE, { color: '#222', weight: 4, dashArray: '2 9', lineCap: 'round' }).addTo(map); MARCH_ROUTE.forEach((ll) => pts.push(ll));
      L.marker(MARCH_ROUTE[0], { interactive: false, icon: L.divIcon({ className: 'lm', html: '<span>Start</span>', iconSize: null, iconAnchor: [20, -6] }) }).addTo(map);
      L.marker(MARCH_ROUTE[MARCH_ROUTE.length - 1], { interactive: false, icon: L.divIcon({ className: 'lm', html: '<span>Rally point</span>', iconSize: null, iconAnchor: [30, 24] }) }).addTo(map); }
    cfg.pins.forEach((p, i) => {
      const ll = p.ll || pinLatLng(p, i); pts.push(ll);
      L.marker(ll, { title: p.text, icon: L.divIcon({ className: 'leafpin' + (p.fresh ? ' pop' : ''), html: glyph(p.type, p.mine) + (p.mine ? '<span class="you">you</span>' : ''), iconSize: [40, 40], iconAnchor: [20, 26] }) })
        .addTo(map).bindPopup(`<div style="font-family:'Patrick Hand',cursive;font-size:16px">${p.mine ? '<b>You</b> · ' : ''}${p.text}</div>`);
    });
    if (pts.length) map.fitBounds(pts, { padding: [24, 24], maxZoom: 17 }); else map.setView([39.9705, -75.1310], 16);
  });
}
