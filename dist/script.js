/* Sundos Gutty portfolio, scene version (2026-12-20) */
document.documentElement.classList.add('js');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let onStepChange = () => {};
const scenes = Array.from(document.querySelectorAll('[data-scene]'));
const hud = document.querySelector('[data-hud]');
const hudChapter = document.querySelector('[data-hud-chapter]');
const scrollHint = document.querySelector('[data-scroll-hint]');

// the projects moved to their own page: an old link to one of them goes there
{
  const moved = { work: '', travelma3sundos: 'travelma3sundos', 'travelma3sundos-content': 'travelma3sundos', results: 'travelma3sundos', 'latest-post': 'travelma3sundos', kalimero: 'kalimero', 'kalimero-content': 'kalimero', hotel: 'hotel', feedforward: 'feedforward' };
  let key = '';
  try { key = decodeURIComponent(location.hash.slice(1)); } catch { /* a malformed address: stay */ }
  if (Object.prototype.hasOwnProperty.call(moved, key)) location.replace(`projects.html${moved[key] ? `#${moved[key]}` : ''}`);
}
/* ---------- Scene engine ----------
   Each scene is a tall section whose stage stays pinned. As you scroll
   through it, its steps switch on, and every [data-at="n"] element
   arrives once the step reaches n. A scene whose finished state is taller
   than the window, and every scene under reduced motion, is shown as a
   normal static block with everything visible. */
// told lines rise word by word, like the reference: each word sits in its own clip
// (a link inside a line stays a link: its own words are split inside it)
// (Who am I's notes rise the same way, each line's words carrying on the count of the line above it)
document.querySelectorAll('.tell > [data-at], .who-notes > [data-at]').forEach((line) => {
  // (the count carries on over every line above with the same step)
  let i = 0;
  for (let prev = line.previousElementSibling; prev && prev.dataset.at === line.dataset.at; prev = prev.previousElementSibling) i += prev.querySelectorAll('.w').length;
  const walk = (node) => {
    Array.from(node.childNodes).forEach((n) => {
      // (the rolling counter rises as one word)
      if (n.nodeType === 1 && n.classList.contains('odo')) {
        const w = document.createElement('span'), inner = document.createElement('span');
        w.className = 'w'; inner.style.setProperty('--i', i); i += 1;
        n.replaceWith(w); w.appendChild(inner); inner.appendChild(n);
        return;
      }
      if (n.nodeType === 1) { walk(n); return; }
      if (n.nodeType !== 3) return;
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.append(' '); return; }
        const w = document.createElement('span');
        w.className = 'w';
        const inner = document.createElement('span');
        inner.textContent = part;
        inner.style.setProperty('--i', i);
        i += 1;
        w.appendChild(inner);
        frag.append(w);
      });
      n.replaceWith(frag);
    });
  };
  walk(line);
});
// the giant number fills the room's width, but never more than about 40% of its height;
// the blue wall's SVG then cuts the same number, in the same place, out of itself
const who = { scene: document.querySelector('.scene-who'), focus: null };
// Who am I's first part: her name as wide as the room, but never taller than a third of the screen
const fitHi = (scene) => {
  const name = scene.querySelector('.hi-sent');
  if (!name) return;
  const stage = name.closest('.stage');
  stage.style.removeProperty('--hfs');
  const fs = parseFloat(getComputedStyle(name).fontSize);
  // (from the first word's left edge to the name's right edge: the sentence never wraps, so it can run past its own box on both sides)
  const first = name.firstElementChild.getBoundingClientRect(), last = name.lastElementChild.getBoundingClientRect();
  const w = Math.max(name.getBoundingClientRect().width, last.right - first.left);
  if (!w) return;
  const pad = parseFloat(getComputedStyle(stage).paddingLeft) || 0;
  // the whole sentence on one line, as wide as fits, never taller than about a seventh of the screen
  // (the paragraph under it is half that size, so the whole block keeps room around it)
  const portrait = stage.clientHeight > stage.clientWidth;
  // (on a wide screen her portrait stands at the left: the centred block keeps clear of it on both sides)
  const me = !portrait && !scene.classList.contains('is-static') && scene.querySelector('.hi-me');
  const clear = me ? 2 * (me.offsetWidth + pad) : 0;
  // (on a phone it keeps a clear margin on both sides: about three quarters of the width, never edge to edge)
  const size = Math.min(fs * (stage.clientWidth - 2 * pad) / w * (portrait ? .74 : .78), fs * (stage.clientWidth - 2 * pad - clear) / w * .96, stageHeight() * .15 / .8);
  stage.style.setProperty('--hfs', `${size.toFixed(1)}px`);
};
const fitBig = (scene) => {
  const big = scene.querySelector('.who-big');
  if (!big) return;
  const stage = big.closest('.stage');
  stage.style.removeProperty('--gfs');
  const b = big.querySelector('b');
  const fs = parseFloat(getComputedStyle(big).fontSize);
  const width = b.getBoundingClientRect().width;
  if (!width) return;
  const room = big.clientWidth;
  let size = Math.min(fs * room / width * .99, stageHeight() * .42 / .8);
  stage.style.setProperty('--gfs', `${size.toFixed(1)}px`);
  stage.dataset.gfsWide = size.toFixed(1); // the static page keeps this size: it has no gap to fit
  // on a short window the story above would run into the number: shrink it into the room left under the text
  // (layout offsets, so the lines' entrance transforms do not count)
  const top = (el) => { let y = 0; for (let n = el; n && n !== stage; n = n.offsetParent) y += n.offsetTop; return y; };
  // (the line under the number is placed from it: it does not count as text above)
  const lines = Array.from(stage.querySelectorAll('h1, h2, h3, p, li')).filter((el) => el !== big && !big.contains(el) && !el.classList.contains('who-after'));
  const textBottom = Math.max(0, ...lines.map((el) => top(el) + el.offsetHeight));
  const floor = size * .5;
  for (let i = 0; i < 4 && big.offsetParent === stage; i++) {
    const free = stage.clientHeight - textBottom - 32;
    const used = stage.clientHeight - top(big);
    if (used <= free || size <= floor) break;
    size = Math.max(floor, size * free / used);
    stage.style.setProperty('--gfs', `${size.toFixed(1)}px`);
  }
  layoutWall(scene);
};
const layoutWall = (scene) => {
  const svg = scene.querySelector('.who-wall');
  if (!svg || scene.classList.contains('is-static')) return;
  const stage = scene.querySelector('.stage');
  const sr = stage.getBoundingClientRect();
  const big = scene.querySelector('.who-big');
  // (the number's own box: it is centred in its line)
  const br = big.querySelector('b').getBoundingClientRect();
  const base = big.querySelector('.who-base').getBoundingClientRect();
  svg.setAttribute('viewBox', `0 0 ${sr.width.toFixed(1)} ${sr.height.toFixed(1)}`);
  const x = br.left - sr.left, y = base.top - sr.top;
  svg.querySelectorAll('.ww-text').forEach((t) => { t.setAttribute('x', x.toFixed(1)); t.setAttribute('y', y.toFixed(1)); });
  const box = svg.querySelector('.ww-box');
  const fs = parseFloat(getComputedStyle(big).fontSize);
  // the clip ends just under the figures, so they rise from behind a line
  box.setAttribute('x', '-10'); box.setAttribute('width', (sr.width + 20).toFixed(1));
  box.setAttribute('y', (y - fs * 1.05).toFixed(1)); box.setAttribute('height', (fs * 1.3).toFixed(1));
  // the painted wall's texture covers the stage
  const tex = svg.querySelector('.ww-tex');
  if (tex) { tex.setAttribute('width', sr.width.toFixed(1)); tex.setAttribute('height', sr.height.toFixed(1)); }
  svg.style.setProperty('--ww-h', `${(fs * 1.1).toFixed(1)}px`);
  // zoom into the thick left stroke of the 0, the fourth character
  const text = svg.querySelector('.ww-pink');
  let f = { x: x + fs * 1.6, y: y - fs * .35 };
  try { const e = text.getExtentOfChar(3); f = { x: e.x + e.width * .2, y: e.y + e.height * .55 }; } catch { /* keep the estimate */ }
  who.focus = f;
  who.lastZoom = -1;
};
const resetWho = (scene) => {
  // (the counter stops where it is and goes back to its start)
  // (only when the scene turns static: a new layout of the moving scene keeps the count where it is)
  if (odo.el && scene.classList.contains('is-static')) { cancelAnimationFrame(odo.frame); odo.frame = 0; odo.target = null; odo.r = 0; odo.last = -1; drawOdo(0); }
  scene.classList.remove('is-rise', 'is-open', 'is-zoom', 'is-gone');
  scene.querySelector('.ww-zoom')?.removeAttribute('transform');
  scene.querySelectorAll('.tell, .who-roll, .who-after').forEach((el) => el.style.removeProperty('opacity'));
  who.lastZoom = -1;
};
// past the open letters, the scroll zooms through the 0 into the next room
const WHO_ZOOM = [.8, .985];
// the follower count rolls up like a counter, digit by digit, as the notes are read
const odo = { el: document.querySelector('.who-big .odo'), cols: [], last: -1 };
// (one figure's height in its strip: the giant count sits tight, at .8)
odo.lh = odo.el && odo.el.closest('.who-roll') ? .8 : 1.25;
if (odo.el) {
  const to = parseFloat(odo.el.dataset.to);
  odo.from = Math.round(parseFloat(odo.el.dataset.from) * 10); odo.to = Math.round(to * 10);
  const places = String(Math.floor(to)).length + 1; // (tenths and every whole digit)
  const label = odo.el.textContent;
  odo.el.textContent = '';
  const sr = document.createElement('span'); sr.className = 'visually-hidden'; sr.textContent = label;
  const face = document.createElement('span'); face.className = 'odo-face'; face.setAttribute('aria-hidden', 'true');
  for (let p = places - 1; p >= 0; p--) {
    const col = document.createElement('span'); col.className = 'odo-d';
    const strip = document.createElement('span'); strip.className = 'odo-s';
    strip.textContent = '0 1 2 3 4 5 6 7 8 9 0'.split(' ').join('\n');
    col.appendChild(strip); face.appendChild(col);
    odo.cols.push({ p, col, strip });
    if (p === 1) { const dot = document.createElement('span'); dot.textContent = '.'; face.appendChild(dot); }
  }
  const k = document.createElement('span'); k.textContent = 'K'; face.appendChild(k);
  // (while the layout is measured it stands as its final figure, the width it ends at)
  const m = document.createElement('span'); m.className = 'odo-m'; m.setAttribute('aria-hidden', 'true'); m.textContent = `${odo.el.dataset.to}K`;
  odo.el.append(sr, face, m);
}
const drawOdo = (r) => {
  if (!odo.el) return;
  const raw = odo.from + (odo.to - odo.from) * r; // in tenths
  // (each tenth turns over quickly, then rests on its figure, so a pause never leaves a digit half way)
  const f = Math.min(1, Math.max(0, (raw - Math.floor(raw) - .6) / .4));
  const v = Math.floor(raw) + f * f * (3 - 2 * f);
  if (Math.abs(v - odo.last) < .001) return;
  odo.last = v;
  odo.cols.forEach(({ p, col, strip }) => {
    const unit = 10 ** p;
    // (a digit turns only while every digit under it rolls from 9 to 0, like a real counter)
    const below = v % unit, whole = Math.floor(v / unit);
    const pos = (whole % 10) + (p ? Math.max(0, below - (unit - 1)) : v - Math.floor(v));
    strip.style.transform = `translateY(${(-pos * odo.lh).toFixed(3)}em)`;
    // (a leading digit that is still 0 folds away)
    // (it unfolds as it turns from 0 to 1)
    if (p > 1) { const on = Math.min(1, Math.max(0, v - (unit - 1))); col.style.width = `${on.toFixed(3)}ch`; col.style.opacity = on.toFixed(3); }
  });
};
// once the notes are up the count plays through on its own, about two seconds, and always lands on its figure;
// scrolling back above them takes it back down to where it started
const rollOdo = (target, seen) => {
  if (!odo.el) return;
  if (odo.r == null) odo.r = 0;
  // (out of sight it just takes its place: it plays only where it can be watched)
  if (reducedMotion.matches || !seen) { cancelAnimationFrame(odo.frame); odo.frame = 0; odo.r = target; odo.target = target; drawOdo(target); return; }
  if (odo.target === target) return;
  odo.target = target;
  cancelAnimationFrame(odo.frame);
  let last = performance.now();
  // (going up, it waits for its word to finish rising, so 1.2K is seen first)
  const wait = target > odo.r && odo.r === 0 && !odo.hurry ? last + 900 : last;
  const tick = (now) => {
    if (who.scene.classList.contains('is-static') || reducedMotion.matches) { odo.frame = 0; odo.target = null; return; }
    // (once it has started rolling, the first wait is spent for good)
    if (now < wait && !odo.hurry && odo.r === 0) { last = now; odo.frame = requestAnimationFrame(tick); return; }
    const dt = Math.min(64, now - last); last = now;
    const back = odo.target < odo.r;
    // (once the reader scrolls on, it hurries to land before the number takes over)
    odo.r = back ? Math.max(odo.target, odo.r - dt / 700) : Math.min(odo.target, odo.r + dt / (odo.hurry ? 400 : 2200));
    // (it starts quick and slows into the last figures)
    drawOdo(1 - (1 - odo.r) ** 2.4);
    odo.frame = odo.r === odo.target ? 0 : requestAnimationFrame(tick);
    if (!odo.frame) { who.scene.classList.toggle('is-rise', who.step >= 2 && odo.r >= 1); who.scene.classList.toggle('is-now', who.step >= 1 && odo.r >= 1); }
  };
  odo.frame = requestAnimationFrame(tick);
};
/* ---------- Who am I: the room was a plane ----------
   After her line, the scroll pulls back: the room shrinks into one window of a
   plane, the plane fills the screen, then flies off to the right towing its
   banner. All of it follows the scroll, so it plays back the same way. */
