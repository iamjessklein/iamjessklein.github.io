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
  const label = (STAGE_NAMES[stage] || 'Plant') + (resting ? ', resting' : '');
  return `<svg viewBox="0 0 200 220" role="img" aria-label="${label}" style="display:block;overflow:visible;width:100%;height:100%">
  <g fill="none" stroke="#222" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)">
    <path d="M20 196 Q100 184 180 196"/>
    <path d="M50 204 l6 -4 M80 206 l6 -4 M120 206 l6 -4 M150 204 l6 -4" stroke="#999" stroke-width="2"/>
    <g class="${g(0)}"${show(stage === 0)}><ellipse cx="100" cy="188" rx="10" ry="7" fill="#d6d6d2"/><path d="M96 186 q4 -3 8 0" stroke-width="1.5"/></g>
    <g class="${resting ? '' : 'sway'}">
      <g class="${g(1)}"${show(stage >= 1)}><path d="M100 192 Q99 178 100 166"/><path d="M100 174 Q88 160 78 166 Q88 178 100 174 Z" fill="#e4e4e0"/><path d="M100 170 Q112 156 122 162 Q112 174 100 170 Z" fill="#e4e4e0"/></g>
      <g class="${g(2)}"${show(stage >= 2)}><path d="M100 166 Q102 146 100 128"/><path d="M100 150 Q80 134 66 142 Q82 158 100 150 Z" fill="#e4e4e0"/><path d="M100 142 Q120 126 136 134 Q118 150 100 142 Z" fill="#e4e4e0"/></g>
      <g class="${g(3)}"${show(stage >= 3)}><path d="M100 128 Q98 108 100 88"/><path d="M100 114 Q78 96 60 104 Q78 122 100 114 Z" fill="#e4e4e0"/><path d="M100 104 Q124 86 142 94 Q122 114 100 104 Z" fill="#e4e4e0"/></g>
      <g class="${g(4)}"${show(stage >= 4 && kind === 'sun')}>${petals}<circle cx="100" cy="72" r="13" fill="#bdbdb8"/></g>
      <g class="${g(4)}"${show(stage >= 4 && kind === 'oak')}><path d="M68 94 Q52 72 74 58 Q78 34 102 38 Q126 28 134 54 Q154 66 136 90 Q118 102 100 94 Q84 104 68 94 Z" fill="#e4e4e0"/><path d="M86 70 q4 -4 8 0 M110 60 q4 -4 8 0 M104 80 q4 -4 8 0" stroke-width="1.5"/></g>
      <g class="${g(4)}"${show(stage >= 4 && kind === 'clover')}><circle cx="86" cy="76" r="14" fill="#e4e4e0"/><circle cx="114" cy="76" r="14" fill="#e4e4e0"/><circle cx="100" cy="54" r="14" fill="#e4e4e0"/><circle cx="100" cy="70" r="5" fill="#bdbdb8"/></g>
    </g>
  </g>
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
  function draw() { root.innerHTML = view(app.state); root.scrollTop = 0; }
  root.addEventListener('click', (e) => {
    const el = e.target.closest('[data-do]');
    if (!el || !root.contains(el)) return;
    const fn = handlers[el.dataset.do];
    if (fn) fn(app, el.dataset.arg);
  });
  draw();
  return app;
}
