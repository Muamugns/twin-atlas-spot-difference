// Plates I–III of the atlas. Each painter draws one scene; the `v` flags
// switch on the twin's planted differences, everything else is identical.
import { makeRng, range } from './random.js';
import {
  skyGradient, circle, ellipse, rect, roundRect, poly, line, ring, glow,
  star, sparkle, starField, cloud, pineTree, lantern, bunting, cat, bird, text,
} from './art.js';

// ---------------------------------------------------------------- Plate I
export function paintHarborDawn(ctx, v) {
  const rng = makeRng(1101);
  skyGradient(ctx, [[0, '#2e4a7a'], [0.42, '#e8906f'], [0.62, '#ffd9a0'], [0.66, '#7fb2c9'], [1, '#2e6b8a']]);
  // Rising sun and its glitter path.
  glow(ctx, 330, 322, 130, 'rgba(255,205,120,0.55)');
  circle(ctx, 330, 322, 42, '#fff0c0');
  cloud(ctx, 130, 84, 1.1, 'rgba(255,214,190,0.9)');
  cloud(ctx, 452, 64, 0.85, 'rgba(255,226,205,0.85)');
  cloud(ctx, 300, 132, 0.7, 'rgba(255,205,180,0.75)');
  cloud(ctx, 540, 150, 0.62, 'rgba(255,220,195,0.8)');
  // Distant headland.
  poly(ctx, [[0, 330], [150, 268], [300, 330]], 'rgba(74,90,130,0.75)');
  poly(ctx, [[390, 330], [510, 282], [600, 330]], 'rgba(84,100,140,0.7)');
  // Sea sparkle.
  for (let i = 0; i < 90; i++) {
    const y = range(rng, 345, 500);
    const spread = 26 + (y - 330) * 0.55;
    const x = 330 + range(rng, -spread, spread);
    ctx.globalAlpha = range(rng, 0.25, 0.8);
    line(ctx, x - range(rng, 5, 15), y, x + range(rng, 5, 15), y, '#ffe9b0', 2);
  }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 46; i++) {
    const x = rng() * 600; const y = range(rng, 348, 505);
    ctx.globalAlpha = range(rng, 0.15, 0.45);
    line(ctx, x, y, x + range(rng, 10, 26), y, '#cfeaf5', 2);
  }
  ctx.globalAlpha = 1;

  // Lighthouse on its rocks, left.
  poly(ctx, [[18, 392], [66, 344], [128, 352], [168, 392], [150, 420], [30, 420]], '#4a4458');
  poly(ctx, [[44, 392], [86, 358], [128, 366], [142, 392]], '#5d5670');
  const towerX = 92;
  poly(ctx, [[towerX - 26, 356], [towerX + 26, 356], [towerX + 17, 196], [towerX - 17, 196]], '#f6ead2');
  const band = v.lighthouseBand ? '#1f8a8a' : '#c9403d';
  poly(ctx, [[towerX - 23, 322], [towerX + 23, 322], [towerX + 21, 288], [towerX - 21, 288]], band);
  poly(ctx, [[towerX - 20, 262], [towerX + 20, 262], [towerX + 18, 232], [towerX - 18, 232]], '#c9403d');
  rect(ctx, towerX - 24, 182, 48, 14, '#37415c');           // gallery
  rect(ctx, towerX - 14, 152, 28, 30, '#ffe9a8');           // lamp room
  glow(ctx, towerX, 167, 46, 'rgba(255,220,140,0.65)');
  poly(ctx, [[towerX - 20, 152], [towerX + 20, 152], [towerX, 128]], '#37415c');
  roundRect(ctx, towerX - 7, 326, 14, 28, 6, '#37415c');    // door
  circle(ctx, towerX, 276, 5, '#37415c');

  // A sandy shore for the houses to stand on.
  poly(ctx, [[428, 386], [600, 386], [600, 404], [452, 404]], '#d9b98a');
  poly(ctx, [[428, 386], [600, 386], [600, 392], [440, 392]], '#e8cda0');
  // Shore houses, right.
  const houses = [
    { x: 452, y: 318, w: 58, h: 52, wall: '#f2d5a7', roof: '#a84a3a' },
    { x: 512, y: 306, w: 66, h: 64, wall: '#e8b7a0', roof: '#7a4a6e' },
    { x: 486, y: 262, w: 48, h: 44, wall: '#f6ead2', roof: '#3f6b7a' },
  ];
  for (const h of houses) {
    rect(ctx, h.x, h.y, h.w, h.h, h.wall);
    poly(ctx, [[h.x - 6, h.y], [h.x + h.w + 6, h.y], [h.x + h.w / 2, h.y - 26]], h.roof);
    rect(ctx, h.x + h.w / 2 - 4, h.y - 34, 8, 14, '#8a7a6a');
  }
  // Windows; one of them is a planted difference.
  const win = (x, y, lit) => { rect(ctx, x, y, 11, 14, lit ? '#ffd98a' : '#4a5878'); rect(ctx, x + 5, y, 1.6, 14, '#6a5a4a'); };
  win(462, 332, true); win(488, 332, false);
  win(524, 322, true); win(552, 322, !v.houseWindow);
  win(496, 276, true); win(516, 276, false);
  rect(ctx, 532, 344, 14, 26, '#6a4a3a');

  // Sailboat, centre.
  const boatX = 300; const boatY = 408;
  line(ctx, boatX, boatY - 128, boatX, boatY - 6, '#6a4a2f', 5);
  poly(ctx, [[boatX + 4, boatY - 124], [boatX + 4, boatY - 18], [boatX + 66, boatY - 18]], '#fff6e0');
  poly(ctx, [[boatX - 4, boatY - 112], [boatX - 4, boatY - 18], [boatX - 52, boatY - 18]], '#f2d5a7');
  if (v.sailEmblem) star(ctx, boatX + 24, boatY - 62, 15, '#7a4a9e');
  else circle(ctx, boatX + 24, boatY - 62, 13, '#c9403d');
  poly(ctx, [[boatX, boatY - 128], [boatX + 30, boatY - 120], [boatX, boatY - 112]], '#1f8a8a');
  poly(ctx, [[boatX - 62, boatY], [boatX + 72, boatY], [boatX + 48, boatY + 24], [boatX - 40, boatY + 24]], '#8a4a3a');
  rect(ctx, boatX - 62, boatY - 6, 134, 8, '#6a3828');
  circle(ctx, boatX - 24, boatY + 10, 5, '#ffd98a');
  circle(ctx, boatX + 6, boatY + 10, 5, '#ffd98a');
  circle(ctx, boatX + 36, boatY + 10, 5, '#ffd98a');
  ellipse(ctx, boatX + 4, boatY + 34, 66, 6, 'rgba(255,233,176,0.35)');

  // Little fishing boat, left of centre.
  poly(ctx, [[196, 446], [262, 446], [246, 466], [210, 466]], '#3f6b7a');
  line(ctx, 230, 446, 230, 404, '#6a4a2f', 4);
  lantern(ctx, 230, 396, 9, '#ffb35c', true);
  circle(ctx, 214, 438, 7, '#e8b7a0'); // fisher
  poly(ctx, [[204, 446], [224, 446], [220, 432], [208, 432]], '#c9403d');

  // Gulls.
  bird(ctx, 196, 108, 1, '#37415c');
  bird(ctx, 248, 82, 0.8, '#37415c');
  if (!v.gullMissing) bird(ctx, 452, 104, 1.05, '#37415c');
  bird(ctx, 512, 196, 0.75, '#4a5878');
  bird(ctx, 150, 168, 0.7, '#4a5878');

  // Foreground pier with crates, barrels and lantern posts.
  rect(ctx, 0, 500, 600, 40, '#5a4232');
  for (let x = 0; x < 600; x += 48) line(ctx, x, 500, x, 540, '#4a3527', 3);
  rect(ctx, 0, 496, 600, 7, '#6e5138');
  const crate = (x, y, s, color) => {
    rect(ctx, x, y, s, s, color);
    ctx.strokeStyle = 'rgba(70,45,25,0.7)'; ctx.lineWidth = 2;
    ctx.strokeRect(x + 2, y + 2, s - 4, s - 4);
    line(ctx, x, y, x + s, y + s, 'rgba(70,45,25,0.55)', 2);
    line(ctx, x + s, y, x, y + s, 'rgba(70,45,25,0.55)', 2);
  };
  crate(36, 452, 44, '#a87c50'); crate(84, 462, 34, '#96703f'); crate(52, 418, 34, '#b98a58');
  const barrel = (x, y) => {
    ellipse(ctx, x, y, 17, 24, '#7a5636');
    ctx.strokeStyle = '#54391f'; ctx.lineWidth = 3;
    for (const dy of [-13, 0, 13]) { ctx.beginPath(); ctx.ellipse(x, y + dy, 16.5, 5, 0, 0, Math.PI * 2); ctx.stroke(); }
  };
  barrel(452, 472); barrel(488, 476);
  // Rope coil and a bucket.
  ring(ctx, 150, 492, 16, '#c9a86a', 5); ring(ctx, 150, 492, 9, '#b9975a', 4);
  poly(ctx, [[556, 470], [582, 470], [578, 496], [560, 496]], '#8a94a8');
  // Lantern posts; the right-hand lamp is a planted difference.
  const post = (x, lit) => {
    line(ctx, x, 500, x, 428, '#37415c', 5);
    lantern(ctx, x, 414, 13, lit ? '#ffb35c' : '#5a6478', lit);
  };
  post(196, true);
  post(528, !v.lanternDark);
  bunting(ctx, 196, 436, 528, 436, 26, ['#c9403d', '#ffd98a', '#1f8a8a', '#f2d5a7'], 11, 14);
}

