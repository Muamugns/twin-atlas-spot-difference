// Plates IV–VI of the atlas. Each painter draws one scene; the `v` flags
// switch on the twin's planted differences, everything else is identical.
import { makeRng, range, pick } from './random.js';
import {
  skyGradient, circle, ellipse, rect, roundRect, poly, line, ring, glow,
  star, sparkle, starField, cloud, lantern, bunting, cat, bird, text,
} from './art.js';

// ---------------------------------------------------------------- Plate IV
export function paintGlasshouse(ctx, v) {
  const rng = makeRng(4404);
  skyGradient(ctx, [[0, '#bfe8d8'], [0.5, '#e8f6dc'], [1, '#cfe8c0']]);
  // Sun rays through the glass.
  ctx.fillStyle = 'rgba(255,244,190,0.35)';
  for (const [x, w] of [[90, 70], [250, 46], [420, 84]]) {
    poly(ctx, [[x, 0], [x + w, 0], [x + w + 130, 540], [x + 130, 540]], 'rgba(255,244,190,0.30)');
  }
  glow(ctx, 512, 70, 90, 'rgba(255,240,180,0.8)');
  circle(ctx, 512, 70, 30, '#fff3b0');
  // The glass dome: arched panes.
  ctx.strokeStyle = 'rgba(70,120,105,0.65)';
  ctx.lineWidth = 4;
  for (const r of [150, 230, 310, 392]) {
    ctx.beginPath(); ctx.arc(300, 470, r, Math.PI, Math.PI * 2); ctx.stroke();
  }
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI + (i / 8) * Math.PI;
    line(ctx, 300 + Math.cos(a) * 120, 470 + Math.sin(a) * 120,
         300 + Math.cos(a) * 400, 470 + Math.sin(a) * 400, 'rgba(70,120,105,0.55)', 3);
  }
  // Hanging vines; one leaf is missing in the twin.
  const vine = (x, len, skipLeaf) => {
    ctx.strokeStyle = '#3d7a4a'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x - 14, len * 0.4, x + 14, len * 0.7, x - 4, len);
    ctx.stroke();
    for (let i = 1; i <= 5; i++) {
      if (skipLeaf && i === 3) continue;
      const y = (len / 5.4) * i;
      const side = i % 2 === 0 ? 1 : -1;
      ellipse(ctx, x + side * 13, y, 13, 6.5, i % 2 ? '#4d9a5c' : '#3d8a4f', side * 0.6);
    }
  };
  vine(84, 196, v.vineLeaf);
  vine(168, 140, false);
  vine(452, 168, false);
  vine(540, 120, false);
  // Distant trees seen through the glass.
  for (const [x, y, r] of [[70, 330, 52], [150, 356, 40], [520, 340, 48], [452, 366, 36]]) {
    circle(ctx, x, y, r, 'rgba(110,175,120,0.55)');
    circle(ctx, x - r * 0.5, y + 12, r * 0.66, 'rgba(90,160,105,0.5)');
  }
  // Stone floor with a mosaic ring.
  rect(ctx, 0, 468, 600, 72, '#cbb894');
  for (let x = 0; x < 600; x += 60) line(ctx, x, 468, x - 24, 540, 'rgba(140,120,85,0.6)', 2.5);
  line(ctx, 0, 500, 600, 500, 'rgba(140,120,85,0.6)', 2.5);
  ellipse(ctx, 300, 508, 120, 20, 'rgba(95,170,160,0.4)');
  ellipse(ctx, 300, 508, 84, 13, 'rgba(240,220,170,0.55)');

  // The fountain, centre. One water arc dries up in the twin.
  ellipse(ctx, 300, 470, 92, 20, '#8fb8ad');
  ellipse(ctx, 300, 464, 92, 19, '#a8ccc0');
  ellipse(ctx, 300, 462, 76, 14, '#7fd0e0');
  rect(ctx, 290, 392, 20, 72, '#8fb8ad');
  ellipse(ctx, 300, 396, 44, 11, '#a8ccc0');
  ellipse(ctx, 300, 393, 36, 8, '#7fd0e0');
  circle(ctx, 300, 372, 11, '#8fb8ad');
  sparkle(ctx, 300, 356, 10, '#bfeaf5');
  ctx.strokeStyle = 'rgba(110,200,230,0.9)'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
  const arc = (dir) => {
    ctx.beginPath(); ctx.moveTo(300, 366);
    ctx.quadraticCurveTo(300 + dir * 52, 392, 300 + dir * 66, 458); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(300, 386);
    ctx.quadraticCurveTo(300 + dir * 34, 408, 300 + dir * 42, 460); ctx.stroke();
  };
  arc(-1);
  if (!v.fountainArc) arc(1);
  for (let i = 0; i < 22; i++) {
    circle(ctx, 300 + range(rng, -78, 78), range(rng, 440, 466), range(rng, 1.6, 3.2), 'rgba(200,240,250,0.9)');
  }

  // A leafy plant in a pot; flower and pot-stripe carry differences.
  const plant = (x, y, scale, flowerColor, stripe) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.42;
      const lx = Math.cos(a) * 44; const ly = -34 + Math.sin(a) * 40;
      ellipse(ctx, lx, ly, 26, 10, i % 2 ? '#3d8a4f' : '#4d9a5c', a + 0.5);
    }
    for (const [fx, fy] of [[-30, -66], [26, -78], [0, -94]]) {
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        circle(ctx, fx + Math.cos(a) * 9, fy + Math.sin(a) * 9, 8, flowerColor);
      }
      circle(ctx, fx, fy, 5.5, '#ffd98a');
    }
    poly(ctx, [[-30, 0], [30, 0], [22, 44], [-22, 44]], '#b4653f');
    rect(ctx, -33, -8, 66, 12, '#9a5330');
    if (stripe) rect(ctx, -26, 16, 52, 8, '#ffd98a');
    ctx.restore();
  };
  plant(112, 442, 1.15, v.flowerColor ? '#5f8ae0' : '#e86a9e', false);
  plant(492, 446, 1.05, '#f28c3c', !v.potStripe);
  plant(206, 470, 0.72, '#e8546e', true);
  plant(404, 472, 0.68, '#b07fe0', false);

  // Flower beds along the floor.
  for (let i = 0; i < 26; i++) {
    const x = 18 + i * 22.5 + range(rng, -4, 4);
    if (x > 196 && x < 404) continue;
    line(ctx, x, 516, x, 500, '#3d8a4f', 2.5);
    circle(ctx, x, 496, 5.5, pick(rng, ['#e86a9e', '#ffd98a', '#f28c3c', '#b07fe0', '#ffffff']));
    circle(ctx, x, 496, 2, '#fff3d6');
  }
  // Butterflies; one's wings change colour in the twin.
  const butterfly = (x, y, wing) => {
    ellipse(ctx, x - 13, y - 7, 14, 9, wing, -0.6);
    ellipse(ctx, x + 13, y - 7, 14, 9, wing, 0.6);
    ellipse(ctx, x - 10, y + 8, 10, 7, wing, 0.5);
    ellipse(ctx, x + 10, y + 8, 10, 7, wing, -0.5);
    ellipse(ctx, x, y, 3.4, 12, '#3a2c4d');
    line(ctx, x, y - 11, x - 8, y - 20, '#3a2c4d', 1.8);
    line(ctx, x, y - 11, x + 8, y - 20, '#3a2c4d', 1.8);
    circle(ctx, x - 14, y - 8, 3, 'rgba(255,255,255,0.75)');
    circle(ctx, x + 14, y - 8, 3, 'rgba(255,255,255,0.75)');
  };
  butterfly(424, 158, v.butterflyWings ? '#8a5fe0' : '#f28c3c');
  butterfly(176, 196, '#5fb8d6');
  // A bee on its rounds; absent in the twin.
  if (!v.beeMissing) {
    ellipse(ctx, 238, 262, 11, 8, '#ffd23c');
    rect(ctx, 234, 255, 4.5, 14, '#3a2c1c');
    rect(ctx, 242, 255, 4.5, 14, '#3a2c1c');
    ellipse(ctx, 236, 250, 8, 4.5, 'rgba(230,245,255,0.85)', -0.5);
    ctx.strokeStyle = 'rgba(90,130,90,0.6)'; ctx.lineWidth = 2; ctx.setLineDash([4, 6]);
    ctx.beginPath(); ctx.moveTo(196, 292); ctx.quadraticCurveTo(226, 252, 262, 288); ctx.stroke();
    ctx.setLineDash([]);
  }
  // Watering can by the right-hand pot; its colour changes in the twin.
  const can = v.wateringCan ? '#c9403d' : '#1f8a8a';
  roundRect(ctx, 528, 478, 42, 32, 7, can);
  poly(ctx, [[528, 486], [502, 466], [510, 460], [532, 478]], can);
  circle(ctx, 504, 462, 6, can);
  ctx.strokeStyle = can; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(572, 494, 13, -Math.PI / 2, Math.PI / 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(549, 478, 15, Math.PI, Math.PI * 2); ctx.stroke();
  // Garden bench, left.
  rect(ctx, 26, 404, 96, 9, '#7a5636');
  rect(ctx, 26, 384, 96, 8, '#8a6540');
  rect(ctx, 32, 392, 7, 40, '#5f4128'); rect(ctx, 108, 392, 7, 40, '#5f4128');
  rect(ctx, 30, 430, 8, 26, '#5f4128'); rect(ctx, 110, 430, 8, 26, '#5f4128');
}

