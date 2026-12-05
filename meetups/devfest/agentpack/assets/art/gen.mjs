// Draws every device SVG in this folder: bun gen.mjs
// Orthographic projection, back-face culled convex slabs, paper-filled faces for hidden-line removal.
import { writeFileSync } from 'node:fs';
import assert from 'node:assert';
import { markPath } from '../icons.js';
const dir = new URL('.', import.meta.url).pathname;
const add = (...v) => v.reduce((a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]);
const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1], DOWN = [0, -1, 0], BACK = [0, 0, -1];
const r = n => +n.toFixed(3);

const CAM = [-32, 24]; // one isometric angle for everything
let cam, k, box, off;
function rot([x, y, z]) {
  const [a, b] = cam.map(d => d * Math.PI / 180);
  const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = -x * Math.sin(a) + z * Math.cos(a);
  return [x1, y * Math.cos(b) - z1 * Math.sin(b), y * Math.sin(b) + z1 * Math.cos(b)];
}
const P = p => { const q = rot(add(p, off)); return [q[0] * k, -q[1] * k]; };
const D = p => { const q = rot(p); return [q[0] * k, -q[1] * k]; };
const see = p => { box[0] = Math.min(box[0], p[0]); box[1] = Math.min(box[1], p[1]); box[2] = Math.max(box[2], p[0]); box[3] = Math.max(box[3], p[1]); return p; };
const pt = p => p.map(r).join(' ');

const PAPER = 'style="fill:var(--paper,#f3f1ea)"';
const NS = 'vector-effect="non-scaling-stroke"';
const EDGE = `stroke-width="1.4" ${NS}`;
const poly = (pts, extra = '') => `<path d="M${pts.map(p => pt(see(P(p)))).join('L')}Z" ${PAPER} ${EDGE} ${extra}/>`;
const line = (pts, extra = '') => `<path d="M${pts.map(p => pt(see(P(p)))).join('L')}" fill="none" stroke-width="1" ${NS} ${extra}/>`;

const chamfer = (w, h, c) => c ? [[c, 0], [w - c, 0], [w, c], [w, h - c], [w - c, h], [c, h], [0, h - c], [0, c]] : [[0, 0], [w, 0], [w, h], [0, h]];
// slab: front face spans O + u*U + v*V (V points "down" the face); body extends T behind it.
function slab(O, U, V, W, H, T, c = 0) {
  const N = cross(V, U), B = mul(N, -T);
  const front = chamfer(W, H, c).map(([u, v]) => add(O, mul(U, u), mul(V, v)));
  const back = front.map(p => add(p, B));
  let s = '';
  front.forEach((p, i) => {
    const q = front[(i + 1) % front.length];
    if (rot(cross(add(q, mul(p, -1)), N))[2] < -1e-6) s += poly([p, q, add(q, B), add(p, B)]);
  });
  s += rot(N)[2] > 0 ? poly(front) : poly(back);
  [...front, ...back].forEach(p => see(P(p)));
  return s;
}
// box by min corner + size
const cube = (x, y, z, w, h, d, c = 0) => slab([x, y + h, z + d], X, DOWN, w, h, d, c);

