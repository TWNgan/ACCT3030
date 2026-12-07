/* ACCT3030 Final Exam 溫習站 — vanilla JS, no build step. Content comes from data.js (window.DATA). */
(() => {
  'use strict';

  const D = window.DATA;
  const app = document.getElementById('app');
  const EXAM = new Date(D.meta.exam);
  const T = Object.fromEntries(D.topics.map(t => [t.id, t]));
  const TOPIC_IDS = D.topics.map(t => t.id);
  const LETTERS = 'ABCD';

  // ---------- storage ----------
  const NS = 'acct3030-final:';
  const store = {
    get(k, d) {
      try { const v = JSON.parse(localStorage.getItem(NS + k)); return v == null ? d : v; } catch (e) { return d; }
    },
    set(k, v) { try { localStorage.setItem(NS + k, JSON.stringify(v)); } catch (e) { /* storage full / disabled */ } },
  };

  // ---------- helpers ----------
  const now = () => Date.now();
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const stripTags = s => String(s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => el.classList.remove('show'), 1800);
  }
  function fmtDur(ms) {
    if (ms <= 0) return '0 分鐘';
    const m = Math.round(ms / 60000);
    if (m < 60) return `${m} 分鐘`;
    const hrs = Math.floor(m / 60);
    if (hrs < 48) return `${hrs} 小時 ${m % 60} 分`;
    return `${Math.round(hrs / 24)} 日`;
  }
  function fmtClock(sec) {
    sec = Math.max(0, Math.round(sec));
    return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
  }
  const topicDot = id => `<span class="dot" style="background:${T[id].color}"></span>`;
  const topicTag = id => `<span class="tag">${topicDot(id)} ${esc(T[id].short)}</span>`;
  const starStr = n => (n ? `<span class="stars">${'★'.repeat(n)}</span>` : '');

  // timers + keyboard owned by the current view
  let timers = [];
  let keyHandler = null;
  function clearView() {
    timers.forEach(clearInterval);
    timers = [];
    keyHandler = null;
  }
  document.addEventListener('keydown', e => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (keyHandler) keyHandler(e);
  });

  // ---------- progress model ----------
  // Leitner boxes, compressed for a 1-day horizon (Cepeda 2008: best gap ≈ 10–20% of the time left).
  const INTERVALS = [0, 60e3, 10 * 60e3, 60 * 60e3, 5 * 3600e3, 20 * 3600e3];
  const IV_LABEL = ['—', '1 分鐘', '10 分鐘', '1 小時', '5 小時', '聽日'];
  const cardState = () => store.get('cards', {});
  function nextCardState(c, rating) {
    c = Object.assign({ box: 0, due: 0, seen: 0, lapses: 0 }, c || {});
    if (rating === 1) { c.box = 1; c.lapses += 1; }
    else if (rating === 2) c.box = Math.max(1, c.box);
    else if (rating === 3) c.box = Math.min(5, c.box + 1);
    else c.box = Math.min(5, c.box + 2);
    let iv = INTERVALS[c.box];
    if (rating === 2) iv = Math.max(60e3, iv / 2);
    c.seen += 1;
    c.due = now() + iv;
    c.last = now();
    return c;
  }
  function intervalLabel(c, rating) {
    const n = nextCardState(c, rating);
    const iv = n.due - now();
    if (rating === 2 && n.box > 1) return `~${fmtDur(iv)}`;
    return IV_LABEL[n.box];
  }
  const qState = () => store.get('mcq', {});
  function recordAnswer(id, ok) {
    const st = qState();
    const s = st[id] || { n: 0, c: 0 };
    s.n += 1;
    if (ok) s.c += 1;
    s.last = ok;
    s.at = now();
    st[id] = s;
    store.set('mcq', st);
  }
  function topicStats(tid) {
    const cs = cardState();
    const cards = D.cards.filter(c => c.topic === tid);
    const mastered = cards.filter(c => (cs[c.id] && cs[c.id].box >= 4)).length;
    const seenCards = cards.filter(c => cs[c.id]).length;
    const qs = qState();
    const mcq = D.mcq.filter(q => q.topic === tid);
    const tried = mcq.filter(q => qs[q.id]);
    const lastOk = tried.filter(q => qs[q.id].last).length;
    const conf = store.get('conf', {});
    const secs = T[tid].toc.filter(x => x.level === 2 && !x.meta);
    const marked = secs.filter(s => conf[s.id]).length;
    const known = secs.filter(s => conf[s.id] === 3).length;
    const shortDone = D.short.filter(s => s.topic === tid && store.get('short', {})[s.id]).length;
    return {
      cards: cards.length, mastered, seenCards,
      mcq: mcq.length, tried: tried.length, lastOk,
      acc: tried.length ? lastOk / tried.length : null,
      secs: secs.length, marked, known,
      short: D.short.filter(s => s.topic === tid).length, shortDone,
    };
  }
  function dueCards(topics) {
    const cs = cardState();
    const t = now();
    return D.cards.filter(c => topics.includes(c.topic) && cs[c.id] && cs[c.id].due <= t);
  }

  // ---------- header countdown + search ----------
  function tickCountdown() {
    const el = document.getElementById('countdown');
    const ms = EXAM - now();
    el.textContent = ms > 0 ? `⏳ 距離 Final ${fmtDur(ms)}` : (ms > -120 * 60e3 ? '📝 考緊試！加油' : '✅ Final 已完');
  }
  tickCountdown();
  setInterval(tickCountdown, 30000);
  document.getElementById('searchForm').addEventListener('submit', e => {
    e.preventDefault();
    const q = document.getElementById('searchInput').value.trim();
    if (q) location.hash = '#/search/' + encodeURIComponent(q);
  });

  // ---------- router ----------
  const routes = { '': home, home, sprint, notes, cards, quiz, short, mock, cheatsheet, method, strategy, search };
  function route() {
    clearView();
    const parts = location.hash.replace(/^#\/?/, '').split('/').map(p => { try { return decodeURIComponent(p); } catch (e) { return p; } });
    const name = routes[parts[0]] ? parts[0] : '';
    $$('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === (name || 'home')));
    app.innerHTML = '';
    routes[name](parts.slice(1));
    if (!(name === 'notes' && parts[2])) window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  // =====================================================================
  // HOME
  // =====================================================================
  const PLAN = [
    { id: 'p1', when: '週日 21:00–21:20', title: 'Pretest 18 題', what: '未讀書先試做跨 7 個模組（pretesting effect）。睇結果知道邊個 topic 最弱。', link: '#/quiz/pretest' },
    { id: 'p2', when: '週日 21:20–23:15', title: 'Round 1：Topics 1–2（Cash + Inventories）', what: '順序 Cash & Receivables → Inventories。每節完即撳 😵/🤔/😎；讀完即做新閃卡 + 15 題 MC。', link: '#/notes/cash' },
    { id: 'p3', when: '週日 23:15–23:40', title: '瞓前：到期閃卡 + 😵 節數', what: '用 Recall mode 重溫標咗 😵 嘅節，然後瞓 ≥ 7 小時鞏固記憶。', link: '#/cards' },
    { id: 'p4', when: '週一 09:00–12:30', title: 'Round 2：Topics 3–4（PPE + Intangibles）', what: '讀 PPE & Impairments（IAS 16/23/36）同 Intangible Assets（IAS 38 + BrightLife / Goodwill 個案），配合新閃卡 + MC。', link: '#/notes/ppe' },
    { id: 'p5', when: '週一 13:30–16:30', title: 'Round 3：Topics 5–6 + Ratios', what: '讀 Liabilities（IAS 37 個案 + 環境負債 PV）、Equities（ROE/Payout/BVPS 三大個案）同 Financial Ratios 總表。', link: '#/notes/liab' },
    { id: 'p6', when: '週一 16:30–18:30', title: '混合練習 + Section B 個案特訓', what: '到期閃卡 → Mixed MC 25 題 ×2（interleaving）→ Section B 逐步顯示 4–5 題。', link: '#/quiz/mixed' },
    { id: 'p7', when: '週一 19:30–21:30', title: 'Round 4：完整模擬考（120 分鐘）', what: '配雙面 A4 cheat sheet，計時做 50 MC + 4 短答題。之後檢討錯題 + Weak spots，23:30 前瞓覺。', link: '#/mock' },
    { id: 'p8', when: '週二 考前 1 小時', title: '最後檢查 + 出發考試 📝', what: '只溫到期閃卡 + 掃一次 cheat sheet 位置。帶齊：pencil + eraser、pen、計數機、學生證、雙面 A4 cheat sheet。', link: '#/strategy' },
  ];
  function planWindow(p) {
    // parse "週日/週一/週二 HH:MM–HH:MM" relative to exam date (Tue 8 Dec)
    const m = p.when.match(/週(日|一|二)\s+(\d\d):(\d\d)–(\d\d):(\d\d)/);
    if (!m) return null;
    const day = m[1] === '日' ? -2 : (m[1] === '一' ? -1 : 0);
    const base = new Date(EXAM);
    const mk = (hh, mm) => { const d = new Date(base); d.setDate(d.getDate() + day); d.setHours(+hh, +mm, 0, 0); return d.getTime(); };
    return [mk(m[2], m[3]), mk(m[4], m[5])];
  }
  function nextAction() {
    const pre = store.get('pretest', null);
    if (!pre) return { title: '先做 18 題 Pretest（10–15 分鐘）', why: '未讀書先試答，就算答錯都會令之後讀書記得更牢（pretesting effect），亦會話你知邊個 topic 最弱。', href: '#/quiz/pretest', label: '開始 Pretest' };
    if (Object.keys(pre.by || {}).length < 4) return { title: '重做 Pretest：而家全部 7 個模組都有題目', why: '重做一次跨 7 個模組嘅 18 題，先知道真正邊度最弱。', href: '#/quiz/pretest', label: '重做 Pretest' };
    const due = dueCards(TOPIC_IDS).length;
    if (due >= 5) return { title: `溫 ${due} 張到期閃卡`, why: '佢哋啱啱到咗最佳重溫時間——依家答一次，記憶最牢（spacing + retrieval）。', href: '#/cards/start/all', label: '開始閃卡' };
    for (const t of D.topics) {
      const st = topicStats(t.id);
      if (st.marked < st.secs) return { title: `讀「${t.short}」筆記（${st.marked}/${st.secs} 節已標記）`, why: '每讀完一節，閂埋眼講一次重點再撳 😵/🤔/😎——咁就係 retrieval practice，唔係單純重讀。', href: `#/notes/${t.id}`, label: '去讀筆記' };
      if (st.cards && st.seenCards < st.cards) return { title: `做「${t.short}」新閃卡（${st.cards - st.seenCards} 張未見過）`, why: '讀完即刻自我測驗，比再讀一次有效得多（Roediger & Karpicke 2006）。', href: `#/cards/start/${t.id}`, label: '開始閃卡' };
    }
    if (!store.get('mocks', []).length) return { title: '做一次 120 分鐘完整模擬考', why: '用真考格式（50 MC + 4 短答題）+ 你嘅雙面 A4 cheat sheet 練習，順便熟習每個區域喺邊。', href: '#/mock', label: '開始模擬考' };
    return { title: 'Weak spots：重做錯過嘅題目', why: '集中火力喺答錯過嘅題目，配合即時 feedback 修正錯誤概念。', href: '#/quiz/weak', label: '開始' };
  }
  function home() {
    const ms = EXAM - now();
    const na = nextAction();
    const done = store.get('plan', {});
    const tNow = now();
    const planHtml = PLAN.map(p => {
      const w = planWindow(p);
      const isNow = w && tNow >= w[0] && tNow < w[1];
      return `<div class="plan-item ${isNow ? 'now' : ''} ${done[p.id] ? 'done' : ''}">
        <input type="checkbox" data-plan="${p.id}" ${done[p.id] ? 'checked' : ''} aria-label="完成">
        <div class="plan-time">${esc(p.when)}${isNow ? '<br><span style="color:var(--brand)">● 依家</span>' : ''}</div>
        <div class="plan-what"><b><a href="${p.link}">${esc(p.title)}</a></b><span class="small">${esc(p.what)}</span></div>
      </div>`;
    }).join('');
    const topicCards = D.topics.map(t => {
      const s = topicStats(t.id);
      return `<div class="panel topic-card" style="--c:${t.color}">
        <h3>${esc(t.title)}</h3>
        <div class="small muted">${esc(t.blurb || '')}</div>
        <div class="metrics">
          <div>筆記標記<b>${s.marked}/${s.secs}</b><div class="bar"><i style="width:${pct(s.marked, s.secs)}%;background:${t.color}"></i></div></div>
          <div>閃卡熟練<b>${s.mastered}/${s.cards}</b><div class="bar"><i style="width:${pct(s.mastered, s.cards)}%;background:${t.color}"></i></div></div>
          <div>MC 最近答啱<b>${s.tried ? `${s.lastOk}/${s.tried}` : '—'}</b><div class="bar"><i style="width:${s.tried ? pct(s.lastOk, s.tried) : 0}%;background:${t.color}"></i></div></div>
        </div>
        <div class="row">
          <a class="btn small" href="#/notes/${t.id}">📘 筆記</a>
          <a class="btn small" href="#/cards/start/${t.id}">🃏 閃卡</a>
          <a class="btn small" href="#/quiz/topic/${t.id}">✅ MC (${s.mcq})</a>
          <a class="btn small" href="#/short/${t.id}">✍️ Section B (${s.short})</a>
        </div>
      </div>`;
    }).join('');
    const conf = store.get('conf', {});
    const weakSecs = [];
    D.topics.forEach(t => t.toc.forEach(x => { if (x.level === 2 && conf[x.id] === 1) weakSecs.push({ t, x }); }));
    const pre = store.get('pretest', null);
    const mocks = store.get('mocks', []);
    app.innerHTML = `
      <div class="hero">
        <div class="panel">
          <div class="muted small">HKUST ACCT3030 · Final Exam · Tue 8 Dec 2026 · Non-cumulative (50% of grade)</div>
          <div class="big">${ms > 0 ? fmtDur(ms) : '考試時間到'}</div>
          <div class="muted">距離 Final Exam。Section A 50 MC (50%) + Section B 4 短答題 (50%) · 1 張 A4 cheat sheet（雙面）</div>
          <div class="row" style="margin-top:12px">
            <a class="btn primary" href="#/sprint">⚡ 1小時零基礎保 60%+ 急救</a>
            <a class="btn" href="#/strategy">🎯 考試策略</a>
            <a class="btn" href="#/cheatsheet">📄 Cheat sheet</a>
            <a class="btn" href="#/method">🧠 點解咁溫？</a>
          </div>
        </div>
        <div class="panel next-action">
          <div class="muted small">下一步 Next best action</div>
          <h2 style="margin:4px 0 6px">${esc(na.title)}</h2>
          <div class="small muted">${esc(na.why)}</div>
          <div style="margin-top:12px"><a class="btn primary" href="${na.href}">${esc(na.label)} →</a></div>
        </div>
      </div>
      <div class="grid cols-2" style="margin-top:2px">
        <div class="panel">
          <h2 style="margin-top:0">📅 溫習時間表（到考試為止）</h2>
          <div class="small muted" style="margin-bottom:6px">按「依家」嗰格做；做完剔低。時間可以按你嘅課堂調整，但保持次序：先 pretest → 讀＋測 → 瞓覺 → 混合練習 → 模擬考 → 修補。</div>
          ${planHtml}
        </div>
        <div>
          <div class="panel">
            <h2 style="margin-top:0">📊 進度</h2>
            <div class="grid cols-3">
              <div><div class="stat">${dueCards(TOPIC_IDS).length}</div><div class="small muted">張閃卡到期</div></div>
              <div><div class="stat">${pre ? `${pre.score}/${pre.total}` : '—'}</div><div class="small muted">Pretest</div></div>
              <div><div class="stat">${mocks.length ? `${mocks[mocks.length - 1].a}/${mocks[mocks.length - 1].an}` : '—'}</div><div class="small muted">最近模擬考 MC</div></div>
            </div>
          </div>
          <div class="panel">
            <h2 style="margin-top:0">😵 弱點節數</h2>
            ${weakSecs.length ? weakSecs.map(({ t, x }) => `<div>${topicDot(t.id)} <a href="#/notes/${t.id}/${x.id}">${esc(x.title)}</a></div>`).join('') : '<div class="muted small">讀筆記時將唔熟嘅節標做 😵，佢哋會喺度出現，方便用 Recall mode 再溫。</div>'}
          </div>
        </div>
      </div>
      <h2>📚 Topics</h2>
      <div class="grid cols-2">${topicCards}</div>
      <p class="small muted">進度只儲存喺呢部機嘅瀏覽器（localStorage）。<a href="#" id="resetAll">重設所有進度</a></p>`;
    $$('[data-plan]').forEach(cb => cb.addEventListener('change', () => {
      const d = store.get('plan', {});
      d[cb.dataset.plan] = cb.checked;
      store.set('plan', d);
      cb.closest('.plan-item').classList.toggle('done', cb.checked);
    }));
    $('#resetAll').addEventListener('click', e => {
      e.preventDefault();
      if (confirm('確定要清除所有閃卡、MC、筆記標記同模擬考紀錄？')) {
        Object.keys(localStorage).filter(k => k.startsWith(NS)).forEach(k => localStorage.removeItem(k));
        route();
      }
    });
  }

  // =====================================================================
  // NOTES
  // =====================================================================
  const CONF_ICON = { 1: '😵', 2: '🤔', 3: '😎' };
  function notes([tid, secId]) {
    if (!tid || !T[tid]) {
      app.innerHTML = `<h1>📘 筆記</h1>
        <p class="muted">建議次序跟課程：概念會一路疊上去。第一次可以正常讀；之後用 <b>Recall mode</b>（先回想、後揭開）溫——咁先係 retrieval practice。</p>
        <div class="grid cols-2">${D.topics.map(t => {
          const s = topicStats(t.id);
          return `<a class="panel topic-card" style="--c:${t.color};color:inherit;text-decoration:none" href="#/notes/${t.id}">
            <h3>${esc(t.title)}</h3><div class="small muted">${esc(t.blurb || '')}</div>
            <div class="small" style="margin-top:6px">${s.secs} 節 · 已標記 ${s.marked} · 😎 ${s.known}</div></a>`;
        }).join('')}</div>`;
      return;
    }
    const t = T[tid];
    const idx = TOPIC_IDS.indexOf(tid);
    const prev = D.topics[idx - 1];
    const next = D.topics[idx + 1];
    const recall = store.get('recall', false);
    app.innerHTML = `
      <div class="panel notes-toolbar">
        ${topicTag(tid)}
        <button class="chip ${recall ? 'on' : ''}" id="recallChip">🧠 Recall mode ${recall ? 'ON' : 'OFF'}</button>
        <span class="small muted">Recall mode：每節內容先收埋，你先講出重點再揭開。</span>
        <span class="spacer"></span>
        <a class="btn small" href="#/cards/start/${tid}">🃏 閃卡</a>
        <a class="btn small" href="#/quiz/topic/${tid}">✅ MC</a>
        <a class="btn small" href="#/short/${tid}">✍️ Section B</a>
      </div>
      <div class="notes-layout">
        <nav class="panel toc" id="toc"></nav>
        <article class="panel note ${recall ? 'recall' : ''}" id="note">${t.html}
          <div class="row" style="margin-top:28px;border-top:1px solid var(--line);padding-top:14px">
            ${prev ? `<a class="btn" href="#/notes/${prev.id}">← ${esc(prev.short)}</a>` : ''}
            <span class="spacer"></span>
            ${next ? `<a class="btn primary" href="#/notes/${next.id}">${esc(next.short)} →</a>` : `<a class="btn primary" href="#/quiz/mixed">去做 Mixed MC →</a>`}
          </div>
        </article>
      </div>`;
    const note = $('#note');
    const conf = store.get('conf', {});
    const secs = $$('.sec', note);
    // recall covers
    secs.forEach(sec => {
      const head = sec.querySelector('h2, h3');
      const cover = document.createElement('div');
      cover.className = 'recall-cover';
      cover.innerHTML = `🧠 先喺腦入面答：「${esc(head.textContent.trim())}」講咩？有咩 keywords / 公式？ <button class="btn small primary">揭開 Reveal</button>`;
      cover.querySelector('button').addEventListener('click', () => sec.classList.add('revealed'));
      head.after(cover);
    });
    // confidence bars at the end of each content h2 group (not the exam map / recap / self-test)
    const metaIds = new Set(t.toc.filter(x => x.meta).map(x => x.id));
    const level2 = secs.filter(s => s.dataset.level === '2');
    level2.forEach((sec, i) => {
      const id = sec.dataset.id;
      if (metaIds.has(id)) return;
      const bar = document.createElement('div');
      bar.className = 'sec-mark';
      const title = sec.querySelector('h2').textContent.trim();
      bar.innerHTML = `<span>「${esc(title.slice(0, 26))}${title.length > 26 ? '…' : ''}」你識幾多？</span>
        ${[1, 2, 3].map(v => `<button class="btn small ${conf[id] === v ? 'on' : ''}" data-v="${v}">${CONF_ICON[v]} ${['', '唔識', '半熟', '識晒'][v]}</button>`).join('')}`;
      bar.addEventListener('click', e => {
        const b = e.target.closest('button[data-v]');
        if (!b) return;
        const c = store.get('conf', {});
        c[id] = +b.dataset.v;
        store.set('conf', c);
        $$('button', bar).forEach(x => x.classList.toggle('on', x === b));
        renderToc();
        toast(`已標記 ${CONF_ICON[c[id]]}`);
      });
      const nextH2 = level2[i + 1];
      if (nextH2) nextH2.before(bar); else note.querySelector('.sec:last-of-type').after(bar);
    });
    function renderToc() {
      const c = store.get('conf', {});
      $('#toc').innerHTML = `<div class="small muted" style="margin-bottom:6px">目錄</div>` + t.toc.map(x =>
        `<a href="#/notes/${tid}/${x.id}" data-sec="${x.id}" class="l${x.level}">${x.level === 2 && c[x.id] ? `<span class="conf">${CONF_ICON[c[x.id]]}</span>` : ''}${esc(x.title)}</a>`).join('');
    }
    renderToc();
    $('#toc').addEventListener('click', e => {
      const a = e.target.closest('a[data-sec]');
      if (!a) return;
      e.preventDefault();
      const el = document.getElementById(a.dataset.sec);
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); history.replaceState(null, '', a.getAttribute('href')); }
    });
    $('#recallChip').addEventListener('click', () => {
      const on = !store.get('recall', false);
      store.set('recall', on);
      note.classList.toggle('recall', on);
      secs.forEach(s => s.classList.remove('revealed'));
      const chip = $('#recallChip');
      chip.classList.toggle('on', on);
      chip.textContent = `🧠 Recall mode ${on ? 'ON' : 'OFF'}`;
    });
    if (secId) {
      const el = document.getElementById(secId);
      if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 0);
    }
  }

  // =====================================================================
  // FLASHCARDS (Leitner, spaced within the day)
  // =====================================================================
  function cards(args) {
    if (args[0] === 'start') return cardSession(args[1] === 'all' || !args[1] ? TOPIC_IDS : args[1].split(','));
    const sel = new Set(store.get('cardTopics', TOPIC_IDS));
    const cs = cardState();
    const boxes = [0, 0, 0, 0, 0, 0];
    D.cards.forEach(c => { boxes[cs[c.id] ? cs[c.id].box : 0] += 1; });
    app.innerHTML = `<h1>🃏 閃卡 Flashcards</h1>
      <div class="panel">
        <p class="small muted" style="margin-top:0">做法：睇正面 → <b>喺腦入面（或者講出口）答</b> → 先揭背面 → 誠實評分。答錯嘅卡 1 分鐘後再出；答啱嘅卡隔 10 分鐘 → 1 小時 → 5 小時 → 聽日再出（spacing）。揀多個 topic 一齊溫 = interleaving。快捷鍵：<span class="kbd">Space</span> 揭開，<span class="kbd">1</span>–<span class="kbd">4</span> 評分。</p>
        <div class="row" id="chips">${D.topics.map(t => `<span class="chip ${sel.has(t.id) ? 'on' : ''}" data-t="${t.id}">${topicDot(t.id)} ${esc(t.short)} <span class="muted">${D.cards.filter(c => c.topic === t.id).length}</span></span>`).join('')}</div>
        <div class="row" style="margin-top:12px">
          <label class="small"><input type="checkbox" id="starOnly"> 只溫 ★★★</label>
          <label class="small">新卡上限 <input type="number" id="newLimit" value="${store.get('newLimit', 25)}" min="0" max="200" style="width:64px"></label>
          <span class="spacer"></span>
          <span class="small muted" id="dueInfo"></span>
          <button class="btn primary" id="startBtn">開始 →</button>
        </div>
      </div>
      <div class="panel">
        <div class="small muted" style="margin-bottom:6px">Leitner boxes（全部 ${D.cards.length} 張）</div>
        <div class="boxes">${['未見過', '1 分鐘', '10 分鐘', '1 小時', '5 小時', '聽日'].map((l, i) => `<div><b>${boxes[i]}</b>${i === 0 ? l : `Box ${i}<br><span class="muted">${l}</span>`}</div>`).join('')}</div>
      </div>`;
    const updateInfo = () => {
      const topics = [...sel];
      $('#dueInfo').textContent = `到期 ${dueCards(topics).length} 張 · 未見過 ${D.cards.filter(c => topics.includes(c.topic) && !cs[c.id]).length} 張`;
    };
    updateInfo();
    $('#chips').addEventListener('click', e => {
      const c = e.target.closest('.chip');
      if (!c) return;
      sel.has(c.dataset.t) ? sel.delete(c.dataset.t) : sel.add(c.dataset.t);
      c.classList.toggle('on');
      store.set('cardTopics', [...sel]);
      updateInfo();
    });
    $('#startBtn').addEventListener('click', () => {
      if (!sel.size) return toast('揀最少一個 topic');
      store.set('newLimit', +$('#newLimit').value || 0);
      cardSession([...sel], $('#starOnly').checked);
    });
  }
  function cardSession(topics, starOnly) {
    clearView();
    const cs = cardState();
    const pool = D.cards.filter(c => topics.includes(c.topic) && (!starOnly || c.star >= 3));
    const t = now();
    const due = pool.filter(c => cs[c.id] && cs[c.id].due <= t).sort((a, b) => cs[a.id].due - cs[b.id].due);
    const fresh = shuffle(pool.filter(c => !cs[c.id])).slice(0, store.get('newLimit', 25));
    let queue = due.concat(fresh);
    if (topics.length > 1) queue = shuffle(queue);
    let done = 0;
    let again = 0;
    let flipped = false;
    let cur = null;
    if (!queue.length) {
      const upcoming = pool.filter(c => cs[c.id]).sort((a, b) => cs[a.id].due - cs[b.id].due)[0];
      app.innerHTML = `<div class="flash-wrap"><div class="panel"><h2 style="margin-top:0">🎉 暫時冇卡要溫</h2>
        <p class="muted">${upcoming ? `下一張喺 ${fmtDur(cs[upcoming.id].due - now())} 後到期。` : '呢個範圍嘅卡全部都已經溫過。'}趁空檔可以做 MC 或者 Section B。</p>
        <div class="row"><a class="btn" href="#/cards">返回</a><button class="btn" id="ahead">提早溫（最快到期嘅 20 張）</button><a class="btn primary" href="#/quiz/mixed">做 Mixed MC</a></div></div></div>`;
      $('#ahead').addEventListener('click', () => {
        const soon = pool.filter(c => cs[c.id]).sort((a, b) => cs[a.id].due - cs[b.id].due).slice(0, 20);
        const st = cardState();
        soon.forEach(c => { st[c.id].due = now(); });
        store.set('cards', st);
        cardSession(topics, starOnly);
      });
      return;
    }
    function show() {
      if (!queue.length) {
        app.innerHTML = `<div class="flash-wrap"><div class="panel"><h2 style="margin-top:0">✅ 完成 ${done} 次評分</h2>
          <p>其中 ${again} 次「再嚟」——呢啲卡會喺 1 分鐘後到期。錯唔緊要：努力回想（就算答錯）先係記得牢嘅原因。</p>
          <div class="row"><a class="btn" href="#/cards">返回閃卡</a><a class="btn primary" href="#/quiz/mixed">做 Mixed MC →</a></div></div></div>`;
        keyHandler = null;
        return;
      }
      cur = queue.shift();
      flipped = false;
      const st = cardState()[cur.id];
      app.innerHTML = `<div class="flash-wrap">
        <div class="row small muted" style="margin-bottom:8px">${topicTag(cur.topic)} ${starStr(cur.star)} ${(cur.tags || []).map(x => `<span class="tag">${esc(x)}</span>`).join(' ')}
          <span class="spacer"></span>剩 ${queue.length + 1} 張 · 已評 ${done}</div>
        <div class="panel flash" id="flash">
          <span class="side-label">${st ? `Box ${st.box}` : '新卡'} · 撳一下或 Space 揭開</span>
          <div class="front rich">${cur.front}</div>
          <div class="back rich" id="back" style="display:none">${cur.back}</div>
        </div>
        <div class="rate" id="rate" style="visibility:hidden">
          ${[[1, 'bad', '😵 再嚟'], [2, 'warn', '😬 難'], [3, 'good', '🙂 識'], [4, 'primary', '😎 太易']].map(([r, cls, l]) =>
            `<button class="btn ${cls}" data-r="${r}">${l}<small>${r} · ${intervalLabel(st, r)}</small></button>`).join('')}
        </div>
        <div class="row" style="margin-top:14px"><a class="btn ghost small" href="#/cards">結束</a><span class="spacer"></span>
          ${cur.topic && T[cur.topic] ? `<a class="btn ghost small" href="#/search/${encodeURIComponent(stripTags(cur.front).slice(0, 30))}">喺筆記搵</a>` : ''}</div>
      </div>`;
      $('#flash').addEventListener('click', flip);
      $('#rate').addEventListener('click', e => { const b = e.target.closest('button[data-r]'); if (b) rate(+b.dataset.r); });
    }
    function flip() {
      if (flipped) return;
      flipped = true;
      $('#back').style.display = 'block';
      $('#rate').style.visibility = 'visible';
    }
    function rate(r) {
      if (!flipped) return;
      const all = cardState();
      const n = nextCardState(all[cur.id], r);
      all[cur.id] = n;
      store.set('cards', all);
      done += 1;
      if (r === 1) { again += 1; queue.splice(Math.min(queue.length, 3), 0, cur); }
      else if (n.due - now() <= 10 * 60e3 && queue.length > 6) queue.splice(Math.min(queue.length, 8), 0, cur);
      show();
    }
    keyHandler = e => {
      if (e.code === 'Space' || e.key === 'Enter') { e.preventDefault(); flip(); }
      else if (['1', '2', '3', '4'].includes(e.key)) rate(+e.key);
    };
    show();
  }

  // =====================================================================
  // MCQ PRACTICE
  // =====================================================================
  const MODE_INFO = {
    sprint: { name: '⚡ 1小時急救速測（12 題）', desc: '拎住雙面 Cheat Sheet 喺 6 分鐘內查表答 12 條跨 7 模組高頻題，即刻驗收 60%+ 戰力！' },
    pretest: { name: 'Pretest（診斷）', desc: '18 題跨 7 個模組、未讀書都可以做。做完先睇答案同各 topic 分數。' },
    topic: { name: '單一 topic', desc: '讀完一個 topic 即做，每題即時 feedback。' },
    mixed: { name: 'Mixed（interleaving）', desc: '跨 topic 隨機混合 20 題，未做過 + 答錯過優先。最接近真考。' },
    weak: { name: 'Weak spots', desc: '只做你最近答錯 / 未曾答啱嘅題目。' },
  };
  function quiz(args) {
    const mode = args[0];
    if (mode === 'sprint') return startQuiz('sprint', pickStratified(12, { cash: 2, inv: 2, ppe: 2, intangibles: 2, liab: 2, equity: 1, ratios: 1 }), { feedback: true });
    if (mode === 'pretest') return startQuiz('pretest', pickStratified(18, { cash: 3, inv: 3, ppe: 3, intangibles: 2, liab: 3, equity: 2, ratios: 2 }), { feedback: false });
    if (mode === 'topic' && T[args[1]]) return startQuiz('topic', orderForPractice(D.mcq.filter(q => q.topic === args[1])), { feedback: true, topic: args[1] });
    if (mode === 'mixed') return startQuiz('mixed', interleave(orderForPractice(D.mcq.filter(q => store.get('quizTopics', TOPIC_IDS).includes(q.topic))).slice(0, 20)), { feedback: true });
    if (mode === 'weak') {
      const qs = qState();
      const weak = D.mcq.filter(q => qs[q.id] && (!qs[q.id].last || qs[q.id].c === 0));
      if (!weak.length) { app.innerHTML = `<div class="panel"><h2 style="margin-top:0">冇 weak spots 🎉</h2><p class="muted">你未答錯過任何題目（或者未做過題）。試下 Mixed MC。</p><a class="btn primary" href="#/quiz/mixed">Mixed MC →</a></div>`; return; }
      return startQuiz('weak', interleave(shuffle(weak)), { feedback: true });
    }
    const sel = new Set(store.get('quizTopics', TOPIC_IDS));
    const qs = qState();
    app.innerHTML = `<h1>✅ MC 練習</h1>
      <p class="muted">每題答完即刻有解釋（feedback 會修正錯誤概念，避免記住錯誤選項）。快捷鍵：<span class="kbd">A</span>–<span class="kbd">D</span> 或 <span class="kbd">1</span>–<span class="kbd">4</span> 作答，<span class="kbd">Enter</span> 下一題。</p>
      <div class="grid cols-2">
        ${Object.entries(MODE_INFO).filter(([k]) => k !== 'topic').map(([k, v]) => `<div class="panel"><h3 style="margin-top:0">${v.name}</h3><p class="small muted">${v.desc}</p><a class="btn primary" href="#/quiz/${k}">開始 →</a></div>`).join('')}
      </div>
      <div class="panel">
        <h3 style="margin-top:0">揀 topic（Mixed 用）</h3>
        <div class="row" id="qchips">${D.topics.map(t => `<span class="chip ${sel.has(t.id) ? 'on' : ''}" data-t="${t.id}">${topicDot(t.id)} ${esc(t.short)}</span>`).join('')}</div>
        <h3>逐個 topic 做</h3>
        ${D.topics.map(t => { const s = topicStats(t.id); return `<div class="row" style="padding:5px 0;border-top:1px solid var(--line)">${topicDot(t.id)} <b>${esc(t.short)}</b><span class="muted small">${s.mcq} 題 · 做過 ${s.tried} · 最近答啱 ${s.lastOk}</span><span class="spacer"></span><a class="btn small" href="#/quiz/topic/${t.id}">開始</a></div>`; }).join('')}
        <p class="small muted">總共 ${D.mcq.length} 題 · 做過 ${Object.keys(qs).length} 題</p>
      </div>`;
    $('#qchips').addEventListener('click', e => {
      const c = e.target.closest('.chip');
      if (!c) return;
      sel.has(c.dataset.t) ? sel.delete(c.dataset.t) : sel.add(c.dataset.t);
      c.classList.toggle('on');
      store.set('quizTopics', [...sel].length ? [...sel] : TOPIC_IDS);
    });
  }
  function orderForPractice(list) {
    // unseen first, then last-wrong, then the rest (each group shuffled)
    const qs = qState();
    const unseen = shuffle(list.filter(q => !qs[q.id]));
    const wrong = shuffle(list.filter(q => qs[q.id] && !qs[q.id].last));
    const rest = shuffle(list.filter(q => qs[q.id] && qs[q.id].last));
    return unseen.concat(wrong, rest);
  }
  function interleave(list) {
    // avoid two questions from the same topic in a row where possible
    const out = [];
    const pool = list.slice();
    while (pool.length) {
      const last = out.length ? out[out.length - 1].topic : null;
      let i = pool.findIndex(q => q.topic !== last);
      if (i < 0) i = 0;
      out.push(pool.splice(i, 1)[0]);
    }
    return out;
  }
  function pickStratified(n, weights) {
    const picked = [];
    const used = new Set();
    Object.entries(weights).forEach(([tid, k]) => {
      shuffle(D.mcq.filter(q => q.topic === tid)).slice(0, k).forEach(q => { picked.push(q); used.add(q.id); });
    });
    const rest = shuffle(D.mcq.filter(q => !used.has(q.id)));
    while (picked.length < n && rest.length) picked.push(rest.shift());
    return interleave(shuffle(picked)).slice(0, n);
  }
  function startQuiz(mode, list, opts) {
    if (!list.length) { app.innerHTML = '<div class="panel">呢個範圍未有題目。</div>'; return; }
    let i = 0;
    const answers = [];
    function render() {
      const q = list[i];
      app.innerHTML = `<div style="max-width:860px;margin:0 auto">
        <div class="q-head">${MODE_INFO[mode] ? `<b>${MODE_INFO[mode].name}</b>` : ''} · 第 ${i + 1} / ${list.length} 題 ${topicTag(q.topic)} <span class="tag">難度 ${'●'.repeat(q.difficulty || 1)}</span><span class="spacer"></span><a class="btn ghost small" href="#/quiz">離開</a></div>
        <div class="panel">
          <div class="q-stem rich">${q.stem}</div>
          <div class="opts">${q.options.map((o, k) => `<button class="opt" data-k="${k}"><span class="letter">${LETTERS[k]}</span><span class="rich">${o}</span></button>`).join('')}</div>
          <div id="fb"></div>
        </div></div>`;
      $$('.opt').forEach(b => b.addEventListener('click', () => answer(+b.dataset.k)));
    }
    function answer(k) {
      if (answers[i] != null) return;
      const q = list[i];
      const ok = k === q.answer;
      answers[i] = k;
      recordAnswer(q.id, ok);
      $$('.opt').forEach(b => { b.disabled = true; });
      if (opts.feedback) {
        $$('.opt').forEach(b => {
          const kk = +b.dataset.k;
          if (kk === q.answer) b.classList.add('correct');
          else if (kk === k) b.classList.add('wrong');
        });
        $('#fb').innerHTML = `<div class="explain"><span class="verdict ${ok ? 'ok' : 'no'}">${ok ? '✔ 答啱' : `✘ 答錯 — 正確答案係 ${LETTERS[q.answer]}`}</span>
          <div class="rich">${q.explanation}</div>${q.source ? `<div class="small muted">來源：${esc(q.source)}</div>` : ''}</div>
          <div class="row" style="margin-top:12px"><span class="spacer"></span><button class="btn primary" id="nextQ">${i + 1 < list.length ? '下一題 →' : '睇結果'}</button></div>`;
        $('#nextQ').addEventListener('click', next);
      } else {
        $$('.opt')[k].classList.add('picked');
        setTimeout(next, 250);
      }
    }
    function next() {
      if (answers[i] == null) return;
      i += 1;
      if (i < list.length) render(); else finish();
    }
    function finish() {
      keyHandler = null;
      const score = list.filter((q, k) => answers[k] === q.answer).length;
      const by = {};
      list.forEach((q, k) => { by[q.topic] = by[q.topic] || [0, 0]; by[q.topic][1] += 1; if (answers[k] === q.answer) by[q.topic][0] += 1; });
      if (mode === 'pretest') store.set('pretest', { score, total: list.length, at: now(), by });
      const weakest = Object.entries(by).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1])[0];
      app.innerHTML = `<div style="max-width:860px;margin:0 auto">
        <div class="panel"><h1 style="margin-top:0">${score} / ${list.length}（${pct(score, list.length)}%）</h1>
          <div class="grid cols-3">${Object.entries(by).map(([tid, [c, n]]) => `<div>${topicTag(tid)}<div class="stat">${c}/${n}</div></div>`).join('')}</div>
          ${mode === 'pretest' ? `<p>Pretest 嘅目的唔係攞高分，而係令你之後讀書時更留意答案。最弱：<b>${esc(T[weakest[0]].short)}</b>——讀筆記時特別留意。</p>` : ''}
          <div class="row"><a class="btn" href="#/quiz">返回</a><a class="btn" href="#/quiz/weak">Weak spots</a><a class="btn primary" href="${mode === 'pretest' ? '#/notes' : '#/quiz/mixed'}">${mode === 'pretest' ? '開始讀筆記 →' : '再做 Mixed →'}</a></div>
        </div>
        <h2>逐題檢討</h2>
        ${list.map((q, k) => `<div class="panel"><div class="q-head">${k + 1}. ${topicTag(q.topic)} <span class="verdict ${answers[k] === q.answer ? 'ok' : 'no'}">${answers[k] === q.answer ? '✔' : '✘'}</span></div>
          <div class="rich">${q.stem}</div>
          <div class="small">你揀：<b>${answers[k] != null ? LETTERS[answers[k]] : '—'}</b> · 答案：<b>${LETTERS[q.answer]}</b>（${stripTags(q.options[q.answer])}）</div>
          <details><summary class="small">解釋</summary><div class="rich">${q.explanation}</div></details></div>`).join('')}
      </div>`;
    }
    keyHandler = e => {
      const map = { a: 0, b: 1, c: 2, d: 3, 1: 0, 2: 1, 3: 2, 4: 3 };
      const k = map[e.key.toLowerCase()];
      if (k != null && answers[i] == null && k < list[i].options.length) answer(k);
      else if (e.key === 'Enter' && answers[i] != null && opts.feedback) next();
    };
    render();
  }

  // =====================================================================
  // SECTION B (worked examples with step-by-step / faded reveal)
  // =====================================================================
  function short(args) {
    const [tid, sid] = args;
    if (sid) return shortDetail(D.short.find(s => s.id === sid));
    const saved = store.get('short', {});
    const list = D.short.filter(s => !tid || s.topic === tid);
    app.innerHTML = `<h1>✍️ Section B 短答題</h1>
      <p class="muted">做法（faded worked examples）：先自己喺紙上作答 → 撳「下一步」逐步揭開 model answer，每揭之前先估下一步係咩 → 最後用 marking points 自己俾分。</p>
      <div class="row" style="margin-bottom:12px"><a class="chip ${!tid ? 'on' : ''}" href="#/short">全部</a>${D.topics.map(t => `<a class="chip ${tid === t.id ? 'on' : ''}" href="#/short/${t.id}">${topicDot(t.id)} ${esc(t.short)}</a>`).join('')}</div>
      ${list.map(s => `<div class="panel"><div class="q-head">${topicTag(s.topic)} <span class="tag">${s.marks} marks</span> ${saved[s.id] ? `<span class="tag">自評 ${saved[s.id].score}/${saved[s.id].max}</span>` : ''}</div>
        <div class="rich" style="max-height:120px;overflow:hidden;-webkit-mask-image:linear-gradient(#000 60%,transparent)">${s.question}</div>
        <a class="btn primary small" href="#/short/${s.topic}/${s.id}">做呢題 →</a></div>`).join('')}`;
  }
  function shortDetail(s, opts = {}) {
    if (!s) { app.innerHTML = '<div class="panel">搵唔到呢題。</div>'; return; }
    const saved = store.get('short', {});
    const drafts = store.get('drafts', {});
    let shown = 0;
    app.innerHTML = `<div style="max-width:900px;margin:0 auto">
      <div class="q-head">${topicTag(s.topic)} <span class="tag">${s.marks} marks</span> ${s.source ? `<span class="small muted">來源：${esc(s.source)}</span>` : ''}<span class="spacer"></span>${opts.back ? '' : `<a class="btn ghost small" href="#/short/${s.topic}">返回</a>`}</div>
      <div class="panel"><div class="rich">${s.question}</div></div>
      <div class="panel"><div class="small muted">你嘅答案（可選，自動儲存；建議喺紙上寫，似真考）</div>
        <textarea class="attempt" id="attempt">${esc(drafts[s.id] || '')}</textarea></div>
      <div class="panel"><div class="row"><b>Model answer</b><span class="spacer"></span>
        <button class="btn" id="stepBtn">下一步 ▶</button><button class="btn" id="allBtn">顯示全部</button></div>
        <div id="steps"></div></div>
      <div class="panel marking" id="marking" style="display:none"><b>Marking points — 你攞到邊啲？</b>
        ${(s.marking || []).map((m, k) => `<label><input type="checkbox" data-k="${k}"> <span class="rich">${m}</span></label>`).join('')}
        <div class="row" style="margin-top:8px"><span>自評分數：</span><input type="number" id="score" min="0" max="${s.marks}" value="${saved[s.id] ? saved[s.id].score : ''}" style="width:70px"> / ${s.marks}
          <button class="btn primary" id="saveScore">儲存</button></div></div>
      <div id="after"></div></div>`;
    const steps = $('#steps');
    function reveal(all) {
      const blocks = s.blocks || [s.answer];
      const target = all ? blocks.length : shown + 1;
      while (shown < target && shown < blocks.length) {
        const div = document.createElement('div');
        div.className = 'step-block rich';
        div.innerHTML = blocks[shown];
        steps.appendChild(div);
        shown += 1;
      }
      if (shown >= blocks.length) { $('#stepBtn').disabled = true; $('#allBtn').disabled = true; $('#marking').style.display = 'block'; }
    }
    $('#stepBtn').addEventListener('click', () => reveal(false));
    $('#allBtn').addEventListener('click', () => reveal(true));
    $('#attempt').addEventListener('input', e => { const d = store.get('drafts', {}); d[s.id] = e.target.value; store.set('drafts', d); });
    $('#marking').addEventListener('change', () => {
      // each marking point string usually ends with "(n marks)"; sum the ticked ones as a suggestion
      let sum = 0;
      $$('#marking input[type=checkbox]').forEach(cb => { if (cb.checked) { const m = stripTags(s.marking[+cb.dataset.k]).match(/(\d+(?:\.\d+)?)\s*marks?/i); sum += m ? +m[1] : 0; } });
      if (sum) $('#score').value = Math.min(s.marks, sum);
    });
    $('#saveScore').addEventListener('click', () => {
      const v = Math.max(0, Math.min(s.marks, +$('#score').value || 0));
      const all = store.get('short', {});
      all[s.id] = { score: v, max: s.marks, at: now() };
      store.set('short', all);
      toast('已儲存');
      if (opts.onSaved) opts.onSaved(v);
    });
    keyHandler = e => { if (e.key === 'ArrowRight' || e.key === 'n') reveal(false); };
  }

  // =====================================================================
  // MOCK EXAM (50 MC in 60 min + 4 short questions in 60 min)
  // =====================================================================
  function mock() {
    const hist = store.get('mocks', []);
    app.innerHTML = `<h1>📝 Final Exam 模擬考</h1>
      <div class="panel">
        <p>格式同真考一樣：<b>Section A 50 MC（50%，60 分鐘）</b>，跟住 <b>Section B 4 條短答題（50%，60 分鐘）</b>。準備好紙、筆、計數機同你嘅<b>雙面 A4 cheat sheet</b>——用佢練習查嘢，你會知道每樣嘢喺邊，考試時快好多。</p>
        <p class="small muted">MC 做完先睇答案（同真考一樣冇即時 feedback），之後逐題有解釋。</p>
        <button class="btn primary" id="go">開始 Section A (50 MC) →</button>
      </div>
      ${hist.length ? `<div class="panel"><h3 style="margin-top:0">紀錄</h3>${hist.map(m => `<div class="small">${new Date(m.at).toLocaleString('zh-HK')} · MC ${m.a}/${m.an}${m.b != null ? ` · 短答 ${m.b}/${m.bn}` : ''}</div>`).join('')}</div>` : ''}`;
    $('#go').addEventListener('click', () => mockA());
  }
  function mockA() {
    const list = pickStratified(50, { cash: 8, inv: 8, ppe: 9, intangibles: 6, liab: 8, equity: 7, ratios: 4 });
    const answers = new Array(list.length).fill(null);
    const flags = new Set();
    let i = 0;
    const end = now() + 60 * 60e3;
    function render() {
      const q = list[i];
      app.innerHTML = `<div class="grid mock-grid">
        <div class="panel">
          <div class="q-head"><b>Section A</b> · Q${i + 1} / ${list.length} <span class="timer-inline" id="timer2"></span><span class="spacer"></span><button class="btn small" id="flag">${flags.has(i) ? '🚩 已標記' : '🚩 標記'}</button></div>
          <div class="q-stem rich">${q.stem}</div>
          <div class="opts">${q.options.map((o, k) => `<button class="opt ${answers[i] === k ? 'picked' : ''}" data-k="${k}"><span class="letter">${LETTERS[k]}</span><span class="rich">${o}</span></button>`).join('')}</div>
          <div class="row" style="margin-top:14px"><button class="btn" id="prev" ${i === 0 ? 'disabled' : ''}>← 上一題</button><span class="spacer"></span><button class="btn" id="nxt" ${i === list.length - 1 ? 'disabled' : ''}>下一題 →</button></div>
        </div>
        <div class="panel"><div class="timer" id="timer"></div><div class="small muted">剩餘時間</div>
          <div class="qnav" style="margin:10px 0">${list.map((_, k) => `<button data-k="${k}" class="${answers[k] != null ? 'answered' : ''} ${flags.has(k) ? 'flagged' : ''} ${k === i ? 'current' : ''}">${k + 1}</button>`).join('')}</div>
          <button class="btn primary" id="submit" style="width:100%;justify-content:center">交卷</button>
          <div class="small muted" style="margin-top:6px">已答 ${answers.filter(a => a != null).length}/${list.length}</div></div></div>`;
      $$('.opt').forEach(b => b.addEventListener('click', () => { answers[i] = +b.dataset.k; render(); }));
      $('#prev').addEventListener('click', () => { i -= 1; render(); });
      $('#nxt').addEventListener('click', () => { i += 1; render(); });
      $('#flag').addEventListener('click', () => { flags.has(i) ? flags.delete(i) : flags.add(i); render(); });
      $$('.qnav button').forEach(b => b.addEventListener('click', () => { i = +b.dataset.k; render(); }));
      $('#submit').addEventListener('click', () => {
        const left = answers.filter(a => a == null).length;
        if (left && !confirm(`仲有 ${left} 題未答（真考記得估一個！）。確定交卷？`)) return;
        submit();
      });
      tick();
    }
    function tick() {
      const sec = (end - now()) / 1000;
      ['#timer', '#timer2'].forEach(id => {
        const el = $(id);
        if (el) { el.textContent = (id === '#timer2' ? '⏱ ' : '') + fmtClock(sec); el.classList.toggle('low', sec < 300); }
      });
      if (sec <= 0) submit();
    }
    function submit() {
      clearView();
      const score = list.filter((q, k) => answers[k] === q.answer).length;
      list.forEach((q, k) => { if (answers[k] != null) recordAnswer(q.id, answers[k] === q.answer); });
      const hist = store.get('mocks', []);
      hist.push({ at: now(), a: score, an: list.length });
      store.set('mocks', hist);
      app.innerHTML = `<div style="max-width:900px;margin:0 auto"><div class="panel"><h1 style="margin-top:0">Section A：${score} / ${list.length}</h1>
        <div class="qnav">${list.map((q, k) => `<button class="${answers[k] === q.answer ? 'ok' : 'no'}" onclick="document.getElementById('mq${k}').scrollIntoView({behavior:'smooth'})">${k + 1}</button>`).join('')}</div>
        <div class="row" style="margin-top:12px"><span class="muted small">先檢討錯題，然後做 Section B。</span><span class="spacer"></span><button class="btn primary" id="toB">開始 Section B（4 題 · 60 分鐘）→</button></div></div>
        ${list.map((q, k) => `<div class="panel" id="mq${k}"><div class="q-head">Q${k + 1} ${topicTag(q.topic)} <span class="verdict ${answers[k] === q.answer ? 'ok' : 'no'}">${answers[k] === q.answer ? '✔' : '✘'}</span></div>
          <div class="rich">${q.stem}</div>
          <div class="small">你揀：<b>${answers[k] != null ? LETTERS[answers[k]] : '—'}</b> · 答案：<b>${LETTERS[q.answer]}</b>（${stripTags(q.options[q.answer])}）</div>
          <details ${answers[k] === q.answer ? '' : 'open'}><summary class="small">解釋</summary><div class="rich">${q.explanation}</div></details></div>`).join('')}</div>`;
      $('#toB').addEventListener('click', () => mockB(hist.length - 1));
    }
    keyHandler = e => {
      const map = { a: 0, b: 1, c: 2, d: 3, 1: 0, 2: 1, 3: 2, 4: 3 };
      const k = map[e.key.toLowerCase()];
      if (k != null && k < list[i].options.length) { answers[i] = k; render(); }
      else if (e.key === 'ArrowRight' && i < list.length - 1) { i += 1; render(); }
      else if (e.key === 'ArrowLeft' && i > 0) { i -= 1; render(); }
    };
    timers.push(setInterval(tick, 1000));
    render();
  }
  function mockB(histIdx) {
    clearView();
    // 4 short questions spanning all 6 topics + ratios
    const pick = ids => shuffle(D.short.filter(s => ids.includes(s.topic)))[0];
    const qs = [pick(['cash', 'inv']), pick(['ppe', 'intangibles']), pick(['liab']), pick(['equity', 'ratios'])].filter(Boolean);
    const end = now() + 60 * 60e3;
    let k = 0;
    const scores = [];
    function render() {
      shortDetail(qs[k], {
        back: true,
        onSaved: v => {
          scores[k] = v;
          k += 1;
          if (k < qs.length) render(); else finish();
        },
      });
      const bar = document.createElement('div');
      bar.className = 'panel row';
      bar.innerHTML = `<b>Section B</b> · 第 ${k + 1} / ${qs.length} 題 <span class="spacer"></span><span class="timer" id="timer"></span>
        <span class="small muted">喺紙上答，答完揭 model answer、剔 marking points、撳「儲存」去下一題。</span>`;
      app.prepend(bar);
      tick();
    }
    function tick() {
      const el = $('#timer');
      const sec = (end - now()) / 1000;
      if (el) { el.textContent = fmtClock(sec); el.classList.toggle('low', sec < 300); }
    }
    function finish() {
      clearView();
      const hist = store.get('mocks', []);
      const total = scores.reduce((a, b) => a + (b || 0), 0);
      const max = qs.reduce((a, s) => a + s.marks, 0);
      if (hist[histIdx]) { hist[histIdx].b = total; hist[histIdx].bn = max; store.set('mocks', hist); }
      app.innerHTML = `<div class="panel"><h1 style="margin-top:0">模擬考完成</h1><p>Section A：${hist[histIdx] ? `${hist[histIdx].a}/${hist[histIdx].an}` : '—'} · Section B 自評：${total}/${max}</p>
        <div class="row"><a class="btn" href="#/quiz/weak">Weak spots MC</a><a class="btn" href="#/">返首頁</a></div></div>`;
    }
    timers.push(setInterval(tick, 1000));
    render();
  }

  // =====================================================================
  // CHEAT SHEET / METHOD / STRATEGY / SEARCH
  // =====================================================================
  function cheatsheet() {
    app.innerHTML = `<h1>📄 A4 Cheat sheet（雙面）</h1>
      <div class="panel">
        <div class="row"><a class="btn primary" href="cheatsheet.pdf" target="_blank">開 PDF（列印用）</a><a class="btn" href="cheatsheet.html" target="_blank">開 HTML 版</a>
        <span class="small muted">列印：A4、100% / 實際大小（唔好 "fit to page"）、雙面（長邊翻）。</span></div>
        <ul class="small">
          <li>研究發現：<b>倚賴 cheat sheet 會令人少咗溫</b>（Dickson & Miller 2005；Funk & Dickson 2011）。所以佢只係用嚟查公式、格式、清單——概念靠閃卡同 MC 記。</li>
          <li>做模擬考時一定要用佢，熟習每個 section 嘅位置（顏色 = topic），考試時先查得快。</li>
          <li>想加自己嘅嘢：印出嚟之後用筆喺空位補。</li>
        </ul>
      </div>
      <p class="pdf-mobile-note panel">📱 手機版：撳上面「開 PDF」喺新分頁睇（或者下載）。手機瀏覽器通常唔可以直接喺頁面內顯示 PDF。</p>
      <iframe class="pdf" src="cheatsheet.pdf" title="Cheat sheet PDF"></iframe>`;
  }
  function method() {
    app.innerHTML = `<article class="panel note">${D.pages.method || '<p>（未有內容）</p>'}</article>`;
  }
  function strategy() {
    app.innerHTML = `<article class="panel note">${D.pages.strategy || '<p>（未有內容）</p>'}</article>`;
  }
  function sprint() {
    const BLOCKS = [
      { id: 'b1', time: '00–08 分', label: 'Block 1：[0] Dr/Cr 鐵律 + 熟習雙面 Cheat Sheet 地圖 & [7F] 縮寫表' },
      { id: 'b2', time: '08–15 分', label: 'Block 2：[1A–1F] Cash 陷阱、Aging、Notes PV、Factoring' },
      { id: 'b3', time: '15–22 分', label: 'Block 3：[2A–2F] LCNRV、Error B、Gross Profit、Retail Method' },
      { id: 'b4', time: '22–30 分', label: 'Block 4：[3A–4D] IAS 23、Exchanges、IAS 36 撥回上限、IAS 38 6條件 & Goodwill' },
      { id: 'b5', time: '30–36 分', label: 'Block 5：[5A–6C] IAS 37 個案、Warranties、ARO、Treasury Shares、Dividends' },
      { id: 'b6', time: '36–40 分', label: 'Block 6：[7A–7E] 17 Ratios、±X 矩陣、Week 12 三大個案 & 6 條迷你例題' },
      { id: 'b7', time: '40–50 分', label: 'Block 7：喺本頁直接做 12 題 Cheat Sheet 速測（目標 ≥ 9/12）' },
      { id: 'b8', time: '50–60 分', label: 'Block 8：喺本頁直接逐步揭開 3 條 Section B 實戰題' },
    ];
    const done = store.get('sprint60', {});
    let leftSec = 60 * 60;
    let running = false;
    app.innerHTML = `<div class="panel" style="border-left:4px solid var(--brand)">
        <div class="row">
          <div>
            <div class="small muted">⚡ 60-MINUTE ALL-IN-ONE ZERO-TO-60%+ COMMAND CENTER（一頁搞掂，唔使轉頁）</div>
            <div class="timer" id="stimer" style="font-size:2rem">60:00</div>
          </div>
          <span class="spacer"></span>
          <button class="btn primary" id="stoggle">▶ 開始計時</button>
          <button class="btn" id="sreset">↺ 重設</button>
          <button class="btn" id="csToggle">📄 喺本頁開/閂 Cheat Sheet</button>
          <a class="btn" href="cheatsheet.pdf" target="_blank">🖨️ 開 PDF 列印</a>
        </div>
        <div id="csBox" style="display:none;margin-top:10px">
          <div class="small muted" style="margin-bottom:6px">列印設定：A4、100% 實際大小、雙面（長邊翻）。手機可直接撳上面「開 PDF 列印」。</div>
          <iframe class="pdf" src="cheatsheet.pdf" title="Cheat sheet PDF" style="height:68vh"></iframe>
        </div>
        <div style="margin-top:10px">${BLOCKS.map(b => `<label class="row" style="padding:4px 0;border-top:1px solid var(--line);cursor:pointer">
          <input type="checkbox" data-sb="${b.id}" ${done[b.id] ? 'checked' : ''}>
          <span class="tag">${b.time}</span>
          <span class="small ${done[b.id] ? 'muted' : ''}" style="${done[b.id] ? 'text-decoration:line-through' : ''}">${esc(b.label)}</span>
        </label>`).join('')}</div>
        <div class="row" style="margin-top:8px">
          <button class="btn small" onclick="document.getElementById('sp-guide').scrollIntoView({behavior:'smooth'})">📘 1. 速讀攻略＋6例題</button>
          <button class="btn small" onclick="document.getElementById('sp-mcq').scrollIntoView({behavior:'smooth'})">⚡ 2. 12題速測</button>
          <button class="btn small" onclick="document.getElementById('sp-short').scrollIntoView({behavior:'smooth'})">✍️ 3. Section B 實戰</button>
        </div>
      </div>
      <article class="panel note" id="sp-guide">${D.pages.sprint60 || '<p>（未有內容）</p>'}</article>
      <section class="panel" id="sp-mcq">
        <div class="row"><h2 style="margin:0">⚡ 12 題 Cheat Sheet 實戰速測（本頁即做）</h2><span class="spacer"></span><span class="tag" id="spScore">0 / 12</span><button class="btn small" id="spNewMcq">🔄 換一組新 12 題</button></div>
        <p class="small muted">打開你張雙面 A4 Cheat Sheet，每題 60 秒內查表揀答案；答完即時睇繁中解釋。目標 ≥ 9/12（75%）！</p>
        <div id="spMcqList"></div>
      </section>
      <section class="panel" id="sp-short">
        <div class="row"><h2 style="margin:0">✍️ Section B 實戰逐步揭開（本頁即做）</h2><span class="spacer"></span><button class="btn small" id="spNewShort">🔄 換一組新題</button></div>
        <p class="small muted">涵蓋 1 條資產計數題 + 1 條 IAS 37/38 個案 + 1 條 Equity/Ratios 分析。每條先喺腦諗第一步，再撳「下一步 ▶」揭開 model answer 同 marking points。</p>
        <div id="spShortList"></div>
      </section>`;

    // Timer & checklist
    const renderT = () => {
      const el = $('#stimer');
      if (el) { el.textContent = fmtClock(leftSec); el.classList.toggle('low', leftSec < 600); }
    };
    timers.push(setInterval(() => {
      if (!running) return;
      leftSec = Math.max(0, leftSec - 1);
      renderT();
      if (leftSec === 0) { running = false; toast('⏰ 60 分鐘完成！你已經準備好保 60%+！'); }
    }, 1000));
    $('#stoggle').addEventListener('click', () => {
      running = !running;
      $('#stoggle').textContent = running ? '⏸ 暫停' : '▶ 繼續';
    });
    $('#sreset').addEventListener('click', () => {
      running = false;
      leftSec = 60 * 60;
      $('#stoggle').textContent = '▶ 開始計時';
      renderT();
    });
    $('#csToggle').addEventListener('click', () => {
      const box = $('#csBox');
      box.style.display = box.style.display === 'none' ? 'block' : 'none';
    });
    $$('[data-sb]').forEach(cb => cb.addEventListener('change', () => {
      const d = store.get('sprint60', {});
      d[cb.dataset.sb] = cb.checked;
      store.set('sprint60', d);
      const span = cb.parentElement.querySelectorAll('span')[1];
      if (span) { span.classList.toggle('muted', cb.checked); span.style.textDecoration = cb.checked ? 'line-through' : ''; }
    }));

    // Inline 12-question Speed Drill
    function renderInlineMcq() {
      const list = pickStratified(12, { cash: 2, inv: 2, ppe: 2, intangibles: 2, liab: 2, equity: 1, ratios: 1 });
      const picked = new Array(list.length).fill(null);
      const updateScore = () => {
        const doneN = picked.filter(x => x != null).length;
        const okN = list.filter((q, idx) => picked[idx] === q.answer).length;
        $('#spScore').textContent = `答啱 ${okN} / ${doneN}（共 ${list.length} 題）`;
      };
      const host = $('#spMcqList');
      host.innerHTML = list.map((q, idx) => `<div class="panel" data-sq="${idx}" style="margin:10px 0;background:var(--bg)">
        <div class="q-head"><b>Q${idx + 1}</b> ${topicTag(q.topic)} <span class="tag">${['', '易', '中', '難'][q.difficulty] || ''}</span><span class="spacer"></span><span class="small muted">${esc(q.source)}</span></div>
        <div class="q-stem rich">${q.stem}</div>
        <div class="opts">${q.options.map((o, k) => `<button class="opt" data-sq="${idx}" data-k="${k}"><span class="letter">${LETTERS[k]}</span><span class="rich">${o}</span></button>`).join('')}</div>
        <div class="sp-exp" id="spExp${idx}" style="display:none;margin-top:8px"></div>
      </div>`).join('');
      $$('#spMcqList .opt').forEach(btn => btn.addEventListener('click', () => {
        const idx = +btn.dataset.sq;
        if (picked[idx] != null) return;
        const k = +btn.dataset.k;
        const q = list[idx];
        picked[idx] = k;
        const ok = k === q.answer;
        recordAnswer(q.id, ok);
        $$(`#spMcqList .opt[data-sq="${idx}"]`).forEach((b, j) => {
          b.disabled = true;
          if (j === q.answer) b.classList.add('ok');
          else if (j === k) b.classList.add('no');
        });
        const exp = $(`#spExp${idx}`);
        exp.style.display = 'block';
        exp.innerHTML = `<div class="explain"><span class="verdict ${ok ? 'ok' : 'no'}">${ok ? '✔ 答啱' : `✘ 答案係 ${LETTERS[q.answer]}`}</span><div class="rich" style="margin-top:4px">${q.explanation}</div></div>`;
        updateScore();
      }));
      updateScore();
    }
    $('#spNewMcq').addEventListener('click', renderInlineMcq);
    renderInlineMcq();

    // Inline 3-question Section B step-by-step trainer
    function renderInlineShort() {
      const pick = ids => shuffle(D.short.filter(s => ids.includes(s.topic)))[0];
      const qs = [pick(['cash', 'inv', 'ppe']), pick(['intangibles', 'liab']), pick(['equity', 'ratios'])].filter(Boolean);
      const host = $('#spShortList');
      host.innerHTML = qs.map((s, idx) => `<div class="panel" style="margin:10px 0;background:var(--bg)">
        <div class="row"><b>Section B 實戰 #${idx + 1}</b> ${topicTag(s.topic)} <span class="tag">${s.marks} 分</span><span class="spacer"></span><span class="small muted">${esc(s.source)}</span></div>
        <div class="rich" style="margin:8px 0">${s.question}</div>
        <div class="row" style="margin:8px 0">
          <button class="btn primary small" id="spNext${idx}">下一步 ▶（0 / ${s.blocks.length}）</button>
          <button class="btn small" id="spAll${idx}">全部顯示</button>
        </div>
        <div id="spAns${idx}"></div>
        <div id="spMark${idx}" style="display:none;margin-top:8px"><h4 style="margin:6px 0">Marking points（${s.marks} 分）</h4><ul class="small">${s.marking.map(m => `<li>${m}</li>`).join('')}</ul></div>
      </div>`).join('');
      qs.forEach((s, idx) => {
        let shown = 0;
        const paint = () => {
          $(`#spAns${idx}`).innerHTML = s.blocks.slice(0, shown).map((b, n) => `<div class="step-block"><div class="step-num">步驟 ${n + 1}</div><div class="rich">${b}</div></div>`).join('');
          const nb = $(`#spNext${idx}`);
          nb.textContent = shown >= s.blocks.length ? '已全部顯示 ✔' : `下一步 ▶（${shown} / ${s.blocks.length}）`;
          nb.disabled = shown >= s.blocks.length;
          if (shown >= s.blocks.length) $(`#spMark${idx}`).style.display = 'block';
        };
        $(`#spNext${idx}`).addEventListener('click', () => { shown = Math.min(s.blocks.length, shown + 1); paint(); });
        $(`#spAll${idx}`).addEventListener('click', () => { shown = s.blocks.length; paint(); });
      });
    }
    $('#spNewShort').addEventListener('click', renderInlineShort);
    renderInlineShort();
  }
  let INDEX = null;
  function buildIndex() {
    INDEX = [];
    D.topics.forEach(t => t.sections.forEach(s => INDEX.push({ kind: '筆記', topic: t.id, title: s.title, text: s.text, href: `#/notes/${t.id}/${s.id}` })));
    D.cards.forEach(c => INDEX.push({ kind: '閃卡', topic: c.topic, title: stripTags(c.front), text: stripTags(c.back), card: c }));
    D.mcq.forEach(q => INDEX.push({ kind: 'MC', topic: q.topic, title: stripTags(q.stem).slice(0, 140), text: stripTags(q.options.join(' ') + ' ' + q.explanation), q }));
    D.short.forEach(s => INDEX.push({ kind: 'Section B', topic: s.topic, title: stripTags(s.question).slice(0, 140), text: stripTags(s.answer), href: `#/short/${s.topic}/${s.id}` }));
  }
  function search([q]) {
    q = (q || '').trim();
    document.getElementById('searchInput').value = q;
    if (!INDEX) buildIndex();
    const STOP = new Set(['a', 'an', 'the', 'of', 'and', 'or', 'to', 'in', 'on', 'for', 'is', 'are', 'by', 'at', 'as', 'vs']);
    const all = q.toLowerCase().split(/\s+/).filter(Boolean);
    const kept = all.filter(w => !STOP.has(w) && (w.length > 1 || /[^\x00-\x7f]/.test(w)));
    const terms = kept.length ? kept : all;
    const hits = !terms.length ? [] : INDEX.map(r => {
      const title = r.title.toLowerCase();
      const text = r.text.toLowerCase();
      if (!terms.every(w => title.includes(w) || text.includes(w))) return null;
      const score = terms.reduce((a, w) => a + (title.includes(w) ? 5 : 0) + (text.includes(w) ? 1 : 0), 0) + (r.kind === '筆記' ? 2 : 0);
      return { r, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 60);
    const re = terms.length ? new RegExp(`(${terms.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi') : null;
    const hl = s => (re ? esc(s).replace(re, '<mark>$1</mark>') : esc(s));
    const snippet = text => {
      const low = text.toLowerCase();
      const p = Math.max(0, low.indexOf(terms[0]) - 60);
      return (p > 0 ? '…' : '') + text.slice(p, p + 220) + (text.length > p + 220 ? '…' : '');
    };
    app.innerHTML = `<h1>🔎 「${esc(q)}」</h1><div class="panel">${hits.length ? hits.map(({ r }, k) => `<div class="result">
        <div class="small muted">${topicTag(r.topic)} <span class="tag">${r.kind}</span></div>
        <div><b>${r.href ? `<a href="${r.href}">${hl(r.title)}</a>` : hl(r.title)}</b></div>
        <div class="small">${hl(snippet(r.text))}</div>
        ${r.card ? `<details><summary class="small">睇答案</summary><div class="rich">${r.card.back}</div></details>` : ''}
        ${r.q ? `<details><summary class="small">睇答案同解釋</summary><div class="small">答案：<b>${LETTERS[r.q.answer]}</b>（${esc(stripTags(r.q.options[r.q.answer]))}）</div><div class="rich">${r.q.explanation}</div></details>` : ''}
      </div>`).join('') : '<p class="muted">冇結果。試下用英文 keyword（例如 "discontinued"、"current ratio"）。</p>'}</div>`;
  }

  route();
})();
