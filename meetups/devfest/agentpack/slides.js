// The deck driver: line drawings, links between them, clicker-driven beats, self-playing demos and navigation.
// Ported from the agentpack artifact (demos.js). Talks-repo additions: the "/" design-system sheet, swipe, and ?print.
import { icon } from './assets/icons.js';
const LANDING_URL = 'https://olegpustovit.com/agentpack/';

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)');
const portrait = matchMedia('(max-width: 700px) and (orientation: portrait)');
const slides = $$('.slide');
const print = new URLSearchParams(location.search).has('print');
if (print) document.documentElement.classList.add('print');

/* ── line drawings: art/<name>.svg, sized as viewBox × scale so every machine shares one scale ── */
async function devices() {
  await Promise.all($$('[data-art]').map(async (el) => {
    el.insertAdjacentHTML('afterbegin', await (await fetch('assets/art/' + el.dataset.art + '.svg')).text());
    const svg = $('svg', el);
    svg.removeAttribute('role');
    svg.setAttribute('aria-hidden', 'true');
    $$('[data-lift]', svg).forEach((layer) => layer.style.setProperty('--lift', layer.dataset.lift + 'px'));
  }));
  size();
}
function size() {
  $$('[data-art]').forEach((el) => {
    const svg = $(':scope > svg', el);
    if (!svg) return;
    const k = el.style.getPropertyValue(portrait.matches ? '--ps' : '--s'), box = svg.viewBox.baseVal;
    svg.setAttribute('width', box.width * k);
    svg.setAttribute('height', box.height * k);
  });
  links();
}
// <path data-link="a,b"> runs between the centres of [data-n=a] and [data-n=b] on the same slide.
function links() {
  $$('[data-link]').forEach((path) => {
    const slide = path.closest('.slide');
    const [a, b] = path.dataset.link.split(',').map((n) => $('[data-n="' + n + '"]', slide));
    path.setAttribute('d', 'M' + a.offsetLeft + ' ' + a.offsetTop + 'L' + b.offsetLeft + ' ' + b.offsetTop);
  });
  $$('[data-dot]').forEach((dot) => {
    const pin = $('[data-n="' + dot.dataset.dot + '"]', dot.closest('.slide'));
    dot.setAttribute('cx', pin.offsetLeft);
    dot.setAttribute('cy', pin.offsetTop);
  });
}

const marks = () => $$('[data-marks]').forEach((el) => { el.innerHTML = el.dataset.marks.split(',').map(icon).join(''); el.setAttribute('aria-hidden', 'true'); });

function qr() {
  const link = $('#qr-url');
  link.href = LANDING_URL;
  link.textContent = LANDING_URL.replace('https://', '');
  const code = window.qrcode(0, 'M');
  code.addData(LANDING_URL);
  code.make();
  $('#qr').innerHTML = code.createSvgTag({ scalable: true, margin: 0 });
}

/* ── demo camera: fit the beat's box (percent of the capture) between 1× and 2.2×, never showing past an edge ── */
function camera(screen, n, forward) {
  const frames = JSON.parse(screen.dataset.frames)[portrait.matches ? 'p' : 'w'], frame = frames[n];
  const cam = $('.cam', screen), mark = $('.mark', screen), ring = $('.ring', screen);
  const W = screen.clientWidth, H = screen.clientHeight, tall = cam.offsetHeight;
  const [x, y, w, h] = frame.box.map((v) => v / 100);
  // the target stays clear of the faded viewport edges
  const F = portrait.matches ? 32 : 48;
  const z = Math.max(1, Math.min(2.2, (W - 2 * F) / (w * W), (H - 2 * F) / (h * tall)));
  const pan = (view, size, mid) => Math.min(0, Math.max(view - size * z, view / 2 - mid * size * z));
  const tx = pan(W, W, x + w / 2), ty = pan(H, tall, y + h / 2);
  cam.style.transform = `translate(${tx}px, ${ty}px) scale(${z})`;
  // fade only the sides where the capture runs on past the viewport
  [['--fl', tx < -1], ['--ft', ty < -1], ['--fr', tx + W * z > W + 1], ['--fb', ty + tall * z > H + 1]]
    .forEach(([side, cut]) => screen.style.setProperty(side, (cut ? F : 0) + 'px'));
  // everything outside the target is dimmed; solid beats and phones crop to it
  const spot = $('.spot', screen);
  [spot.style.left, spot.style.top, spot.style.width, spot.style.height] = frame.box.map((v) => v + '%');
  spot.classList.toggle('solid', portrait.matches || !!frame.solid);
  cam.style.setProperty('--z', z);
  [mark.style.left, mark.style.top] = frame.at.map((v) => v + '%');
  mark.classList.toggle('bare', !frame.badge);
  const [bx, by] = frame.badge || [0, 0];
  mark.style.setProperty('--bx', bx + 'px');
  mark.style.setProperty('--by', by + 'px');
  $('.tie path', mark).setAttribute('d', `M0 0L${bx} ${by}`);
  $('.num', mark).textContent = n;
  // the click lands where the cursor already rests, then the view changes
  const clicked = forward && frame.click;
  screen.classList.toggle('clicked', clicked);
  ring.classList.remove('go');
  if (clicked) { [ring.style.left, ring.style.top] = frames[n - 1].at.map((v) => v + '%'); void ring.offsetWidth; ring.classList.add('go'); }
}