// 2D drawing in the local coordinates of a plane (u right, v down)
function matrix(O, U, V) { const u = D(U), v = D(V), o = P(O); return [...u, ...v, ...o].map(n => +n.toFixed(5)).join(' '); }
function on(O, U, V, body) { return `<g transform="matrix(${matrix(O, U, V)})">${body}</g>`; }
const front = (x, y, z, body) => on([x, y, z], X, DOWN, body);   // x,y = top-left
const side = (x, y, z, body) => on([x, y, z], BACK, DOWN, body); // +x face, y,z = top-front corner
const top = (x, y, z, body) => on([x, y, z], X, Z, body);        // x,z = back-left corner
const R = (x, y, w, h, e = '') => `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" fill="none" stroke-width=".9" ${NS} ${e}/>`;
const F = (x, y, w, h, o = .85) => `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" fill="currentColor" fill-opacity="${o}" stroke="none"/>`;
const C = (x, y, rad, e = '') => `<circle cx="${r(x)}" cy="${r(y)}" r="${r(rad)}" fill="none" stroke-width=".9" ${NS} ${e}/>`;
const L = (x1, y1, x2, y2, e = '') => `<path d="M${r(x1)} ${r(y1)}L${r(x2)} ${r(y2)}" fill="none" stroke-width=".9" ${NS} ${e}/>`;
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const screw = (x, y, s = 3) => C(x, y, s) + L(x - s * .6, y, x + s * .6, y) + L(x, y - s * .6, x, y + s * .6);
const screws = (w, h, m = 7) => screw(m, m) + screw(w - m, m) + screw(m, h - m) + screw(w - m, h - m);
const slots = (x, y, n, w, h, gap) => many(n, i => R(x + i * (w + gap), y, w, h));
const holes = (x, y, cols, rows, g, s = 1.4) => many(cols * rows, i => C(x + (i % cols) * g + (Math.floor(i / cols) % 2) * g / 2, y + Math.floor(i / cols) * g, s));
const fan = (x, y, rad) => C(x, y, rad) + C(x, y, rad * .9) + C(x, y, rad * .28) + many(9, i => { const a = i * Math.PI * 2 / 9, p = (t, m) => `${r(x + Math.cos(a + t) * rad * m)} ${r(y + Math.sin(a + t) * rad * m)}`; return `<path d="M${p(0, .28)}Q${p(.15, .65)} ${p(.65, .88)}" fill="none" stroke-width=".8" ${NS}/>`; });
const chip = (x, y, w, h) => R(x, y, w, h) + R(x + 3, y + 3, w - 6, h - 6) + many(Math.floor(w / 5) - 1, i => L(x + 5 + i * 5, y - 3, x + 5 + i * 5, y) + L(x + 5 + i * 5, y + h, x + 5 + i * 5, y + h + 3));
const traces = (x, y, n, len) => many(n, i => `<path d="M${x} ${y + i * 4}h${len - i * 6}l8 8h${14 + i * 3}" fill="none" stroke-width=".6" stroke-opacity=".6" ${NS}/>`);
// the mount for UI crops: untransformed W x H rect, placed by its matrix
let screen;
function screenRect(O, U, V, W, H) {
  const pts = [[0, 0], [W, 0], [W, H], [0, H]].map(([u, v]) => see(P(add(O, mul(U, u), mul(V, v)))));
  screen = { w: W, h: H, m: matrix(O, U, V), pts };
  return `<rect id="screen" width="${W}" height="${H}" transform="matrix(${screen.m})" fill="currentColor" fill-opacity=".05" stroke-width="1" ${NS}/>`;
}

// ---------- devices: each returns layers in painter's order ----------
const layer = (id, offset, label, anchor, draw, guides = [], tagSide) => ({ id, offset, label, anchor, draw, guides, tagSide });

function laptop() {
  const t = 16 * Math.PI / 180, V = [0, -Math.cos(t), Math.sin(t)], N = cross(V, X);
  const hinge = [0, 14, -118], up = mul(V, -1);
  const lid = (u, v, n = 0) => add(hinge, mul(up, 236), mul(X, u - 180), mul(V, v), mul(N, n));
  const corners = (y) => [[-180, y, -120], [180, y, -120], [180, y, 120], [-180, y, 120]];
  return { cam: CAM, layers: [
    layer('lid-shell', [0, 40, -150], 'Lid shell', lid(0, 20), () => slab(lid(0, 0, -3), X, V, 360, 236, 5, 8)
      + on(lid(0, 0, -3), X, V, R(10, 10, 340, 216) + screws(360, 236, 18) + R(150, 100, 60, 36) + traces(40, 180, 4, 70)), [lid(8, 8), lid(352, 8), lid(352, 228)]),
    layer('display', [0, 0, 0], 'Display panel', lid(360, 60), () => slab(lid(0, 0), X, V, 360, 236, 3, 8)
      + on(lid(0, 0), X, V, R(5, 5, 350, 226) + C(180, 10, 2.2) + C(190, 10, .8) + R(150, 229, 60, 4))
      + screenRect(lid(14, 18), X, V, 332, 208)),
    layer('bottom', [0, -150, 0], 'Bottom case', [180, 0, 40], () => cube(-180, 0, -120, 360, 9, 240, 3)
      + top(-180, 9, -120, R(8, 8, 344, 224) + screws(360, 240, 16) + slots(100, 20, 20, 3, 22, 5) + R(30, 200, 40, 14) + R(290, 200, 40, 14))
      + front(-180, 9, 120, L(20, 6, 70, 6) + L(290, 6, 340, 6)), corners(9)),
    layer('board', [0, -65, 0], 'Logic board, fans, battery', [180, 8, -50], () => cube(-170, 5, -110, 340, 3, 120)
      + top(-170, 8, -110, fan(48, 55, 36) + fan(292, 55, 36) + chip(145, 32, 50, 42) + chip(100, 38, 26, 30) + chip(214, 38, 26, 30) + traces(98, 82, 6, 80) + slots(105, 10, 14, 5, 10, 4) + screws(340, 120, 6))
      + many(3, i => cube(-168 + i * 113, 5, 20, 108, 4, 92, 4) + top(-168 + i * 113, 9, 20, R(6, 6, 96, 80) + L(14, 70, 60, 70) + L(14, 76, 44, 76))), corners(8)),
    layer('deck', [0, 40, 0], 'Keyboard deck', [-180, 14, 80], () => cube(-180, 9, -120, 360, 5, 240, 3)
      + top(-180, 14, -120, R(60, 3, 240, 6) + R(19, 20, 322, 118)
        + many(5, row => many(row === 4 ? 0 : 14, i => R(23 + i * 22.6, 24 + row * 22, 19, row ? 18 : 12, 'rx="1.5"')))
        + [23, 46, 69, 92].map(x => R(x, 112, 20, 20)).join('') + R(115, 112, 130, 20) + [248, 271, 294, 317].map(x => R(x, 112, 19, 20)).join('')
        + R(115, 150, 130, 78, 'rx="3"') + holes(6, 30, 2, 24, 4, .8) + holes(346, 30, 2, 24, 4, .8))
      + side(180, 14, 120, R(130, 1.2, 18, 2.6) + R(156, 1.2, 18, 2.6) + R(184, 1.2, 12, 2.6) + C(212, 2.5, 1.6)), corners(14), 'left'),
  ] };
}

