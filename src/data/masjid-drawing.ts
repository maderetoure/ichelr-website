// Line drawing traced over src/assets/rendering-front.jpg, in its own 2400 x 1350 pixels.
let seed = 7; // fixed, so the stones and trees look the same in every build
 const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
// Outline of the building
export const OUT = [[754,562],[848,548],[854,547],[854,463],[846,451],[1007,407],[1007,366],[1017,363],[1017,113],[1027,113],[1027,363],[1036,366],[1036,399],[1101,380],[1330,380],[1582,449],[1581,457],[1576,459],[1576,547],[1673,562],[1673,574],[1661,580],[1661,722],[1436,731],[1433,733],[1388,740],[1047,740],[1001,733],[853,720],[770,718],[770,578],[754,569]];
const win = (c: number, t: number, w: number, b: number) => { const a = (h: number, k: number) => `M${c - h} ${b - k}V${t + w + k}Q${c - h} ${t + w * .35 + k} ${c} ${t + k}Q${c + h} ${t + w * .35 + k} ${c + h} ${t + w + k}V${b - k}Z`; return a(w / 2, 0) + (b - t > 50 ? a(w / 2 - 3.5, 5) : ''); };
const W = [[877,471,17,540],[899,466,17,537],[923,461,19,534],[948,455,20,530],[975,448,21,527],[1065,428,25,451],[1160,419,40,451],[1215,419,40,451],[1269,419,40,451],[1363,428,25,451],[1395,435,22,460],[1425,442,20,469],[1454,448,20,528],[1481,453,19,532],[1505.5,460,18,537],[1530,465,18,540],[1552,470,17,543]].map(([c, t, w, b]) => win(c, t, w, b)).join('');
const stones = (x0: number, x1: number, t0: number, t1: number, b0: number, b1: number) => { let d = ''; const y = (x: number, k: number) => { const f = (x - x0) / (x1 - x0), t = t0 + (t1 - t0) * f, b = b0 + (b1 - b0) * f; return (t + (b - t) * k).toFixed(1); }; const n = 15; for (let r = 0; r < n; r++) { d += `M${x0} ${y(x0, (r + 1) / n)}L${x1} ${y(x1, (r + 1) / n)}`; for (let x = x0 + 6 + R() * 14; x < x1 - 4; x += 10 + R() * 18) d += `M${x.toFixed(1)} ${y(x, r / n)}V${y(x, (r + 1) / n)}`; } return d; };
const side = (a: number, b: number) => { const c = (a + b) / 2; return `M${a} 738V600C${a + 1} 583 ${a + 12} 573 ${c} 569 ${b - 12} 573 ${b - 1} 583 ${b} 600V738ZM${a + 4} 734V601C${a + 5} 587 ${a + 14} 578 ${c} 574 ${b - 14} 578 ${b - 5} 587 ${b - 4} 601V734ZM${a + 4} 604H${b - 4}`; };
const lamp = (x: number, k: number) => `M${x - 8} 553L${x} 550 ${x + 7} 553V567L${x} 570 ${x - 8} 567ZM${x} 556L${x + k} 598`;
const blob = (c: number, t: number, w: number, h: number, foot: number, n = 22) => { const p: number[][] = []; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, r = .84 + R() * .2; p.push([c + Math.cos(a) * w / 2 * r, t + h / 2 + Math.sin(a) * h / 2 * r]); } let d = ''; p.forEach((q, i) => { const m = p[(i + 1) % n]; d += (i ? '' : `M${q[0].toFixed(0)} ${q[1].toFixed(0)}`) + `A${(w / n * 1.9).toFixed(0)} ${(w / n * 1.9).toFixed(0)} 0 0 1 ${m[0].toFixed(0)} ${m[1].toFixed(0)}`; }); return d + (foot ? `M${c - w * .02} ${t + h * .98}V${foot}M${c + w * .02} ${t + h * .98}V${foot}M${c} ${t + h * .9}L${c - w * .15} ${t + h * .6}M${c} ${t + h * .8}L${c + w * .13} ${t + h * .5}` : ''); };
// Road, paths, trees and bushes
export const LAND = `M130 712C500 880 900 1110 1440 1350M150 708C560 860 1010 1080 1560 1350M215 725C700 890 1250 1110 1900 1350M240 710L590 760C1000 850 1700 1020 2400 1225M910 812C1400 880 1900 980 2400 1100M590 760L1001 735M910 812L1235 785M1560 745L2400 890M0 700H754M1662 726L2400 762` + blob(365, 470, 200, 200, 695) + blob(520, 450, 190, 200, 660) + blob(632, 515, 118, 150, 692) + blob(722, 520, 84, 130, 690) + blob(2065, 322, 430, 420, 882, 30) + [[1265,730,78,64],[1355,732,92,68],[1455,736,104,78],[1570,742,116,86],[1705,752,126,94],[1865,764,150,104]].map(([c, t, w, h]) => blob(c, t, w, h, 0, 13)).join('');
// Building: a = outline, b = roof and walls, c = windows and doors, d = stone
export const PLAN = {
  a: 'M' + OUT.map(p => p.join(' ')).join('L') + 'Z',
  b: `M850 457L1007 415M1036 408L1101 390H1330L1581 457M854 463L1002 423M1043 420L1103 404H1328L1576 463M1103 404V451M1328 404V451M770 566L1001 536M854 547L1001 527M1434 527L1576 547M1436 536L1661 568M853 553V720M1591 557V718M1007 366L1020 363 1036 366M1020 363V469M1002 427L1020 423 1043 427V459L1020 469M1007 407V426M1036 399V426M1001 733V427M1001 733H1031V533H1020V527M1020 533L1047 525M1047 459V740M1047 459V451H1388V740H1353V520H1082V740H1047M1082 451V520M1353 451V520M1217 451V520M1388 459L1433 472V733M1433 733H1415V533L1388 525M1403 531V733M1415 533V468M772 592L852 583M791 590V718M814 587V718M839 585V718M1591 584L1660 592M1622 588V721M1641 590V721`,
  c: W + side(1095, 1143) + side(1290, 1339) + `M1165 598C1166 565 1190 546 1217 539 1246 546 1269 565 1270 598M1170 598C1171 569 1193 551 1217 544 1242 551 1264 569 1265 598M1138 599H1299V611L1290 615H1146L1138 611ZM1163 738V620H1270V738M1217 620V738M1172 628H1211V732H1172ZM1223 628H1261V732H1223Z` + lamp(1155, -3) + lamp(1282, 4),
  d: stones(853, 1001, 553, 537, 720, 733) + stones(1436, 1591, 538, 557, 731, 719),
};
// Heights in the same pixels: ground, roof line and minaret top
export const GROUND = 735, ROOF = 381, TOP = 108;

