// Painting primitives shared by every plate in the atlas. All art is
// original vector drawing on canvas: no images, fonts or network assets.
import { range } from './random.js';

export function skyGradient(ctx, stops, height = 540) {
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  for (const [at, color] of stops) grad.addColorStop(at, color);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 600, height);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rotation = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fill();
}

export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function ring(ctx, x, y, r, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

// A soft radial glow, for lanterns, moons and lit windows.
export function glow(ctx, x, y, r, color) {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, color);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function star(ctx, x, y, r, color, points = 5, rotation = -Math.PI / 2) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const angle = rotation + (i * Math.PI) / points;
    const px = x + Math.cos(angle) * rad;
    const py = y + Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function sparkle(ctx, x, y, r, color) {
  star(ctx, x, y, r, color, 4);
}

// A field of stars; the seed makes both panels agree.
export function starField(ctx, rng, count, maxY, color = '#ffffff') {
  for (let i = 0; i < count; i++) {
    const x = rng() * 600;
    const y = rng() * maxY;
    const r = range(rng, 0.8, 2.2);
    ctx.globalAlpha = range(rng, 0.35, 1);
    circle(ctx, x, y, r, color);
    if (r > 1.9) sparkle(ctx, x, y, r * 3.2, color);
  }
  ctx.globalAlpha = 1;
}

export function cloud(ctx, x, y, scale, color) {
  ellipse(ctx, x, y, 46 * scale, 17 * scale, color);
  ellipse(ctx, x - 34 * scale, y + 5 * scale, 32 * scale, 13 * scale, color);
  ellipse(ctx, x + 36 * scale, y + 5 * scale, 34 * scale, 14 * scale, color);
  ellipse(ctx, x + 4 * scale, y - 11 * scale, 30 * scale, 15 * scale, color);
}

export function pineTree(ctx, x, y, h, trunk, needles, snow = null) {
  rect(ctx, x - 3, y - h * 0.16, 6, h * 0.16, trunk);
  for (let tier = 0; tier < 3; tier++) {
    const w = h * (0.42 - tier * 0.1);
    const baseY = y - h * (0.1 + tier * 0.26);
    poly(ctx, [[x - w / 2, baseY], [x + w / 2, baseY], [x, baseY - h * 0.42]], needles);
    if (snow) {
      poly(ctx, [[x - w * 0.22, baseY - h * 0.24], [x + w * 0.22, baseY - h * 0.24], [x, baseY - h * 0.42]], snow);
    }
  }
}

export function lantern(ctx, x, y, r, body, lit = true) {
  if (lit) glow(ctx, x, y, r * 3.4, 'rgba(255,190,90,0.5)');
  ellipse(ctx, x, y, r * 0.82, r, body);
  ctx.strokeStyle = 'rgba(90,40,20,0.55)';
  ctx.lineWidth = 1.4;
  for (const f of [-0.55, -0.28, 0, 0.28, 0.55]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(f) * r + 1.5, r, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rect(ctx, x - r * 0.34, y - r - 4, r * 0.68, 5, '#7a4a21');
  rect(ctx, x - r * 0.34, y + r - 1, r * 0.68, 5, '#7a4a21');
  line(ctx, x, y + r + 4, x, y + r + 16, '#e8b34b', 2.5);
}

// A string of bunting between two points, sagging in the middle.
export function bunting(ctx, x1, y1, x2, y2, sag, colors, flags = 9, flagSize = 15) {
  ctx.strokeStyle = 'rgba(60,40,30,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  ctx.stroke();
  for (let i = 0; i < flags; i++) {
    const t = (i + 0.5) / flags;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
    poly(ctx, [[x - flagSize / 2, y], [x + flagSize / 2, y], [x, y + flagSize * 1.25]], colors[i % colors.length]);
  }
}

// A sitting cat silhouette; tailUp and eyesOpen vary for planted differences.
export function cat(ctx, x, y, scale, color, { tailUp = true, eyesOpen = true } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 0, 0, 17, 13, color);                 // body
  circle(ctx, -13, -13, 10, color);                  // head
  poly(ctx, [[-21, -19], [-19, -29], [-13, -21]], color); // ears
  poly(ctx, [[-12, -21], [-6, -29], [-4, -18]], color);
  ctx.strokeStyle = color;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (tailUp) { ctx.moveTo(15, 2); ctx.quadraticCurveTo(28, -6, 24, -24); }
  else { ctx.moveTo(15, 4); ctx.quadraticCurveTo(30, 8, 34, -2); }
  ctx.stroke();
  if (eyesOpen) {
    circle(ctx, -16.5, -14, 1.7, '#ffe9a8');
    circle(ctx, -9.5, -14, 1.7, '#ffe9a8');
  } else {
    line(ctx, -18.5, -14, -14.5, -14, '#ffe9a8', 1.6);
    line(ctx, -11.5, -14, -7.5, -14, '#ffe9a8', 1.6);
  }
  ctx.restore();
}

// A simple bird in flight: two arcs for wings.
export function bird(ctx, x, y, scale, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 8 * scale, y, 8 * scale, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 8 * scale, y, 8 * scale, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function text(ctx, value, x, y, size, color, align = 'center', font = 'Georgia, serif') {
  ctx.fillStyle = color;
  ctx.font = `bold ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}