function phone() {
  const W = 220, H = 450;
  const s = (z, t) => slab([-W / 2, H / 2, z], X, DOWN, W, H, t, 22);
  const f = (z, body) => front(-W / 2, H / 2, z, body);
  const g = z => [[-W / 2 + 22, H / 2, z], [W / 2, H / 2 - 22, z], [W / 2, -H / 2 + 22, z], [-W / 2 + 22, -H / 2, z]];
  return { cam: CAM, layers: [
    layer('back', [0, 0, -400], 'Back glass and cameras', [W / 2, 150, -8], () => s(-8, 5)
      + f(-8, R(14, 14, 86, 90, 'rx="12"') + [[38, 38], [76, 38], [38, 76]].map(([x, y]) => C(x, y, 15) + C(x, y, 9) + C(x, y, 3)).join('') + C(76, 76, 5) + C(110, 250, 36)), g(-8)),
    layer('board', [0, 0, -210], 'Battery and board', [W / 2, -40, -2], () => s(-2, 4)
      + f(-2, R(14, 150, 130, 250) + R(22, 158, 114, 234) + L(40, 370, 100, 370) + R(14, 18, 192, 118) + chip(30, 34, 48, 48) + chip(96, 34, 32, 30) + chip(142, 40, 44, 52) + traces(30, 102, 5, 100) + R(154, 150, 52, 190) + chip(164, 170, 32, 32) + chip(164, 222, 32, 52) + R(70, 412, 80, 20) + screws(220, 450, 24)), g(-2)),
    layer('frame', [0, 0, 0], 'Frame', [W / 2, -130, 6], () => s(6, 8)
      + f(6, R(8, 8, 204, 434, 'rx="16"') + screws(220, 450, 17) + R(70, 30, 80, 8, 'rx="4"') + R(24, 52, 172, 310) + traces(36, 380, 5, 110) + R(60, 405, 100, 22))
      + side(W / 2, H / 2, 6, R(1.5, 100, 5, 62) + R(1.5, 180, 5, 36)) + on([-W / 2, -H / 2, 6], X, BACK, ''), g(6)),
    layer('display', [0, 0, 220], 'Display', [-W / 2, 90, 11], () => s(11, 4)
      + f(11, R(5, 5, 210, 440, 'rx="18"')) + screenRect([-97.5, 211, 11], X, DOWN, 195, 422)
      + f(11, F(80, 17, 60, 15, .9)), g(11), 'left'),
  ] };
}