// ---------------------------------------------------------------- Plate II
export function paintNightMarket(ctx, v) {
  const rng = makeRng(2202);
  skyGradient(ctx, [[0, '#160f33'], [0.55, '#33245c'], [0.8, '#5c3468'], [1, '#2a1a3d']]);
  starField(ctx, rng, 110, 300);
  // Moon: crescent in the original, full in the twin.
  glow(ctx, 522, 74, 74, 'rgba(255,240,200,0.4)');
  circle(ctx, 522, 74, 30, '#ffedb8');
  if (!v.fullMoon) circle(ctx, 536, 64, 26, '#1d1440');
  else { circle(ctx, 512, 66, 5, '#e8d5a0'); circle(ctx, 530, 84, 4, '#e8d5a0'); }
  // Rooftop silhouettes.
  poly(ctx, [[0, 300], [0, 210], [70, 176], [140, 210], [140, 300]], '#241743');
  poly(ctx, [[440, 300], [440, 196], [520, 160], [600, 196], [600, 300]], '#20143d');
  for (let i = 0; i < 16; i++) {
    const x = range(rng, 14, 580); const y = range(rng, 216, 286);
    if (x > 150 && x < 430) continue;
    rect(ctx, x, y, 9, 12, rng() > 0.4 ? '#ffd98a' : '#3d2c66');
  }
  // Strings of lanterns across the street.
  const stringLights = (x1, y1, x2, y2, sag, count, palette) => {
    ctx.strokeStyle = 'rgba(20,12,40,0.9)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2); ctx.stroke();
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
      const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
      line(ctx, x, y, x, y + 8, '#241743', 2);
      lantern(ctx, x, y + 20, 11, palette[i % palette.length], true);
    }
  };
  stringLights(-10, 96, 610, 76, 44, 9, ['#e8546e', '#ffb35c', '#ffd98a', '#5fd6ae']);
  stringLights(-10, 168, 610, 188, 38, 8, ['#ffb35c', '#e8546e', '#8a6fc9', '#ffd98a']);
  // The great central lantern: its colour is a planted difference.
  line(ctx, 300, 108, 300, 138, '#241743', 3);
  lantern(ctx, 300, 168, 30, v.greatLantern ? '#2fae8f' : '#e8546e', true);
  text(ctx, '✦', 300, 168, 26, '#fff3d6');

  // Ground: cobbles catching the light.
  rect(ctx, 0, 452, 600, 88, '#2e1f4d');
  for (let i = 0; i < 70; i++) {
    const x = rng() * 600; const y = range(rng, 458, 534);
    ctx.globalAlpha = range(rng, 0.12, 0.4);
    ellipse(ctx, x, y, range(rng, 9, 20), 4.5, pickWarm(rng));
  }
  ctx.globalAlpha = 1;
  function pickWarm(r) { return ['#ffb35c', '#e8546e', '#ffd98a', '#5fd6ae'][Math.floor(r() * 4)]; }

  // A market stall: posts, striped awning, counter, goods.
  const stall = (x, w, stripeA, stripeB, sign, signColor) => {
    rect(ctx, x + 6, 300, 7, 158, '#5a3d2a');
    rect(ctx, x + w - 13, 300, 7, 158, '#5a3d2a');
    for (let i = 0; i < 8; i++) {
      const sx = x - 8 + i * ((w + 16) / 8);
      poly(ctx, [[sx, 268], [sx + (w + 16) / 8, 268], [sx + (w + 16) / 8 - 5, 306], [sx - 5, 306]],
        i % 2 === 0 ? stripeA : stripeB);
    }
    rect(ctx, x - 10, 262, w + 20, 8, '#4a2f20');
    rect(ctx, x, 404, w, 14, '#7a5636');                    // counter top
    rect(ctx, x + 4, 418, w - 8, 40, '#5f4128');            // counter body
    roundRect(ctx, x + w / 2 - 40, 312, 80, 30, 6, '#2a1a3d');
    ctx.strokeStyle = signColor; ctx.lineWidth = 2;
    ctx.strokeRect(x + w / 2 - 40, 312, 80, 30);
    text(ctx, sign, x + w / 2, 328, 19, signColor, 'center', 'Verdana, sans-serif');
  };
  // Left stall sells tea — or, in the twin, peas.
  stall(34, 196, '#c9403d', '#f6ead2', v.signGlyph ? 'PEAS' : 'TEA', '#ffd98a');
  // Right stall; one awning stripe changes colour in the twin.
  stall(376, 196, '#1f8a8a', '#f6ead2', 'SILK', '#8be9c9');
  if (v.awningStripe) {
    poly(ctx, [[376 - 8 + 3 * (212 / 8), 268], [376 - 8 + 4 * (212 / 8), 268],
               [376 - 8 + 4 * (212 / 8) - 5, 306], [376 - 8 + 3 * (212 / 8) - 5, 306]], '#e8b34b');
  }

  // Goods on the counters: jars, teapots, bolts of silk.
  const jar = (x, y, color) => {
    ellipse(ctx, x, y, 13, 16, color);
    rect(ctx, x - 7, y - 20, 14, 6, '#8a6a4a');
    ellipse(ctx, x - 4, y - 5, 4, 7, 'rgba(255,255,255,0.35)');
  };
  jar(70, 386, '#5fd6ae'); jar(104, 388, '#e8546e'); jar(138, 386, '#ffb35c');
  ellipse(ctx, 186, 390, 17, 12, '#37415c');                 // teapot
  poly(ctx, [[200, 386], [216, 378], [202, 394]], '#37415c');
  ring(ctx, 172, 388, 8, '#37415c', 3.5);
  circle(ctx, 186, 376, 4, '#ffd98a');
  for (let i = 0; i < 4; i++) {                             // silk bolts
    const colors = ['#e8546e', '#8a6fc9', '#2fae8f', '#e8b34b'];
    roundRect(ctx, 404 + i * 34, 362, 26, 42, 5, colors[i]);
    rect(ctx, 404 + i * 34, 380, 26, 5, 'rgba(255,255,255,0.4)');
  }
  lantern(ctx, 552, 382, 12, '#ffd98a', true);

  // Steam curls over a soup pot between the stalls.
  ellipse(ctx, 300, 448, 34, 12, '#37415c');
  rect(ctx, 268, 448, 64, 26, '#2c3550');
  ellipse(ctx, 300, 446, 30, 9, '#ffb35c');
  ctx.strokeStyle = 'rgba(240,235,255,0.75)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (const dx of [-16, 0, 16]) {
    ctx.beginPath();
    ctx.moveTo(300 + dx, 430);
    ctx.bezierCurveTo(292 + dx, 412, 310 + dx, 402, 300 + dx, 384);
    ctx.stroke();
  }
  // Crates of fruit in front; the left crate changes fruit in the twin.
  const fruitCrate = (x, y, fruit) => {
    rect(ctx, x, y, 74, 34, '#7a5636');
    ctx.strokeStyle = 'rgba(60,38,20,0.8)'; ctx.lineWidth = 2; ctx.strokeRect(x + 2, y + 2, 70, 30);
    for (let i = 0; i < 5; i++) circle(ctx, x + 12 + i * 13, y - 2, 8.5, fruit);
    for (let i = 0; i < 4; i++) circle(ctx, x + 18 + i * 13, y - 14, 8.5, fruit);
  };
  fruitCrate(168, 478, v.fruitPile ? '#9ec94f' : '#f28c3c');
  fruitCrate(356, 482, '#c9403d');
  // The market cat on a crate, tail up or down.
  rect(ctx, 470, 452, 62, 40, '#6e5138');
  ctx.strokeStyle = 'rgba(60,38,20,0.8)'; ctx.lineWidth = 2; ctx.strokeRect(472, 454, 58, 36);
  cat(ctx, 498, 436, 1.05, '#241743', { tailUp: !v.catTail, eyesOpen: true });
  // Paper fan and stools.
  poly(ctx, [[96, 492], [66, 462], [126, 462]], '#e8546e');
  for (let i = -2; i <= 2; i++) line(ctx, 96, 492, 96 + i * 14, 462, '#ffd98a', 1.6);
  rect(ctx, 250, 492, 34, 8, '#5a3d2a'); rect(ctx, 256, 500, 6, 22, '#5a3d2a'); rect(ctx, 272, 500, 6, 22, '#5a3d2a');
}