/* ── beats: data-at shows an element on those beats, data-down takes it offline ── */
const last = (slide) => Number(slide.dataset.beats) - 1;
function beat(slide, n) {
  const was = Number(slide.dataset.beat);
  slide.dataset.beat = n;
  $$('[data-frames]', slide).forEach((screen) => camera(screen, n, n === was + 1));
  for (let i = 1; i <= last(slide); i++) slide.classList.toggle('b' + i, i <= n);
  $$('[data-at]', slide).forEach((el) => el.classList.toggle('hid', !el.dataset.at.split(',').includes(String(n))));
  $$('[data-down]', slide).forEach((el) => el.classList.toggle('down', el.dataset.down.split(',').includes(String(n))));
  $$('[data-hot]', slide).forEach((el) => el.classList.toggle('hot', el.dataset.hot === String(n)));
  links();
  buttons();
}

/* ── demos play by themselves: from beat 0 each time their slide becomes current, holding the last beat ── */
const demo = (slide) => slide.classList.contains('demo');
const FIRST = 1300, STEP = 1900;
let playing, timer;
function autoplay(slide, again) {
  if (slide === playing && !again) return;
  clearTimeout(timer);
  playing = slide;
  if (!demo(slide)) return;
  if (still.matches) return beat(slide, last(slide));
  beat(slide, 0);
  const next = () => {
    const n = Number(slide.dataset.beat) + 1;
    beat(slide, n);
    if (n < last(slide)) timer = setTimeout(next, STEP);
  };
  timer = setTimeout(next, FIRST);
}

/* ── deck ── */
let current = 0;
function buttons() {
  const slide = slides[current], n = Number(slide.dataset.beat || 0);
  $('#page').value = (current + 1) + ' / ' + slides.length;
  $('#previous').disabled = !current && !n;
  $('#next').disabled = current === slides.length - 1 && n === last(slide);
  $('#replay').hidden = !demo(slide);
}
// A cut, not a scroll, so no half-slides show between two clicks.
function go(i, n = 0) {
  current = Math.max(0, Math.min(slides.length - 1, i));
  if (!demo(slides[current])) beat(slides[current], n);
  autoplay(slides[current]);
  slides[current].scrollIntoView({ behavior: 'instant' });
  buttons();
}
function step(dir) {
  const slide = slides[current], n = Number(slide.dataset.beat) + dir;
  if (!demo(slide) && n >= 0 && n <= last(slide)) return beat(slide, n);
  const to = current + dir;
  if (slides[to]) go(to, dir < 0 ? last(slides[to]) : 0);
}
function fit() {
  const [w, h] = portrait.matches ? [750, 1500] : [1440, 900];
  // ?print stacks the slides, so they only need to fit the width
  document.documentElement.style.setProperty('--k', print ? innerWidth / w : Math.min(innerWidth / w, innerHeight / h));
}
function onScroll() {
  if (print) return;
  let best = 0, distance = Infinity;
  slides.forEach((slide, i) => {
    const d = Math.abs(slide.getBoundingClientRect().top);
    if (d < distance) { best = i; distance = d; }
  });
  current = best;
  autoplay(slides[current]);
  buttons();
}
const observer = new IntersectionObserver((entries) => {
  for (const { target: slide, isIntersecting, intersectionRatio } of entries) {
    if (intersectionRatio >= .2) slide.classList.add('on');
    else if (!isIntersecting || intersectionRatio < .01) { slide.classList.remove('on'); if (slide !== slides[current]) beat(slide, 0); }
  }
}, { threshold: [0, .2] });