function desktop() {
  // monitor at left, tower at right
  const tx = 220, w = 130, h = 330, d = 300, z0 = -d / 2;
  const face = x => [[x, h, z0], [x, h, z0 + d], [x, 0, z0 + d], [x, 0, z0]];
  return { cam: CAM, layers: [
    layer('monitor', [0, 0, 0], 'Monitor', [-300, 242, 0], () =>
      cube(-210, 0, -50, 150, 7, 100, 6) + cube(-150, 7, -30, 30, 72, 12)
      + slab([-325, 272, 0], X, DOWN, 380, 232, 14, 5)
      + front(-325, 272, 0, C(190, 225, 2) + L(330, 225, 360, 225))
      + screenRect([-315, 263, 0], X, DOWN, 360, 208)
      + cube(-250, 0, 105, 210, 9, 74, 4) + top(-250, 9, 105, many(4, row => many(13, i => R(7 + i * 15.2, 6 + row * 13.5, 12, 10))) + R(55, 61, 95, 9))
      + cube(-5, 0, 120, 34, 12, 54, 9) + top(-5, 12, 120, L(17, 4, 17, 22) + R(14, 8, 6, 10)), [], 'left'),
    layer('chassis', [0, 0, 0], 'Chassis, power supply, drives', [tx, h, z0], () =>
      cube(tx, -8, z0 + 15, 20, 8, 30) + cube(tx + w - 20, -8, z0 + 15, 20, 8, 30) + cube(tx + w - 20, -8, z0 + d - 45, 20, 8, 30)
      + cube(tx, 0, z0, 6, h, d) + cube(tx + 6, 0, z0, w - 6, 6, d) + cube(tx + 6, 6, z0, w - 6, h - 6, 6)
      + cube(tx + 6, 6, z0 + 6, w - 14, 72, 130) + side(tx + w - 8, 78, z0 + 136, fan(80, 36, 28) + screws(130, 72) + R(10, 20, 24, 16))
      + many(3, i => cube(tx + 20, 12 + i * 24, z0 + 190, w - 34, 18, 96) + side(tx + w - 14, 30 + i * 24, z0 + 286, R(6, 4, 84, 10) + screw(14, 9, 2.5) + screw(82, 9, 2.5)))
      + line([[tx + w, 6, z0 + d], [tx + w, h, z0 + d], [tx + w, h, z0], [tx + w, 6, z0]]) + line([[tx, h, z0 + d], [tx + w, h, z0 + d]]) + line([[tx + w, 0, z0 + d], [tx + w, 6, z0 + d]]), [], 'left'),
    layer('board', [150, 0, 0], 'Mainboard, cooler, GPU', [tx + 12, h - 20, z0 + 20], () =>
      cube(tx + 8, 84, z0 + 12, 4, 232, 220)
      + side(tx + 12, 316, z0 + 232, screws(220, 232) + chip(92, 52, 54, 54) + R(82, 42, 74, 74) + traces(20, 150, 7, 90) + R(20, 170, 170, 8) + R(20, 205, 170, 8) + R(190, 12, 22, 90) + slots(192, 16, 1, 18, 14, 0) + R(192, 36, 18, 14) + R(192, 56, 18, 22) + chip(160, 135, 30, 30) + many(9, i => C(30 + (i % 3) * 12, 20 + Math.floor(i / 3) * 12, 4)))
      + many(4, i => cube(tx + 12, 190, z0 + 46 + i * 9, 34, 104, 4))
      + cube(tx + 12, 204, z0 + 108, 52, 82, 78) + side(tx + 64, 286, z0 + 186, many(11, i => L(3, 5 + i * 7, 75, 5 + i * 7)) + fan(39, 41, 33))
      + cube(tx + 12, 112, z0 + 30, 74, 28, 200) + side(tx + 86, 140, z0 + 230, fan(52, 14, 12) + fan(100, 14, 12) + fan(148, 14, 12) + R(4, 3, 192, 22))
      + top(tx + 12, 140, z0 + 30, many(24, i => L(8, 10 + i * 7.6, 66, 10 + i * 7.6))), face(tx + 8)),
    layer('front', [0, 0, 130], 'Front panel', [tx, h - 40, z0 + d + 12], () =>
      cube(tx, 0, z0 + d, w, h, 12, 3) + front(tx, h, z0 + d + 12, C(w / 2, 24, 9) + C(w / 2, 24, 4) + R(30, 44, 22, 6) + R(60, 44, 22, 6) + C(96, 47, 4) + R(14, 66, w - 28, 22) + L(20, 77, w - 40, 77) + R(14, 94, w - 28, 22) + holes(18, 136, 17, 30, 5.6, 1.5) + R(12, 128, w - 24, 184)),
      [[tx, h, z0 + d], [tx + w, h, z0 + d], [tx + w, 0, z0 + d]], 'left'),
    layer('side-panel', [330, 0, 0], 'Side panel', [tx + w + 5, 90, z0 + d - 30], () =>
      cube(tx + w, 0, z0, 5, h, d) + side(tx + w + 5, h, z0 + d, R(18, 20, d - 36, h - 40) + screws(d, h, 9) + many(16, i => L(40 + i * 8, h - 90, 64 + i * 8, h - 42)) + R(d - 22, 140, 7, 50)), face(tx + w)),
    layer('top', [0, 120, 0], 'Top vent', [tx, h + 8, z0 + 40], () => cube(tx, h, z0, w, 8, d + 12, 2) + top(tx, h + 8, z0, R(14, 24, w - 28, 220) + holes(20, 31, 17, 38, 5.6, 1.4) + C(24, 275, 6) + R(40, 270, 18, 9) + R(64, 270, 18, 9)),
      [[tx, h, z0], [tx + w, h, z0], [tx + w, h, z0 + d], [tx, h, z0 + d]], 'left'),
  ] };
}

