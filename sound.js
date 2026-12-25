// Phat giong thu san trong thu muc audio/ + tieng dong tu tao. Khong dung giong may.
const Sound = (() => {
  const el = new Audio(), urls = new Map(), miss = []; let turn = 0, ctx, end = () => {}, ready = false;
  const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  const get = f => {
    if (!urls.has(f)) urls.set(f, location.protocol === 'file:' ? Promise.resolve(f)
      : fetch(f).then(r => { if (!r.ok) throw new Error(f); return r.blob(); }).then(b => URL.createObjectURL(b)).catch(() => { urls.delete(f); return null; }));
    return urls.get(f);
  };
  // say(['vi', 'cau thoai'], ['en', 'cat.', .8]) doc lan luot; lan goi moi ngat lan cu.
  async function say(...parts) {
    const my = ++turn; end(); el.pause();
    parts = parts.flatMap(([l, t, r]) => [].concat(t).map((x, i, a) => [l, x, r, i < a.length - 1])); // cau ghep: nghi ngan giua cac manh
    const files = parts.map(([lang, text]) => LINES.file(lang, text)); files.forEach(get);
    for (let i = 0; i < parts.length; i++) {
      const url = await get(files[i]); if (my !== turn) return false;
      if (!url) { miss.push(parts[i][1]); continue; }
      await new Promise(done => {
        const t = setTimeout(done, 9000); end = () => { clearTimeout(t); done(); };
        el.onended = el.onerror = end; el.src = url; el.playbackRate = parts[i][2] || 1;
        el.play().catch(end);
      });
      if (my !== turn) return false;
      if (i < parts.length - 1) await new Promise(r => setTimeout(r, parts[i][3] ? 40 : 220));
    }
    return my === turn;
  }
  const stop = () => { turn++; end(); el.pause(); };
  function wake() { // cham dau tien: xin phep phat tieng (can cho iPad)
    if (!ready) { ready = true; el.src = SILENT; el.play().catch(() => {}); }
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); } catch (e) {}
  }
  function notes(list, type = 'sine') {
    if (!ctx) return;
    list.forEach(([f, at, len]) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
      o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.1, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + len);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len + .05);
    });
  }
  const load = (lang, t) => [].concat(t).forEach(x => get(LINES.file(lang, x)));
  return { say, stop, wake, miss, load,
    tap: () => notes([[520, 0, .1]]), good: () => notes([[523, 0, .15], [659, .1, .15], [784, .2, .3]]),
    soft: () => notes([[330, 0, .18], [294, .14, .25]]), win: () => notes([[523, 0, .2], [659, .15, .2], [784, .3, .2], [1047, .45, .5]], 'triangle') };
})();
