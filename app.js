(() => {
  const E = ENGINE, D = DATA, app = document.getElementById('app'), KEY = 'tito-v1';
  let S = E.newState();
  try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.v === 1) S = Object.assign(S, o); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const SUBS = { vi: 'Tiếng Việt', math: 'Toán', en: 'Tiếng Anh' };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const $ = s => app.querySelector(s), $$ = s => [...app.querySelectorAll(s)];
  const V = (t, r) => ['vi', t, r], N = (t, r) => ['en', t, r || .75];
  let screen = 0; // tang moi lan doi man hinh, de viec cu tu dung
  const show = (cls, html) => { screen++; Sound.stop(); app.className = cls; app.innerHTML = html; app.scrollTop = 0; return screen; };
  const on = (sel, fn) => $$(sel).forEach(el => el.addEventListener('click', () => { Sound.wake(); fn(el); }));

  const ICON = {
    home: '<svg viewBox="0 0 48 48"><path d="M8 23 24 9l16 14v16H29V28H19v11H8z"/></svg>',
    ear: '<svg viewBox="0 0 48 48"><path d="M8 18h8l11-9v30l-11-9H8z"/><path d="M33 17q6 7 0 14M38 11q11 13 0 26" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',
    go: '<svg viewBox="0 0 48 48"><path d="M15 8 38 24 15 40z"/></svg>'
  };

  /* ---------- Gio choi ---------- */
  const playDay = () => { if (S.play.day !== E.today()) S.play = { day: E.today(), sec: 0, extra: 0 }; return S.play; };
  const timeUp = () => { const p = playDay(); return p.sec >= S.minutes * 60 + p.extra; };
  setInterval(() => { if (!document.hidden && /game|learn/.test(app.className)) { playDay().sec += 5; save(); } }, 5000);

  /* ---------- Man hinh ---------- */
  function start() {
    show('start', `<button class="startBtn" aria-label="Bắt đầu chơi"><span class="thread"></span>${hero('happy', S.upgrades)}<h1>Tí Tơ <br>và ${esc(S.name)}</h1><span class="round go">${ICON.go}</span></button>`);
    on('.startBtn', () => { home(true); });
  }

  const house = {
    vi: '<svg viewBox="0 0 240 260" preserveAspectRatio="none"><path d="M0 60 120 0l120 60v200H0z" fill="#EE6C4D"/><path d="M0 60 120 0l120 60z" fill="#C94F33"/></svg>',
    math: '<svg viewBox="0 0 240 260" preserveAspectRatio="none"><path d="M0 40h40V10h40v30h80V10h40v30h40v220H0z" fill="#F4B92E"/><path d="M0 40h240v18H0z" fill="#D2951A"/></svg>',
    en: '<svg viewBox="0 0 240 260" preserveAspectRatio="none"><path d="M0 70Q120-60 240 70v190H0z" fill="#3E7CB1"/><path d="M0 70Q120-60 240 70z" fill="#2C5F8C"/></svg>'
  };
  const face = { vi: '<b>a b</b>', math: '<b>1 2 3</b>', en: '<b class="pic">🐱 🍎</b>' };

  function home(hello) {
    if (timeUp()) return sleep();
    show('home', `<header><button class="round album" aria-label="Album">${S.stickers.length ? S.stickers[S.stickers.length - 1] : '⭐'}<i>${S.stickers.length}</i></button>
      <div class="hang"><span class="thread"></span>${hero('idle', S.upgrades)}</div>
      <button class="parent">Bố mẹ</button></header>
      <nav>${Object.keys(SUBS).map(k => `<button class="house ${k}" data-k="${k}">${house[k]}<span class="win">${face[k]}</span><span class="name">${SUBS[k]}</span><span class="lamps" aria-label="Level ${S.sub[k].lvl}">${[1, 2].map(n => `<i class="${n <= S.sub[k].lvl ? 'on' : ''}"></i>`).join('')}</span></button>`).join('')}</nav>
      ${Sound.has('vi') ? '' : '<p class="warn">Máy này chưa có giọng đọc tiếng Việt. Bấm "Bố mẹ" để xem cách thêm.</p>'}`);
    on('.house', el => round(el.dataset.k)); on('.album', album); on('.parent', gate);
    Sound.say(V(hello ? `Chào ${S.name}! Mình là Tí Tơ. Hôm nay mình đi cứu bạn nào?` : `${S.name} chọn nhà nào?`));
  }

  function album() {
    show('albumS', `<header><button class="round homeB" aria-label="Về nhà">${ICON.home}</button><h2>Các bạn ${esc(S.name)} đã cứu</h2></header>
      <div class="grid">${D.FRIENDS.map(([p, n]) => S.stickers.includes(p) ? `<button class="stk" data-n="${n}" aria-label="${n}">${p}</button>` : '<span class="stk empty"></span>').join('')}</div>`);
    on('.homeB', () => home()); on('.stk[data-n]', el => Sound.say(V('Bạn ' + el.dataset.n)));
    Sound.say(V(S.stickers.length ? `${S.name} đã cứu được ${S.stickers.length} bạn!` : 'Mình đi cứu bạn đầu tiên nhé!'));
  }

  function sleep() {
    show('sleep', `<div class="hang"><span class="thread"></span>${hero('sleep', S.upgrades)}</div><h2>Tí Tơ đi ngủ rồi</h2><button class="parent">Bố mẹ</button>`);
    on('.parent', gate);
    Sound.say(V(`Tí Tơ buồn ngủ rồi. Mai mình chơi tiếp nhé ${S.name}!`, .8));
  }

  /* ---------- Mot luot 5 cau ---------- */
  async function round(k) {
    if (timeUp()) return sleep();
    const sub = S.sub[k], list = E.buildRound(sub, D.ITEMS[k]);
    const fr = D.FRIENDS.find(f => !S.stickers.includes(f[0])) || D.FRIENDS[Math.random() * D.FRIENDS.length | 0];
    let right = 0;
    for (let i = 0; i < 5; i++) {
      const it = list[i];
      if (!E.rec(sub, it.id).seen && !(await learn(it))) return;
      const first = await ask(k, it, i, fr);
      if (first === null) return;
      if (first) right++;
      E.answer(sub, it.id, first); save();
    }
    S.wins++; if (!S.stickers.includes(fr[0])) S.stickers.push(fr[0]);
    const up = E.finishRound(sub, D.ITEMS[k], right, E.today(), D.MAX_LEVEL);
    if (up) S.upgrades = Math.min(3, S.upgrades + 1);
    save(); reward(k, fr, up);
  }

  // The lam quen: chi hien voi bai con chua gap.
  function learn(it) {
    if (it.kind === 'count' || it.kind === 'cmp') return Promise.resolve(true);
    const big = { letter: `<b class="glyph">${it.ans}</b>`, blend: `<span class="pic">${it.pic}</span><b class="glyph">${it.ans}</b>`,
      pic: `<span class="pic">${it.pic}</span><b class="glyph">${it.ans}</b>`, initial: `<span class="pic">${it.pic}</span><b class="glyph"><u>${it.ans}</u>${(it.word || '').slice(1)}</b>` }[it.kind];
    const line = { letter: () => [V('Đây là chữ'), V(it.say, .7)], blend: () => [V(it.sayA, .7), V(it.sayB, .7), V(it.ans, .7)],
      pic: () => [N(it.ans), N(it.ans, .6)], initial: () => [N(it.ans.toUpperCase()), N(it.word)] }[it.kind];
    return new Promise(done => {
      const me = show('learn', `<header><button class="round homeB" aria-label="Về nhà">${ICON.home}</button></header>
        <button class="card" aria-label="Nghe lại">${big}</button><button class="round go" aria-label="Tiếp">${ICON.go}</button>`);
      on('.homeB', () => { done(false); home(); });
      on('.card', () => Sound.say(...line())); on('.go', () => { if (me === screen) done(true); });
      Sound.say(...line());
    });
  }

  const dots = (n, t) => { let h = ''; for (let i = 0; i < n; i += 5) h += `<span class="row">${Array(Math.min(5, n - i)).fill(`<i>${t}</i>`).join('')}</span>`; return h; };
  const near = (n, c, lo, hi) => { const all = []; for (let x = lo; x <= hi; x++) if (x !== n) all.push(x); return shuffle(all).sort((a, b) => Math.abs(a - n) - Math.abs(b - n)).slice(0, c - 1); };
  const others = (k, it, c, key) => shuffle([...new Set(D.ITEMS[k].filter(x => x.kind === it.kind && x[key] !== it[key]).map(x => x[key]))]).slice(0, c - 1);

  // Moi loai cau: {scene, opts, seq (dap an lan luot), prompt, slow, done}
  function make(k, it, c) {
    const thing = D.THINGS[Math.random() * D.THINGS.length | 0];
    if (it.kind === 'letter') return { scene: Sound.has('vi') ? '' : `<b class="glyph">${it.ans}</b>`, opts: shuffle([it.ans, ...others(k, it, c, 'ans')]).map(v => ({ v, h: v })), seq: [it.ans],
      prompt: [V(`${S.name} tìm chữ`), V(it.say, .7)], slow: [V(it.say, .55)], done: [V('Đúng rồi! Chữ ' + it.say)] };
    if (it.kind === 'blend') {
      const extra = shuffle(['a', 'o', 'ơ', 'b', 'c', 'm', 'ô', 'ê'].filter(x => !it.parts.includes(x))).slice(0, c - 1);
      return { scene: `<span class="pic">${it.pic}</span><span class="slots"><i></i><i></i></span>`, opts: shuffle([...it.parts, ...extra]).map(v => ({ v, h: v })), seq: it.parts,
        prompt: [V('Mình ghép tiếng'), V(it.ans, .7)], slow: [V(it.sayA, .55), V(it.sayB, .55), V(it.ans, .6)], done: [V(it.sayA, .7), V(it.sayB, .7), V(it.ans, .7)] };
    }
    if (it.kind === 'count') return { scene: `<span class="things">${dots(it.ans, thing)}</span>`, opts: shuffle([it.ans, ...near(it.ans, c, 1, it.ans <= 5 ? 5 : 10)]).map(v => ({ v, h: v })), seq: [it.ans],
      prompt: [V('Có mấy cái? Con chạm vào để đếm nhé')], slow: [V(Array.from({ length: it.ans }, (_, i) => i + 1).join(', '), .7)], done: [V(`Đúng rồi! Có ${it.ans}`)] };
    if (it.kind === 'cmp') {
      const gap = c === 2 ? 4 : c === 3 ? 3 : 1, a = 1 + (Math.random() * (10 - gap) | 0), b = a + gap, hi = it.ans === 'more';
      return { scene: '', wide: true, opts: shuffle([a, b]).map(n => ({ v: n, h: `<span class="things">${dots(n, thing)}</span>` })), seq: [hi ? b : a],
        prompt: [V(hi ? 'Bên nào nhiều hơn?' : 'Bên nào ít hơn?')], slow: [V(`Bên này có ${a}, bên kia có ${b}. Bên nào ${hi ? 'nhiều' : 'ít'} hơn?`, .75)], done: [V(`Đúng rồi! ${b} nhiều hơn ${a}`)] };
    }
    if (it.kind === 'pic') { const pic = w => D.ITEMS.en.find(x => x.ans === w && x.kind === 'pic').pic;
      return { scene: Sound.has('en') ? '' : `<b class="glyph">${it.ans}</b>`, opts: shuffle([it.ans, ...others(k, it, c, 'ans')]).map(v => ({ v, h: `<span class="pic">${pic(v)}</span>` })), seq: [it.ans],
        prompt: [N(`Where is the ${it.ans}?`), N(it.ans)], slow: [N(it.ans, .5)], done: [N(`Yes! ${it.ans}!`)], word: it.ans }; }
    return { scene: `<span class="pic">${it.pic}</span><span class="slots"><i></i><b class="glyph">${it.word.slice(1)}</b></span>`, opts: shuffle([it.ans, ...others(k, it, c, 'ans')]).map(v => ({ v, h: v })), seq: [it.ans],
      prompt: [N(it.word), N(it.word, .6)], slow: [N(it.ans.toUpperCase(), .6), N(it.word, .5)], done: [N(it.ans.toUpperCase()), N(it.word)] };
  }

  // Tra ve true (dung ngay lan dau), false (can giup), null (thoat).
  function ask(k, it, i, fr) {
    return new Promise(done => {
      const q = make(k, it, E.choices(S.sub[k], it.id)); let step = 0, miss = 0, busy = false;
      const me = show('game ' + k, `<header><button class="round homeB" aria-label="Về nhà">${ICON.home}</button>
        <div class="bridge" style="--p:${i}"><span class="line"></span>${[0, 1, 2, 3, 4].map(n => `<i class="${n < i ? 'on' : ''}"></i>`).join('')}<span class="walker">${hero('idle', S.upgrades)}</span><span class="friend">${fr[0]}</span></div></header>
        <section class="scene"><button class="round ear" aria-label="Nghe lại">${ICON.ear}</button>${q.scene}</section>
        <section class="opts ${q.wide ? 'wide' : ''}">${q.opts.map((o, n) => `<button class="opt" data-n="${n}">${o.h}</button>`).join('')}</section>`);
      const mood = m => { $('.walker').innerHTML = hero(m, S.upgrades); };
      on('.homeB', () => { done(null); home(); });
      on('.ear', () => Sound.say(...(miss ? q.slow : q.prompt)));
      let n = 0;
      $$('.scene .things i').forEach(el => el.addEventListener('click', () => { if (el.classList.contains('hit')) return; el.classList.add('hit'); Sound.wake(); Sound.say(V(String(++n))); }));
      on('.opt', async el => {
        if (busy || el.classList.contains('gone')) return;
        const val = q.opts[el.dataset.n].v;
        if (val !== q.seq[step]) {
          miss++; Sound.soft(); mood('think'); el.classList.add('shake');
          if (!q.seq.includes(val)) el.classList.add('gone'); else setTimeout(() => el.classList.remove('shake'), 500);
          if (miss >= 2 || q.wide) { // giup: bot dap an, chi cho dung
            $$('.opt').forEach(o => { const v = q.opts[o.dataset.n].v; if (!q.seq.includes(v)) o.classList.add('gone'); if (v === q.seq[step]) o.classList.add('hint'); });
          }
          Sound.say(k === 'en' ? N('Try again!') : V('Thử lại nhé'), ...q.slow);
          return;
        }
        const slot = $$('.slots i')[step]; if (slot) { slot.textContent = val; slot.classList.add('on'); }
        el.classList.remove('hint'); el.classList.add(slot ? 'used' : 'yes'); step++;
        if (step < q.seq.length) { Sound.tap(); if (it.kind === 'blend') Sound.say(V(it.sayA, .7)); if (miss >= 2) $$('.opt').forEach(o => q.opts[o.dataset.n].v === q.seq[step] && o.classList.add('hint')); return; }
        busy = true; Sound.good(); mood('happy');
        if (q.word) el.insertAdjacentHTML('beforeend', `<em>${q.word}</em>`);
        $('.bridge').style.setProperty('--p', i + 1); $$('.bridge > i')[i].classList.add('on');
        await Promise.all([Sound.say(...q.done), wait(1300)]);
        if (me === screen) done(miss === 0);
      });
      Sound.say(...q.prompt);
    });
  }

  function reward(k, fr, up) {
    show('reward', `<div class="stage"><span class="big">${fr[0]}</span>${hero('happy', S.upgrades)}</div><h2>${up ? 'Tí Tơ có đồ mới!' : `${esc(S.name[0].toUpperCase() + S.name.slice(1))} cứu được bạn ${fr[1]}!`}</h2>
      <div class="acts"><button class="round homeB" aria-label="Về nhà">${ICON.home}</button><button class="round go" aria-label="Chơi tiếp">${ICON.go}</button></div>`);
    Sound.win(); on('.homeB', () => home()); on('.go', () => round(k));
    setTimeout(() => app.className === 'reward' && Sound.say(V(`Giỏi quá! ${S.name} cứu được bạn ${fr[1]} rồi!`), ...(up ? [V('Tí Tơ có đồ mới! Mình lên level mới nhé!')] : [])), 700);
  }

  /* ---------- Bo me ---------- */
  function gate() {
    const a = 6 + (Math.random() * 4 | 0), b = 6 + (Math.random() * 4 | 0); let v = '';
    show('gate', `<h2>Dành cho bố mẹ</h2><p>${a} × ${b} = <output>?</output></p><div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => `<button data-n="${n}">${n}</button>`).join('')}</div><button class="text back">Quay lại</button>`);
    on('.back', () => home());
    on('.pad button', el => { v += el.dataset.n; $('output').textContent = v; if (v.length >= 2) { if (+v === a * b) parent(); else { v = ''; setTimeout(() => { const o = $('output'); if (o && !v) o.textContent = '?'; }, 500); } } });
  }

  function parent() {
    const used = Math.round(playDay().sec / 60);
    show('parentS', `<header><h2>Góc bố mẹ</h2><button class="text back">Xong</button></header>
      <section><label>Tên con (app đọc đúng như chữ anh chị gõ)<input id="nm" maxlength="20" value="${esc(S.name)}"></label><button class="text tryName">Nghe thử</button></section>
      <section><label>Thời gian chơi mỗi ngày<select id="mn">${[10, 15, 20, 30].map(m => `<option ${m === S.minutes ? 'selected' : ''} value="${m}">${m} phút</option>`).join('')}</select></label>
        <p>Hôm nay con đã chơi ${used} phút.</p><button class="text more">Cho thêm 5 phút hôm nay</button></section>
      ${Object.keys(SUBS).map(k => { const s = S.sub[k], t = E.trouble(s, D.ITEMS[k]), seen = D.ITEMS[k].filter(i => i.level === s.lvl && E.rec(s, i.id).seen).length, all = D.ITEMS[k].filter(i => i.level === s.lvl).length;
        return `<section><h3>${SUBS[k]}</h3><label>Level<select class="lv" data-k="${k}">${[1, 2].map(n => `<option ${n === s.lvl ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
          <p>Đã gặp ${seen}/${all} bài của level này. ${s.lvl < D.MAX_LEVEL ? `Ngày đạt để lên level: ${s.good.length}/2.` : 'Đây là level cao nhất của bản chơi thử.'}</p>
          <p>${t.length ? 'Con đang vướng: <b>' + t.slice(0, 5).map(i => esc(i.label)).join(', ') + '</b>' : 'Chưa thấy chỗ nào con vướng.'}</p></section>`; }).join('')}
      <section><h3>Giọng đọc</h3><p>Tiếng Việt: <b>${Sound.has('vi') ? 'có' : 'chưa có'}</b>. Tiếng Anh: <b>${Sound.has('en') ? 'có' : 'chưa có'}</b>.</p>
        ${Sound.has('vi') ? '' : '<p>Android: Cài đặt, tìm "Chuyển văn bản thành giọng nói", tải tiếng Việt. iPad: Cài đặt, Trợ năng, Nội dung được đọc, Giọng nói, tải tiếng Việt. Máy tính: mở bằng Microsoft Edge khi có mạng.</p>'}</section>
      <section><button class="text danger reset">Xóa hết tiến độ</button></section>`);
    $('#nm').addEventListener('change', e => { S.name = e.target.value.trim() || 'bé'; document.title = 'Tí Tơ và ' + S.name; save(); });
    $('#mn').addEventListener('change', e => { S.minutes = +e.target.value; save(); });
    $$('.lv').forEach(el => el.addEventListener('change', () => { const s = S.sub[el.dataset.k]; s.lvl = +el.value; s.good = []; save(); parent(); }));
    on('.tryName', () => Sound.say(V(`Chào ${$('#nm').value}!`)));
    on('.more', el => { const p = playDay(); p.extra = Math.max(0, p.sec - S.minutes * 60) + 300; save(); el.textContent = 'Đã thêm 5 phút'; });
    on('.back', () => home());
    on('.reset', el => { if (el.dataset.sure) { const n = S.name, m = S.minutes; S = E.newState(); S.name = n; S.minutes = m; save(); parent(); } else { el.dataset.sure = 1; el.textContent = 'Bấm lần nữa để xóa, không lấy lại được'; } });
  }

  document.title = 'Tí Tơ và ' + S.name;
  start();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