function homeServer() {
  const w = 280, d = 220, x = -w / 2, z = -d / 2, zf = d / 2;
  const post = (px, pz) => cube(px, 0, pz, 12, 330, 12) + front(px, 330, pz + 12, many(26, i => R(4, 9 + i * 12, 4, 4)));
  const unit = (y, h, body, sideBody = '') => cube(x + 4, y, z + 8, w - 8, h, d - 16) + front(x + 4, y + h, zf - 8, screws(w - 8, h, 5) + body)
    + side(-x - 4, y + h, zf - 8, slots(24, 8, 12, 3, h - 16, 5) + sideBody)
    + [x - 8, -x - 4].map(ex => cube(ex, y, zf - 8, 12, h, 3) + front(ex, y + h, zf - 5, C(6, 7, 2.2) + C(6, h - 7, 2.2))).join('');
  const g = (y, h) => [[x + 4, y + h, zf - 8], [-x - 4, y + h, zf - 8], [-x - 4, y, zf - 8]];
  return { cam: CAM, layers: [
    layer('frame', [0, 0, 0], 'Open rack frame', [-x, 200, zf - 6], () =>
      cube(x - 16, -14, z - 10, w + 32, 14, d + 20, 4) + [x - 16, -x - 6].map(c => cube(c, -28, zf - 18, 22, 14, 22) + cube(c, -28, z, 22, 14, 22)).join('')
      + post(x - 12, z) + post(-x, z) + post(x - 12, zf - 12) + post(-x, zf - 12), []),
    layer('ups', [0, -120, 80], 'Battery backup', [x, 40, zf], () => unit(10, 62, R(22, 12, 60, 38) + L(30, 38, 74, 38) + C(110, 31, 12) + L(110, 22, 110, 31) + slots(140, 14, 14, 3, 34, 5)), g(10, 62), 'left'),
    layer('storage', [0, -40, 150], 'Storage, four drive bays', [x, 120, zf], () => unit(82, 76, many(4, i => R(18 + i * 60, 9, 54, 58) + R(22 + i * 60, 13, 46, 40) + holes(27 + i * 60, 18, 6, 5, 6.6, 1.6) + R(22 + i * 60, 56, 34, 8) + C(63 + i * 60, 60, 2))), g(82, 76), 'left'),
    layer('drive', [0, -40, 300], 'Drive on its sled', [9, 140, zf + 8], () => (off.some(Boolean) ? cube(-57, 91, zf - 128, 52, 22, 120) + top(-57, 113, zf - 128, R(5, 5, 42, 110) + C(26, 44, 18) + C(26, 44, 4) + L(40, 100, 28, 58) + R(10, 88, 20, 18))
      + side(-5, 113, zf - 8, screw(12, 11) + screw(60, 11) + screw(108, 11)) : '') + cube(-58, 91, zf - 8, 54, 58, 6) + front(-58, 149, zf - 2, R(5, 4, 44, 38) + holes(10, 10, 6, 5, 6.6, 1.6) + R(8, 46, 30, 7)), [[-57, 113, zf - 8], [-5, 113, zf - 8], [-5, 91, zf - 8]]),
    layer('nodes', [0, 60, 110], 'Two old mini PCs on a shelf', [x, 182, zf], () => cube(x + 4, 168, z + 8, w - 8, 5, d - 16)
      + [x + 14, 8].map(nx => cube(nx, 173, z + 40, 118, 38, 130, 6) + front(nx, 211, z + 170, C(14, 19, 6) + L(14, 14, 14, 19) + R(30, 15, 14, 8) + R(48, 15, 14, 8) + C(72, 19, 4) + slots(84, 11, 5, 2, 16, 4))
        + top(nx, 211, z + 40, R(10, 10, 98, 110) + holes(30, 28, 11, 12, 6, 1.3))).join(''), g(168, 5), 'left'),
    layer('console', [0, 150, 60], 'Status display', [-x, 262, zf], () => unit(224, 62, F(16, 12, 3, 38, .3) + slots(222, 20, 3, 6, 22, 5)) + screenRect([x + 34, 280, zf - 7.8], X, DOWN, 180, 50), g(224, 62)),
    layer('switch', [0, 250, 90], 'Network switch', [x, 306, zf], () => unit(292, 28, many(12, i => R(18 + i * 18, 8, 14, 12) + L(21 + i * 18, 20, 29 + i * 18, 20) + C(21 + i * 18, 5, .9)) + R(240, 8, 18, 12)) , g(292, 28), 'left'),
    layer('cap', [0, 350, 0], 'Lid', [-x + 10, 342, z + 50], () => cube(x - 16, 330, z - 10, w + 32, 12, d + 20, 4) + top(x - 16, 342, z - 10, R(16, 16, w, d - 12) + screws(w + 32, d + 20, 9) + slots(70, 60, 22, 3, 120, 5)),
      [[x - 6, 330, z], [-x + 6, 330, z], [-x + 6, 330, zf], [x - 6, 330, zf]]),
  ] };
}