// the open window in the plane picture, as fractions of its width and height
const HI_WIN = { x: 1300.5 / 2082, y: 319 / 474, rx: 24.1 / 2082, ry: 20.2 / 2082 };
// where the plane tows from (the end of its body), as fractions of the picture
const HI_TOW = { x: .2, y: .64 };
// in scroll steps: the pull-back, then the flight
const HI_ZOOM = [3.5, 5.1], HI_FLY = [5.3, 8.3];
const hi = { scene: document.getElementById('who-am-i'), last: '' };
if (hi.scene) Object.assign(hi, { stage: hi.scene.querySelector('.stage'), cabin: hi.scene.querySelector('.hi-cabin'), hull: hi.scene.querySelector('.hi-hull'), plane: hi.scene.querySelector('.hi-plane'), banner: hi.scene.querySelector('.hi-banner') });
const resetHi = () => {
  if (!hi.plane) return;
  hi.last = '';
  [hi.cabin, hi.plane, hi.banner, hi.hull].forEach((el) => { el.style.transform = ''; el.style.visibility = ''; });
  hi.hull.style.webkitMaskImage = hi.hull.style.maskImage = '';
};
const renderHi = (scene, progress) => {
  if (!hi.plane) return;
  const s = progress * (Number(scene.dataset.steps) + .6);
  const w = hi.stage.clientWidth, h = hi.stage.clientHeight;
  const key = `${s.toFixed(4)}:${w}x${h}`;
  if (key === hi.last) return;
  hi.last = key;
  const u = smooth(HI_ZOOM[0], HI_ZOOM[1], s), f = Math.min(1, Math.max(0, (s - HI_FLY[0]) / (HI_FLY[1] - HI_FLY[0])));
  if (u <= 0) {
    hi.cabin.style.transform = '';
    hi.hull.style.visibility = hi.plane.style.visibility = hi.banner.style.visibility = 'hidden';
    return;
  }
  // the plane at rest fills the screen across, a little above the middle
  const pw = w * (w > h ? .96 : 1.15), ph = pw * 474 / 2082;
  const px = (w - pw) / 2, py = h * .46 - ph / 2;
  const ex = px + HI_WIN.x * pw, ey = py + HI_WIN.y * ph, ra = HI_WIN.rx * pw, rb = HI_WIN.ry * pw;
  // close in, the window is just bigger than the screen
  const z0 = Math.hypot(w / 2 / ra, h / 2 / rb) * 1.04;
  const z = Math.exp(Math.log(z0) * (1 - u));
  const e = (z0 - z) / (z0 - 1);
  const cx = lerp(w / 2, ex, e), cy = lerp(h / 2, ey, e);
  // (the banner's line always fits the screen across, so it can be read whole in the middle; sized before it is measured)
  hi.stage.style.setProperty('--bfs', `${Math.max(15, Math.min(ph * .15, w / 20)).toFixed(1)}px`);
  hi.stage.style.setProperty('--rope', `${(pw * .12).toFixed(1)}px`);
  // the flight: the plane goes right until the banner is in the middle, eases there, then everything leaves
  const bw = hi.banner.offsetWidth, tow = HI_TOW.x * pw;
  const mid = w / 2 + bw / 2 - tow - px; // (how far the plane goes for the banner's middle to reach the screen's)
  const out = w - px - tow + bw + 40; // (and for the banner's far end to clear the right edge)
  const dx = f < .5 ? lerp(0, mid, 1 - (1 - 2 * f) ** 2) : lerp(mid, out, (2 * f - 1) ** 2);
  // the room shrinks with the window it is seen through
  const c = z / z0;
  const ox = hi.cabin.offsetLeft, oy = hi.cabin.offsetTop, cw = hi.cabin.offsetWidth, ch = hi.cabin.offsetHeight;
  hi.cabin.style.transform = `translate(${(cx - ox - cw / 2 * c + dx).toFixed(2)}px, ${(cy - oy - ch / 2 * c).toFixed(2)}px) scale(${c.toFixed(5)})`;
  // very close in the skin is drawn plain, so the picture is never blown up past a few times its size
  const big = z > 9;
  hi.hull.style.visibility = big ? 'visible' : 'hidden';
  hi.plane.style.visibility = big ? 'hidden' : 'visible';
  if (big) {
    const m = `radial-gradient(${(ra * z).toFixed(1)}px ${(rb * z).toFixed(1)}px at ${cx.toFixed(1)}px ${cy.toFixed(1)}px, transparent 98%, #000 100%)`;
    hi.hull.style.webkitMaskImage = hi.hull.style.maskImage = m;
  } else {
    hi.plane.style.width = `${pw.toFixed(1)}px`;
    hi.plane.style.transform = `translate(${(cx - HI_WIN.x * pw * z + dx).toFixed(2)}px, ${(cy - HI_WIN.y * ph * z).toFixed(2)}px) scale(${z.toFixed(5)})`;
  }
  // the banner hangs back on its rope from the end of the plane's body, once the plane is whole
  hi.banner.style.visibility = u >= 1 ? 'visible' : 'hidden';
  hi.banner.style.transform = `translate(${(px + tow + dx - bw).toFixed(2)}px, ${(py + HI_TOW.y * ph - hi.banner.offsetHeight / 2).toFixed(2)}px)`;
};
const renderWho = (scene, progress, step) => {
  const box = scene.getBoundingClientRect();
  // (seen: the scene on screen, and the notes not yet faded by the zoom into the number)
  who.step = step;
  odo.hurry = step >= 2;
  rollOdo(step >= 1 ? 1 : 0, box.bottom > 0 && box.top < innerHeight && progress < WHO_ZOOM[0] + (WHO_ZOOM[1] - WHO_ZOOM[0]) / 3);
  // the story first, then the number rises under it, then opens onto the table
  // (the count fades only once it has landed on 26.2K)
  scene.classList.toggle('is-rise', step >= 2 && (odo.r >= 1 || !odo.frame));
  scene.classList.toggle('is-open', step >= 3);
  // (the count's own line: 2021, then today once it has landed, then gone for the growth line)
  scene.classList.toggle('is-now', step >= 1 && (odo.r >= 1 || !odo.frame));
  scene.classList.toggle('is-after', step >= 2);
  const z = Math.min(1, Math.max(0, (progress - WHO_ZOOM[0]) / (WHO_ZOOM[1] - WHO_ZOOM[0])));
  scene.classList.toggle('is-gone', z >= 1);
  scene.classList.toggle('is-zoom', z > 0);
  if (z === who.lastZoom || !who.focus) return;
  who.lastZoom = z;
  const k = Math.exp(Math.log(120) * z * z);
  const { x, y } = who.focus;
  scene.querySelector('.ww-zoom').setAttribute('transform', z ? `translate(${x} ${y}) scale(${k.toFixed(4)}) translate(${-x} ${-y})` : '');
  const fade = String(Math.max(0, 1 - z * 3));
  scene.querySelector('.tell').style.opacity = fade;
  scene.querySelector('.who-roll').style.opacity = fade;
  // (no fade yet: the line keeps its own step's showing and hiding)
  const after = scene.querySelector('.who-after');
  if (z > 0) after.style.opacity = fade; else after.style.removeProperty('opacity');
};
const table = { scene: document.querySelector('.scene-table'), keys: null, last: '' };
// the dinner comes first: the heading alone (step 0), the guests take their seats (1), they get up and leave (2), then the robots come in (3);
// everything after runs as before, two steps later
const TABLE_OFF = 3;
// The camera walks along the table: all the cloches land, then it stops at each
// one in turn as its lid lifts, and ends on the dessert in front of Sundos.
const layoutTable = () => {
  const room = table.scene?.querySelector('.table-room');
  if (!room) return;
  room.style.transform = '';
  table.last = '';
  const stage = table.scene.querySelector('.stage');
  const w = stage.clientWidth, h = stage.clientHeight;
  const portrait = h > w;
  // (a wide screen keeps the whole table in view: the camera only walks along it on a phone)
  const zoom = portrait ? 2 : 1;
  const dy = portrait ? .5 : .62;
  // layout offsets, so a dish still waiting above the room is measured where it lands
  table.dishes = Array.from(table.scene.querySelectorAll('.dish'));
  // a small dish's close-up holds the plate and the cloche lifted over its robot's head, under the words (in landscape the words sit above)
  // (the words now sit on the cloth below the table: a close-up only has to clear the top bar, and keeps the table line where it is)
  const words = 88;   // the heading has gone by the close-ups: they only keep clear of the top bar
  const tableLine = h - 165 * Math.min(w / 1440, h / 900);
  const fitSmall = (d) => {
    const u = d.offsetWidth / 200, px = d.offsetLeft + d.offsetWidth / 2, py = d.offsetTop + 176 * u;
    if (portrait) return view(centre(d, .5, .5), zoom, dy);
    if (zoom <= 1) return view({ x: w * .5, y: h * .56 }, 1);
    const floor = tableLine, k = Math.max(1, Math.min(zoom, (floor - words) / ((180 - BOT.top) * u)));
    let kk = k, sy = Math.min(floor, words + k * u * (176 - BOT.top));
    // the room cannot move down past its top: when the shot would need that, zoom in from the top edge instead, still under the words and above the floor
    if (sy > kk * py) { kk = Math.min(floor / py, Math.max(kk, words / Math.max(1, py - (176 - BOT.top) * u))); sy = kk * py; }
    return { fx: px, fy: py, sx: w * .5, sy, k: kk };
  };
  const centre = (d, fx, fy) => ({ x: d.offsetLeft + d.offsetWidth * fx, y: d.offsetTop + d.querySelector('svg').getBoundingClientRect().height * fy });
  const view = (f, k, sy = .56) => ({ fx: f.x, fy: f.y, sx: w * .5, sy: h * sy, k });
  const keys = [[0, view({ x: w * .5, y: h * .56 }, 1)], [TABLE_OFF + .7, view({ x: w * .5, y: h * .56 }, 1)]];
  table.dishes.forEach((d, j) => {
    // the camera frames the whole dish, however tall (the mandarin cone is)
    // measured from the layout (not the drop or the lid's lift): the plate, and the cone's height in drawing units
    const tallEl = d.querySelector('.tall');
    const tk = tallEl ? (new DOMMatrixReadOnly(getComputedStyle(tallEl).transform).a || 1) : 1;
    const dw = d.offsetWidth, plateY = d.offsetTop + dw * 176 / 200;
    const fr = { x: d.offsetLeft + dw / 2, bottom: plateY, height: tallEl ? dw * 366 / 200 * tk : dw };
    const tall = !!tallEl;
    // its plate stays on the table edge, so the words under the table stay clear
    const edge = table.scene.querySelector('.table-cloth').offsetTop;
    const v = tall
      ? view({ x: fr.x, y: fr.bottom }, Math.max(1, Math.min(zoom, (edge - 90) / fr.height, portrait ? zoom : (edge - words) / ((176 - BOT.top) * dw / 200))), edge / h)
      : fitSmall(d);
    keys.push([TABLE_OFF + j + 1, v], [TABLE_OFF + j + 1.35, v]);
  });
  table.keys = keys;
  table.w = w; table.h = h;
  // where the runner ends up on screen when the camera stops: My experience picks the same cloth up there
  const last = keys[keys.length - 1][1];
  const run = table.scene.querySelector('.table-runner');
  const rw = parseFloat(getComputedStyle(run).getPropertyValue('--rw')) || 300;
  const E = run.offsetWidth / (1.4 * rw);
  const ex = Math.min(0, Math.max(w - last.k * w, last.sx - last.k * last.fx));
  const ey = Math.min(0, Math.max(h - last.k * h, last.sy - last.k * last.fy));
  // where the wood's grain and the runner's weave start, measured from the bottom of the table's screen,
  // so My experience carries both on without a seam
  const cloth = table.scene.querySelector('.table-cloth');
  table.exit = {
    cx: last.k * (run.offsetLeft + run.offsetWidth / 2) + ex, w: last.k * rw * E, wood: 640 * E * last.k,
    wx: ex + last.k * cloth.offsetLeft, wy: ey + last.k * cloth.offsetTop - h, ry: ey + last.k * run.offsetTop - h,
  };
  // the robots: one per dish, drawn in the dish's units (200 to its width), feet just behind the plate's left edge
  const front = table.scene.querySelector('.table-front');
  table.robots = Array.from(table.scene.querySelectorAll('.table-robots:not(.table-front) .robot')).map((el, j) => {
    const d = table.dishes[j];
    if (!d) return null;
    const u = d.offsetWidth / 200;
    const left = d.offsetLeft + PUP.left * u, top = d.offsetTop + PUP.top * u;
    // (cut at the table line: below it the table hides the rest)
    el.style.width = `${(PUP.w * u).toFixed(1)}px`; el.style.height = `${((PUP.cut - PUP.top) * u).toFixed(1)}px`;
    el.style.left = `${left.toFixed(1)}px`; el.style.top = `${top.toFixed(1)}px`;
    // its closed cloche is drawn again in front of the plate (the same painting, cut at the same table line)
    if (!el.front && front) { el.front = document.createElement('div'); el.front.className = 'robot puppet'; el.front.appendChild(el.querySelector('.pup-c').cloneNode()); front.appendChild(el.front); }
    if (el.front) el.front.style.cssText = el.style.cssText;
    return { el, u, dish: d, from: -(left + PUP.w * u), raised: el.querySelector('.pup-r'), closed: el.querySelector('.pup-c'), front: el.front, lid: d.querySelector('.lid'), food: d.querySelector('.food') };
  });
  table.botKey = '';
  table.guests = null; // (the guests measure again on the next draw)
  table.cam = null; table.layoutAt = performance.now(); // a new layout: the camera starts where it should be
};
const easeOut = (t) => 1 - (1 - t) ** 3;
const easeInOut = (t) => (t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
// The robot waiters (in a dish's drawing units): behind the table, seen from the waist up, they walk in from the left
// during the wide shot, each stops behind its dish, and as the camera reaches the dish it lifts the cloche over its head, its other hand on its hip
// (the robot's waist, its y -80, sits on the table line, y 176 of the dish; it stands right behind its dish, like the reference's waiters)
// (it lifts the cloche straight up beside its head, high enough to clear it)
// (it stands a little low behind the table, so it reaches up for the knob, and its cut-off edge (y -96) sits under the table line)
// (the marionette, in a dish's units: its painting is 318.5 wide, its closed cloche sits exactly where the dish's own lid is;
//  raised, the cloche tops out about 275 above the plate, so a close-up holds that much)
// (its strings run on far above it, 6400 painting px (3185 units) more, so they reach the top of the screen even in a close-up)
const PUP = { w: 318.5, left: -57.7, top: -294 - 3185, cut: 176 };
const BOT = { s: 1.4, at: [100, 176 + 80 * 1.4 + 22], sx: 40, sy: -140, l1: 80, l2: 80, rest: [10, -77], lift: 172, shift: 56, knob: [100, 75], side: [150, 40], top: -285 };
const drawBots = (t) => {
  if (!table.scene || table.scene.classList.contains('is-static')) return;
  // (only when the scroll or a landing changed something)
  const now = performance.now();
  const landed = (table.robots || []).map((b) => !!b && table.inAt != null && now >= table.inAt + 900 + parseFloat(b.dish.style.getPropertyValue('--d') || 0) * 1000);
  // a dish still dropping: draw again the moment it lands (the visitor may have stopped scrolling)
  clearTimeout(table.botTimer);
  const next = (table.robots || []).reduce((m, b, j) => (b && !landed[j] && table.inAt != null ? Math.min(m, table.inAt + 900 + parseFloat(b.dish.style.getPropertyValue('--d') || 0) * 1000 - now) : m), Infinity);
  if (next < Infinity) table.botTimer = setTimeout(() => drawBots(t), Math.max(0, next) + 20);
  const key = `${t.toFixed(4)}:${landed.join('')}`;
  if (key === table.botKey) return;
  table.botKey = key;
  (table.robots || []).forEach((b, j) => {
    if (!b) return;
    // they come in on their strings in the wide shot, one after another, swinging a little, and settle behind their dishes
    const wk = smooth(.02 + .035 * j, .5 + .065 * j, t);
    const x = b.from * (1 - wk);
    // (it swings from the top of its long strings, so the angle stays small)
    const swing = Math.sin(Math.abs(b.from) * wk / (60 * b.u) * Math.PI) * .55 * Math.min(1, wk * (1 - wk) * 8);
    // the strings go up: the cloche rises over its head (only once its dish has landed)
    const lift = !landed[j] ? 0 : smooth(j + .5, j + 1.0, t);
    const v = `translate(${x.toFixed(1)}px, ${(-10 * b.u * Math.sin(Math.PI * lift)).toFixed(1)}px) rotate(${swing.toFixed(2)}deg)`;
    if (b.el.style.transform !== v) { b.el.style.transform = v; if (b.front) b.front.style.transform = v; }
    const up = smooth(.15, .55, lift);
    if (b.up !== up) { b.raised.style.opacity = up.toFixed(3); b.closed.style.opacity = '0'; if (b.front) b.front.style.opacity = (1 - up).toFixed(3); b.up = up; }
    b.lift = lift;
    // the plate has no drawn lid of its own: the cloche is the marionette's, the same painting closed and raised
    const lv = 'opacity: 0';
    if (b.lv !== lv) { b.lid.setAttribute('style', lv); b.lv = lv; }
    const fv = `opacity: ${smooth(.2, .55, lift).toFixed(3)}`;
    if (b.fv !== fv) { b.food.setAttribute('style', fv); b.fv = fv; }
  });
  // each label shows as its cloche goes up (on a phone, only the newest one: it gives way as the next cloche rises)
  const bots = table.robots || [];
  const portrait = table.h > table.w;
  bots.forEach((b, j) => {
    if (!b) return;
    const next = portrait && bots[j + 1] ? smooth(.45, .85, bots[j + 1].lift || 0) : 0;
    const lab = (smooth(.45, .85, b.lift || 0) * (1 - next)).toFixed(3);
    if (b.lab !== lab) { b.dish.style.setProperty('--lab', lab); b.lab = lab; }
  });
};
// The dinner: they slide up into their seats one by one, then stand (the walking painting takes over)
// and walk off to the right, the far end first, while the robots walk in from the left
const drawGuests = (t) => {
  if (!table.guests) {
    const walks = Array.from(table.scene.querySelectorAll('.g-walk'));
    table.guests = Array.from(table.scene.querySelectorAll('.g-sit')).map((sit) => ({ sit, walk: walks.find((w) => w.dataset.g === sit.dataset.g), sv: '', wv: '' }));
    table.sw = null;
  }
  if (table.sw == null) table.sw = table.scene.querySelector('.stage').clientWidth;
  const n = table.guests.length, sw = table.sw;
  table.guests.forEach((g, i) => {
    const a = smooth(.6 + i * .06, 1.0 + i * .06, t);
    const lead = (n - 1 - i) * .05;
    const stand = smooth(2.0 + lead, 2.1 + lead, t);
    const go = smooth(2.05 + lead, 2.75 + lead, t);
    const sv = `opacity: ${(a * (1 - stand)).toFixed(3)}; transform: translateY(${((1 - a) * 40).toFixed(1)}px)`;
    if (sv !== g.sv) { g.sit.style.cssText = g.sit.getAttribute('style').split(';').filter((d) => /--/.test(d)).join(';') + ';' + sv; g.sv = sv; }
    if (!g.walk) return;
    // (out past the right edge of the screen, with a small bob in each step)
    // (measured once a layout, so scrolling never reads the layout back)
    if (g.dist == null) g.dist = Math.max(0, sw - g.walk.offsetLeft + g.walk.offsetWidth);
    const dist = g.dist;
    const bob = -Math.abs(Math.sin(go * Math.PI * 7)) * 7;
    const wv = `opacity: ${(stand * (go < 1 ? 1 : 0)).toFixed(3)}; transform: translate(${(go * dist).toFixed(1)}px, ${(bob * (go > 0 && go < 1 ? 1 : 0)).toFixed(1)}px)`;
    if (wv !== g.wv) { g.walk.style.cssText = g.walk.getAttribute('style').split(';').filter((d) => /--/.test(d)).join(';') + ';' + wv; g.wv = wv; }
  });
};
const renderTable = (scene, progress, step) => {
  const steps = Number(scene.dataset.steps);
  // a lid only lifts once its dish has landed (the drop takes .9s plus its own delay)
  const now = performance.now();
  if (step < TABLE_OFF) table.inAt = null;
  else if (table.inAt == null) table.inAt = now;
  let wait = 0;
  (table.dishes || []).forEach((d, j) => {
    const left = table.inAt == null ? 0 : table.inAt + 900 + parseFloat(d.style.getPropertyValue('--d') || 0) * 1000 - now;
    const open = step >= TABLE_OFF + j + 1 && left <= 0;
    if (step >= TABLE_OFF + j + 1 && left > 0) wait = wait ? Math.min(wait, left) : left;
    if (j === table.dishes.length - 1 && open !== d.classList.contains('is-open')) leap.openAt = open ? now : 0; // when the main course's lid lifted
    d.classList.toggle('is-open', open);
    const cur = open && (step === TABLE_OFF + j + 1 || (j === table.dishes.length - 1 && step > TABLE_OFF + j));
    // (a new dish in focus wakes the paper plane, and again once its label has faded in, even if the scroll has stopped)
    if (cur !== d.classList.contains('is-current') && cur) [60, 800].forEach((ms) => setTimeout(() => { if (hop.el && !hop.running) { hop.running = true; requestAnimationFrame(hop.tick); } }, ms));
    d.classList.toggle('is-current', cur);
  });
  clearTimeout(table.timer);
  if (wait) table.timer = setTimeout(() => { renderTable(scene, progress, step); renderLeap(); }, wait + 20);
  if (!table.keys) return;
  const t = Math.max(0, progress) * (steps + .6);
  drawBots(t - TABLE_OFF);
  drawGuests(t);
  // the question has had its moment: the waiters work without it
  const hd = scene.querySelector('.table-head');
  if (hd) hd.classList.toggle('is-gone', step >= TABLE_OFF);
  const keys = table.keys;
  let n = keys.length - 1;
  while (n > 0 && keys[n - 1][0] > t) n -= 1;
  const [t0, a] = keys[Math.max(0, n - 1)];
  const [t1, b] = keys[n];
  // a soft sine ease: no sudden start or stop between dishes
  const raw = t1 > t0 ? Math.min(1, Math.max(0, (t - t0) / (t1 - t0))) : 1;
  const u = .5 - Math.cos(Math.PI * raw) / 2;
  const mix = (key) => a[key] + (b[key] - a[key]) * u;
  // zoom moves evenly to the eye (in log scale), and the point in focus follows it
  const k = Math.exp(Math.log(a.k) + (Math.log(b.k) - Math.log(a.k)) * u);
  let tx = mix('sx') - k * mix('fx'), ty = mix('sy') - k * mix('fy');
  // the camera never shows past the edges of the room
  tx = Math.min(0, Math.max(table.w - k * table.w, tx));
  ty = Math.min(0, Math.max(table.h - k * table.h, ty));
  table.goal = { z: Math.log(k), tx, ty };
  // just after a layout (resize, or the reader's spot being restored) it cuts straight to the shot
  if (!table.cam || performance.now() - (table.layoutAt || 0) < 400) table.cam = { z: table.goal.z, tx, ty, vz: 0, vtx: 0, vty: 0 };
  if (!table.raf) { table.tick = performance.now(); table.raf = requestAnimationFrame(tableCamera); }
};
// The camera does not jump with each wheel notch: it follows the scroll on a soft
// spring (critically damped), so every move eases in and settles without a bump.
const tableCamera = (now) => {
  table.raf = 0;
  const c = table.cam, g = table.goal;
  if (!c || !g || !table.keys) return;
  let dt = Math.min(.1, (now - table.tick) / 1000);
  table.tick = now;
  let moving = false;
  ['z', 'tx', 'ty'].forEach((key) => {
    const v = `v${key}`;
    if (reducedMotion.matches) { c[key] = g[key]; c[v] = 0; return; }
    const w = 7.5; // stiffness: settles in about half a second
    for (let s = 0, n = Math.ceil(dt / .016); s < n; s += 1) {
      const h = dt / n;
      c[v] += (w * w * (g[key] - c[key]) - 2 * w * c[v]) * h;
      c[key] += c[v] * h;
    }
    const eps = key === 'z' ? .0003 : .08;
    if (Math.abs(g[key] - c[key]) < eps && Math.abs(c[v]) < eps * 4) { c[key] = g[key]; c[v] = 0; } else moving = true;
  });
  const k = Math.exp(c.z);
  // on the way too, the camera never shows past the edges of the room
  c.tx = Math.min(0, Math.max(table.w - k * table.w, c.tx));
  c.ty = Math.min(0, Math.max(table.h - k * table.h, c.ty));
  const transform = Math.abs(k - 1) < .0005 && Math.abs(c.tx) < .05 && Math.abs(c.ty) < .05 ? '' : `translate(${c.tx.toFixed(2)}px, ${c.ty.toFixed(2)}px) scale(${k.toFixed(4)})`;
  if (transform !== table.last) {
    table.last = transform;
    table.scene.querySelector('.table-room').style.transform = transform;
    renderLeap(); // the falling fruit start from the cone, so they move with the camera
  }
  if (moving) table.raf = requestAnimationFrame(tableCamera);
};
// The main course is a cone of mandarins. Once its lid is up and the table starts
// to leave, the top four tumble off, one after the other, and fall off the bottom
// of the screen, into My experience below.
const tumble = { els: Array.from(document.querySelectorAll('.tumble svg')), openAt: 0, lidTimer: 0 };
const leap = tumble; // the table code records when the main course's lid lifted here
// the lid needs a moment to lift before they can fall
const tumbleLidUp = (ts) => {
  if (!ts.querySelector('.dish-code').classList.contains('is-open') || !tumble.openAt) return false;
  const left = tumble.openAt + 550 - performance.now();
  if (left > 0) { clearTimeout(tumble.lidTimer); tumble.lidTimer = setTimeout(renderLeap, left); return false; }
  return true;
};
const renderLeap = () => {
  const ts = table.scene;
  if (!ts || !tumble.els.length) return;
  const entry = sceneItems.find((e) => e.scene === ts);
  const ready = !ts.classList.contains('is-static') && !reducedMotion.matches && entry && entry.step >= 8 + TABLE_OFF;
  const vw = window.innerWidth, vh = stageHeight();
  const tb = ts.getBoundingClientRect();
  // 0 while the table is pinned, 1 once the table has gone
  const p = Math.min(1, Math.max(0, (vh - tb.bottom) / (vh * .7)));
  const go = !!ready && p > 0 && tumbleLidUp(ts);
  // the fall is measured from when they could first leave (a quick scroll may get there first)
  if (!go) { if (p === 0 || !ready) tumble.p0 = null; } else if (tumble.p0 == null) tumble.p0 = p;
  // if the lid only lifts as the table is nearly gone, they have already fallen: skip it
  const pp = !go ? 0 : tumble.p0 > .6 ? 1 : (p - tumble.p0) / (1 - tumble.p0);
  const fruits = ts.querySelectorAll('.dish-code .m-fall');
  const end = (route.R || 30) * 2;
  // My experience's cloth comes up under the table: they land on it, where its own mandarins lie
  const rs = route.scene && route.w && !route.scene.classList.contains('is-static') ? route.scene.querySelector('.stage').getBoundingClientRect() : null;
  // once My experience holds the screen, its own mandarins take over
  const handed = !!rs && route.progress > 0 && route.onScreen;
  tumble.landed = !!rs && go && pp >= 1;
  tumble.els.forEach((el, i) => {
    const src = fruits[i];
    // each one leaves a little after the one above it
    const q = Math.min(1, Math.max(0, (pp - i * .07) / .72));
    const on = go && src && q > 0 && (rs ? !handed : q < 1);
    if (src) src.classList.toggle('is-gone', go && q > 0);
    el.classList.toggle('is-on', !!on);
    if (!on) return;
    const r = src.getBoundingClientRect();
    const sx = r.left + r.width / 2, sy = r.top + r.height / 2, sw = r.width;
    // they roll off the side of the cone, then drop away
    const side = i % 2 ? 1 : -1;
    const spot = rs ? fruitSpot(i, 0) : null;
    const ex = spot ? rs.left + spot.x : vw * (vh > vw ? .5 : .7) + side * (i + 1) * end * .5, ey = spot ? rs.top + spot.y : vh * 1.25;
    const roll = Math.min(1, q / .3), drop = Math.max(0, (q - .2) / .8);
    const x = sx + side * sw * 1.6 * easeOut(roll) + (ex - sx - side * sw * 1.6) * easeInOut(drop);
    const y = sy - Math.sin(Math.PI * Math.min(1, q / .4)) * sw * 1.4 + (ey - sy) * drop * drop;
    const w = sw + (end - sw) * easeInOut(drop);
    const spin = side * q * 540 * (1 + i * .2);
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${spin.toFixed(1)}deg) scale(${(w / 20).toFixed(3)}) translate(-12px, -12px)`;
  });
};

// My experience: the mandarins that fell land on a white cloth, seen from above,
// painted after Manet. The cloth slides up with the scroll; the fruit roll on it
// for real (each one turns over the way it travels), bump into each other, and
// roll to a stop when you stop.
const route = { scene: document.querySelector('.scene-route'), w: 0, g: 0, raf: 0, fruit: null };
// where each mandarin likes to sit, around the spot the camera follows (in radii)
const FRUIT_SPOTS = [[0, 0], [-2.3, -1.3], [1.8, -2.8], [-.7, -4.4]];
// each one races in its own way: a lane, and its own rhythm of pulling ahead and falling back
const FRUIT_RACE = [
  { lane: -2.7, k: .0047, ph: 0, sway: .0031, sp: 2.4 },
  { lane: -.9, k: .0068, ph: 2.1, sway: .0042, sp: 2.1 },
  { lane: .9, k: .0039, ph: 4.0, sway: .0027, sp: 2.6 },
  { lane: 2.6, k: .0059, ph: 5.3, sway: .0036, sp: 2.2 },
];
const FLAT = .84; // mandarins are a little flat at the stem
// where mandarin i likes to be on the cloth, in the stage's own pixels, at cloth travel g
const fruitSpot = (i, g) => {
  const R = route.R, rc = FRUIT_RACE[i];
  const lk = Math.min(1, Math.max(0, (route.runW / 2 - R * 1.15) / (R * 3.06)));
  return { x: route.w * route.cx + R * lk * (rc.lane * .8 + .9 * Math.sin(g * rc.sway + rc.ph * 1.7)), y: route.ay + R * (rc.sp * Math.sin(g * rc.k + rc.ph) - 1.2) };
};
const layoutRoute = () => {
  const sc = route.scene;
  if (!sc) return;
  const stage = sc.querySelector('.stage');
  const same = route.w === stage.clientWidth && route.h === stage.clientHeight;
  route.w = stage.clientWidth; route.h = stage.clientHeight;
  const portrait = route.h > route.w;
  // the runner carries on from the table: same cloth, same width, same place
  const ex = table.exit && !table.scene.classList.contains('is-static') ? table.exit : { cx: route.w * (portrait ? .5 : .66), w: route.w * (portrait ? .42 : .3), wood: 640 };
  route.cx = ex.cx / route.w;
  route.runW = ex.w;
  const cp = sc.querySelector('.cloth-paint');
  cp.style.setProperty('--rx', `${ex.cx.toFixed(1)}px`);
  cp.style.setProperty('--rw', `${ex.w.toFixed(1)}px`);
  cp.style.setProperty('--wood', `${ex.wood.toFixed(1)}px`);
  cp.style.setProperty('--wx', `${(ex.wx || 0).toFixed(1)}px`);
  cp.style.setProperty('--wy', `${(ex.wy || 0).toFixed(1)}px`);
  cp.style.setProperty('--ry', `${(ex.ry || 0).toFixed(1)}px`);
  // on a phone the table's runner stops above the screen's edge: here it comes in a little below the seam
  const fadeIn = portrait && table.exit && !table.scene.classList.contains('is-static');
  cp.style.setProperty('--rf0', fadeIn ? `${(route.h * .04).toFixed(1)}px` : '0px');
  cp.style.setProperty('--rf1', fadeIn ? `${(route.h * .3).toFixed(1)}px` : '0px');
  route.len = route.h * 2.6; // how far the cloth travels over the whole scene
  route.R = portrait ? Math.min(38, route.w * .095) : Math.max(36, Math.min(58, route.w * .036));
  route.ay = route.h * (portrait ? .36 : .56);
  sc.querySelector('.cloth-paint').style.height = `${Math.ceil(route.h + route.len + 40)}px`;
  if (!same || !route.svg) { route.fruit = null; route.lastG = null; buildFruit(sc); }
};
// each mandarin: a shadow, the lit skin, the marks that turn with it, the gloss
const FRUIT_MARKS = (() => {
  const marks = [[0, 0, 1, 'stem']];
  const rnd = (n) => { const x = Math.sin(n * 91.7) * 43758.5; return x - Math.floor(x); };
  marks.push([0, 0, -1, 'end']);
  for (let k = 0; k < 46; k += 1) {
    const z = rnd(k) * 2 - 1, a = rnd(k + 50) * Math.PI * 2, rr = Math.sqrt(1 - z * z);
    marks.push([rr * Math.cos(a), rr * Math.sin(a), z, k % 5 === 0 ? 'dab' : k % 5 === 1 ? 'streak' : 'pore']);
  }
  return marks;
})();
const SVGNS = 'http://www.w3.org/2000/svg';
const buildFruit = (sc) => {
  const svg = sc.querySelector('.fruit');
  route.svg = svg;
  svg.textContent = '';
  const defs = document.createElementNS(SVGNS, 'defs');
  defs.innerHTML = '<radialGradient id="skin" cx=".36" cy=".32" r=".72"><stop offset="0" stop-color="#fbb24a"/><stop offset=".5" stop-color="#ec7a1e"/><stop offset=".86" stop-color="#c24c18"/><stop offset="1" stop-color="#8f3514"/></radialGradient>';
  svg.append(defs);
  route.items = FRUIT_SPOTS.map(() => {
    const g = document.createElementNS(SVGNS, 'g');
    g.innerHTML = '<ellipse class="o-shadow"/><ellipse class="o-skin" fill="url(#skin)"/><g class="o-marks"></g><path class="o-gloss" fill="none" stroke="#fff4de" stroke-linecap="round"/><path class="o-gloss2" fill="none" stroke="#ffd9a0" stroke-linecap="round"/>';
    const marks = g.querySelector('.o-marks');
    const els = FRUIT_MARKS.map(([, , , kind]) => {
      const e = document.createElementNS(SVGNS, 'ellipse');
      e.setAttribute('fill', kind === 'stem' ? '#3f3a17' : kind === 'end' ? '#8a3a14' : kind === 'dab' ? '#f9a83f' : kind === 'streak' ? '#c9561c' : '#a9431a');
      marks.append(e);
      return e;
    });
    // the green star around the stem
    const calyx = document.createElementNS(SVGNS, 'path');
    calyx.setAttribute('fill', '#55702c');
    marks.insertBefore(calyx, els[0]);
    svg.append(g);
    return { g, els, calyx, shadow: g.querySelector('.o-shadow'), skin: g.querySelector('.o-skin'), gloss: g.querySelector('.o-gloss'), gloss2: g.querySelector('.o-gloss2') };
  });
};
const renderRoute = (scene, progress, step) => {
  if (!route.w) return;
  const steps = Number(scene.dataset.steps);
  // the link can be reached once its stop has arrived
  // (and not once the orange has covered the screen)
  scene.querySelector('.route-cta a').tabIndex = step >= steps && progress < .95 ? 0 : -1;
  route.progress = progress;
  const g = progress * route.len;
  if (g !== route.g || !route.moved) {
    route.g = g; route.moved = true;
    scene.querySelector('.cloth-paint').style.transform = `translateY(${(-g).toFixed(1)}px)`;
  }
  const r = scene.querySelector('.stage').getBoundingClientRect();
  route.onScreen = r.bottom > 0 && r.top < window.innerHeight;
  // above the scene (or jumped away from it) they fall in again next time
  if (progress <= 0 || !route.onScreen) { route.fruit = null; route.lastG = null; if (route.svg) route.svg.style.visibility = 'hidden'; }
  if (route.onScreen && progress > 0 && !route.raf) { route.last = performance.now(); route.raf = requestAnimationFrame(rollFruit); }
};
const kickFruit = () => { if (route.onScreen && route.progress > 0 && !route.raf && route.w) { route.last = performance.now(); route.raf = requestAnimationFrame(rollFruit); } };
// turn an orientation (3x3, rows) about a unit axis by an angle
const turnBy = (m, ax, ay, az, t) => {
  const c = Math.cos(t), s = Math.sin(t), k = 1 - c;
  const r = [
    [c + ax * ax * k, ax * ay * k - az * s, ax * az * k + ay * s],
    [ay * ax * k + az * s, c + ay * ay * k, ay * az * k - ax * s],
    [az * ax * k - ay * s, az * ay * k + ax * s, c + az * az * k],
  ];
  return r.map((row) => [0, 1, 2].map((j) => row[0] * m[0][j] + row[1] * m[1][j] + row[2] * m[2][j]));
};
const rollFruit = (now) => {
  route.raf = 0;
  if (!route.onScreen || !route.w || reducedMotion.matches || route.progress <= 0) return;
  // under the Index or a story they rest; closing it sets them going again (kickFruit)
  if (document.body.classList.contains('index-open')) return;
  const dt = Math.min(.04, Math.max(.001, (now - route.last) / 1000));
  route.last = now;
  const R = route.R, g = route.g;
  const A = { x: route.w * route.cx, y: route.ay };
  if (route.lastG == null) route.lastG = g;
  const dg = g - route.lastG;
  route.lastG = g;
  if (dg) route.stillSince = now;
  // a while after the scroll stops the cloth's friction wins: they come to rest for good
  const resting = now - (route.stillSince || 0) > 1200;
  if (!route.fruit) {
    // the ones that tumbled off the cone are already lying here; arriving any other way, they fall in from above
    const landed = tumble.landed;
    route.fruit = FRUIT_SPOTS.map(([ox], i) => {
      const at = landed ? fruitSpot(i, g) : { x: A.x + ox * R, y: -R * (2 + i * 2.2) };
      return { x: at.x, y: at.y, vx: 0, vy: 0, m: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], k: [7, 5.4, 8.2, 6.2][i] };
    });
    route.fruit.forEach((f, i) => { f.m = turnBy(f.m, 1, 0, 0, -.9 + i * .7); f.m = turnBy(f.m, 0, 0, 1, i * 1.3); });
  }
  route.svg.style.visibility = '';
  const F = route.fruit;
  F.forEach((f, i) => {
    // the race: as the cloth runs, each pulls ahead and drops back on its own rhythm, drifting across lanes
    // (the lanes fit inside the runner)
    const { x: tx, y: ty } = fruitSpot(i, g);
    // a soft spring to its spot (each a little lazier), and friction on the cloth
    const damp = resting ? 9 : 3.4;
    f.vx += ((tx - f.x) * f.k - f.vx * damp) * dt * 1.6;
    f.vy += ((ty - f.y) * f.k - f.vy * damp) * dt * 1.6;
    f.px = f.x; f.py = f.y;
    f.x += f.vx * dt; f.y += f.vy * dt;
  });
  // they bump instead of passing through each other
  for (let a = 0; a < F.length; a += 1) {
    for (let b = a + 1; b < F.length; b += 1) {
      const dx = F[b].x - F[a].x, dy = F[b].y - F[a].y, d = Math.hypot(dx, dy) || 1, min = R * 2.02;
      if (d < min) {
        const push = (min - d) / 2, nx = dx / d, ny = dy / d;
        F[a].x -= nx * push; F[a].y -= ny * push; F[b].x += nx * push; F[b].y += ny * push;
        const rel = (F[b].vx - F[a].vx) * nx + (F[b].vy - F[a].vy) * ny;
        if (rel < 0) { F[a].vx += nx * rel * .9; F[a].vy += ny * rel * .9; F[b].vx -= nx * rel * .9; F[b].vy -= ny * rel * .9; }
      }
    }
  }
  let moving = false;
  F.forEach((f) => {
    // how far it went over the cloth (the cloth itself moves up as you scroll)
    const wx = f.x - f.px, wy = f.y - f.py + dg;
    const d = Math.hypot(wx, wy);
    if (d > .01) f.m = turnBy(f.m, -wy / d, wx / d, 0, d / R);
    if (d > (resting ? .4 : .05) || Math.hypot(f.vx, f.vy) > (resting ? 14 : 3)) moving = true;
    else { f.vx = 0; f.vy = 0; }
  });
  drawFruit(F, R);
  // once all have rolled to a stop the loop rests until the next scroll
  // the orange that grows into How I think keeps to its fruit while they roll
  if (route.progress > .9) renderPortal();
  if (moving || Math.abs(dg) > 0) route.raf = requestAnimationFrame(rollFruit);
};
const drawFruit = (F, R) => {
  const fx = (n) => n.toFixed(1);
  F.forEach((f, i) => {
    const it = route.items[i], m = f.m;
    // the stem axis decides the outline: round seen from the stem, oval from the side
    const az = m[2][2], axAng = Math.atan2(m[1][2], m[0][2]) * 180 / Math.PI;
    const along = Math.sqrt(FLAT * FLAT * (1 - az * az) + az * az);
    const rot = `rotate(${axAng.toFixed(1)} ${fx(f.x)} ${fx(f.y)})`;
    it.shadow.setAttribute('cx', fx(f.x + R * .24)); it.shadow.setAttribute('cy', fx(f.y + R * .32));
    it.shadow.setAttribute('rx', fx(R * 1.02 * along)); it.shadow.setAttribute('ry', fx(R * 1.02));
    it.shadow.setAttribute('transform', `rotate(${axAng.toFixed(1)} ${fx(f.x + R * .24)} ${fx(f.y + R * .32)})`);
    it.skin.setAttribute('cx', fx(f.x)); it.skin.setAttribute('cy', fx(f.y));
    it.skin.setAttribute('rx', fx(R * along)); it.skin.setAttribute('ry', fx(R));
    it.skin.setAttribute('transform', rot);
    // the light stays put while the fruit turns under it: a quick loose stroke of gloss
    it.gloss.setAttribute('d', `M${fx(f.x - R * .56)} ${fx(f.y - R * .1)}Q${fx(f.x - R * .52)} ${fx(f.y - R * .52)} ${fx(f.x - R * .1)} ${fx(f.y - R * .64)}`);
    if (!it.set) { it.gloss.setAttribute('stroke-width', fx(R * .15)); it.gloss.setAttribute('opacity', '.82'); it.gloss2.setAttribute('stroke-width', fx(R * .07)); it.gloss2.setAttribute('opacity', '.35'); it.set = true; }
    it.gloss2.setAttribute('d', `M${fx(f.x + R * .2)} ${fx(f.y + R * .62)}Q${fx(f.x + R * .52)} ${fx(f.y + R * .48)} ${fx(f.x + R * .64)} ${fx(f.y + R * .18)}`);
    let stem = null;
    FRUIT_MARKS.forEach(([mx, my, mz, kind], k) => {
      // a point on the flattened skin, and which way it faces
      const bz = mz * FLAT;
      const px = m[0][0] * mx + m[0][1] * my + m[0][2] * bz;
      const py = m[1][0] * mx + m[1][1] * my + m[1][2] * bz;
      const nz = m[2][0] * mx + m[2][1] * my + m[2][2] * mz / FLAT;
      const e = it.els[k];
      if (nz <= .08) { if (!e.hid) { e.setAttribute('rx', '0'); e.setAttribute('ry', '0'); e.hid = true; } return; }
      e.hid = false;
      const face = Math.min(1, nz);
      const size = R * (kind === 'stem' ? .1 : kind === 'end' ? .06 : kind === 'dab' ? .2 : kind === 'streak' ? .16 : .03);
      const cx = f.x + px * R * .97, cy = f.y + py * R * .97;
      const ang = Math.atan2(py, px) * 180 / Math.PI;
      e.setAttribute('cx', fx(cx)); e.setAttribute('cy', fx(cy));
      e.setAttribute('rx', fx(size * Math.max(.18, face))); e.setAttribute('ry', fx(kind === 'streak' ? size * .3 : size));
      e.setAttribute('transform', `rotate(${(kind === 'streak' ? ang + 90 : ang).toFixed(0)} ${fx(cx)} ${fx(cy)})`);
      e.setAttribute('opacity', (Math.min(1, face * 2) * (kind === 'dab' ? .5 : kind === 'streak' ? .4 : kind === 'pore' ? .5 : .95)).toFixed(2));
      if (kind === 'stem') stem = { cx, cy, face, ang };
    });
    // the calyx: a little five-pointed star on the skin around the stem, turned with the fruit
    if (stem) {
      const pts = [];
      for (let q = 0; q < 10; q += 1) {
        const a = (q / 10) * Math.PI * 2, rr = q % 2 ? .1 : .3;
        const bx = Math.cos(a) * rr, by = Math.sin(a) * rr, bz = Math.sqrt(1 - rr * rr) * FLAT;
        const px = m[0][0] * bx + m[0][1] * by + m[0][2] * bz, py = m[1][0] * bx + m[1][1] * by + m[1][2] * bz;
        pts.push(`${fx(f.x + px * R * .97)} ${fx(f.y + py * R * .97)}`);
      }
      it.calyx.setAttribute('d', `M${pts.join('L')}Z`);
      it.calyx.setAttribute('opacity', Math.min(1, stem.face * 2).toFixed(2));
      it.calyxHid = false;
    } else if (!it.calyxHid) { it.calyx.setAttribute('d', ''); it.calyxHid = true; }
  });
};
// a scene with data-lead starts under the scene before it: its own steps begin that much later
const leadOf = (scene) => (scene.classList.contains('is-static') ? 0 : Number(scene.dataset.lead || 0) * stageHeight() / 100);

const sceneItems = scenes.map((scene) => ({
  scene,
  steps: Number(scene.dataset.steps || 0),
  items: Array.from(scene.querySelectorAll('[data-at]')).map((el) => ({ el, at: Number(el.dataset.at) })),
  step: -2
}));

// the pinned stage is 100svh (the smallest viewport), so fit against that
const svhProbe = document.createElement('div');
svhProbe.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:100svh;visibility:hidden;pointer-events:none';
document.body.appendChild(svhProbe);
const stageHeight = () => Math.min(window.innerHeight, svhProbe.offsetHeight || window.innerHeight);

const showAll = (entry) => entry.items.forEach(({ el }) => el.classList.add('is-in'));

// the title keeps to the room's margins even when a fallback font runs wider
const fitMark = (scene) => {
  const mark = scene.querySelector('.hero-mark');
  if (!mark) return;
  mark.style.removeProperty('--fit');
  const room = scene.querySelector('.stage').clientWidth - 2 * mark.offsetLeft;
  // (the title is centred and never wraps, so it can run past its box on both sides: measure the letters themselves)
  const first = mark.firstElementChild?.getBoundingClientRect(), last = mark.lastElementChild?.getBoundingClientRect();
  const wide = Math.max(mark.scrollWidth, first && last ? last.right - first.left : 0);
  if (wide > room && room > 0) mark.style.setProperty('--fit', (room / wide).toFixed(4));
  // on portrait screens the notes sit above the title: tell the title where they end, however many lines they wrap to
  const quote = scene.querySelector('.hero-quote');
  if (quote) mark.style.setProperty('--qb', (quote.offsetTop + quote.offsetHeight) + 'px');
};

// Headings marked data-fit run the full width of the page: the font grows until the widest line meets both margins
function fitHeads(root = document) {
  root.querySelectorAll('[data-fit]').forEach((el) => {
    el.style.fontSize = '';
    if (getComputedStyle(el).whiteSpace !== 'nowrap') return;   // (only where the live scene sets it on one line)
    // (it sits on the left margin: the same margin is kept on the right)
    const avail = el.parentElement.clientWidth - 2 * el.offsetLeft;
    const prev = el.style.width; el.style.width = 'max-content';
    const wide = el.getBoundingClientRect().width; el.style.width = prev;
    if (wide > 0 && avail > 0) el.style.fontSize = `${(parseFloat(getComputedStyle(el).fontSize) * avail / wide * .995).toFixed(2)}px`;
  });
}
const layoutScenes = () => {
  sceneItems.forEach((entry) => {
    const { scene, steps } = entry;
    scene.style.setProperty('--steps', steps);
    scene.classList.remove('is-static');
    if (scene.hasAttribute('data-out')) { resetExit(scene); fitMark(scene); hop.fs = 0; }
    fitBig(scene);
    fitHi(scene);
    fitHeads(scene); // (before the measuring below, so the fitted size is the one checked)
    if (scene === who.scene) resetWho(scene);
    if (scene === hi.scene) resetHi();
    if (scene === think.scene) resetThink();
    if (scene === ai.scene) resetAi();
    if (scene === table.scene) { scene.querySelector('.table-room').style.transform = ''; table.last = ''; }
    // a flowing scene (data-flow) is a normal page section, never pinned
    if (reducedMotion.matches || scene.hasAttribute('data-flow')) {
      scene.classList.add('is-static');
      showAll(entry);
      if (scene === think.scene) stillThink();
      if (scene === ai.scene) stillAi();
      return;
    }
    // the opening room is drawn to scale, so it always fits
    if (scene.hasAttribute('data-out')) { entry.step = -2; return; }
    // so is How I think (its drawings fill the screen)
    // ...unless the screen is too short or narrow for the engine and its line: then it reads as a still page
    if (scene === think.scene) {
      let clash = false;
      if (stageHeight() >= 560 && window.innerWidth >= 320) {
        think.attrs.clear(); drawThink(0, true);
        showAll(entry);
        clash = thinkClash();
        think.attrs.clear(); drawThink(0);
      }
      if (clash || stageHeight() < 560 || window.innerWidth < 320) { scene.classList.add('is-static'); showAll(entry); stillThink(); return; }
      entry.items.forEach(({ el }) => el.classList.remove('is-in')); entry.step = -2; return;
    }
    // Me and AI too
    if (scene === ai.scene) {
      let clash = false;
      if (stageHeight() >= 560 && window.innerWidth >= 320) {
        drawAi(0, true);
        showAll(entry);
        // the lines that give way are never on screen with the ones after them: measure each set as it shows
        const offs = Array.from(scene.querySelectorAll('[data-off]'));
        const later = (p) => offs.some((o) => o.parentElement === p.parentElement && Number(p.dataset.at) >= Number(o.dataset.off));
        scene.querySelectorAll('.rb-say [data-at]').forEach((p) => p.classList.toggle('is-past', later(p)));
        clash = sceneClash(ai.moments, AI.keep);
        scene.querySelectorAll('.rb-say [data-at]').forEach((p) => p.classList.toggle('is-past', offs.includes(p)));
        clash = clash || sceneClash(ai.moments, AI.keep);
        scene.querySelectorAll('.rb-say [data-at]').forEach((p) => p.classList.remove('is-past'));
        drawAi(0);
      }
      if (clash || stageHeight() < 560 || window.innerWidth < 320) { scene.classList.add('is-static'); showAll(entry); stillAi(); return; }
      entry.items.forEach(({ el }) => el.classList.remove('is-in')); entry.step = -2; return;
    }
    // measure the finished state without the pin
    const stage = scene.querySelector('.stage');
    scene.classList.add('is-measuring');
    const states = entry.items.map(({ el }) => el.classList.contains('is-in'));
    showAll(entry);
    // My experience's stops grow up from the middle: each must clear the top bar
    const st = stage.getBoundingClientRect().top;
    const routeClash = scene === route.scene && Array.from(scene.querySelectorAll('.route > li')).some((li) => li.getBoundingClientRect().top - st < 80);
    // the machine's case must rise under the line, never over it
    const machCase = scene.querySelector('.mach-box'), machLine = scene.querySelector('.mach-line');
    const machClash = !!(machCase && machLine) && machLine.getBoundingClientRect().bottom + 8 > machCase.getBoundingClientRect().top;
    const tooTall = stage.scrollHeight > stageHeight() + 2 || overflowsBottom(stage) || routeClash || machClash;
    scene.classList.remove('is-measuring');
    if (tooTall) {
      scene.classList.add('is-static');
    } else {
      entry.items.forEach(({ el }, i) => el.classList.toggle('is-in', states[i]));
      entry.step = -2;
    }
  });
  // a scene that starts under the one before it goes static with it, and the other way round
  // (repeated until nothing changes: a chain of them goes static together)
  for (let changed = true; changed;) {
    changed = false;
    sceneItems.forEach((entry, i) => {
      if (!entry.scene.dataset.lead) return;
      const prev = sceneItems[i - 1];
      if (prev && prev.scene.classList.contains('is-static') !== entry.scene.classList.contains('is-static')) {
        changed = true;
        [prev, entry].forEach((e) => {
          if (e.scene.classList.contains('is-static')) return;
          e.scene.classList.add('is-static'); showAll(e);
          if (e.scene === who.scene) resetWho(e.scene);
          if (e.scene === hi.scene) resetHi();
          if (e.scene === think.scene) stillThink();
          if (e.scene === ai.scene) stillAi();
        });
      }
    });
  }
  sceneItems.forEach(({ scene }) => {
    if (scene.dataset.lead) scene.style.setProperty('--lead', scene.classList.contains('is-static') ? 0 : scene.dataset.lead);
    if (scene.querySelector('.who-wall')) layoutWall(scene);
    // (the plain layout puts her portrait in the flow, so the greeting no longer keeps clear of it)
    if (scene === hi.scene && scene.classList.contains('is-static')) fitHi(scene);
    fitHeads(scene); // (a scene that went static lets its heading wrap again at its plain size)
    const st = scene.querySelector('.stage');
    if (scene.classList.contains('is-static') && st?.dataset.gfsWide) st.style.setProperty('--gfs', `${st.dataset.gfsWide}px`);
  });
  if (table.scene) {
    if (table.scene.classList.contains('is-static')) { table.scene.querySelector('.table-room').style.transform = ''; table.keys = null; table.last = ''; clearTimeout(table.timer); table.inAt = -Infinity; leap.openAt = 0; table.scene.querySelectorAll('.dish').forEach((d) => d.classList.remove('is-open', 'is-current')); clearTimeout(table.botTimer); table.scene.querySelectorAll('.lid, .food').forEach((el) => el.removeAttribute('style')); (table.robots || []).forEach((b) => { if (b) b.lv = b.fv = null; }); }
    else layoutTable();
  }
  if (route.scene) {
    if (route.scene.classList.contains('is-static')) { route.w = 0; route.moved = false; route.scene.querySelector('.route-cta a').tabIndex = 0; const el = route.scene.querySelector('.cloth-paint'); el.style.transform = ''; el.style.height = ''; ['--rx', '--rw', '--wood', '--wx', '--wy', '--ry', '--rf0', '--rf1'].forEach((v) => el.style.removeProperty(v)); }
    else layoutRoute();
  }
  renderScenes();
};

// absolutely placed groups can run into the text above them
const PLACED = '.giant, .hero-notes, .footer-line, .who-big, .who-after';
const overflowsBottom = (stage) => {
  // text inside an absolutely placed group is checked as part of that group
  const flow = Array.from(stage.querySelectorAll('h1, h2, h3, h4, p, li, dl, .contact-actions'))
    .filter((el) => { const host = el.closest(PLACED); return !host || getComputedStyle(host).position !== 'absolute'; })
    .map((el) => { const range = document.createRange(); range.selectNodeContents(el); return { el, box: range.getBoundingClientRect() }; });
  const placed = Array.from(stage.querySelectorAll(PLACED))
    .filter((el) => getComputedStyle(el).position === 'absolute')
    .map((el) => ({ el, box: el.getBoundingClientRect() }));
  // anything pushed above the stage, under the top bar, is cut off
  const ceiling = stage.getBoundingClientRect().top + 64;
  if (placed.some(({ box }) => box.top < ceiling)) return true;
  const hits = (p, f) => f.width && f.height && p.left < f.right && p.right > f.left && p.top < f.bottom + 12 && p.bottom > f.top;
  // any placed group that lands on top of text, or on another placed group, means the scene does not fit
  return placed.some((p, i) => flow.some((f) => hits(p.box, f.box))
    || placed.some((q, j) => j > i && !p.el.contains(q.el) && !q.el.contains(p.el) && hits(p.box, q.box)));
};

/* ---------- Opening room exit ----------
   As you scroll out of the first scene, each piece dips a little, then
   speeds up and off the top, squashing and stretching as it goes, in turn:
   the ring light, the letters one by one, the side table, you, the
   corner notes, and last the floor drops away. */
const EXIT_TIMES = { lamp: [.04, .17], title: [.07, .27], stool: [.15, .4], stoolsh: [.15, .4], lampsh: [.04, .17], lead: [.22, .47], quote: [.29, .45], metas: [.35, .5], floor: [.36, .6] };
const EXIT_STAGGER = { title: .021, quote: .03, metas: .03 };
const EXIT_STRETCH = { lamp: .14, title: .24, stool: .12, lead: .06, quote: .12, metas: .12 };
const EXIT_TILT = { lamp: -3, stool: 2.5 };
const DIP = .12;
const exitLift = (n) => (n < DIP ? -.025 * Math.sin(Math.PI * n / DIP) : ((n - DIP) / (1 - DIP)) ** 2);
const exitScale = (n, r) => {
  if (!r || n <= 0 || n >= 1) return [1, 1];
  if (n < DIP) { const e = Math.sin(Math.PI * n / DIP); return [1 + .2 * r * e, 1 - .35 * r * e]; }
  const i = (n - DIP) / (1 - DIP);
  return [1 - .45 * r * i, 1 + r * i];
};
const exitParts = new Map();
const partsOf = (scene) => {
  if (!exitParts.has(scene)) {
    exitParts.set(scene, Array.from(scene.querySelectorAll('[data-exit]')).map((el) => ({ el, key: el.dataset.exit, n: Number(el.dataset.n || 0), bottom: 0 })));
  }
  return exitParts.get(scene);
};
const lastExit = new Map();
const resetExit = (scene) => {
  lastExit.delete(scene);
  partsOf(scene).forEach((part) => { part.el.style.transform = ''; part.el.style.opacity = ''; part.bottom = 0; });
};
const renderExit = (scene, progress) => {
  // nothing moves once the room has fully left (or not yet started), so skip repeat work
  if (lastExit.get(scene) === progress) return;
  lastExit.set(scene, progress);
  const stage = scene.querySelector('.stage');
  // the floor, last to go, leaves just as the pin ends
  const time = progress * .6;
  partsOf(scene).forEach((part) => {
    const [start, end] = EXIT_TIMES[part.key];
    let n = Math.min(1, Math.max(0, (time - start - part.n * (EXIT_STAGGER[part.key] || 0)) / (end - start)));
    // she leaves in a few hard frames, not a glide
    if (part.key === 'lamp' && n > 0 && n < 1) n = Math.ceil(n * 5) / 5;
    if (n === 0) { part.el.style.transform = ''; if (part.key.endsWith('sh')) part.el.style.opacity = ''; return; }
    // a shadow (the stool's, hers) stays on the floor and fades as what casts it lifts off
    if (part.key.endsWith('sh')) { part.el.style.opacity = Math.max(0, 1 - n / DIP / 2.5).toFixed(3); return; }
    // where the piece rests, measured from the top of the stage, untransformed
    if (!part.bottom) {
      let el = part.el, top = 0;
      while (el && el !== stage) { top += el.offsetTop; el = el.offsetParent; }
      part.bottom = top + part.el.offsetHeight;
    }
    if (part.key === 'floor') {
      const fall = n * n * (stage.clientHeight + 30 - part.el.offsetTop);
      part.el.style.transform = `translate3d(0, ${fall.toFixed(1)}px, 0)`;
      return;
    }
    const lift = exitLift(n) * (part.bottom + 60);
    const [sx, sy] = exitScale(n, EXIT_STRETCH[part.key]);
    const tilt = (EXIT_TILT[part.key] || 0) * n * n;
    part.el.style.transform = `translate3d(0, ${(-lift).toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
  });
};

/* ---------- The hopping dot ----------
   Like the reference: the orange dot drops and bounces into the title on
   arrival, stays put while the letters fly off, then hops word by word over
   the next scene's lines as they appear, and lands on the big number. */
const heroScene = document.querySelector('[data-out]');
const hop = { el: null, ball: null, introStart: 0, introDone: false };
const slotOf = () => {
  const dot = heroScene?.querySelector('.hm-dot');
  if (!dot) return null;
  const r = dot.getBoundingClientRect();
  if (!hop.fs) hop.fs = parseFloat(getComputedStyle(dot.parentElement).fontSize);
  const fs = hop.fs;
  return { x: r.left + r.width / 2, y: r.bottom - .28 * fs, r: .08 * fs };
};
/* After the title, the paper plane flies to the word in focus, wherever on the page:
   the line that came in last on the screen (the first of a group that came in together), and sits just above it. */
const FOCUS_SEL = '.tell [data-at], .scene-table .dish.is-current > span, .hi-name, .who-notes [data-at], .who-unit > span, .who-after, .rb-say [data-at], .end-title, .scene-contact .say';
const focusAt = (el) => {
  // (a dish's label is read from its own step, when its cloche goes up, not from when the plates came down)
  const j = el.matches('.dish > span') ? (table.dishes || []).indexOf(el.parentElement) : -1;
  if (j >= 0) return TABLE_OFF + j + 1;
  return Number((el.matches('[data-at]') ? el : el.closest('[data-at]'))?.dataset.at ?? 0);
};
const focusShown = (el, scene) => {
  if (el.closest('.visually-hidden, .scene-who:not(.is-static) .tell') || el.classList.contains('is-past')) return false;
  if (!scene.classList.contains('is-static')) {
    const gate = el.matches('[data-at]') ? el : el.closest('[data-at]');
    if (gate && !gate.classList.contains('is-in')) return false;
  }
  return el.checkVisibility ? el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) : true;
};
// the first line of an element: the plane points at where reading starts
const firstLine = (el) => {
  const range = document.createRange();
  range.selectNodeContents(el);
  const rects = Array.from(range.getClientRects()).filter((r) => r.width > 2 && r.height > 2);
  if (!rects.length) return null;
  const top = Math.min(...rects.map((r) => r.top));
  const line = rects.filter((r) => Math.abs(r.top - top) < Math.max(4, rects[0].height * .4));
  return { left: Math.min(...line.map((r) => r.left)), right: Math.max(...line.map((r) => r.right)), top, bottom: Math.max(...line.map((r) => r.bottom)) };
};
// the words of an element, as boxes on screen (letters in their own spans still make one word)
const wordRects = (el) => {
  const out = [], range = document.createRange();
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let cur = null;
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    for (const m of n.data.matchAll(/\S+|\s+/g)) {
      if (/\s/.test(m[0][0])) { if (cur) { out.push(cur); cur = null; } continue; }
      range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length);
      const r = range.getBoundingClientRect();
      if (r.width < 1) continue;
      cur = cur ? { left: Math.min(cur.left, r.left), right: Math.max(cur.right, r.right), top: Math.min(cur.top, r.top), bottom: Math.max(cur.bottom, r.bottom) } : { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
    }
  }
  if (cur) out.push(cur);
  return out;
};
const focusTarget = () => {
  const vh = window.innerHeight, vw = window.innerWidth;
  let best = null;
  for (const scene of document.querySelectorAll('[data-scene]')) {
    if (scene === heroScene) continue;
    const sb = scene.getBoundingClientRect();
    if (sb.bottom < vh * .3 || sb.top > vh * .7) continue;
    // Who am I: once the room pulls back into the plane, the words are not to be read any more
    if (scene === hi.scene && !scene.classList.contains('is-static') && (scene.hopU ?? 0) >= HI_ZOOM[0] - .15) continue;
    const still = scene.classList.contains('is-static');
    const shown = [];
    for (const el of scene.querySelectorAll(FOCUS_SEL)) {
      if (el.querySelector(FOCUS_SEL)) continue;
      if (!focusShown(el, scene)) continue;
      const r = firstLine(el);
      if (!r || r.top < 70 || r.bottom > vh - 10 || r.right < 0 || r.left > vw) continue;
      shown.push({ el, r, at: focusAt(el) });
    }
    if (!shown.length) continue;
    if (still) {
      // a still page: the line nearest the middle
      for (const c of shown) { const score = -Math.abs((c.r.top + c.r.bottom) / 2 - vh * .45); if (!best || score > best.score) best = { ...c, score, words: null }; }
      continue;
    }
    // a moving scene: the lines that came in last, read word by word as the scroll goes on, until the next lines arrive
    const a = Math.max(...shown.map((c) => c.at));
    const group = shown.filter((c) => c.at === a);
    const later = Array.from(scene.querySelectorAll(FOCUS_SEL)).map(focusAt).filter((x) => x > a);
    const b = later.length ? Math.min(...later) : scene === hi.scene ? HI_ZOOM[0] - .2 : Number(scene.dataset.steps || 0) + .6;
    // (the table's question goes when the waiters come in: it is read out before then)
    // (a dish's label, up to the next dish's step; the last one has the rest of the scene)
    const label = group[0].el.matches('.dish > span');
    const bb = scene !== table.scene ? b : a < TABLE_OFF ? Math.min(b, TABLE_OFF) : label && a < TABLE_OFF + (table.dishes || []).length ? a + .75 : b;
    const words = group.flatMap((c) => wordRects(c.el));
    if (!words.length) continue;
    // (a line marked data-read is read out by then: the effect that follows it, a crack, a zoom, a swap, a new room, waits for the arrow)
    const by = Math.min(bb, ...group.map((c) => Number(c.el.closest('[data-read]')?.dataset.read ?? Infinity)));
    const raw = ((scene.hopU ?? a) - a) / Math.max(.2, (by - a) * .85);
    // (the last word read and nothing new to read yet: it leaves until the next line arrives)
    if (raw > 1.12) continue;
    const f = Math.min(.999, Math.max(0, raw));
    const k = Math.floor(f * words.length);
    const score = 1e6 + a;
    if (!best || score > best.score) best = { el: group[0].el, r: words[k], score, key: k };
  }
  if (!best) return null;
  const fs = parseFloat(getComputedStyle(best.el).fontSize) || 24;
  const R = Math.max(6, Math.min(14, fs * .11));
  return { el: best.el, key: best.key ?? 0, x: (best.r.left + best.r.right) / 2, y: best.r.top - R * 1.7, r: R };
};
const renderHop = () => {
  if (!hop.el) return;
  const off = reducedMotion.matches || !heroScene || heroScene.classList.contains('is-static');
  document.body.classList.toggle('has-hop', !off);
  if (off) { hop.atSlot = false; hop.introDone = true; hop.moving = false; hop.wakeUntil = 0; hop.el.style.opacity = '0'; hop.cur = null; return; }
  const now = performance.now();
  const dt = Math.min(.05, Math.max(.001, (now - (hop.lt || now)) / 1000));
  hop.lt = now;
  const vh = stageHeight();
  const heroBox = heroScene.getBoundingClientRect();
  const atTop = heroBox.bottom > vh * .45 + (heroBox.height - vh) * .45;
  hop.atSlot = atTop;
  let tgt = null, show = true, drop = 0;
  if (atTop) {
    const slot = slotOf();
    if (!slot) return;
    tgt = { el: null, ...slot };
    if (!hop.introDone) {
      const t = (now - hop.introStart) / 1100;
      if (t >= 1) hop.introDone = true;
      else if (t < 0) show = false;
      // (it glides in from the left and settles at the end of the title)
      else { const e = 1 - (1 - t) ** 3; tgt = { el: null, x: lerp(-80, slot.x, e), y: slot.y - (1 - e) * Math.min(160, slot.y * .6), r: slot.r }; hop.cur = { ...tgt }; }
    }
    // resting at the end of the title, it floats a little, as if on air
    if (hop.introDone) drop = -Math.sin(2 * Math.PI * (((now - hop.introStart) / 1600) % 1)) * slot.r * .5;
  } else {
    hop.introDone = true;
    tgt = focusTarget();
    if (!tgt) show = false;
  }
  const overlay = document.body.classList.contains('index-open');
  if (overlay) show = false;
  if (!show || !tgt) { hop.el.style.opacity = '0'; hop.cur = null; hop.tEl = undefined; hop.moving = false; return; }
  // the same word: it rides along with it; a new word: it flies there, in a small arc
  if (!hop.cur) hop.cur = { ...tgt };
  else if (tgt.el === hop.tEl && tgt.key === hop.tKey && hop.last) { hop.cur.x += tgt.x - hop.last.x; hop.cur.y += tgt.y - hop.last.y; }
  hop.tEl = tgt.el; hop.tKey = tgt.key; hop.last = { x: tgt.x, y: tgt.y };
  const k = 1 - Math.exp(-dt * 9);
  const dist = Math.hypot(tgt.x - hop.cur.x, tgt.y - hop.cur.y);
  hop.cur.x += (tgt.x - hop.cur.x) * k; hop.cur.y += (tgt.y - hop.cur.y) * k; hop.cur.r += (tgt.r - hop.cur.r) * k;
  hop.moving = dist > .5;
  const lift = -Math.min(60, 8 + dist * .45) * Math.min(1, dist / 6);
  const px = hop.cur.x, py = hop.cur.y + lift + drop;
  hop.el.style.opacity = '1';
  hop.el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;
  hop.el.style.setProperty('--r', `${hop.cur.r.toFixed(2)}px`);
  // it points the way it flies, and levels out when it rests
  const dx = px - (hop.lx ?? px), dy = py - (hop.ly ?? py);
  hop.lx = px; hop.ly = py;
  const aim = Math.hypot(dx, dy) > .6 ? Math.max(-40, Math.min(40, Math.atan2(dy, Math.abs(dx)) * 180 / Math.PI)) * Math.sign(dx || 1) : 0;
  hop.a = (hop.a || 0) + (aim - (hop.a || 0)) * .35;
  if (Math.abs(dx) > .6) hop.dir = dx < 0 ? -1 : 1;
  hop.ball.style.transform = `scaleX(${hop.dir || 1}) rotate(${hop.a.toFixed(1)}deg)`;
  if (!hop.running && (hop.atSlot || hop.moving || !hop.introDone)) { hop.running = true; requestAnimationFrame(hop.tick); }
};
const startHop = () => {
  if (!heroScene || hop.el) return;
  hop.el = document.createElement('i');
  hop.el.className = 'hop-dot';
  hop.el.setAttribute('aria-hidden', 'true');
  hop.ball = document.createElement('i');
  hop.ball.innerHTML = '<svg viewBox="0 0 38 26" focusable="false"><path d="M1 12 37 1 14 16Z" fill="#fc4109"/><path d="M14 16 37 1 19 25Z" fill="#c2350b"/></svg>';
  hop.el.appendChild(hop.ball);
  document.body.appendChild(hop.el);
  // only bounce in when the page opens at the top
  hop.introDone = reducedMotion.matches || window.scrollY > 40;
  hop.introStart = performance.now() + 350;
  // keep drawing while the dot bounces in or hops in the title; scrolling back to the top wakes it again
  hop.tick = () => { renderHop(); if (!hop.introDone || hop.atSlot || hop.moving || performance.now() < (hop.wakeUntil || 0)) requestAnimationFrame(hop.tick); else { hop.running = false; hop.lt = 0; } };
  hop.running = true;
  requestAnimationFrame(hop.tick);
  // closing the Index or story over the opening wakes the dot again
  new MutationObserver(renderHop).observe(document.body, { attributes: true, attributeFilter: ['class'] });
};

