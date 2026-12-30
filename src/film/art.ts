// The drawings for the "Our story" cartoon (components/StoryFilm.astro), made once when the site is built.
// They reuse the four story pictures, cut into parts that can move; moving parts carry data-a="name" and are driven by play.ts.
import busRaw from '../assets/art/story-chicago.svg?raw';
import quranRaw from '../assets/art/story-quran.svg?raw';
import theaterRaw from '../assets/art/story-theater.svg?raw';
import masjidRaw from '../assets/art/story-new-masjid.svg?raw';
import iconJumuah from '../assets/art/services/jumuah.svg?raw';
import iconTaaleem from '../assets/art/services/taaleem.svg?raw';
import iconNikah from '../assets/art/services/nikah.svg?raw';
import iconYouth from '../assets/art/services/youth-families.svg?raw';
import iconJanazah from '../assets/art/services/janazah.svg?raw';
import iconCounseling from '../assets/art/services/counseling.svg?raw';

/** Cuts a drawing into pieces at the given marks. Fails the build if a picture was changed and a mark is gone. */
const cut = (raw: string, ...marks: string[]) => {
  const s = raw.slice(raw.indexOf('>') + 1, raw.lastIndexOf('</svg>'));
  const at = [0, ...marks.map((m) => { const i = s.indexOf(m); if (i < 0) throw new Error(`Story film: cannot find ${m}`); return i; }), s.length];
  return at.slice(1).map((end, i) => s.slice(at[i], end));
};
const a = (name: string, inner: string, t = '') => `<g data-a="${name}"${t && ` transform="${t}"`}>${inner}</g>`;
const at = (x: number, y: number, inner: string, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
const r = (x: number, y: number, w: number, h: number, f: string, rx = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${rx}" ${more}/>`;
const range = (n: number) => [...Array(n).keys()];

/* People: plain figures without faces, standing on (0,0), about 64 tall */
const SKIN = ['#6F4630', '#8A5A3C', '#54342A', '#A8744F', '#C99A74', '#E3BC98'];
type Who = { w?: boolean; c?: string; k?: number; cap?: string; back?: boolean; legs?: string; beard?: string };
const person = ({ w, c = '#1D3D79', k = 0, cap = '', back = false, legs = '#22283A', beard = '' }: Who = {}) => {
  const skin = SKIN[k % SKIN.length];
  if (w) return `<g data-l="1"><rect x="-7" y="-5" width="6" height="5" rx="2" fill="#22283A"/></g><g data-l="2"><rect x="1" y="-5" width="6" height="5" rx="2" fill="#22283A"/></g>`
    + `<path d="M-13 -3L-9 -41C-9 -47 -5 -49 0 -49S9 -47 9 -41L13 -3Z" fill="${c}"/><path d="M-8 -40L-10 -22M8 -40L10 -22" stroke="#000" stroke-opacity=".16" stroke-width="2" stroke-linecap="round"/>`
    + `<circle cx="0" cy="-56" r="9" fill="${cap || '#F7F4EC'}"/><path d="M-9 -56C-12 -45 -9 -39 0 -38C9 -39 12 -45 9 -56Z" fill="${cap || '#F7F4EC'}"/>${back ? '' : `<ellipse cx="0" cy="-55.500" rx="5.400" ry="6.300" fill="${skin}"/>`}`;
  const hard = cap === 'hard';
  return `<g data-l="1"><rect x="-7" y="-22" width="6.500" height="22" rx="2" fill="${legs}"/></g><g data-l="2"><rect x=".5" y="-22" width="6.500" height="22" rx="2" fill="${legs}"/></g>`
    + `<path d="M-11 -17L-10 -40C-10 -46 -6 -49 0 -49S10 -46 10 -40L11 -17Z" fill="${c}"/><path d="M-10 -42L-13 -23M10 -42L13 -23" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M-9 -38L-10 -20M9 -38L10 -20" stroke="#000" stroke-opacity=".16" stroke-width="1.500"/>`
    + `<circle cx="-13" cy="-21" r="2.600" fill="${skin}"/><circle cx="13" cy="-21" r="2.600" fill="${skin}"/><rect x="-3" y="-51" width="6" height="5" fill="${skin}"/><circle cx="0" cy="-56" r="7.500" fill="${skin}"/>`
    + (beard ? `<path d="M-6.800 -55C-7 -46 7 -46 6.800 -55C4 -52 -4 -52 -6.800 -55Z" fill="${beard}"/>` : '')
    + (hard ? `<path d="M-8 -58C-8 -68 8 -68 8 -58ZM-10 -58H11V-56.500H-10Z" fill="#F3C766"/>`
      : cap ? `<path d="M-7.600 -57V-62C-6 -66 6 -66 7.600 -62V-57Z" fill="${cap}"/>${back ? '<path d="M-7.400 -57H7.400C7.400 -53 5 -50 0 -50S-7.400 -53 -7.400 -57Z" fill="#2A211E"/>' : ''}`
      : back ? '<circle cx="0" cy="-57" r="7.500" fill="#2A211E"/>' : '<path d="M-7.600 -56C-8 -67 8 -67 7.600 -56C5 -60 -5 -60 -7.600 -56Z" fill="#2A211E"/>');
};
const kid = (o: Who) => `<g transform="scale(.66)">${person(o)}</g>`;
/** Someone seated, seen from behind */
const seated = (o: Who) => `<path d="M-19 0V-14C-19 -24 -10 -27 0 -27S19 -24 19 -14V0Z" fill="${o.c ?? '#1D3D79'}"/>` + (o.w
  ? `<circle cx="0" cy="-37" r="12" fill="${o.cap ?? '#F7F4EC'}"/><path d="M-12 -37C-16 -22 -10 -17 0 -16C10 -17 16 -22 12 -37Z" fill="${o.cap ?? '#F7F4EC'}"/>`
  : `<rect x="-5" y="-31" width="10" height="7" fill="${SKIN[(o.k ?? 0) % 6]}"/><circle cx="0" cy="-38" r="10.500" fill="${SKIN[(o.k ?? 0) % 6]}"/>${o.cap ? `<path d="M-10.500 -38H10.500C10.500 -32 6 -29 0 -29S-10.500 -32 -10.500 -38Z" fill="#2A211E"/><path d="M-10.700 -38V-45C-8 -51 8 -51 10.700 -45V-38Z" fill="${o.cap}"/>` : '<circle cx="0" cy="-39.500" r="10.500" fill="#2A211E"/>'}`);

const tree = (h: number, f: string) => `<rect x="-3" y="${-h * .3}" width="6" height="${h * .3}" fill="#6B4A35"/><path d="M0 ${-h}C${h * .36} ${-h * .92} ${h * .38} ${-h * .2} 0 ${-h * .17}C${-h * .38} ${-h * .2} ${-h * .36} ${-h * .92} 0 ${-h}Z" fill="${f}"/>`;
const house = (w: number, h: number, wall: string, roof: string, door: string) => `${r(-w / 2, -h, w, h, wall)}<path d="M${-w / 2 - 7} ${-h}L0 ${-h - w * .42}L${w / 2 + 7} ${-h}Z" fill="${roof}"/>${r(-9, -34, 18, 34, door)}<circle cx="5" cy="-16" r="1.500" fill="#F3C766"/>`
  + [-1, 1].map((s) => `<g data-win>${r(s * w * .32 - 8, -h + 14, 16, 18, '#8FA3BC')}</g><path d="M${s * w * .32} ${-h + 14}v18M${s * w * .32 - 8} ${-h + 23}h16" stroke="${wall}" stroke-width="2"/>`).join('');
const cloud = '<path d="M0 22C24 4 46 18 62 12C84 0 104 16 122 24H0Z" fill="#fff"/>';
const arch = (x: number, w: number, top: number, bottom: number) => `M${x} ${bottom}V${top + w * .62}C${x} ${top + w * .3} ${x + w * .36} ${top + w * .16} ${x + w / 2} ${top}C${x + w * .64} ${top + w * .16} ${x + w} ${top + w * .3} ${x + w} ${top + w * .62}V${bottom}Z`;
const star = (x: number, y: number, R: number, f: string) => `<path transform="translate(${x} ${y})" d="${range(16).map((i) => { const q = i % 2 ? R * .77 : R, g = i * Math.PI / 8; return `${i ? 'L' : 'M'}${(q * Math.cos(g)).toFixed(1)} ${(q * Math.sin(g)).toFixed(1)}`; }).join('')}Z" fill="${f}"/>`;
const night = range(26).map((i) => `<circle cx="${(i * 97 + 31) % 480}" cy="${(i * 53 + 17) % 150}" r="${1 + (i % 3) * .5}" fill="#FDF3D8"/>`).join('');
const crescent = '<path d="M8 -22A24 24 0 1 0 22 12A19 19 0 1 1 8 -22Z" fill="#F9E4B0"/>';
const TXT = `font-family="'Barlow Condensed','Arial Narrow',sans-serif" font-weight="600"`;

/* ---- The Chicago picture ---- */
const [cSky, cSun, cCity, cHills, cRoad, cDash, cTrees, cBus] = cut(busRaw, '<circle cx="338"', '<rect x="196"', '<path d="M0 206', '<path d="M0 262', '<rect x="8" y="282"', '<rect x="38.2"', '<g transform="translate(118 196)">');
const spoke = '<path d="M-5 0H5M0 -5V5" stroke="#5A6072" stroke-width="2"/>';
const riders = range(6).map((i) => `<g data-a="rider" opacity="0"><path d="M${15 + i * 29} 35C${15 + i * 29} 29 ${33 + i * 29} 29 ${33 + i * 29} 35Z" fill="${['#F7F4EC', '#7F4A35', '#22283A', '#F3C766', '#35563F', '#22283A'][i]}"/><circle cx="${24 + i * 29}" cy="23" r="6" fill="${SKIN[i % 4]}"/><path d="M${18 + i * 29} 22C${18 + i * 29} 14 ${30 + i * 29} 14 ${30 + i * 29} 22Z" fill="${i === 0 || i === 3 ? '#F7F4EC' : '#2A211E'}"/></g>`).join('');
const busBody = cBus.replace(/^<g[^>]*>/, '').replace(/<\/g>$/, '');
const [bShell, bWheels] = [busBody.slice(0, busBody.indexOf('<circle cx="44"')), busBody.slice(busBody.indexOf('<circle cx="44"'))];
const bus = a('bus', a('body', bShell + riders) + bWheels + a('wheel', spoke, 'translate(44 76)') + a('wheel', spoke, 'translate(178 76)'), 'translate(118 196)');
const road = cRoad + a('dash', cDash + `<g transform="translate(58 0)">${cDash}</g>`);

/* ---- The theater picture ---- */
const [tBase, tSign, tSide, tArches, , tFront] = cut(theaterRaw, '<path d="M160 118H320', '<path d="M62 128', '<path d="M80 270V206', '<rect x="214" y="196"', '<rect x="150" y="184"');
const board = tSign.slice(0, tSign.indexOf('<text'));
const door = r(214, 196, 52, 74, '#7F7A78') + r(219, 201, 42, 69, '#F9E4B0') + a('leafL', r(0, 201, 20.5, 69, '#4C5268') + '<circle cx="17" cy="238" r="2" fill="#F3C766"/>', 'translate(219 0)') + a('leafR', r(-20.5, 201, 20.5, 69, '#4C5268') + '<circle cx="-17" cy="238" r="2" fill="#F3C766"/>', 'translate(261 0)');
const poster = (x: number, f: string, g: string) => a('poster', r(-25, -92, 50, 92, '#39415A', 2) + r(-21, -88, 42, 84, f) + `<circle cx="0" cy="-58" r="13" fill="${g}"/><path d="M-21 -28L-6 -44L4 -34L21 -48V-4H-21Z" fill="${g}" opacity=".6"/>`, `translate(${x} 270)`);
const sign1717 = board + tSign.slice(tSign.indexOf('<text'));

/* ---- The new masjid picture ---- */
const [mSky, mSun, mCloud1, mCloud2, mHills, mTrees, mBuild, mLawn, mBricks, mBushes] = cut(masjidRaw, '<circle cx="392"', '<path d="M20 62', '<path d="M300 44', '<path d="M0 206', '<rect x="23.0"', '<g transform="translate(244 248)', '<path d="M0 246', '<rect x="20" y="264"', '<circle cx="176"');
const place = 'translate(244 248) scale(1.12)';
const bIn = mBuild.replace(/^<g[^>]*>/, '').replace(/<\/g>$/, '');
const iP = bIn.indexOf('<rect x="-30" y="-104"'), iM = bIn.indexOf('<rect x="-52" y="-150"');
const lit = (bIn.match(/<path [^>]*fill="#33507F" ?\/>/g) ?? []).join('').replaceAll('#33507F', '#F7CF72');

/* ---- The Qur'an picture ---- */
const [qBack, qArch, qGlow, qRug, qStand, qLeft, qRight, qCover, qLines] = cut(quranRaw, '<path d="M130 320', '<circle cx="240" cy="150"', '<rect x="0" y="284" width="480" height="36"', '<path d="M176 284', '<path d="M240 178C212', '<path d="M240 178C268', '<path d="M240 186', '<path d="M142.0');
const lines = qLines.match(/<path[^>]*\/>/g) ?? [];
const qStars = qBack.replace(/<polygon/g, '<polygon data-a="qstar"');

/* A room at the masjid: arched windows onto the sky, and the carpet from the Qur'an picture */
const room = (windows: string, sky: string) => sky + `<path d="M0 0H480V320H0Z${windows}" fill="#EFE3CC" fill-rule="evenodd"/><path d="${windows}" fill="none" stroke="#D2950C" stroke-width="5"/>` + r(0, 206, 480, 114, '#A3402A') + r(0, 206, 480, 5, '#F3C766')
  + range(17).map((i) => `<path d="M${i * 30 - 15} 320L${i * 30} 300L${i * 30 + 15} 320Z" fill="#C9714F"/>`).join('');
const three = arch(40, 104, 26, 176) + arch(188, 104, 12, 176) + arch(336, 104, 26, 176);

const PEOPLE: Who[] = [
  { c: '#1D3D79', k: 0, cap: '#F7F4EC' }, { w: true, c: '#A85A44', k: 1, cap: '#F3C766' }, { c: '#35563F', k: 2 }, { w: true, c: '#33507F', k: 0, cap: '#F7F4EC' },
  { c: '#7F4A35', k: 3, cap: '#1D3D79' }, { w: true, c: '#5F8263', k: 2, cap: '#E9E1D0' }, { c: '#D2950C', k: 1 }, { w: true, c: '#0F2550', k: 3, cap: '#C9714F' },
];
const crowd = (name: string, n: number, back = false) => range(n).map((i) => a(name, (i % 4 === 2 ? kid : person)({ ...PEOPLE[i % 8], back }))).join('');
const disc = (svg: string) => a('icon', `<circle r="41" fill="#FFFDF6" stroke="#D2950C" stroke-width="4"/><g transform="translate(-26 -26) scale(.54)">${svg.slice(svg.indexOf('>') + 1, svg.lastIndexOf('</svg>'))}</g>`);
const land = '<path d="M20 -44C44 -62 78 -52 84 -34S66 -8 52 0S38 28 26 14S4 -30 20 -44ZM96 6C112 -4 132 6 128 24S108 58 100 44S86 14 96 6ZM150 -52C184 -68 232 -58 236 -36S206 -12 190 -14S184 26 170 30S146 -4 142 -22S136 -46 150 -52ZM214 20C230 12 250 20 246 34S218 44 212 36S206 26 214 20Z" fill="#5F8263"/>';

/* ---- The scenes, in the order of play.ts ---- */
export const scenes: string[] = [
  // Title
  r(0, 0, 480, 320, '#0F2550') + a('dawn', r(0, 0, 480, 320, '#F6DDB0')) + a('stars', night) + a('sun', '<circle r="74" fill="#FBEFD2"/><circle r="50" fill="#F3C766"/>') + cHills + a('trees', cTrees) + a('title', star(240, 46, 24, '#D2950C') + star(240, 46, 15, '#FDF3D8') + `<text x="240" y="118" text-anchor="middle" ${TXT} font-size="58" fill="#001F52">Our story</text>`),
  // Leaving on the bus
  r(0, 0, 480, 320, '#5F8263') + r(0, 0, 480, 250, '#F6DDB0') + a('sun', '<circle r="34" fill="#F3C766"/>', 'translate(80 90)') + a('cloud', cloud) + at(66, 236, house(88, 62, '#E9E1D0', '#7F4A35', '#1D3D79')) + at(190, 236, house(98, 70, '#BCD3E8', '#33507F', '#A3402A')) + at(322, 236, house(90, 60, '#F4F0E6', '#A85A44', '#35563F')) + at(436, 236, house(84, 68, '#E8C9A0', '#6B4A35', '#1D3D79'))
    + r(0, 234, 480, 12, '#8FA57C') + r(0, 246, 480, 18, '#CFC8BC') + at(258, 244, tree(74, '#35563F')) + at(8, 244, tree(66, '#5F8263'))
    + [{ c: '#22283A', k: 0 }, { w: true, c: '#F3C766', k: 1 }, { c: '#7F4A35', k: 2 }, { w: true, c: '#33507F', k: 3 }, { c: '#35563F', k: 1 }].map((p) => a('goer', person(p))).join('') + road + bus,
  // The road to Chicago
  cSky + a('sun', cSun) + a('city', cCity) + cHills + a('trees', cTrees + `<g transform="translate(480 0)">${cTrees}</g>`) + road + bus,
  // The temple in Chicago
  r(0, 0, 480, 320, '#EAD8B4') + r(0, 196, 480, 124, '#8A5A3C') + a('beam', '<path d="M222 0H258L330 196H150Z" fill="#FFF7DF"/>') + r(110, 180, 260, 20, '#6B4A35') + r(110, 180, 260, 4, '#D2950C')
    + '<path d="M212 180L218 128H262L268 180Z" fill="#7A4B2C"/><rect x="208" y="120" width="64" height="10" rx="2" fill="#93603A"/><path d="M240 120V104" stroke="#22283A" stroke-width="2.500"/><circle cx="240" cy="102" r="4" fill="#22283A"/>'
    + ['Self-respect', 'Discipline', 'Self-reliance', 'Moral uplift'].map((t, i) => a('banner', `<path d="M-15 -60V0M15 -60V0" stroke="#7F7A78" stroke-width="1.500"/><path d="M-42 0H42V34L0 46L-42 34Z" fill="${i % 2 ? '#D2950C' : '#1D3D79'}"/><text y="24" text-anchor="middle" ${TXT} font-size="16" fill="${i % 2 ? '#001F52' : '#fff'}">${t}</text>`, `translate(${105 + i * 90} 40)`)).join('')
    + '<path d="M0 0H58C50 70 62 130 30 206H0ZM480 0H422C430 70 418 130 450 206H480Z" fill="#0F2550"/><path d="M20 0C18 70 26 130 10 206M40 0C36 60 46 120 22 200M460 0C462 70 454 130 470 206M440 0C444 60 434 120 458 200" stroke="#33507F" stroke-width="2" fill="none"/>'
    + range(7).map((i) => a('seatA', `<g transform="scale(.84)">${seated({ w: i % 3 === 1, c: i % 3 === 1 ? '#F7F4EC' : ['#22283A', '', '#33507F'][i % 3], k: i })}</g>`, `translate(${54 + i * 62} 262)`)).join('') + r(0, 258, 480, 62, '#7A4B2C')
    + range(6).map((i) => a('seatB', seated({ w: i % 3 === 2, c: i % 3 === 2 ? '#F7F4EC' : ['#39415A', '#22283A', ''][i % 3], k: i + 1 }), `translate(${40 + i * 80} 322)`)).join(''),
  // Home again, meeting to study
  r(0, 0, 480, 320, '#F0DFBE') + r(0, 214, 480, 106, '#93603A') + r(0, 208, 480, 7, '#FFFDF6') + r(40, 44, 96, 92, '#0F2550') + `<g transform="translate(40 40) scale(.2 .55)">${night}</g>` + at(106, 74, crescent, .5) + `<path d="M88 44V136M40 90H136M40 44H136V136H40Z" fill="none" stroke="#FFFDF6" stroke-width="6"/>`
    + r(344, 74, 98, 134, '#7A4B2C') + [82, 124, 166].map((y, j) => r(350, y, 86, 36, '#54342A') + range(8).map((i) => r(353 + i * 10, y + 5 + ((i * 7 + j) % 4) * 2, 8, 31 - ((i * 7 + j) % 4) * 2, ['#A3402A', '#D2950C', '#33507F', '#F7F4EC', '#5F8263'][(i + j) % 5])).join('')).join('')
    + a('glow', '<circle cx="240" cy="96" r="98" fill="#FFF3CC"/>') + '<path d="M240 0V56" stroke="#39415A" stroke-width="3"/><path d="M208 84C208 48 272 48 272 84Z" fill="#D2950C"/><ellipse cx="240" cy="84" rx="32" ry="5" fill="#FDF3D8"/>'
    + '<ellipse cx="240" cy="290" rx="196" ry="26" fill="#A3402A"/><ellipse cx="240" cy="290" rx="180" ry="20" fill="none" stroke="#F3C766" stroke-width="3"/>'
    + [{ c: '#22283A', k: 0 }, { w: true, c: '#F3C766', k: 1 }, { c: '#7F4A35', k: 2 }, { w: true, c: '#33507F', k: 3 }].map((p) => a('sitter', `<g transform="scale(1.350)">${person(p)}</g>`)).join('')
    + '<path d="M150 262L140 304M330 262L340 304" stroke="#54342A" stroke-width="8"/><ellipse cx="240" cy="252" rx="130" ry="22" fill="#6B4A35"/><ellipse cx="240" cy="248" rx="130" ry="22" fill="#7A4B2C"/>'
    + [[168, 246], [240, 254], [312, 246]].map(([x, y]) => a('book', '<path d="M0 0C-8 -6 -18 -6 -26 -2V-12C-18 -16 -8 -15 0 -9C8 -15 18 -16 26 -12V-2C18 -6 8 -6 0 0Z" fill="#FFFDF6"/><path d="M0 0V-9M-21 -8C-15 -10 -9 -9 -5 -6M21 -8C15 -10 9 -9 5 -6" stroke="#B9A988" stroke-width="1.500" fill="none"/>', `translate(${x} ${y})`)).join(''),
  // 1975: the Qur'an
  qStars + a('arch', qArch + a('glow', '<circle r="62" fill="#FDF3D8"/>', 'translate(240 150)')) + qRug + a('stand', qStand) + a('cover', qCover) + a('left', qLeft + lines.filter((_, i) => i % 2 === 0).join('')) + a('right', qRight + lines.filter((_, i) => i % 2).join('')) + a('page', '<path d="M240 178C268 156 312 152 346 162L360 122C318 108 268 112 240 138Z" fill="#FFFDF6" stroke="#E3D8BE"/>'),
  // Ties around the world
  r(0, 0, 480, 320, '#0F2550') + a('stars', night + `<g transform="translate(-40 160)">${night}</g>`) + '<circle cx="240" cy="190" r="104" fill="#1D3D79"/><circle cx="240" cy="190" r="88" fill="#5B8FC0"/><clipPath id="film-globe"><circle cx="240" cy="190" r="88"/></clipPath><g clip-path="url(#film-globe)">' + a('land', land + `<g transform="translate(260 0)">${land}</g>`) + '<path d="M300 90C350 150 340 250 270 300H400V90Z" fill="#0F2550" opacity=".18"/></g>'
    + [{ c: '#1D3D79', k: 0, cap: '#F7F4EC' }, { w: true, c: '#C9714F', k: 4, cap: '#F3C766' }, { c: '#F7F4EC', k: 3, cap: '#F7F4EC', legs: '#D9D1C0' }, { w: true, c: '#5F8263', k: 2, cap: '#E9E1D0' }, { c: '#D2950C', k: 5 }, { w: true, c: '#33507F', k: 5, cap: '#BCD3E8' }, { c: '#A85A44', k: 1, cap: '#0F2550' }].map((p) => a('friend', person(p))).join(''),
  // 1979: the theater becomes a masjid
  tBase + a('bulbs', range(17).map((i) => `<circle cx="${168 + i * 9}" cy="125" r="2.200" fill="#F3C766"/><circle cx="${168 + i * 9}" cy="159" r="2.200" fill="#F3C766"/>`).join('')) + tSide + tArches + poster(106, '#A3402A', '#F3C766') + poster(374, '#33507F', '#F9E4B0') + door + tFront
    + a('sign', a('movies', board + '<text x="240" y="152" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="27" letter-spacing="3" fill="#A3402A">MOVIES</text>' + range(17).map((i) => `<g data-a="bulb"><circle cx="${168 + i * 9}" cy="125" r="2.200" fill="#D2950C"/><circle cx="${168 + i * 9}" cy="159" r="2.200" fill="#D2950C"/></g>`).join('')) + a('n1717', sign1717))
    + crowd('walker', 12),
  // Prayer, dawn to night
  room(three, a('sky', r(0, 0, 480, 210, '#BCD3E8')) + a('stars', night) + a('sun', '<circle r="26" fill="#F3C766"/>') + a('moon', crescent)) + range(9).map((i) => at(48 + i * 48, 300, `<path d="M-17 0L-13 -44H13L17 0Z" fill="${i % 2 ? '#1D3D79' : '#35563F'}"/><path d="M-11 -4L-9 -28C-9 -34 0 -38 0 -40C0 -38 9 -34 9 -28L11 -4Z" fill="#F3C766" opacity=".55"/>`)).join('')
    + [{ c: '#F7F4EC', k: 0, cap: '#F7F4EC', legs: '#D9D1C0' }, { c: '#33507F', k: 4, cap: '#0F2550' }, { c: '#D2950C', k: 2, cap: '#F7F4EC' }, { c: '#E9E1D0', k: 1, cap: '#7F4A35', legs: '#C6BBA5' }, { c: '#1D3D79', k: 0, cap: '#F7F4EC' }, { c: '#5F8263', k: 5 }, { c: '#F7F4EC', k: 3, cap: '#D2950C', legs: '#D9D1C0' }, { c: '#7F4A35', k: 2, cap: '#F7F4EC' }, { c: '#BCD3E8', k: 1, cap: '#1D3D79' }].map((p) => a('row', `<g transform="scale(1.500)">${person({ ...p, back: true })}</g>`)).join(''),
  // Building up the neighborhood
  r(0, 0, 480, 320, '#CFE0F0') + a('sun', '<circle r="30" fill="#F3C766"/>', 'translate(404 66)') + a('cloud', cloud) + '<path d="M0 206C90 186 180 200 260 192S420 186 480 200V320H0Z" fill="#A9BF95"/>'
    + [[76, 92, 66, '#F4F0E6', '#1D3D79', '#A3402A'], [196, 100, 74, '#F6DDB0', '#A85A44', '#1D3D79'], [320, 96, 64, '#DCE5F3', '#35563F', '#D2950C'], [434, 86, 72, '#F4F0E6', '#7F4A35', '#33507F']].map(([x, w, h, c, d, e]: any) => at(x, 238, `<g data-a="old">${house(w, h, '#BDB6AC', '#8C857F', '#7F7A78')}</g><g data-a="new">${house(w, h, c, d, e)}</g>`)).join('')
    + r(0, 236, 480, 84, '#7FA071') + '<path d="M0 262C160 254 320 254 480 262V276C320 268 160 268 0 276Z" fill="#DCD3C1"/>' + [136, 258, 378].map((x, i) => a('grow', tree([86, 96, 80][i], ['#35563F', '#5F8263', '#4B6E50'][i]), `translate(${x} 246)`)).join('')
    + r(52, 288, 376, 24, '#7A4B2C', 4) + r(58, 291, 364, 18, '#54342A', 3) + range(12).map((i) => a('grow', `<path d="M0 0V-14" stroke="#35563F" stroke-width="2.500"/><path d="M0 -4C6 -10 9 -8 10 -6C7 -2 3 -2 0 -4Z" fill="#5F8263"/><circle cx="0" cy="-17" r="5.500" fill="${['#F3C766', '#C9714F', '#F7F4EC'][i % 3]}"/><circle cx="0" cy="-17" r="2" fill="#7A4B2C"/>`, `translate(${74 + i * 30} 302)`)).join('') + crowd('neighbor', 6),
  // 2018: Imam Faruq Bilal Rasheed
  room(arch(40, 104, 26, 176) + arch(336, 104, 26, 176), r(0, 0, 480, 210, '#BCD3E8') + a('cloud', cloud)) + a('beam', '<path d="M226 0H262L322 206H176Z" fill="#FFF7DF"/>')
    + `<path d="${arch(196, 88, 26, 206)}" fill="#1D3D79"/><path d="${arch(204, 72, 38, 206)}" fill="#33507F"/>` + star(240, 76, 13, '#D2950C')
    + '<path d="M268 206V188H284V170H300V152H316V206Z" fill="#D2950C"/><path d="M268 188H284M284 170H300M300 152H316" stroke="#F8EFDC" stroke-width="3"/><path d="M196 206V160H284V206Z" fill="#7A4B2C"/><path d="M190 160H290V152H190Z" fill="#D2950C"/>' + star(240, 184, 13, '#D2950C')
    + a('imam', person({ c: '#0F2550', k: 1, cap: '#1D3D79', beard: '#C9CEDA' })) + '<path d="M196 206V160H284V206Z" fill="#7A4B2C"/><path d="M190 160H290V152H190Z" fill="#D2950C"/>' + star(240, 184, 13, '#D2950C')
    + range(7).map((i) => a('seatA', `<g transform="scale(.9)">${seated({ w: i > 3, c: ['#F7F4EC', '#33507F', '#D2950C', '#35563F', '#0F2550', '#5F8263', '#C9714F'][i], cap: ['#1D3D79', '#F7F4EC', '', '#F7F4EC', '#F7F4EC', '#F3C766', '#E9E1D0'][i], k: i })}</g>`, `translate(${54 + i * 62} 268)`)).join('')
    + range(6).map((i) => a('seatB', seated({ w: i > 2, c: ['#1D3D79', '#E9E1D0', '#7F4A35', '#A85A44', '#1D3D79', '#F3C766'][i], cap: ['#F7F4EC', '#0F2550', '#F7F4EC', '#F7F4EC', '#BCD3E8', '#33507F'][i], k: i + 2 }), `translate(${40 + i * 80} 324)`)).join(''),
  // Today at 1717 Wright Avenue
  tBase + sign1717 + tSide + tArches + door + tFront + crowd('walker', 5) + a('veil', r(0, 0, 480, 320, '#0F2550')) + [iconJumuah, iconTaaleem, iconNikah, iconYouth, iconCounseling, iconJanazah].map(disc).join(''),
  // The new masjid goes up
  mSky + a('sun', mSun) + a('cloud1', mCloud1) + a('cloud2', mCloud2) + mHills + mTrees.split(/(?=<rect)/).map((t) => a('tree', t)).join('') + `<g transform="${place}">` + a('walls', bIn.slice(0, iP)) + a('minaret', bIn.slice(iM)) + a('portal', bIn.slice(iP, iM)) + '</g>' + mLawn.slice(0, mLawn.indexOf('/>') + 2) + a('slab', '<path d="M104 246H384L392 258H96Z" fill="#C9C5BE"/><path d="M96 258H392V263H96Z" fill="#9A958D"/>') + a('path', mLawn.slice(mLawn.indexOf('/>') + 2))
    + (mBricks.match(/<rect[^>]*\/>/g) ?? []).map((b) => a('brick', b)).join('') + a('bushes', mBushes) + [{ c: '#33507F', k: 0, cap: 'hard' }, { c: '#A85A44', k: 3, cap: 'hard' }, { c: '#D2950C', k: 2, cap: 'hard' }].map((p) => a('worker', person(p))).join(''),
  // For the next generation
  masjidRaw.slice(masjidRaw.indexOf('>') + 1, masjidRaw.lastIndexOf('</svg>')).replace(mSun, '') + a('dusk', r(0, 0, 480, 320, '#0F2550')) + a('stars', night) + a('moon', crescent) + a('lit', `<g transform="${place}">${lit}</g><path d="M222 248H266L330 320H158Z" fill="#F7CF72" opacity=".28"/>`) + crowd('family', 9, true),
];