function cloudVm() {
  const w = 300, d = 430, x = -w / 2, z = -d / 2;
  const g = y => [[x, y, z], [-x, y, z], [-x, y, z + d], [x, y, z + d]];
  return { cam: CAM, layers: [
    layer('tray', [0, -130, 0], 'Blade tray', [-x, 0, 60], () => cube(x, 0, z, w, 6, d) + top(x, 6, z, screws(w, d, 12) + R(10, 10, w - 20, d - 20))
      + cube(x, 6, z, 5, 40, d) + cube(x + 5, 6, z, w - 5, 40, 5) + front(x, 46, z + 5, R(20, 8, 40, 20) + R(220, 8, 54, 24))
      + side(x + 5, 46, z + d, slots(30, 12, 30, 4, 16, 9)), g(6)),
    layer('board', [0, -40, 0], 'Two CPUs, memory', [-x, 12, -40], () => cube(x + 10, 7, z + 10, w - 20, 4, 300)
      + top(x + 10, 11, z + 10, screws(280, 300) + traces(14, 232, 8, 150) + chip(200, 240, 38, 38) + R(14, 14, 60, 30) + R(86, 14, 60, 30) + slots(170, 14, 6, 10, 30, 6))
      + [x + 78, x + 176].map(cx => cube(cx, 11, z + 90, 50, 26, 70) + top(cx, 37, z + 90, many(13, i => L(4 + i * 3.5, 4, 4 + i * 3.5, 66)))).join('')
      + [0, 1, 2, 3, 4, 5].map(i => cube(x + 20 + i * 9, 11, z + 80, 4, 24, 120)).join('')
      + [0, 1, 2, 3, 4, 5].map(i => cube(-x - 66 + i * 9, 11, z + 80, 4, 24, 120)).join(''), g(11)),
    layer('fans', [0, 55, 20], 'Fan wall', [-x, 40, z + 336], () => many(5, i => cube(x + 8 + i * 57, 8, z + 318, 54, 38, 30) + front(x + 8 + i * 57, 46, z + 348, R(2, 2, 50, 34) + fan(27, 19, 17)) + top(x + 8 + i * 57, 46, z + 318, R(14, 8, 26, 14))), [[x + 8, 8, z + 348], [x + 290, 8, z + 348]]),
    layer('bays', [0, 0, 200], 'Drive bays and handles', [x, 20, z + d], () => cube(x, 6, z + 358, w, 40, 72)
      + front(x, 46, z + d, many(4, i => R(22 + i * 62, 5, 56, 30) + holes(27 + i * 62, 10, 6, 4, 6.4, 1.6) + R(62 + i * 62, 9, 11, 22)) + C(11, 12, 4) + C(11, 28, 2) + R(274, 8, 18, 8) + R(274, 22, 18, 8))
      + top(x, 46, z + 358, many(4, i => R(22 + i * 62, 8, 56, 56) + screw(50 + i * 62, 36)))
      + [x + 4, -x - 14].map(hx => cube(hx, 14, z + d, 10, 4, 24) + cube(hx, 30, z + d, 10, 4, 24) + cube(hx, 14, z + d + 24, 10, 20, 5)).join(''), [[x, 46, z + 358], [-x, 46, z + 358], [-x, 6, z + 358]], 'left'),
    layer('lid', [0, 165, -20], 'Lid', [-x, 52, -120], () => cube(-x - 5, 12, z, 5, 34, 354) + side(-x, 46, z + 354, slots(20, 8, 34, 3, 18, 7)) + cube(x, 46, z, w, 6, 354) + top(x, 52, z, screws(w, 354, 10) + holes(30, 270, 40, 9, 6.2, 1.5) + R(20, 330, 60, 12) + R(210, 330, 70, 12))
      + screenRect([x + 30, 52.2, z + 40], X, Z, 240, 200), g(46)),
  ] };
}