// the middle of the top bar's text line, wherever the bar's size puts it
const hudName = document.querySelector('.hud-name');
const hudLine = () => { const r = hudName?.getBoundingClientRect(); return r && r.height ? r.top + r.height / 2 : 45; };

/* How I think: rules I break, one moment per rule (like the reference's "break the rule on purpose").
   0  a wall of identical template posts: she walks up, turns one upside down and swaps it for her orange
   1  "Symmetry is a rule." The symmetric portrait breaks into a cubist one
   2  "Keep it subtle" is a rule. She pulls a rope down, twice, and a huge BUY NOW sign comes down over the polite little board
   3  "Always listen to the client" is a rule. Headphones drop on... just kidding: she picks up
   Each moment opens over the one before in a circle, from the orange. Everything follows the scroll. */
const think = (() => {
  const scene = document.querySelector('.scene-think');
  if (!scene) return { scene: null };
  const moments = Array.from(scene.querySelectorAll('.rb-moment')).map((el) => ({ el, svg: el.querySelector('.rb-svg') }));
  const q = (sel) => scene.querySelector(sel);
  return {
    scene, moments,
    svg: moments[0].svg,
    // the portal shrinks into the kept word, and the next room opens from it
    card: q('.rb-keep'),
    // the first rule is words only: each lights up in turn, then all but "break" break
    words0: Array.from(moments[0]?.el.querySelectorAll('.rb-words .w') || []).map((w, i) => ({ w, keep: !!w.closest('.rb-keep'), r: [Math.sin(i * 12.9898) * 43758.5453 % 1, Math.sin(i * 78.233) * 12543.31 % 1, Math.sin(i * 39.425) * 9631.7 % 1].map(Math.abs) })),
    // in the sign room she pulls the rope (her arm is posed from here)
    arm2: moments[2]?.el.querySelector('.rb-rig'),
    // her painted poses: in the sign room arm down or up on the rope, in the phone room standing or on the phone
    stand2: moments[2]?.el.querySelector('.rb-p-stand'), pull2: moments[2]?.el.querySelector('.rb-p-pull'),
    stand3: moments[3]?.el.querySelector('.rb-p-stand'), phone3: moments[3]?.el.querySelector('.rb-p-phone'),
    sym: q('.rb-sym'), pieces: Array.from(scene.querySelectorAll('.rb-pc')),
    // in the portrait room she walks across, and the portrait breaks as she passes it
    walker: moments[1]?.el.querySelector('.rb-her'), walkerShadow: moments[1]?.el.querySelector('ellipse[fill="url(#rb-shadow)"]'),
    walkLegs: moments[1] ? [moments[1].el.querySelector('.rb-leg-l'), moments[1].el.querySelector('.rb-leg-r')] : [],
    sign: q('.rb-sign'), tip: q('.rb-tip'), ropeDash: q('.rb-rope-dash'), ropeCoil: q('.rb-rope-coil'),
    cans: q('.rb-cans'), rec: q('.rb-rec'), phone: q('.rb-phone'),
    attrs: new Map(),
    s: 0, last: '',
  };
})();
// in drawing units: where her orange is, where it lands, where each next moment opens from,
// and what each moment's words must keep clear of
const RB = {
  // the feed: the post she swaps, where she walks to, where her hand meets it
  flip: [990, 390],
  // the sign room: the rope hangs just left of her, she grips it high and pulls it down, twice
  rope: { hi: [1196, 248], lo: [1196, 404] },
  open: [null, [990, 390], [966, 526], [930, 360]],
  rec: [860, 528], hand: [1040, 270],
  walk: { at: [1105, 205], dx: -580, from: 2.55, to: 3.35 },
  keep: [[], [[700, 170, 340, 430], [1105, 205, 190, 595], [525, 205, 190, 595]], [[560, 232, 620, 250], [690, 640, 140, 160], [1262, 205, 190, 595]], [[690, 500, 340, 300], [960, 160, 240, 640]]],
};
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const backOut = (t) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;
// write an attribute only when it changes
const set = (el, a, v) => {
  if (!el) return;
  const m = think.attrs.get(el) || think.attrs.set(el, {}).get(el);
  if (m[a] === v) return;
  m[a] = v;
  el.setAttribute(a, v);
};
// her arm (the viewer's left one, shoulder at 108 226 in her frame): reach for a point.
// Each room bends the elbow one way only (1: out to her side, -1: down), so it never flips across her mid-move
const ARM = { sx: 108, sy: 226, l1: 190, l2: 190 };
const reach = (rig, [tx, ty], bend) => {
  if (!rig) return;
  const dx = tx - ARM.sx, dy = ty - ARM.sy;
  const d = Math.min(ARM.l1 + ARM.l2 - 1, Math.max(20, Math.hypot(dx, dy)));
  const base = Math.atan2(dy, dx);
  const al = Math.acos(Math.min(1, Math.max(-1, (ARM.l1 ** 2 + d * d - ARM.l2 ** 2) / (2 * ARM.l1 * d))));
  const t1 = base + bend * al;
  const ex = ARM.sx + ARM.l1 * Math.cos(t1), ey = ARM.sy + ARM.l1 * Math.sin(t1);
  // (a point out of reach: the hand goes as far as the arm does, toward it)
  const n = Math.hypot(dx, dy) || 1;
  const t2 = Math.atan2(ARM.sy + dy * d / n - ey, ARM.sx + dx * d / n - ex);
  const deg = 180 / Math.PI;
  set(rig, 'transform', `translate(${ARM.sx} ${ARM.sy}) rotate(${(t1 * deg - 90).toFixed(2)})`);
  set(rig.querySelector('.rb-fore'), 'transform', `translate(0 ${ARM.l1}) rotate(${((t2 - t1) * deg).toFixed(2)})`);
};
// her hand at rest: in front of her, holding what she holds; or empty, her arm down at her side
const REST = [176, 404], HANG = [92, 588];
// from the room's drawing units into her frame (she is drawn at half size from her top left)
const inHer = ([x, y], [hx, hy]) => [(x - hx) * 2, (y - hy) * 2];
const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
// a walk: her steps follow the distance walked, and start and stop with it
const walkHer = (her, legs, shadow, W, S, shadowX) => {
  const wk = Math.min(1, Math.max(0, (S - W.from) / (W.to - W.from)));
  const pos = wk * wk * (3 - 2 * wk), x = W.dx * pos;
  const phase = Math.abs(x) / 72 * Math.PI, amp = Math.min(1, wk * (1 - wk) * 10);
  const leg = 13 * Math.sin(phase) * amp, bob = -Math.abs(Math.sin(phase)) * 9 * amp;
  set(her, 'transform', `translate(${(W.at[0] + x).toFixed(1)} ${(W.at[1] + bob).toFixed(1)}) rotate(${(Math.sign(W.dx) * 2.5 * amp).toFixed(2)} 95 580) scale(0.5)`);
  set(legs[0], 'transform', `rotate(${leg.toFixed(2)} 145 566)`);
  set(legs[1], 'transform', `rotate(${(-leg).toFixed(2)} 236 566)`);
  if (shadow) {
    set(shadow, 'cx', (shadowX + x).toFixed(1));
    set(shadow, 'rx', (120 - 30 * Math.abs(Math.sin(phase)) * amp).toFixed(1));
  }
  return [W.at[0] + x, W.at[1]];
};
const toStage = (svg, [x, y]) => {
  const m = svg.getScreenCTM();
  const st = svg.closest('.stage').getBoundingClientRect();
  return m ? [m.a * x + m.c * y + m.e - st.left, m.b * x + m.d * y + m.f - st.top, m.a] : [0, 0, 1];
};
// The opening sentence shatters like glass: cracks run out from "break", then the sentence falls apart in shards.
// The shards are copies of the sentence, each clipped to one piece of a broken pane (rebuilt when the size changes).
const glass = { key: '', shards: [], cracks: null };
const buildGlass = (box, keep) => {
  const w = box.offsetWidth, h = box.offsetHeight;
  const key = `${w}x${h}:${keep.offsetLeft},${keep.offsetTop}`;   // (a font swap can move "break" inside a box of the same size)
  if (!w || !h || key === glass.key) return;
  glass.key = key;
  box.querySelectorAll('.rb-shard, .rb-cracks').forEach((n) => n.remove());
  const kb = keep.getBoundingClientRect(), bb = box.getBoundingClientRect();
  const cx = kb.left + kb.width / 2 - bb.left, cy = kb.top + kb.height / 2 - bb.top;
  const R = Math.max(Math.hypot(cx, cy), Math.hypot(w - cx, cy), Math.hypot(cx, h - cy), Math.hypot(w - cx, h - cy)) * 1.15;
  const rnd = (i, k) => Math.abs(Math.sin(i * 91.17 + k * 13.73) * 43758.5453 % 1);
  const K = 13;
  const rays = Array.from({ length: K }, (_, i) => {
    const a = (i + (rnd(i, 1) - .5) * .6) / K * Math.PI * 2;
    const r1 = R * (.2 + .22 * rnd(i, 2)), r2 = R * (.5 + .2 * rnd(i, 3));
    return { a, p1: [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1], p2: [cx + Math.cos(a) * r2, cy + Math.sin(a) * r2], p3: [cx + Math.cos(a) * R * 1.6, cy + Math.sin(a) * R * 1.6] };
  });
  const polys = [];
  rays.forEach((r, i) => {
    const n = rays[(i + 1) % K];
    polys.push([[cx, cy], r.p1, n.p1], [r.p1, r.p2, n.p2, n.p1], [r.p2, r.p3, n.p3, n.p2]);
  });
  const src = Array.from(box.children).filter((c) => c.tagName === 'P').map((c) => c.outerHTML).join('');
  glass.shards = polys.map((poly, i) => {
    const el = document.createElement('div');
    el.className = 'rb-shard';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = src;
    el.querySelectorAll('[data-at], [style], .is-in').forEach((n) => { n.removeAttribute('data-at'); n.removeAttribute('style'); n.classList.remove('is-in'); });
    el.style.clipPath = `polygon(${poly.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(', ')})`;
    const mx = poly.reduce((a, q) => a + q[0], 0) / poly.length - cx, my = poly.reduce((a, q) => a + q[1], 0) / poly.length - cy;
    const d = Math.hypot(mx, my) || 1;
    box.appendChild(el);
    return { el, dx: mx / d, dy: my / d, ring: i % 3, r: rnd(i, 7), r2: rnd(i, 8), last: '' };
  });
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'rb-cracks'); svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`); svg.setAttribute('width', w); svg.setAttribute('height', h);
  const line = (pts, wdt) => { const pth = document.createElementNS(NS, 'path'); pth.setAttribute('d', `M${pts.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L')}`); pth.setAttribute('pathLength', '1'); pth.setAttribute('stroke-dashoffset', '1'); pth.setAttribute('stroke-width', wdt); svg.appendChild(pth); return pth; };
  const paths = [];
  rays.forEach((r, i) => { const n = rays[(i + 1) % K]; paths.push(line([[cx, cy], r.p1, r.p2, r.p3], 2.2), line([r.p1, n.p1], 1.4), line([r.p2, n.p2], 1.1)); });
  box.appendChild(svg);
  glass.cracks = { svg, paths };
};
const drawGlass = (S, still) => {
  if (!glass.shards.length) return;
  if (still) { glass.shards.forEach((g) => set(g.el, 'style', `clip-path: ${g.el.style.clipPath}; visibility: hidden`)); set(glass.cracks.svg, 'style', 'visibility: hidden'); return; }
  // the cracks race out from "break" (S 1.0 to 1.1), then each shard falls away (from 1.1), the inner ones first
  const crack = smooth(1.0, 1.1, S), broke = S >= 1.1;
  set(glass.cracks.svg, 'style', `visibility: ${crack > 0 && S < 1.3 ? 'visible' : 'hidden'}; opacity: ${(1 - smooth(1.12, 1.24, S)).toFixed(3)}`);
  glass.cracks.paths.forEach((pth, i) => set(pth, 'stroke-dashoffset', (1 - smooth(i % 3 * .25, i % 3 * .25 + .75, crack)).toFixed(3)));
  glass.shards.forEach((g) => {
    if (!broke) { set(g.el, 'style', `clip-path: ${g.el.style.clipPath}; visibility: hidden`); return; }
    const f = smooth(1.1 + g.ring * .04 + g.r * .08, 1.42 + g.ring * .04 + g.r * .08, S);
    const push = (30 + 150 * g.r) * f, fall = f * f * 820;
    const tx = g.dx * push + (g.r2 - .5) * 60 * f, ty = g.dy * push * .6 + fall;
    const rot = (g.r2 - .5) * 140 * f;
    set(g.el, 'style', `clip-path: ${g.el.style.clipPath}; visibility: visible; opacity: ${(1 - smooth(.55, 1, f)).toFixed(3)}; transform: translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) rotate(${rot.toFixed(1)}deg)`);
  });
};
const drawThink = (s, still) => {
  const t = think;
  const stage = t.scene.querySelector('.stage');
  const w = stage.clientWidth, h = stage.clientHeight;
  // a landscape screen sees the whole room, a phone the middle of it (the still page goes by the window)
  const wide = still ? window.innerWidth >= window.innerHeight : w >= h;
  t.moments.forEach(({ svg }) => set(svg, 'viewBox', wide ? svg.dataset.vb : svg.dataset.vbp));
  // the moments open one over the other, in a circle from the orange
  let top = 0;
  t.moments.forEach((mo, k) => {
    mo.u = still || k === 0 ? 1 : smooth(2 * k - .36, 2 * k - .02, s);
    if (mo.u > 0) top = k;
  });
  t.moments.forEach(({ el, u }, k) => {
    // a moment is drawn while it opens and while it is on top (and always on the still page)
    const shown = still || (u > 0 && (k === top || (k === top - 1 && t.moments[top].u < 1)));
    // (its words stay in the page for screen readers, only unseen)
    el.classList.toggle('is-off', !shown);
    if (!shown) { set(el, 'style', 'visibility: hidden'); return; }
    if (still || k === 0 || u >= 1) { set(el, 'style', ''); return; }
    // (the portrait room opens from "break", the one word left standing)
    const kr = k === 1 ? t.card?.getBoundingClientRect() : null, sr = stage.getBoundingClientRect();
    const [ox, oy] = kr && kr.width ? [kr.left + kr.width / 2 - sr.left, kr.top + kr.height / 2 - sr.top] : toStage(t.moments[k - 1].svg, RB.open[k]);
    const r = Math.max(Math.hypot(ox, oy), Math.hypot(w - ox, oy), Math.hypot(ox, h - oy), Math.hypot(w - ox, h - oy));
    set(el, 'style', `clip-path: circle(${(r * u).toFixed(1)}px at ${ox.toFixed(1)}px ${oy.toFixed(1)}px)`);
    // does the new room cover the top bar yet (both ends of its line)?
    const y = hudLine() - stage.getBoundingClientRect().top;
    t.moments[k].covers = Math.hypot(40 - ox, y - oy) < r * u && Math.hypot(w - 40 - ox, y - oy) < r * u;
  });
  // the top bar turns dark once the light room covers most of it
  // the top bar turns dark once the light room covers it (only the first room is blue)
  if (!still) t.scene.dataset.tone = top === 0 || (top === 1 && t.moments[1].u < 1 && !t.moments[1].covers) ? 'light' : 'dark';
  const S = still ? 99 : s;
  // 0: the rule, word by word: each word lights up as you scroll, then the sentence cracks like glass around "break" and shatters
  const n0 = t.words0.length;
  const box = t.card?.closest('.rb-words');
  if (box && !still && !reducedMotion.matches) buildGlass(box, t.card);
  t.words0.forEach(({ w, keep }, i) => {
    // (the still page reads the whole sentence)
    if (still) { set(w, 'style', ''); return; }
    const lit = smooth(.12 + i * .8 / n0, .12 + (i + 1.6) * .8 / n0, S);
    if (keep) { set(w, 'style', `opacity: ${(.62 + .38 * lit).toFixed(3)}; transform: scale(${(1 + .14 * smooth(1.3, 1.55, S)).toFixed(3)})`); return; }
    // a shiver as the cracks run, then the shards take over from the words
    const crack = smooth(1.0, 1.1, S) * (S < 1.1 ? 1 : 0);
    const jx = Math.sin(S * 900 + i) * 1.5 * crack;
    set(w, 'style', `opacity: ${S >= 1.1 ? 0 : (.62 + .38 * lit).toFixed(3)}; transform: translate(${jx.toFixed(1)}px, 0)`);
  });
  drawGlass(S, still);
  // 1: she walks across the room, in front of the portrait, and as she passes it the symmetry breaks
  if (t.walker) walkHer(t.walker, t.walkLegs, t.walkerShadow, RB.walk, S, 1200);
  // the calm face fades and the cubist planes slide in, one after another (once the arrow has read "Break it.")
  set(t.sym, 'opacity', (1 - smooth(3.36, 3.56, S)).toFixed(3));
  t.pieces.forEach((pc, i) => {
    const [dx, dy, r] = pc.dataset.o.split(' ').map(Number);
    const k = smooth(3.36 + i * .008, 3.52 + i * .008, S);
    set(pc, 'opacity', k.toFixed(3));
    set(pc, 'style', `transform-box: fill-box; transform-origin: center; transform: translate(${(dx * 3 * (1 - k)).toFixed(1)}px, ${(dy * 3 * (1 - k)).toFixed(1)}px) rotate(${(r * 2 * (1 - k)).toFixed(1)}deg)`);
  });
  // 2: she reaches up for the rope and pulls it down, twice; the sign comes down in two drops, the little board tips over
  const her2 = [1262, 205], R = RB.rope;
  const grab = smooth(4.62, 4.86, S), p1 = smooth(4.94, 5.12, S), back = smooth(5.12, 5.22, S), p2 = smooth(5.24, 5.4, S);
  const grip = R.hi[1] + (R.lo[1] - R.hi[1]) * (p1 - back + p2);
  reach(t.arm2, mix(HANG, inHer([R.hi[0], grip], her2), grab), -1);
  // her hand is on the rope from the grab through each pull (the rope runs through her fist);
  // her arm is down only between the pulls and once the second is done
  const raised = grab > .5 && !(p1 > .98 && back < .02) && p2 < .98;
  set(t.pull2, 'style', raised ? 'opacity: 1' : 'opacity: 0');
  set(t.stand2, 'style', raised ? 'opacity: 0' : 'opacity: 1');
  const d = .45 * p1 + .55 * p2;
  // the rope runs down with her hand while she pulls (and stays put while she reaches up again)
  set(t.ropeDash, 'stroke-dashoffset', (-(p1 + p2) * (R.lo[1] - R.hi[1])).toFixed(1));
  // and what she pulls down piles up on the floor
  set(t.ropeCoil, 'transform', `translate(${R.hi[0]} 598) scale(${(1 + .3 * (p1 + p2)).toFixed(3)}) translate(${-R.hi[0]} -598)`);
  set(t.sign, 'transform', `translate(0 ${lerp(-760, 0, p2 > 0 ? .45 + .55 * backOut(p2) : d).toFixed(1)})`);
  set(t.tip, 'transform', `rotate(${(smooth(5.22, 5.42, S) * -82).toFixed(1)} -62 0)`);
  // 3: the phone rings until the joke, then the call is taken: the receiver lifts off its cradle and the ringing stops
  // (her figure is no longer in this room, so the receiver stays by the phone)
  const pick = smooth(8.1, 8.5, S);
  const [rx, ry] = RB.rec;
  set(t.rec, 'transform', `translate(${rx.toFixed(1)} ${(ry - 70 * pick).toFixed(1)}) rotate(${(-18 * pick).toFixed(1)})`);
  set(t.rec, 'opacity', '1');
  const off = pick > .05;
  if (t.phone && t.phone.classList.contains('is-off') !== off) { t.phone.classList.toggle('is-off', off); t.rec.classList.toggle('is-off', off); }
};
const renderThink = (scene, progress) => {
  const s = progress * (Number(scene.dataset.steps) + .6);
  think.s = s;
  // it starts under the end of My experience, and shows only once it reaches the top (under the orange)
  const hide = !!route.scene && scene.getBoundingClientRect().top > .5;
  // (unseen, not hidden: its words stay readable to screen readers)
  if (hide !== think.hidden) { think.hidden = hide; scene.querySelector('.stage').style.opacity = hide ? '0' : ''; }
  const key = `${s.toFixed(4)}:${think.svg.clientWidth}x${think.svg.clientHeight}`;
  if (key === think.last) return;
  think.last = key;
  drawThink(s);
};
// back to the start
const resetThink = () => {
  if (!think.scene) return;
  think.hidden = false;
  think.scene.querySelector('.stage').style.opacity = '';
  think.last = '';
  think.attrs.clear();
  think.moments.forEach(({ el }) => { el.removeAttribute('style'); el.classList.remove('is-off'); });
  drawThink(0);
  think.scene.dataset.tone = 'light';
};
// the still page: every moment finished, one under the other
const stillThink = () => {
  if (!think.scene) return;
  think.attrs.clear();
  drawThink(0, true);
  think.scene.dataset.tone = 'light';
  think.last = '';
};
// would the words run into the drawing (a near-square screen)? Then the moments read as a still page
const thinkClash = () => {
  const st = think.scene.querySelector('.stage').getBoundingClientRect();
  return think.moments.some(({ el, svg }, k) => {
    const lines = Array.from(el.querySelectorAll('.rb-say p')).map((p) => p.getBoundingClientRect());
    const low = Math.max(...lines.map((r) => r.bottom)) - st.top + 12, right = Math.max(...lines.map((r) => r.right)) - st.left + 12;
    return RB.keep[k].some(([x, y]) => {
      const [x0, y0] = toStage(svg, [x, y]);
      return low > y0 && right > x0;
    });
  });
};

