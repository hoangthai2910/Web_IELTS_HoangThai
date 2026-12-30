/* Lucas Band 8.0 — Upgrade v48: Dedicated Multi-Page Focus Router + AIO Distraction-Free Typing + Offline Ambient Soundscape */
(() => {
  'use strict';

  const LS_AUTO_DEEP = 'lucas_v48_auto_deep';
  let activePortal = null; // { el, placeholder, wasHidden, wasCollapsed, wide, onClose }
  let audioCtx = null, noiseNode = null, gainNode = null, soundMode = 'off'; // 'off' | 'rain' | 'brown'
  let sessionSec = 0, sessionTimer = null;

  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // =========================================================================
  // 1. OFFLINE AMBIENT FOCUS SOUNDSCAPE (WEB AUDIO API — ZERO EXTERNAL FILES)
  // =========================================================================
  function stopAmbient() {
    try {
      if (noiseNode) { noiseNode.stop(); noiseNode.disconnect(); noiseNode = null; }
      if (gainNode) { gainNode.disconnect(); gainNode = null; }
    } catch {}
    soundMode = 'off';
  }

  function startAmbient(mode) {
    stopAmbient();
    if (mode === 'off') return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const bufSize = audioCtx.sampleRate * 3;
      const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
      const out = buf.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufSize; i++) {
        const white = Math.random() * 2 - 1;
        if (mode === 'brown') {
          out[i] = (lastOut + (0.02 * white)) / 1.02;
          lastOut = out[i];
          out[i] *= 2.4;
        } else {
          // Soft rain (pink-ish filtered white noise)
          out[i] = (lastOut * 0.72 + white * 0.28) * 0.55;
          lastOut = out[i];
        }
      }
      noiseNode = audioCtx.createBufferSource();
      noiseNode.buffer = buf;
      noiseNode.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = mode === 'brown' ? 320 : 1200;

      gainNode = audioCtx.createGain();
      gainNode.gain.value = mode === 'brown' ? 0.14 : 0.08;

      noiseNode.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      noiseNode.start();
      soundMode = mode;
    } catch (e) { console.warn('[Lucas v48 Audio]', e); }
  }

  // =========================================================================
  // 2. DEDICATED FULL-SCREEN PAGE SHELL (PORTAL PATTERN — PRESERVES ALL EVENTS)
  // =========================================================================
  function ensureShell() {
    let shell = document.getElementById('v48-page-shell');
    if (shell) return shell;
    shell = document.createElement('div');
    shell.id = 'v48-page-shell';
    shell.setAttribute('role', 'dialog');
    shell.setAttribute('aria-modal', 'true');
    shell.innerHTML = `
      <div class="v48-topbar">
        <button type="button" class="v48-back-btn" id="v48-back-btn">← Quay lại</button>
        <div class="v48-title-wrap">
          <div class="v48-page-title" id="v48-page-title">Phòng Học Tập Trung</div>
          <div class="v48-page-sub" id="v48-page-sub">Lucas Band 8.0 · Không sao lãng</div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
          <button type="button" class="v48-tool-btn" id="v48-sound-btn" title="Âm nền tập trung offline (Mưa nhẹ / Brown Noise)">🎧 <span class="v48-hide-sm" id="v48-sound-lbl">Âm nền</span></button>
          <span class="v48-tool-btn" id="v48-clock-pill" style="cursor:default;font-family:monospace">⏱ 00:00</span>
          <button type="button" class="v48-tool-btn" id="v48-theme-btn" title="Đổi Sáng / Tối">🌗</button>
        </div>
        <div class="v48-progress-track"><div class="v48-progress-fill" id="v48-prog-fill"></div></div>
      </div>
      <div class="v48-stage-scroll" id="v48-stage-scroll">
        <div class="v48-stage-inner" id="v48-stage-inner"></div>
      </div>
    `;
    document.body.appendChild(shell);

    shell.querySelector('#v48-back-btn').onclick = () => closeDedicatedPage(true);
    shell.querySelector('#v48-theme-btn').onclick = () => {
      const tb = document.getElementById('themeToggleBtn');
      if (tb) tb.click();
    };
    shell.querySelector('#v48-sound-btn').onclick = () => {
      const next = soundMode === 'off' ? 'rain' : (soundMode === 'rain' ? 'brown' : 'off');
      startAmbient(next);
      const btn = shell.querySelector('#v48-sound-btn');
      const lbl = shell.querySelector('#v48-sound-lbl');
      btn.classList.toggle('active', soundMode !== 'off');
      if (lbl) lbl.textContent = soundMode === 'rain' ? '🌧 Mưa nhẹ' : (soundMode === 'brown' ? '🌊 Tập trung' : 'Âm nền');
    };

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && activePortal) {
        // Only close if user isn't typing inside an input/textarea, or press Esc twice
        const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
        if (tag === 'input' || tag === 'textarea') {
          document.activeElement.blur();
        } else {
          closeDedicatedPage(true);
        }
      }
    });

    window.addEventListener('popstate', () => {
      if (activePortal) closeDedicatedPage(false);
    });

    return shell;
  }

  function updateSessionProgress() {
    if (!activePortal) return;
    const fill = document.getElementById('v48-prog-fill');
    if (!fill) return;
    let pct = 18;
    const dLab = document.getElementById('deepProgressLabel');
    const fcLab = document.getElementById('fcProgressText');
    const parseFrac = (txt) => {
      const m = String(txt || '').match(/(\d+)\s*\/\s*(\d+)/);
      if (!m) return null;
      const a = Number(m[1]), b = Number(m[2]);
      return b > 0 ? Math.min(100, Math.max(4, Math.round((a / Math.min(b, 20)) * 100))) : null;
    };
    if (activePortal.id === 'vocab-deep-view' && dLab) pct = parseFrac(dLab.textContent) || 15;
    else if (activePortal.id === 'vocab-flashcard-view' && fcLab) pct = parseFrac(fcLab.textContent) || 15;
    else pct = Math.min(100, 12 + Math.floor(sessionSec / 6));
    fill.style.width = pct + '%';
  }

  function openDedicatedPage(opts) {
    // opts: { el, id, title, subtitle, wide, focusSelector, onClose }
    const el = opts.el || (opts.id ? document.getElementById(opts.id) : null);
    if (!el) return;
    if (activePortal) closeDedicatedPage(false);

    const shell = ensureShell();
    const inner = shell.querySelector('#v48-stage-inner');

    const placeholder = document.createComment('v48-portal-placeholder');
    el.parentNode.insertBefore(placeholder, el);

    const wasHidden = el.classList.contains('hidden');
    const wasCollapsed = el.classList.contains('v47-collapsed-studio');
    el.classList.remove('hidden');
    el.classList.remove('v47-collapsed-studio');

    inner.innerHTML = '';
    inner.appendChild(el);

    shell.classList.toggle('v48-wide', !!opts.wide);
    shell.querySelector('#v48-page-title').textContent = opts.title || 'Phòng Học Riêng';
    shell.querySelector('#v48-page-sub').textContent = opts.subtitle || 'Lucas Band 8.0 · Chế độ Tập trung Toàn màn hình';

    document.body.classList.add('v48-page-active');
    shell.classList.add('open');
    shell.querySelector('#v48-stage-scroll').scrollTop = 0;

    activePortal = {
      el, id: opts.id || el.id || '', placeholder, wasHidden, wasCollapsed,
      onClose: opts.onClose || null
    };

    // Push browser history state so Android / Honor Pad 2 Back button closes the page cleanly!
    try {
      history.pushState({ v48Page: activePortal.id }, '', '#focus-' + (activePortal.id || 'room'));
    } catch {}

    sessionSec = 0;
    const clk = shell.querySelector('#v48-clock-pill');
    if (sessionTimer) clearInterval(sessionTimer);
    sessionTimer = setInterval(() => {
      sessionSec++;
      const mm = String(Math.floor(sessionSec / 60)).padStart(2, '0');
      const ss = String(sessionSec % 60).padStart(2, '0');
      if (clk) clk.textContent = `⏱ ${mm}:${ss}`;
      updateSessionProgress();
    }, 1000);
    updateSessionProgress();

    if (opts.focusSelector) {
      setTimeout(() => {
        const f = el.querySelector(opts.focusSelector);
        if (f) f.focus();
      }, 180);
    }
  }

  function closeDedicatedPage(popHist) {
    if (!activePortal) return;
    const { el, placeholder, wasHidden, wasCollapsed, onClose } = activePortal;
    activePortal = null;

    if (sessionTimer) { clearInterval(sessionTimer); sessionTimer = null; }
    stopAmbient();

    const shell = document.getElementById('v48-page-shell');
    if (shell) {
      shell.classList.remove('open');
      const btn = shell.querySelector('#v48-sound-btn');
      const lbl = shell.querySelector('#v48-sound-lbl');
      if (btn) btn.classList.remove('active');
      if (lbl) lbl.textContent = 'Âm nền';
    }
    document.body.classList.remove('v48-page-active');

    // Restore DOM node back to its exact original slot
    if (placeholder && placeholder.parentNode) {
      placeholder.parentNode.insertBefore(el, placeholder);
      placeholder.remove();
    }
    if (wasHidden) el.classList.add('hidden');
    if (wasCollapsed) el.classList.add('v47-collapsed-studio');

    if (popHist && location.hash && location.hash.startsWith('#focus-')) {
      try { history.back(); } catch {}
    }
    if (typeof onClose === 'function') onClose();
  }

  // =========================================================================
  // 3. AUTO-DEDICATED PAGE FOR AIO DEEP TYPING ("GÕ CÂU") + VOCAB LAUNCHER
  // =========================================================================
  function openVocabModeInPage(vmode, title, subtitle, focusSel) {
    const modeBtn = document.querySelector(`[data-vmode="${vmode}"]`);
    if (modeBtn) modeBtn.click();
    setTimeout(() => {
      const mapId = {
        deep: 'vocab-deep-view',
        flashcard: 'vocab-flashcard-view',
        quiz: 'vocab-quiz-view',
        typing: 'vocab-typing-view',
        wordbook: 'vocab-wordbook-view'
      };
      openDedicatedPage({
        id: mapId[vmode],
        title,
        subtitle,
        wide: vmode === 'wordbook',
        focusSelector: focusSel || null
      });
    }, 60);
  }

  function wireVocabFocusLauncher() {
    const host = document.getElementById('tab-vocab');
    if (!host || document.getElementById('v48-vocab-launcher')) return;

    let autoDeep = localStorage.getItem(LS_AUTO_DEEP) !== '0'; // Default ON (like AIO English!)

    const bar = document.createElement('div');
    bar.id = 'v48-vocab-launcher';
    bar.className = 'v48-launcher';
    host.insertBefore(bar, host.children[1] || null);

    function renderBar() {
      bar.innerHTML = `
        <div class="v48-launcher-top">
          <span class="v48-launcher-title">🚀 MỞ TRANG RIÊNG KHÔNG SAO LÃNG (CHUẨN AIO ENGLISH · DUOLINGO)</span>
          <label style="font-size:11.5px;display:inline-flex;align-items:center;gap:5px;cursor:pointer;font-weight:600">
            <input type="checkbox" id="v48-auto-deep-chk" ${autoDeep ? 'checked' : ''} style="accent-color:#0F5C5E" />
            Tự mở trang riêng khi bấm "Gõ câu"
          </label>
        </div>
        <div class="v48-room-grid">
          <button type="button" class="v48-room-btn gold" id="v48-open-deep">⌨️ Phòng Gõ Câu Sâu (Trang riêng)</button>
          <button type="button" class="v48-room-btn pri" id="v48-open-fc">🃏 Phòng Thẻ SRS (Trang riêng)</button>
          <button type="button" class="v48-room-btn" id="v48-open-quiz">🧩 Phòng Quiz (Trang riêng)</button>
          <button type="button" class="v48-room-btn" id="v48-open-type">✍️ Phòng Chính Tả (Trang riêng)</button>
          <button type="button" class="v48-room-btn" id="v48-open-tv26">📚 Bách Khoa 10 Chủ Đề 2026 (Trang riêng)</button>
        </div>
      `;
      bar.querySelector('#v48-auto-deep-chk').onchange = (e) => {
        autoDeep = e.target.checked;
        try { localStorage.setItem(LS_AUTO_DEEP, autoDeep ? '1' : '0'); } catch {}
      };
      bar.querySelector('#v48-open-deep').onclick = () => openVocabModeInPage('deep', '⌨️ Phòng Gõ Câu Sâu (AIO Style)', 'Gõ từng từ · Nghe UK/US · Không sao lãng', '#deepTypingInput');
      bar.querySelector('#v48-open-fc').onclick = () => openVocabModeInPage('flashcard', '🃏 Phòng Thẻ Nhớ SM-2', 'Space để lật · 1–4 chấm độ nhớ');
      bar.querySelector('#v48-open-quiz').onclick = () => openVocabModeInPage('quiz', '🧩 Phòng Trắc Nghiệm Active Recall', 'Phản xạ nghĩa & ngữ cảnh IELTS');
      bar.querySelector('#v48-open-type').onclick = () => openVocabModeInPage('typing', '✍️ Phòng Chính Tả Spelling Recall', 'Chống mất điểm chính tả Listening & Writing', '#typingInput');
      bar.querySelector('#v48-open-tv26').onclick = () => openDedicatedPage({ id: 'v46-topic-vault', title: '📚 Bách Khoa 10 Chủ Đề IELTS 2026', subtitle: '+120 từ Band 7.0–8.5 + Luận điểm Pro/Con', wide: true });
    }
    renderBar();

    // Auto-open dedicated page when user clicks the existing "⌨️ Gõ câu" tab button
    const deepTabBtn = document.querySelector('[data-vmode="deep"]');
    if (deepTabBtn && !deepTabBtn.dataset.v48Bound) {
      deepTabBtn.dataset.v48Bound = '1';
      deepTabBtn.addEventListener('click', () => {
        if (autoDeep && !activePortal) {
          setTimeout(() => {
            openDedicatedPage({
              id: 'vocab-deep-view',
              title: '⌨️ Phòng Gõ Câu Sâu (AIO Style)',
              subtitle: 'Tập trung 100% · Nhấn ESC hoặc ← Quay lại để về Sổ từ',
              focusSelector: '#deepTypingInput'
            });
          }, 50);
        }
      });
    }
  }

  // =========================================================================
  // 4. DEDICATED ROOM LAUNCHERS FOR ALL 4 SKILLS (LISTENING, READING, WRITING, SPEAKING)
  // =========================================================================
  function mountSkillLauncher(tabId, launcherId, rooms) {
    const host = document.getElementById(tabId);
    if (!host || document.getElementById(launcherId)) return;
    const bar = document.createElement('div');
    bar.id = launcherId;
    bar.className = 'v48-launcher';
    bar.innerHTML = `
      <div class="v48-launcher-top">
        <span class="v48-launcher-title">🚪 CHỌN PHÒNG HỌC RIÊNG (MỖI PHÒNG 1 TRANG ĐỘC LẬP · KHÔNG BỊ SAO LÃNG)</span>
      </div>
      <div class="v48-room-grid">
        ${rooms.map((r, i) => `<button type="button" class="v48-room-btn ${r.cls || ''}" data-v48r="${i}">${esc(r.label)}</button>`).join('')}
      </div>
    `;
    host.insertBefore(bar, host.children[1] || null);

    bar.querySelectorAll('[data-v48r]').forEach(btn => {
      btn.onclick = () => {
        const r = rooms[Number(btn.dataset.v48r)];
        const targetEl = r.selector ? host.querySelector(r.selector) : document.getElementById(r.targetId);
        if (targetEl) {
          openDedicatedPage({
            el: targetEl,
            id: r.targetId || (tabId + '-room-' + btn.dataset.v48r),
            title: r.title,
            subtitle: r.subtitle,
            wide: r.wide !== false,
            focusSelector: r.focusSelector || null
          });
        }
      };
    });
  }

  function wireAll4SkillLaunchers() {
    // LISTENING
    mountSkillLauncher('tab-listening', 'v48-listen-launcher', [
      { label: '🎧 Phòng Nghe & Chính Tả Chính (Trang riêng)', selector: '.grid.grid-cols-1.lg\\:grid-cols-12', title: '🎧 Phòng Nghe & Chép Chính Tả IELTS', subtitle: 'Nghe chuẩn UK/AU/US · Dictation · Câu hỏi kiểm tra', cls: 'pri', wide: true },
      { label: '🎧 Giải Mã Nối Âm v47', targetId: 'v47-listen-connected', title: '🎧 Giải Mã Nối Âm & Nuốt Âm Bản Xứ', subtitle: 'So sánh 0.72x vs 1.05x tốc độ thi thật', cls: 'gold', wide: false, focusSelector: '#v47-cs-in' },
      { label: '🎬 Video Karaoke 4 Chế Độ', targetId: 'v41AioKaraokeStudio', title: '🎬 Phòng Video Karaoke 4 Chế Độ (AIO Style)', subtitle: 'Phụ đề · Chính tả · Shadowing · Quiz', wide: true },
      { label: '🔢 Trạm Phản Xạ Số & A–Z', targetId: 'listenSurvivalDrill', title: '🔢 Trạm Phản Xạ Số (13 vs 30) & Đánh Vần A–Z', subtitle: 'Chống mất điểm Listening Part 1', wide: false, focusSelector: '#lsdAnswerInput' }
    ]);

    // READING (Computer-Delivered Split Screen!)
    mountSkillLauncher('tab-reading', 'v48-read-launcher', [
      { label: '📖 Phòng Thi Reading Chia Đôi Màn Hình (Thi Máy 2026)', selector: '.grid.grid-cols-1.lg\\:grid-cols-12', title: '📖 Phòng Thi Reading Chia Đôi Màn Hình (IELTS 2026)', subtitle: 'Trái: Bài đọc cuộn độc lập · Phải: Câu hỏi & Paraphrase', cls: 'pri', wide: true },
      { label: '🧩 Nối Cặp Paraphrase Sprint', targetId: 'v47-read-match', title: '🧩 Trò Chơi Nối Cặp Paraphrase Band 8.0', subtitle: 'Nối nhanh câu hỏi ↔ từ đồng nghĩa trong bài đọc', cls: 'gold', wide: false },
      { label: '🌐 Luyện Dịch 3 Tầng Gợi Ý', targetId: 'v41AioTranslationCoach', title: '🌐 Phòng Đọc & Dịch Từng Câu (3 Tầng Gợi Ý)', subtitle: 'Phong cách AIO English · Không bị ngợp', wide: true }
    ]);

    // WRITING (Distraction-Free Canvas!)
    mountSkillLauncher('tab-writing', 'v48-write-launcher', [
      { label: '✍️ Phòng Viết Chuyên Sâu Không Sao Lãng', selector: '.grid.grid-cols-1.lg\\:grid-cols-12', title: '✍️ Phòng Viết IELTS Không Sao Lãng', subtitle: 'Đếm từ trực tiếp · Checklist 7.5+ · Bài mẫu', cls: 'pri', wide: true, focusSelector: '#writeArea' },
      { label: '🤖 Chấm AI 4 Tiêu Chí 2026', targetId: 'v46-ai-scorer', title: '🤖 Phòng Chấm Writing 4 Tiêu Chí (TR · CC · LR · GRA)', subtitle: 'Soi màu từ C1–C2 & lỗi văn nói trực tiếp', cls: 'gold', wide: false },
      { label: '⚖️ Nâng Cấp Hedging 8.5', targetId: 'v47-write-hedge', title: '⚖️ Xưởng Văn Phong Học Thuật & Hedging 8.5', subtitle: 'Chuyển câu khẳng định tuyệt đối sang chuẩn học thuật', wide: false }
    ]);

    // SPEAKING
    mountSkillLauncher('tab-speaking', 'v48-speak-launcher', [
      { label: '🎙️ Phòng Thi Cue Card Part 2 (1p → 2p)', targetId: 'v46-cuecard-sim', title: '🎙️ Phòng Thi Speaking Part 2 (1 Phút Nháp → 2 Phút Nói)', subtitle: 'Đồng hồ thật · Giấy nháp · Mẫu Band 8.0', cls: 'pri', wide: false },
      { label: '💬 Phản Xạ Hỏi Xoáy Part 3', targetId: 'v47-speak-reflex', title: '💬 Phòng Phản Xạ Hỏi Xoáy Part 3 (Curveball)', subtitle: 'Discourse Markers tự nhiên + Mẫu Band 8.5', cls: 'gold', wide: false },
      { label: '🎭 Hội Thoại Nhập Vai Bản Xứ', targetId: 'v22RoleplaySection', title: '🎭 Phòng Hội Thoại Nhập Vai Bản Xứ (12 Tình Huống)', subtitle: 'Đời sống & Phòng thi IELTS', wide: true },
      { label: '🎙️ Phòng Thi Nói Ảo 3 Part', targetId: 'v39VirtualSpeakingRoom', title: '🎙️ Phòng Thi Nói Ảo 3 Part', subtitle: 'Mô phỏng trọn vẹn Part 1 – 2 – 3', wide: true }
    ]);
  }

  // =========================================================================
  // 5. ADD "⛶ MỞ TRANG RIÊNG" BUTTON TO EVERY COLLAPSED ZEN STUDIO HEADER
  // =========================================================================
  function enhanceZenHeadersWithPopout() {
    document.querySelectorAll('.v47-collapse-hdr').forEach(hdr => {
      if (hdr.querySelector('.v48-popout-mini')) return;
      const box = hdr.parentElement;
      if (!box) return;
      const titleTxt = (hdr.querySelector('strong') && hdr.querySelector('strong').textContent) || 'Xưởng Luyện Tập';
      const pop = document.createElement('button');
      pop.type = 'button';
      pop.className = 'v48-popout-mini';
      pop.textContent = '⛶ Trang riêng';
      pop.onclick = (e) => {
        e.stopPropagation();
        openDedicatedPage({
          el: box,
          id: box.id || 'studio',
          title: titleTxt,
          subtitle: 'Lucas Band 8.0 · Phòng luyện tập độc lập',
          wide: false
        });
      };
      const wrap = document.createElement('div');
      wrap.style.display = 'inline-flex';
      wrap.style.alignItems = 'center';
      wrap.style.gap = '6px';
      const oldTog = hdr.querySelector('.v47-collapse-toggle');
      if (oldTog) {
        oldTog.parentNode.insertBefore(wrap, oldTog);
        wrap.appendChild(pop);
        wrap.appendChild(oldTog);
      } else {
        hdr.appendChild(pop);
      }
    });
  }

  // Expose API globally for any future upgrades
  window.LucasFocusPage = { open: openDedicatedPage, close: () => closeDedicatedPage(true) };

  function bootV48() {
    ensureShell();
    wireVocabFocusLauncher();
    wireAll4SkillLaunchers();
    setTimeout(enhanceZenHeadersWithPopout, 600);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootV48);
  else bootV48();
})();
