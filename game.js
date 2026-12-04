/* ─────────────────────────────────────────────────────────────────────────
   game.js  —  This House Has Rules · Engine + Pixel Renderer
   Visual style: Moonlit Pixel Diorama (480×270 internal canvas, nearest-
   neighbor upscale, locked palette, crisp pixels — visual-style.md §).
   No smooth shapes, no CSS gradients on canvas, no blur/glow filters.
   ───────────────────────────────────────────────────────────────────────── */
'use strict';

/* ══════════════════════════════════════════════════════════════════════════
   LOCKED PALETTE  (visual-style.md)
   ══════════════════════════════════════════════════════════════════════════ */
const C = {
  /* Sky / ink */
  ink:       '#0d1229',
  sky0:      '#11162f',
  sky1:      '#171e3b',
  sky2:      '#20294b',
  sky3:      '#293354',
  star:      '#aabbd3',
  starBright:'#d7e3dc',
  halo:      '#2e3d60',
  halo2:     '#263653',
  /* Moon */
  moon:      '#becabf',
  moonLight: '#dce4d2',
  moonShade: '#8c99ad',
  crater:    '#6e7b96',
  /* Ground / island */
  ground:    '#171d36',
  groundA:   '#1d2643',
  groundB:   '#263250',
  groundC:   '#303d5d',
  islandSide:'#242c47',
  islandSide2:'#303954',
  islandEdge:'#65718c',
  /* Walls / wood */
  wall:      '#47445f',
  wallLite:  '#56516d',
  wallShade: '#353951',
  wallLine:  '#3c405b',
  roofBase:  '#282f50',
  roof0:     '#313a5d',
  roof1:     '#3c476c',
  roof2:     '#485477',
  roof3:     '#535e80',
  roofEdge:  '#242b47',
  wood:      '#3a3b57',
  woodLite:  '#555571',
  door:      '#292e4d',
  doorLite:  '#414967',
  /* Vines / stone */
  vine0:     '#304750',
  vine1:     '#42605d',
  vine2:     '#63796c',
  stone0:    '#4e5974',
  stone1:    '#687590',
  stone2:    '#8a96a6',
  /* Ghost */
  ghostOutline:'#25334a',
  ghostShade:  '#84b7a5',
  ghost:       '#c5ead5',
  ghostHi:     '#e6f3df',
  eye:         '#171d35',
  /* Duck */
  duck:      '#bfcead',
  duckShade: '#80958d',
  /* Pumpkin */
  pumpkin0:  '#793e43',
  pumpkin1:  '#a84e39',
  pumpkin2:  '#c56845',
  /* Amber — ONLY on light-source objects */
  amber0:    '#a66e45',
  amber:     '#d69a54',
  amberHi:   '#f0c775',
  amberWhite:'#ffe0a0',
  spill:     '#5b4b5c',
  warmShadow:'#40394e',
  /* UI overlays */
  uiBg:      '#0d1229',
  uiBorder:  '#303d5d',
  uiText:    '#dce4d2',
  uiDim:     '#687590',
  uiAmber:   '#f0c775',
  uiSelected:'#535e80',
  uiHighlight:'#e6f3df',
  /* Parchment / rule card */
  parchment: '#d4c8a0',
  parchDark: '#a89060',
  inkColor:  '#1a1408',
  /* Spotlight overlay */
  overlay:   'rgba(13,18,41,0.82)',
};

/* ══════════════════════════════════════════════════════════════════════════
   CANVAS SETUP
   ══════════════════════════════════════════════════════════════════════════ */
const W = 480, H = 270;
let canvas, ctx, statusEl, liveEl;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ══════════════════════════════════════════════════════════════════════════
   PIXEL FONT  (3×5, same as prototype)
   ══════════════════════════════════════════════════════════════════════════ */
const FONT = {
  A:'010/101/111/101/101', B:'110/101/110/101/110', C:'011/100/100/100/011',
  D:'110/101/101/101/110', E:'111/100/110/100/111', F:'111/100/110/100/100',
  G:'011/100/101/101/011', H:'101/101/111/101/101', I:'111/010/010/010/111',
  J:'001/001/001/101/010', K:'101/101/110/101/101', L:'100/100/100/100/111',
  M:'101/111/111/101/101', N:'101/111/111/111/101', O:'010/101/101/101/010',
  P:'110/101/110/100/100', Q:'010/101/101/111/011', R:'110/101/110/101/101',
  S:'011/100/010/001/110', T:'111/010/010/010/010', U:'101/101/101/101/111',
  V:'101/101/101/101/010', W:'101/101/111/111/101', X:'101/101/010/101/101',
  Y:'101/101/010/010/010', Z:'111/001/010/100/111',
  '0':'111/101/101/101/111','1':'010/110/010/010/111','2':'110/001/010/100/111',
  '3':'110/001/010/001/110','4':'101/101/111/001/001','5':'111/100/110/001/110',
  '6':'011/100/110/101/010','7':'111/001/010/010/010','8':'010/101/010/101/010',
  '9':'010/101/011/001/110','-':'000/000/111/000/000',':':'000/010/000/010/000',
  '/':'001/001/010/100/100','.':'000/000/000/000/010','!':'010/010/010/000/010',
  '?':'110/001/010/000/010','+':'000/010/111/010/000',' ':'000/000/000/000/000',
  "'":"010/010/000/000/000",'_':'000/000/000/000/111',',':'000/000/000/010/100',
  '"':'101/101/000/000/000','(':'010/100/100/100/010',')':'010/001/001/001/010',
  ';':'000/010/000/010/100','=':'000/111/000/111/000','>':'100/010/001/010/100',
};

/* Map typographic characters to what the pixel font can draw; drop emoji. Never drops words. */
function normText(s) {
  return String(s)
    .replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\uFE0F\u200D]/gu, '')
    .replace(/\s+([")])/g, '$1')
    .replace(/[\u2014\u2013\u2212\u00B7]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/[\u201C\u201D]/g, '"').replace(/[\u2018\u2019]/g, "'")
    .replace(/\u00D7/g, 'x').replace(/\u2192/g, '>')
    .replace(/\s+/g, ' ').trim();
}
function textWidth(str, scale = 1) { return normText(str).length * 4 * scale - scale; }
/* Greedy word wrap. Every word is kept; a word wider than the line is hard-broken, never cut off. */
function wrapLines(str, maxW, scale = 1) {
  const maxC = Math.max(1, Math.floor((maxW + scale) / (4 * scale)));
  const out = [];
  let line = '';
  for (let word of normText(str).split(' ')) {
    while (word.length > maxC) {
      if (line) { out.push(line); line = ''; }
      out.push(word.slice(0, maxC));
      word = word.slice(maxC);
    }
    const t = line ? line + ' ' + word : word;
    if (t.length <= maxC) line = t;
    else { out.push(line); line = word; }
  }
  if (line) out.push(line);
  return out;
}

function pixelText(str, x, y, color, scale = 1) {
  let cx = Math.round(x);
  for (const ch of normText(str).toUpperCase()) {
    const rows = (FONT[ch] || FONT[' ']).split('/');
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 3; c++) {
        if (rows[r][c] === '1') rect(cx + c * scale, y + r * scale, scale, scale, color);
      }
    }
    cx += 4 * scale;
  }
  return cx - Math.round(x);
}

/* Wraps long text across multiple lines; returns final y */
function pixelTextWrap(str, x, y, maxWidth, color, scale = 1, lineGap = 2) {
  const charW = 4 * scale;
  const words = str.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (test.length * charW <= maxWidth) {
      line = test;
    } else {
      if (line) pixelText(line, x, cy, color, scale);
      cy += 5 * scale + lineGap;
      line = word;
    }
  }
  if (line) pixelText(line, x, cy, color, scale);
  return cy + 5 * scale;
}

/* ══════════════════════════════════════════════════════════════════════════
   PRIMITIVE DRAW HELPERS
   ══════════════════════════════════════════════════════════════════════════ */
function rect(x, y, w, h, color) {
  if (w <= 0 || h <= 0) return;
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h)));
}

function hline(x, y, w, color) { rect(x, y, w, 1, color); }
function vline(x, y, h, color) { rect(x, y, 1, h, color); }

function drawBorder(x, y, w, h, color) {
  hline(x, y, w, color);
  hline(x, y + h - 1, w, color);
  vline(x, y, h, color);
  vline(x + w - 1, y, h, color);
}