// assemblies: plates stacked apart; data-lift is how far each drops to close, data-anchor marks its left corner for leaders
const DASH = 'stroke-dasharray="4 4" stroke-width=".75"';
let anchors;
const lifted = (id, lift, anchor, draw) => ({ ...layer(id, [0, 0, 0], id, [0, 0, 0], draw), lift, anchor });
const guide = (x, z, y0, y1) => line([[x, y0, z], [x, y1, z]], 'class="post" ' + DASH);
const screwAt = (x, y, z) => cube(x - 5, y, z - 5, 10, 4, 10, 2) + cube(x - 2, y - 14, z - 2, 4, 14, 4);
const glyph = (name, u, v, s) => markPath(name)
  ? `<path transform="translate(${u} ${v}) scale(${s / 24})" d="${markPath(name)}" fill="currentColor" stroke="none"/>`
  : R(u, v, s, s) + `<text x="${u + s / 2}" y="${v + s * .68}" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="700" font-size="${s * .5}" fill="currentColor" stroke="none">${name === 'Grok' ? 'Gk' : 'π'}</text>`;

// agentpack: your machines at the base, then sign-ins, MCP access and agents
function stack() {
  const w = 440, d = 290, x = -w / 2, z = -d / 2, gap = 104;
  const key = (u, v) => C(u + 18, v + 25, 17) + C(u + 18, v + 25, 6) + L(u + 35, v + 25, u + 78, v + 25) + L(u + 66, v + 25, u + 66, v + 39) + L(u + 76, v + 25, u + 76, v + 35);
  const bodies = [
    slots(40, 40, 24, 6, 90, 9) + R(40, 150, 120, 90) + chip(60, 170, 44, 44) + chip(130, 175, 26, 30) + holes(200, 160, 18, 9, 10, 1.6),
    [0, 1, 2].map((n) => key(62 + n * 122, 120)).join(''),
    ['GitHub', 'Linear', 'Notion', 'Sentry'].map((n, j) => glyph(n, 56 + j * 92, 116, 56)).join(''),
    ['Claude Code', 'Codex', 'Cursor'].map((n, j) => glyph(n, 40 + j * 118, 93, 104)).join(''), // three large marks: seven were illegible on a foreshortened plate
  ];
  const posts = [[x + 22, z + 22], [-x - 22, z + 22], [x + 22, -z - 22], [-x - 22, -z - 22]];
  return { cam: CAM, layers: bodies.map((body, i) => lifted('plate' + i, i * (gap - 22), [-x, i * gap + 18, z],
    () => (i ? posts.map(([px, pz]) => guide(px, pz, (i - 1) * gap + 18, i * gap)).join('') : posts.map(([px, pz]) => cube(px - 12, -14, pz - 12, 24, 14, 24, 4)).join(''))
      + cube(x, i * gap, z, w, 18, d, 3) + top(x, i * gap + 18, z, R(12, 12, w - 24, d - 24) + screws(w, d, 22) + body)))
    .concat(lifted('screws', 3 * gap + 40, null, () => posts.map(([px, pz]) => guide(px, pz, 3 * gap + 18, 3 * gap + 62) + screwAt(px, 3 * gap + 76, pz)).join(''))) };
}