function fullscreen() {
  const action = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
  action?.catch(() => {});
}
$('#previous').onclick = () => step(-1);
$('#next').onclick = () => step(1);
$('#fullscreen').onclick = fullscreen;
$('#replay').onclick = () => autoplay(slides[current], true);
$('#fullscreen').hidden = !document.fullscreenEnabled;
// A click or tap anywhere else advances too: some clickers are mice, and phones have no arrow keys.
$('main').addEventListener('click', (e) => { if (!print && !e.target.closest('a, button')) step(1); });

/* ── "/" slides the design system up over the deck; "/" or Escape (here or inside it) closes it ── */
const sheet = $('#sheet'), dsFrame = $('#ds-frame');
let dsOpen = false;
function designSystem(open) {
  dsOpen = open;
  if (open && !dsFrame.getAttribute('src')) dsFrame.src = 'assets/ds.html';
  document.body.classList.toggle('ds-open', open);
  $('main').inert = open;
  $('.transport').inert = open;
  history.replaceState(null, '', open ? '#ds' : location.pathname + location.search);
  // the sheet is only focusable once its visibility style has applied
  requestAnimationFrame(() => {
    if (!open) return window.focus();
    dsFrame.focus();
    try { dsFrame.contentWindow.focus(); } catch {}
  });
}
dsFrame.addEventListener('load', () => { if (dsOpen) dsFrame.contentWindow.focus(); });
addEventListener('message', (e) => { if (e.source === dsFrame.contentWindow && e.data === 'ds-close') designSystem(false); });

/* ── swipe left / right on touch screens; vertical swipes still scroll the snapped slides ── */
let touch = null;
addEventListener('touchstart', (e) => { const t = e.changedTouches[0]; touch = [t.screenX, t.screenY]; }, { passive: true });
addEventListener('touchend', (e) => {
  if (!touch || print || dsOpen) return;
  const t = e.changedTouches[0], dx = t.screenX - touch[0], dy = t.screenY - touch[1];
  touch = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
}, { passive: true });

addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input, textarea')) return;
  if (e.key === '/' || (dsOpen && e.key === 'Escape')) {
    e.preventDefault();
    return designSystem(!dsOpen);
  }
  if (dsOpen || print) return;
  if (e.key === ' ' && e.target.closest?.('button, a')) return;
  if (e.key.toLowerCase() === 'f') return fullscreen();
  if (e.key.toLowerCase() === 'r') return autoplay(slides[current], true);
  if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); return go(e.key === 'Home' ? 0 : slides.length - 1); }
  const dir = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, Enter: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1, ' ': e.shiftKey ? -1 : 1 }[e.key];
  if (!dir || (e.key === 'Enter' && e.target.closest?.('button, a'))) return;
  e.preventDefault();
  if (!e.repeat) step(dir);
});
addEventListener('pointermove', (e) => {
  if (print || still.matches || e.pointerType === 'touch') return;
  const root = document.documentElement.style;
  root.setProperty('--mx', (e.clientX / innerWidth * 2 - 1).toFixed(3));
  root.setProperty('--my', (e.clientY / innerHeight * 2 - 1).toFixed(3));
}, { passive: true });
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', () => { fit(); size(); $$('[data-frames]').forEach((s) => camera(s, Number(s.closest('.slide').dataset.beat))); onScroll(); });

fit();
marks();
qr();
if (print) {
  // every slide in its final state: demos land on their last beat, nothing plays
  slides.forEach((slide) => { slide.classList.add('on'); beat(slide, last(slide)); });
  devices();
} else {
  slides.forEach((slide) => beat(slide, 0));
  devices();
  if (location.hash === '#ds') designSystem(true);
  else if (location.hash) $(location.hash)?.scrollIntoView({ behavior: 'instant' });
  onScroll();
  slides.forEach((slide) => observer.observe(slide));
}
addEventListener('hashchange', () => { if ((location.hash === '#ds') !== dsOpen) designSystem(!dsOpen); });