function bayer4(x, y) {
  const m = [[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
  return (m[(y+x*3)%4][(x+y)%4]+0.5)/16;
}

/* Dithered fill between two colors */
function dither(x, y, w, h, col0, col1, threshold = 0.5) {
  for (let yy = 0; yy < h; yy++) {
    for (let xx = 0; xx < w; xx++) {
      const color = bayer4(x + xx, y + yy) < threshold ? col0 : col1;
      rect(x + xx, y + yy, 1, 1, color);
    }
  }
}

/* Stepped sky gradient */
function buildSkyGradient() {
  const offscreen = document.createElement('canvas');
  offscreen.width = W; offscreen.height = H;
  const oc = offscreen.getContext('2d', { alpha: false });
  oc.imageSmoothingEnabled = false;
  const bands = [C.sky0, C.sky1, C.sky2, C.sky3];

  for (let y = 0; y < H; y++) {
    let level;
    if (y < 54)       level = 0.05 + (y / 54) * 0.70;
    else if (y < 128) level = 0.75 + ((y - 54) / 74) * 1.55;
    else              level = 2.30 - ((y - 128) / 56) * 1.70;
    const low = Math.floor(level), mix = level - low;
    for (let x = 0; x < W; x++) {
      const t = bayer4(x, y);
      const color = t < mix ? bands[Math.min(3, low + 1)] : bands[Math.min(3, low)];
      oc.fillStyle = color;
      oc.fillRect(x, y, 1, 1);
    }
  }
  /* Moon */
  const mx = 389, my = 36;
  for (let y = -20; y <= 20; y++) {
    const half = Math.floor(Math.sqrt(400 - y * y));
    const col = y < -8 ? C.moonLight : y < 8 ? C.moon : C.moonShade;
    oc.fillStyle = col;
    oc.fillRect(mx - half, my + y, half * 2 + 1, 1);
  }
  /* Moon halo */
  for (let y = -38; y <= 38; y++) {
    for (let x = -38; x <= 38; x++) {
      const d2 = x*x + y*y;
      if (d2 >= 25*25 && d2 <= 38*38) {
        const h = hashVal(x+40, y+40, 41);
        if (h > 0.56) {
          oc.fillStyle = h > 0.74 ? C.halo : C.halo2;
          oc.fillRect(mx + x, my + y, 1, 1);
        }
      }
    }
  }
  /* Stars */
  const stars = [
    [27,31,1],[68,22,1],[107,14,3],[145,40,1],[181,20,1],[226,12,1],[260,33,3],
    [302,14,1],[333,38,1],[41,58,3],[92,65,1],[166,48,1],[220,40,3],[289,55,1],
    [335,72,3],[428,60,1],[30,80,1],[457,75,1],[22,118,1],[450,100,1],
  ];
  for (const [x,y,size] of stars) {
    if (size === 3) {
      oc.fillStyle = C.star;
      oc.fillRect(x, y-2, 1, 5);
      oc.fillRect(x-2, y, 5, 1);
      oc.fillStyle = C.starBright;
      oc.fillRect(x, y, 1, 1);
    } else {
      oc.fillStyle = C.star;
      oc.fillRect(x, y, 1, 1);
    }
  }
  return offscreen;
}

function hashVal(a, b, seed = 0) {
  let n = (Math.imul((a*374761393)|0,668265263) ^ Math.imul((b*1274126177)|0,2246822519) ^ seed)|0;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

/* ══════════════════════════════════════════════════════════════════════════
   SCENE ELEMENTS  (all on the 480×270 pixel grid)
   ══════════════════════════════════════════════════════════════════════════ */

/* ── HOUSE (frontal 2D pixel sprite — door-scene composition) ─────────── */
function drawHouseExterior(time) {
  /* Ground strip */
  for (let x = 0; x < W; x++) {
    const n = hashVal(x, 999, 7);
    const col = n > 0.8 ? C.groundC : n > 0.55 ? C.groundB : n > 0.3 ? C.groundA : C.ground;
    rect(x, 200, 1, 70, col);
  }
  /* Cobblestone path */
  const path = [[220,218,20,8],[226,228,18,9],[222,239,22,8],[218,250,24,9]];
  for (const [px,py,pw,ph] of path) {
    rect(px, py, pw, ph, C.stone0);
    hline(px+1, py, pw-2, C.stone1);
    hline(px, py+ph-1, pw, C.groundA);
    vline(px+pw-1, py, ph, C.stone0);
  }
  /* Pumpkins */
  drawPumpkin(170, 205, 'smile');
  drawPumpkin(298, 208, 'spook');
  drawPumpkin(316, 204, 'wink');

  /* House silhouette */
  const hx = 120, hy = 60, hw = 240, hh = 148;
  /* Walls */
  rect(hx, hy + 40, hw, hh - 40, C.wall);
  /* Wall planks */
  for (let y = hy + 50; y < hy + hh; y += 12) {
    hline(hx+2, y, hw-4, C.wallLine);
  }
  /* Wall lite edge */
  hline(hx, hy+40, hw, C.wallLite);
  /* Side shading */
  vline(hx, hy+40, hh-40, C.wallShade);
  vline(hx+hw-1, hy+40, hh-40, C.wallShade);

  /* Porch overhang */
  rect(hx - 12, hy + 105, hw + 24, 6, C.roofBase);
  hline(hx-12, hy+104, hw+24, C.roof3);
  hline(hx-12, hy+111, hw+24, C.roofEdge);
  /* Porch columns */
  for (const cx of [hx+20, hx+hw-20]) {
    rect(cx-2, hy+68, 4, 38, C.woodLite);
    vline(cx-2, hy+68, 38, C.wood);
  }
  /* Porch steps */
  rect(hx+70, hy+hh-8, hw-140, 8, C.stone0);
  rect(hx+80, hy+hh, hw-160, 6, C.stone0);
  hline(hx+70, hy+hh-9, hw-140, C.stone1);
  hline(hx+80, hy+hh-1, hw-160, C.stone1);

  /* Roof — uneven pitch (left higher) */
  const rx0 = hx - 8, rx1 = hx + hw + 8, ridgeX = Math.round((rx0+rx1)/2) - 10;
  /* Left slope */
  for (let y = 0; y <= 46; y++) {
    const t = y / 46;
    const lx = Math.round(rx0 + t * (ridgeX - rx0));
    const rr = ridgeX;
    const roofY = hy + 38 - Math.round((1-t) * 38);
    const col = y < 15 ? C.roofBase : y < 30 ? C.roof1 : C.roof2;
    hline(lx, roofY, rr - lx + 1, col);
    if (y % 7 === 0) hline(lx, roofY, rr - lx + 1, C.roofEdge);
  }
  /* Right slope */
  for (let y = 0; y <= 46; y++) {
    const t = y / 46;
    const roofY = hy + 38 - Math.round((1-t) * 34);
    const lx = ridgeX;
    const rr = Math.round(rx1 - t * (rx1 - ridgeX));
    const col = y < 15 ? C.roofBase : y < 30 ? C.roof0 : C.roof1;
    hline(lx, roofY, rr - lx + 1, col);
    if (y % 7 === 0) hline(lx, roofY, rr - lx + 1, C.roofEdge);
  }
  /* Ridge line */
  rect(ridgeX-2, hy+1, 4, 37, C.roof3);
  /* Roof edge trim */
  hline(rx0, hy+38, rx1-rx0, C.roof3);

  /* Chimney */
  rect(ridgeX + 30, hy - 18, 22, 30, C.wallShade);
  rect(ridgeX + 28, hy - 20, 26, 6, C.stone0);
  hline(ridgeX+28, hy-21, 26, C.stone1);
  /* Chimney smoke ghost */
  if (!reduceMotion) {
    const phase = (time * 0.4) % 1;
    const sy = hy - 26 - Math.round(phase * 12);
    const alpha = 1 - phase;
    if (alpha > 0.3) drawMiniGhost(ridgeX + 40, sy, Math.round(time * 3));
  }

  /* Windows (amber glow) */
  const winTime = Math.sin(time * 1.2) * 0.5 + 0.5;
  const winCol = winTime > 0.3 ? C.amber : C.amberHi;
  /* Left window */
  drawWindow(hx + 42, hy + 55, winCol);
  /* Right window */
  drawWindow(hx + hw - 58, hy + 55, winCol);
  /* Gable window */
  drawWindow(hx + hw/2 - 12, hy + 12, winCol);

  /* Door */
  const doorX = hx + Math.round(hw/2) - 16;
  rect(doorX, hy + 67, 32, 42, C.door);
  rect(doorX+2, hy+69, 28, 40, C.wood);
  /* Door panels */
  rect(doorX+4, hy+71, 24, 16, C.wallShade);
  rect(doorX+4, hy+90, 24, 16, C.wallShade);
  hline(doorX+2, hy+88, 28, C.door);
  /* Door knob */
  rect(doorX+22, hy+85, 3, 3, C.stone1);
  rect(doorX+23, hy+85, 1, 1, C.stone2);
  /* Wreath */
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const wx = Math.round(doorX + 16 + Math.cos(a) * 5);
    const wy = Math.round(hy + 58 + Math.sin(a) * 5);
    rect(wx, wy, 2, 2, C.vine1);
  }
  rect(doorX+15, hy+57, 2, 2, C.pumpkin2);

  /* Vines */
  for (let y = hy+40; y < hy+100; y += 4) {
    const off = Math.round(Math.sin(y * 0.3) * 2);
    rect(hx + off, y, 2, 3, y % 8 < 4 ? C.vine1 : C.vine0);
    rect(hx+hw-2+off, y, 2, 3, y % 8 < 4 ? C.vine0 : C.vine1);
  }

  /* Ground spill from windows */
  for (let i = 0; i < 12; i++) {
    const spx = hx + 42 - 6 + i * 2;
    if (hashVal(spx, 888, 3) > 0.5) rect(spx, 202+Math.floor(i/4), 2, 1, C.warmShadow);
  }
}

function drawWindow(x, y, glowCol) {
  rect(x-2, y-2, 28, 22, C.spill);
  rect(x, y, 24, 18, glowCol);
  /* Cross */
  vline(x+11, y, 18, C.door);
  hline(x, y+8, 24, C.door);
  /* Highlight pixel */
  rect(x+2, y+1, 2, 1, C.amberWhite);
}

function drawPumpkin(cx, foot, mood) {
  const profile = [4,8,11,13,13,13,12,10,8,5];
  for (let r = 0; r < profile.length; r++) {
    const w = profile[r], px = cx - Math.floor(w/2), py = foot - profile.length + r;
    rect(px-1, py, w+2, 1, C.pumpkin0);
    rect(px, py, w, 1, r < 2 ? C.pumpkin2 : C.pumpkin1);
    for (let c = 0; c < w; c++) {
      const abs = (px+c) - cx;
      if (Math.abs(abs) === 4 || (abs === 0 && r > 2)) rect(px+c, py, 1, 1, C.pumpkin2);
      if ((abs === -2 || abs === 3) && r > 1) rect(px+c, py, 1, 1, C.pumpkin0);
    }
  }
  /* Stem */
  rect(cx-1, foot-11, 3, 2, C.vine0);
  rect(cx, foot-12, 1, 2, C.vine1);
  /* Face */
  const eyeCol = mood === 'wink' ? C.amberHi : C.amberWhite;
  if (mood === 'smile') {
    rect(cx-4, foot-7, 2, 2, eyeCol); rect(cx+2, foot-7, 2, 2, eyeCol);
    rect(cx-4, foot-3, 2, 1, C.amber); rect(cx-2, foot-2, 4, 1, C.amberHi); rect(cx+2, foot-3, 2, 1, C.amber);
  } else if (mood === 'spook') {
    rect(cx-5, foot-7, 3, 1, eyeCol); rect(cx-4, foot-6, 2, 1, C.amber);
    rect(cx+2, foot-7, 3, 1, eyeCol); rect(cx+3, foot-6, 2, 1, C.amber);
    rect(cx-3, foot-3, 2, 2, C.amberHi); rect(cx, foot-4, 2, 2, C.amberHi); rect(cx+3, foot-3, 2, 2, C.amberHi);
  } else {
    rect(cx-4, foot-7, 2, 1, C.amberHi); rect(cx+2, foot-7, 2, 2, eyeCol);
    rect(cx-1, foot-4, 3, 2, C.amber);
  }
}

function drawMiniGhost(cx, foot, phase) {
  const y = foot - 8;
  const row = [3,5,7,8,8,8,6,4];
  for (let r = 0; r < row.length; r++) {
    const w = row[r], px = cx - Math.floor(w/2);
    rect(px-1, y+r, w+2, 1, C.ghostOutline);
    rect(px, y+r, w, 1, r < 2 ? C.ghostHi : C.ghostShade);
  }
  rect(cx-2, y+3, 1, 1, C.eye); rect(cx+1, y+3, 1, 1, C.eye);
  if (phase % 2 === 0) rect(cx+3, y+5, 1, 1, C.ghostHi);
}

/* ── GHOST (player character) ─────────────────────────────────────────── */
/* expression: 'normal' | 'smug' | 'frozen' | 'focused' | 'gleeful' */
function drawGhost(cx, foot, bob, expression = 'normal', costume = 'plain') {
  const y = foot - 19 + bob;
  if (costume === 'wizard-hat-cape') drawCape(cx, y);
  const profile = [6,10,14,16,18,19,20,20,20,20,20,20,20,20,18,16,18,15,10,5];
  for (let r = 0; r < profile.length; r++) {
    const w = profile[r], px = cx - Math.floor(w/2), yy = y + r;
    rect(px-1, yy, w+2, 1, C.ghostOutline);
    rect(px, yy, w, 1, r < 3 ? C.ghostHi : C.ghost);
    if (r > 5 && r < 16) {
      rect(px+3, yy, 1, 1, C.ghostShade);
      if (r % 4 === 0) rect(px+9, yy, 1, 1, C.ghostHi);
      rect(px+w-4, yy, 1, 1, C.ghostShade);
    }
  }
  /* Wavy hem */
  rect(cx-8, y+17, 3, 1, C.ghostShade);
  rect(cx-2, y+18, 4, 1, C.ghostShade);
  rect(cx+6, y+17, 3, 1, C.ghostShade);

  /* Eyes by expression */
  switch (expression) {
    case 'smug':
      rect(cx-6, y+7, 3, 1, C.eye); rect(cx+3, y+7, 3, 1, C.eye);
      rect(cx-5, y+8, 1, 1, C.ghostHi); rect(cx+4, y+8, 1, 1, C.ghostHi);
      rect(cx-2, y+11, 5, 1, C.eye); rect(cx-2, y+12, 1, 1, C.eye); rect(cx+2, y+12, 1, 1, C.eye);
      break;
    case 'frozen':
      /* Wide eyes */
      rect(cx-7, y+6, 4, 4, C.ghostHi); rect(cx-6, y+7, 2, 2, C.eye);
      rect(cx+3, y+6, 4, 4, C.ghostHi); rect(cx+4, y+7, 2, 2, C.eye);
      rect(cx-2, y+12, 4, 2, C.eye);
      break;
    case 'focused':
      /* Determined brow */
      hline(cx-7, y+6, 4, C.eye); hline(cx+3, y+6, 4, C.eye);
      rect(cx-5, y+8, 2, 2, C.eye); rect(cx+3, y+8, 2, 2, C.eye);
      rect(cx-1, y+11, 3, 1, C.eye);
      break;
    case 'gleeful':
      /* ^^ eyes */
      rect(cx-7, y+8, 4, 2, C.eye); rect(cx-6, y+7, 2, 1, C.eye);
      rect(cx+3, y+8, 4, 2, C.eye); rect(cx+4, y+7, 2, 1, C.eye);
      rect(cx-3, y+11, 7, 2, C.eye); rect(cx-3, y+10, 1, 1, C.eye); rect(cx+3, y+10, 1, 1, C.eye);
      break;
    default:
      rect(cx-6, y+7, 2, 2, C.eye); rect(cx+4, y+7, 2, 2, C.eye);
      rect(cx-2, y+11, 1, 1, C.eye); rect(cx-1, y+12, 2, 1, C.eye); rect(cx+1, y+11, 1, 1, C.eye);
  }

  /* Rosy cheeks */
  rect(cx-8, y+10, 2, 1, C.ghostShade);
  rect(cx+6, y+10, 2, 1, C.ghostShade);
  /* Highlight */
  rect(cx-12, y+9, 1, 1, C.ghostHi);

  /* Duck companion */
  const duckBob = reduceMotion ? 0 : Math.round(Math.sin(gState.time * 3.1 + 1.1));
  const dx = cx + 14, dy = y + 12 + duckBob;
  rect(dx-3, dy+1, 7, 3, C.ghostOutline);
  rect(dx-2, dy, 5, 3, C.duck);
  rect(dx+1, dy-2, 3, 3, C.duck);
  rect(dx+3, dy-1, 2, 1, C.amber0);
  rect(dx-2, dy+3, 2, 1, C.duckShade);
  rect(dx+1, dy+2, 2, 1, C.ghostHi);
  rect(dx+2, dy-1, 1, 1, C.eye);

  /* Costume: wizard hat (L2 chapter marker) */
  if (costume === 'wizard-hat' || costume === 'wizard-hat-cape') {
    drawWizardHat(cx, y);
  }
  if (costume === 'wizard-hat-cape') drawCollar(cx, y);
}

/* ── CAPE + TALL COLLAR (L3 costume — chapter marker only) ─────────────── */
function drawCape(cx, y) {
  for (let r = 5; r < 20; r++) {
    const hw = 12 + Math.floor((r - 5) * 0.45);
    rect(cx - hw, y + r, hw * 2 + 1, 1, r < 10 ? C.roofBase : C.roof0);
    rect(cx - hw, y + r, 1, 1, C.roofEdge);
    rect(cx + hw, y + r, 1, 1, C.roofEdge);
  }
  for (let x = -17; x <= 17; x += 4) rect(cx + x, y + 19, 2, 1, C.roofEdge);
}
function drawCollar(cx, y) {
  for (const side of [-1, 1]) {
    for (let r = 0; r < 7; r++) {
      const x = cx + side * (11 + (r < 3 ? 1 : 0));
      rect(x - (side < 0 ? 1 : 0), y + 2 + r, 2, 1, r < 2 ? C.roof3 : C.roof2);
    }
    rect(cx + side * 11 - (side < 0 ? 1 : 0), y + 9, 2, 1, C.roofEdge);
  }
}

/* ── WIZARD HAT (L2 costume — crooked, on the ghost's head) ───────────── */
function drawWizardHat(cx, brimY) {
  /* Brim — wide flat band */
  rect(cx - 6, brimY - 1, 12, 2, C.roofBase);
  hline(cx - 6, brimY - 2, 12, C.roof2);
  hline(cx - 6, brimY, 12, C.roofEdge);

  /* Cone — tapering upward, tip leans right (crooked) */
  const segs = [
    { y:  -3, w: 10, col: C.roof0, shift: 0 },
    { y:  -6, w:  8, col: C.roof1, shift: 1 },
    { y:  -9, w:  6, col: C.roof1, shift: 2 },
    { y: -12, w:  4, col: C.roof2, shift: 3 },
    { y: -15, w:  2, col: C.roof3, shift: 4 },
  ];
  for (const s of segs) {
    const x = cx - Math.floor(s.w / 2) + s.shift;
    const yy = brimY + s.y;
    rect(x, yy, s.w, 3, s.col);
    /* Left / right outline */
    rect(x - 1, yy, 1, 3, C.roofEdge);
    rect(x + s.w, yy, 1, 3, C.roofEdge);
  }
  /* Crooked tip */
  rect(cx + 5, brimY - 17, 1, 1, C.roof3);

  /* Star sparkle on hat body */
  rect(cx, brimY - 8, 1, 1, C.amberHi);
  rect(cx - 1, brimY - 7, 3, 1, C.amberHi);
  rect(cx, brimY - 6, 1, 1, C.amberHi);
}

/* ── STORM CLOUD (Chaos meter visual) ─────────────────────────────────── */
function drawStormCloud(cx, cy, chaosVal) {
  const band = getChaosLabel(chaosVal);
  const w = 40 + Math.round(chaosVal * 0.35);
  const h = 10 + Math.round(chaosVal * 0.1);
  const alpha = 0.15 + chaosVal * 0.007;
  const cols = [C.sky2, C.sky3, C.halo, C.halo2];
  /* Stepped cloud blobs */
  const blobs = [
    [cx - w*0.28, cy + 2, w*0.55, h*0.75],
    [cx + w*0.10, cy,     w*0.60, h*0.85],
    [cx - w*0.05, cy + 1, w*0.50, h],
  ];
  for (const [bx, by, bw, bh] of blobs) {
    for (let yy = 0; yy < bh; yy++) {
      for (let xx = 0; xx < bw; xx++) {
        if (hashVal(Math.round(bx)+xx, Math.round(by)+yy, 23) > 0.38) {
          const idx = yy < bh*0.5 ? 1 : 2;
          rect(Math.round(bx)+xx, Math.round(by)+yy, 1, 1, cols[idx]);
        }
      }
    }
  }
  /* Rain at chaos >= 40 */
  if (chaosVal >= 40) {
    for (let i = 0; i < 8; i++) {
      const rx = cx - w/2 + i * (w/8) + Math.round(hashVal(i,777,1)*4);
      const ry = cy + h + Math.round(gState.time * 8 + i * 3) % 12;
      vline(Math.round(rx), Math.round(ry), 4, C.ghostShade);
    }
  }
  /* Lightning at chaos >= 81 */
  if (chaosVal >= 81 && Math.sin(gState.time * 7) > 0.6) {
    const lx = cx + 4;
    hline(lx, cy+h,   4, C.amberWhite);
    hline(lx-2, cy+h+2, 4, C.amberWhite);
    hline(lx-4, cy+h+4, 4, C.amberHi);
  }
}

/* ── DAWN SKY BAND (Ship meter visual) ────────────────────────────────── */
function drawDawnBand(shipVal) {
  if (shipVal < 5) return;
  const bandH = Math.round(shipVal * 0.35);
  const horizY = H - 72;
  /* Graduated dawn layers from horizon up */
  for (let y = 0; y < bandH; y++) {
    const t = 1 - y / bandH;
    const col = t > 0.7 ? C.amberWhite : t > 0.45 ? C.amber0 : C.warmShadow;
    const density = 0.3 + t * 0.55;
    for (let x = 0; x < W; x++) {
      if (hashVal(x, horizY - y, 55) < density) {
        rect(x, horizY - y, 1, 1, col);
      }
    }
  }
}

/* ── TEXT + GLYPH HELPERS (presentation layer; no story text here) ─────── */
/* Glyph squares: shape differs per glyph so nothing rides on colour alone. */
function drawGlyph(g, x, y) {
  const S = 6;
  if (g === '🎃') {
    rect(x, y + 1, S, S - 1, C.pumpkin2);
    drawBorder(x, y + 1, S, S - 1, C.pumpkin0);
    rect(x + 2, y, 2, 1, C.vine1);
    return;
  }
  const fill = g === '🟩' ? C.vine2 : g === '🟨' ? C.duck : C.pumpkin0;
  rect(x, y, S, S, fill);
  drawBorder(x, y, S, S, C.moonShade);
  if (g === '🟨') { rect(x + 2, y + 2, 2, 2, C.duckShade); }
  if (g === '🟥') { for (let i = 1; i < S - 1; i++) { rect(x + i, y + i, 1, 1, C.moonShade); rect(x + S - 1 - i, y + i, 1, 1, C.moonShade); } }
}

/* One button look for every CONTINUE-type button. Returns its rect. */
function drawButton(label, cxMid, y) {
  const w = 80, h = 12, x = Math.round(cxMid - w / 2);
  rect(x, y, w, h, C.sky1);
  drawBorder(x, y, w, h, C.ghostHi);
  const tw = textWidth(label);
  pixelText(label, x + Math.round((w - tw) / 2), y + 3, C.moonLight, 1);
  return { x, y, w, h };
}

/* Draw wrapped lines, return the y after the last line. */
function drawLines(lines, x, y, color, scale = 1, lead = 3) {
  for (const l of lines) { pixelText(l, x, y, color, scale); y += 5 * scale + lead; }
  return y;
}

/* ── CORKBOARD (folded: ID + registered short face; full text lives in the spotlight card) ── */
function drawCorkboard(houseFile, markRuleId, currentSourceLevel, opts = {}) {
  const ui = CONTENT.ui;
  const only = opts.only || null;
  const bx = 2, by = 26, bw = 88, inner = bw - 12;
  const rules = houseFile.filter(r => !r.patch && (only
    ? only.includes(r.id)
    : (!currentSourceLevel || !r.sourceLevel || r.sourceLevel === currentSourceLevel)));
  const patches = houseFile.filter(r => r.patch);

  const faces = rules.map(r => (r.gist ? wrapLines(r.gist, inner) : wrapLines(ui.boardReadHint, inner)));
  const ruleH = faces.map(f => 11 + f.length * 8);
  const patchLines = patches.map(p => wrapLines(p.name || '', inner));
  const patchH = patchLines.map(l => 6 + l.length * 8);
  const bh = 14 + ruleH.reduce((a, h) => a + h + 4, 0) + patchH.reduce((a, h) => a + h + 4, 0) + 2;

  rect(bx, by, bw, bh, C.wood);
  for (let y = by; y < by + bh; y += 3) hline(bx + 1, y, bw - 2, hashVal(y, 0, 9) > 0.5 ? C.woodLite : C.wood);
  drawBorder(bx, by, bw, bh, C.roofEdge);
  pixelText(ui.boardTitle, bx + 4, by + 3, C.parchment, 1);

  const cards = [];
  let cy = by + 13;
  rules.forEach((rule, i) => {
    const marked = rule.id === markRuleId;
    const h = ruleH[i];
    rect(bx + 4, cy, bw - 8, h, marked ? C.amberHi : C.parchment);
    drawBorder(bx + 4, cy, bw - 8, h, marked ? C.amber : C.parchDark);
    pixelText(rule.id, bx + 7, cy + 3, marked ? C.ink : C.pumpkin0, 1);
    drawLines(faces[i], bx + 7, cy + 11, C.inkColor, 1, 3);
    cards.push({ ruleId: rule.id, x: bx + 4, y: cy, w: bw - 8, h });
    cy += h + 4;
  });
  patches.forEach((p, i) => {
    const h = patchH[i];
    rect(bx + 4, cy, bw - 8, h, C.ghostShade);
    drawBorder(bx + 4, cy, bw - 8, h, C.ghostOutline);
    drawLines(patchLines[i], bx + 7, cy + 3, C.ink, 1, 3);
    cy += h + 4;
  });
  return cards;
}

/* ── NIGHT PROGRESS STRIP (top) — clock with standing CHAOS / SHIP totals ── */
function drawProgressStrip(levelIndex, clock, st) {
  rect(0, 0, W, 18, C.sky0);
  hline(0, 18, W, C.groundC);
  const dotCount = 6, startX = 100, stride = 28;
  for (let i = 0; i < dotCount; i++) {
    const dx = startX + i * stride, dy = 9;
    const active = i === levelIndex, done = i < levelIndex, big = i === 5;
    const sz = big ? 6 : 4;
    rect(dx - sz/2, dy - sz/2, sz, sz, done ? C.stone1 : active ? C.ghostHi : C.sky2);
    drawBorder(dx - sz/2, dy - sz/2, sz, sz, done ? C.stone2 : active ? C.moon : C.groundB);
    if (active) rect(dx-1, dy-1, 2, 2, C.amberWhite);
  }
  pixelText(clock, W - 36, 7, C.amberHi, 1);
  if (st) {
    const m = 'CHAOS ' + st.chaos + '  SHIP ' + st.ship;
    pixelText(m, W - 36 - 8 - textWidth(m), 7, C.moonLight, 1);
  }
  pixelText('THIS HOUSE', 4, 3, C.ghostShade, 1);
  pixelText('HAS RULES', 4, 10, C.star, 1);
}

/* ── TRICK LIST (bottom): one line per trick; subtitle + hint only for the focused one ── */
const TRICK_PANEL = { top: 184, rowY: 195, rowH: 12, step: 13, x: 6, w: W - 12 };
function drawTrickRow(tricks, selectedId, hoverId, hint) {
  const T = TRICK_PANEL;
  rect(0, T.top, W, H - T.top, C.sky0);
  hline(0, T.top, W, C.groundC);
  pixelText(CONTENT.ui.pickTitle, T.x + 2, T.top + 3, C.moonShade, 1);
  tricks.forEach((t, i) => {
    const y = T.rowY + i * T.step;
    const sel = selectedId === t.id, hov = hoverId === t.id;
    rect(T.x, y, T.w, T.rowH, sel ? C.uiSelected : hov ? C.sky2 : C.sky1);
    drawBorder(T.x, y, T.w, T.rowH, sel ? C.amber : hov ? C.ghostHi : C.groundC);
    drawGlyph(t.glyph, T.x + 4, y + 3);
    pixelText(String(i + 1), T.x + 14, y + 3, sel ? C.amberWhite : C.star, 1);
    pixelText(t.label, T.x + 22, y + 3, sel ? C.moonLight : C.uiText, 1);
  });
  const focus = tricks.find(t => t.id === (hoverId || selectedId));
  if (focus) drawLines(wrapLines(focus.sub, W - 16).slice(0, 2), 8, T.rowY + 4 * T.step + 1, C.star, 1, 2);
  const hw = textWidth(hint);
  pixelText(hint, Math.round((W - hw) / 2), H - 8, C.moonShade, 1);
}

/* ── RULE CARD (spotlight / preview) — the one place a rule's full text is shown ── */
function drawRuleCard(rule, o = {}) {
  const cw = o.cw || 360;
  const cx = o.x !== undefined ? o.x : Math.round((W - cw) / 2);
  const lines = wrapLines(rule.text, cw - 12);
  const ch = 21 + lines.length * 8 + 6 + (o.button ? 18 : 0);
  const cy = o.cy !== undefined ? o.cy : Math.max(22, Math.round((H - ch) / 2) - 10);
  rect(cx, cy, cw, ch, C.parchment);
  drawBorder(cx, cy, cw, ch, C.amber);
  hline(cx + 1, cy + 1, cw - 2, C.amberHi);
  hline(cx + 1, cy + ch - 2, cw - 2, C.parchDark);
  rect(cx + cw/2 - 2, cy - 3, 4, 4, C.pumpkin1);
  rect(cx + cw/2 - 1, cy - 2, 2, 2, C.pumpkin2);
  pixelText(rule.id, cx + 6, cy + 5, C.pumpkin0, 2);
  hline(cx + 4, cy + 16, cw - 8, C.parchDark);
  drawLines(lines, cx + 6, cy + 21, C.inkColor, 1, 3);
  let btn = null;
  if (o.button) btn = drawButton(o.button, cx + cw / 2, cy + ch - 18);
  return { cx, cy, cw, ch, btn };
}

function drawSpotlight(rule, label) {
  ctx.fillStyle = C.overlay;
  ctx.fillRect(0, 0, W, H);
  return drawRuleCard(rule, { button: label || CONTENT.ui.continueLabel });
}

/* ── OUTCOME BEAT — panel sizes to its content ─────────────────────────── */
function drawOutcome(level, outcome) {
  const ui = CONTENT.ui;
  ctx.fillStyle = 'rgba(13,18,41,0.72)';
  ctx.fillRect(0, 0, W, H);
  const cw = 400, cx = Math.round((W - cw) / 2), inner = cw - 12;
  const blocks = [];
  if (level.task) blocks.push({ title: ui.jobTitle, lines: wrapLines(level.task, inner), col: C.star });
  blocks.push({ title: ui.happenedTitle, lines: wrapLines(outcome.consequence, inner), col: C.uiText });
  blocks.push({ title: null, lines: wrapLines(outcome.explanation, inner), col: C.star });
  let ch = 6;
  for (const b of blocks) ch += (b.title ? 9 : 0) + b.lines.length * 8 + 4;
  ch += 10;                                  /* effects row */
  if (level.omen) ch += 9;
  ch += 18 + 4;                              /* button */
  const cy = Math.max(4, Math.round((H - ch) / 2));
  rect(cx, cy, cw, ch, C.sky1);
  drawBorder(cx, cy, cw, ch, C.groundC);
  let ty = cy + 5;
  for (const b of blocks) {
    if (b.title) { pixelText(b.title, cx + 6, ty, C.amber, 1); ty += 9; }
    ty = drawLines(b.lines, cx + 6, ty, b.col, 1, 3) + 4;
  }
  const e = outcome.effects;
  const chaosD = e.chaos || 0, shipD = e.ship || 0;
  pixelText('CHAOS ' + (chaosD >= 0 ? '+' : '') + chaosD, cx + 6, ty, chaosD > 0 ? C.pumpkin2 : C.ghostShade, 1);
  pixelText('SHIP ' + (shipD >= 0 ? '+' : '') + shipD, cx + 100, ty, shipD > 0 ? C.ghostHi : C.moonShade, 1);
  ty += 10;
  if (level.omen) { pixelText(level.omen, cx + 6, ty, C.moonShade, 1); ty += 9; }
  const btn = drawButton(ui.continueLabel, cx + cw / 2, cy + ch - 18);
  return { cx, cy, cw, ch, btn };
}

/* ── COMBINATION PREVIEW (L3) — two posted rules, side by side, one harmless joke ── */
function drawCombo(combo, rules) {
  const ui = CONTENT.ui;
  const px = 96, pw = W - px - 6, cw = 180;
  const cardLines = rules.map(r => wrapLines(r.text, cw - 12));
  const cardH = 21 + Math.max(...cardLines.map(l => l.length)) * 8 + 6;
  const joke = wrapLines(combo.line, pw - 12);
  const ph = 5 + 9 + cardH + 6 + joke.length * 8 + 6 + 18 + 4;
  const py = 28;
  rect(px, py, pw, ph, C.sky1);
  drawBorder(px, py, pw, ph, C.groundC);
  pixelText(ui.comboTitle, px + 6, py + 5, C.amber, 1);
  const cy = py + 14;
  rules.forEach((r, i) => {
    const x = px + 6 + i * (cw + 10);
    rect(x, cy, cw, cardH, C.parchment);
    drawBorder(x, cy, cw, cardH, C.amber);
    pixelText(r.id, x + 6, cy + 5, C.pumpkin0, 2);
    hline(x + 4, cy + 16, cw - 8, C.parchDark);
    drawLines(cardLines[i], x + 6, cy + 21, C.inkColor, 1, 3);
  });
  pixelText('+', px + 6 + cw + 3, cy + Math.round(cardH / 2) - 2, C.moonLight, 1);
  const ty = drawLines(joke, px + 6, cy + cardH + 6, C.uiText, 1, 3);
  const btn = drawButton(ui.continueLabel, px + pw / 2, py + ph - 18);
  return { btn };
}

/* ── AMENDMENT BEAT — analysis line + player-facing name only (no card face, no IDs) ── */
function drawAmendment(am) {
  const ui = CONTENT.ui;
  rect(0, 0, W, H, C.sky0);
  rect(0, 160, W, 110, C.groundA);
  rect(0, 30, W, 130, C.wall);
  rect(190, 120, 100, 80, C.wallShade);
  rect(200, 130, 80, 70, C.ink);
  for (let fy = 0; fy < 30; fy++) {
    for (let fx = 0; fx < 40; fx++) {
      const t = (gState.time * 2 + fx * 0.3 + fy * 0.5) % 1;
      if (hashVal(fx, fy + Math.round(gState.time*4), 88) > 0.55) {
        rect(210+fx, 170+fy - Math.round(t*6), 1, 1, t > 0.6 ? C.amberWhite : t > 0.3 ? C.amber : C.amber0);
      }
    }
  }
  rect(170, 100, 140, 20, C.wood);
  rect(175, 82, 130, 18, C.parchment);
  drawBorder(175, 82, 130, 18, C.parchDark);
  pixelText('THE RULES', 185, 85, C.ink, 1);
  pixelText('BOOK', 205, 92, C.parchDark, 1);

  const pw = W - 40, inner = pw - 8;
  const lines = wrapLines(am.analysisLine, inner);
  let ph = 4 + 9 + 9 + lines.length * 8 + 4;
  const ulines = am.underlined ? wrapLines(am.underlined.text, inner - 8) : null;
  if (ulines) ph += 6 + ulines.length * 8 + 2 * (am.underlined.times) + 2;
  let tag = null;
  if (am.patch) { tag = am.patch.playerName ? wrapLines(am.patch.playerName, inner - 8) : []; ph += 6 + 6 + tag.length * 8 + 2; }
  else if (!am.silent) ph += 4 + wrapLines(ui.noPatchLine, inner).length * 8;
  const px = 20, py = 14;
  rect(px, py, pw, ph, C.sky1);
  drawBorder(px, py, pw, ph, C.groundC);
  pixelText(ui.amendmentTitle, px + 4, py + 4, C.amber, 1);
  hline(px + 2, py + 12, pw - 4, C.groundB);
  pixelText(ui.amendmentLead, px + 4, py + 15, C.moonShade, 1);
  let ty = drawLines(lines, px + 4, py + 24, C.uiText, 1, 3);
  if (ulines) {
    ty += 3;
    const w = Math.max(...ulines.map(l => textWidth(l))) + 8;
    const bh = ulines.length * 8 + 2 * am.underlined.times + 2;
    rect(px + 4, ty, w, bh, C.parchment);
    drawBorder(px + 4, ty, w, bh, C.parchDark);
    let uy = ty + 2;
    for (const l of ulines) {
      pixelText(l, px + 8, uy, C.inkColor, 1);
      uy += 7;
      const lw = textWidth(l);
      for (let k = 0; k < am.underlined.times; k++) { hline(px + 8, uy, lw, C.pumpkin0); uy += 2; }
      uy += 1;
    }
    ty += bh + 3;
  }
  if (am.patch) {
    ty += 3;
    const w = Math.max(60, ...tag.map(l => textWidth(l))) + 10;
    const bh = 6 + tag.length * 8 + 2;
    rect(px + 4, ty, w, bh, C.parchment);
    drawBorder(px + 4, ty, w, bh, C.amber);
    drawLines(tag, px + 9, ty + 4, C.pumpkin0, 1, 3);
  } else if (!am.silent) {
    drawLines(wrapLines(ui.noPatchLine, inner), px + 4, ty + 4, C.moonShade, 1, 3);
  }
  return drawButton(ui.continueLabel, W / 2, H - 20);
}

/* ── INTRO SCREEN ──────────────────────────────────────────────────────── */
function drawIntro(phase, time) {
  /* Re-use the house scene */
  drawHouseExterior(time);

  /* Title card */
  const tcx = 60, tcy = 30, tcw = 360, tch = 110;
  rect(tcx, tcy, tcw, tch, 'rgba(13,18,41,0.85)');
  // CSS rgba not valid for fillStyle in some codepaths — use pre-blended:
  ctx.fillStyle = C.sky0;
  ctx.globalAlpha = 0.85;
  ctx.fillRect(tcx, tcy, tcw, tch);
  ctx.globalAlpha = 1.0;
  drawBorder(tcx, tcy, tcw, tch, C.groundC);

  pixelText('THIS HOUSE HAS RULES', tcx+20, tcy+10, C.moonLight, 2);
  hline(tcx+4, tcy+22, tcw-8, C.groundC);
  pixelText('it is halloween.', tcx+8, tcy+28, C.star, 1);
  pixelText('it is also release night.', tcx+8, tcy+36, C.star, 1);
  hline(tcx+4, tcy+46, tcw-8, C.groundC);

  if (phase >= 1) {
    pixelText('The rules are already written.', tcx+8, tcy+52, C.ghostHi, 1);
    pixelText('Find what they forgot.', tcx+8, tcy+60, C.ghostShade, 1);
  }

  if (phase >= 2) {
    /* Start button */
    const btnW = 160, btnH = 16;
    const btnX = tcx + tcw/2 - btnW/2;
    const btnY = tcy + tch - btnH - 8;
    rect(btnX, btnY, btnW, btnH, C.sky1);
    drawBorder(btnX, btnY, btnW, btnH, C.ghostHi);
    pixelText('KNOCK ON THE FIRST DOOR', btnX+8, btnY+5, C.moonLight, 1);
  }
}

/* ── LEVEL DOOR SCREEN — door title, one-line blurb, folded board, one-line tricks, one hint ── */
const GHOST_FOOT = 172;
function drawDoorScreen(level, houseFile, state, view) {
  const bob = reduceMotion ? 0 : Math.round(Math.sin(gState.time * 2.15) * 1.1);
  drawHouseExterior(gState.time);
  drawDawnBand(state.ship);
  drawProgressStrip(state.levelIndex, level.clock, state);
  const previewRule = view.previewRuleId ? houseFile.find(r => r.id === view.previewRuleId) : null;
  const cards = drawCorkboard(houseFile, view.previewRuleId, level.id);
  drawGhost(W/2 + 20, GHOST_FOOT, bob, 'normal', level.costume || 'plain');
  drawStormCloud(W/2 + 20, GHOST_FOOT - 32 + bob, state.chaos);

  /* title + one blurb line (the rest of the narration is given after the door opens) */
  const bw = 290, bx = 96, by = 24;
  const lines = wrapLines(level.doorBlurb, bw - 8);
  const bh = 4 + 8 + lines.length * 8 + 2;
  rect(bx, by, bw, bh, C.sky0);
  drawBorder(bx, by, bw, bh, C.groundC);
  pixelText(level.title.toUpperCase(), bx + 4, by + 4, C.amberHi, 1);
  drawLines(lines, bx + 4, by + 13, C.uiText, 1, 3);

  if (previewRule) drawRuleCard(previewRule, { x: 104, cw: 360, cy: by + bh + 8 });
  drawTrickRow(level.tricks, view.selectedId, view.hoverId, view.hint);
  return cards;
}

/* ── RESULTS SCREEN — one banner: verdict, subtitle, score composition ── */
function drawResults(state, ending) {
  rect(0, 0, W, H, C.sky0);
  drawBorder(0, 0, W, H, C.groundC);
  const score = state.ship - state.chaos;
  const sub = ending.subtitle ? ending.subtitle.toUpperCase() : null;
  const bh = 8 + 15 + (sub ? 9 : 0) + 11 + 3;
  rect(6, 6, W - 12, bh, C.sky1);
  drawBorder(6, 6, W - 12, bh, C.stone1);
  let y = 12;
  pixelText((ending.verdict || ending.title).toUpperCase(), 14, y, C.amberHi, 3);
  y += 18;
  if (sub) { pixelText(sub, 14, y, C.moonShade, 1); y += 9; }
  const comp = 'SHIP ' + state.ship + ' - CHAOS ' + state.chaos + ' = ' + CONTENT.ui.scoreCaption + ' ' + score;
  pixelText(comp, 14, y, score >= 0 ? C.ghostHi : C.pumpkin2, 1);

  let ty = 6 + bh + 8;
  ty = drawLines(wrapLines(ending.body, W - 20), 10, ty, C.uiText, 1, 3);
  hline(6, ty + 1, W - 12, C.groundC);
  ty += 6;
  if (ending.footer) drawLines(wrapLines(ending.footer, W - 20), 10, ty, C.uiText, 1, 3);

  /* trajectory wall: one glyph per door the ghost walked through */
  const wy = H - 40;
  let wx = 10;
  for (const h of state.history) {
    pixelText(h.levelId, wx, wy, C.moonShade, 1);
    drawGlyph(h.glyph, wx + 12, wy - 1);
    wx += 34;
  }
  drawButton('PLAY AGAIN', W / 2, H - 20);
}

/* ══════════════════════════════════════════════════════════════════════════
   STATE MACHINE + ENGINE
   ══════════════════════════════════════════════════════════════════════════ */

const gState = {
  /* Spec §design.md state object */
  screen:     'intro',
  beat:       'door',
  levelIndex: 0,
  chaos:      CONTENT.meters.startChaos,
  ship:       CONTENT.meters.startShip,
  maxChaos:   CONTENT.meters.startChaos,
  houseFile:  [],
  history:    [],
  audit:      null,
  completion: null,
  trickLatched: false,
  replay:     { seenBeats: {} },

  /* Rendering state */
  time:         0,
  pendingRule:  null,   // rule being spotlit
  pendingOutcome: null, // outcome card waiting
  pendingAmendment: null,
  introPhase:   0,
  selectedTrick: null,
  highlightTrick: null,
  pendingEnding: null,
  trickPicked:  false,
  hoverTrick:   null,
  boardPreview: null,
  pendingCombo: null,
  marks:        {},     // state markers dropped by tricks (noteExists, extraInstalled, doesntExist, l3GovernedBy…)
};

/* Also persisted unlock booleans */
function loadUnlocks() {
  try {
    return {
      treat: localStorage.getItem('thhr_treat') === '1',
      trick: localStorage.getItem('thhr_trick') === '1',
      ship:  localStorage.getItem('thhr_ship')  === '1',
    };
  } catch { return { treat: false, trick: false, ship: false }; }
}
function saveUnlock(endingId) {
  try { localStorage.setItem('thhr_' + endingId, '1'); } catch {}
}

/* ── Pure helpers ─────────────────────────────────────────────────────── */
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function getChaosLabel(v) {
  for (const b of CONTENT.cloudBands) { if (v <= b.max) return b.label; }
  return 'lightning';
}
function getShipLabel(v) {
  for (const b of CONTENT.shipBands) { if (v <= b.max) return b.label; }
  return 'full';
}
function ghostExpression(chaos) {
  if (chaos >= 81)  return 'frozen';
  if (chaos >= 60)  return 'focused';
  if (chaos >= 40)  return 'normal';
  if (chaos <= 20)  return 'gleeful';
  return 'normal';
}

/* ── applyEffects (single clamp path — spec CP-1, CP-2) ─────────────── */
function applyEffects(st, effects) {
  st.chaos = clamp(st.chaos + (effects.chaos || 0), 0, 100);
  st.ship  = clamp(st.ship  + (effects.ship  || 0), 0, 100);
  st.maxChaos = Math.max(st.maxChaos, st.chaos);
  if (st.chaos >= 100) st.trickLatched = true;   // latch — never cleared
}

/* ── resolveTrick (pure, deterministic — spec CP-4, CP-5) ─────────────── */
function resolveTrick(houseFile, levelTriggerType, trick) {
  /* Collect candidates: always-trigger rules always match;
     fileMatch rules match when the door's triggerType is 'fileMatch';
     hook rules don't resolve here. */
  const candidates = houseFile.filter(rule => {
    if (rule.trigger === 'always') return true;
    if (rule.trigger === 'fileMatch' && levelTriggerType === 'fileMatch') return true;
    return false;
  });

  /* Find which candidate matches the trick's outcomes map */
  for (const rule of candidates) {
    if (trick.outcomes && trick.outcomes[rule.id]) {
      return { firedRuleId: rule.id, outcome: trick.outcomes[rule.id] };
    }
  }
  /* No candidate covers this trick → pass-through (ghost gets away with it) */
  return { firedRuleId: null, outcome: null };
}

/* ── resolveEnding (pure function — spec CP-3) ────────────────────────── */
function resolveEnding(st) {
  const T = CONTENT.thresholds;
  if (st.trickLatched)                             return CONTENT.endings[0]; // trick
  if (st.chaos <= T.treatChaosLine &&
      st.ship  >= T.treatShipLine)                 return CONTENT.endings[1]; // treat
  return CONTENT.endings[2];                                                   // ship
}

/* ── Amendment logic (spec §3.1, §3.3) ─────────────────────────────────── */
function pickAmendment(levelData, trickId) {
  const defs = levelData.amendment;
  for (const def of defs) {
    if (def.when && def.when.trickId === trickId) return def;
  }
  /* Default: last entry with when:null */
  return defs[defs.length - 1];
}

/* ── Narrative aria-live speak ─────────────────────────────────────────── */
function speak(text) {
  if (liveEl) {
    liveEl.textContent = '';
    requestAnimationFrame(() => { liveEl.textContent = text; });
  }
}

/* ══════════════════════════════════════════════════════════════════════════
   HIT ZONES  (canvas-space, for pointer/keyboard dispatch)
   ══════════════════════════════════════════════════════════════════════════ */
const hitZones = [];
function addHit(id, x, y, w, h, extra) {
  hitZones.push({ id, x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h), ...extra });
}
function clearHits() { hitZones.length = 0; }

function hitAt(cx, cy) {
  for (let i = hitZones.length - 1; i >= 0; i--) {
    const h = hitZones[i];
    if (cx >= h.x && cx <= h.x + h.w && cy >= h.y && cy <= h.y + h.h) return h;
  }
  return null;
}

/* ══════════════════════════════════════════════════════════════════════════
   SCREEN RENDERERS + HIT REGISTRATION
   ══════════════════════════════════════════════════════════════════════════ */
let skyCache = null;

/* what the door screen is previewing: hovered / selected trick's governing rule, else a clicked board card */
function currentPreviewRuleId(st, level) {
  const tid = st.hoverTrick || st.selectedTrick;
  if (tid) {
    const t = level.tricks.find(x => x.id === tid);
    if (t) return t.defaultFiredRuleId;
  }
  return st.boardPreview;
}

function renderFrame() {
  ctx.imageSmoothingEnabled = false;
  clearHits();

  const st = gState;
  const currentLevel = CONTENT.levels[st.levelIndex] || null;
  const ui = CONTENT.ui;
  const sceneBase = () => {
    if (!skyCache) skyCache = buildSkyGradient();
    ctx.drawImage(skyCache, 0, 0);
  };

  /* ── INTRO ────────────────────────────────────────────── */
  if (st.screen === 'intro') {
    sceneBase();
    drawIntro(st.introPhase, st.time);
    if (st.introPhase >= 2) {
      const tcx = 60, tcy = 30, tcw = 360, tch = 110;
      const btnW = 160, btnH = 16;
      addHit('start', Math.round(tcx + tcw/2 - btnW/2), tcy + tch - btnH - 8, btnW, btnH);
    }
    return;
  }

  /* ── LEVEL (door + trick pick) ───────────────────────── */
  if (st.screen === 'level' && st.beat === 'door') {
    sceneBase();
    const view = {
      selectedId: st.selectedTrick,
      hoverId: st.hoverTrick,
      previewRuleId: currentPreviewRuleId(st, currentLevel),
      hint: st.selectedTrick ? ui.hintDoorSelected : ui.hintDoorIdle,
    };
    const cards = drawDoorScreen(currentLevel, st.houseFile, st, view);
    const T = TRICK_PANEL;
    currentLevel.tricks.forEach((t, i) => {
      addHit('trick', T.x, T.rowY + i * T.step, T.w, T.rowH, { trickId: t.id, trickIndex: i });
    });
    for (const c of cards) addHit('board-card', c.x, c.y, c.w, c.h, { ruleId: c.ruleId });
    return;
  }

  /* shared backdrop for the in-door beats */
  const doorBackdrop = (markId) => {
    sceneBase();
    drawHouseExterior(st.time);
    drawProgressStrip(st.levelIndex, currentLevel.clock, st);
    drawCorkboard(st.houseFile, markId, currentLevel.id);
  };

  /* ── LEVEL (spotlight — rule fires) ─────────────────── */
  if (st.screen === 'level' && st.beat === 'correction') {
    doorBackdrop(st.pendingRule ? st.pendingRule.id : null);
    drawGhost(W/2+20, GHOST_FOOT, 0, st.chaos >= 81 ? 'frozen' : 'normal', currentLevel.costume);
    drawStormCloud(W/2+20, GHOST_FOOT-32, st.chaos);
    if (st.pendingRule) {
      const g = drawSpotlight(st.pendingRule, ui.continueLabel);
      addHit('dismiss-spotlight', g.btn.x, g.btn.y, g.btn.w, g.btn.h);
    }
    return;
  }

  /* ── LEVEL (outcome beat) ─────────────────────────────── */
  if (st.screen === 'level' && st.beat === 'outcome') {
    doorBackdrop(null);
    drawGhost(W/2+20, GHOST_FOOT, 0, ghostExpression(st.chaos), currentLevel.costume);
    drawStormCloud(W/2+20, GHOST_FOOT-32, st.chaos);
    if (st.pendingOutcome) {
      const g = drawOutcome(currentLevel, st.pendingOutcome);
      addHit('dismiss-outcome', g.btn.x, g.btn.y, g.btn.w, g.btn.h);
    }
    return;
  }

  /* ── LEVEL (combination preview — L3 only) ────────────── */
  if (st.screen === 'level' && st.beat === 'combo' && st.pendingCombo) {
    sceneBase();
    drawHouseExterior(st.time);
    drawProgressStrip(st.levelIndex, currentLevel.clock, st);
    drawCorkboard(st.houseFile, null, null, { only: st.pendingCombo.ruleIds });
    drawGhost(W/2+20, GHOST_FOOT, 0, ghostExpression(st.chaos), currentLevel.costume);
    drawStormCloud(W/2+20, GHOST_FOOT-32, st.chaos);
    const rules = st.pendingCombo.ruleIds.map(id => st.houseFile.find(r => r.id === id));
    const g = drawCombo(st.pendingCombo, rules);
    addHit('dismiss-combo', g.btn.x, g.btn.y, g.btn.w, g.btn.h);
    return;
  }

  /* ── AMENDMENT ────────────────────────────────────────── */
  if (st.screen === 'amendment') {
    sceneBase();
    const btn = drawAmendment(st.pendingAmendment);
    addHit('dismiss-amendment', btn.x, btn.y, btn.w, btn.h);
    return;
  }

  /* ── ENDING ───────────────────────────────────────────── */
  if (st.screen === 'ending') {
    sceneBase();
    drawResults(st, st.pendingEnding);
    addHit('play-again', W/2-40, H-20, 80, 12);
    return;
  }

  rect(0, 0, W, H, C.ink);
  pixelText('ERROR', 4, 4, C.pumpkin2, 2);
}

/* ══════════════════════════════════════════════════════════════════════════
   GAME ACTIONS (state transitions)
   ══════════════════════════════════════════════════════════════════════════ */

function clearPickState(st) {
  st.trickPicked = false;
  st.selectedTrick = null;
  st.hoverTrick = null;
  st.boardPreview = null;
  st.pendingRule = null;
  st.pendingOutcome = null;
  st.pendingCombo = null;
}

function startGame() {
  const st = gState;
  st.screen = 'level';
  st.beat = 'door';
  st.levelIndex = 0;
  st.chaos = CONTENT.meters.startChaos;
  st.ship  = CONTENT.meters.startShip;
  st.maxChaos = CONTENT.meters.startChaos;
  st.trickLatched = false;
  st.houseFile = CONTENT.initialFile.map(r => ({ ...r }));
  st.history = [];
  st.audit = null;
  st.completion = null;
  st.marks = {};
  clearPickState(st);
  st.pendingAmendment = null;
  speak('Level 1 begins. The Cleanup Door. Pick your trick.');
}

/* Select a trick for preview (keyboard / touch). Nothing is committed. */
function selectTrick(trickId) {
  const st = gState;
  const level = CONTENT.levels[st.levelIndex];
  const trick = level.tricks.find(t => t.id === trickId);
  if (!trick) return;
  st.selectedTrick = trickId;
  const rule = st.houseFile.find(r => r.id === trick.defaultFiredRuleId);
  speak(`${trick.label} ${trick.sub} Rule ${trick.defaultFiredRuleId}${rule ? ': ' + rule.text : '.'} Press Enter to play it.`);
}

function pickTrick(trickId) {
  const st = gState;
  const level = CONTENT.levels[st.levelIndex];
  const trick = level.tricks.find(t => t.id === trickId);
  if (!trick) return;

  st.trickPicked = true;
  st.selectedTrick = null;
  st.hoverTrick = null;
  st.boardPreview = null;

  const { firedRuleId, outcome } = resolveTrick(st.houseFile, level.triggerType, trick);

  const resolvedFiredId = trick.defaultFiredRuleId;
  const resolvedOutcome = trick.outcomes[resolvedFiredId];

  /* State markers for later doors (recorded here, read by later levels) */
  Object.assign(st.marks, trick.marks || {});
  if (level.governedByKey) st.marks[level.governedByKey] = resolvedFiredId;

  st.history.push({
    levelId:      level.id,
    trickId,
    glyph:        trick.glyph,
    firedRuleId:  resolvedFiredId,
    effects:      { ...resolvedOutcome.effects },
    fileSizeAtTime: st.houseFile.length,
  });

  if (resolvedFiredId) {
    const rule = st.houseFile.find(r => r.id === resolvedFiredId);
    st.pendingRule = rule;
    st.pendingOutcome = resolvedOutcome;
    st.beat = 'correction';
    speak(`Level ${st.levelIndex + 1}. You tried: ${trick.label}. Rule ${resolvedFiredId} fired${rule ? ': ' + rule.text : '.'}`);
  } else {
    st.pendingRule = null;
    st.pendingOutcome = resolvedOutcome;
    st.beat = 'outcome';
    applyEffects(st, resolvedOutcome.effects);
    speak(`You tried: ${trick.label}. No rule stopped you. ${resolvedOutcome.consequence}`);
  }
}

function dismissSpotlight() {
  const st = gState;
  if (st.pendingOutcome) applyEffects(st, st.pendingOutcome.effects);
  st.beat = 'outcome';
  const level = CONTENT.levels[st.levelIndex];
  const o = st.pendingOutcome;
  speak(o ? `${level.task || ''} ${o.consequence} ${o.explanation}${level.omen ? ' ' + level.omen : ''}` : 'Outcome.');
}

/* A combination is shown only when every rule it names is really in the house file. */
function findCombination(st) {
  const inForce = new Set(st.houseFile.filter(r => !r.patch).map(r => r.id));
  return (CONTENT.combinations || []).find(c => c.ruleIds.every(id => inForce.has(id))) || null;
}

function dismissOutcome() {
  const st = gState;
  const level = CONTENT.levels[st.levelIndex];
  if (level.combinationPreview) {
    const combo = findCombination(st);
    if (combo) {
      st.pendingCombo = combo;
      st.beat = 'combo';
      const rules = combo.ruleIds.map(id => st.houseFile.find(r => r.id === id));
      speak(rules.map(r => `${r.id}: ${r.text}`).join(' ') + ' ' + combo.line);
      return;
    }
  }
  finishLevel(st.trickLatched);
}

function dismissCombo() {
  const st = gState;
  st.pendingCombo = null;
  finishLevel(st.trickLatched);
}

function finishLevel(forcedTrick) {
  const st = gState;
  const level = CONTENT.levels[st.levelIndex];
  const lastHistory = st.history[st.history.length - 1];
  const usedTrickId = lastHistory ? lastHistory.trickId : null;

  const amendment = pickAmendment(level, usedTrickId);
  if (amendment.patch) {
    /* Data layer keeps the patch (id, placeholder face). The player-facing name is what the board shows. */
    st.houseFile.push({
      id:      amendment.patch.id,
      name:    amendment.patch.playerName || null,
      text:    amendment.patch.text,
      trigger: 'always',
      patch:   true,
      sourceLevel: level.id,
      answersTrick: amendment.patch.answersTrick,
    });
  }
  st.pendingAmendment = amendment;
  st.beat = 'amendment';
  st.screen = 'amendment';
  speak(`Amendment: ${amendment.analysisLine}${amendment.underlined ? ' ' + amendment.underlined.text + ', underlined twice.' : ''}${amendment.patch && amendment.patch.playerName ? ' Pinned: ' + amendment.patch.playerName + '.' : ''}`);
}

/* ── enterLevel (advance to next level; meters carry over) ─────────────── */
function enterLevel(index) {
  const st = gState;
  st.levelIndex = index;
  st.screen = 'level';
  st.beat = 'door';
  clearPickState(st);

  const level = CONTENT.levels[index];
  if (CONTENT.levelRules && CONTENT.levelRules[level.id]) {
    for (const rule of CONTENT.levelRules[level.id]) {
      if (!st.houseFile.find(r => r.id === rule.id)) st.houseFile.push({ ...rule });
    }
  }

  let msg = `Level ${index + 1}. ${level.title}. ${level.doorBlurb} Pick your trick.`;
  if (level.costumeBeat) msg = `${level.costumeBeat} ${msg}`;
  speak(msg);
}

function dismissAmendment() {
  const st = gState;
  if (st.trickLatched) {
    const ending = resolveEnding(st);
    saveUnlock(ending.id);
    st.pendingEnding = ending;
    st.screen = 'ending';
    speak(`Night ends. ${ending.title} ending. Night score: ${st.ship - st.chaos}.`);
    return;
  }
  const nextLevelIndex = st.levelIndex + 1;
  if (nextLevelIndex < CONTENT.levels.length) {
    enterLevel(nextLevelIndex);
  } else {
    const ending = resolveEnding(st);
    saveUnlock(ending.id);
    st.pendingEnding = ending;
    st.screen = 'ending';
    speak(`Night ends. ${ending.title} ending. Ship ${st.ship}, chaos ${st.chaos}. Night score: ${st.ship - st.chaos}.`);
  }
}

function restartGame() {
  const st = gState;
  st.screen = 'intro';
  st.introPhase = 0;
  clearPickState(st);
  speak('Restarting. Knock on the first door.');
  if (!reduceMotion) {
    setTimeout(() => { gState.introPhase = 1; }, 600);
    setTimeout(() => { gState.introPhase = 2; }, 1200);
  } else {
    st.introPhase = 2;
  }
}

/* ══════════════════════════════════════════════════════════════════════════
   INPUT HANDLING
   ══════════════════════════════════════════════════════════════════════════ */
function canvasCoords(e) {
  const r = canvas.getBoundingClientRect();
  const scaleX = W / r.width;
  const scaleY = H / r.height;
  const cx = (e.clientX - r.left) * scaleX;
  const cy = (e.clientY - r.top)  * scaleY;
  return [cx, cy];
}

function doorOpen() {
  const st = gState;
  return st.screen === 'level' && st.beat === 'door' && !st.trickPicked;
}

/* pointerType: 'mouse' commits on click (hover already previewed the rule);
   touch / pen: first tap previews, second tap on the same trick commits. */
function handleClick(cx, cy, pointerType = 'mouse') {
  const hit = hitAt(cx, cy);
  if (!hit) return;
  const st = gState;

  if (hit.id === 'start') {
    startGame();
  } else if (hit.id === 'trick') {
    if (doorOpen()) {
      if (pointerType === 'mouse' || st.selectedTrick === hit.trickId) pickTrick(hit.trickId);
      else selectTrick(hit.trickId);
    }
  } else if (hit.id === 'board-card') {
    if (doorOpen()) {
      st.boardPreview = st.boardPreview === hit.ruleId ? null : hit.ruleId;
      st.selectedTrick = null;
      const rule = st.houseFile.find(r => r.id === hit.ruleId);
      if (st.boardPreview && rule) speak(`${rule.id}: ${rule.text}`);
    }
  } else if (hit.id === 'dismiss-spotlight') {
    if (st.screen === 'level' && st.beat === 'correction') dismissSpotlight();
  } else if (hit.id === 'dismiss-outcome') {
    if (st.screen === 'level' && st.beat === 'outcome') dismissOutcome();
  } else if (hit.id === 'dismiss-combo') {
    if (st.screen === 'level' && st.beat === 'combo') dismissCombo();
  } else if (hit.id === 'dismiss-amendment') {
    if (st.screen === 'amendment') dismissAmendment();
  } else if (hit.id === 'play-again') {
    if (st.screen === 'ending') restartGame();
  }
}

function handleHover(cx, cy) {
  const st = gState;
  if (!doorOpen()) { st.hoverTrick = null; return; }
  const hit = hitAt(cx, cy);
  st.hoverTrick = hit && hit.id === 'trick' ? hit.trickId : null;
}

function handleKey(e) {
  const st = gState;
  /* 1-4 / A-D: first press previews the rule, pressing the same key again plays the trick */
  if (doorOpen()) {
    const idx1 = ['1','2','3','4'].indexOf(e.key);
    const idx2 = ['a','b','c','d'].indexOf(e.key.toLowerCase());
    const idx = idx1 >= 0 ? idx1 : idx2;
    const level = CONTENT.levels[st.levelIndex];
    if (idx >= 0 && idx < level.tricks.length) {
      e.preventDefault();
      const id = level.tricks[idx].id;
      if (st.selectedTrick === id) pickTrick(id); else selectTrick(id);
      return;
    }
  }
  /* Enter / Space — else-if chain: each branch mutates st.screen/st.beat. */
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    if      (st.screen === 'intro'  && st.introPhase >= 2)       startGame();
    else if (doorOpen() && st.selectedTrick)                      pickTrick(st.selectedTrick);
    else if (st.screen === 'level'  && st.beat === 'correction') dismissSpotlight();
    else if (st.screen === 'level'  && st.beat === 'outcome')    dismissOutcome();
    else if (st.screen === 'level'  && st.beat === 'combo')      dismissCombo();
    else if (st.screen === 'amendment')                          dismissAmendment();
    else if (st.screen === 'ending')                             restartGame();
  }
}

