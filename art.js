// Seçenek kartlarındaki küçük çizimler. Her çizici, data.js'teki çizim alanından SVG üretir.
{
const COL = { w: '#fff', y: '#ffcf1a', k: '#16181d', r: '#dd1c34', b: '#1a55c4', g: '#1f8a4c', o: '#ff8a1f', n: '#4a342b' };
const GRASS = '#8f9a5b', ASPHALT = '#43464d', SKY = '#9cc9f0', STEEL = '#555b66';
const svg = (w, h, s) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${s}</svg>`;
const rect = (x, y, w, h, f, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
let uid = 0;

// Yol: kaçış noktası (60,14), alt kenar y=66
const roadLine = (x, w, col, dashed) => {
  const at = t => [60 + (x - 60) * t, 14 + 52 * t, w * t / 2];
  const seg = ([a, b]) => { const p = at(a), q = at(b); return `<path fill="${col}" d="M${p[0] - p[2]} ${p[1]}L${p[0] + p[2]} ${p[1]}L${q[0] + q[2]} ${q[1]}L${q[0] - q[2]} ${q[1]}z"/>`; };
  return (dashed ? [[.1, .18], [.28, .42], [.56, .78], [.94, 1]] : [[.06, 1]]).map(seg).join('');
};
const road = ({ c, e }) => {
  const centre = [...c].map((k, i) => roadLine(60 + (i - (c.length - 1) / 2) * 7.5, 5, COL[k], c.length === 1)).join('');
  const edge = e ? [12, 108].map(x => roadLine(x, 6, e[0] === 'y' ? COL.y : '#fff', e.includes('d'))).join('') : '';
  return svg(120, 66, rect(0, 0, 120, 18, SKY) + rect(0, 18, 120, 48, GRASS) + `<path fill="${ASPHALT}" d="M57 17h6l57 45v4H0v-4z"/>` + centre + edge);
};

const side = ({ s }) => {
  const x = s ? 72 : 30;
  return svg(120, 66, rect(0, 0, 120, 66, GRASS) + rect(18, 0, 84, 66, ASPHALT) + times(4, i => rect(58.5, i * 18 + 2, 3, 10, '#fff')) +
    `<rect x="${x}" y="20" width="18" height="34" rx="5" fill="#dd1c34"/>` + rect(x + 3, 28, 12, 6, '#d8ecff') + rect(x + 3, 45, 12, 4, '#d8ecff') + `<path d="M${x + 9} 4l8 10h-16z" fill="#fff"/>`);
};

const noPlate = svg(120, 66, `<path d="M14 50V34l14-4 10-16h44l10 16 14 4v16z" fill="#7c8798"/><path d="M42 18h36l7 12H35z" fill="#d8ecff"/><circle cx="25" cy="39" r="4" fill="#fff"/><circle cx="95" cy="39" r="4" fill="#fff"/><rect x="43" y="37" width="34" height="10" rx="1.5" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 3"/>`);
const plate = o => {
  if (o.none) return noPlate;
  const w = o.s ? 64 : 104, h = o.s ? 38 : o.u ? 34 : 24, x = 60 - w / 2;
  const one = (y, bg) => {
    const ink = o.t ? COL[o.t] : 'wy'.includes(bg) ? COL.k : '#fff';
    const text = (tx, t) => `<text x="${tx}" y="${y + h / 2 + (o.u ? 10 : 6)}" text-anchor="middle" font-size="17" font-weight="700" fill="${ink}">${t}</text>`;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${COL[bg]}" stroke="#0006"/>` +
      (o.l ? rect(x + 1, y + 1, 9, h - 2, COL[o.l]) : '') + (o.r ? rect(x + w - 10, y + 1, 9, h - 2, COL[o.r]) : '') +
      (o.u ? rect(x + 1, y + 1, w - 2, 9, COL.b) : '') +
      (o.us ? `<path d="M${x + 1} ${y + h - 2}l15-15 10 8 14-13 23 20z" fill="#8fc0ea"/>` : '') +
      (o.m ? `<path d="M56 ${y + 6}h9v7q-4.5 6-9 0z" fill="${COL.r}"/>` + text(38, 'AB') + text(84, '123')
           : text(60 + (o.l && !o.r ? 4 : 0), o.s ? 'AB 12' : 'AB 1234'));
  };
  return svg(120, 66, o.two ? one(6, o.b) + one(36, o.two) : one(33 - h / 2, o.b));
};

const insulator = (x, y) => rect(x, y, 4, 8, '#f4f6f8', `stroke="${STEEL}" stroke-width=".8"`);
const crossbar = y => rect(18, y, 44, 3, STEEL) + [20, 38, 56].map(x => insulator(x, y - 8)).join('');
const HOLES = {
  slit: () => times(4, i => `<rect x="37" y="${28 + i * 16}" width="6" height="12" rx="3" fill="#4d5f78"/>`),
  wide: () => times(4, i => `<rect x="34" y="${28 + i * 16}" width="12" height="12" rx="5" fill="#4d5f78"/>`),
  pin: () => times(8, i => `<circle cx="40" cy="${27 + i * 8}" r="1.7" fill="#33415a"/>`),
  step: () => times(5, i => rect(34, 28 + i * 12.5, 12, 9, '#9a968b') + rect(34, 28 + i * 12.5, 12, 2.5, '#6f6b62')),
  groove: () => rect(36, 26, 8, 62, '#8d897e') + rect(36, 26, 2.5, 62, '#6f6b62'),
  oct: () => rect(31, 8, 5, 84, '#ebe8e1') + rect(44, 8, 5, 84, '#8d897e')
};
const TOPS = {
  hook: () => [[1, 14], [-1, 25], [1, 36]].map(([d, y]) => `<path d="M${40 + d * 5} ${y + 8}h${d * 11}v-8" stroke="${STEEL}" stroke-width="2.5" fill="none"/>` + insulator(38 + d * 16, y - 6)).join(''),
  bird: () => times(3, i => rect(14, 16 + i * 12, 52, 3, STEEL) + [16, 26, 50, 60].map(x => insulator(x, 8 + i * 12)).join('')),
  tri: () => `<path d="M22 8v12l18 8 18-8V8" stroke="#8d897e" stroke-width="4" fill="none"/>` + [20, 38, 56].map(x => insulator(x, 1)).join(''),
  inv: () => `<path d="M18 14h44L40 36z" stroke="${STEEL}" stroke-width="3.5" fill="none"/>` + [18, 38, 58].map(x => insulator(x, 5)).join('')
};
const paint = (p, x, w) => {
  const bands = { yk: [COL.y, COL.k], kw: [COL.k, '#fff'], rw: [COL.r, '#fff'] }[p];
  const id = 'p' + uid++;
  if (p === 'diag') return `<clipPath id="${id}">${rect(x, 52, w, 34, '#000')}</clipPath><g clip-path="url(#${id})">${rect(x, 52, w, 34, COL.y)}<path d="${times(6, i => `M${x - 2} ${62 + i * 11}l${w + 4} -14`)}" stroke="${COL.k}" stroke-width="5"/></g>`;
  if (p === 'rw') return rect(x, 56, w, 7, bands[0]) + rect(x, 63, w, 7, bands[1]);
  if (bands) return times(4, i => rect(x, 56 + i * 9, w, 9, bands[i % 2]));
  return rect(x, 62, w, 30, p);
};
const poleBody = (o, x, w, col) => {
  if (o.m === 'mesh') return `<path d="M${x - 2} 8V92M${x + w + 2} 8V92${times(7, i => `M${x - 2} ${8 + i * 12}l${w + 4} 12M${x + w + 2} ${8 + i * 12}l-${w + 4} 12`)}" stroke="${col}" stroke-width="2.2" fill="none"/>`;
  if (o.m === 'rungs') return `<path d="M${x - 3} 8V92M${x + w + 3} 8V92${times(9, i => `M${x - 3} ${14 + i * 9}h${w + 6}`)}" stroke="${col}" stroke-width="3" fill="none"/>`;
  return rect(x, 8, w, 84, col) + (o.sq ? rect(x + w - 5, 8, 5, 84, '#0003') : rect(x + w * .65, 8, w * .35, 84, '#0002'));
};
const pole = o => {
  const ground = rect(0, 92, 80, 8, GRASS);
  const col = o.c || { wood: '#8a5a35', mesh: '#76808e', rungs: '#76808e' }[o.m] || '#c9c6bd';
  if (o.none) return svg(80, 100, ground + `<path d="M12 92V52l16-13 16 13v40z" fill="#d88a5c"/><path d="M44 92V44l13-11 13 11v48z" fill="#b9694a"/>` + rect(22, 66, 12, 26, '#fff') + rect(51, 54, 12, 12, '#d8ecff'));
  if (o.a) return svg(80, 100, ground + `<path d="M38 8L20 92M42 8L60 92M29 56h22" stroke="${col}" stroke-width="7"/>` + crossbar(18));
  if (o.hf) return svg(80, 100, ground + poleBody(o, 20, 7, col) + poleBody(o, 53, 7, col) + rect(8, 24, 64, 5, '#6d4527') + [12, 38, 64].map(x => insulator(x, 29)).join(''));
  if (o.pair) return svg(80, 100, ground + poleBody(o, 27, 11, col) + poleBody(o, 42, 11, col) + rect(25, 36, 30, 4, STEEL) + rect(25, 64, 30, 4, STEEL) + crossbar(16));
  if (o.m === 'stobie') return svg(80, 100, ground + rect(30, 8, 20, 84, '#d6d3ca') + rect(28, 8, 4, 84, '#7b4a32') + rect(48, 8, 4, 84, '#7b4a32') + times(6, i => `<circle cx="40" cy="${24 + i * 12}" r="2" fill="#7b4a32"/>`) + crossbar(14));
  const w = o.h || o.p || o.sq ? 18 : 10, x = 40 - w / 2;
  return svg(80, 100, ground + (o.t ? '' : crossbar(18)) + poleBody(o, x, w, col) +
    (o.h ? HOLES[o.h]() : '') + (o.p ? paint(o.p, x, w) : '') + (o.t ? TOPS[o.t]() : '') +
    (o.block ? rect(47, 62, 10, 34, '#c9c6bd') + rect(33, 68, 26, 3, '#333') + rect(33, 80, 26, 3, '#333') : '') +
    (o.peg ? times(4, i => rect(i % 2 ? 45 : 27, 40 + i * 8, 8, 2.5, '#333')) + rect(34, 74, 12, 10, COL.y, 'stroke="#333"') : '') +
    (o.cap ? `<path d="M31 9h18l-4-6H35z" fill="#333"/>` : ''));
};

const reflector = r => ({
  oo: () => rect(35, 25, 10, 8, COL.o) + rect(35, 37, 10, 8, COL.o),
  yb: () => rect(35, 58, 10, 18, COL.y, 'stroke="#0005"'),
  r2: () => rect(35, 28, 10, 16, '#ff6a7c'),
  w: () => rect(35, 27, 10, 18, '#e9f1fb', 'stroke="#6b7686"')
}[r] || (() => rect(35, 27, 10, 18, COL[r])))();
const bollard = o => {
  const id = 'b' + uid++, ground = rect(0, 92, 80, 8, GRASS);
  const clip = (shape, s) => `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})">${s}</g>`;
  if (o.board) return svg(80, 100, ground + rect(37, 50, 6, 42, '#76808e') + clip(rect(22, 10, 36, 46, '#000'), rect(22, 10, 36, 46, '#fff') + `<path d="M22 14l18 12 18-12M22 34l18 12 18-12M22 54l18 12 18-12" stroke="${COL.r}" stroke-width="9" fill="none"/>`));
  if (o.disc) return svg(80, 100, ground + rect(35, 34, 10, 58, '#fff') + `<circle cx="40" cy="24" r="15" fill="${COL.k}"/><circle cx="40" cy="24" r="11" fill="${COL.o}"/><circle cx="37" cy="20" r="4" fill="#ffc27a"/>`);
  if (o.pin) return svg(80, 100, ground + clip('<path d="M33 16q7-12 14 0q3 8-1 17q11 24 5 59H29q-6-35 5-59q-4-9-1-17z"/>', rect(20, 0, 40, 92, '#fff') + rect(20, 24, 40, 5, COL.r) + rect(20, 35, 40, 5, COL.r)));
  const w = o.thin ? 8 : o.foot ? 34 : 24, x = 40 - w / 2, y = o.foot ? 44 : 10;
  const shape = o.round ? `<path d="M${x} 92V24q0-16 ${w / 2}-16t${w / 2} 16V92z"/>` : `<path d="M${x} 92V${y + 6}L${x + w} ${y}V92z"/>`;
  const rings = o.rings || [];
  return svg(80, 100, ground + clip(shape, rect(x, 0, w, 92, COL[o.c || 'w']) +
    (o.bands ? times(7, i => rect(x, 80 - i * 12, w, 12, COL[o.bands[i % 2]])) : '') +
    (o.side ? rect(x + w * .6, 0, w * .4, 92, COL[o.side]) : '') + (o.foot ? rect(x, 72, w, 20, COL.k) : '') +
    (o.top ? rect(x, 0, w, o.top === 'k' ? 48 : 34, COL[o.top]) : '') +
    (o.band ? `<path d="M${x} ${o.r ? 28 : 30}l${w}-10v${o.r ? 30 : 10}l-${w} 10z" fill="${COL[o.band]}"/>` : '') +
    rings.map((k, i) => rect(x, 26 + i * 15, w, rings.length > 1 ? 7 : 12, COL[k])).join('') +
    (o.r ? reflector(o.r) : '') + rect(x + w * .8, 0, w * .2, 92, '#0002')));
};

const warn = ({ s, b }) => svg(120, 66, s === 't'
  ? `<path d="M60 8l30 50H30z" fill="${b}" stroke="${COL.r}" stroke-width="7" stroke-linejoin="round"/>` + rect(58, 27, 4, 15, COL.k) + rect(58, 46, 4, 4, COL.k)
  : `<path d="M60 3l30 30-30 30-30-30z" fill="${b}" stroke="${COL.k}" stroke-width="2.5" stroke-linejoin="round"/><path d="M53 47V31q0-7 8-7h2M61 17l8 7-8 7" stroke="${COL.k}" stroke-width="4" fill="none"/>`);

const chev = ({ a, b }) => svg(120, 66, `<rect x="12" y="14" width="96" height="38" rx="2" fill="${b}" stroke="#0005"/>` + [20, 48, 76].map(x => `<path d="M${x} 17h11l12 16-12 16H${x}l12-16z" fill="${a}"/>`).join(''));

const stop = ({ t, tri, hand }) => {
  const text = (y, size) => `<text x="60" y="${y}" text-anchor="middle" font-size="${size}" font-weight="700" fill="#fff">${t}</text>`;
  if (tri) return svg(120, 66, `<path d="M22 6h76L60 63z" fill="#c8102e" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>` + text(26, 15));
  const n = t ? [...t].length : 0;
  return svg(120, 66, `<path d="M48 3h24l18 18v24L72 63H48L30 45V21z" fill="#c8102e" stroke="#fff" stroke-width="2.5"/>` +
    (hand ? `<path d="M50 48V24q0-3 3-3t3 3v10V18q0-3 3-3t3 3v16V21q0-3 3-3t3 3v16l3-4q4-2 4 2l-8 15H55z" fill="#fff"/>` : text(39, n > 6 ? 10.5 : n > 4 ? 15 : 18)));
};

const glyph = ({ t }) => `<span class="glyph">${t}</span>`;

const scene = rect(0, 0, 120, 40, SKY) + rect(0, 40, 120, 26, '#b99a6a');
const car = (x, y, c) => `<path d="M${x} ${y + 15}v-7l7-8h20l8 8v7z" fill="${c}"/><path d="M${x + 9} ${y + 2}h16l5 6H${x + 4}z" fill="#d8ecff"/><circle cx="${x + 8}" cy="${y + 15}" r="4" fill="${COL.k}"/><circle cx="${x + 27}" cy="${y + 15}" r="4" fill="${COL.k}"/>`;
const CARS = {
  snorkel: scene + `<path d="M14 66q4-20 46-20t46 20z" fill="#f4f6f8" stroke="#8a94a3"/><path d="M92 66V26h10" stroke="${COL.k}" stroke-width="6" fill="none"/>`,
  camp: scene + car(42, 42, '#7c8798') + rect(46, 33, 26, 9, '#2f7d4f') + rect(52, 26, 14, 7, COL.r),
  tape: scene + `<path d="M0 56h120M24 46v20M96 46v20" stroke="#8a94a3" stroke-width="6"/>` + rect(88, 50, 16, 13, COL.k),
  follow: scene + `<path d="M54 40h12l34 26H20z" fill="${ASPHALT}"/>` + car(42, 42, COL.k) + rect(53, 38, 6, 4, COL.r) + rect(59, 38, 6, 4, COL.b),
  rift: scene + `<path d="M0 12l40 7 22-5 58 10v6l-58-9-22 5-40-8z" fill="#eaf5ff"/><path d="M0 12l40 7 22-5 58 10" stroke="#4d83b3" stroke-width="1.5" fill="none"/>`,
  pickup: scene + `<path d="M28 56V44h28l6-12h16l8 12h8v12z" fill="#fff" stroke="#8a94a3"/><path d="M65 35h11l6 9H61z" fill="#7fb2df"/><circle cx="42" cy="57" r="5" fill="${COL.k}"/><circle cx="82" cy="57" r="5" fill="${COL.k}"/>`,
  boat: rect(0, 0, 120, 40, '#cfe3f3') + `<path d="M70 40l18-20 10 10 8-8 14 18z" fill="#fff"/>` + rect(0, 40, 120, 26, '#2c6f9e') + `<path d="M24 66q36-34 72 0z" fill="${COL.r}"/><path d="M40 66q20-20 40 0z" fill="#f4f6f8"/>`
};

window.ART = { road, side, plate, pole, bollard, warn, chev, stop, glyph, car: ({ k }) => svg(120, 66, CARS[k]) };
}