// ----------------------------------------------------------------- Plate V
export function paintLibrary(ctx, v) {
  const rng = makeRng(5505);
  skyGradient(ctx, [[0, '#2c1e3d'], [0.6, '#3d2a4d'], [1, '#241733']]);
  // Arched window with the night outside.
  const winX = 300; const winY = 128;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(winX - 74, 300); ctx.lineTo(winX - 74, winY);
  ctx.arc(winX, winY, 74, Math.PI, 0);
  ctx.lineTo(winX + 74, 300); ctx.closePath(); ctx.clip();
  skyGradient(ctx, [[0, '#101a38'], [1, '#2e4a7a']], 320);
  starField(ctx, rng, 60, 280);
  glow(ctx, winX + 34, 104, 52, 'rgba(230,238,255,0.4)');
  circle(ctx, winX + 34, 104, 21, '#eef2ff');
  circle(ctx, winX + 27, 98, 4.4, '#ccd6ee');
  poly(ctx, [[winX - 90, 300], [winX - 20, 238], [winX + 40, 300]], '#1b2a4d');
  poly(ctx, [[winX + 6, 300], [winX + 62, 252], [winX + 96, 300]], '#16264d');
  ctx.restore();
  ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(winX - 74, 300); ctx.lineTo(winX - 74, winY);
  ctx.arc(winX, winY, 74, Math.PI, 0);
  ctx.lineTo(winX + 74, 300); ctx.stroke();
  line(ctx, winX, 56, winX, 300, '#8a6a3a', 5);
  line(ctx, winX - 74, 196, winX + 74, 196, '#8a6a3a', 5);
  // Curtains.
  poly(ctx, [[winX - 96, 44], [winX - 52, 60], [winX - 66, 308], [winX - 100, 308]], '#7a2e4d');
  poly(ctx, [[winX + 96, 44], [winX + 52, 60], [winX + 66, 308], [winX + 100, 308]], '#7a2e4d');
  rect(ctx, winX - 104, 36, 208, 9, '#c9a86a');
  circle(ctx, winX - 108, 40, 8, '#c9a86a'); circle(ctx, winX + 108, 40, 8, '#c9a86a');

  // Bookshelves either side. One spine changes colour in the twin.
  const shelf = (x, w, special) => {
    rect(ctx, x, 64, w, 404, '#4a3220');
    rect(ctx, x + 8, 72, w - 16, 388, '#38250f');
    const palette = ['#a83a3a', '#3f6b7a', '#c9862f', '#4d7a4a', '#6e4a8a', '#8a5a3a', '#2f5d8a', '#b07a4a'];
    for (let row = 0; row < 5; row++) {
      const baseY = 140 + row * 76;
      let bx = x + 16;
      while (bx < x + w - 30) {
        const bw = range(rng, 13, 22);
        const bh = range(rng, 46, 60);
        let color = pick(rng, palette);
        if (special && row === 2 && bx > x + 52 && bx < x + 76) color = v.bookSpine ? '#2fae8f' : '#e8b34b';
        rect(ctx, bx, baseY - bh, bw, bh, color);
        rect(ctx, bx + 2, baseY - bh + 7, bw - 4, 3, 'rgba(255,230,180,0.65)');
        rect(ctx, bx + 2, baseY - 12, bw - 4, 3, 'rgba(255,230,180,0.5)');
        bx += bw + range(rng, 1.5, 4);
        if (rng() > 0.93) bx += 14; // a gap on the shelf
      }
      rect(ctx, x + 10, baseY, w - 20, 7, '#5f4128');
    }
  };
  shelf(18, 168, true);
  shelf(414, 168, false);

  // Clockwork gears on the right wall; the small one vanishes in the twin.
  const gear = (x, y, r, teeth, color) => {
    ctx.fillStyle = color;
    for (let i = 0; i < teeth; i++) {
      const a = (i / teeth) * Math.PI * 2;
      ctx.save(); ctx.translate(x, y); ctx.rotate(a);
      ctx.fillRect(r - 3, -4.5, 9, 9);
      ctx.restore();
    }
    circle(ctx, x, y, r, color);
    circle(ctx, x, y, r * 0.42, '#241733');
    circle(ctx, x, y, r * 0.16, '#c9a86a');
  };
  gear(468, 120, 30, 10, '#c9a86a');
  if (!v.gearMissing) gear(516, 168, 19, 8, '#a87c50');
  gear(452, 186, 15, 8, '#8a6a4a');

  // The clock itself, centred over the arch.
  circle(ctx, 300, 40, 27, '#f6ead2');
  ring(ctx, 300, 40, 27, '#8a6a3a', 5);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, 300 + Math.sin(a) * 20, 40 - Math.cos(a) * 20,
         300 + Math.sin(a) * 24, 40 - Math.cos(a) * 24, '#5a4632', 2.4);
  }
  const hourAngle = v.clockHands ? (3.67 / 12) * Math.PI * 2 : (11.92 / 12) * Math.PI * 2;
  const minuteAngle = v.clockHands ? (40 / 60) * Math.PI * 2 : (55 / 60) * Math.PI * 2;
  line(ctx, 300, 40, 300 + Math.sin(hourAngle) * 13, 40 - Math.cos(hourAngle) * 13, '#37415c', 4.5);
  line(ctx, 300, 40, 300 + Math.sin(minuteAngle) * 20, 40 - Math.cos(minuteAngle) * 20, '#37415c', 3);
  circle(ctx, 300, 40, 3.4, '#c9403d');

  // Floor and rug.
  rect(ctx, 0, 468, 600, 72, '#4a3220');
  for (let x = 0; x < 600; x += 54) line(ctx, x, 468, x - 18, 540, 'rgba(30,18,8,0.7)', 2.5);
  ellipse(ctx, 300, 508, 190, 30, '#7a2e4d');
  ellipse(ctx, 300, 508, 158, 23, '#8f3a5c');
  ellipse(ctx, 300, 508, 120, 16, '#7a2e4d');
  for (let i = 0; i < 9; i++) {
    const x = 168 + i * 33;
    poly(ctx, [[x, 500], [x + 9, 508], [x, 516], [x - 9, 508]], '#e8b34b');
  }

  // Rolling ladder against the left shelves; a rung is missing in the twin.
  ctx.strokeStyle = '#8a6540'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  line(ctx, 196, 478, 232, 150, '#8a6540', 6);
  line(ctx, 238, 478, 274, 150, '#8a6540', 6);
  for (let i = 0; i < 8; i++) {
    if (v.ladderRung && i === 4) continue;
    const t = i / 7;
    line(ctx, 196 + 36 * t + 2, 466 - 316 * t, 238 + 36 * t - 2, 466 - 316 * t, '#a87c50', 4.5);
  }
  circle(ctx, 200, 486, 9, '#37415c'); circle(ctx, 242, 486, 9, '#37415c');

  // Globe on its stand; a continent changes in the twin.
  line(ctx, 470, 470, 470, 424, '#8a6a3a', 6);
  poly(ctx, [[440, 478], [500, 478], [484, 466], [456, 466]], '#6a4f30');
  ctx.save();
  ctx.beginPath(); ctx.arc(470, 386, 40, 0, Math.PI * 2); ctx.clip();
  circle(ctx, 470, 386, 40, '#3f7ab5');
  ellipse(ctx, 452, 368, 20, 13, '#4d9a5c', 0.4);
  ellipse(ctx, 488, 404, 17, 12, '#4d9a5c', -0.4);
  ellipse(ctx, 486, 362, 12, 8, '#c9b06a', 0.3);
  if (v.globeBlob) ellipse(ctx, 448, 404, 13, 9, '#e86a9e', 0.5);
  else ellipse(ctx, 448, 404, 13, 9, '#4d9a5c', 0.5);
  ctx.strokeStyle = 'rgba(230,242,255,0.55)'; ctx.lineWidth = 1.6;
  for (const f of [-0.6, 0, 0.6]) {
    ctx.beginPath(); ctx.ellipse(470, 386, Math.abs(f) * 40 + 1.5, 40, 0, 0, Math.PI * 2); ctx.stroke();
  }
  line(ctx, 430, 386, 510, 386, 'rgba(230,242,255,0.55)', 1.6);
  ctx.restore();
  ring(ctx, 470, 386, 40, '#8a6a3a', 3);

  // Reading table: open book, candle (lit or not), teacup.
  rect(ctx, 258, 440, 132, 10, '#5f4128');
  rect(ctx, 270, 450, 9, 34, '#4a3220'); rect(ctx, 368, 450, 9, 34, '#4a3220');
  poly(ctx, [[286, 440], [322, 430], [322, 414], [286, 424]], '#f6ead2');
  poly(ctx, [[358, 440], [322, 430], [322, 414], [358, 424]], '#efe0c2');
  for (let i = 0; i < 3; i++) {
    line(ctx, 292, 426 + i * 5, 316, 420 + i * 5, 'rgba(90,70,50,0.7)', 1.8);
    line(ctx, 328, 420 + i * 5, 352, 426 + i * 5, 'rgba(90,70,50,0.7)', 1.8);
  }
  rect(ctx, 372, 408, 11, 32, '#f2e6cc');                    // candle
  rect(ctx, 368, 438, 19, 5, '#8a6a3a');
  if (!v.candleOut) {
    glow(ctx, 377, 398, 34, 'rgba(255,190,90,0.55)');
    ellipse(ctx, 377, 399, 5, 9, '#ffb35c');
    ellipse(ctx, 377, 401, 2.6, 5.5, '#fff3b0');
  } else {
    ctx.strokeStyle = 'rgba(200,200,220,0.7)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(377, 406); ctx.bezierCurveTo(371, 396, 383, 392, 378, 382); ctx.stroke();
  }
  ellipse(ctx, 268, 436, 12, 5, '#e8eef7');
  poly(ctx, [[258, 428], [278, 428], [274, 438], [262, 438]], '#e8eef7');
  // Stack of books on the floor; the top one is gone in the twin.
  const stack = ['#a83a3a', '#3f6b7a', '#c9862f', '#4d7a4a'];
  const shown = v.bookStack ? 3 : 4;
  for (let i = 0; i < shown; i++) {
    roundRect(ctx, 66 - i * 3, 486 - i * 17, 74, 16, 3, stack[i]);
    rect(ctx, 72 - i * 3, 490 - i * 17, 62, 8, '#f6ead2');
  }
  // The library cat asleep (or awake) on the rug.
  cat(ctx, 232, 502, 1.05, '#5c4478', { tailUp: false, eyesOpen: !v.catEyes });
  // Hanging lamp.
  line(ctx, 118, 0, 118, 52, '#8a6a3a', 3);
  poly(ctx, [[92, 84], [144, 84], [128, 52], [108, 52]], '#2fae8f');
  glow(ctx, 118, 92, 52, 'rgba(255,220,150,0.45)');
  circle(ctx, 118, 88, 8, '#ffe9a8');
}