/* ══════════════════════════════════════════════════════════════════════════
   ANIMATION LOOP
   ══════════════════════════════════════════════════════════════════════════ */
let prevTime = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - prevTime) / 1000);
  prevTime = now;
  if (!reduceMotion) gState.time += dt;
  renderFrame();
  requestAnimationFrame(frame);
}

/* ══════════════════════════════════════════════════════════════════════════
   BOOTSTRAP
   ══════════════════════════════════════════════════════════════════════════ */
function init() {
  canvas  = document.getElementById('game-canvas');
  statusEl = document.getElementById('status');
  liveEl  = document.getElementById('aria-live');

  if (!canvas) { console.error('No canvas#game-canvas found'); return; }
  ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
  if (!ctx) { console.error('Could not get 2d context'); return; }
  ctx.imageSmoothingEnabled = false;

  /* Input */
  canvas.addEventListener('pointerdown', e => {
    const [cx, cy] = canvasCoords(e);
    handleClick(cx, cy, e.pointerType || 'mouse');
  });
  canvas.addEventListener('pointermove', e => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const [cx, cy] = canvasCoords(e);
    handleHover(cx, cy);
  });
  canvas.addEventListener('pointerleave', () => { gState.hoverTrick = null; });
  window.addEventListener('keydown', handleKey);

  /* Start on intro */
  gState.screen = 'intro';
  gState.introPhase = 0;
  if (!reduceMotion) {
    setTimeout(() => { gState.introPhase = 1; }, 500);
    setTimeout(() => { gState.introPhase = 2; }, 1100);
  } else {
    gState.introPhase = 2;
  }

  speak('This House Has Rules. Press Enter or click Knock on the First Door to begin.');

  prevTime = performance.now();
  requestAnimationFrame(frame);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