/* Me and AI, two moments:
   0  the spark: her sleeve and a robot hand reach for each other; the orange lights up between them
   1  FeedForward: an Insights screenshot drops into the machine, three ranked tests come out
   The whole section opens over How I think in a circle from the ringing phone, the way each moment opens
   over the last. */
const ai = (() => {
  const scene = document.querySelector('.scene-ai');
  if (!scene) return { scene: null };
  const moments = Array.from(scene.querySelectorAll('.rb-moment')).map((el) => ({ el, svg: el.querySelector('.rb-svg') }));
  const q = (sel) => scene.querySelector(sel);
  return {
    scene, moments, stage: q('.stage'),
    fly: Array.from(scene.querySelectorAll('.ai-fly')), sweep: q('.ai-sweep'), sketch: q('.ai-sketch'), swap: q('.ai-swap'), spark: q('.ai-spark'),
    parade: q('.ai-parade'),
    marchers: Array.from(scene.querySelectorAll('.ai-parade > [data-dx]')).map((el) => ({ el, dx: Number(el.dataset.dx), body: el.querySelector('.ai-botb'), legs: [el.querySelector('.ai-leg-l'), el.querySelector('.ai-leg-r')], arms: el.querySelector('.ai-arms') })),
    s: 0, last: '',
  };
})();
// in drawing units: where each moment opens from, where the parade marches, and what the words keep clear of
const AI = {
  at: [0, 2],
  open: [null, [640, 401]],
  phone: [860, 566],
  // (she starts off the left edge and stops near the right; on a phone the parade is smaller and closer together)
  march: { from: -300, wide: { to: 1250, k: 1, sp: 1 }, tall: { to: 1060, k: .86, sp: .6 } },
  keep: [[[100, 300], [760, 150]], [[1117, 360], [930, 430]]],
};
const drawAi = (s, still) => {
  const t = ai;
  const w = t.stage.clientWidth, h = t.stage.clientHeight;
  const wide = still ? window.innerWidth >= window.innerHeight : w >= h;
  t.moments.forEach(({ svg }) => set(svg, 'viewBox', wide ? svg.dataset.vb : svg.dataset.vbp));
  let top = 0;
  t.moments.forEach((mo, k) => {
    mo.u = still || k === 0 ? 1 : smooth(AI.at[k] - .36, AI.at[k] - .02, s);
    if (mo.u > 0) top = k;
  });
  t.moments.forEach(({ el, u }, k) => {
    const shown = still || (u > 0 && (k === top || (k === top - 1 && t.moments[top].u < 1)));
    el.classList.toggle('is-off', !shown);
    if (!shown) { set(el, 'style', 'visibility: hidden'); return; }
    if (still || k === 0 || u >= 1) { set(el, 'style', ''); return; }
    const [ox, oy] = toStage(t.moments[k - 1].svg, AI.open[k]);
    const r = Math.max(Math.hypot(ox, oy), Math.hypot(w - ox, oy), Math.hypot(ox, h - oy), Math.hypot(w - ox, h - oy));
    set(el, 'style', `clip-path: circle(${(r * u).toFixed(1)}px at ${ox.toFixed(1)}px ${oy.toFixed(1)}px)`);
  });
  // a pair of lines gives way to the next pair (all of them on the still page)
  const step = Math.floor(s);
  t.scene.querySelectorAll('[data-off]').forEach((p) => p.classList.toggle('is-past', !still && step >= Number(p.dataset.off)));
  const S = still ? 99 : s;
  // 0: the picture is a grey underdrawing. On "painting" the paint sweeps in, left to right,
  // she drifts the last bit closer, and the spark lights between the fingertips
  if (t.swap) t.swap.classList.toggle('is-swapped', S >= 1);
  const paint = smooth(1.08, 1.5, S);
  set(t.sweep, 'width', lerp(0, 2400, paint).toFixed(1));
  // (the grey copy is not drawn once the paint covers it)
  set(t.sketch, 'visibility', paint >= 1 ? 'hidden' : 'visible');
  const fly = lerp(70, 0, smooth(.0, 1.4, S));
  t.fly.forEach((g) => set(g, 'transform', `translate(${fly.toFixed(1)} 0)`));
  const sp = smooth(1.3, 1.55, S);
  set(t.spark, 'transform', `translate(640.3 400.9) scale(${sp.toFixed(3)})`);
  // 1: she marches in with her coffee, her helpers in step behind her; on "the heavy lifting" they hoist their crates
  const P = AI.march[wide ? 'wide' : 'tall'];
  const go = still ? 1 : 1 - (1 - Math.min(1, Math.max(0, (S - 1.6) / 3.6))) ** 2;
  const X = lerp(AI.march.from, P.to, go);
  set(t.parade, 'transform', `translate(${X.toFixed(1)} 790) scale(${P.k}) translate(0 -790)`);
  // (the steps follow the distance walked; they fade in and out at the start and the stop, so no one stops mid-stride)
  const ph = (X - AI.march.from) / 70 * Math.PI, amp = Math.min(1, go * (1 - go) * 30);
  const hoist = still ? 1 : smooth(4.0, 4.4, S);
  t.marchers.forEach((m, i) => {
    const p = ph + i * .9, sn = Math.sin(p) * amp;
    const dx = m.dx * P.sp / P.k;
    if (!m.body) {
      set(m.el, 'transform', `translate(${dx.toFixed(1)} ${(-Math.abs(sn) * 7).toFixed(1)}) rotate(${(sn * 1.5).toFixed(2)} 0 790)`);
      return;
    }
    set(m.el, 'transform', `translate(${dx.toFixed(1)} 0)`);
    set(m.body, 'transform', `translate(0 ${(-Math.abs(sn) * 8).toFixed(1)})`);
    set(m.legs[0], 'transform', `translate(0 ${(-Math.max(0, sn) * 14).toFixed(1)})`);
    set(m.legs[1], 'transform', `translate(0 ${(-Math.max(0, -sn) * 14).toFixed(1)})`);
    set(m.arms, 'transform', `translate(0 ${(-hoist * (40 + Math.abs(sn) * 12)).toFixed(1)})`);
  });
  gateLinks(t, S, still);
};
// the whole section opens over How I think in a circle from the phone; till then How I think holds still under it
const aiEntrance = (s) => {
  const u = smooth(0, .45, s);
  const ts = think.scene && think.scene.querySelector('.stage');
  // (closed and settled: nothing to measure)
  if (u === 0 && ai.clip === 'circle(0px at 0px 0px)' && !ai.hold) return;
  // How I think stays where it was until the circle has covered it (set first: the phone is measured after)
  let hold = '';
  if (ts && u > 0 && u < 1 && !think.scene.classList.contains('is-static')) {
    const off = think.scene.getBoundingClientRect().bottom - ts.offsetHeight;
    if (off < 0) hold = `translateY(${(-off).toFixed(1)}px)`;
  }
  if (ts && hold !== ai.hold) { ai.hold = hold; ts.style.transform = hold; }
  let clip = '';
  if (u === 0) clip = 'circle(0px at 0px 0px)';
  else if (u < 1) {
    const m = think.moments && think.moments[3] && think.moments[3].svg.getScreenCTM();
    const [px, py] = m ? [m.a * AI.phone[0] + m.e, m.d * AI.phone[1] + m.f] : [window.innerWidth / 2, window.innerHeight / 2];
    const st = ai.stage.getBoundingClientRect();
    const ox = px - st.left, oy = py - st.top, w = st.width, h = st.height;
    const r = Math.max(Math.hypot(ox, oy), Math.hypot(w - ox, oy), Math.hypot(ox, h - oy), Math.hypot(w - ox, h - oy));
    clip = `circle(${(r * u).toFixed(1)}px at ${ox.toFixed(1)}px ${oy.toFixed(1)}px)`;
  }
  if (clip !== ai.clip) { ai.clip = clip; ai.stage.style.clipPath = clip; }
};
const renderAi = (scene, progress) => {
  const s = progress * (Number(scene.dataset.steps) + .6);
  ai.s = s;
  aiEntrance(s);
  const key = `${s.toFixed(4)}:${ai.stage.clientWidth}x${ai.stage.clientHeight}`;
  if (key === ai.last) return;
  ai.last = key;
  drawAi(s);
};
const resetAi = () => {
  if (!ai.scene) return;
  ai.last = ''; ai.clip = null; ai.hold = null;
  ai.stage.style.clipPath = '';
  if (think.scene) think.scene.querySelector('.stage').style.transform = '';
  think.attrs.clear();
  ai.moments.forEach(({ el }) => { el.removeAttribute('style'); el.classList.remove('is-off'); });
  drawAi(0);
};
const stillAi = () => {
  if (!ai.scene) return;
  ai.stage.style.clipPath = ''; ai.clip = null;
  if (think.scene) think.scene.querySelector('.stage').style.transform = '';
  ai.hold = null;
  think.attrs.clear();
  drawAi(0, true);
  ai.last = '';
};
// the night sky only moves while Contact is on screen
(() => {
  const sky = document.querySelector('.scene-contact');
  if (!sky || !('IntersectionObserver' in window)) return;
  // (the moon and her are drawn through <use>, so the class also goes on the original: its copies follow it)
  const set = sky.querySelector('#ct-moonset');
  new IntersectionObserver(([e]) => {
    sky.classList.toggle('is-away', !e.isIntersecting);
    if (set) set.classList.toggle('ct-paused', !e.isIntersecting);
  }).observe(sky);
})();
// a link inside a line can only be reached once its line is on screen (always on the still page)
const gateLinks = (t, S, still) => {
  t.moments.forEach(({ el }) => el.querySelectorAll('.rb-say a').forEach((a) => {
    const at = Number(a.closest('[data-at]').dataset.at);
    // (and only until its line gives way to the next ones)
    const off = a.closest('[data-off]');
    const on = still || (!el.classList.contains('is-off') && S >= at && !(off && Math.floor(S) >= Number(off.dataset.off)));
    a.tabIndex = on ? 0 : -1;
    // (scrolled back past it while it had focus: let go of it)
    if (!on && document.activeElement === a) a.blur();
  }));
};
// would the words run into a drawing? (shared with How I think)
const sceneClash = (moments, keep) => {
  const st = moments[0].el.parentElement.getBoundingClientRect();
  return moments.some(({ el, svg }, k) => {
    // (lines out of the layout have no box: they do not count)
    const lines = Array.from(el.querySelectorAll('.rb-say p')).map((p) => p.getBoundingClientRect()).filter((r) => r.height > 0);
    if (!lines.length) return false;
    const low = Math.max(...lines.map((r) => r.bottom)) - st.top + 12, right = Math.max(...lines.map((r) => r.right)) - st.left + 12;
    return keep[k].some(([x, y]) => {
      const m = svg.getScreenCTM();
      if (!m) return false;
      return low > m.d * y + m.f - st.top && right > m.a * x + m.e - st.left;
    });
  });
};

