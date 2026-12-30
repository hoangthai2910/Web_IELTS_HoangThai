/* ==========================================================================
   Lucas Band 8.0 — Upgrade v56:
   1. Global 1-Tap English Word -> Pure Vietnamese Meaning Popup (Ấn 1 chạm ra nghĩa)
   2. Thầy AI Chú Thích & Giải Thích Từng Từ Sai (Deep Typing Error Coach)
   3. Band 0.0 -> 4.5 Fast Accelerator (30 ngày đơn giản, dễ hiểu cho người mất gốc)
   4. Tinh Hoa Phương Pháp Học Của 7 Web/Hệ Thống IELTS Lớn Nhất
   5. Kho Từ Vựng Chất Lượng Có Chú Thích Chi Tiết Dưới Ví Dụ & Giải Thích Bản Thân Từ
   ========================================================================== */
(() => {
  'use strict';

  const LS_TAP_MODE = 'lucas_v56_tap_gloss';
  const LS_SAVED_V56 = 'lucas_v51_saved_words';

  const esc = (s) => String(s || '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));

  const say = (text, accent = 'en-GB', rate = 0.9, onDone = null) => {
    if (typeof window.v52SpeakHD === 'function') window.v52SpeakHD(text, accent, rate, onDone);
    else if (typeof window.speakText === 'function') window.speakText(text, accent, rate, onDone);
  };

  function shadowLoop(text) {
    say(text, 'en-GB', 0.76, () => {
      setTimeout(() => say(text, 'en-GB', 0.90, () => {
        setTimeout(() => say(text, 'en-GB', 0.96), 420);
      }), 420);
    });
  }

  function findFullVocabRecord(rawWord) {
    const clean = String(rawWord || '').toLowerCase().replace(/^[^a-z]+|[^a-z'-]+$/g, '');
    if (!clean) return null;
    try {
      const list = (typeof window.getAllVocab === 'function')
        ? window.getAllVocab()
        : (typeof BASE_VOCAB !== 'undefined' && Array.isArray(BASE_VOCAB) ? BASE_VOCAB : []);
      const stems = [
        clean,
        clean.replace(/ies$/, 'y'),
        clean.replace(/ves$/, 'f'),
        clean.replace(/es$/, ''),
        clean.replace(/s$/, ''),
        clean.replace(/ied$/, 'y'),
        clean.replace(/ed$/, ''),
        clean.replace(/ing$/, ''),
        clean.replace(/ing$/, 'e')
      ];
      for (const st of stems) {
        if (st.length < 2) continue;
        const hit = list.find((x) => x && x.word && String(x.word).toLowerCase().trim() === st);
        if (hit) return hit;
      }
    } catch {}
    return null;
  }

  /* ========================================================================
     1. GLOBAL 1-TAP ENGLISH WORD -> PURE VIETNAMESE POPUP
     ======================================================================== */
  function extractWordAtPoint(x, y) {
    let node = null;
    let offset = 0;
    if (document.caretPositionFromPoint) {
      const pos = document.caretPositionFromPoint(x, y);
      if (pos) { node = pos.offsetNode; offset = pos.offset; }
    } else if (document.caretRangeFromPoint) {
      const range = document.caretRangeFromPoint(x, y);
      if (range) { node = range.startContainer; offset = range.startOffset; }
    }
    if (!node || node.nodeType !== Node.TEXT_NODE) return null;
    const text = node.textContent || '';
    if (!text.trim()) return null;

    let start = offset;
    let end = offset;
    const isWordChar = (ch) => /[a-zA-Z'-]/.test(ch);
    if (start > 0 && !isWordChar(text[start]) && isWordChar(text[start - 1])) {
      start--;
      end = start;
    }
    if (!isWordChar(text[start] || '')) return null;
    while (start > 0 && isWordChar(text[start - 1])) start--;
    while (end < text.length && isWordChar(text[end])) end++;

    const raw = text.slice(start, end).replace(/^['-]+|['-]+$/g, '');
    if (!raw || raw.length < 2 || raw.length > 26 || !/^[a-zA-Z'-]+$/.test(raw)) return null;

    // Skip Vietnamese words accidentally typed without diacritics only if surrounded by Vietnamese diacritics
    const surrounding = text.slice(Math.max(0, start - 22), Math.min(text.length, end + 22));
    const viDiacritics = (surrounding.match(/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/gi) || []).length;
    if (viDiacritics >= 4) {
      // Only allow if it's clearly a known English word inside a Vietnamese explanation
      const known = findFullVocabRecord(raw) || (typeof window.v54LookupWordVi === 'function' && window.v54LookupWordVi(raw));
      if (!known) return null;
    }

    return raw;
  }

  function mountOneTapWordGloss() {
    if (document.getElementById('v56-tap-pop')) return;

    let tapEnabled = localStorage.getItem(LS_TAP_MODE) !== '0'; // Default ON
    document.documentElement.classList.toggle('v56-tap-on', tapEnabled);

    // Header Toggle Pill
    const pill = document.createElement('button');
    pill.id = 'v56-tap-pill';
    pill.type = 'button';
    pill.title = 'Bật/Tắt chế độ Ấn 1 chạm vào từ tiếng Anh để hiện nghĩa Tiếng Việt';
    const renderPill = () => {
      pill.classList.toggle('active', tapEnabled);
      pill.innerHTML = `<span>👆</span><span class="hidden sm:inline">${tapEnabled ? 'Chạm từ: Bật' : 'Chạm từ: Tắt'}</span>`;
    };
    pill.onclick = () => {
      tapEnabled = !tapEnabled;
      document.documentElement.classList.toggle('v56-tap-on', tapEnabled);
      try { localStorage.setItem(LS_TAP_MODE, tapEnabled ? '1' : '0'); } catch {}
      renderPill();
      if (typeof window.showToast === 'function') {
        window.showToast(tapEnabled ? '👆 Đã bật Chạm 1 lần vào bất kỳ từ tiếng Anh nào để xem nghĩa tiếng Việt!' : 'Đã tạm tắt chạm từ nhanh.', 'info');
      }
    };
    renderPill();
    const anchor = document.getElementById('v51-pomo-pill') || document.getElementById('v49-theme-btn') || document.getElementById('themeToggleBtn');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(pill, anchor);

    // Popup Element
    const pop = document.createElement('div');
    pop.id = 'v56-tap-pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Tra nghĩa tiếng Việt 1 chạm');
    document.body.appendChild(pop);

    let reqId = 0;

    async function showWordPopup(word, cx, cy) {
      const myReq = ++reqId;
      const rec = findFullVocabRecord(word);
      let ipa = rec?.ipa || '';
      let pos = rec?.pos || rec?.type || '';
      let band = rec?.band || '';
      let meaning = rec?.meaning || rec?.vi || (typeof window.v54LookupWordVi === 'function' ? window.v54LookupWordVi(word) : '');
      let coll = rec?.col || rec?.collocation || '';
      let ex = rec?.ex || rec?.example || '';

      const render = (loading = false) => {
        if (myReq !== reqId) return;
        pop.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
            <div>
              <div class="v56-tp-word">${esc(word)} ${pos ? `<span style="font-size:11px;font-family:'JetBrains Mono',monospace;font-weight:700;opacity:.75">(${esc(pos)})</span>` : ''}</div>
              <div class="v56-tp-ipa">${ipa ? esc(ipa) : '/.../'} ${band ? `· Band ${esc(band)}` : ''}</div>
            </div>
            <button type="button" id="v56-tp-close" aria-label="Đóng" style="border:none;background:transparent;cursor:pointer;font-size:15px;color:var(--text-secondary)">✕</button>
          </div>
          <div class="v56-tp-vi">
            ${loading ? '⏳ Đang tra nghĩa tiếng Việt chuẩn...' : (meaning ? `🇻🇳 ${esc(meaning)}` : 'Chưa tra được nghĩa (kiểm tra mạng hoặc bấm Nghe phát âm).')}
          </div>
          ${coll ? `<div class="v56-tp-extra">🔗 <strong>Cụm đi kèm:</strong> ${esc(coll)}</div>` : ''}
          ${ex ? `<div class="v56-tp-extra" style="font-style:italic">💬 “${esc(ex)}”</div>` : ''}
          <div class="v56-tp-btns">
            <button type="button" class="v52-vbtn pri" id="v56-tp-hd">🔊 Nghe HD</button>
            <button type="button" class="v52-vbtn" id="v56-tp-slow">🐢 Chậm</button>
            <button type="button" class="v52-vbtn" id="v56-tp-save">⭐ Lưu từ</button>
          </div>
        `;
        pop.querySelector('#v56-tp-close').onclick = () => pop.classList.remove('open');
        pop.querySelector('#v56-tp-hd').onclick = () => say(word, 'en-GB', 0.9);
        pop.querySelector('#v56-tp-slow').onclick = () => say(word, 'en-GB', 0.72);
        pop.querySelector('#v56-tp-save').onclick = () => {
          try {
            const prev = JSON.parse(localStorage.getItem(LS_SAVED_V56) || '[]');
            if (!prev.some((x) => x.word.toLowerCase() === word.toLowerCase())) {
              prev.unshift({ word, meaning: meaning || '', ipa: ipa || '', at: Date.now() });
              localStorage.setItem(LS_SAVED_V56, JSON.stringify(prev.slice(0, 400)));
            }
            if (typeof window.showToast === 'function') window.showToast(`⭐ Đã lưu "${word}" (${meaning || '...'}) vào Sổ từ!`, 'success');
          } catch {}
        };
      };

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const left = Math.max(10, Math.min(vw - 346, cx - 165));
      const top = cy > vh * 0.52 ? Math.max(12, cy - 210) : Math.min(vh - 220, cy + 16);
      pop.style.left = `${left}px`;
      pop.style.top = `${top}px`;
      render(!meaning);
      pop.classList.add('open');

      if (!meaning || !ipa) {
        const tasks = [];
        if (!meaning && typeof window.v54FetchPureVi === 'function') {
          tasks.push(window.v54FetchPureVi(word).then((vi) => { if (vi) meaning = vi; }));
        }
        if (!ipa) {
          tasks.push(
            fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word.toLowerCase())}`)
              .then((r) => (r.ok ? r.json() : null))
              .then((d) => {
                const e0 = Array.isArray(d) && d[0];
                if (!e0) return;
                ipa = e0.phonetic || (e0.phonetics && e0.phonetics.find((p) => p.text)?.text) || ipa;
                if (!pos) pos = e0.meanings?.[0]?.partOfSpeech || '';
              })
              .catch(() => {})
          );
        }
        await Promise.all(tasks);
        render(false);
      }
    }

    document.addEventListener('click', (e) => {
      if (pop.contains(e.target)) return;
      if (pop.classList.contains('open')) pop.classList.remove('open');
      if (!tapEnabled) return;

      // Ignore clicks on interactive controls, menus, headers, modals
      const target = e.target;
      if (!target || !target.closest) return;
      if (e.defaultPrevented) return;
      if (target.closest('button, a, input, textarea, select, label, header, aside, nav, [role="button"], [role="tab"], [onclick], [data-tab], [data-v54v], #flashcardInner, .v54-flip-box, .v54-subbar, .v57-win-bar, #v49-theme-pop, #v51-word-pop, #v56-tap-pop')) return;

      // Don't hijack drag selection
      const sel = window.getSelection();
      if (sel && sel.toString().trim().length > 1) return;

      // Only activate inside study content areas
      const inStudy = target.closest('main, #v48-page-shell, .surface-card, .v55-essay-box, .v55-card, .v52-mini-card, .v56-ex-box, #deepResultBox, #deepModelPreview');
      if (!inStudy) return;

      const word = extractWordAtPoint(e.clientX, e.clientY);
      if (word) showWordPopup(word, e.clientX, e.clientY);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && pop.classList.contains('open')) pop.classList.remove('open');
    });
  }

  /* ========================================================================
     2. THẦY AI CHÚ THÍCH & GIẢI THÍCH TỪNG TỪ SAI TRONG GÕ CÂU SÂU
     ======================================================================== */
  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
    return dp[m][n];
  }

  function diagnoseWordError(targetWord, typedWord) {
    const t = String(targetWord || '').toLowerCase().replace(/[^a-z0-9'-]/g, '');
    const u = String(typedWord || '').toLowerCase().replace(/[^a-z0-9'-]/g, '');

    const ARTICLES = new Set(['a', 'an', 'the']);
    const PREPS = new Set(['in', 'on', 'at', 'to', 'for', 'of', 'with', 'from', 'by', 'about', 'into', 'over', 'under', 'between']);

    if (!u) {
      if (ARTICLES.has(t)) return { tag: 'Thiếu mạo từ', tip: `Từ "${targetWord}" là mạo từ bắt buộc trước danh từ. Người Việt rất hay bỏ quên "a / an / the" khi viết tiếng Anh!` };
      if (PREPS.has(t)) return { tag: 'Thiếu giới từ', tip: `Giới từ "${targetWord}" liên kết nghĩa trong cụm — học thuộc nguyên cụm đi kèm để không bị rơi giới từ.` };
      return { tag: 'Bị bỏ sót từ', tip: `Em chưa gõ từ "${targetWord}". Hãy bấm loa nghe lại nhịp câu rồi gõ chậm từng cụm 2–3 từ nhé.` };
    }

    if (t === u + 's' || t === u + 'es') {
      return { tag: 'Quên đuôi -s/-es', tip: `Thiếu đuôi số nhiều hoặc chia động từ ngôi thứ 3 số ít (-s/-es). Đây là lỗi hay bị trừ điểm GRA nhất trong IELTS!` };
    }
    if (u === t + 's' || u === t + 'es') {
      return { tag: 'Thừa đuôi -s/-es', tip: `Từ gốc trong câu là "${targetWord}" (không thêm -s/-es). Chú ý chủ ngữ số ít/nhiều hoặc danh từ không đếm được.` };
    }
    if (t === u + 'ed' || t === u + 'd' || t === u + 'ing') {
      return { tag: 'Thiếu đuôi thì / dạng từ', tip: `Thiếu đuôi chia động từ (-ed / -ing) ở từ "${targetWord}". Nhìn kỹ thì và cấu trúc đứng trước nó nhé.` };
    }
    if (ARTICLES.has(t) && ARTICLES.has(u)) {
      return { tag: 'Nhầm mạo từ', tip: `Em gõ "${typedWord}" nhưng đúng là "${targetWord}" ("an" trước nguyên âm u-e-o-a-i, "the" khi đã xác định).` };
    }
    if (PREPS.has(t) && PREPS.has(u)) {
      return { tag: 'Nhầm giới từ', tip: `Em gõ giới từ "${typedWord}" nhưng cụm chuẩn đi với "${targetWord}". Học thuộc cả cụm để nhớ tự nhiên.` };
    }

    // Check adjacent letter swap (transposition)
    if (t.length === u.length) {
      const diffs = [];
      for (let i = 0; i < t.length; i++) if (t[i] !== u[i]) diffs.push(i);
      if (diffs.length === 2 && diffs[1] === diffs[0] + 1 && t[diffs[0]] === u[diffs[1]] && t[diffs[1]] === u[diffs[0]]) {
        return { tag: 'Đảo 2 chữ cái liền nhau', tip: `Em gõ lộn thứ tự "${u[diffs[0]]}${u[diffs[1]]}" → đúng phải là "${t[diffs[0]]}${t[diffs[1]]}" trong "${targetWord}".` };
      }
    }

    // Check doubled consonant typo
    if (t.replace(/(.)\1/g, '$1') === u.replace(/(.)\1/g, '$1') && t !== u) {
      return { tag: 'Nhầm phụ âm đôi', tip: `Chú ý chữ cái lặp đôi trong "${targetWord}" (tách âm tiết để nhớ mặt chữ chính xác).` };
    }

    const dist = levenshtein(t, u);
    if (dist <= 2) {
      return { tag: 'Sai chính tả nhẹ (1–2 ký tự)', tip: `Rất gần đúng rồi! So kỹ từng chữ cái: "${typedWord}" → "${targetWord}" và đọc to theo phiên âm để nhớ vần.` };
    }
    return { tag: 'Nhầm sang từ khác / Nghe chưa rõ âm', tip: `Em gõ "${typedWord}" thay vì "${targetWord}". Bấm loa nghe chậm 0.72x rồi nhìn nghĩa tiếng Việt để gắn âm thanh với mặt chữ.` };
  }

  window.v56ExplainMistakes = function (tWords, uWords, wordObj, accuracy, fullTarget) {
    const resBox = document.getElementById('deepResultBox');
    if (!resBox || !resBox.parentElement) return;

    let coach = document.getElementById('v56-ai-error-coach');
    if (!coach) {
      coach = document.createElement('div');
      coach.id = 'v56-ai-error-coach';
      resBox.parentElement.insertBefore(coach, resBox.nextSibling);
    }

    if (accuracy === 100) {
      coach.style.display = 'none';
      return;
    }

    const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9'-]/g, '');
    const mistakes = [];
    for (let i = 0; i < tWords.length; i++) {
      const tw = tWords[i] || '';
      const uw = uWords[i] || '';
      if (norm(tw) !== norm(uw)) {
        const diag = diagnoseWordError(tw, uw);
        const rec = findFullVocabRecord(tw);
        const vi = rec?.meaning || rec?.vi || (typeof window.v54LookupWordVi === 'function' ? window.v54LookupWordVi(tw, wordObj) : '');
        mistakes.push({ tw, uw, diag, ipa: rec?.ipa || '', pos: rec?.pos || '', vi });
      }
    }

    if (!mistakes.length) {
      coach.style.display = 'none';
      return;
    }

    coach.style.display = 'block';
    coach.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px">
        <div>
          <span class="v51-j-badge" style="background:rgba(199,107,42,0.14);color:#C76B2A">👨‍🏫 THẦY AI CHÚ THÍCH TỪNG TỪ SAI (${mistakes.length} lỗi)</span>
          <div style="font-size:12px;color:var(--text-secondary);margin-top:3px">Đừng lo — sai đâu sửa gọn đó sẽ nhớ lâu gấp 3 lần! Chạm loa để nghe lại từng từ đúng:</div>
        </div>
        <button type="button" class="v52-vbtn pri" id="v56-err-sayall">🔊 Nghe lại cả câu chuẩn</button>
      </div>
      <div class="v56-err-list">
        ${mistakes.map((m, idx) => `
          <div class="v56-err-item">
            <div class="v56-err-head">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <span class="v56-err-wrong">${esc(m.uw || '(thiếu)')}</span>
                <span>→</span>
                <span class="v56-err-right">${esc(m.tw)}</span>
                ${m.ipa ? `<span style="font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--text-secondary)">${esc(m.ipa)}</span>` : ''}
                ${m.pos ? `<span class="v51-keycap" style="font-size:10px">${esc(m.pos)}</span>` : ''}
              </div>
              <button type="button" class="v52-vbtn" data-err-say="${idx}">🔊 Nghe từ đúng</button>
            </div>
            <div class="v56-err-diag">📌 ${esc(m.diag.tag)}${m.vi ? ` · Nghĩa: 🇻🇳 ${esc(m.vi)}` : ''}</div>
            <div class="v56-err-tip">💡 ${esc(m.diag.tip)}</div>
          </div>
        `).join('')}
      </div>
    `;

    coach.querySelector('#v56-err-sayall').onclick = () => say(fullTarget, 'en-GB', 0.85);
    coach.querySelectorAll('[data-err-say]').forEach((b) => {
      const m = mistakes[Number(b.dataset.errSay)];
      if (m) b.onclick = () => say(m.tw, 'en-GB', 0.8);
    });
  };

  /* ========================================================================
     3. BAND 0 -> 4.5 FAST ACCELERATOR + TOP IELTS METHODS + 0-4.5 ANNOTATED VOCAB
     ======================================================================== */
  const ZERO_TO_45_WEEKS = [
    {
      badge: 'TUẦN 1 · XÓA MÙ ÂM & TỪ GỐC',
      title: 'Nghe ra chữ & Nói tròn câu ngắn',
      steps: [
        'Học 12 âm người Việt hay sai nhất (/θ/ think, /ð/ this, /ʃ/ she, /tʃ/ check, âm đuôi -s/-t/-d).',
        'Mỗi ngày gõ 10 từ sinh tồn (Gia đình, Công việc, Giao thông, Thời gian) theo lộ trình Chi tiết 3 bước.',
        'Lắp câu khung S + V + O đơn giản: "I study English every evening because I want a better job."'
      ]
    },
    {
      badge: 'TUẦN 2 · 3 THÌ SỐNG CÒN & SPEAKING P1',
      title: 'Chỉ cần chắc 3 thì đạt ngay Band 4.5+',
      steps: [
        'Nắm chắc 3 thì dùng 85% bài thi: Hiện tại đơn (thói quen), Quá khứ đơn (chuyện đã qua), Tương lai (will / going to).',
        'Áp dụng công thức trả lời Speaking Part 1 — 2 câu (Trả lời thẳng + Lý do "because...") không bao giờ bị ậm ừ.',
        'Nghe nhại Shadowing tốc độ 0.76x 10 phút/ngày để tai quen nối âm.'
      ]
    },
    {
      badge: 'TUẦN 3 · LISTENING P1 & READING ĐOẠN NGẮN',
      title: 'Ăn chắc 10/10 câu dễ Listening Part 1',
      steps: [
        'Luyện chép chính tả số điện thoại, ngày tháng, giá tiền, đánh vần tên riêng (ăn trọn 10 câu đầu = nền tảng 4.5+).',
        'Áp dụng Linearthinking: đọc câu dài chỉ bắt Chủ ngữ chính + Động từ chính để hiểu ngay ý, không dịch từng từ.',
        'Chạm 1 chạm vào từ lạ khi đọc để xem nghĩa tiếng Việt & lưu vào Sổ từ.'
      ]
    },
    {
      badge: 'TUẦN 4 · VIẾT ĐOẠN 3 CÂU VÀNG & CHỐT BAND 4.5',
      title: 'Viết không bí ý, đúng ngữ pháp cơ bản',
      steps: [
        'Dùng khung 3 câu vàng cho mọi đoạn văn: (1) Ý chính → (2) Giải thích vì sao → (3) Ví dụ đời thực.',
        'Kiểm tra 4 lỗi mất điểm oan: quên -s số nhiều, thiếu động từ to be, viết câu không có dấu chấm, nhầm giới từ in/on/at.',
        'Làm 1 bài Thi thử 4 kỹ năng nhẹ để đo tiến độ và mở khóa lộ trình lên Band 5.5–6.5!'
      ]
    }
  ];

  const TOP_IELTS_METHODS = [
    {
      source: 'AIO English',
      tag: 'Học Sâu Theo Ngữ Cảnh',
      core: 'Không học từ rời rạc — luôn học theo trục Từ đơn → Cụm từ → Cả câu, gõ tay trực tiếp + Shadowing 3 tốc độ + Chạm từ hiểu nghĩa tức thì.',
      apply: 'Vào Gõ câu sâu mỗi ngày 15 phút + bật nút 👆 Chạm từ trên thanh tiêu đề.'
    },
    {
      source: 'IELTS Simon (Cựu Giám Khảo)',
      tag: 'Đơn Giản Nhưng Chuẩn Xác',
      core: 'Không nhồi từ đao to búa lớn sai ngữ cảnh. Writing ăn điểm nhờ Ý rõ ràng (Idea → Explain → Example) và 100% tự nhiên, không lỗi vặt.',
      apply: 'Dùng khung PEEL trong tab Writing và so sánh câu 5.5 → 8.0 để nâng cấp tự nhiên.'
    },
    {
      source: 'IELTS Liz',
      tag: 'Nắm Luật Từng Dạng Đề',
      core: 'Mỗi dạng câu hỏi Reading/Listening có một chiến thuật cố định (ví dụ T/F/NG đi theo thứ tự, Matching Info làm sau cùng).',
      apply: 'Mở tab Reading → 🧩 Chiến Thuật 6 Dạng & Listening → 🎯 Bẫy Tự Sửa Lời.'
    },
    {
      source: 'DOL Linearthinking',
      tag: 'Đọc Tư Duy Rút Gọn S–V–O',
      core: 'Khi gặp câu dài 30 từ đầy từ lạ, gạch bỏ mệnh đề phụ, chỉ giữ Chủ ngữ + Động từ chính + Tân ngữ để hiểu 80% nghĩa câu trong 5 giây.',
      apply: 'Tập đọc nhanh ở tab Reading → ⚡ Luyện Scanning & Highlight cụm chính.'
    },
    {
      source: 'IELTS Ngọc Bách',
      tag: 'Từ Vựng Theo Chủ Đề Song Hành',
      core: 'Một bộ từ vựng chủ đề (Giáo dục, Môi trường, Công nghệ...) dùng chung cho cả Writing Task 2 lẫn Speaking Part 3 để giảm tải trí nhớ.',
      apply: 'Ôn 32 cụm tủ Ngọc Bách ở tab Sổ từ + đọc đoạn mẫu Highlight ở Writing/Speaking.'
    },
    {
      source: 'ForumFlash (Huy Forum)',
      tag: 'Active Recall + SM-2 + Cặp Từ Bẫy',
      core: 'Chủ động gợi nhớ (không đọc lướt thụ động), lặp lại ngắt quãng SM-2 đúng lúc sắp quên, và học cặp từ dễ nhầm (affect/effect, adapt/adopt).',
      apply: 'Ôn thẻ đến hạn mỗi sáng + xem bảng 10 Cặp Từ Dễ Nhầm ở tab Sổ từ.'
    },
    {
      source: 'IDP & British Council Official',
      tag: 'Kỷ Luật Phòng Thi 4 Tiêu Chí',
      core: 'Chấm điểm chia đều 4 tiêu chí (TR/CC/LR/GRA cho Writing; FC/LR/GRA/P cho Speaking). Không để thiếu từ (150/250) và luôn chừa 3 phút soát lỗi.',
      apply: 'Dùng đồng hồ Pomodoro ⏱ 25:00 & Phòng Thi Giả Lập Speaking Part 2 (1p → 2p).'
    }
  ];

  const ZERO_TO_45_ANNOTATED_VOCAB = [
    {
      word: 'routine', pos: 'n.', band: '0–4.5', ipa: '/ruːˈtiːn/', vi: 'thói quen sinh hoạt hằng ngày',
      about: 'Danh từ đếm được, cực kỳ hay gặp trong Speaking Part 1 (hỏi về một ngày của bạn). Nhớ đọc là /ruː-TIːN/ (trọng âm 2), không đọc là "rau-tin".',
      ex: 'I follow a simple morning routine before going to work.',
      exVi: 'Tôi tuân theo một thói quen buổi sáng đơn giản trước khi đi làm.',
      note: '📌 Chú thích ví dụ: Cụm chuẩn là "follow a routine" (tuân theo lịch trình) hoặc "daily routine". Sau giới từ "before" luôn dùng V-ing ("going"), không dùng "before go"!'
    },
    {
      word: 'convenient', pos: 'adj.', band: '0–4.5', ipa: '/kənˈviː.ni.ənt/', vi: 'tiện lợi, thuận tiện',
      about: 'Tính từ mô tả sự vật/địa điểm/dịch vụ (KHÔNG dùng để khen người: không nói "I am convenient"). Danh từ là "convenience".',
      ex: 'Living near a bus stop is very convenient for students.',
      exVi: 'Sống gần trạm xe buýt rất tiện lợi cho sinh viên.',
      note: '📌 Chú thích ví dụ: "Living near a bus stop" là cụm danh động từ làm Chủ ngữ số ít → động từ to be chia là "is". Đi với giới từ "for" (convenient FOR someone).'
    },
    {
      word: 'improve', pos: 'v.', band: '0–4.5', ipa: '/ɪmˈpruːv/', vi: 'cải thiện, làm cho tốt hơn',
      about: 'Động từ cơ bản quan trọng nhất trong IELTS (dùng được cho mọi chủ đề: sức khỏe, tiếng Anh, giao thông, kinh tế). Danh từ là "improvement".',
      ex: 'Listening to podcasts every day helps me improve my pronunciation.',
      exVi: 'Nghe podcast mỗi ngày giúp tôi cải thiện phát âm.',
      note: '📌 Chú thích ví dụ: Cấu trúc "help + O + V nguyên mẫu" (helps me improve). "Listening to..." làm chủ ngữ số ít nên động từ "help" phải thêm -s ("helps").'
    },
    {
      word: 'afford', pos: 'v.', band: '3.5–4.5', ipa: '/əˈfɔːd/', vi: 'có đủ khả năng chi trả (tiền/thời gian)',
      about: 'Thường đi cùng "can / cannot / be able to". Rất hữu ích khi nói về giá nhà, học phí, du lịch trong Speaking & Writing.',
      ex: 'Many young people cannot afford to buy a house in the city.',
      exVi: 'Nhiều người trẻ không đủ khả năng mua một ngôi nhà ở thành phố.',
      note: '📌 Chú thích ví dụ: Cấu trúc bắt buộc là "afford + TO V" (afford to buy) hoặc "afford + Danh từ" (afford a car). Không dùng "afford buying"!'
    },
    {
      word: 'crowded', pos: 'adj.', band: '0–4.5', ipa: '/ˈkraʊ.dɪd/', vi: 'đông đúc, chật kín người',
      about: 'Tính từ gốc miêu tả đường phố, xe buýt, thành phố lớn (từ nâng cấp Band 7.5+ là "overcrowded" hoặc "congested").',
      ex: 'The subway gets extremely crowded during rush hour.',
      exVi: 'Tàu điện ngầm trở nên cực kỳ đông đúc vào giờ cao điểm.',
      note: '📌 Chú thích ví dụ: Dùng "get + Adj" (gets crowded) tự nhiên hơn "is crowded" khi nói sự thay đổi. Cụm giờ cao điểm là "during rush hour" (không có "the").'
    },
    {
      word: 'relax', pos: 'v.', band: '0–4.5', ipa: '/rɪˈlæks/', vi: 'thư giãn, nghỉ ngơi',
      about: 'Động từ nội động (không cần tân ngữ phía sau: nói "I want to relax", KHÔNG nói "relax myself"). Tính từ cảm xúc là "relaxed" (thấy thư giãn), tính từ vật là "relaxing" (mang lại cảm giác thư giãn).',
      ex: 'Walking in the park is a relaxing way to unwind after work.',
      exVi: 'Đi bộ trong công viên là một cách thư giãn để xả stress sau giờ làm.',
      note: '📌 Chú thích ví dụ: "a relaxing way" dùng đuôi -ing vì mô tả bản chất của hoạt động. Từ "unwind" là từ đồng nghĩa Band 7.0+ cực tự nhiên của "relax".'
    },
    {
      word: 'environment', pos: 'n.', band: '3.5–4.5', ipa: '/ɪnˈvaɪ.rən.mənt/', vi: 'môi trường',
      about: 'Từ khóa kinh điển của IELTS! Rất nhiều bạn viết sai thiếu chữ "n" ở giữa → nhớ tách âm: en-vi-RON-ment. Khi nói môi trường tự nhiên luôn có "the" (the environment).',
      ex: 'Using reusable bags helps protect the environment.',
      exVi: 'Sử dụng túi tái sử dụng giúp bảo vệ môi trường.',
      note: '📌 Chú thích ví dụ: Collocation chuẩn là "protect the environment" (bảo vệ môi trường). "reusable" = re- (lại) + use (dùng) + -able (có thể).'
    },
    {
      word: 'experience', pos: 'n. / v.', band: '3.5–4.5', ipa: '/ɪkˈspɪə.ri.əns/', vi: 'kinh nghiệm (không đếm được) · trải nghiệm (đếm được)',
      about: 'Bẫy hay sai: "kinh nghiệm làm việc" KHÔNG thêm -s ("work experience", không nói "many experiences"); nhưng "một chuyến trải nghiệm đáng nhớ" thì đếm được ("an unforgettable experience").',
      ex: 'Volunteering gave me valuable experience in teamwork.',
      exVi: 'Hoạt động tình nguyện mang lại cho tôi kinh nghiệm quý giá về làm việc nhóm.',
      note: '📌 Chú thích ví dụ: Quá khứ đơn của "give" là "gave". "valuable experience" (kinh nghiệm quý giá) không có "a" vì đang chỉ kinh nghiệm tích lũy nói chung.'
    },
    {
      word: 'advice', pos: 'n.', band: '3.5–4.5', ipa: '/ədˈvaɪs/', vi: 'lời khuyên (danh từ KHÔNG đếm được)',
      about: 'Bẫy kinh điển của người Việt: TUYỆT ĐỐI không viết "an advice" hay "advices"! Phải nói "a piece of advice" hoặc "some advice". Động từ là "advise" (chữ s).',
      ex: 'My teacher gave me some useful advice on IELTS Writing.',
      exVi: 'Thầy giáo đã cho tôi vài lời khuyên hữu ích về IELTS Writing.',
      note: '📌 Chú thích ví dụ: Cụm chuẩn là "give someone advice ON something" (cho ai lời khuyên về việc gì). Nhớ phân biệt: advice (n. - đọc âm /s/) vs. advise (v. - đọc âm /z/).'
    },
    {
      word: 'prefer', pos: 'v.', band: '0–4.5', ipa: '/prɪˈfɜːr/', vi: 'thích ... hơn',
      about: 'Động từ cực hay dùng trong Speaking Part 1 khi giám khảo hỏi "Do you prefer A or B?". Không dùng với "than" — phải dùng với "TO"!',
      ex: 'I prefer reading paper books to reading on a phone screen.',
      exVi: 'Tôi thích đọc sách giấy hơn là đọc trên màn hình điện thoại.',
      note: '📌 Chú thích ví dụ: Công thức bắt buộc: "prefer V-ing TO V-ing" (hoặc prefer N1 to N2). Lỗi sai phổ biến nhất là viết "prefer A than B" — sửa ngay thành "TO"!'
    }
  ];

  const DEEP_ANNOTATED_VOCAB = [
    {
      word: 'sustainable', pos: 'adj.', band: '7.0', ipa: '/səˈsteɪ.nə.bəl/', vi: 'bền vững, duy trì được lâu dài không gây hại',
      about: 'Gốc động từ "sustain" (duy trì). Dùng được cho cả môi trường (sustainable energy), kinh tế (sustainable growth) và thói quen học (a sustainable study habit). Trái nghĩa: "unsustainable".',
      ex: 'Governments must invest in sustainable public transport to cut emissions.',
      exVi: 'Chính phủ phải đầu tư vào giao thông công cộng bền vững để giảm khí thải.',
      note: '📌 Chú thích ví dụ: "invest IN + N" (đầu tư vào), "cut emissions" = giảm khí thải (gọn và tự nhiên hơn "reduce the amount of gas").'
    },
    {
      word: 'essential', pos: 'adj.', band: '6.0', ipa: '/ɪˈsen.ʃəl/', vi: 'thiết yếu, vô cùng quan trọng',
      about: 'Từ nâng cấp trực tiếp cho "very important" (Band 5.0). Không dùng "very essential" vì bản thân từ này đã mang nghĩa cực mạnh (tính từ cực độ).',
      ex: 'Good time management is essential for achieving a high IELTS score.',
      exVi: 'Quản lý thời gian tốt là điều thiết yếu để đạt điểm IELTS cao.',
      note: '📌 Chú thích ví dụ: Cấu trúc "be essential FOR + V-ing/N" hoặc "It is essential TO V". Chú ý cụm "achieve a score" (đạt điểm số), tránh nói "take a high score".'
    },
    {
      word: 'inevitable', pos: 'adj.', band: '7.5', ipa: '/ɪnˈev.ɪ.tə.bəl/', vi: 'không thể tránh khỏi, tất yếu xảy ra',
      about: 'Cực kỳ ăn điểm trong Writing Task 2 khi bàn về xu hướng công nghệ, toàn cầu hóa hay biến đổi khí hậu. Trạng từ là "inevitably" (tất yếu là).',
      ex: 'Some job displacement appears inevitable as automation expands.',
      exVi: 'Một phần sự dịch chuyển việc làm dường như không thể tránh khỏi khi tự động hóa mở rộng.',
      note: '📌 Chú thích ví dụ: Dùng động từ rào đón "appears inevitable" (dường như tất yếu) thay vì "is inevitable" giúp câu khách quan chuẩn Band 8.0.'
    },
    {
      word: 'profound', pos: 'adj.', band: '8.0', ipa: '/prəˈfaʊnd/', vi: 'sâu sắc, lớn lao, ảnh hưởng sâu rộng',
      about: 'Thay thế hoàn hảo cho "big / huge" khi đi cùng "impact, effect, change, influence". Nhấn âm 2: pro-FOUND.',
      ex: 'Early childhood nutrition has a profound impact on brain development.',
      exVi: 'Dinh dưỡng đầu đời có tác động sâu sắc đến sự phát triển trí não.',
      note: '📌 Chú thích ví dụ: Collocation đắt giá: "have a profound impact ON something". Luôn nhớ giới từ "ON" sau impact/effect/influence!'
    },
    {
      word: 'feasible', pos: 'adj.', band: '7.5', ipa: '/ˈfiː.zə.bəl/', vi: 'khả thi, có thể thực hiện được trên thực tế',
      about: 'Đồng nghĩa học thuật của "possible / practical". Dùng cực tốt ở đoạn Giải pháp (Solution) trong Writing Task 2 & Speaking Part 3. Danh từ: "feasibility".',
      ex: 'Banning all private cars overnight is neither realistic nor feasible.',
      exVi: 'Cấm toàn bộ xe cá nhân chỉ sau một đêm vừa không thực tế vừa không khả thi.',
      note: '📌 Chú thích ví dụ: Cấu trúc song song "neither + Adj1 + nor + Adj2" (không A cũng không B) giúp tăng điểm Ngữ pháp (GRA) ngay lập tức.'
    },
    {
      word: 'ubiquitous', pos: 'adj.', band: '8.5', ipa: '/juːˈbɪk.wɪ.təs/', vi: 'phổ biến khắp nơi, có mặt ở mọi chỗ',
      about: 'Từ C2 thay thế cho "everywhere / very common" khi nói về smartphone, camera, mạng xã hội, quảng cáo. Đọc chuẩn: /juː-BIK-wi-təs/.',
      ex: 'Contactless payment apps have become ubiquitous in modern Vietnamese cities.',
      exVi: 'Các ứng dụng thanh toán không chạm đã trở nên phổ biến khắp nơi ở các đô thị Việt Nam hiện đại.',
      note: '📌 Chú thích ví dụ: Thì Hiện tại hoàn thành ("have become") diễn tả sự thay đổi từ quá khứ kéo dài tới hiện tại — cực chuẩn cho câu mở bài Writing Task 2.'
    },
    {
      word: 'detrimental', pos: 'adj.', band: '8.0', ipa: '/ˌdet.rɪˈmen.təl/', vi: 'có hại, gây tổn hại nghiêm trọng',
      about: 'Thay thế học thuật cho "bad / harmful". BẮT BUỘC đi cùng giới từ "TO" (detrimental to health / mental well-being).',
      ex: 'Excessive late-night scrolling is detrimental to teenagers’ sleep quality.',
      exVi: 'Lướt điện thoại quá mức vào đêm khuya gây hại nghiêm trọng cho chất lượng giấc ngủ của thanh thiếu niên.',
      note: '📌 Chú thích ví dụ: Chú ý sở hữu cách số nhiều: "teenagers’" (dấu nháy đặt SAU chữ s). Cụm "sleep quality" gọn hơn "the quality of sleep".'
    },
    {
      word: 'incentivize', pos: 'v.', band: '8.0', ipa: '/ɪnˈsen.tɪ.vaɪz/', vi: 'tạo động lực khuyến khích (thường qua lợi ích/tiền thưởng)',
      about: 'Mạnh và chính xác hơn "encourage" khi nói về chính sách thuế, trợ giá của chính phủ hoặc thưởng của công ty. Danh từ: "incentive" (động lực/ưu đãi).',
      ex: 'Tax breaks can incentivize small firms to adopt green technologies.',
      exVi: 'Miễn giảm thuế có thể khuyến khích doanh nghiệp nhỏ áp dụng công nghệ xanh.',
      note: '📌 Chú thích ví dụ: Cấu trúc "incentivize + O + TO V" (khuyến khích ai làm gì). "adopt" (áp dụng chính sách/công nghệ) — cẩn thận đừng viết nhầm thành "adapt" (thích nghi)!'
    }
  ];

  function renderAnnotatedCards(list) {
    return `
      <div class="v55-grid">
        ${list.map((v, i) => `
          <div class="v56-vocab-card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px">
              <div>
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  <strong style="font-size:15.5px;color:var(--accent)">${esc(v.word)}</strong>
                  <span class="v51-keycap" style="font-size:10px">${esc(v.pos)} · Band ${esc(v.band)}</span>
                </div>
                <div style="font-family:'JetBrains Mono',monospace;font-size:11.5px;color:var(--text-secondary);margin-top:2px">${esc(v.ipa)}</div>
              </div>
              <div style="display:flex;gap:4px">
                <button type="button" class="v52-vbtn pri" data-v56-say="${esc(v.word + '. ' + v.ex)}" title="Nghe từ + ví dụ HD">🔊 HD</button>
                <button type="button" class="v52-vbtn" data-v56-loop="${esc(v.ex)}" title="Shadowing 3 tốc độ">🔁 3x</button>
              </div>
            </div>
            <div style="font-size:13px;font-weight:800">🇻🇳 ${esc(v.vi)}</div>
            <div class="v56-word-about">📖 <strong>Bản thân từ:</strong> ${esc(v.about)}</div>
            <div class="v56-ex-box">
              <div style="font-weight:700" class="v56-tappable-hint">“${esc(v.ex)}”</div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:3px">→ ${esc(v.exVi)}</div>
            </div>
            <div class="v56-footnote">${esc(v.note)}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function wireAudioButtons(root) {
    root.querySelectorAll('[data-v56-say]').forEach((b) => {
      b.onclick = () => say(b.dataset.v56Say, 'en-GB', 0.9);
    });
    root.querySelectorAll('[data-v56-loop]').forEach((b) => {
      b.onclick = () => shadowLoop(b.dataset.v56Loop);
    });
  }

  function mountFoundationSuperHub() {
    const tab = document.getElementById('tab-foundation');
    if (!tab || document.getElementById('v56-bar-foundation')) return;

    const originalNodes = Array.from(tab.children);

    // Panel A: Lộ trình 0 -> 4.5 (30 Ngày Nhanh & Đơn Giản)
    const pZero = document.createElement('section');
    pZero.id = 'v56-f-zero45';
    pZero.className = 'v55-box';
    pZero.style.marginTop = '0';
    pZero.innerHTML = `
      <div class="v52-studio-hdr">
        <div>
          <span class="v51-j-badge">🚀 TĂNG BAND 0.0 → 4.5 NHANH · ĐƠN GIẢN · KHÔNG QUÁ TẢI</span>
          <h3 style="font-family:'Fraunces',Georgia,serif;font-size:18px;font-weight:800;margin-top:5px">
            Lộ Trình 30 Ngày Xóa Mù Gốc (Đúng 4 Bước Cốt Lõi)
          </h3>
        </div>
        <span class="v51-keycap">45 phút / ngày</span>
      </div>
      <div class="v56-week-grid">
        ${ZERO_TO_45_WEEKS.map((w) => `
          <div class="v56-week-card">
            <span class="v51-j-badge" style="width:fit-content">${esc(w.badge)}</span>
            <h4>${esc(w.title)}</h4>
            <ul>${w.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
          </div>
        `).join('')}
      </div>
      <div style="margin-top:14px;padding:13px 15px;border-radius:15px;background:var(--surface-muted);border:1px solid var(--border-subtle);font-size:12.5px;line-height:1.58">
        <strong>🎯 5 Khung Câu Vàng Band 4.5 (Áp dụng được cho MỌI câu hỏi Speaking &amp; Writing):</strong><br/>
        1. <strong>Nêu ý thích:</strong> <span class="v56-tappable-hint">I really enjoy + V-ing because it helps me relax.</span> <button type="button" class="v52-vbtn" data-v56-say="I really enjoy reading books because it helps me relax." style="padding:2px 6px">🔊</button><br/>
        2. <strong>Nêu quan điểm:</strong> <span class="v56-tappable-hint">In my opinion, ... is very important for our daily life.</span> <button type="button" class="v52-vbtn" data-v56-say="In my opinion, good health is very important for our daily life." style="padding:2px 6px">🔊</button><br/>
        3. <strong>Đưa lý do:</strong> <span class="v56-tappable-hint">The main reason is that it saves both time and money.</span> <button type="button" class="v52-vbtn" data-v56-say="The main reason is that it saves both time and money." style="padding:2px 6px">🔊</button><br/>
        4. <strong>Đưa ví dụ:</strong> <span class="v56-tappable-hint">For example, many students use public buses to go to school.</span> <button type="button" class="v52-vbtn" data-v56-say="For example, many students use public buses to go to school." style="padding:2px 6px">🔊</button><br/>
        5. <strong>So sánh đơn giản:</strong> <span class="v56-tappable-hint">Compared to the past, life today is much more convenient.</span> <button type="button" class="v52-vbtn" data-v56-say="Compared to the past, life today is much more convenient." style="padding:2px 6px">🔊</button>
      </div>
    `;
    wireAudioButtons(pZero);

    // Panel B: Tinh Hoa Phương Pháp 7 Web IELTS Lớn Nhất
    const pMethods = document.createElement('section');
    pMethods.id = 'v56-f-methods';
    pMethods.className = 'v55-box';
    pMethods.style.marginTop = '0';
    pMethods.innerHTML = `
      <div class="v52-studio-hdr">
        <div>
          <span class="v51-j-badge">🌍 TINH HOA PHƯƠNG PHÁP 7 HỆ THỐNG IELTS LỚN NHẤT</span>
          <h3 style="font-family:'Fraunces',Georgia,serif;font-size:18px;font-weight:800;margin-top:5px">
            Học Đúng Cách Để Tăng Band Nhanh Gấp Đôi (AIO · Simon · Liz · DOL · Ngọc Bách · ForumFlash · IDP)
          </h3>
        </div>
      </div>
      <div class="v55-grid">
        ${TOP_IELTS_METHODS.map((m) => `
          <div class="v55-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <strong style="font-size:14px;color:var(--accent)">${esc(m.source)}</strong>
                <span class="v51-keycap" style="font-size:10px">${esc(m.tag)}</span>
              </div>
              <p style="font-size:12.5px;line-height:1.52;margin:7px 0 0">${esc(m.core)}</p>
            </div>
            <div style="font-size:11.5px;color:var(--terra,#C76B2A);font-weight:700;padding-top:6px;border-top:1px dashed var(--border-subtle)">✅ Áp dụng ngay trên web: ${esc(m.apply)}</div>
          </div>
        `).join('')}
      </div>
    `;

    // Panel C: Kho Từ Vựng Gốc 0 -> 4.5 Có Chú Thích Chi Tiết Dưới Ví Dụ
    const pZeroVocab = document.createElement('section');
    pZeroVocab.id = 'v56-f-vocab045';
    pZeroVocab.className = 'v55-box';
    pZeroVocab.style.marginTop = '0';
    pZeroVocab.innerHTML = `
      <div class="v52-studio-hdr">
        <div>
          <span class="v51-j-badge">🌱 TỪ VỰNG GỐC BAND 0.0 → 4.5 (CHÚ THÍCH SÂU DƯỚI MỖI VÍ DỤ)</span>
          <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17.5px;font-weight:800;margin-top:5px">
            Hiểu Tận Gốc Bản Thân Từ + Ngữ Pháp Trong Ví Dụ (Chạm 1 lần vào bất kỳ từ nào để tra nghĩa!)
          </h3>
        </div>
        <span class="v51-keycap">${ZERO_TO_45_ANNOTATED_VOCAB.length} từ cốt lõi</span>
      </div>
      ${renderAnnotatedCards(ZERO_TO_45_ANNOTATED_VOCAB)}
    `;
    wireAudioButtons(pZeroVocab);

    // Clean AIO Separated Sub-View Bar for #tab-foundation
    const bar = document.createElement('div');
    bar.id = 'v56-bar-foundation';
    bar.className = 'v54-subbar';
    bar.setAttribute('role', 'tablist');

    const views = [
      { id: 'zero45', label: '🚀 Lộ Trình 0 → 4.5', panel: pZero },
      { id: 'methods', label: '🌍 Phương Pháp Top IELTS', panel: pMethods },
      { id: 'vocab045', label: '🌱 Từ Gốc + Chú Thích', panel: pZeroVocab },
      { id: 'ipa', label: '📐 44 Âm IPA & Giáo Trình', panel: null }
    ];

    bar.innerHTML = views.map((v, i) => `
      <button type="button" role="tab" class="v54-subtab ${i === 0 ? 'active' : ''}" data-f56="${v.id}" aria-selected="${i === 0 ? 'true' : 'false'}">${esc(v.label)}</button>
    `).join('');

    tab.insertBefore(bar, tab.firstChild);
    tab.insertBefore(pZero, bar.nextSibling);
    tab.insertBefore(pMethods, pZero.nextSibling);
    tab.insertBefore(pZeroVocab, pMethods.nextSibling);

    const setView = (id) => {
      bar.querySelectorAll('.v54-subtab').forEach((b) => {
        const on = b.dataset.f56 === id;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      views.forEach((v) => {
        if (v.panel) {
          if (v.id === id) v.panel.removeAttribute('data-v54-hidden');
          else v.panel.setAttribute('data-v54-hidden', '1');
        }
      });
      originalNodes.forEach((n) => {
        if (id === 'ipa') n.removeAttribute('data-v54-hidden');
        else n.setAttribute('data-v54-hidden', '1');
      });
    };

    bar.querySelectorAll('.v54-subtab').forEach((b) => {
      b.onclick = () => {
        const next = b.dataset.f56;
        if (document.startViewTransition) document.startViewTransition(() => setView(next));
        else setView(next);
      };
    });
    setView('zero45');
  }

  /* ========================================================================
     4. DEEP ANNOTATED VOCABULARY VAULT IN #tab-vocab (Band 4.5 -> 8.5+)
     ======================================================================== */
  function mountAnnotatedVocabVault() {
    const vocabTab = document.getElementById('tab-vocab');
    if (!vocabTab || document.getElementById('v56-annotated-vocab')) return;

    const box = document.createElement('section');
    box.id = 'v56-annotated-vocab';
    box.className = 'v55-box';
    box.innerHTML = `
      <div class="v52-studio-hdr">
        <div>
          <span class="v51-j-badge">📝 TỪ VỰNG CHUYÊN SÂU · GIẢI THÍCH BẢN THÂN TỪ &amp; CHÚ THÍCH DƯỚI VÍ DỤ</span>
          <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin-top:5px">
            Học Hiểu Tận Gốc Band 6.0 → 8.5+ (Ấn 1 chạm vào bất kỳ từ tiếng Anh nào để ra nghĩa Việt!)
          </h3>
        </div>
        <span class="v51-keycap">${DEEP_ANNOTATED_VOCAB.length} từ học sâu</span>
      </div>
      ${renderAnnotatedCards(DEEP_ANNOTATED_VOCAB)}
    `;
    wireAudioButtons(box);
    vocabTab.appendChild(box);
  }

  // Auto-hide AI Error Coach when user moves to a new word in Deep Typing
  function watchDeepTypingReset() {
    const prev = document.getElementById('deepModelPreview');
    if (!prev) return;
    const obs = new MutationObserver(() => {
      const coach = document.getElementById('v56-ai-error-coach');
      const res = document.getElementById('deepResultBox');
      if (coach && res && res.classList.contains('hidden')) {
        coach.style.display = 'none';
      }
    });
    obs.observe(prev, { childList: true, characterData: true, subtree: true });
  }

  function boot() {
    mountOneTapWordGloss();
    mountFoundationSuperHub();
    mountAnnotatedVocabVault();
    watchDeepTypingReset();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
