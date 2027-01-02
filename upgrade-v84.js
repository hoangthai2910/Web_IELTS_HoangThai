/* ==========================================================================
   Lucas Band 8.0 — Upgrade v84/v85 JS
   1. 3-Tier Deep Typing Studio inside the 120-Session Roadmap:
      • AUTO-ADVANCE after 0.8s on correct answer:
        1️⃣ Từ đơn → 2️⃣ Cụm từ (Collocation) → 3️⃣ Cả câu → Từ tiếp theo!
      • Auto-plays UK voice & auto-focuses input when advancing step
      • Persists exact position (idx, stage, batch offset) in localStorage
      • 50 QUALITY items per batch (filters out short pronouns/articles like you/he/she)
      • "🔄 Đổi bộ 50 từ mới" button for non-repeating fresh sets
      • Colored Word-Class tags (n/v/adj/adv/cụm) + Word Family + Syn/Ant
      • Real mechanical key-click + Anti-spoiler Listen mode + Error Log
      • Combo Streak + XP + Weekly Badge + 60s Blitz Mini-Game
   2. 4-Source Reputable IELTS Knowledge Vault (Ngọc Bách · Simon & Liz · Cambridge/BC/IDP · Native)
   Theme-safe (all 7 themes incl. Kindle Paper) & v74 audio-safe.
   ========================================================================== */