/* The orange that links My experience to How I think: the race's leader swells until it fills the screen,
   then shrinks back down into the orange in her hand. */
const portal = (() => {
  const el = document.createElement('div');
  el.className = 'portal';
  el.setAttribute('aria-hidden', 'true');
  document.body.appendChild(el);
  return { el, on: false, last: '' };
})();
const renderPortal = () => {
  const p = portal;
  const off = () => { if (p.on) { p.el.style.visibility = 'hidden'; p.on = false; p.last = ''; } };
  if (!think.scene || !route.scene || reducedMotion.matches || think.scene.classList.contains('is-static') || route.scene.classList.contains('is-static')) return off();
  const vw = window.innerWidth, vh = window.innerHeight;
  const full = Math.hypot(vw, vh) / 2 + 20;
  const centre = [vw / 2, vh / 2];
  let r, c;
  if (think.s > 0) {
    const u = smooth(0, .6, think.s);
    if (u >= 1) return off();
    const m = think.svg.getScreenCTM();
    if (!m) return off();
    // into the post in her hand, wherever her hand holds it (else where she swaps it in)
    const hr = think.card?.getBoundingClientRect();
    const [mx, my] = RB.flip;
    const pan = hr && hr.width && hr.height ? [hr.left + hr.width / 2, hr.top + hr.height / 2] : [m.a * mx + m.c * my + m.e, m.b * mx + m.d * my + m.f];
    r = lerp(full, 17 * m.a, u);
    c = [lerp(centre[0], pan[0], u), lerp(centre[1], pan[1], u)];
  } else {
    const t = smooth(.93, .995, route.progress || 0);
    if (t <= 0) { p.lead = null; return off(); }
    // from the orange that is ahead in the race
    // the one ahead when it starts to grow, and it stays that one (or the middle, if none had arrived yet)
    if (p.lead == null) p.lead = route.fruit && route.fruit.length ? route.fruit.indexOf(route.fruit.reduce((a, b) => (b.y > a.y ? b : a))) : -1;
    let lead = centre;
    const f = p.lead >= 0 && route.fruit ? route.fruit[p.lead] : null;
    if (f) {
      const st = route.scene.querySelector('.stage').getBoundingClientRect();
      lead = [st.left + f.x, st.top + f.y];
    }
    r = lerp(route.R || 40, full, t);
    c = [lerp(lead[0], centre[0], t), lerp(lead[1], centre[1], t)];
  }
  const v = `translate(${c[0].toFixed(1)}px, ${c[1].toFixed(1)}px) scale(${(r / 100).toFixed(4)})`;
  if (v !== p.last) { p.el.style.transform = v; p.last = v; }
  if (!p.on) { p.el.style.visibility = 'visible'; p.on = true; }
};

