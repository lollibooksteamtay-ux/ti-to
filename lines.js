// Tat ca cau thoai. App va cong cu thu giong dung chung file nay, nen khong cau nao bi thieu giong.
(function (root) {
  const SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
  // Cau lap khuon thi ghep tu manh ngan: "Day la chu" + "bo". Moi muc tra ve 1 cau hoac 1 day cau.
  const vi = {
    hello: () => 'Chào con! Mình là Tí Tơ. Hôm nay mình đi cứu bạn nào?', pick: () => 'Con chọn nhà nào?',
    friend: n => `Bạn ${n}.`, saved: () => 'Con đã cứu được nhiều bạn rồi!', first: () => 'Mình đi cứu bạn đầu tiên nhé!',
    sleep: () => 'Tí Tơ buồn ngủ rồi. Mai mình chơi tiếp nhé!',
    unit: s => s + '.', num: n => SO[n] + '.', right: () => 'Đúng rồi!',
    meet: s => ['Đây là chữ.', s + '.'], find: s => ['Con tìm chữ.', s + '.'], found: s => ['Đúng rồi!', s + '.'], blend: w => ['Mình ghép tiếng.', w + '.'],
    howMany: () => 'Có mấy cái? Con chạm vào để đếm nhé.', has: n => ['Đúng rồi!', SO[n] + '.'],
    more: () => 'Bên nào nhiều hơn?', less: () => 'Bên nào ít hơn?', countBoth: () => 'Con đếm từng bên nhé.',
    isMore: (b, a) => ['Đúng rồi!', SO[b] + '.', 'Nhiều hơn.', SO[a] + '.'], isLess: (a, b) => ['Đúng rồi!', SO[a] + '.', 'Ít hơn.', SO[b] + '.'],
    again: () => 'Thử lại nhé!', win: n => `Giỏi quá! Con cứu được bạn ${n} rồi!`, up: () => 'Tí Tơ có đồ mới! Mình học bài mới nhé!'
  };
  const en = { word: w => w + '.', where: w => `Where is the ${w}?`, yes: w => `Yes! ${w}!`, letter: l => l.toUpperCase() + '.', again: () => 'Try again!' };
  const file = (lang, text) => { let h = 5381; for (const c of text) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return `audio/${lang}-${h.toString(36)}.mp3`; };
  // Liet ke het cau can thu. slow = am/tu le, doc cham va ro hon.
  function all(D) {
    // am/tu le them truoc de giu ban doc cham
    const out = new Map(), add = (lang, t, slow) => [].concat(t).forEach(text => out.has(file(lang, text)) || out.set(file(lang, text), { file: file(lang, text), lang, text, slow: !!slow }));
    for (let n = 1; n <= 10; n++) add('vi', vi.num(n), 1);
    D.ITEMS.vi.forEach(i => (i.kind === 'letter' ? [i.say] : [i.sayA, i.sayB, i.ans]).forEach(x => add('vi', vi.unit(x), 1)));
    ['hello', 'pick', 'first', 'saved', 'sleep', 'howMany', 'more', 'less', 'countBoth', 'again', 'up'].forEach(k => add('vi', vi[k]()));
    D.FRIENDS.forEach(([, n]) => { add('vi', vi.friend(n)); add('vi', vi.win(n)); });
    D.ITEMS.vi.forEach(i => i.kind === 'letter' ? ['meet', 'find', 'found'].forEach(k => add('vi', vi[k](i.say))) : add('vi', vi.blend(i.ans)));
    add('vi', vi.has(1)); add('vi', vi.isMore(2, 1)); add('vi', vi.isLess(1, 2));
    add('en', en.again());
    D.ITEMS.en.forEach(i => { const w = i.word || i.ans; add('en', en.word(w), 1); if (i.word) add('en', en.letter(i.ans), 1); else { add('en', en.where(w)); add('en', en.yes(w)); } });
    return [...out.values()];
  }
  const api = { vi, en, file, all };
  if (typeof module !== 'undefined') module.exports = api; else root.LINES = api;
})(this);
