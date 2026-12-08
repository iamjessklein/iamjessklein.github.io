// Pixel-art plant + badges for the profile explorations.
const PAL = {
  R: '#e07a4f', r: '#b85c34', P: '#cf6a40', p: '#a34f2b', S: '#6b4226', s: '#563419',
  o: '#e9c77e', O: '#c49a4c', G: '#4f8a36', L: '#8cc85a', l: '#5f9a3e',
  F: '#f28bb0', f: '#d9628f', y: '#f6d25a', Y: '#d9a82e', c: '#e8dfbf'
};
const POT = [
  '...SSSSSSSSSS...',
  '..RRRRRRRRRRRR..',
  '..rrrrrrrrrrrr..',
  '...PPPPPPPPPPp..',
  '...PPPPPPPPPPp..',
  '....PPPPPPPPp...',
  '....pppppppp....',
  '..cccccccccccc..'
];
const TOPS = [
  // 0 seed
  ['................', '................', '................', '................', '................', '................', '................', '................', '................', '......oooo......', '.....oooOOO.....'],
  // 1 sprout
  ['................', '................', '................', '................', '................', '................', '....lL....Ll....', '....lLL..LLl....', '.....LLGGLL.....', '.......GG.......', '.......GG.......'],
  // 2 seedling
  ['................', '................', '................', '.....LL..LL.....', '....lLLGGLLl....', '.......GG.......', '..lLL..GG.......', '.lLLLLGGG.......', '..lLL..GG..LLl..', '.......GGLLLLl..', '.......GG..LLl..'],
  // 3 bloom
  ['......fFFf......', '....fFFFFFFf....', '...FFFyyyyFFF...', '...FFFyYYyFFF...', '....fFFFFFFf....', '.......GG.......', '..lLL..GG.......', '.lLLLLGGG.......', '..lLL..GG..LLl..', '.......GGLLLLl..', '.......GG..LLl..']
];
function gridSVG(rows, px, cls) {
  let rects = '';
  rows.forEach((row, y) => [...row].forEach((ch, x) => { if (PAL[ch]) rects += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${PAL[ch]}"/>`; }));
  return `<svg class="${cls || ''}" viewBox="0 0 ${rows[0].length} ${rows.length}" width="${rows[0].length * px}" height="${rows.length * px}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}
function pixelPlant(stage, px = 10) {
  // plant top bobs, pot stays put
  return `<div class="pxplant" role="img" aria-label="${['A seed', 'A sprout', 'A seedling', 'A plant in bloom'][stage]} in a pot" style="width:${16 * px}px">
    <div class="pxbob" style="--px:${px}px">${gridSVG(TOPS[stage], px)}</div>${gridSVG(POT, px)}</div>`;
}
const BADGE_ART = {
  sprout: ['........', '.lL..Ll.', '.lLLLLl.', '...GG...', '...GG...', '..SSSS..', '.SSSSSS.', '........'],
  megaphone: ['......FF', '....FFFF', 'FFFFFFFF', 'FFFFFFFF', 'FFFFFFFF', '....FFFF', '..f...FF', '..f.....'],
  flag: ['G.......', 'GLLLLL..', 'GLLLLLL.', 'GLLLLL..', 'G.......', 'G.......', 'G.......', 'GG......'],
  heart: ['.FF..FF.', 'FFFFFFFF', 'FFFFFFFF', 'fFFFFFFf', '.fFFFFf.', '..fFFf..', '...ff...', '........'],
  seed: ['........', '...oo...', '..oooo..', '.oooOOo.', '.ooOOOo.', '..oOOo..', '...OO...', '........'],
  wrench: ['.....YY.', '....Y..Y', '.....YYY', '....YYY.', '...YYY..', '..YYY...', '.YYY....', 'YY......'],
  house: ['...RR...', '..RRRR..', '.RRRRRR.', 'RRRRRRRR', '.oo..oo.', '.oo..oo.', '.oooooo.', '........'],
  star: ['...yy...', '...yy...', 'yyyyyyyy', '.yyyyyy.', '..yyyy..', '.yy..yy.', 'yY....Yy', '........']
};
function badgeArt(name, px = 5) { return gridSVG(BADGE_ART[name], px); }

// Map markers: seed = waiting, sprout = in progress, flower = done
const MARKER_ART = {
  waiting: ['..........', '..........', '..........', '...oooo...', '..ooooOO..', '..oooOOO..', '...oOOO...', '..........', '.SSSSSSSS.', 'SSSSSSSSSS'],
  doing: ['..........', '..........', '.lL....Ll.', '.lLL..LLl.', '..LLGGLL..', '....GG....', '....GG....', '....GG....', '.SSSSSSSS.', 'SSSSSSSSSS'],
  done: ['...fFFf...', '..FFyyFF..', '..FFyYFF..', '...fFFf...', '....GG....', '.lL.GG....', '..LLGG.Ll.', '....GGLL..', '.SSSSSSSS.', 'SSSSSSSSSS'],
  me: ['....RR....', '...RRRR...', '..RRRRRR..', '.RRRRRRRR.', 'RRRRRRRRRR', '.oooooooo.', '.oo.oo.oo.', '.oo.oo.oo.', '.oooooooo.', '..........']
};
function markerArt(status, px = 3) { return gridSVG(MARKER_ART[status], px); }