const renderScenes = () => {
  const vh = window.innerHeight;
  let current = null;
  let under = null;
  const HUD_LINE = hudLine();
  // (it keeps looking for a moment after the scroll stops: a line or label can still be fading in)
  if (!reducedMotion.matches) hop.wakeUntil = performance.now() + 1500;
  if (hop.el && !hop.running) { hop.running = true; requestAnimationFrame(hop.tick); }
  sceneItems.forEach((entry) => {
    const { scene, steps, items } = entry;
    const box = scene.getBoundingClientRect();
    // a scene that starts under the one before it counts from where it shows
    const lead = leadOf(scene);
    const top = box.top + lead;
    const travel = box.height - lead - stageHeight();
    const progress = travel > 0 ? Math.min(1, Math.max(0, -top / travel)) : (top <= 0 ? 1 : 0);
    // (where the scroll is between steps: the paper plane reads along with it)
    scene.hopU = top > 0 ? -1 : progress * (steps + .6);
    // (Me and AI only counts once its circle has opened over most of the screen)
    const opening = scene === ai.scene && !scene.classList.contains('is-static') && progress * (steps + .6) < .25;
    if (top <= 80 && box.bottom > 80 && !opening) current = scene;
    // the top bar has no backing, so its colour follows the scene right under its text line
    if (top <= HUD_LINE && box.bottom > HUD_LINE && !opening) under = scene;
    if (scene.classList.contains('is-static')) return;
    if (scene.hasAttribute('data-out')) renderExit(scene, progress);
    // the last step lands with some scroll left over, so it can be read; a lead scene shows nothing before its turn
    // (the table too, though it starts right after the machines: its dishes drop only once it holds the screen)
    const step = (lead || scene === table.scene) && top > 0 ? -1 : Math.min(steps, Math.floor(progress * (steps + .6)));
    if (scene === who.scene) renderWho(scene, progress, step);
    if (scene === hi.scene) renderHi(scene, progress);
    if (scene === table.scene) renderTable(scene, progress, step);
    if (scene === route.scene) renderRoute(scene, progress, step);
    if (scene === think.scene) renderThink(scene, progress);
    if (scene === ai.scene) renderAi(scene, progress);
    if (step === entry.step) return;
    entry.step = step;
    items.forEach(({ el, at }) => el.classList.toggle('is-in', at <= step));
    onStepChange();
  });
  if (under) document.body.dataset.hud = under.dataset.tone || 'light';
  // bare top-bar text only over a flat wall (the opening room, Who am I)
  document.body.classList.toggle('hud-bare', !!under && (under.hasAttribute('data-out') || (under.hasAttribute('data-bare') && !under.classList.contains('is-static'))));
  if (current) {
    if (hudChapter) hudChapter.textContent = current.dataset.chapter || '';
  }
  renderPortal();
  renderLeap();
  const atEnd = window.scrollY + vh >= document.documentElement.scrollHeight - 4;
  document.body.classList.toggle('at-end', atEnd || window.scrollY > vh * 1.5);
};

