const test = require('node:test'), assert = require('node:assert');
const E = require('../engine.js'), D = require('../data.js');
for (const k of ['vi', 'math', 'en']) {
  test(k + ': luot luon 5 cau, khong lap sat nhau, dung level', () => {
    const s = E.newState().sub[k];
    for (let n = 0; n < 60; n++) {
      if (n === 25) s.lvl = 2;
      const r = E.buildRound(s, D.ITEMS[k]);
      assert.equal(r.length, 5);
      r.forEach((i, x) => { assert.ok(i.level <= s.lvl); if (x) assert.notEqual(i.id, r[x - 1].id, 'lap o luot ' + n); });
      r.forEach(i => E.answer(s, i.id, Math.random() < .8));
    }
    assert.ok(D.ITEMS[k].every(i => E.rec(s, i.id).seen), 'gap het bai');
  });
  test(k + ': can 2 ngay khac nhau moi len level', () => {
    const s = E.newState().sub[k];
    const play = day => { const r = E.buildRound(s, D.ITEMS[k]); r.forEach(i => E.answer(s, i.id, true)); return E.finishRound(s, D.ITEMS[k], 5, day, 2); };
    for (let n = 0; n < 20; n++) assert.equal(play('d1'), false);
    assert.equal(play('d2'), true); assert.equal(s.lvl, 2);
  });
}
test('bai hay sai gap lai nhieu hon', () => {
  const s = E.newState().sub.vi, c = {};
  for (let n = 0; n < 60; n++) E.buildRound(s, D.ITEMS.vi).forEach(i => { c[i.ans] = (c[i.ans] || 0) + 1; E.answer(s, i.id, i.ans !== 'm'); });
  const others = Object.entries(c).filter(([k]) => k !== 'm').map(x => x[1]);
  assert.ok(c.m > others.reduce((a, b) => a + b) / others.length, JSON.stringify(c));
});
