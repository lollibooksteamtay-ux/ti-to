// Bo nao: chon cau hoi, nho cho con hay sai, quyet dinh len level.
(function (root) {
  const GAP = [1, 1, 2, 4, 8, 16];
  const newState = () => ({
    v: 1, name: 'bé', minutes: 15, wins: 0, stickers: [], upgrades: 0, play: { day: '', sec: 0, extra: 0 },
    sub: { vi: { lvl: 1, round: 0, good: [], items: {} }, math: { lvl: 1, round: 0, good: [], items: {} }, en: { lvl: 1, round: 0, good: [], items: {} } }
  });
  const today = (d = new Date()) => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  const rec = (sub, id) => sub.items[id] || { box: 0, seen: 0, wrong: 0, due: 0 };

  // 5 cau: 3 cau on, 1 cau moi, cau cuoi de.
  function buildRound(sub, items, rnd = Math.random) {
    sub.round++;
    const pool = items.filter(i => i.level <= sub.lvl);
    const seen = pool.filter(i => rec(sub, i.id).seen).map(i => ({ i, r: rec(sub, i.id), x: rnd() }));
    const due = seen.slice().sort((a, b) => (a.r.due - b.r.due) || (a.r.box - b.r.box) || (a.x - b.x)).map(o => o.i);
    const fresh = pool.filter(i => i.level === sub.lvl && !rec(sub, i.id).seen);
    const review = due.slice(0, 3);
    const news = fresh.slice(0, review.length < 3 ? Math.max(1, 3 - review.length) : 1);
    const body = [];
    if (review[0]) body.push(review[0]);
    body.push(...news, ...review.slice(1));
    for (const i of due.slice(3)) if (body.length < 4) body.push(i);
    for (let k = 0; body.length < 4; k++) body.push(body[k]);
    const last = body[body.length - 1];
    const easy = seen.slice().sort((a, b) => b.r.box - a.r.box).map(o => o.i);
    const end = easy.find(i => !body.includes(i)) || easy.find(i => i !== last) || body.find(i => i !== last) || last;
    return body.slice(0, 4).concat(end);
  }

  function answer(sub, id, firstTry) {
    const r = Object.assign({}, rec(sub, id));
    r.seen++;
    if (firstTry) r.box = Math.min(5, r.box + 1);
    else { r.wrong++; r.box = Math.max(0, r.box - 2); }
    r.due = sub.round + GAP[r.box];
    sub.items[id] = r;
  }

  // Len level: gap het bai cua level + dung tu 4/5 trong 2 ngay khac nhau.
  function finishRound(sub, items, right, day, max) {
    const allSeen = items.filter(i => i.level === sub.lvl).every(i => rec(sub, i.id).seen);
    if (right >= 4 && allSeen && !sub.good.includes(day)) sub.good.push(day);
    if (sub.good.length >= 2 && sub.lvl < max) { sub.lvl++; sub.good = []; return true; }
    return false;
  }

  const choices = (sub, id) => { const b = rec(sub, id).box; return b === 0 ? 2 : b < 3 ? 3 : 4; };
  const trouble = (sub, items) => items.filter(i => { const r = rec(sub, i.id); return r.wrong && r.box < 3; })
    .sort((a, b) => rec(sub, a.id).box - rec(sub, b.id).box || rec(sub, b.id).wrong - rec(sub, a.id).wrong);

  const api = { newState, today, rec, buildRound, answer, finishRound, choices, trouble };
  if (typeof module !== 'undefined') module.exports = api; else root.ENGINE = api;
})(this);