// each history entry has a key; the reader's latest spot per key is kept in memory
// on every scroll (so it can never land on the wrong entry) and in sessionStorage for reloads
const newKey = () => Math.random().toString(36).slice(2, 10);
// a spot is kept as a place inside a scene, so a rotation or resize still lands in the same chapter
// a chapter's own range: a lead scene starts where it shows, and ends the scene before it
const chapterRange = (scene) => {
  const abs = scene.getBoundingClientRect().top + window.scrollY;
  const top = abs + (scene.matches('[data-lead]') ? leadOf(scene) : 0);
  let end = abs + scene.offsetHeight;
  const next = scene.nextElementSibling;
  if (next?.matches('[data-lead]')) end = Math.min(end, next.getBoundingClientRect().top + window.scrollY + leadOf(next));
  return { top, height: Math.max(1, end - top) };
};
const spotNow = () => {
  const scene = sceneAtY(window.scrollY);
  if (!scene) return window.scrollY;
  const { top, height } = chapterRange(scene);
  return { id: scene.id, r: Math.max(0, (window.scrollY - top) / height) };
};
const spotY = (spot) => {
  if (typeof spot === 'number') return spot;
  const scene = spot && document.getElementById(spot.id);
  if (!scene) return undefined;
  const { top, height } = chapterRange(scene);
  // never past the chapter's own end, so a shrunk chapter still holds the reader
  return Math.min(Math.round(top + spot.r * height), Math.floor(top + height - 1));
};
let spots = {};
try { spots = JSON.parse(sessionStorage.getItem('sg-spots') || '{}') || {}; } catch { spots = {}; }
const storeSpots = () => { try { sessionStorage.setItem('sg-spots', JSON.stringify(spots)); } catch { /* ignore */ } };
let currentKey = history.state && history.state.key;
if (!currentKey) {
  currentKey = newKey();
  try { history.replaceState({ ...(history.state || {}), key: currentKey }, ''); } catch { /* ignore */ }
}
// read the reload spot now, before any scroll during loading can overwrite it
// a reload, or a Back/Forward that had to load the page again, returns to the saved spot
const navType = performance.getEntriesByType?.('navigation')[0]?.type;
const reloaded = navType === 'reload' || navType === 'back_forward';
const reloadSpot = reloaded ? spots[currentKey] : undefined;
let storeTimer = 0;
window.addEventListener('scroll', () => {
  spots[currentKey] = spotNow();
  clearTimeout(storeTimer); storeTimer = setTimeout(storeSpots, 200);
}, { passive: true });
window.addEventListener('pagehide', () => { spots[currentKey] = spotNow(); storeSpots(); });
const rememberLink = (index) => {
  spots[currentKey] = spotNow();
  try { history.replaceState({ ...(history.state || {}), key: currentKey, from: index }, ''); } catch { /* ignore */ }
};
const sceneAtY = (y) => [...document.querySelectorAll('main > section[id]')].reverse().find((el) => {
  const box = el.getBoundingClientRect();
  return y >= box.top + window.scrollY + (el.matches('[data-lead]') ? leadOf(el) : 0) && y < box.bottom + window.scrollY;
}) || null;
const safeDecode = (value) => { try { return decodeURIComponent(value); } catch { return value; } };
/* Links into a scene land where everything in it has arrived */
const sceneEndOffset = (target) => {
  const scene = target.closest('[data-scene]');
  if (!scene || scene.id === 'top') return null;
  const lead = leadOf(scene);
  const top = scene.getBoundingClientRect().top + window.scrollY + lead;
  if (scene.classList.contains('is-static')) return target === scene ? top : null;
  const steps = Number(scene.dataset.steps || 0);
  const travel = scene.offsetHeight - lead - stageHeight();
  // Who am I lands once her line is up, before the room pulls back into the plane
  if (scene === hi.scene) return top + Math.ceil(travel * (2.3 / (steps + .6)));
  // the travel page zooms away at its end, so land where its number has just opened
  if (scene === who.scene) return top + Math.ceil(travel * (WHO_ZOOM[0] - .04));
  // the table lands once every cloche is down, before the first lid lifts
  if (scene === table.scene) return top + Math.ceil(travel * ((1.6) / (Number(scene.dataset.steps) + .6)));
  // Me and AI lands once the spark has lit
  if (scene === ai.scene) return top + Math.ceil(travel * (1.55 / (steps + .6)));
  // How I think lands once her orange has broken the template
  if (scene === think.scene) return top + Math.ceil(travel * (1.48 / (steps + .6)));
  // My experience lands on its first stop
  if (scene === route.scene) return top + Math.ceil(travel * (1.3 / (Number(scene.dataset.steps) + .6)));
  return top + Math.ceil(travel * (steps / (steps + .6))) + 2;
};
// a plain landing: the anchor (or the top), scroll there, focus follows
const landPlain = (hash, moveFocus) => {
  const target = (hash && hash.length > 1 ? document.getElementById(safeDecode(hash.slice(1))) : null) || document.getElementById('top');
  if (target && target.id !== 'top') target.scrollIntoView();
  else window.scrollTo(0, 0);
  if (target && moveFocus) {
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }
};
const goToHash = (hash, push, moveFocus = true) => {
  const target = hash && hash.length > 1 ? document.getElementById(safeDecode(hash.slice(1))) : null;
  if (!target) return false;
  const y = sceneEndOffset(target);
  if (y === null) return false;
  if (push) {
    spots[currentKey] = spotNow();
    currentKey = newKey();
    history.pushState({ key: currentKey }, '', hash);
  }
  window.scrollTo(0, y);
  if (moveFocus) {
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }
  return true;
};
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) return;
  // remember where the reader was, so Back can return there
  // and which link they used, so focus can return to it
  const hashLinks = [...document.querySelectorAll('a[href^="#"]')];
  rememberLink(hashLinks.indexOf(link));
  const href = link.getAttribute('href');
  if (goToHash(href, true)) { event.preventDefault(); return; }
  // every other same-page link (top, plain anchors) is also handled here, so history stays keyed
  if (href.length > 1 && !document.getElementById(safeDecode(href.slice(1)))) return;
  event.preventDefault();
  spots[currentKey] = spotNow();
  currentKey = newKey();
  history.pushState({ key: currentKey }, '', href === '#' ? '#top' : href);
  landPlain(href, true);
});
// history moves follow the chapter in the address, not a remembered scroll spot
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('popstate', (event) => {
  // on a traversal between our entries the page has not moved yet, so this is still
  // the spot of the entry being left; a fresh anchor jump (no state) has already moved
  if (event.state && event.state.key) spots[currentKey] = spotNow();
  currentKey = event.state && event.state.key;
  if (!currentKey) {
    currentKey = newKey();
    try { history.replaceState({ ...(event.state || {}), key: currentKey }, ''); } catch { /* ignore */ }
  }
  const savedY = spotY(spots[currentKey]);
  // going back first stops Watch and closes whatever sits on top of the page
  closeStory();
  const indexWasOpen = Boolean(indexPanel && !indexPanel.hidden);
  if (indexWasOpen) setIndexOpen(false, true);
  // focus stays on the Index button when Back closed the Index
  // a remembered spot wins over the chapter anchor
  if (typeof savedY === 'number') {
    window.scrollTo(0, savedY);
    if (!indexWasOpen) {
      const from = [...document.querySelectorAll('a[href^="#"]')][event.state && event.state.from];
      const scene = sceneAtY(savedY + 80);
      // a link in a closed panel has no box and cannot take focus
      const box = from && from.getClientRects().length > 0 && !from.closest('[hidden], [inert]') ? from.getBoundingClientRect() : null;
      // only a link that is on screen after the scroll gets focus back
      const onScreen = box && box.top >= 0 && box.bottom <= window.innerHeight;
      const target = onScreen ? from : scene;
      if (target) {
        if (target === scene && !scene.hasAttribute('tabindex')) scene.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    }
    return;
  }
  if (!goToHash(location.hash, false, !indexWasOpen)) landPlain(location.hash, !indexWasOpen);
});

let frame = 0;
const requestRender = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; renderScenes(); }); };
window.addEventListener('scroll', requestRender, { passive: true });
let resizeTimer;
// a resize or rotation keeps the reader in the same chapter: once the resizing settles,
// the spot is read under the old scene layout, the scenes are laid out again, and the spot restored
window.addEventListener('resize', () => {
  hop.fs = 0;
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    const spot = spotNow();
    layoutScenes();
    const y = spotY(spot);
    if (typeof y === 'number' && Math.abs(y - window.scrollY) > 1) window.scrollTo(0, y);
  }, 150);
});
// a change of layout keeps the reader in the same chapter
reducedMotion.addEventListener?.('change', () => { const spot = spotNow(); layoutScenes(); const y = spotY(spot); if (typeof y === 'number') window.scrollTo(0, y); });
layoutScenes();
document.fonts?.ready.then(() => { layoutScenes(); });
// the little paper plane: it follows the scroll, and the window size
startHop();
let hopFrame = 0;
addEventListener('scroll', () => { if (!hopFrame) hopFrame = requestAnimationFrame(() => { hopFrame = 0; renderHop(); }); }, { passive: true });
reducedMotion.addEventListener?.('change', () => { renderHop(); if (!hop.running && hop.atSlot && !reducedMotion.matches) { hop.running = true; requestAnimationFrame(hop.tick); } });
addEventListener('resize', () => { hop.fs = 0; renderHop(); });
// (the orange dot is retired: Sundos herself travels now)
// once the visitor moves on their own, a late load must not pull them back
let visitorMoved = false;
['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((type) => window.addEventListener(type, () => { visitorMoved = true; }, { once: true, passive: true }));
// a reload returns to the reader's last spot; a fresh visit follows the chapter in the address
// coming back from the back-forward cache: the layout may have changed, so land on the saved spot again
window.addEventListener('pageshow', (event) => {
  if (!event.persisted) return;
  layoutScenes();
  const y = spotY(spots[currentKey]);
  if (typeof y === 'number') window.scrollTo(0, y);
});
window.addEventListener('load', () => {
  layoutScenes();
  if (visitorMoved) return;
  const reloadY = spotY(reloadSpot);
  if (typeof reloadY === 'number') window.scrollTo(0, reloadY);
  else if (location.hash) goToHash(location.hash, false);
});

/* ---------- Index panel ---------- */
const indexButton = document.querySelector('[data-index-open]');
const indexPanel = document.querySelector('[data-index-panel]');
const setIndexOpen = (open, returnFocus = true) => {
  if (!indexPanel || !indexButton) return;
  indexPanel.hidden = !open;
  document.querySelectorAll('main, .skip-link, .hud-name').forEach((el) => { el.inert = open; });
  indexButton.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('index-open', open);
  if (!open) kickFruit();
  if (open) indexPanel.querySelector('a')?.focus();
  else if (returnFocus) indexButton.focus();
};
indexButton?.addEventListener('click', () => setIndexOpen(indexPanel.hidden));
indexPanel?.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  // (a new tab leaves this page as it was: focus goes back to the Index button)
  if (link) setIndexOpen(false, link.target === '_blank' || event.metaKey || event.ctrlKey || event.shiftKey);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && indexPanel && !indexPanel.hidden) setIndexOpen(false);
});

