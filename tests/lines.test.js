const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const L = require('../lines.js'), D = require('../data.js'), root = path.join(__dirname, '..');
test('cau nao cung co file giong', () => {
  const thieu = L.all(D).filter(l => !fs.existsSync(path.join(root, l.file))).map(l => l.text);
  assert.deepEqual(thieu, []);
});
test('khong hai cau nao trung ten file', () => {
  const m = new Map(); for (const l of L.all(D)) { assert.ok(!m.has(l.file)); m.set(l.file, l.text); }
});
