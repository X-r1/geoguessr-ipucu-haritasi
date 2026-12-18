// Eşleştirme kuralları (arayüzden bağımsız).
// Seçim: { grupKimliği: [seçenekKimliği, ...] }. Aynı gruptaki seçenekler VEYA, gruplar kendi arasında VE ile bağlanır.
window.MATCH = (() => {
  const groups = window.GROUPS, countries = window.COUNTRIES;
  const groupOf = id => groups.find(g => g.id === id);
  const active = sel => groups.filter(g => sel[g.id]?.length);

  // 2 = sık görülür, 1 = ara sıra görülür, 0 = uymaz
  const level = (group, ids, code) => {
    const opts = group.opts.filter(o => ids.includes(o.id));
    if (opts.some(o => o.often.has(code))) return 2;
    return opts.some(o => o.rare.has(code)) ? 1 : 0;
  };
  // partial: listesi eksik gruplar. Diğerlerinde listede olmamak "yok" demektir.
  const hasData = (group, code) => !group.partial || group.opts.some(o => o.often.has(code) || o.rare.has(code));

  // hit: bütün gruplar sık; rare: hepsi uyuyor ama en az biri ara sıra; near: yalnız bir grup uymuyor
  const run = sel => {
    const act = active(sel), out = { hit: [], rare: [], near: [] };
    if (!act.length) return out;
    for (const c of countries) {
      const levels = act.map(g => level(g, sel[g.id], c.code)), misses = act.filter((_, i) => !levels[i]);
      if (!misses.length) (levels.includes(1) ? out.rare : out.hit).push(c);
      else if (misses.length === 1 && act.length > 1) out.near.push({ c, group: misses[0], unknown: !hasData(misses[0], c.code) });
    }
    return out;
  };

  // Bir seçenek tek başına, diğer grupların seçimiyle birlikte kaç ülke bırakır
  const count = (sel, group, optId) => {
    const r = run({ ...sel, [group.id]: [optId] });
    return r.hit.length + r.rare.length;
  };

  const toggle = (sel, groupId, optId) => {
    const cur = sel[groupId] || [];
    const next = cur.includes(optId) ? cur.filter(x => x !== optId) : [...cur, optId];
    const { [groupId]: _, ...rest } = sel;
    return next.length ? { ...rest, [groupId]: next } : rest;
  };

  // Kayıtlı seçimde artık olmayan kimlikleri ayıklar
  const clean = raw => Object.fromEntries(Object.entries(raw && typeof raw === 'object' ? raw : {})
    .map(([g, ids]) => [g, Array.isArray(ids) ? ids.filter(i => groupOf(g)?.opts.some(o => o.id === i)) : []])
    .filter(([, ids]) => ids.length));

  return { active, run, count, toggle, clean, level };
})();
