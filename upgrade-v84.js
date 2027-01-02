/* ==========================================================================
   Lucas Band 8.0 — Upgrade v84/v87 JS
   - STRICT 3-LAYER ENGLISH (Word ≠ Collocation ≠ Sentence)
   - STRICT 3-LAYER VIETNAMESE MEANINGS (meaning / collocVi / exVi)
     shown accurately for each stage in BOTH prompt and answer reveal!
   - Auto-advance after 0.8s + auto UK voice + auto-focus
   - "🔁 Nghe cả 3 tầng" button + Ctrl+Enter / Alt+R shortcuts
   - "↺ Đặt lại" quick reset button + 100-item batch switcher
   - 3-dot progress (● ● ●) + speed selector (0.72/0.92/1.1×) + +30 XP bonus
   - 4-Source Reputable IELTS Knowledge Vault (#tab-writing)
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
      return { xp: r.xp || 0, combo: r.combo || 0, best: r.best || 0, wordsTyped: r.wordsTyped || 0, days: r.days || 1 };
    } catch { return { xp: 0, combo: 0, best: 0, wordsTyped: 0, days: 1 }; }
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
      return { idx: Number(r.idx) || 0, stage: Number(r.stage) || 0, offset: Number(r.offset) || 0, speed: Number(r.speed) || 0.92 };
    } catch { return { idx: 0, stage: 0, offset: 0, speed: 0.92 }; }
  })();

  function saveGamify() { try { localStorage.setItem(LS_V84, JSON.stringify(gamify)); } catch {} }
  function saveErrors() { try { localStorage.setItem(LS_ERR, JSON.stringify(errors.slice(0, 50))); } catch {} }
  function savePos() { try { localStorage.setItem(LS_POS, JSON.stringify(pos)); } catch {} }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function norm(s) {
    return String(s || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/[.,!?;:]+$/g, '').replace(/\s+/g, ' ').trim();
  }

  function say(text, lang = 'en-GB', rate = pos.speed || 0.92) {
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

  function playSuccessChime(big = false) {
    try {
      const ctx = getCtx();
      if (!ctx) return;
      const notes = big ? [523.25, 659.25, 783.99, 1046.5] : [523.25, 659.25, 783.99];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.055);
        gain.gain.setValueAtTime(0.065, ctx.currentTime + i * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.055 + 0.16);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.055);
        osc.stop(ctx.currentTime + i * 0.055 + 0.18);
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

  function extractDistinctColloc(single, rawCol, sentence) {
    const nSingle = norm(single);
    const nSent = norm(sentence);
    const c = String(rawCol || '').trim().replace(/[.,!?;:]+$/g, '');
    if (c && c.split(/\s+/).length >= 2 && norm(c) !== nSingle && norm(c) !== nSent) return c;
    const tokens = String(sentence || '').replace(/[.,!?;:]+/g, ' ').trim().split(/\s+/).filter(Boolean);
    if (tokens.length >= 3) {
      let at = tokens.findIndex((t) => norm(t).startsWith(nSingle.slice(0, 4)));
      if (at < 0) at = Math.floor(tokens.length / 2);
      const start = Math.max(0, Math.min(tokens.length - 3, at - 1));
      const slice = tokens.slice(start, start + 3).join(' ');
      if (norm(slice) !== nSingle && norm(slice) !== nSent) return slice;
    }
    return '';
  }

  function buildDeck(offset = 0) {
    const all = getGlobalVocab().filter((it) => {
      const w = String(it?.word || '').trim().toLowerCase();
      if (!w || STOP_WORDS.has(w)) return false;
      if (!w.includes(' ') && w.length < 3) return false;
      return true;
    });

    const rich = [];
    const fallback = [];
    const seen = new Set();

    for (const it of all) {
      const w = String(it.word || '').trim();
      const firstToken = w.split(/\s+/).find((t) => t.length >= 3 && !STOP_WORDS.has(t.toLowerCase())) || w.split(/\s+/)[0] || w;
      const single = firstToken.replace(/[.,!?;:]+$/g, '');
      const sentence = String(it.ex || '').trim();
      if (!sentence || sentence.split(/\s+/).length < 5) continue;
      const colloc = extractDistinctColloc(single, it.col || (w.includes(' ') ? w : ''), sentence);
      if (!colloc) continue;
      const n1 = norm(single), n2 = norm(colloc), n3 = norm(sentence);
      if (!n1 || !n2 || !n3 || n1 === n2 || n2 === n3 || n1 === n3) continue;
      if (seen.has(n2)) continue;
      seen.add(n2);

      const singleVi = String(it.meaning || '').split(/[;]/)[0].trim();
      const collocVi = String(it.colVi || it.collocVi || '').trim();
      const exVi = String(it.exVi || '').trim();
      const rec = {
        single, colloc, sentence,
        meaning: singleVi,
        collocVi: collocVi || '',
        exVi: exVi || '',
        ipa: String(it.ipa || ''),
        topic: String(it.topic || 'General IELTS'),
        pos: posTag(it),
        family: String(it.family || ''),
        syn: String(it.syn || ''),
        tip: String(it.tip || ''),
        band: String(it.band || '5.0'),
        isRich3: Boolean(singleVi && collocVi && exVi)
      };
      if (typeof window.v89PatchVi === 'function') window.v89PatchVi(rec);
      rec.isRich3 = Boolean(rec.meaning && rec.collocVi && rec.exVi);
      if (rec.isRich3) rich.push(rec);
      else if (singleVi && exVi) fallback.push(rec);
    }

    const combined = rich.length >= 30 ? rich : [...rich, ...fallback];
    const b = getBand();
    const filtered = combined.filter((item) => {
      const bv = parseFloat(String(item.band || '5.0').split('-')[0]);
      if (isNaN(bv)) return true;
      if (b === '0-3.5') return bv <= 4.5;
      if (b === '4.0-5.0') return bv >= 4.0 && bv <= 5.5;
      if (b === '5.5-6.5') return bv >= 5.5 && bv <= 6.8;
      return bv >= 6.8;
    });

    const pool = filtered.length >= 20 ? filtered : combined;
    if (!pool.length) return [];
    const batchSize = Math.min(100, pool.length);
    const start = (offset * batchSize) % pool.length;
    const out = [];
    for (let i = 0; i < batchSize; i++) out.push(pool[(start + i) % pool.length]);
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
    let doneStages = new Set();
    let listenMode = false;
    let revealed = false;
    let autoTimer = null;
    let gameActive = false;
    let gameTimer = null;
    let gameLeft = 60;
    let gameScore = 0;
    let showErrDrawer = false;

    const getTarget = (it) => (stage === 0 ? it.single : stage === 1 ? it.colloc : it.sentence);
    const getStageVi = (it) => {
      if (stage === 0) return { lbl: 'TỪ ĐƠN', vi: it.meaning };
      if (stage === 1) return { lbl: 'CẢ CỤM', vi: it.collocVi || it.meaning };
      return { lbl: 'CẢ CÂU', vi: it.exVi || it.collocVi || it.meaning };
    };

    const render = (shouldFocus = false, shouldSpeak = false) => {
      if (!deck.length) deck = buildDeck(pos.offset);
      const it = deck[idx % Math.max(1, deck.length)] || {
        single: 'friend', colloc: 'a close friend', sentence: 'I have a close friend at school.',
        meaning: 'bạn bè', collocVi: 'một người bạn thân thiết', exVi: 'Tôi có một người bạn thân ở trường.',
        ipa: '/frend/', topic: 'Society', pos: { cls: 'n', lbl: 'n' }, family: '', syn: '', tip: '', band: '3.5'
      };
      const target = getTarget(it);
      const stVi = getStageVi(it);
      const stageLabels = ['1️⃣ Từ đơn', '2️⃣ Cụm từ (2–4 từ)', '3️⃣ Cả câu ví dụ'];
      const pct = deck.length ? Math.round((((idx % deck.length) + 1) / deck.length) * 100) : 0;
      const dots = [0, 1, 2].map((s) => `<span style="display:inline-block;width:10px;height:10px;border-radius:999px;background:${doneStages.has(s) ? '#16a34a' : (s === stage ? 'var(--accent,#0e5a54)' : 'rgba(14,90,84,0.2)')}"></span>`).join(' ');

      card.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px">
          <div>
            <span class="v51-j-badge">⌨️ v89 · GÕ SÂU 3 TẦNG + PHÂN TÍCH THÌ &amp; S+V+O + SRS</span>
            <h3 class="v76-title" style="margin-top:4px">Từ đơn ≠ Cụm từ ≠ Cả câu · Giải thích loại từ, thì &amp; giới từ</h3>
          </div>
          <div class="v76-btns">
            <button type="button" class="v76-btn ${listenMode ? 'warn active' : ''}" id="v84-listen-tgl">${listenMode ? '🎧 Nghe gõ' : '👁️ Có gợi ý'}</button>
            <button type="button" class="v76-btn" id="v84-new-batch">🔄 Đổi bộ mới</button>
            <button type="button" class="v76-btn" id="v87-reset-btn" title="Đặt lại bộ lọc & vị trí">↺ Đặt lại</button>
          </div>
        </div>

        <div class="v84-stats-bar">
          <span class="v84-stat-pill fire">🔥 Combo: ${gamify.combo}</span>
          <span class="v84-stat-pill">⚡ XP: ${gamify.xp}</span>
          <span class="v84-stat-pill">⌨️ Đã gõ: ${gamify.wordsTyped}</span>
          <button type="button" class="v84-stat-pill" id="v84-err-tgl" style="cursor:pointer">📒 Ôn từ hay sai (${errors.length})</button>
          <button type="button" class="v84-stat-pill v89-srs-btn ${((typeof window.v89GetDueCount === 'function' ? window.v89GetDueCount() : 0) > 0) ? 'has-due' : ''}" id="v89-srs-open" style="cursor:pointer">🔁 Ôn SRS (${typeof window.v89GetDueCount === 'function' ? window.v89GetDueCount() : 0}/${typeof window.v89GetSrsTotal === 'function' ? window.v89GetSrsTotal() : 0})</button>
          <button type="button" class="v84-stat-pill" id="v84-game-tgl" style="cursor:pointer">⏱ Blitz 60s</button>
        </div>

        <div class="v79-prog-track" style="margin:6px 0"><div class="v79-prog-fill" style="width:${pct}%"></div></div>

        ${showErrDrawer ? `
          <div class="v83-box" style="margin-bottom:8px">
            <strong>📒 Nhật ký Từ hay sai:</strong>
            ${errors.length === 0 ? '<div style="margin-top:4px;font-size:12px;color:var(--text-secondary)">Chưa có từ sai — giữ vững phong độ!</div>' : `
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
          <span>· Mục ${(idx % deck.length) + 1}/${deck.length}</span>
          <span style="margin-left:auto;display:inline-flex;align-items:center;gap:4px">${dots}</span>
        </div>

        <div class="v84-stage-strip">
          ${stageLabels.map((lbl, si) => `<button type="button" class="v84-stage-btn ${si === stage ? 'active' : ''} ${doneStages.has(si) ? 'done' : ''}" data-v84-st="${si}">${doneStages.has(si) ? '✅ ' : ''}${lbl}</button>`).join('')}
        </div>

        <div class="v84-typing-box" id="v84-tbox">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px">
            <div style="font-size:13.5px;font-weight:700;line-height:1.45">
              ${listenMode && !revealed
                ? '🎧 <em>Đang ẩn gợi ý — bấm nghe rồi tự gõ lại!</em>'
                : `<span class="v87-vi-badge">${esc(stVi.lbl)}</span><strong>${esc(stVi.vi)}</strong> ${stage === 0 ? `<small style="color:var(--text-secondary)">${esc(it.ipa)}</small>` : ''}`}
            </div>
            <div class="v76-btns">
              <button type="button" class="v76-btn pri" id="v84-say-uk">UK</button>
              <button type="button" class="v76-btn" id="v84-say-us">US</button>
              <button type="button" class="v76-btn" id="v87-say-all" title="Đọc liền Từ đơn → Cụm từ → Cả câu">🔁 Nghe cả 3 tầng</button>
              ${[0.72, 0.92, 1.1].map((sp) => `<button type="button" class="v76-btn ${pos.speed === sp ? 'pri' : ''}" data-v84-spd="${sp}" style="padding:3px 7px;font-size:11px">${sp}×</button>`).join('')}
            </div>
          </div>

          ${!listenMode || revealed ? `<div style="font-size:12px;color:var(--text-secondary)">Độ dài: <b>${target.split(/\s+/).length}</b> từ · Phím tắt: <code>Ctrl+Enter</code> kiểm tra · <code>Alt+R</code> nghe lại</div>` : ''}

          <input type="text" class="v84-input" id="v84-in" placeholder="Gõ ${stage === 0 ? 'từ đơn' : stage === 1 ? 'cụm từ' : 'cả câu'} rồi bấm Enter (tự chuyển 0.8s)..." autocomplete="off" spellcheck="false" />

          <div class="v76-btns">
            <button type="button" class="v76-btn pri" id="v84-chk">✓ Kiểm tra</button>
            <button type="button" class="v76-btn" id="v84-hint">👁️ Xem đáp án</button>
            <button type="button" class="v76-btn" id="v84-next-word">Từ tiếp →</button>
          </div>
          <div id="v84-fb"></div>

          ${revealed ? `
            <div class="v76-explain-panel">
              <div><strong>Đáp án đúng (${esc(stVi.lbl)}):</strong> ${esc(target)}</div>
              <div style="margin-top:4px"><span class="v87-vi-badge">TỪ ĐƠN</span><b>${esc(it.single)}</b> = ${esc(it.meaning)}</div>
              <div style="margin-top:2px"><span class="v87-vi-badge">CẢ CỤM</span><b>${esc(it.colloc)}</b> = ${esc(it.collocVi || it.meaning)}</div>
              <div style="margin-top:2px"><span class="v87-vi-badge">CẢ CÂU</span><em>${esc(it.sentence)}</em> → ${esc(it.exVi || it.collocVi || it.meaning)}</div>
              ${it.family ? `<div style="margin-top:3px">🧬 <b>Word Family:</b> ${esc(it.family)}</div>` : ''}
              ${it.syn ? `<div>🔄 ${esc(it.syn)}</div>` : ''}
              ${it.tip ? `<div style="color:var(--accent);font-weight:700;margin-top:2px">💡 ${esc(it.tip)}</div>` : ''}
              <div id="v88-host-col"></div>
              <div id="v88-host"></div>
            </div>
          ` : ''}
        </div>
      `;

      if (revealed) {
        const v88ColHost = card.querySelector('#v88-host-col');
        if (v88ColHost && typeof window.v88RenderAnalyzer === 'function') {
          window.v88RenderAnalyzer(v88ColHost, it.colloc, 'PHÂN TÍCH CỤM TỪ (TẦNG 2)');
        }
        const v88Host = card.querySelector('#v88-host');
        if (v88Host && typeof window.v88RenderAnalyzer === 'function') {
          window.v88RenderAnalyzer(v88Host, it.sentence, 'PHÂN TÍCH CẤU TRÚC CÂU & THÌ (TẦNG 3)');
        }
      }

      // Wire events
      card.querySelector('#v84-listen-tgl').onclick = () => { listenMode = !listenMode; revealed = false; render(true, false); };
      card.querySelector('#v84-new-batch').onclick = () => {
        clearTimeout(autoTimer);
        pos.offset += 1; pos.idx = 0; pos.stage = 0; savePos();
        deck = buildDeck(pos.offset); idx = 0; stage = 0; doneStages = new Set(); revealed = false;
        render(true, true);
      };
      card.querySelector('#v87-reset-btn').onclick = () => {
        clearTimeout(autoTimer);
        pos = { idx: 0, stage: 0, offset: 0, speed: 0.92 }; savePos();
        deck = buildDeck(0); idx = 0; stage = 0; doneStages = new Set(); listenMode = false; revealed = false;
        render(true, false);
      };
      card.querySelector('#v84-err-tgl').onclick = () => { showErrDrawer = !showErrDrawer; render(); };
      const srsBtn = card.querySelector('#v89-srs-open');
      if (srsBtn) srsBtn.onclick = () => { if (typeof window.v89OpenSrsModal === 'function') window.v89OpenSrsModal(); };
      card.querySelectorAll('[data-v84-sayerr]').forEach((b) => { b.onclick = () => say(b.dataset.v84Sayerr, 'en-GB', pos.speed); });
      const clrBtn = card.querySelector('#v84-err-clear');
      if (clrBtn) clrBtn.onclick = () => { errors = []; saveErrors(); render(); };

      card.querySelectorAll('[data-v84-spd]').forEach((b) => {
        b.onclick = () => { pos.speed = Number(b.dataset.v84Spd); savePos(); render(false, false); say(target, 'en-GB', pos.speed); };
      });
      card.querySelectorAll('[data-v84-st]').forEach((b) => {
        b.onclick = () => { clearTimeout(autoTimer); stage = Number(b.dataset.v84St); pos.stage = stage; savePos(); revealed = false; render(true, true); };
      });
      card.querySelector('#v84-say-uk').onclick = () => say(target, 'en-GB', pos.speed);
      card.querySelector('#v84-say-us').onclick = () => say(target, 'en-US', pos.speed);
      card.querySelector('#v87-say-all').onclick = () => say(`${it.single}. ${it.colloc}. ${it.sentence}`, 'en-GB', pos.speed);
      card.querySelector('#v84-next-word').onclick = () => {
        clearTimeout(autoTimer);
        idx = (idx + 1) % deck.length; stage = 0; doneStages = new Set(); pos.idx = idx; pos.stage = 0; savePos(); revealed = false;
        render(true, true);
      };

      const inp = card.querySelector('#v84-in');
      const fb = card.querySelector('#v84-fb');
      if (shouldFocus && inp) setTimeout(() => inp.focus(), 40);
      if (shouldSpeak) say(target, 'en-GB', pos.speed);

      const checkAns = () => {
        const userVal = norm(inp.value);
        const goalVal = norm(target);
        if (!userVal) return;
        if (userVal === goalVal) {
          clearTimeout(autoTimer);
          doneStages.add(stage);
          gamify.combo += 1;
          gamify.wordsTyped += 1;
          const allThreeDone = doneStages.size === 3;
          const bonus = allThreeDone ? 30 : (10 + stage * 5);
          gamify.xp += bonus;
          if (gamify.combo > gamify.best) gamify.best = gamify.combo;
          saveGamify();
          playSuccessChime(allThreeDone);
          const msg = allThreeDone
            ? `🎉 Xong đủ 3 tầng (+30 XP)! Tự sang từ mới sau 0.8s...`
            : `✅ Chính xác (+${bonus} XP)! ${stVi.vi} · Tự sang bước ${stage + 2}...`;
          fb.innerHTML = `<div class="v76-fb ok">${msg}</div>`;
          card.querySelector('#v84-tbox')?.classList.add('v84-pop');
          autoTimer = setTimeout(() => {
            if (stage < 2) { stage += 1; } else { stage = 0; doneStages = new Set(); idx = (idx + 1) % deck.length; }
            pos.idx = idx; pos.stage = stage; savePos(); revealed = false;
            render(true, true);
          }, 800);
        } else {
          gamify.combo = 0;
          saveGamify();
          if (!errors.includes(target)) { errors.unshift(target); saveErrors(); }
          if (typeof window.v89RecordWrong === 'function') window.v89RecordWrong(target, stVi.vi, stage);
          fb.innerHTML = `<div class="v76-fb bad">❌ Chưa khớp (đã đưa vào lịch Ôn SRS sau 5 phút). Nghe lại hoặc bấm Xem đáp án nhé!</div>`;
        }
      };

      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); checkAns(); return; }
        if (e.altKey && e.key.toLowerCase() === 'r') { e.preventDefault(); say(target, 'en-GB', pos.speed); return; }
        playClick();
      });
      card.querySelector('#v84-chk').onclick = checkAns;
      card.querySelector('#v84-hint').onclick = () => { revealed = true; render(); };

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
          const others = deck.filter((x) => (x.collocVi || x.meaning) !== (qItem.collocVi || qItem.meaning)).slice(0, 2);
          const qRight = qItem.collocVi || qItem.meaning;
          const opts = [qRight, ...others.map((o) => o.collocVi || o.meaning)].sort(() => Math.random() - 0.5);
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
              if (b.dataset.v84Gop === qRight) { gameScore += 1; gamify.xp += 5; saveGamify(); }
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
        idx = 0; stage = 0; doneStages = new Set(); revealed = false;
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
      title: 'IELTS Ngọc Bách · Task 1 & Task 2',
      items: [
        { tag: 'Task 1 · Map', en: 'The eastern park was cleared and converted into a modern pedestrian plaza with dedicated cycling paths.', vi: 'Công viên phía đông được giải phóng và chuyển đổi thành quảng trường đi bộ hiện đại có làn xe đạp riêng.' },
        { tag: 'Task 1 · Process', en: 'Subsequently, the harvested beans are sun-dried for a fortnight before being ground into fine powder.', vi: 'Tiếp theo, hạt thu hoạch được phơi nắng hai tuần trước khi nghiền thành bột mịn.' },
        { tag: 'Task 2 · Opinion 8.0', en: 'Although automated tools streamline routine office tasks, human judgment remains irreplaceable in ethical decisions.', vi: 'Dù công cụ tự động tinh gọn việc văn phòng lặp lại, phán đoán con người vẫn không thể thay thế trong quyết định đạo đức.' }
      ]
    },
    simon: {
      title: 'IELTS Simon & Liz · Câu gọn rõ & Tránh bẫy',
      items: [
        { tag: 'Simon · 4 đoạn', en: 'Intro (2 câu: Paraphrase + Opinion) → Body 1 → Body 2 → Conclusion (1–2 câu chốt lại).', vi: 'Không viết lan man! Mỗi đoạn Body chỉ cần 1–2 ý triển khai thật sâu.' },
        { tag: 'Liz · TFNG', en: 'Never assume facts from outside knowledge. If the passage omits the claim, the answer is always NOT GIVEN.', vi: 'Tuyệt đối không suy diễn ngoài bài. Bài không nhắc tới → NOT GIVEN.' }
      ]
    },
    bc: {
      title: 'Cambridge / BC / IDP · 4 Tiêu chí chấm điểm thật',
      items: [
        { tag: 'TR / TA', en: 'Answer every part of the prompt clearly with a consistent position throughout your essay.', vi: 'Trả lời đủ mọi vế và giữ lập trường xuyên suốt từ mở đến kết.' },
        { tag: 'CC / LR / GRA', en: 'Combine natural connectors, accurate collocations, and a flexible mix of simple and complex sentences.', vi: 'Kết hợp từ nối tự nhiên, collocation chuẩn và câu đơn + câu phức đa dạng.' }
      ]
    },
    native: {
      title: 'Tiếng Anh Bản Xứ · Lịch sự & Tự nhiên',
      items: [
        { tag: 'Từ chối khéo', en: 'I really appreciate the offer, though I’m afraid my schedule is fully booked this week.', vi: 'Tôi rất cảm kích lời mời, nhưng e rằng lịch tuần này của tôi kín mất rồi.' }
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
        <span class="v51-j-badge">🏆 v84 · KHO TINH HOA 4 NGUỒN IELTS UY TÍN</span>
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
    }, 1700);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