/* ---------- Year ---------- */
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

/* ---------- The moving machine ----------
   The loop starts loading as its room comes near, plays only while the room
   is on screen, and stays a still under reduced motion. */
(() => {
  const vid = document.querySelector('.mach-vid');
  if (!vid || !('IntersectionObserver' in window)) return;
  const room = vid.closest('.stage');
  let seen = false, near = false;
  const load = () => { if (!vid.getAttribute('src')) { vid.preload = 'auto'; vid.src = vid.dataset.src; } };
  const sync = () => {
    if (near && !reducedMotion.matches) load();
    if (seen && !reducedMotion.matches) {
      if (!vid.getAttribute('src')) vid.src = vid.dataset.src;
      const p = vid.play();
      if (p) p.catch(() => {});
    } else if (!vid.paused) vid.pause();
  };
  // (about half a screen ahead it starts loading, so it is ready when it arrives)
  const ahead = new IntersectionObserver((entries) => {
    near = entries.some((e) => e.isIntersecting); sync();
  }, { rootMargin: `${Math.round(innerHeight / 2)}px 0px` });
  ahead.observe(room);
  // (and it plays only while the room itself shows: a fresh try each time it comes into view)
  const inView = new IntersectionObserver((entries) => { seen = entries.some((e) => e.isIntersecting); sync(); });
  // (the case, not the room: it hides below the edge until it rises, and the loop waits for it)
  inView.observe(vid.closest('.mach-box') || room);
  vid.addEventListener('playing', () => vid.classList.add('is-playing'));
  reducedMotion.addEventListener?.('change', sync);
  // (if the browser refused to start it, any scroll while the room shows tries again)
  // (at most once a second, so a browser that keeps refusing is not asked on every scroll)
  let lastTry = 0, retry = 0;
  const tryAgain = () => {
    retry = 0;
    if (!seen || !vid.paused || reducedMotion.matches) return;
    const wait = 1000 - (performance.now() - lastTry);
    // (a scroll inside the second is kept for its end, so the last one is never lost)
    if (wait > 0) { retry = setTimeout(tryAgain, wait); return; }
    lastTry = performance.now(); sync();
  };
  addEventListener('scroll', () => { if (!retry) tryAgain(); }, { passive: true });
})();

