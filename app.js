{
const KEY = 'geo-ipucu-v1', NEAR_SHOWN = 12;
const START = { sel: { orta: ['beyaz'], direk: ['incedelik', 'genisdelik'] }, tab: 'Elektrik direği', country: null };
const $ = id => document.getElementById(id);
const tabs = [...new Set(GROUPS.map(g => g.tab))];
const byCode = new Map(COUNTRIES.map(c => [c.code, c]));
let state = START, showNear = false;

/* ---- Harita ---- */
const map = (() => {
  if (!window.d3 || !window.topojson || !window.WORLD) {
    $('map').insertAdjacentHTML('beforeend', '<p style="padding:80px 20px">Harita yüklenemedi. Sayfayı yenile. Ülke listesi yine de çalışır.</p>');
    return { paint() {}, reveal() {}, fit() {}, all() {}, zoom() {} };
  }
  const feats = topojson.feature(WORLD, WORLD.objects.countries).features;
  const find = c => feats.find(f => f.id === c.map || f.properties.name === c.map);
  const svg = d3.select('#world'), root = svg.append('g');
  const base = root.append('g'), halos = root.append('g'), dots = root.append('g');
  const proj = d3.geoNaturalEarth1(), path = d3.geoPath(proj);
  // Ana kara: uzak adalar odağı bozmasın diye en büyük parça
  const main = f => f.geometry.type !== 'MultiPolygon' ? f : f.geometry.coordinates
    .map(coordinates => ({ type: 'Feature', geometry: { type: 'Polygon', coordinates } })).reduce((a, b) => d3.geoArea(a) > d3.geoArea(b) ? a : b);
  const items = COUNTRIES.map(c => { const f = find(c), m = f && main(f); return { c, f, m, at: c.at || d3.geoCentroid(m) }; });
  const itemOf = new Map(items.filter(i => i.f).map(i => [i.f, i]));
  let w = 0, h = 0, k = 1, r0 = 4.5, goal = null, last = { hit: [], rare: [], near: [] };

  const name = d => d.c.name;
  const bind = s => s.on('click', (e, d) => pick(d.c.code)).on('pointermove', (e, d) => tip(e, name(d))).on('pointerleave', () => { $('tip').hidden = true; });
  const tip = (e, text) => {
    const r = $('map').getBoundingClientRect(), t = $('tip');
    t.hidden = false; t.textContent = text;
    t.style.left = Math.min(e.clientX - r.left + 14, r.width - t.offsetWidth - 6) + 'px';
    t.style.top = Math.max(4, e.clientY - r.top - 36) + 'px';
  };
  const land = base.selectAll('path').data(feats).join('path').attr('class', 'c');
  bind(land.filter(f => itemOf.has(f)).datum(f => itemOf.get(f)));
  const dot = dots.selectAll('circle').data(items).join('circle');
  bind(dot);

  const zoom = d3.zoom().scaleExtent([1, 60]).on('zoom', e => {
    root.attr('transform', e.transform);
    if (e.sourceEvent) goal = null;
    if (k !== e.transform.k) { k = e.transform.k; sizeDots(); }
  });
  svg.call(zoom).on('dblclick.zoom', null);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const place = (t, animate = true) => (svg.interrupt(), animate && !calm.matches ? svg.transition().duration(450) : svg).call(zoom.transform, t);

  // Ekranda çok küçük kalan ülkeler nokta olarak çizilir
  const tiny = d => { if (!d.m) return true; const b = d.box; return Math.max(b[1][0] - b[0][0], b[1][1] - b[0][1]) * k < r0 * 2; };
  const sizeDots = () => dot.attr('r', r0 / k).attr('display', d => tiny(d) ? null : 'none');

  const size = () => {
    const r = $('map').getBoundingClientRect();
    if (!r.width || !r.height) return;
    const centre = w && proj.invert(d3.zoomTransform(svg.node()).invert([w / 2, h / 2])), scale = k;
    w = r.width; h = r.height; r0 = w < 560 ? 3 : 4.5;
    svg.attr('viewBox', `0 0 ${w} ${h}`);
    proj.fitExtent([[8, 8], [w - 8, h - 8]], { type: 'FeatureCollection', features: feats });
    base.selectAll('path').attr('d', d => path(d.f || d));
    items.forEach(i => { i.p = proj(i.at); i.box = i.m ? path.bounds(i.m) : [i.p, i.p]; });
    dot.attr('cx', d => d.p[0]).attr('cy', d => d.p[1]);
    zoom.extent([[0, 0], [w, h]]).translateExtent([[-w * .2, -h * .2], [w * 1.2, h * 1.2]]);
    sizeDots(); paint(last);
    // Boyut değişince aynı yere bakmayı sürdür
    if (goal) fit(goal, false);
    else if (centre && scale > 1) { const p = proj(centre); place(d3.zoomIdentity.translate(w / 2, h / 2).scale(scale).translate(-p[0], -p[1]), false); }
    else place(d3.zoomIdentity, false);
  };

  const paint = res => {
    last = res;
    const hit = new Set(res.hit.map(c => c.code)), rare = new Set(res.rare.map(c => c.code));
    const cls = c => 'c have' + (hit.has(c.code) ? ' hit' : rare.has(c.code) ? ' rare' : '') + (c.code === state.country ? ' sel' : '');
    base.selectAll('path').attr('class', d => d.c ? cls(d.c) : 'c');
    dot.attr('class', d => cls(d.c));
    dot.filter(d => rare.has(d.c.code)).raise(); dot.filter(d => hit.has(d.c.code)).raise(); dot.filter(d => d.c.code === state.country).raise();
    // Parlama: aynı sınırın üst üste üç saydam çizgisi (filtreden çok daha hafif)
    const lit = items.filter(i => hit.has(i.c.code) && i.f);
    halos.selectAll('path').data(lit.flatMap(i => [[14, .13], [8, .22], [3, .55]].map(([sw, o]) => ({ i, sw, o }))))
      .join('path').attr('class', 'halo').attr('d', d => path(d.i.f)).attr('stroke-width', d => d.sw).attr('stroke-opacity', d => d.o);
    dots.selectAll('circle').style('stroke', d => hit.has(d.c.code) ? 'rgba(255,255,255,.45)' : null).style('stroke-width', d => hit.has(d.c.code) ? 9 : null);
  };
  const fit = (codes, animate = true) => {
    const bs = items.filter(i => codes.includes(i.c.code)).map(i => i.box);
    if (!bs.length) return;
    goal = codes;
    const x0 = d3.min(bs, b => b[0][0]), y0 = d3.min(bs, b => b[0][1]), x1 = d3.max(bs, b => b[1][0]), y1 = d3.max(bs, b => b[1][1]);
    // Açık ülke kartının kapladığı sol bölümü hesaba kat
    const pad = !$('card').hidden && w > 700 ? $('card').offsetWidth + 14 : 0;
    const s = Math.min(24, .72 / Math.max((x1 - x0) / (w - pad), (y1 - y0) / h, .001));
    place(d3.zoomIdentity.translate((w + pad) / 2, h / 2).scale(Math.max(1, s)).translate(-(x0 + x1) / 2, -(y0 + y1) / 2), animate);
  };
  // Eşleşenlerin hiçbiri görünmüyorsa dünyaya dön
  const reveal = codes => {
    const t = d3.zoomTransform(svg.node()), seen = i => { const [x, y] = t.apply(i.p); return x > 0 && x < w && y > 0 && y < h; };
    const found = items.filter(i => codes.includes(i.c.code));
    if (found.length && !found.some(seen)) all();
  };
  const all = () => { goal = null; place(d3.zoomIdentity); };
  const ro = new ResizeObserver(size);
  ro.observe($('map'));
  size();
  return { paint, fit, all, reveal, zoom: f => { goal = null; svg.interrupt(); (calm.matches ? svg : svg.transition().duration(250)).call(zoom.scaleBy, f); } };
})();

/* ---- Çizim ---- */
const picture = (g, o) => `<span class="pic">${ART[g.art](o.art).replace('<svg ', ['road', 'side', 'car'].includes(g.art) ? '<svg preserveAspectRatio="xMidYMid slice" ' : '<svg ')}</span>`;
const drawTabs = () => {
  $('tabs').innerHTML = tabs.map(t => {
    const n = GROUPS.filter(g => g.tab === t).reduce((s, g) => s + (state.sel[g.id]?.length || 0), 0);
    return `<button role="tab" data-tab="${t}" aria-selected="${t === state.tab}" tabindex="${t === state.tab ? 0 : -1}" aria-controls="opts">${t}${n ? `<i>${n}</i>` : ''}</button>`;
  }).join('');
};
const SOURCES = `<details><summary>Veri nereden geliyor?</summary><p>Yol çizgisi, direk, duba, levha ve plaka bilgileri <a href="https://geomastr.com/">Geomastr</a> ile <a href="https://geotips.net/">GeoTips</a> sayfalarından derlendi. Alfabe, dur levhası ve bazı küçük ülke satırları genel bilgiyle tamamlandı, hata olabilir. Direk ve duba listeleri en tanınan tipleri içerir. Her ülkede istisna çıkabilir, bu yüzden "tek ipucu tutmayanlar" listesine de bak.</p><p>Sınırlar: Natural Earth. GeoGuessr ile bağlantılı değildir.</p></details>`;
const drawOpts = () => {
  $('opts').innerHTML = GROUPS.filter(g => g.tab === state.tab).map(g => `<h2>${g.name}</h2><div class="grid ${g.tall ? 'tall' : ''}">` + g.opts.map(o =>
    `<button class="opt" data-g="${g.id}" data-o="${o.id}">${picture(g, o)}<b>${o.label}</b><small></small></button>`).join('') + '</div>').join('') + SOURCES;
};
const markOpts = () => document.querySelectorAll('.opt').forEach(b => {
  const g = GROUPS.find(x => x.id === b.dataset.g), n = MATCH.count(state.sel, g, b.dataset.o);
  b.setAttribute('aria-pressed', !!state.sel[g.id]?.includes(b.dataset.o));
  b.classList.toggle('zero', !n);
  b.querySelector('small').textContent = n + ' ülke';
});
const chip = (c, cls, extra = '') => `<button class="${cls}" data-c="${c.code}">${c.name}${extra}</button>`;
const drawResult = res => {
  const act = MATCH.active(state.sel), n = res.hit.length + res.rare.length;
  const title = !act.length ? 'Bir ipucu seç' : n === 1 ? (res.hit[0] || res.rare[0]).name : n ? n + ' ülke uyuyor' : 'Hepsine uyan ülke yok';
  const picked = act.flatMap(g => g.opts.filter(o => state.sel[g.id].includes(o.id)).map(o => `<button data-g="${g.id}" data-o="${o.id}" aria-label="${g.name}: ${o.label}, kaldır">${g.name.replace(/ \(.*/, '')}: ${o.label} ×</button>`)).join('');
  const near = [...res.near].sort((a, b) => b.unknown - a.unknown || a.c.name.localeCompare(b.c.name, 'tr')), shown = showNear ? near : near.slice(0, NEAR_SHOWN);
  // Liste yeniden çizilince klavye odağı kaybolmasın
  const was = document.activeElement?.closest('#result button'), d = was?.dataset;
  const key = was && (d.c ? `[data-c="${d.c}"]` : d.o ? `[data-g="${d.g}"][data-o="${d.o}"]` : '#' + was.id);
  if ($('live').textContent !== title) $('live').textContent = title;
  $('result').innerHTML = `<div class="bar"><strong>${title}</strong><button id="clear" ${act.length ? '' : 'disabled'}>Temizle</button></div>` +
    (picked ? `<div id="picked">${picked}</div>` : '') +
    (n ? `<div class="chips more">${res.hit.map(c => chip(c, 'hit')).join('')}${res.rare.map(c => chip(c, 'rare', ' (ara sıra)')).join('')}</div>` : '') +
    (near.length && n < 8 ? `<p class="note">Tek ipucu tutmayanlar</p><div class="chips">${shown.map(x => chip(x.c, 'near', `: ${x.group.name.replace(/ \(.*/, '').toLocaleLowerCase('tr')} ${x.unknown ? 'verisi yok' : 'farklı'}`)).join('')}${near.length > shown.length ? `<button class="near" id="more">${near.length - shown.length} ülke daha</button>` : ''}</div>` : '') +
    (act.length ? '' : `<p class="note">Aynı türden iki seçenek işaretlersen "ikisinden biri" sayılır. Farklı türler birlikte aranır. Haritada bir ülkeye tıklarsan bütün ipuçları açılır.</p>`);
  if (key) ($('result').querySelector(key) || $('result').querySelector('button:not(:disabled)') || $('tabs').querySelector('[aria-selected=true]')).focus({ preventScroll: true });
};
const drawCard = () => {
  const c = byCode.get(state.country);
  $('card').hidden = !c;
  if (!c) return;
  const rows = GROUPS.map(g => {
    const has = g.opts.filter(o => o.often.has(c.code)).map(o => [o, '']).concat(g.opts.filter(o => o.rare.has(c.code)).map(o => [o, ' <span>(ara sıra)</span>']));
    return has.length ? `<dt>${g.name}</dt><dd>${has.map(([o, r]) => (state.sel[g.id]?.includes(o.id) ? `<mark>${o.label}</mark>` : o.label) + r).join('; ')}</dd>` : '';
  }).join('');
  $('card').innerHTML = `<button id="close" aria-label="Kapat">×</button><h2>${c.name}</h2><p>${c.cont}</p><dl>${rows}</dl>`;
};

/* ---- Durum ---- */
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* gizli pencerede kayıt olmayabilir */ } };
const refresh = () => {
  const res = MATCH.run(state.sel);
  drawTabs(); markOpts(); drawResult(res); drawCard(); map.paint(res);
  $('fit').disabled = !(res.hit.length + res.rare.length);
  save();
};
const set = patch => { const tab = state.tab; state = { ...state, ...patch }; if (state.tab !== tab) { drawOpts(); $('opts').scrollTop = 0; } refresh(); };
const pick = code => { $('tip').hidden = true; set({ country: state.country === code ? null : code }); };
const toggle = b => { showNear = false; set({ sel: MATCH.toggle(state.sel, b.dataset.g, b.dataset.o), country: null }); const r = MATCH.run(state.sel); map.reveal([...r.hit, ...r.rare].map(c => c.code)); };