// ---- The opening animation: every line draws itself, from the ground up ----
// Top, bottom, first and last height of one line (all commands above are absolute).
const heights = (d: string) => {
  const ys: number[] = [];
  for (const [, c, args] of d.matchAll(/([MLHVQCAZ])([^MLHVQCAZ]*)/g)) {
    const n = (args.match(/-?[\d.]+/g) ?? []).map(Number);
    if (c === 'V') ys.push(...n);
    else if (c === 'A') ys.push(n[6]);
    else if (c !== 'H' && c !== 'Z') n.forEach((v, i) => { if (i % 2) ys.push(v); });
  }
  return { top: Math.min(...ys), foot: Math.max(...ys), down: ys[0] < ys[ys.length - 1] };
};
const split = (d: string) => d.split(/(?=M)/);
const RISE = 1.7; // seconds for the lines to climb from the ground to the roof
const wait = (y: number) => Math.max(0, (GROUND - y) / (GROUND - ROOF)) * RISE;
export interface Line { d: string; wait: number; time: number; down?: boolean }
// Roof, walls, windows and doors. Lines written top to bottom are drawn in reverse, so they grow upward too.
export const LINES: Line[] = split(PLAN.b + PLAN.c).map((d) => { const h = heights(d); return { d, wait: .25 + wait(h.foot), time: .45 + (h.foot - h.top) / (GROUND - ROOF) * RISE * .8, down: h.down }; });
// The stone, one course at a time
const courses: Record<number, string> = {};
for (const d of split(PLAN.d)) { const k = Math.round((GROUND - heights(d).foot) / 13); courses[k] = (courses[k] ?? '') + d; }
export const STONE = Object.entries(courses).map(([k, d]) => ({ d, wait: .4 + wait(GROUND - Number(k) * 13) }));
// The outline: along the ground, up the right side to the roof, and up the left side to the minaret, which finishes last
const at = (x: number, y: number) => OUT.findIndex((p) => p[0] === x && p[1] === y);
const [tip, right, left] = [at(1017, 113), at(1661, 722), at(770, 718)];
const line = (p: number[][]) => 'M' + p.map((q) => q.join(' ')).join('L');
export const EDGES: Line[] = [
  { d: line(OUT.slice(right, left + 1)), wait: 0, time: .7 },
  { d: line(OUT.slice(tip + 3, right + 1).reverse()), wait: .4, time: 1.9 },
  { d: line([...OUT.slice(left), ...OUT.slice(0, tip + 4)]), wait: .4, time: 2.4 },
];