// a package: tray, then plugin, rules, hooks, MCP server and skill lifting out of it, and the lid
function pack() {
  const w = 250, x = -w / 2, gap = 62, base = 96;
  const text = (n) => many(n, (i) => L(40, 50 + i * 24, i % 3 === 2 ? 150 : 200, 50 + i * 24));
  const parts = [
    glyph('Claude', 80, 80, 90),
    text(7),
    `<path d="M150 50V150C150 215 70 215 70 150L92 168" fill="none" stroke-width="1.5" ${NS}/>` + C(150, 38, 12),
    R(70, 90, 110, 70) + R(92, 50, 14, 40) + R(144, 50, 14, 40) + `<path d="M125 160V215" fill="none" ${NS}/>`,
    `<path d="M125 40L145 105L210 125L145 145L125 210L105 145L40 125L105 105Z" fill="none" ${NS}/>`,
  ];
  const posts = [[x + 16, x + 16], [-x - 16, x + 16], [x + 16, -x - 16], [-x - 16, -x - 16]];
  const slab_ = (y, h, body) => cube(x, y, x, w, h, w, 3) + top(x, y + h, x, R(10, 10, w - 20, w - 20) + body);
  const tray = lifted('tray', 0, null, () => cube(x - 12, 0, x - 12, w + 24, 66, w + 24, 5) + top(x - 12, 66, x - 12, R(12, 12, w, w) + screws(w + 24, w + 24, 7))
    + front(x - 12, 66, -x + 12, R(24, 20, 90, 26) + slots(150, 20, 10, 4, 26, 6)));
  return { cam: CAM, layers: [tray, ...parts.map((body, i) => lifted('part' + i, (i + 1) * gap - 22 - i * 12, [x, base + i * gap + 10, -x],
    () => posts.map(([px, pz]) => guide(px, pz, i ? base + (i - 1) * gap + 10 : 66, base + i * gap)).join('') + slab_(base + i * gap, 10, body)))] };
}

// units per device, so relative size and detail stay consistent when the deck applies one scale
const SCALE = { laptop: 1, desktop: .95, 'home-server': .8, 'cloud-vm': .74, phone: .5, stack: 1, package: 1 };
function render(name, make) {
  const pass = () => {
    box = [1e9, 1e9, -1e9, -1e9]; screen = undefined; off = [0, 0, 0];
    const dev = make(); cam = dev.cam;
    const body = dev.layers.map((l) => `<g id="layer-${l.id}"${l.lift === undefined ? '' : ` data-lift="${r(-D([0, -l.lift, 0])[1] * -1)}"`}>${l.draw()}</g>\n`).join('');
    anchors = dev.layers.filter((l) => l.lift !== undefined && l.anchor).map((l) => P(l.anchor));
    return body;
  };
  k = 1; pass(); // first pass sets the camera
  k = SCALE[name];
  const body = pass();
  const [x0, y0, x1, y1] = box;
  const vb = [x0 - 3, y0 - 3, x1 - x0 + 6, y1 - y0 + 6].map(r);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" width="${vb[2]}" height="${vb[3]}" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" data-device="${name}" role="img" aria-label="${name}">\n<g id="device">\n${body}</g>\n</svg>\n`;
  assert(!/NaN|Infinity|undefined/.test(svg), name);
  writeFileSync(dir + name + '.svg', svg);
  const frac = anchors.map((p) => [r((p[0] - vb[0]) / vb[2]), r((p[1] - vb[1]) / vb[3])]);
  return { name, vb, frac };
}

const devices = { laptop, desktop, 'home-server': homeServer, 'cloud-vm': cloudVm, phone, stack, package: pack };
const all = Object.entries(devices).map(([n, f]) => render(n, f));
writeFileSync(dir + 'README.md', `# Device line art

Generated by \`bun gen.mjs\` (edit that, not the SVGs). One isometric camera (${CAM.join(', ')}) for every drawing.
Ink is \`currentColor\`, faces are filled with \`var(--paper)\`; inline the SVG. Strokes do not scale.
The deck sizes each drawing as viewBox × \`data-s\`, so one \`data-s\` gives one scale.

| file | viewBox |
|---|---|
${all.map((a) => `| ${a.name}.svg | ${a.vb.join(' ')} |`).join('\n')}
`);
writeFileSync(dir + 'anchors.json', JSON.stringify(Object.fromEntries(all.filter((a) => a.frac.length).map((a) => [a.name, { w: a.vb[2], h: a.vb[3], at: a.frac }]))));
console.log(all.map((a) => a.name + ' ' + a.vb.join(' ')).join('\n'));
