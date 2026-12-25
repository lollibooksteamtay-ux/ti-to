// Noi dung bai hoc. Them bai moi = them 1 dong vao day.
(function (root) {
  const L = (id, say) => ({ id: 'vi-' + id, kind: 'letter', level: 1, ans: id, say, label: 'Chữ ' + id });
  const B = (a, b, pic, sayA, sayB) => ({ id: 'vi-' + a + b, kind: 'blend', level: 2, parts: [a, b], ans: a + b, pic, sayA, sayB, label: 'Ghép ' + a + b });
  const C = (n) => ({ id: 'math-c' + n, kind: 'count', level: n <= 5 ? 1 : 2, ans: n, label: 'Đếm ' + n });
  const P = (w, pic) => ({ id: 'en-' + w, kind: 'pic', level: 1, ans: w, pic, label: 'Từ ' + w });
  const I = (w, pic) => ({ id: 'en-i-' + w, kind: 'initial', level: 2, ans: w[0], word: w, pic, label: 'Âm đầu ' + w });
  const ITEMS = {
    vi: [
      L('a', 'a'), L('o', 'o'), L('ơ', 'ơ'), L('b', 'bờ'), L('c', 'cờ'), L('m', 'mờ'), L('ô', 'ô'), L('ê', 'ê'),
      B('b', 'a', '👨', 'bờ', 'a'), B('c', 'a', '☕', 'cờ', 'a'), B('m', 'a', '👻', 'mờ', 'a'), B('b', 'ơ', '🥑', 'bờ', 'ơ'),
      B('m', 'ơ', '😴', 'mờ', 'ơ'), B('b', 'ê', '🐮', 'bờ', 'ê'), B('c', 'ô', '👩‍🏫', 'cờ', 'ô')
    ],
    math: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(C).concat([
      { id: 'math-more', kind: 'cmp', level: 2, ans: 'more', label: 'Nhiều hơn' },
      { id: 'math-less', kind: 'cmp', level: 2, ans: 'less', label: 'Ít hơn' }
    ]),
    en: [
      P('cat', '🐱'), P('dog', '🐶'), P('fish', '🐟'), P('ball', '⚽'), P('apple', '🍎'), P('car', '🚗'), P('sun', '☀️'), P('banana', '🍌'),
      I('ball', '⚽'), I('dog', '🐶'), I('fish', '🐟'), I('sun', '☀️'), I('moon', '🌙'), I('pig', '🐷'), I('hat', '🎩'), I('cat', '🐱')
    ]
  };
  const FRIENDS = [['🐰', 'thỏ'], ['🐥', 'gà con'], ['🐼', 'gấu trúc'], ['🐸', 'ếch'], ['🦊', 'cáo'], ['🐧', 'chim cánh cụt'], ['🐨', 'gấu túi'], ['🐵', 'khỉ'],
    ['🦁', 'sư tử'], ['🐘', 'voi'], ['🦒', 'hươu cao cổ'], ['🐢', 'rùa'], ['🦉', 'cú mèo'], ['🐹', 'chuột nhỏ'], ['🦔', 'nhím'], ['🐬', 'cá heo'],
    ['🦋', 'bướm'], ['🐞', 'bọ rùa'], ['🐙', 'bạch tuộc'], ['🦖', 'khủng long']];
  const api = { ITEMS, FRIENDS, THINGS: ['🍎', '⭐', '🚗', '🎈', '🐥', '🍓', '⚽', '🌸'], MAX_LEVEL: 2, GAPS: [4, 3, 1] };
  if (typeof module !== 'undefined') module.exports = api; else root.DATA = api;
})(this);
