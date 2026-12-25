// Giong doc co san tren may + tieng dong tu tao, khong can file am thanh.
const Sound = (() => {
  const synth = window.speechSynthesis; let voices = [], turn = 0, ctx;
  const load = () => { voices = synth ? synth.getVoices() : []; };
  if (synth) { load(); synth.addEventListener && synth.addEventListener('voiceschanged', load); }
  const pick = lang => {
    const m = voices.filter(v => v.lang.replace('_', '-').toLowerCase().startsWith(lang));
    return m.find(v => /natural|google|premium|enhanced/i.test(v.name)) || m[0];
  };
  const one = (text, lang, rate, my) => new Promise(done => {
    if (!synth || my !== turn) return done();
    const u = new SpeechSynthesisUtterance(text), v = pick(lang);
    u.lang = lang === 'vi' ? 'vi-VN' : 'en-US'; if (v) u.voice = v; u.rate = rate; u.pitch = 1.1;
    const t = setTimeout(done, 1500 + text.length * 160);
    u.onend = u.onerror = () => { clearTimeout(t); done(); };
    synth.speak(u);
  });
  // say(['vi','Xin chao'], ['en','cat', .7]) doc lan luot; lan goi moi se ngat lan cu.
  async function say(...parts) {
    const my = ++turn; if (synth) synth.cancel();
    for (const [lang, text, rate] of parts) { if (my !== turn) return false; await one(text, lang, rate || .85, my); }
    return my === turn;
  }
  const stop = () => { turn++; if (synth) synth.cancel(); };
  function wake() { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); } catch (e) {} }
  function notes(list, type = 'sine') {
    if (!ctx) return;
    list.forEach(([f, at, len]) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
      o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.16, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + len);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len + .05);
    });
  }
  return { say, stop, wake, has: l => !!pick(l),
    tap: () => notes([[520, 0, .1]]), good: () => notes([[523, 0, .15], [659, .1, .15], [784, .2, .3]]),
    soft: () => notes([[330, 0, .18], [294, .14, .25]]), win: () => notes([[523, 0, .2], [659, .15, .2], [784, .3, .2], [1047, .45, .5]], 'triangle') };
})();
