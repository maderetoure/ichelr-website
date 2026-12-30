// Moves the drawings. Every scene is a function of its own clock (t, in seconds), so the film can pause, jump and replay anywhere.
import { script, total } from './script';

type El = SVGGElement;
type Get = (name: string) => El[];
const seg = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const ease = (p: number) => p * p * (3 - 2 * p);
const out = (p: number) => 1 - (1 - p) ** 3;
const pop = (p: number) => (p <= 0 ? 0 : 1 + 2.2 * (p - 1) ** 3 + 1.2 * (p - 1) ** 2); // a little past full size, then settles
const drop = (p: number) => { const n = 7.5625, d = 2.75; return p < 1 / d ? n * p * p : p < 2 / d ? n * (p -= 1.5 / d) * p + .75 : p < 2.5 / d ? n * (p -= 2.25 / d) * p + .9375 : n * (p -= 2.625 / d) * p + .984375; };
const mix = (a: number, b: number, p: number) => a + (b - a) * p;
const put = (el: El, x: number, y: number, sx = 1, sy = sx) => el.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)})`);
const fade = (el: El, o: number) => el.setAttribute('opacity', o.toFixed(3));
/** Grows from a point that is not (0,0) */
const around = (el: El, x: number, y: number, sx: number, sy = sx) => el.setAttribute('transform', `translate(${x} ${y}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(${-x} ${-y})`);
const legsOf = new WeakMap<El, El[]>();
/** Walks someone from one place to another between two moments */
const walk = (el: El, t: number, a: number, b: number, [x0, y0, s0 = 1]: number[], [x1, y1, s1 = s0]: number[], pace = 9) => {
  if (!legsOf.has(el)) legsOf.set(el, [...el.querySelectorAll<El>('[data-l]')]);
  const p = seg(t, a, b), going = p > 0 && p < 1, w = going ? Math.sin(t * pace + a * 7) : 0;
  legsOf.get(el)!.forEach((l, i) => l.setAttribute('transform', `rotate(${(w * (i % 2 ? -20 : 20)).toFixed(1)} 0 -22)`));
  put(el, mix(x0, x1, p), mix(y0, y1, p) - Math.abs(w) * 1.6, mix(s0, s1, p));
};
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const tint = (stops: [number, string][], t: number) => {
  let i = stops.findIndex(([at]) => at > t); if (i < 0) return stops[stops.length - 1][1]; if (!i) return stops[0][1];
  const p = seg(t, stops[i - 1][0], stops[i][0]), a = hex(stops[i - 1][1]), b = hex(stops[i][1]);
  return `rgb(${a.map((v, k) => Math.round(mix(v, b[k], p))).join(' ')})`;
};
const twinkle = (el: El, t: number, o = 1) => fade(el, o * (.8 + .2 * Math.sin(t * 2)));
const roll = (g: Get, t: number, speed: number) => { g('wheel').forEach((w, i) => w.setAttribute('transform', `translate(${i % 4 === 0 ? 44 : 178} 76) rotate(${(speed * 4) % 360})`)); put(g('body')[0], 0, Math.sin(t * 11) * .7); };

const moves: ((t: number, g: Get) => void)[] = [
  // Title: the sun comes up
  (t, g) => {
    const p = ease(seg(t, 0, 3.6)); fade(g('dawn')[0], p); fade(g('stars')[0], 1 - p); put(g('sun')[0], 240, mix(290, 196, p)); fade(g('title')[0], seg(t, 1.8, 3)); put(g('title')[0], 0, mix(16, 0, out(seg(t, 1.8, 3.2))));
  },
  // Boarding the bus
  (t, g) => {
    const inn = out(seg(t, .4, 3)), away = seg(t, 9, 12) ** 2, x = mix(-260, 96, inn) + away * 460;
    put(g('bus')[0], x, 196); roll(g, inn < 1 || away > 0 ? t : 0, x); put(g('cloud')[0], 150 + t * 5, 40);
    g('goer').forEach((el, i) => { const a = 3.2 + i * .85; walk(el, t, a, a + 1.5, [350 + i * 26, 259, i === 3 ? .92 : 1], [286, 259]); fade(el, 1 - seg(t, a + 1.35, a + 1.5)); });
    g('rider').forEach((el, i) => fade(el, i === 5 ? 1 : seg(t, 4.9 + i * .85, 5.1 + i * .85)));
  },
  // On the road
  (t, g) => {
    const x = mix(-250, 118, out(seg(t, 0, 3))) + seg(t, 10, 12) ** 2 * 420;
    put(g('bus')[0], x, 196); roll(g, t, t * 60 + x); g('rider').forEach((el) => fade(el, 1));
    put(g('dash')[0], -((t * 150) % 58), 0); put(g('trees')[0], -((t * 62) % 480), 0); put(g('city')[0], mix(250, 0, ease(seg(t, .5, 10))), 0); put(g('sun')[0], 0, mix(80, -14, ease(seg(t, 0, 10))));
  },
  // At the temple
  (t, g) => {
    fade(g('beam')[0], .35 + .5 * seg(t, .5, 3) + .06 * Math.sin(t * 1.6));
    [...g('seatA'), ...g('seatB')].forEach((el, i) => { const B = i > 6, n = B ? i - 7 : i; put(el, B ? 40 + n * 80 : 54 + n * 62, (B ? 322 : 262) + mix(70, 0, out(seg(t, .3 + i * .1, 1.4 + i * .1))) + Math.sin(t * 1.5 + i * 2) * .8); });
    g('banner').forEach((el, i) => { const p = drop(seg(t, 6.2 + i * 2.1, 7.4 + i * 2.1)), sway = Math.sin(t * 1.3 + i) * 1.2; el.setAttribute('transform', `translate(${105 + i * 90} ${mix(-60, 40, p)}) rotate(${sway.toFixed(2)})`); });
  },
  // Meeting to study
  (t, g) => {
    fade(g('glow')[0], .75 + .1 * Math.sin(t * 1.4));
    const to = [128, 204, 276, 352], from = [-60, -60, 540, 540];
    g('sitter').forEach((el, i) => { const a = .4 + [1.6, 0, .5, 2.2][i]; walk(el, t, a, a + 2.6, [from[i], 266], [to[i], 256 + (i % 3 ? -6 : 0)]); if (t > a + 2.8) put(el, to[i], 256 + (i % 3 ? -6 : 0) + Math.sin(t * 2 + i * 1.7) * .9); });
    g('book').forEach((el, i) => { const p = pop(seg(t, 5.4 + i * .5, 6.2 + i * .5)); put(el, [168, 240, 312][i], [246, 254, 246][i], p); });
  },
  // The Qur'an opens
  (t, g) => {
    g('qstar').forEach((el, i) => fade(el, .06 + .34 * seg(t, .2 + (i % 7) * .22, 2 + (i % 7) * .22) + .1 * Math.sin(t * 1.2 + i)));
    put(g('arch')[0], 0, mix(300, 0, out(seg(t, 0, 2.6)))); put(g('glow')[0], 240, 150, mix(.2, 1.12, ease(seg(t, 4, 7))) + Math.sin(t * 1.5) * .03);
    around(g('stand')[0], 240, 284, 1, pop(seg(t, 2, 3.2)));
    const o = ease(seg(t, 4, 6.2)); around(g('left')[0], 240, 150, mix(.04, 1, o), mix(.9, 1, o)); around(g('right')[0], 240, 150, mix(.04, 1, o), mix(.9, 1, o)); around(g('cover')[0], 240, 170, mix(.04, 1, o));
    ['left', 'right', 'cover'].forEach((n) => fade(g(n)[0], seg(t, 3.2, 3.8)));
    const turn = [9.5, 14].map((a) => seg(t, a, a + 1.8)).find((p) => p > 0 && p < 1); // two pages turn
    fade(g('page')[0], turn === undefined ? 0 : 1); if (turn !== undefined) { const c = Math.cos(Math.PI * ease(turn)); g('page')[0].setAttribute('transform', `translate(240 ${(-26 * Math.sin(Math.PI * turn)).toFixed(1)}) scale(${c.toFixed(3)} 1) translate(-240 0)`); }
  },
  // Around the world
  (t, g) => {
    twinkle(g('stars')[0], t, .8); put(g('land')[0], 130 - ((t * 15) % 260), 190);
    g('friend').forEach((el, i) => { const ang = (i - 3) * 25 + Math.sin(t * .5) * 3, q = (ang - 90) * Math.PI / 180, s = pop(seg(t, .8 + Math.abs(i - 3) * .9 + (i > 3 ? .4 : 0), 1.6 + Math.abs(i - 3) * .9 + (i > 3 ? .4 : 0))) * 1.12; el.setAttribute('transform', `translate(${(240 + 87 * Math.cos(q)).toFixed(1)} ${(190 + 87 * Math.sin(q)).toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${s.toFixed(3)})`); });
  },
  // The theater becomes a masjid
  (t, g) => {
    const p = seg(t, 4, 5.4), flip = Math.abs(Math.cos(Math.PI * ease(p)));
    around(g('sign')[0], 240, 142, 1, Math.max(.02, flip)); fade(g('movies')[0], p < .5 ? 1 : 0); fade(g('n1717')[0], p < .5 ? 0 : 1);
    g('bulb').forEach((el, i) => fade(el, t > 3.2 ? .15 : Math.floor(t * 5) % 3 === i % 3 ? 1 : .3)); fade(g('bulbs')[0], 0);
    g('poster').forEach((el, i) => { const q = seg(t, 5.6 + i * .7, 6.8 + i * .7) ** 2; el.setAttribute('transform', `translate(${i ? 374 : 106} ${mix(270, 420, q)}) rotate(${(i ? 24 : -24) * q})`); fade(el, 1 - seg(q, .25, .5)); });
    const o = ease(seg(t, 7.8, 8.8)); put(g('leafL')[0], 219, 0, mix(1, .16, o), 1); put(g('leafR')[0], 261, 0, mix(1, .16, o), 1);
    families(g('walker'), t, 8.2, .62);
  },
  // Prayer from dawn to night
  (t, g) => {
    const sky: [number, string][] = [[0, '#33507F'], [2, '#F6DDB0'], [4, '#BCD3E8'], [8, '#BCD3E8'], [10, '#F0B98A'], [11.6, '#33507F'], [13, '#0F2550']];
    g('sky')[0].firstElementChild!.setAttribute('fill', tint(sky, t)); const p = seg(t, 1, 10.6); put(g('sun')[0], mix(40, 440, p), 200 - Math.sin(Math.PI * p) * 142);
    fade(g('stars')[0], seg(t, 11, 13)); put(g('moon')[0], 240, mix(200, 78, out(seg(t, 11, 13.6))), 1.1);
    [4, 3, 5, 2, 6, 1, 7, 0, 8].forEach((n, k) => { const el = g('row')[n], a = .5 + k * .62; walk(el, t, a, a + 1.5, [48 + n * 48, 470, 1.2], [48 + n * 48, 300, 1], 8); if (t > a + 1.6) put(el, 48 + n * 48, 300 + Math.sin(t * .9 + n) * .25); });
  },
  // The neighborhood
  (t, g) => {
    put(g('cloud')[0], 60 + t * 6, 38); put(g('sun')[0], 404, 66, 1 + Math.sin(t * 1.4) * .03);
    g('new').forEach((el, i) => { const q = seg(t, 5.4 + i * .6, 6.4 + i * .6); fade(el, q); around(el, 0, 0, 1, q > 0 ? .94 + .06 * pop(q) : 1); });
    g('grow').forEach((el, i) => { const T = i < 3, a = T ? 7 + i * .5 : 2.2 + (i - 3) * .28, p = pop(seg(t, a, a + 1)); el.setAttribute('transform', T ? `translate(${[136, 258, 378][i]} 246) scale(${p.toFixed(3)})` : `translate(${74 + (i - 3) * 30} 302) scale(${p.toFixed(3)}) rotate(${(Math.sin(t * 2 + i) * 4).toFixed(1)})`); });
    const to = [96, 168, 218, 288, 352, 420]; g('neighbor').forEach((el, i) => { const L = i < 3, a = .2 + (L ? 2 - i : i - 3) * .7; walk(el, t, a, a + 3.4, [L ? to[i] - 300 : to[i] + 300, 287], [to[i], 287]); if (t > a + 3.6 && t > 5.4) put(el, to[i], 287 - Math.abs(Math.sin(t * 2.4 + i)) * 1.4); });
  },
  // The Resident Imam steps up to speak
  (t, g) => {
    put(g('cloud')[0], 20 + t * 5, 70); fade(g('beam')[0], .15 + .4 * seg(t, 2, 5));
    const el = g('imam')[0]; if (t < 3.4) { const p = seg(t, .6, 3.2), k = Math.floor(p * 4) + ease(seg(p * 4 % 1, 0, .6)); put(el, mix(300, 242, Math.min(4, k) / 4), mix(232, 194, p >= 1 ? 1 : k / 4), 1.32); } else put(el, 242, 194 + Math.sin(t * 1.8) * .7, 1.32);
    [...g('seatA'), ...g('seatB')].forEach((s, i) => { const B = i > 6, n = B ? i - 7 : i; put(s, B ? 40 + n * 80 : 54 + n * 62, (B ? 324 : 268) + mix(70, 0, out(seg(t, .1 + i * .07, 1 + i * .07))) + Math.sin(t * 1.4 + i * 2) * .7); });
  },
  // What ICHE does today
  (t, g) => {
    fade(g('veil')[0], .62 * seg(t, 1, 2.2)); put(g('leafL')[0], 219, 0, .16, 1); put(g('leafR')[0], 261, 0, .16, 1);
    g('walker').forEach((el, i) => walk(el, t, 0, 9, [i % 2 ? 500 + i * 26 : -20 - i * 26, 279], [[60, 420, 140, 340, 200][i], 279]));
    g('icon').forEach((el, i) => put(el, 120 + (i % 3) * 120, (i < 3 ? 64 : 222) + Math.sin(t * 1.6 + i) * 2, pop(seg(t, 1.8 + i * 1.1, 2.6 + i * 1.1))));
  },
  // Building the new masjid
  (t, g) => {
    put(g('sun')[0], 0, mix(130, 0, ease(seg(t, 0, 9)))); put(g('cloud1')[0], t * 4 - 20, 0); put(g('cloud2')[0], 20 - t * 3, 0);
    around(g('slab')[0], 244, 262, out(seg(t, .4, 1.8)), 1);
    put(g('walls')[0], 0, mix(106, 0, ease(seg(t, 8, 11)))); put(g('portal')[0], 0, mix(114, 0, ease(seg(t, 10, 12.2)))); put(g('minaret')[0], 0, mix(216, 0, ease(seg(t, 10.8, 14))));
    g('tree').forEach((el, i) => around(el, [26, 64, 424, 462][i], 246, pop(seg(t, 13 + i * .3, 14 + i * .3))));
    fade(g('slab')[0], 1 - seg(t, 12, 13)); fade(g('path')[0], seg(t, 12.4, 13.6)); fade(g('bushes')[0], seg(t, 14, 15));
    g('brick').forEach((el, i) => { const k = 11 - (i % 12), a = 3 + k * .42 + (i > 11 ? .2 : 0), p = seg(t, a, a + .9); put(el, 0, mix(-330, 0, drop(p))); });
    const to = [[150, 256], [244, 256], [338, 256]]; g('worker').forEach((el, i) => { const L = i < 2; walk(el, t, .6 + i * .3, 3 + i * .3, [L ? -40 - i * 40 : 520, 258], to[i]); if (t > 11) walk(el, t, 11 + i * .2, 14.5, to[i], [L ? -60 : 560, 258]); else if (t > 3.8) put(el, to[i][0], to[i][1] - Math.abs(Math.sin(t * 3 + i)) * 1.6); });
  },
  // Evening: the community gathers
  (t, g) => {
    fade(g('dusk')[0], mix(.1, .66, ease(seg(t, 0, 3)))); twinkle(g('stars')[0], t, seg(t, 1.5, 4)); put(g('moon')[0], 392, mix(130, 66, out(seg(t, 1, 4))), .9); fade(g('lit')[0], seg(t, 2, 4));
    g('family').forEach((el, i) => { const x = 88 + i * 38, a = .6 + Math.abs(i - 4) * .35; walk(el, t, a, a + 3, [x + (i - 4) * 14, 400, 1.2], [x, 310 - (i % 2) * 5, .98]); });
  },
];
/** People arrive from both sides and go in through the doors of 1717 */
function families(els: El[], t: number, from: number, gap: number) {
  els.forEach((el, i) => { const a = from + i * gap, L = i % 2 === 0, in1 = a + 3; if (t < in1) walk(el, t, a, in1, [L ? -30 : 510, 280], [L ? 232 : 248, 280]); else walk(el, t, in1, in1 + .7, [L ? 232 : 248, 280], [240, 270, .86]); fade(el, 1 - seg(t, in1 + .4, in1 + .7)); });
}

const STAR = [...Array(16).keys()].map((i) => { const q = i % 2 ? .77 : 1, g = i * Math.PI / 8; return [q * Math.cos(g), q * Math.sin(g) * 1.5]; }); // 3:2 stage
export function film(root: HTMLElement) {
  const $ = <T extends Element>(s: string) => root.querySelector<T>(s)!;
  const stages = [...root.querySelectorAll<SVGSVGElement>('.scene')], button = $<HTMLButtonElement>('.toggle'), big = $<HTMLButtonElement>('.big'), bar = $<HTMLInputElement>('.seek'), year = $('.year'), words = $('.words'), clock = $('.clock'), end = $<HTMLElement>('.end');
  const parts = stages.map((s) => { const m = new Map<string, El[]>(); s.querySelectorAll<El>('[data-a]').forEach((e) => m.set(e.dataset.a!, [...(m.get(e.dataset.a!) ?? []), e])); return ((n: string) => m.get(n) ?? []) as Get; });
  const starts = script.map((_, i) => script.slice(0, i).reduce((n, s) => n + s.d, 0));
  const sound = $<HTMLAudioElement>('audio'), mute = $<HTMLButtonElement>('.mute');
  let silent = false; // true if the recording cannot be played: the film then runs on its own clock, with captions
  let now = 0, playing = false, last = 0, frame = 0, shown = '';
  const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const draw = () => {
    let i = starts.findLastIndex((s) => s <= now); if (i < 0) i = 0;
    const t = now - starts[i], pace = script[i].m / script[i].d, open = seg(t, 0, .9);
    stages.forEach((s, k) => { s.style.display = k === i || (k === i - 1 && open < 1) ? '' : 'none'; s.style.zIndex = k === i ? '2' : '1'; s.style.clipPath = ''; });
    moves[i](t * pace, parts[i]);
    if (i && open < 1) { const R = ease(open) * 86; stages[i].style.clipPath = `polygon(${STAR.map(([x, y]) => `${(50 + x * R).toFixed(1)}% ${(50 + y * R).toFixed(1)}%`).join(',')})`; moves[i - 1](script[i - 1].m, parts[i - 1]); } // the next scene opens through an eight-pointed star
    const line = script[i].say.findLast(([a]) => a <= t)![1];
    if (shown !== i + line) { shown = i + line; year.textContent = script[i].year; words.textContent = line; }
    bar.value = String(now); bar.style.setProperty('--p', `${now / total * 100}%`); bar.setAttribute('aria-valuetext', `${script[i].year}, ${mmss(now)} of ${mmss(total)}`); clock.textContent = `${mmss(now)} / ${mmss(total)}`;
  };
  const tick = (ms: number) => { if (!playing) return; const step = Math.min(.1, (ms - last) / 1000); last = ms;
    if (silent) now += step;
    else if (sound.readyState > 2 && !sound.paused) { now += step; const off = sound.currentTime - now; now += Math.abs(off) > .25 ? off : off * .1; } // follows the recording; waits while it loads
    else if (sound.ended) now = total;
    now = Math.min(total, now); draw(); if (now >= total) { set(false); end.hidden = false; return; } frame = requestAnimationFrame(tick); };
  const set = (on: boolean) => {
    if (on === playing) return; playing = on; cancelAnimationFrame(frame);
    if (on) { if (now >= total) now = 0; end.hidden = true; root.classList.add('started'); last = performance.now(); frame = requestAnimationFrame(tick); if (!silent) { sound.currentTime = now; sound.play().catch((e) => { if (e.name !== 'AbortError') silent = true; }); } }
    else sound.pause();
    root.classList.toggle('playing', on); button.setAttribute('aria-label', on ? 'Pause' : 'Play');
  };
  const go = (t: number) => { now = Math.min(total, Math.max(0, t)); root.classList.add('started'); end.hidden = true; if (!silent && sound.readyState) sound.currentTime = now; draw(); };
  button.addEventListener('click', () => set(!playing));
  big.addEventListener('click', () => { now = 0; set(true); button.focus({ preventScroll: true }); });
  $('.stage').addEventListener('click', (e) => { if (root.classList.contains('started') && !(e.target as Element).closest('a, button')) set(!playing); });
  $('.again').addEventListener('click', () => { now = 0; set(true); button.focus({ preventScroll: true }); });
  sound.addEventListener('error', () => { silent = true; });
  mute.addEventListener('click', () => { sound.muted = !sound.muted; root.classList.toggle('muted', sound.muted); mute.setAttribute('aria-label', sound.muted ? 'Turn sound on' : 'Turn sound off'); });
  bar.addEventListener('input', () => go(+bar.value));
  document.addEventListener('visibilitychange', () => { if (document.hidden) set(false); });
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) set(false); }).observe($('.stage')); // stops when scrolled away
  now = 4.7; draw(); now = 0; bar.value = '0'; bar.style.setProperty('--p', '0%'); clock.textContent = `0:00 / ${mmss(total)}`; // the title is the cover
  (root as any).go = go;
}