(() => {
  'use strict';

  const LS_V84 = 'lucas_v84_gamify';
  const LS_ERR = 'lucas_v84_errors';
  const LS_POS = 'lucas_v84_pos';
  const LS_BAND = 'lucas_v76_band';

  const STOP_WORDS = new Set([
    'i', 'me', 'my', 'you', 'your', 'he', 'him', 'his', 'she', 'her', 'it', 'its',
    'we', 'us', 'our', 'they', 'them', 'their', 'a', 'an', 'the', 'is', 'am', 'are',
    'was', 'were', 'be', 'to', 'of', 'in', 'on', 'at', 'for', 'and', 'or', 'but',
    'if', 'so', 'no', 'yes', 'do', 'did', 'go', 'up', 'by', 'as', 'this', 'that'
  ]);

  let gamify = (() => {
    try {
      const r = JSON.parse(localStorage.getItem(LS_V84) || '{}');
      return { xp: r.xp || 0, combo: r.combo || 0, best: r.best || 0, days: r.days || 1 };
    } catch { return { xp: 0, combo: 0, best: 0, days: 1 }; }
  })();

  let errors = (() => {
    try {
      const r = JSON.parse(localStorage.getItem(LS_ERR) || '[]');
      return Array.isArray(r) ? r : [];
    } catch { return []; }
  })();

  let pos = (() => {
    try {
      const r = JSON.parse(localStorage.getItem(LS_POS) || '{}');
      return { idx: Number(r.idx) || 0, stage: Number(r.stage) || 0, offset: Number(r.offset) || 0 };
    } catch { return { idx: 0, stage: 0, offset: 0 }; }
  })();

  function saveGamify() { try { localStorage.setItem(LS_V84, JSON.stringify(gamify)); } catch {} }
  function saveErrors() { try { localStorage.setItem(LS_ERR, JSON.stringify(errors.slice(0, 40))); } catch {} }
  function savePos() { try { localStorage.setItem(LS_POS, JSON.stringify(pos)); } catch {} }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function norm(s) {
    return String(s || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/[.,!?;:]+$/g, '').replace(/\s+/g, ' ').trim();
  }

  function say(text, lang = 'en-GB', rate = 0.92) {
    if (!text) return;
    if (typeof window.v52SpeakHD === 'function') window.v52SpeakHD(text, lang, rate);
    else if (typeof window.speakText === 'function') window.speakText(text, lang, rate);
  }

  let ac = null;
  function getCtx() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!ac) ac = new Ctx();
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    return ac;
  }

  function playClick() {
    if (typeof window.v62PlayMechClick === 'function') {
      try { window.v62PlayMechClick(); return; } catch {}
    }
    try {
      const ctx = getCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(160 + Math.random() * 40, ctx.currentTime);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.035);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch {}
  }

  function playSuccessChime() {
    try {
      const ctx = getCtx();
      if (!ctx) return;
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.06);
        gain.gain.setValueAtTime(0.065, ctx.currentTime + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.06 + 0.16);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.06);
        osc.stop(ctx.currentTime + i * 0.06 + 0.18);
      });
    } catch {}
  }

  function getGlobalVocab() {
    if (typeof BASE_VOCAB !== 'undefined' && Array.isArray(BASE_VOCAB)) {
      window.BASE_VOCAB = BASE_VOCAB;
      return BASE_VOCAB;
    }
    if (Array.isArray(window.BASE_VOCAB)) return window.BASE_VOCAB;
    return [];
  }

  function getBand() {
    try { return localStorage.getItem(LS_BAND) || '0-3.5'; } catch { return '0-3.5'; }
  }

  function posTag(item) {
    const p = String(item.pos || '').toLowerCase();
    if (p.includes('adj')) return { cls: 'adj', lbl: 'adj' };
    if (p.includes('adv')) return { cls: 'adv', lbl: 'adv' };
    if (p === 'v' || p.includes('verb')) return { cls: 'v', lbl: 'v' };
    if (p === 'n' || p.includes('noun')) return { cls: 'n', lbl: 'n' };
    return { cls: 'colloc', lbl: 'cụm' };
  }

  /* ========================================================================
     1. 3-TIER DEEP TYPING STUDIO (50 QUALITY ITEMS + AUTO-ADVANCE 0.8s)
     ======================================================================== */
  function buildDeck(offset = 0) {
    const all = getGlobalVocab().filter((it) => {
      const w = String(it?.word || '').trim().toLowerCase();
      if (!w || STOP_WORDS.has(w)) return false;
      if (!w.includes(' ') && w.length < 3) return false;
      return true;
    });
    const b = getBand();
    const filtered = all.filter((item) => {
      const bv = parseFloat(String(item.band || '5.0').split('-')[0]);
      if (isNaN(bv)) return b === '4.0-5.0';
      if (b === '0-3.5') return bv <= 4.5;
      if (b === '4.0-5.0') return bv >= 4.0 && bv <= 5.5;
      if (b === '5.5-6.5') return bv >= 5.5 && bv <= 6.8;
      return bv >= 6.8;
    });
    const pool = filtered.length >= 50 ? filtered : all;
    if (!pool.length) return [];
    const batchSize = Math.min(50, pool.length);
    const start = (offset * batchSize) % pool.length;
    const out = [];
    for (let i = 0; i < batchSize; i++) {
      const it = pool[(start + i) % pool.length];
      const w = String(it.word || '').trim();
      const firstToken = w.split(/\s+/).find((t) => t.length >= 3 && !STOP_WORDS.has(t.toLowerCase())) || w.split(/\s+/)[0] || w;
      const col = String(it.col || w).trim();
      const ex = String(it.ex || `We should practice ${col} every day.`).trim();
      out.push({
        single: firstToken.replace(/[.,!?;:]+$/g, ''),
        colloc: col,
        sentence: ex,
        meaning: String(it.meaning || '').split(/[;]/)[0].trim(),
        exVi: String(it.exVi || '').trim(),
        ipa: String(it.ipa || ''),
        topic: String(it.topic || 'General IELTS'),
        pos: posTag(it),
        family: String(it.family || ''),
        syn: String(it.syn || ''),
        tip: String(it.tip || ''),
        band: String(it.band || b)
      });
    }
    return out;
  }

  function mountDeepTypingStudio() {
    const tab = document.getElementById('tab-dashboard');
    if (!tab || document.getElementById('v84-deep-vocab')) return;
    const card = document.createElement('div');
    card.id = 'v84-deep-vocab';
    card.className = 'v84-card';

    let deck = buildDeck(pos.offset);
    let idx = Math.max(0, pos.idx);
    let stage = Math.min(2, Math.max(0, pos.stage));
    let listenMode = false;
    let revealed = false;
    let autoTimer = null;
    let gameActive = false;
    let gameTimer = null;
    let gameLeft = 60;
    let gameScore = 0;
    let showErrDrawer = false;

    const getTarget = (it) => (stage === 0 ? it.single : stage === 1 ? it.colloc : it.sentence);

    const render = (shouldFocus = false, shouldSpeak = false) => {
      if (!deck.length) deck = buildDeck(pos.offset);
      const it = deck[idx % Math.max(1, deck.length)] || {
        single: 'habit', colloc: 'build a daily habit', sentence: 'Daily practice helps you build a strong habit.',
        meaning: 'thói quen hằng ngày', exVi: 'Luyện tập mỗi ngày giúp xây thói quen vững chắc.',
        ipa: '/ˈhæb.ɪt/', topic: 'Daily Life', pos: { cls: 'n', lbl: 'n' }, family: '', syn: '', tip: '', band: '5.0'
      };
      const target = getTarget(it);
      const stageLabels = ['1️⃣ Từ đơn', '2️⃣ Cụm từ (Collocation)', '3️⃣ Cả câu ví dụ'];
      const pct = deck.length ? Math.round((((idx % deck.length) + 1) / deck.length) * 100) : 0;

      card.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px">
          <div>
            <span class="v51-j-badge">⌨️ v85 · GÕ SÂU 3 TẦNG TỰ ĐỘNG · 50 TỪ/LƯỢT</span>
            <h3 class="v76-title" style="margin-top:4px">Gõ đúng tự nhảy mượt: Từ đơn → Cụm từ → Cả câu → Từ tiếp</h3>
          </div>
          <div class="v76-btns">
            <button type="button" class="v76-btn ${listenMode ? 'warn active' : ''}" id="v84-listen-tgl">${listenMode ? '🎧 Nghe gõ' : '👁️ Có gợi ý'}</button>
            <button type="button" class="v76-btn" id="v84-new-batch">🔄 Đổi bộ 50 từ mới</button>
          </div>
        </div>

        <div class="v84-stats-bar">
          <span class="v84-stat-pill fire">🔥 Combo: ${gamify.combo}</span>
          <span class="v84-stat-pill">⚡ XP: ${gamify.xp}</span>
          <span class="v84-stat-pill">🏅 Kỷ lục: ${gamify.best}</span>
          <button type="button" class="v84-stat-pill" id="v84-err-tgl" style="cursor:pointer">📒 Từ hay sai (${errors.length})</button>
          <button type="button" class="v84-stat-pill" id="v84-game-tgl" style="cursor:pointer">⏱ Mini-game 60s</button>
        </div>

        <div class="v79-prog-track" style="margin:6px 0"><div class="v79-prog-fill" style="width:${pct}%"></div></div>

        ${showErrDrawer ? `
          <div class="v83-box" style="margin-bottom:8px">
            <strong>📒 Nhật ký Từ hay sai (ôn nhanh 5 phút):</strong>
            ${errors.length === 0 ? '<div style="margin-top:4px;font-size:12px;color:var(--text-secondary)">Chưa có từ sai — giữ vững phong độ nhé!</div>' : `
              <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
                ${errors.map((e) => `<button type="button" class="v76-btn" data-v84-sayerr="${esc(e)}" style="min-height:26px;padding:2px 8px">🔊 ${esc(e)}</button>`).join('')}
              </div>
              <button type="button" class="v76-btn" id="v84-err-clear" style="margin-top:6px;min-height:26px;font-size:11px">Xóa nhật ký</button>
            `}
          </div>
        ` : ''}

        ${gameActive ? `<div class="v84-game-box" id="v84-game-area"></div>` : ''}

        <div class="v84-topic-hdr">
          <span>📂 ${esc(it.topic)}</span>
          <span class="v84-pos ${it.pos.cls}">${esc(it.pos.lbl)}</span>
          <span>Band ${esc(it.band)}</span>
          <span>· Mục ${(idx % deck.length) + 1}/${deck.length} (${pct}%)</span>
        </div>

        <div class="v84-stage-strip">
          ${stageLabels.map((lbl, si) => `<button type="button" class="v84-stage-btn ${si === stage ? 'active' : ''}" data-v84-st="${si}">${lbl}</button>`).join('')}
        </div>

        <div class="v84-typing-box" id="v84-tbox">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px">
            <div style="font-size:13px;font-weight:700">
              ${listenMode && !revealed
                ? '🎧 <em>Đang ẩn gợi ý — bấm nghe rồi tự gõ lại!</em>'
                : `🇻🇳 <strong>${esc(it.meaning)}</strong> <small style="color:var(--text-secondary)">${esc(it.ipa)}</small>`}
            </div>
            <div class="v76-btns">
              <button type="button" class="v76-btn pri" id="v84-say-uk">UK</button>
              <button type="button" class="v76-btn" id="v84-say-us">US</button>
              <button type="button" class="v76-btn" id="v84-say-sl">Chậm</button>
            </div>
          </div>

          ${!listenMode || revealed ? `<div style="font-size:12px;color:var(--text-secondary)">Độ dài: <b>${target.split(/\s+/).length}</b> từ${stage === 2 && it.exVi ? ` · Dịch câu: ${esc(it.exVi)}` : ''}</div>` : ''}

          <input type="text" class="v84-input" id="v84-in" placeholder="Gõ ${stage === 0 ? 'từ đơn' : stage === 1 ? 'cụm từ' : 'cả câu'} rồi bấm Enter (tự chuyển sau 0.8s)..." autocomplete="off" spellcheck="false" />

          <div class="v76-btns">
            <button type="button" class="v76-btn pri" id="v84-chk">✓ Kiểm tra</button>
            <button type="button" class="v76-btn" id="v84-hint">👁️ Xem đáp án</button>
            <button type="button" class="v76-btn" id="v84-next-word">Từ tiếp →</button>
          </div>
          <div id="v84-fb"></div>

          ${revealed ? `
            <div class="v76-explain-panel">
              <div><strong>Đáp án đúng:</strong> ${esc(target)}</div>
              <div>🇻🇳 ${esc(it.meaning)}${it.exVi ? ` · ↳ ${esc(it.exVi)}` : ''}</div>
              ${it.family ? `<div>🧬 <b>Word Family:</b> ${esc(it.family)}</div>` : ''}
              ${it.syn ? `<div>🔄 ${esc(it.syn)}</div>` : ''}
              ${it.tip ? `<div style="color:var(--accent);font-weight:700">💡 ${esc(it.tip)}</div>` : ''}
            </div>
          ` : ''}
        </div>
      `;

      // Wire events
      card.querySelector('#v84-listen-tgl').onclick = () => { listenMode = !listenMode; revealed = false; render(true, false); };
      card.querySelector('#v84-new-batch').onclick = () => {
        clearTimeout(autoTimer);
        pos.offset += 1; pos.idx = 0; pos.stage = 0; savePos();
        deck = buildDeck(pos.offset); idx = 0; stage = 0; revealed = false;
        render(true, true);
      };
      card.querySelector('#v84-err-tgl').onclick = () => { showErrDrawer = !showErrDrawer; render(); };
      card.querySelectorAll('[data-v84-sayerr]').forEach((b) => { b.onclick = () => say(b.dataset.v84Sayerr, 'en-GB', 0.9); });
      const clrBtn = card.querySelector('#v84-err-clear');
      if (clrBtn) clrBtn.onclick = () => { errors = []; saveErrors(); render(); };

      card.querySelectorAll('[data-v84-st]').forEach((b) => {
        b.onclick = () => { clearTimeout(autoTimer); stage = Number(b.dataset.v84St); pos.stage = stage; savePos(); revealed = false; render(true, true); };
      });
      card.querySelector('#v84-say-uk').onclick = () => say(target, 'en-GB', 0.92);
      card.querySelector('#v84-say-us').onclick = () => say(target, 'en-US', 0.92);
      card.querySelector('#v84-say-sl').onclick = () => say(target, 'en-GB', 0.72);
      card.querySelector('#v84-next-word').onclick = () => {
        clearTimeout(autoTimer);
        idx = (idx + 1) % deck.length; stage = 0; pos.idx = idx; pos.stage = 0; savePos(); revealed = false;
        render(true, true);
      };

      const inp = card.querySelector('#v84-in');
      const fb = card.querySelector('#v84-fb');
      if (shouldFocus && inp) setTimeout(() => inp.focus(), 40);
      if (shouldSpeak) say(target, 'en-GB', 0.92);

      const checkAns = () => {
        const userVal = norm(inp.value);
        const goalVal = norm(target);
        if (!userVal) return;
        if (userVal === goalVal) {
          clearTimeout(autoTimer);
          gamify.combo += 1;
          gamify.xp += 10 + (stage * 5);
          if (gamify.combo > gamify.best) gamify.best = gamify.combo;
          saveGamify();
          playSuccessChime();
          const nextLabel = stage < 2 ? `Tự sang bước ${stage + 2} sau 0.8s...` : 'Xong 3 tầng! Tự sang từ mới sau 0.8s...';
          fb.innerHTML = `<div class="v76-fb ok">✅ Chính xác (+${10 + stage * 5} XP)! ${nextLabel}</div>`;
          card.querySelector('#v84-tbox')?.classList.add('v84-pop');
          autoTimer = setTimeout(() => {
            if (stage < 2) {
              stage += 1;
            } else {
              stage = 0;
              idx = (idx + 1) % deck.length;
            }
            pos.idx = idx; pos.stage = stage; savePos();
            revealed = false;
            render(true, true);
          }, 800);
        } else {
          gamify.combo = 0;
          saveGamify();
          if (!errors.includes(target)) { errors.unshift(target); saveErrors(); }
          fb.innerHTML = `<div class="v76-fb bad">❌ Chưa khớp (đã lưu vào Nhật ký Từ hay sai). Nghe lại hoặc bấm Xem đáp án nhé!</div>`;
        }
      };

      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); checkAns(); return; }
        playClick();
      });
      card.querySelector('#v84-chk').onclick = checkAns;
      card.querySelector('#v84-hint').onclick = () => { revealed = true; render(); };

      // 60-second Mini-Game
      card.querySelector('#v84-game-tgl').onclick = () => {
        gameActive = !gameActive;
        clearInterval(gameTimer);
        if (gameActive) { gameLeft = 60; gameScore = 0; startGame(); }
        else render();
      };

      const startGame = () => {
        render();
        const mountQ = () => {
          const area = card.querySelector('#v84-game-area');
          if (!area || !gameActive) return;
          const qItem = deck[Math.floor(Math.random() * deck.length)];
          const others = deck.filter((x) => x.meaning !== qItem.meaning).slice(0, 2);
          const opts = [qItem.meaning, ...others.map((o) => o.meaning)].sort(() => Math.random() - 0.5);
          area.innerHTML = `
            <div style="display:flex;justify-content:space-between;font-weight:800;font-size:12.5px">
              <span>⚡ Blitz 60s · Điểm: ${gameScore}</span>
              <span id="v84-gt">${gameLeft}s</span>
            </div>
            <div style="font-size:15px;font-weight:800;margin:6px 0;color:var(--accent)">${esc(qItem.colloc)}</div>
            <div class="v76-btns">${opts.map((op) => `<button type="button" class="v76-btn" data-v84-gop="${esc(op)}">${esc(op)}</button>`).join('')}</div>
          `;
          area.querySelectorAll('[data-v84-gop]').forEach((b) => {
            b.onclick = () => {
              if (b.dataset.v84Gop === qItem.meaning) { gameScore += 1; gamify.xp += 5; saveGamify(); }
              mountQ();
            };
          });
        };
        mountQ();
        gameTimer = setInterval(() => {
          gameLeft -= 1;
          const el = card.querySelector('#v84-gt');
          if (el) el.textContent = `${gameLeft}s`;
          if (gameLeft <= 0) {
            clearInterval(gameTimer);
            const area = card.querySelector('#v84-game-area');
            if (area) area.innerHTML = `<strong>🏁 Hết giờ! Điểm Blitz 60s: ${gameScore} câu đúng (+${gameScore * 5} XP)</strong>`;
          }
        }, 1000);
      };
    };

    render();
    document.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('[data-v76-band]')) {
        clearTimeout(autoTimer);
        pos.idx = 0; pos.stage = 0; savePos();
        deck = buildDeck(pos.offset);
        idx = 0; stage = 0; revealed = false;
        setTimeout(() => render(false, false), 80);
      }
    });
    tab.insertBefore(card, tab.firstChild);
  }

  /* ========================================================================
     2. 4-SOURCE REPUTABLE IELTS VAULT (#tab-writing)
     ======================================================================== */
  const VAULT_SOURCES = {
    nb: {
      title: 'IELTS Ngọc Bách · Task 1 (Biểu đồ · Bản đồ · Quy trình) & Task 2',
      items: [
        { tag: 'Task 1 · Map (Bản đồ)', en: 'The eastern park was cleared and converted into a modern pedestrian plaza with dedicated cycling paths.', vi: 'Công viên phía đông được giải phóng và chuyển đổi thành quảng trường đi bộ hiện đại có làn xe đạp riêng.' },
        { tag: 'Task 1 · Process (Quy trình)', en: 'Subsequently, the harvested beans are sun-dried for a fortnight before being ground into fine powder.', vi: 'Tiếp theo, hạt thu hoạch được phơi nắng hai tuần trước khi nghiền thành bột mịn.' },
        { tag: 'Task 2 · Opinion 8.0', en: 'Although automated tools streamline routine office tasks, human judgment remains irreplaceable in ethical decisions.', vi: 'Dù công cụ tự động tinh gọn việc văn phòng lặp lại, phán đoán con người vẫn không thể thay thế trong quyết định đạo đức.' }
      ]
    },
    simon: {
      title: 'IELTS Simon & Liz · Câu gọn rõ ăn điểm 7.0–7.5 & Tránh bẫy',
      items: [
        { tag: 'Simon · Công thức 4 đoạn', en: 'Intro (2 câu: Paraphrase + Opinion) → Body 1 (1 ý lớn + Explain + Example) → Body 2 (Ý đối lập/mở rộng) → Conclusion (1–2 câu chốt lại).', vi: 'Không viết lan man! Mỗi đoạn Body chỉ cần 1–2 ý triển khai thật sâu.' },
        { tag: 'Liz · Bẫy Reading TFNG', en: 'Never assume facts from outside knowledge. If the passage omits the claim, the answer is always NOT GIVEN.', vi: 'Tuyệt đối không suy diễn ngoài bài. Bài không nhắc tới chi tiết đó → chọn NOT GIVEN.' },
        { tag: 'Liz · Bẫy Listening', en: 'Listen for pivot words like "however", "actually", and "sorry, I meant" — they almost always signal the final answer.', vi: 'Lắng nghe kỹ từ đổi ý: câu nói ngay sau chúng thường là đáp án chốt.' }
      ]
    },
    bc: {
      title: 'Cambridge / British Council / IDP · 4 Tiêu chí chấm điểm thật',
      items: [
        { tag: 'TR / TA (Trả lời đúng đề)', en: 'Answer every part of the prompt clearly with a consistent position throughout your essay.', vi: 'Trả lời đủ mọi vế của đề bài và giữ lập trường xuyên suốt từ mở đến kết.' },
        { tag: 'CC (Mạch lạc liên kết)', en: 'Use logical paragraphing and natural connectors (However, Consequently, Whereas) without overusing them.', vi: 'Chia đoạn hợp lý và nối câu tự nhiên — không nhồi từ nối máy móc.' },
        { tag: 'LR & GRA (Từ vựng & Ngữ pháp)', en: 'Combine accurate collocations with a flexible mix of simple and complex sentences.', vi: 'Kết hợp collocation chuẩn với câu đơn + câu phức đa dạng, hạn chế lỗi nhỏ lặp lại.' }
      ]
    },
    native: {
      title: 'Tiếng Anh Bản Xứ · Nói lịch sự & tự nhiên như người nước ngoài',
      items: [
        { tag: 'Từ chối khéo', en: 'I really appreciate the offer, though I’m afraid my schedule is fully booked this week.', vi: 'Tôi rất cảm kích lời mời, nhưng e rằng lịch tuần này của tôi kín mất rồi.' },
        { tag: 'Đề xuất lịch sự', en: 'Would you be open to trying a shorter meeting slot tomorrow morning?', vi: 'Bạn có thấy ổn nếu mình thử họp ngắn hơn vào sáng mai không?' }
      ]
    }
  };

  function mountTrustedVault() {
    const tab = document.getElementById('tab-writing');
    if (!tab || document.getElementById('v84-trusted-vault')) return;
    const card = document.createElement('div');
    card.id = 'v84-trusted-vault';
    card.className = 'v84-card';
    let cur = 'nb';

    const render = () => {
      const s = VAULT_SOURCES[cur];
      card.innerHTML = `
        <span class="v51-j-badge">🏆 v84 · KHO TINH HOA 4 NGUỒN IELTS UY TÍN NHẤT</span>
        <h3 class="v76-title" style="margin-top:4px">${esc(s.title)}</h3>
        <div class="v84-vault-tabs">
          <button type="button" class="v84-vtab ${cur === 'nb' ? 'active' : ''}" data-v84-vt="nb">📚 Ngọc Bách</button>
          <button type="button" class="v84-vtab ${cur === 'simon' ? 'active' : ''}" data-v84-vt="simon">🎯 Simon &amp; Liz</button>
          <button type="button" class="v84-vtab ${cur === 'bc' ? 'active' : ''}" data-v84-vt="bc">🏛️ Cambridge / BC / IDP</button>
          <button type="button" class="v84-vtab ${cur === 'native' ? 'active' : ''}" data-v84-vt="native">🌍 Bản xứ</button>
        </div>
        <div class="v83-grid cols-2">
          ${s.items.map((it) => `
            <div class="v83-box">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <span class="v65-pill" style="font-size:10.5px">${esc(it.tag)}</span>
                <button type="button" class="v76-btn pri" data-v84-vsay="${esc(it.en)}" style="min-height:24px;padding:2px 7px">UK</button>
              </div>
              <div style="margin-top:5px"><em>“${esc(it.en)}”</em></div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:3px">↳ ${esc(it.vi)}</div>
            </div>
          `).join('')}
        </div>
      `;
      card.querySelectorAll('[data-v84-vt]').forEach((b) => { b.onclick = () => { cur = b.dataset.v84Vt; render(); }; });
      card.querySelectorAll('[data-v84-vsay]').forEach((b) => { b.onclick = () => say(b.dataset.v84Vsay, 'en-GB', 0.9); });
    };
    render();
    tab.appendChild(card);
  }

  function boot() {
    setTimeout(() => {
      mountDeepTypingStudio();
      mountTrustedVault();
    }, 1500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