// ---------------------------------------------------------------- Plate VI
export function paintDesert(ctx, v) {
  const rng = makeRng(6606);
  skyGradient(ctx, [[0, '#3d2a5c'], [0.38, '#a84a6e'], [0.6, '#f28c5c'], [0.72, '#ffd9a0'], [1, '#e8a86a']]);
  starField(ctx, rng, 60, 170);
  if (v.extraStar) { sparkle(ctx, 424, 76, 11, '#fff3d6'); circle(ctx, 424, 76, 3.6, '#ffffff'); }
  // Low sun.
  glow(ctx, 300, 372, 170, 'rgba(255,180,110,0.55)');
  circle(ctx, 300, 372, 58, '#ffdf9e');
  circle(ctx, 300, 372, 58, 'rgba(255,190,120,0.35)');
  cloud(ctx, 120, 120, 0.9, 'rgba(255,190,170,0.8)');
  cloud(ctx, 486, 96, 0.75, 'rgba(255,205,185,0.8)');
  cloud(ctx, 330, 168, 0.6, 'rgba(255,180,160,0.7)');
  // Birds heading home; one is missing in the twin.
  bird(ctx, 132, 196, 0.9, '#3d2a4d');
  if (!v.birdMissing) bird(ctx, 186, 92, 1.05, '#3d2a4d');
  bird(ctx, 238, 140, 0.75, '#4d3560');
  bird(ctx, 452, 180, 0.8, '#3d2a4d');
  // Dunes.
  poly(ctx, [[0, 400], [170, 344], [380, 392], [600, 352], [600, 540], [0, 540]], '#e0a05e');
  poly(ctx, [[0, 452], [220, 404], [460, 448], [600, 424], [600, 540], [0, 540]], '#d18a4a');
  poly(ctx, [[0, 508], [300, 472], [600, 502], [600, 540], [0, 540]], '#bd7538');
  ctx.strokeStyle = 'rgba(255,230,190,0.55)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 452); ctx.quadraticCurveTo(220, 404, 460, 448); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 508); ctx.quadraticCurveTo(300, 472, 600, 502); ctx.stroke();
  for (let i = 0; i < 50; i++) {
    const x = rng() * 600; const y = range(rng, 430, 534);
    ctx.globalAlpha = range(rng, 0.15, 0.4);
    line(ctx, x, y, x + range(rng, 8, 22), y - 2, '#ffe2b8', 2);
  }
  ctx.globalAlpha = 1;

  // Oasis pool and palm; the palm loses a frond in the twin.
  ellipse(ctx, 104, 478, 86, 17, '#3fa8b5');
  ellipse(ctx, 104, 474, 70, 12, '#5fc4cf');
  ellipse(ctx, 88, 472, 26, 4.5, 'rgba(255,240,210,0.7)');
  ctx.strokeStyle = '#7a5636'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(96, 472); ctx.quadraticCurveTo(84, 380, 112, 300); ctx.stroke();
  ctx.strokeStyle = 'rgba(90,60,35,0.8)'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 6; i++) {
    const y = 452 - i * 27;
    line(ctx, 92 - i * 1.5, y, 104 - i * 0.6, y - 8, 'rgba(90,60,35,0.8)', 2.4);
  }
  const fronds = 8;
  for (let i = 0; i < fronds; i++) {
    if (v.palmFrond && i === 2) continue;
    const a = Math.PI * (0.06 + (i / (fronds - 1)) * 0.88);
    const ex = 112 + Math.cos(a) * -92;
    const ey = 300 - Math.sin(a) * 62 + 26;
    ctx.strokeStyle = i % 2 ? '#2f8a5c' : '#3da06a';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(112, 300);
    ctx.quadraticCurveTo(112 + (ex - 112) * 0.55, 300 - Math.sin(a) * 74, ex, ey);
    ctx.stroke();
  }
  circle(ctx, 104, 308, 7, '#8a6a3a'); circle(ctx, 120, 310, 7, '#7a5a30');
  // Grass tufts at the water's edge.
  ctx.strokeStyle = '#3da06a'; ctx.lineWidth = 3;
  for (const gx of [30, 52, 164, 186]) {
    for (const lean of [-8, 0, 8]) {
      ctx.beginPath(); ctx.moveTo(gx, 486); ctx.quadraticCurveTo(gx + lean, 468, gx + lean * 1.7, 458); ctx.stroke();
    }
  }

  // The caravan tent, right; its flag changes in the twin.
  poly(ctx, [[408, 448], [472, 330], [544, 448]], '#f2e2c4');
  poly(ctx, [[472, 330], [544, 448], [496, 448]], '#e2cda4');
  poly(ctx, [[452, 448], [472, 384], [494, 448]], '#5c3d5e');
  poly(ctx, [[464, 448], [472, 404], [482, 448]], '#3d2a45');
  ctx.strokeStyle = '#c9403d'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(424, 420); ctx.lineTo(472, 344); ctx.lineTo(528, 420); ctx.stroke();
  line(ctx, 472, 330, 472, 292, '#6a4a2f', 4);
  if (v.tentFlag) poly(ctx, [[472, 292], [472, 316], [496, 304]], '#2fae8f');
  else poly(ctx, [[472, 292], [472, 316], [502, 304]], '#c9403d');
  // Lantern at the tent door; dark in the twin.
  line(ctx, 420, 448, 420, 392, '#6a4a2f', 4);
  lantern(ctx, 420, 378, 12, v.tentLantern ? '#6a5a6e' : '#ffb35c', !v.tentLantern);
  // Crates and a rolled carpet by the tent.
  rect(ctx, 540, 452, 44, 36, '#a87c50');
  ctx.strokeStyle = 'rgba(70,45,25,0.7)'; ctx.lineWidth = 2; ctx.strokeRect(542, 454, 40, 32);
  roundRect(ctx, 520, 428, 58, 17, 8, '#7a2e4d');
  ring(ctx, 528, 436, 6, '#e8b34b', 2.4);

  // The camel, centre stage; its saddle blanket changes colour in the twin.
  const camel = '#c98d54';
  const camelDark = '#a87340';
  ellipse(ctx, 298, 404, 74, 40, camel);                       // body
  ellipse(ctx, 272, 372, 30, 24, camel);                       // hump
  ctx.strokeStyle = camel; ctx.lineWidth = 21; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(356, 392); ctx.quadraticCurveTo(392, 348, 388, 306); ctx.stroke(); // neck
  ellipse(ctx, 394, 298, 21, 13, camel, 0.35);                 // head
  ellipse(ctx, 410, 306, 11, 8, camelDark, 0.35);              // muzzle
  poly(ctx, [[380, 284], [386, 270], [392, 284]], camelDark); // ear
  circle(ctx, 392, 294, 3, '#2c1c10');
  ctx.strokeStyle = camelDark; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(406, 308, 6, 0.3, 1.9); ctx.stroke();
  // Legs with knees.
  const leg = (x, bend) => {
    ctx.strokeStyle = camel; ctx.lineWidth = 13;
    ctx.beginPath(); ctx.moveTo(x, 432); ctx.lineTo(x + bend, 468); ctx.lineTo(x + bend * 0.4, 500); ctx.stroke();
    ellipse(ctx, x + bend * 0.4 + 4, 503, 10, 4.5, camelDark);
  };
  leg(246, -7); leg(276, 8); leg(330, -8); leg(354, 7);
  // Tail.
  ctx.strokeStyle = camelDark; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(226, 392); ctx.quadraticCurveTo(212, 428, 218, 456); ctx.stroke();
  ellipse(ctx, 219, 462, 6, 10, '#6a4a2f');
  // Saddle blanket and packs.
  const blanket = v.saddleColor ? '#1f8a8a' : '#c9403d';
  poly(ctx, [[240, 386], [306, 386], [316, 432], [232, 432]], blanket);
  poly(ctx, [[240, 386], [306, 386], [309, 402], [238, 402]], '#e8b34b');
  for (let i = 0; i < 4; i++) {
    poly(ctx, [[252 + i * 16, 414], [260 + i * 16, 422], [252 + i * 16, 430], [244 + i * 16, 422]], '#ffd98a');
  }
  roundRect(ctx, 248, 348, 52, 34, 7, '#7a2e4d');              // pack
  line(ctx, 248, 365, 300, 365, '#e8b34b', 3);
  circle(ctx, 274, 356, 6, '#e8b34b');
  // Bridle rope to a stake.
  ctx.strokeStyle = 'rgba(90,60,35,0.85)'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(404, 312); ctx.quadraticCurveTo(448, 392, 436, 478); ctx.stroke();

  // Foreground rug with pots; one stripe and one pot pattern differ.
  poly(ctx, [[196, 540], [236, 502], [404, 502], [448, 540]], '#7a2e4d');
  poly(ctx, [[224, 540], [254, 514], [390, 514], [420, 540]], v.rugStripe ? '#2fae8f' : '#e8b34b');
  poly(ctx, [[258, 540], [278, 524], [368, 524], [388, 540]], '#8f3a5c');
  const pot = (x, y, s, body, patterned) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ellipse(ctx, 0, 0, 17, 21, body);
    rect(ctx, -8, -27, 16, 9, body);
    ellipse(ctx, 0, -27, 9, 3.4, '#5c3d2a');
    if (patterned === 'zigzag') {
      ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 2.6; ctx.beginPath();
      for (let i = 0; i <= 6; i++) {
        const px = -14 + i * 4.7; const py = i % 2 ? -4 : 4;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    } else {
      for (let i = 0; i < 5; i++) circle(ctx, -11 + i * 5.5, 0, 2.2, '#ffd98a');
    }
    ctx.restore();
  };
  pot(150, 512, 1, '#b4653f', 'zigzag');
  pot(522, 500, 1.15, '#9a5330', v.potPattern ? 'dots' : 'zigzag');
  pot(492, 520, 0.8, '#c97a4a', 'dots');
  // Scattered stones and a dry bush.
  ellipse(ctx, 66, 528, 16, 7, '#a87c5a');
  ellipse(ctx, 452, 528, 12, 6, '#a87c5a');
  ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (const lean of [-22, -10, 2, 14, 24]) {
    ctx.beginPath(); ctx.moveTo(556, 532);
    ctx.quadraticCurveTo(556 + lean * 0.6, 512, 556 + lean, 500 - Math.abs(lean) * 0.3);
    ctx.stroke();
  }
}