// --------------------------------------------------------------- Plate III
export function paintObservatory(ctx, v) {
  const rng = makeRng(3303);
  skyGradient(ctx, [[0, '#0a1230'], [0.5, '#1b2a5c'], [0.78, '#2e4a7a'], [1, '#16264d']]);
  starField(ctx, rng, 150, 360);
  // Aurora ribbons.
  for (const [offset, color] of [[0, 'rgba(95,214,174,0.30)'], [26, 'rgba(138,111,201,0.26)'], [52, 'rgba(95,190,230,0.20)']]) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-20, 120 + offset);
    ctx.bezierCurveTo(150, 40 + offset, 330, 170 + offset, 620, 70 + offset);
    ctx.lineTo(620, 118 + offset);
    ctx.bezierCurveTo(330, 218 + offset, 150, 92 + offset, -20, 168 + offset);
    ctx.closePath(); ctx.fill();
  }
  // The dipper; the twin grows one extra star.
  const dipper = [[84, 96], [118, 82], [152, 84], [182, 102], [214, 96], [222, 128], [188, 134]];
  ctx.strokeStyle = 'rgba(200,220,255,0.5)'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  dipper.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  for (const [x, y] of dipper) { sparkle(ctx, x, y, 7, '#eaf2ff'); circle(ctx, x, y, 2.6, '#ffffff'); }
  if (v.extraStar) { sparkle(ctx, 150, 128, 8, '#ffe9a8'); circle(ctx, 150, 128, 3, '#fff6d8'); }
  // Moon.
  glow(ctx, 548, 116, 56, 'rgba(230,238,255,0.35)');
  circle(ctx, 548, 116, 23, '#eef2ff');
  circle(ctx, 540, 108, 5, '#ccd6ee'); circle(ctx, 556, 124, 4, '#ccd6ee');

  // Snow peaks.
  const peak = (x, base, h, w, shade) => {
    poly(ctx, [[x - w / 2, base], [x, base - h], [x + w / 2, base]], shade);
    poly(ctx, [[x - w * 0.16, base - h * 0.72], [x, base - h], [x + w * 0.16, base - h * 0.72],
               [x + w * 0.06, base - h * 0.8], [x - w * 0.05, base - h * 0.78]], '#eef4ff');
  };
  peak(90, 420, 210, 300, '#33477a');
  peak(300, 430, 160, 340, '#2a3c68');
  peak(520, 420, 230, 300, '#33477a');
  // Snowfield.
  poly(ctx, [[0, 452], [180, 424], [420, 440], [600, 428], [600, 540], [0, 540]], '#dfe9f8');
  poly(ctx, [[0, 500], [260, 478], [600, 496], [600, 540], [0, 540]], '#cddcf2');
  for (let i = 0; i < 40; i++) {
    const x = rng() * 600; const y = range(rng, 452, 534);
    sparkle(ctx, x, y, range(rng, 2, 4.5), 'rgba(255,255,255,0.9)');
  }
  // Pine forest; one tree loses its snow in the twin.
  const pines = [[36, 470, 92], [76, 486, 116], [540, 478, 104], [572, 462, 84], [508, 492, 122], [452, 470, 76]];
  pines.forEach(([x, y, h], i) => {
    const bare = v.pineSnow && i === 4;
    pineTree(ctx, x, y, h, '#4a3527', '#1f4d3d', bare ? null : '#eef4ff');
  });

  // The observatory: stone drum, dome, slit and telescope.
  rect(ctx, 292, 330, 168, 118, '#8a90a8');
  for (let row = 0; row < 5; row++) {
    line(ctx, 292, 354 + row * 24, 460, 354 + row * 24, 'rgba(70,76,100,0.6)', 2);
    for (let x = 316 + (row % 2) * 24; x < 460; x += 48) line(ctx, x, 330 + row * 24, x, 354 + row * 24, 'rgba(70,76,100,0.6)', 2);
  }
  ctx.fillStyle = '#4a5878';
  ctx.beginPath(); ctx.arc(376, 332, 92, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(220,232,255,0.5)'; ctx.lineWidth = 2;
  for (const f of [-0.66, -0.33, 0, 0.33, 0.66]) {
    ctx.beginPath(); ctx.ellipse(376, 332, Math.abs(f) * 92 + 2, 92, 0, Math.PI, Math.PI * 2); ctx.stroke();
  }
  // Dome slit: open and dark, or shut and pale in the twin.
  ctx.save();
  ctx.beginPath(); ctx.arc(376, 332, 92, Math.PI, 0); ctx.closePath(); ctx.clip();
  poly(ctx, [[362, 332], [376, 236], [392, 332]], v.domeSlit ? '#9fb2d4' : '#101a38');
  ctx.restore();
  // Telescope poking through; its angle is a planted difference.
  ctx.save();
  ctx.translate(376, 300);
  ctx.rotate(v.telescopeAngle ? -0.98 : -0.62);
  roundRect(ctx, -13, -118, 26, 118, 9, '#c9a86a');
  rect(ctx, -16, -124, 32, 14, '#8a6a3a');
  rect(ctx, -13, -70, 26, 8, '#8a6a3a');
  rect(ctx, -13, -34, 26, 8, '#8a6a3a');
  circle(ctx, 0, -117, 8, '#bfe3ff');
  ctx.restore();
  circle(ctx, 376, 306, 13, '#37415c');
  // Flag on the dome; its colour changes in the twin.
  line(ctx, 452, 332, 452, 258, '#d8deeF', 3);
  poly(ctx, [[452, 258], [486, 267], [452, 278]], v.flagColor ? '#e8b34b' : '#c9403d');
  // Observatory door and windows.
  roundRect(ctx, 360, 392, 32, 56, 14, '#4a3527');
  circle(ctx, 384, 422, 3, '#ffd98a');
  const win = (x, y, lit) => { roundRect(ctx, x, y, 16, 22, 7, lit ? '#ffd98a' : '#2c3a5c'); };
  win(316, 366, true); win(420, 366, true); win(316, 404, false); win(420, 404, true);

  // Astronomer's cabin, left; one window goes dark in the twin.
  rect(ctx, 96, 404, 104, 62, '#6e5138');
  for (let y = 414; y < 466; y += 12) line(ctx, 96, y, 200, y, 'rgba(50,34,20,0.55)', 2);
  poly(ctx, [[86, 406], [210, 406], [148, 362]], '#4a3527');
  poly(ctx, [[86, 406], [210, 406], [196, 392], [100, 392]], '#eef4ff');
  rect(ctx, 176, 366, 12, 26, '#7a6a5a');
  ctx.strokeStyle = 'rgba(240,245,255,0.8)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(182, 362); ctx.bezierCurveTo(172, 344, 194, 336, 186, 318); ctx.stroke();
  roundRect(ctx, 112, 420, 22, 24, 4, v.cabinWindow ? '#2c3a5c' : '#ffd98a');
  line(ctx, 123, 420, 123, 444, '#6e5138', 2.5);
  roundRect(ctx, 158, 420, 22, 24, 4, '#ffd98a');
  line(ctx, 169, 420, 169, 444, '#6e5138', 2.5);
  roundRect(ctx, 136, 438, 20, 28, 8, '#4a3527');
  // Firewood stack.
  for (let i = 0; i < 6; i++) {
    const x = 214 + (i % 3) * 15; const y = 456 - Math.floor(i / 3) * 13;
    circle(ctx, x, y, 7, '#a87c50'); ring(ctx, x, y, 4, '#7a5636', 1.6);
  }
  // A sled in the snow; its paint changes in the twin.
  const sled = v.sledColor ? '#1f8a8a' : '#c9403d';
  ctx.strokeStyle = sled; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(216, 502); ctx.lineTo(300, 502); ctx.quadraticCurveTo(318, 502, 316, 488); ctx.stroke();
  for (const dx of [228, 252, 276]) line(ctx, dx, 502, dx, 488, sled, 4);
  rect(ctx, 220, 480, 84, 9, sled);
  roundRect(ctx, 238, 462, 40, 19, 4, '#8a6a4a');            // crate on the sled
  line(ctx, 238, 471, 278, 471, '#6a4f30', 2);
  // Footprints from cabin to observatory.
  ctx.fillStyle = 'rgba(140,165,205,0.8)';
  for (let i = 0; i < 7; i++) {
    ellipse(ctx, 222 + i * 20, 478 + (i % 2) * 9, 6, 3.4, 'rgba(140,165,205,0.8)', 0.4);
  }
  // Snowman keeping watch.
  circle(ctx, 512, 500, 20, '#f4f8ff'); circle(ctx, 512, 468, 14, '#f4f8ff');
  circle(ctx, 507, 465, 2, '#24304d'); circle(ctx, 517, 465, 2, '#24304d');
  poly(ctx, [[512, 468], [528, 472], [512, 474]], '#f28c3c');
  line(ctx, 498, 486, 476, 472, '#6a4a2f', 3.5);
  line(ctx, 526, 486, 548, 474, '#6a4a2f', 3.5);
  rect(ctx, 500, 478, 24, 7, '#c9403d');
}