$('names').innerHTML = [...COUNTRIES].sort((a, b) => a.name.localeCompare(b.name, 'tr')).map(c => `<option value="${c.name}">`).join('');
$('tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { const t = b.dataset.tab; set({ tab: t }); $('tabs').querySelector(`[data-tab="${t}"]`).focus({ preventScroll: true }); } });
$('tabs').addEventListener('keydown', e => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!step) return;
  const t = tabs[(tabs.indexOf(state.tab) + step + tabs.length) % tabs.length];
  set({ tab: t }); $('tabs').querySelector(`[data-tab="${t}"]`).focus();
});
$('opts').addEventListener('click', e => { const b = e.target.closest('.opt'); if (b) toggle(b); });
$('result').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.id === 'clear') set({ sel: {}, country: null });
  else if (b.id === 'more') { showNear = true; refresh(); }
  else if (b.dataset.o) toggle(b);
  else if (b.dataset.c) { const on = state.country !== b.dataset.c; pick(b.dataset.c); if (on) map.fit([b.dataset.c]); }
});
$('card').addEventListener('click', e => { if (e.target.id === 'close') set({ country: null }); });
$('find').addEventListener('input', e => {
  const q = e.target.value.trim().toLocaleLowerCase('tr'), c = COUNTRIES.find(x => x.name.toLocaleLowerCase('tr') === q);
  if (c) { set({ country: c.code }); map.fit([c.code]); e.target.value = ''; e.target.blur(); }
});
$('find').addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const q = e.target.value.trim().toLocaleLowerCase('tr'), c = q && COUNTRIES.find(x => x.name.toLocaleLowerCase('tr').startsWith(q));
  if (c) { set({ country: c.code }); map.fit([c.code]); e.target.value = ''; }
});
$('in').onclick = () => map.zoom(1.8);
$('out').onclick = () => map.zoom(1 / 1.8);
$('all').onclick = () => map.all();
$('fit').onclick = () => { const r = MATCH.run(state.sel); map.fit([...r.hit, ...r.rare].map(c => c.code)); };
addEventListener('keydown', e => { if (e.key === 'Escape' && state.country) set({ country: null }); });

const restore = raw => raw && raw.sel ? { sel: MATCH.clean(raw.sel), tab: tabs.includes(raw.tab) ? raw.tab : tabs[0], country: byCode.has(raw.country) ? raw.country : null } : null;
const start = hot => {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY)); } catch { /* bozuk kayıt: örnek seçimle aç */ }
  state = restore(hot) || restore(saved) || START;
  drawOpts(); refresh();
};
const hot = window.claude?.hot;
hot?.snapshot?.(() => state);
if (hot?.ready) hot.ready(start); else start(hot?.data);
}
