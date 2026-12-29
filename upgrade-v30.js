/* LexiBand 8.0 Pro — Upgrade v30/v32 Drop-in Script
 * Features:
 * 1. Hash navigation & PWA update banner
 * 2. Live On-Page Speaking AI Teacher (context-aware Vietnamese + UK/AU/US accent & speed)
 * 3. Instant Pronunciation Checker (Web Speech Recognition) right on any lesson
 * 4. Anti-Overwhelm 15-Minute Daily Focus Mode (3 calm steps/day)
 * 5. Authentic IELTS Exam Pacing Timer (Part 1: 30s, Part 2: 1m prep -> 2m talk, Part 3: 45s, Writing 5m outline)
 */
(function () {
  'use strict';
  const VALID_TABS = new Set([
    'dashboard', 'foundation', 'vocab', 'listening',
    'reading', 'writing', 'speaking', 'mocktest',
    'coachv3', 'grammar', 'mindset', 'planner'
  ]);

  function openTabFromHash() {
    const raw = (window.location.hash || '').replace(/^#/, '').trim().toLowerCase();
    const map = { read: 'reading', listen: 'listening', write: 'writing', speak: 'speaking', typing: 'vocab' };
    const target = map[raw] || raw;
    if (!target || !VALID_TABS.has(target)) return;
    const btn = document.querySelector(`[data-tab="${target}"]`);
    if (btn) { btn.click(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  }

  function initUpdateBanner() {
    if (!('serviceWorker' in navigator)) return;
    const banner = document.createElement('div');
    banner.id = 'lb30-update-banner';
    banner.innerHTML = '<span>✨ Đã có bản LexiBand v37 mới!</span><button type="button" id="lb30-reload">Cập nhật ngay</button>';
    document.body.appendChild(banner);
    let waiting = null;
    banner.querySelector('#lb30-reload').onclick = () => {
      if (waiting) waiting.postMessage({ type: 'SKIP_WAITING' });
      window.location.reload();
    };
    navigator.serviceWorker.getRegistration().then((reg) => {
      if (!reg) return;
      if (reg.waiting) { waiting = reg.waiting; banner.classList.add('show'); }
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', () => {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            waiting = nw; banner.classList.add('show');
          }
        });
      });
    }).catch(() => {});
  }

  function cleanTxt(el) {
    return el ? (el.textContent || '').replace(/\s+/g, ' ').trim() : '';
  }

  function isVisible(id) {
    const el = document.getElementById(id);
    return !!(el && !el.classList.contains('hidden'));
  }

  function getActiveTabId() {
    const sec = document.querySelector('section.tab-panel:not(.hidden)');
    return sec ? sec.id.replace(/^tab-/, '') : 'dashboard';
  }

  function switchAppTab(tabId) {
    const btn = document.querySelector(`[data-tab="${tabId}"]`);
    if (btn) btn.click();
  }

  function buildVocabCoachPayload(w, modeLabel) {
    const word = String(w.word || '').trim();
    const meaning = String(w.meaning || w.vi || '').trim();
    const ipa = String(w.ipa || '').trim();
    const vtype = String(w.type || w.pos || '').trim();
    const col = String(w.col || w.collocation || '').trim();
    const syn = String(w.syn || '').trim();
    const ex = String(w.ex || w.example || '').trim();
    const tip = String(w.tip || '').trim();

    const viParts = [`Từ đang học (${modeLabel}) là "${word}"`];
    if (vtype) viParts.push(`(${vtype})`);
    if (meaning) viParts.push(`nghĩa là: ${meaning}.`);
    if (col) viParts.push(`Cụm đi kèm: ${col}.`);
    if (syn) viParts.push(`${syn}.`);
    if (tip) viParts.push(tip);

    return {
      tag: `📚 ${modeLabel} · ${word}`,
      vi: viParts.join(' '),
      en: ex ? `${word}. ${ex}` : word,
      pronTarget: ex || word,
      displayEn: ex ? `${word} ${ipa ? `(${ipa})` : ''} — ${ex}` : `${word} ${ipa}`
    };
  }

  function getCurrentLessonContext() {
    const tab = getActiveTabId();

    if (tab === 'vocab') {
      // 1. Check exact visible Vocab sub-mode so AI Teacher ALWAYS matches the word on screen!
      if (isVisible('vocab-deep-view') && window.__activeDeepWord) {
        return buildVocabCoachPayload(window.__activeDeepWord, 'Học sâu gõ câu');
      }
      if (isVisible('vocab-typing-view') && window.__activeTypingWord) {
        return buildVocabCoachPayload(window.__activeTypingWord, 'Gõ từ chính tả');
      }
      if (isVisible('vocab-quiz-view')) {
        const qw = cleanTxt(document.getElementById('quizWordDisplay'));
        const qh = cleanTxt(document.getElementById('quizHint'));
        if (qw) {
          return {
            tag: `🧩 Quiz · ${qw}`,
            vi: `Câu hỏi Quiz hiện tại đang kiểm tra từ "${qw}". ${qh || 'Hãy nhớ lại ngữ cảnh câu ví dụ và loại trừ các đáp án sai nghĩa trước khi chọn.'}`,
            en: qw,
            pronTarget: qw,
            displayEn: qw
          };
        }
      }
      if (isVisible('vocab-flashcard-view')) {
        if (window.__activeFlashcardWord) {
          return buildVocabCoachPayload(window.__activeFlashcardWord, 'Flashcard SRS');
        }
        const word = cleanTxt(document.getElementById('fcWord'));
        if (word) {
          return buildVocabCoachPayload({
            word,
            ipa: cleanTxt(document.getElementById('fcIpa')),
            meaning: cleanTxt(document.getElementById('fcMeaning')),
            col: cleanTxt(document.getElementById('fcCollocation')),
            syn: cleanTxt(document.getElementById('fcSynonym')),
            ex: cleanTxt(document.getElementById('fcExample'))
          }, 'Flashcard SRS');
        }
      }
      if (isVisible('vocab-list-view')) {
        const firstRowWord = cleanTxt(document.querySelector('#vocabTableBody tr td:first-child .font-bold'));
        const firstRowMean = cleanTxt(document.querySelector('#vocabTableBody tr td:nth-child(2) .font-medium'));
        if (firstRowWord) {
          return buildVocabCoachPayload({ word: firstRowWord, meaning: firstRowMean }, 'Bảng tra cứu');
        }
      }
      return {
        tag: '📚 Từ vựng & Cụm từ',
        vi: 'Kho 6.572 từ & cụm từ chuẩn IELTS và đời thực (0 trùng lặp). Chọn thẻ Flashcard hoặc Gõ sâu câu rồi bấm Giảng bài này để thầy giảng đúng từ đang mở nhé!',
        en: 'Consistent daily active recall is the fastest path to IELTS Band 8.0.',
        pronTarget: 'Consistent daily active recall is the fastest path to IELTS Band 8.0.',
        displayEn: 'Consistent daily active recall is the fastest path to IELTS Band 8.0.'
      };
    }

    if (tab === 'listening') {
      const title = cleanTxt(document.getElementById('listenTitle'));
      const tip = cleanTxt(document.getElementById('listenTip'));
      const transcript = cleanTxt(document.getElementById('listenTranscriptText'));
      const firstLine = transcript ? transcript.split(/(?<=[.!?])\s+/)[0].slice(0, 180) : '';
      return {
        tag: '🎧 Listening Lab',
        vi: `Bài nghe hiện tại: ${title || 'IELTS Listening'}. ${tip || 'Mẹo phòng thi thật: Nghe kỹ từ bẫy đổi ý (on second thoughts, actually, instead) và đổi giọng Anh/Úc/Mỹ để làm quen đề thật.'}`,
        en: firstLine || 'On second thoughts, let us reserve Friday morning instead of Thursday.',
        pronTarget: firstLine || 'On second thoughts, let us reserve Friday morning instead of Thursday.',
        displayEn: firstLine || (title ? `Đang mở: ${title}` : 'Đổi giọng UK / AU / US để luyện tai sát đề thi IELTS thật.')
      };
    }

    if (tab === 'reading') {
      const title = cleanTxt(document.getElementById('readTitle'));
      const firstPara = cleanTxt(document.querySelector('#readPassage p'));
      const firstSentence = firstPara ? (firstPara.split(/(?<=[.!?])\s+/)[0] || firstPara.slice(0, 180)) : '';
      return {
        tag: '📖 Reading Lab',
        vi: `Bài đọc hiện tại: ${title || 'IELTS Academic Reading'}. Chiến thuật không bị ngợp: Đọc câu hỏi trước, tìm Paraphrase thay vì tìm đúng mặt chữ, và không bao giờ suy diễn ngoài bài với Not Given.`,
        en: firstSentence || 'Always match meaning through paraphrases rather than hunting for identical words.',
        pronTarget: firstSentence || 'Always match meaning through paraphrases rather than hunting for identical words.',
        displayEn: firstSentence || 'Scan keywords → verify Paraphrase → distinguish False vs Not Given.'
      };
    }

    if (tab === 'writing') {
      const prompt = cleanTxt(document.getElementById('writePromptText'));
      const vocabChips = Array.from(document.querySelectorAll('#writeSampleVocab span'))
        .map(el => cleanTxt(el)).filter(Boolean).slice(0, 6);
      const vStr = vocabChips.length ? `Cụm từ ăn điểm nên lồng ghép: ${vocabChips.join(', ')}.` : 'Dành 5 phút lập dàn ý 2 luận điểm chính rõ ràng trước khi viết.';
      return {
        tag: '✍️ Writing Lab',
        vi: `Mẹo phòng thi Writing cho đề hiện tại: Ưu tiên trả lời đúng trọng tâm đề, chia rõ đoạn và dùng cấu trúc câu phức tự nhiên. ${vStr}`,
        en: prompt ? prompt.slice(0, 200) : 'A compelling argument can be made that balanced policy strikes a delicate compromise.',
        pronTarget: 'A compelling argument can be made that balanced policy strikes a delicate compromise.',
        displayEn: vocabChips.length ? `Từ vựng gợi ý: ${vocabChips.join(' · ')}` : (prompt ? prompt.slice(0, 180) + '...' : '')
      };
    }

    if (tab === 'speaking') {
      const firstCard = document.querySelector('#speakingCardsGrid > div');
      const q = cleanTxt(firstCard ? firstCard.querySelector('h3') : null);
      const tip = cleanTxt(firstCard ? firstCard.querySelector('p') : null);
      const sample = cleanTxt(firstCard ? firstCard.querySelector('p.italic') : null).replace(/^"|"$/g, '');
      const firstSampleSentence = sample ? (sample.split(/(?<=[.!?])\s+/)[0] || sample.slice(0, 180)) : '';
      return {
        tag: '🗣️ Speaking Studio',
        vi: `Chuẩn thi Speaking: Nói tự nhiên, rõ âm cuối (-s/-ed/-t), ngắt nhịp đều thay vì nói quá nhanh. ${tip ? 'Gợi ý: ' + tip : ''}`,
        en: sample ? sample.slice(0, 260) : (q || 'To be completely candid, speaking naturally matters far more than memorizing rare words.'),
        pronTarget: firstSampleSentence || 'To be completely candid, speaking naturally matters far more than memorizing rare words.',
        displayEn: firstSampleSentence || (q ? `Câu hỏi: ${q.split('\n')[0]}` : 'Bấm Mic để thử đọc mẫu & chấm phát âm ngay!')
      };
    }

    if (tab === 'grammar') {
      const firstCard = document.querySelector('#grammarGrid > div');
      const title = cleanTxt(firstCard ? firstCard.querySelector('h3') : null);
      const high = cleanTxt(firstCard ? firstCard.querySelector('.text-sage-700 + p, .font-medium') : null);
      return {
        tag: '📐 Cấu trúc câu Band 7.5–8.5+',
        vi: `Trong 20 cấu trúc câu nâng cao này, mỗi bài viết chỉ cần dùng chính xác 2–3 cấu trúc (Having + V3, Whereby, That of/Those of, Đảo ngữ, Câu chẻ) là đủ chạm Band 8.0 GRA. ${title ? 'Đang xem: ' + title + '.' : ''}`,
        en: high || 'Having invested heavily in rail infrastructure for a decade, the city curtailed peak-hour gridlock.',
        pronTarget: high || 'Having invested heavily in rail infrastructure for a decade, the city curtailed peak-hour gridlock.',
        displayEn: high || 'Having invested heavily in rail infrastructure for a decade, the city curtailed peak-hour gridlock.'
      };
    }

    return {
      tag: '🎓 Thầy AI IELTS 8.0',
      vi: 'Chào em! Để học hiệu quả mà không bị ngợp, hãy mở tab "🎯 15p" để hoàn thành 3 bước nhẹ hôm nay, hoặc bấm tab "⚖️ Giám khảo" để chấm sát nút cả 4 kỹ năng nhé!',
      en: 'Consistent daily practice beats last-minute cramming every single time.',
      pronTarget: 'Consistent daily practice beats last-minute cramming every single time.',
      displayEn: 'Mở bất kỳ tab kỹ năng hoặc thẻ từ nào — thầy sẽ giảng đúng nội dung đang hiện trên màn hình!'
    };
  }

  function scorePronunciation(target, spoken) {
    const clean = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9'\s]+/g, ' ').replace(/\s+/g, ' ').trim();
    const tWords = clean(target).split(' ').filter(Boolean);
    const sWords = new Set(clean(spoken).split(' ').filter(Boolean));
    if (!tWords.length) return { pct: 0, missed: [], html: '' };
    let hit = 0;
    const missed = [];
    const html = tWords.map((w) => {
      if (sWords.has(w)) {
        hit++;
        return `<span class="lb31-ok">${w}</span>`;
      }
      missed.push(w);
      return `<span class="lb31-miss">${w}</span>`;
    }).join(' ');
    const pct = Math.round((hit / tWords.length) * 100);
    return { pct, missed: Array.from(new Set(missed)).slice(0, 6), html };
  }

  function initLiveAiVoiceCoach() {
    if (document.getElementById('lb31-live-fab')) return;

    const fab = document.createElement('button');
    fab.id = 'lb31-live-fab';
    fab.type = 'button';
    fab.setAttribute('aria-label', 'Thầy giáo AI nói trực tiếp & Chế độ không ngợp');
    fab.innerHTML = '<span class="lb31-dot"></span><span>🎙️ Thầy AI giảng bài</span>';
    document.body.appendChild(fab);

    const todayKey = 'lb32_focus_' + new Date().toISOString().slice(0, 10);
    let focusState = { s1: false, s2: false, s3: false };
    try {
      const saved = JSON.parse(localStorage.getItem(todayKey) || 'null');
      if (saved && typeof saved === 'object') focusState = Object.assign(focusState, saved);
    } catch (_) {}

    const card = document.createElement('aside');
    card.id = 'lb31-live-card';
    card.setAttribute('aria-live', 'polite');
    card.innerHTML = `
      <div class="lb31-head">
        <div class="lb31-head-title"><span>🎓</span><span>Thầy AI &amp; Giám Khảo IELTS 2025</span></div>
        <button type="button" class="lb31-close" id="lb31-close-btn" aria-label="Đóng">✕</button>
      </div>
      <div class="lb31-tabs" role="tablist">
        <button type="button" class="lb31-tab active" data-lbpane="coach">🎙️ Giảng</button>
        <button type="button" class="lb31-tab" data-lbpane="examiner">⚖️ Giám khảo</button>
        <button type="button" class="lb31-tab" data-lbpane="focus">🎯 15p</button>
        <button type="button" class="lb31-tab" data-lbpane="exam">⏱️ Thi</button>
      </div>

      <!-- PANE 1: LIVE COACH + PRONUNCIATION -->
      <div class="lb31-pane active" data-lbpane-body="coach">
        <div class="lb31-body">
          <div class="lb31-ctx-tag" id="lb31-ctx-tag">🎓 Thầy AI IELTS 8.0</div>
          <div id="lb31-vi-text"></div>
          <div class="lb31-en-box" id="lb31-en-text"></div>
          <div class="lb31-controls-row">
            <label>Giọng thi:
              <select id="lb31-accent" class="lb31-select">
                <option value="en-GB">🇬🇧 Anh (UK)</option>
                <option value="en-AU">🇦🇺 Úc (AU)</option>
                <option value="en-US">🇺🇸 Mỹ (US)</option>
              </select>
            </label>
            <label>Tốc độ:
              <select id="lb31-rate" class="lb31-select">
                <option value="0.8">0.8x Rõ âm cuối</option>
                <option value="0.95" selected>0.95x Chuẩn thi</option>
                <option value="1.08">1.08x Nhanh</option>
              </select>
            </label>
          </div>
          <div class="lb31-pron-box" id="lb31-pron-box"></div>
        </div>
        <div class="lb31-actions">
          <button type="button" class="lb31-btn lb31-btn-primary" id="lb31-speak-vi">🔊 Giảng bài này</button>
          <button type="button" class="lb31-btn lb31-btn-gold" id="lb31-speak-en">🇬🇧 Đọc mẫu</button>
          <button type="button" class="lb31-btn lb31-btn-mic" id="lb31-mic-btn">🎤 Chấm phát âm</button>
          <button type="button" class="lb31-btn lb31-btn-muted" id="lb31-stop-btn">⏹ Dừng</button>
          <button type="button" class="lb31-btn lb31-btn-muted" id="lb31-youglish-btn" title="Nghe người bản xứ phát âm cụm từ này trong video YouTube thật">🎬 YouGlish</button>
          <button type="button" class="lb31-btn lb31-btn-muted" id="lb31-open-chat">💬 Khung chat</button>
        </div>
        <div class="lb31-foot">
          <label><input type="checkbox" id="lb31-auto-speak" /> Tự đọc khi chuyển tab</label>
          <span id="lb31-status">Sẵn sàng</span>
        </div>
      </div>

      <!-- PANE 2: STRICT 4-SKILL IELTS EXAMINER -->
      <div class="lb31-pane" data-lbpane-body="examiner">
        <div class="lb31-body">
          <div class="lb31-ctx-tag">⚖️ Giám khảo IELTS chấm sát nút cả 4 kỹ năng</div>
          <div class="lb31-controls-row" style="margin-top:4px;">
            <label>Kỹ năng:
              <select id="lb31-ex-skill" class="lb31-select">
                <option value="writing2">✍️ Writing Task 2 (≥250 từ)</option>
                <option value="writing1">📊 Writing Task 1 (≥150 từ)</option>
                <option value="speaking">🗣️ Speaking (FC · LR · GRA · PR)</option>
                <option value="listening">🎧 Listening (Quy đổi /40 câu)</option>
                <option value="reading">📖 Reading Academic (/40 câu)</option>
              </select>
            </label>
          </div>
          <div id="lb31-ex-lr-wrap" style="display:none;margin-top:8px;">
            <label style="font-size:11.5px;font-weight:700;">Số câu đúng (0–40):
              <input id="lb31-ex-raw" type="number" min="0" max="40" value="30" class="lb31-select" style="width:68px;margin-left:6px;" />
            </label>
          </div>
          <div id="lb31-ex-text-wrap">
            <textarea id="lb31-ex-input" class="lb31-ex-textarea" placeholder="Dán bài Writing hoặc câu trả lời Speaking vào đây (hoặc bấm Lấy bài đang viết / Ghi âm nói)..."></textarea>
          </div>
          <div class="lb31-ex-result" id="lb31-ex-result"></div>
        </div>
        <div class="lb31-actions">
          <button type="button" class="lb31-btn lb31-btn-primary" id="lb31-ex-grade">⚖️ Chấm sát nút</button>
          <button type="button" class="lb31-btn lb31-btn-gold" id="lb31-ex-pull">📥 Lấy bài đang làm</button>
          <button type="button" class="lb31-btn lb31-btn-mic" id="lb31-ex-rec" style="display:none;">🎤 Nói để chấm</button>
        </div>
      </div>

      <!-- PANE 2: ANTI-OVERWHELM 15-MINUTE FOCUS -->
      <div class="lb31-pane" data-lbpane-body="focus">
        <div class="lb31-body">
          <div class="lb31-ctx-tag">🌿 Lộ trình nhẹ 15 phút / ngày — Không bị ngợp</div>
          <div style="font-size:11.5px;opacity:0.85;">Chỉ cần hoàn thành 3 bước nhỏ hôm nay thay vì cố học hết 6.542 từ:</div>
          <div class="lb31-prog-bar"><div class="lb31-prog-fill" id="lb31-prog-fill"></div></div>
          <div class="lb31-step">
            <input type="checkbox" id="lb31-f1" ${focusState.s1 ? 'checked' : ''} />
            <div class="lb31-step-text"><strong>5p · Chỉ 5 từ/cụm cốt lõi</strong><br/>Đọc to IPA &amp; chú ý âm cuối (-s/-ed/-t).</div>
            <button type="button" class="lb31-step-go" data-go="vocab">Mở</button>
          </div>
          <div class="lb31-step">
            <input type="checkbox" id="lb31-f2" ${focusState.s2 ? 'checked' : ''} />
            <div class="lb31-step-text"><strong>5p · Nghe &amp; Nhại 1 câu chuẩn giọng thi</strong><br/>Luyện tai bẫy Listening &amp; nối âm tự nhiên.</div>
            <button type="button" class="lb31-step-go" data-go="listening">Mở</button>
          </div>
          <div class="lb31-step">
            <input type="checkbox" id="lb31-f3" ${focusState.s3 ? 'checked' : ''} />
            <div class="lb31-step-text"><strong>5p · 1 câu Speaking bấm giờ / 1 cấu trúc</strong><br/>Áp dụng 2 cụm vừa học vào câu nói thật.</div>
            <button type="button" class="lb31-step-go" data-go="speaking">Mở</button>
          </div>
          <div id="lb31-focus-msg" style="font-size:11.5px;font-weight:700;margin-top:4px;color:#0f4c4f;"></div>
        </div>
      </div>

      <!-- PANE 3: REAL IELTS EXAM PACING TIMER -->
      <div class="lb31-pane" data-lbpane-body="exam">
        <div class="lb31-body">
          <div class="lb31-ctx-tag">⏱️ Đồng hồ chuẩn áp lực phòng thi IELTS</div>
          <div class="lb31-timer-display">
            <div class="lb31-timer-num" id="lb31-timer-num">00:30</div>
            <div class="lb31-timer-phase" id="lb31-timer-phase">Chọn chế độ thi bên dưới để bắt đầu</div>
          </div>
          <div class="lb31-preset-grid">
            <button type="button" class="lb31-preset" data-mode="p1">🗣️ Speaking Part 1<small>30 giây · 2–3 câu gọn</small></button>
            <button type="button" class="lb31-preset" data-mode="p2">🎤 Speaking Part 2<small>1p chuẩn bị → 2p nói</small></button>
            <button type="button" class="lb31-preset" data-mode="p3">💡 Speaking Part 3<small>45 giây · 2 chiều + ví dụ</small></button>
            <button type="button" class="lb31-preset" data-mode="wplan">✍️ Writing Dàn ý<small>5 phút lập ý trước khi viết</small></button>
          </div>
        </div>
        <div class="lb31-actions">
          <button type="button" class="lb31-btn lb31-btn-primary" id="lb31-t-toggle">▶ Bắt đầu</button>
          <button type="button" class="lb31-btn lb31-btn-muted" id="lb31-t-reset">↺ Đặt lại</button>
          <button type="button" class="lb31-btn lb31-btn-muted" id="lb31-t-chat">💬 Chấm bài trong Chat</button>
        </div>
      </div>
    `;
    document.body.appendChild(card);

    // Tab switching inside Live Coach card
    card.querySelectorAll('.lb31-tab').forEach((tbtn) => {
      tbtn.addEventListener('click', () => {
        const target = tbtn.dataset.lbpane;
        card.querySelectorAll('.lb31-tab').forEach((b) => b.classList.toggle('active', b === tbtn));
        card.querySelectorAll('.lb31-pane').forEach((p) => p.classList.toggle('active', p.dataset.lbpaneBody === target));
      });
    });

    const tagEl = card.querySelector('#lb31-ctx-tag');
    const viEl = card.querySelector('#lb31-vi-text');
    const enEl = card.querySelector('#lb31-en-text');
    const statusEl = card.querySelector('#lb31-status');
    const autoChk = card.querySelector('#lb31-auto-speak');
    const accentSel = card.querySelector('#lb31-accent');
    const rateSel = card.querySelector('#lb31-rate');
    const pronBox = card.querySelector('#lb31-pron-box');
    const micBtn = card.querySelector('#lb31-mic-btn');

    let currentCtx = getCurrentLessonContext();
    let isSpeaking = false;
    let activeRecog = null;

    function setSpeakingUI(active, label) {
      isSpeaking = active;
      fab.classList.toggle('speaking', active);
      statusEl.textContent = label || (active ? 'Đang giảng...' : 'Sẵn sàng');
    }

    function stopVoice() {
      try { if (typeof window.stopAllAudio === 'function') window.stopAllAudio(); } catch (_) {}
      try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (_) {}
      try { if (activeRecog) { activeRecog.stop(); activeRecog = null; } } catch (_) {}
      micBtn.textContent = '🎤 Chấm phát âm';
      setSpeakingUI(false, 'Đã dừng');
    }

    function speakDirect(text, lang, rate, onDone) {
      if (!text) { if (onDone) onDone(); return; }
      if (typeof window.speakText === 'function') {
        window.speakText(text, lang, rate, onDone);
        return;
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = lang;
        u.rate = rate;
        u.onend = () => { if (onDone) onDone(); };
        u.onerror = () => { if (onDone) onDone(); };
        window.speechSynthesis.speak(u);
      } else if (onDone) {
        onDone();
      }
    }

    function refreshContext() {
      currentCtx = getCurrentLessonContext();
      tagEl.textContent = currentCtx.tag;
      viEl.textContent = currentCtx.vi;
      enEl.textContent = currentCtx.displayEn || currentCtx.en;
      enEl.style.display = (currentCtx.displayEn || currentCtx.en) ? 'block' : 'none';
    }

    function playBilingualLesson() {
      refreshContext();
      const acc = accentSel.value || 'en-GB';
      const spd = Number(rateSel.value) || 0.95;
      setSpeakingUI(true, 'Đang giảng (Việt → Anh)...');
      speakDirect(currentCtx.vi, 'vi-VN', 1.0, () => {
        if (!isSpeaking) return;
        if (currentCtx.en) {
          setSpeakingUI(true, `Đang đọc mẫu (${acc})...`);
          speakDirect(currentCtx.en, acc, spd, () => setSpeakingUI(false, 'Xong bài giảng'));
        } else {
          setSpeakingUI(false, 'Xong bài giảng');
        }
      });
    }

    function playEnglishOnly() {
      refreshContext();
      if (!currentCtx.en) return;
      const acc = accentSel.value || 'en-GB';
      const spd = Number(rateSel.value) || 0.95;
      setSpeakingUI(true, `Đang đọc mẫu (${acc} · ${spd}x)...`);
      speakDirect(currentCtx.en, acc, spd, () => setSpeakingUI(false, 'Sẵn sàng'));
    }

    function startPronunciationCheck() {
      refreshContext();
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        pronBox.classList.add('show');
        pronBox.innerHTML = '⚠️ Trình duyệt hiện tại chưa hỗ trợ Micro chấm phát âm (hãy dùng Chrome/Edge/Safari trên điện thoại hoặc máy tính).';
        return;
      }
      stopVoice();
      const acc = accentSel.value || 'en-GB';
      const recog = new SR();
      activeRecog = recog;
      recog.lang = acc;
      recog.interimResults = false;
      recog.maxAlternatives = 1;
      micBtn.textContent = '🔴 Đang nghe em đọc...';
      setSpeakingUI(true, 'Hãy đọc to câu mẫu tiếng Anh!');
      pronBox.classList.add('show');
      pronBox.innerHTML = `🎙️ Đang nghe (${acc})... Hãy đọc to:<br/><em>"${currentCtx.pronTarget}"</em>`;

      recog.onresult = (ev) => {
        const transcript = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : '';
        const res = scorePronunciation(currentCtx.pronTarget, transcript);
        const advice = res.pct >= 85
          ? '🎉 Phát âm rất rõ và chuẩn nhịp IELTS!'
          : res.pct >= 60
            ? '👍 Khá tốt! Chú ý đọc rõ các từ gạch chân đỏ (nhất là âm cuối -s/-ed/-t).'
            : '💡 Bấm "Đọc mẫu" ở tốc độ 0.8x nghe kỹ trọng âm rồi thử đọc chậm lại từng cụm nhé!';
        pronBox.innerHTML = `
          <div><strong>Độ khớp phát âm: ${res.pct}%</strong> · Em vừa đọc: <em>"${transcript}"</em></div>
          <div style="margin-top:4px;line-height:1.5;">${res.html}</div>
          <div style="margin-top:5px;">${advice}</div>
        `;
        setSpeakingUI(false, `Đạt ${res.pct}% phát âm`);
      };
      recog.onerror = () => {
        pronBox.innerHTML = '⚠️ Chưa thu được giọng nói. Em kiểm tra quyền Micro trình duyệt rồi bấm lại nhé.';
        setSpeakingUI(false, 'Thử lại Micro');
      };
      recog.onend = () => {
        activeRecog = null;
        micBtn.textContent = '🎤 Chấm phát âm';
      };
      try { recog.start(); } catch (_) { stopVoice(); }
    }

    // Strict 4-Skill IELTS Examiner (Listening, Reading, Writing, Speaking)
    const exSkillSel = card.querySelector('#lb31-ex-skill');
    const exLrWrap = card.querySelector('#lb31-ex-lr-wrap');
    const exTextWrap = card.querySelector('#lb31-ex-text-wrap');
    const exRawIn = card.querySelector('#lb31-ex-raw');
    const exInput = card.querySelector('#lb31-ex-input');
    const exRes = card.querySelector('#lb31-ex-result');
    const exPullBtn = card.querySelector('#lb31-ex-pull');
    const exRecBtn = card.querySelector('#lb31-ex-rec');

    function syncExaminerMode() {
      const m = exSkillSel.value;
      const isLR = (m === 'listening' || m === 'reading');
      exLrWrap.style.display = isLR ? 'block' : 'none';
      exTextWrap.style.display = isLR ? 'none' : 'block';
      exPullBtn.style.display = (m === 'writing1' || m === 'writing2') ? 'inline-block' : 'none';
      exRecBtn.style.display = (m === 'speaking') ? 'inline-block' : 'none';
    }
    exSkillSel.addEventListener('change', syncExaminerMode);
    syncExaminerMode();

    function roundHalf(n) { return Math.round(n * 2) / 2; }
    function clampBand(n) { return Math.max(3.0, Math.min(9.0, roundHalf(n))); }

    function rawToBand(raw, isReading) {
      const r = Math.max(0, Math.min(40, Math.floor(Number(raw) || 0)));
      const table = isReading
        ? [[39,9.0],[37,8.5],[35,8.0],[33,7.5],[30,7.0],[27,6.5],[23,6.0],[19,5.5],[15,5.0],[13,4.5],[10,4.0],[6,3.5],[0,3.0]]
        : [[39,9.0],[37,8.5],[35,8.0],[32,7.5],[30,7.0],[26,6.5],[23,6.0],[18,5.5],[16,5.0],[13,4.5],[10,4.0],[6,3.5],[0,3.0]];
      for (let i = 0; i < table.length; i++) {
        if (r >= table[i][0]) {
          const nextReq = i > 0 ? table[i - 1][0] - r : 0;
          return { band: table[i][1], nextReq, nextBand: i > 0 ? table[i - 1][1] : 9.0 };
        }
      }
      return { band: 3.0, nextReq: 6, nextBand: 3.5 };
    }

    function gradeStrictWriting(text, isTask1) {
      const clean = (text || '').trim();
      const words = clean.split(/\s+/).filter(Boolean);
      const wc = words.length;
      const minW = isTask1 ? 150 : 250;
      const paras = clean.split(/\n\s*\n+/).filter((p) => p.trim().length > 15).length;
      const lower = clean.toLowerCase();
      const uniqueRatio = wc ? (new Set(words.map((w) => w.toLowerCase().replace(/[^a-z']/g, ''))).size / wc) : 0;

      const connectors = (lower.match(/\b(however|moreover|furthermore|nevertheless|notwithstanding|whereas|although|consequently|overall|specifically|by contrast|in addition|in conclusion|in the final analysis|therefore)\b/g) || []).length;
      const complexHits = (lower.match(/\b(although|whereas|which|not only|were\s+\w+\s+to|had\s+\w+\s+\w+ed|it is imperative|with\s+\w+\s+\w+ing|provided that|despite|while)\b/g) || []).length;
      const hedgingHits = (lower.match(/\b(tend to|is likely to|may|might|arguably|appears to|can be attributed|to a certain extent)\b/g) || []).length;
      const informalHits = (lower.match(/\b(gonna|wanna|kids|a lot of|lots of|stuff|things|don't|can't|won't|isn't|aren't)\b/g) || []).length;

      let tr = wc >= minW ? 7.0 : (wc >= minW * 0.8 ? 6.0 : (wc >= minW * 0.5 ? 5.0 : 4.0));
      if (wc >= minW && paras >= (isTask1 ? 3 : 4)) tr += 0.5;
      if (isTask1 && /\boverall\b/.test(lower)) tr += 0.5;
      if (!isTask1 && hedgingHits >= 1 && wc >= minW) tr += 0.5;

      let cc = 5.5 + Math.min(2.0, connectors * 0.35) + (paras >= 3 ? 0.5 : 0);
      if (paras < 2) cc = Math.min(cc, 5.0);

      let lr = 5.5 + (uniqueRatio >= 0.58 ? 1.5 : (uniqueRatio >= 0.5 ? 1.0 : 0.5)) - Math.min(1.5, informalHits * 0.5);
      if (wc < 80) lr = Math.min(lr, 5.0);

      let gra = 5.5 + Math.min(2.0, complexHits * 0.4) - (informalHits >= 2 ? 0.5 : 0);
      if (wc < 80) gra = Math.min(gra, 5.0);

      tr = clampBand(tr); cc = clampBand(cc); lr = clampBand(lr); gra = clampBand(gra);
      const overall = roundHalf((tr + cc + lr + gra) / 4);

      const fixes = [];
      if (wc < minW) fixes.push(`Thiếu số từ chuẩn (${wc}/${minW} từ) — bị trừ nặng Task Response!`);
      if (paras < (isTask1 ? 3 : 4)) fixes.push(`Chia rõ ${isTask1 ? '3–4 đoạn (Intro · Overview · Body 1 · Body 2)' : '4 đoạn (Intro · Body 1 · Body 2 · Conclusion)'}.`);
      if (informalHits > 0) fixes.push(`Phát hiện ${informalHits} cụm văn nói/viết tắt (don't, a lot of, kids...) — đổi sang học thuật!`);
      if (complexHits < 3) fixes.push('Chèn thêm 2–3 cấu trúc phức Band 8.0 (Although/Whereas, , which..., With + N + V-ing).');
      if (hedgingHits === 0 && !isTask1) fixes.push('Thêm ngôn ngữ thận trọng (is likely to / tend to) để tránh khẳng định tuyệt đối.');
      if (!fixes.length) fixes.push('Bài viết chắc tay! Tập trung rà lại mạo từ (a/an/the) và collocation tự nhiên để chạm 8.5.');

      return `<span class="lb31-band-pill">Band ${overall.toFixed(1)}</span><strong>${wc} từ · ${paras} đoạn</strong><br/>`
        + `TR: <strong>${tr.toFixed(1)}</strong> · CC: <strong>${cc.toFixed(1)}</strong> · LR: <strong>${lr.toFixed(1)}</strong> · GRA: <strong>${gra.toFixed(1)}</strong><br/>`
        + `<div style="margin-top:4px;"><strong>Sửa ngay để lên +0.5:</strong><br/>• ${fixes.slice(0, 3).join('<br/>• ')}</div>`;
    }

    function gradeStrictSpeaking(text) {
      const clean = (text || '').trim();
      const words = clean.split(/\s+/).filter(Boolean);
      const wc = words.length;
      const lower = clean.toLowerCase();
      const fillers = (lower.match(/\b(um|uh|erm|hmm|you know)\b/g) || []).length;
      const markers = (lower.match(/\b(to be honest|to be completely candid|having said that|broadly speaking|on the flip side|by and large|in hindsight|for the most part|what really stood out|at the end of the day|actually|basically)\b/g) || []).length;
      const complexHits = (lower.match(/\b(although|whereas|because|which|if i were|had i|not only|while|used to)\b/g) || []).length;
      const uniqueRatio = wc ? (new Set(words.map((w) => w.toLowerCase().replace(/[^a-z']/g, ''))).size / wc) : 0;

      let fc = (wc >= 55 ? 7.0 : (wc >= 30 ? 6.0 : 5.0)) + Math.min(1.0, markers * 0.5) - Math.min(1.5, fillers * 0.5);
      let lr = 5.5 + (uniqueRatio >= 0.62 ? 1.5 : (uniqueRatio >= 0.52 ? 1.0 : 0.5)) + Math.min(1.0, markers * 0.4);
      let gra = 5.5 + Math.min(2.0, complexHits * 0.5);
      let pr = wc >= 35 ? (fillers === 0 ? 7.0 : 6.0) : 5.5;

      fc = clampBand(fc); lr = clampBand(lr); gra = clampBand(gra); pr = clampBand(pr);
      const overall = roundHalf((fc + lr + gra + pr) / 4);

      const fixes = [];
      if (wc < 40) fixes.push(`Câu trả lời hơi ngắn (${wc} từ) — mở rộng thêm Lý do + 1 Ví dụ thực tế.`);
      if (fillers > 0) fixes.push(`Dính ${fillers} từ ngập ngừng (um/uh/you know) — thay bằng 'That's a tricky one' hoặc 'Broadly speaking'.`);
      if (markers === 0) fixes.push('Chưa có Discourse Marker tự nhiên — mở câu bằng Having said that / To be candid.');
      if (complexHits < 2) fixes.push('Thêm ít nhất 1 câu phức (While..., Although..., If I were...) để kéo GRA lên 7.5+.');
      if (!fixes.length) fixes.push('Diễn đạt rất tự nhiên! Giữ rõ âm cuối (-s/-ed/-t) và nhấn trọng âm từ khóa.');

      return `<span class="lb31-band-pill">Band ${overall.toFixed(1)}</span><strong>${wc} từ nói</strong><br/>`
        + `FC: <strong>${fc.toFixed(1)}</strong> · LR: <strong>${lr.toFixed(1)}</strong> · GRA: <strong>${gra.toFixed(1)}</strong> · PR: <strong>${pr.toFixed(1)}</strong><br/>`
        + `<div style="margin-top:4px;"><strong>Giám khảo góp ý sát nút:</strong><br/>• ${fixes.slice(0, 3).join('<br/>• ')}</div>`;
    }

    card.querySelector('#lb31-ex-grade').addEventListener('click', () => {
      const m = exSkillSel.value;
      exRes.classList.add('show');
      if (m === 'listening' || m === 'reading') {
        const isR = (m === 'reading');
        const raw = Number(exRawIn.value) || 0;
        const r = rawToBand(raw, isR);
        const diag = r.band >= 8.0
          ? 'Rất vững! Chỉ cần giữ tập trung cao ở Part 4 / Passage 3 và tránh lỗi chính tả số nhiều (-s).'
          : r.band >= 7.0
            ? 'Sát mốc 7.5–8.0! Hãy rà lại bẫy đổi ý (on second thoughts / actually) và phân biệt False vs Not Given.'
            : 'Ưu tiên chắc điểm tuyệt đối Part 1–2 / Passage 1–2 trước, tránh sa đà đoán mò khi chưa tìm thấy Paraphrase.';
        exRes.innerHTML = `<span class="lb31-band-pill">Band ${r.band.toFixed(1)}</span><strong>${raw}/40 câu (${isR ? 'Reading Academic' : 'Listening'})</strong><br/>`
          + (r.nextReq > 0 ? `Cần thêm <strong>+${r.nextReq} câu đúng</strong> để lên <strong>Band ${r.nextBand.toFixed(1)}</strong>.<br/>` : '🎉 Đạt đỉnh Band 9.0 tuyệt đối!<br/>')
          + `<div style="margin-top:4px;">${diag}</div>`;
      } else if (m === 'writing1' || m === 'writing2') {
        if (!exInput.value.trim()) {
          const wBox = document.getElementById('writeArea') || document.querySelector('#tab-writing textarea');
          if (wBox && wBox.value.trim()) exInput.value = wBox.value.trim();
        }
        if (!exInput.value.trim()) {
          exRes.innerHTML = '⚠️ Em hãy dán bài viết vào ô trên hoặc bấm <strong>📥 Lấy bài đang làm</strong> nhé.';
          return;
        }
        exRes.innerHTML = gradeStrictWriting(exInput.value, m === 'writing1');
      } else {
        if (!exInput.value.trim()) {
          exRes.innerHTML = '⚠️ Em hãy bấm <strong>🎤 Nói để chấm</strong> hoặc dán câu trả lời Speaking vào ô trên nhé.';
          return;
        }
        exRes.innerHTML = gradeStrictSpeaking(exInput.value);
      }
    });

    exPullBtn.addEventListener('click', () => {
      const wBox = document.getElementById('writeArea') || document.querySelector('#tab-writing textarea');
      if (wBox && wBox.value.trim()) {
        exInput.value = wBox.value.trim();
        card.querySelector('#lb31-ex-grade').click();
      } else {
        exRes.classList.add('show');
        exRes.innerHTML = 'ℹ️ Ô bài viết ở tab Writing đang trống — em hãy viết thử hoặc dán bài trực tiếp vào đây.';
      }
    });

    exRecBtn.addEventListener('click', () => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        exRes.classList.add('show');
        exRes.innerHTML = '⚠️ Trình duyệt chưa hỗ trợ thu âm SpeechRecognition (hãy dùng Chrome/Edge/Safari).';
        return;
      }
      stopVoice();
      const recog = new SR();
      activeRecog = recog;
      recog.lang = accentSel.value || 'en-GB';
      recog.continuous = false;
      recog.interimResults = false;
      exRecBtn.textContent = '🔴 Đang nghe...';
      recog.onresult = (ev) => {
        const t = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : '';
        exInput.value = (exInput.value ? exInput.value + ' ' : '') + t;
        card.querySelector('#lb31-ex-grade').click();
      };
      recog.onend = () => { activeRecog = null; exRecBtn.textContent = '🎤 Nói để chấm'; };
      recog.onerror = () => { activeRecog = null; exRecBtn.textContent = '🎤 Nói để chấm'; };
      try { recog.start(); } catch (_) { exRecBtn.textContent = '🎤 Nói để chấm'; }
    });

    // Anti-overwhelm 15m checklist logic
    function updateFocusUI() {
      const done = [focusState.s1, focusState.s2, focusState.s3].filter(Boolean).length;
      const pct = Math.round((done / 3) * 100);
      card.querySelector('#lb31-prog-fill').style.width = pct + '%';
      const msg = card.querySelector('#lb31-focus-msg');
      msg.textContent = done === 3
        ? '🎉 Tuyệt vời! Em đã hoàn thành trọn vẹn 15 phút chuẩn IELTS hôm nay — nghỉ ngơi thoải mái nhé!'
        : `Tiến độ hôm nay: ${done}/3 bước (${pct}%) — đi từng bước nhỏ, không vội!`;
      try { localStorage.setItem(todayKey, JSON.stringify(focusState)); } catch (_) {}
    }
    ['f1', 'f2', 'f3'].forEach((id, idx) => {
      const el = card.querySelector('#lb31-' + id);
      if (el) el.addEventListener('change', () => {
        focusState['s' + (idx + 1)] = el.checked;
        updateFocusUI();
      });
    });
    card.querySelectorAll('.lb31-step-go').forEach((b) => {
      b.addEventListener('click', () => {
        switchAppTab(b.dataset.go);
        refreshContext();
      });
    });
    updateFocusUI();

    // Authentic IELTS Exam Pacing Timer
    const timerNum = card.querySelector('#lb31-timer-num');
    const timerPhase = card.querySelector('#lb31-timer-phase');
    const tToggle = card.querySelector('#lb31-t-toggle');
    let timerInt = null;
    let timerSec = 30;
    let timerMode = 'p1';
    let p2Stage = 'prep'; // 'prep' (60s) -> 'talk' (120s)

    function fmtSec(s) {
      const m = String(Math.floor(s / 60)).padStart(2, '0');
      const r = String(s % 60).padStart(2, '0');
      return `${m}:${r}`;
    }
    function stopTimer() {
      if (timerInt) { clearInterval(timerInt); timerInt = null; }
      tToggle.textContent = '▶ Bắt đầu';
    }
    function setTimerPreset(mode) {
      stopTimer();
      timerMode = mode;
      if (mode === 'p1') { timerSec = 30; timerPhase.textContent = 'Part 1: Trả lời tự nhiên 2–3 câu trong 30 giây'; }
      else if (mode === 'p2') { timerSec = 60; p2Stage = 'prep'; timerPhase.textContent = 'Part 2 — Giai đoạn 1: 1 phút ghi nhanh 4 ý chính'; }
      else if (mode === 'p3') { timerSec = 45; timerPhase.textContent = 'Part 3: Nêu quan điểm 2 chiều + ví dụ trong 45 giây'; }
      else if (mode === 'wplan') { timerSec = 300; timerPhase.textContent = 'Writing: 5 phút lập dàn ý & chọn từ Band 8.0'; }
      timerNum.textContent = fmtSec(timerSec);
    }
    card.querySelectorAll('.lb31-preset').forEach((pbtn) => {
      pbtn.addEventListener('click', () => {
        setTimerPreset(pbtn.dataset.mode);
        if (pbtn.dataset.mode === 'wplan') switchAppTab('writing');
        else switchAppTab('speaking');
      });
    });
    tToggle.addEventListener('click', () => {
      if (timerInt) { stopTimer(); return; }
      tToggle.textContent = '⏸ Tạm dừng';
      timerInt = setInterval(() => {
        timerSec--;
        if (timerSec <= 0) {
          if (timerMode === 'p2' && p2Stage === 'prep') {
            p2Stage = 'talk';
            timerSec = 120;
            timerPhase.textContent = 'Part 2 — Giai đoạn 2: HẾT 1 PHÚT! Bắt đầu nói liên tục 2 phút!';
            speakDirect('Time is up. Please begin speaking now.', 'en-GB', 0.95);
          } else {
            timerNum.textContent = '00:00';
            timerPhase.textContent = '✅ Hết giờ chuẩn phòng thi! Rất tốt!';
            speakDirect('Thank you. That is the end of this round.', 'en-GB', 0.95);
            stopTimer();
            return;
          }
        }
        timerNum.textContent = fmtSec(timerSec);
      }, 1000);
    });
    card.querySelector('#lb31-t-reset').addEventListener('click', () => setTimerPreset(timerMode));

    function openOriginalChat() {
      stopVoice();
      card.classList.remove('open');
      if (typeof window.openAiTutor === 'function') window.openAiTutor('chat');
      else {
        const oldFab = document.getElementById('aiTutorFab');
        if (oldFab) oldFab.click();
      }
    }

    fab.addEventListener('click', () => {
      const willOpen = !card.classList.contains('open');
      card.classList.toggle('open', willOpen);
      if (willOpen) {
        refreshContext();
      } else {
        stopVoice();
      }
    });

    card.querySelector('#lb31-close-btn').addEventListener('click', () => {
      card.classList.remove('open');
      stopVoice();
    });
    card.querySelector('#lb31-speak-vi').addEventListener('click', playBilingualLesson);
    card.querySelector('#lb31-speak-en').addEventListener('click', playEnglishOnly);
    micBtn.addEventListener('click', startPronunciationCheck);
    card.querySelector('#lb31-stop-btn').addEventListener('click', stopVoice);
    card.querySelector('#lb31-open-chat').addEventListener('click', openOriginalChat);
    card.querySelector('#lb31-t-chat').addEventListener('click', openOriginalChat);
    const ygBtn = card.querySelector('#lb31-youglish-btn');
    if (ygBtn) {
      ygBtn.addEventListener('click', () => {
        refreshContext();
        const raw = (window.__activeDeepWord && isVisible('vocab-deep-view') && window.__activeDeepWord.word)
          || (window.__activeTypingWord && isVisible('vocab-typing-view') && window.__activeTypingWord.word)
          || (window.__activeFlashcardWord && isVisible('vocab-flashcard-view') && window.__activeFlashcardWord.word)
          || currentCtx.pronTarget
          || 'IELTS';
        const q = encodeURIComponent(String(raw).split(/[.!?]/)[0].trim().slice(0, 60));
        const acc = accentSel.value === 'en-US' ? 'us' : (accentSel.value === 'en-AU' ? 'aus' : 'uk');
        window.open(`https://youglish.com/pronounce/${q}/english/${acc}`, '_blank', 'noopener,noreferrer');
      });
    }

    document.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest ? e.target.closest('[data-tab], [data-vmode], .vmode-btn, .spart-btn, #fcNextBtn, #fcPrevBtn, #typingNextBtn, #deepNextWordBtn, #deepPrevWordBtn, #quizNextBtn, #listeningLessonBtns button, #readingLessonBtns button, #writingPromptBtns button') : null;
      if (!btn) return;
      setTimeout(() => {
        if (card.classList.contains('open')) {
          refreshContext();
          if (autoChk.checked) playBilingualLesson();
        }
      }, 180);
    });
  }

  // On-load Long-Term Memory SM-2 Review Reminder (inspired by Anki / Quizlet)
  function initSrsReviewReminder() {
    if (document.getElementById('lb36-srs-reminder')) return;
    let srs = {};
    try {
      const raw = JSON.parse(localStorage.getItem('lexiband_75_v2') || '{}');
      if (raw && raw.srs && typeof raw.srs === 'object') srs = raw.srs;
    } catch (_) {}
    const entries = Object.values(srs);
    const now = Date.now();
    const dueCount = entries.filter((r) => r && Number(r.due) <= now).length;
    const totalTracked = entries.length;
    const masteredCount = entries.filter((r) => r && Number(r.level) >= 3).length;

    const box = document.createElement('div');
    box.id = 'lb36-srs-reminder';
    box.setAttribute('role', 'status');
    let bodyHtml = '';
    if (dueCount > 0) {
      bodyHtml = `
        <div>Có <strong>${dueCount} từ cũ đã đến hạn ôn tập</strong> hôm nay (trong tổng ${totalTracked} từ đã học · ${masteredCount} từ nhớ sâu). Ôn lại ngay để khóa vào trí nhớ dài hạn!</div>
        <div class="lb36-srs-btns">
          <button type="button" class="lb31-btn lb31-btn-primary" id="lb36-go-due-fc">⚡ Ôn ngay (${dueCount} từ)</button>
          <button type="button" class="lb31-btn lb31-btn-gold" id="lb36-go-due-type">⌨️ Test gõ từ cũ</button>
        </div>`;
    } else if (totalTracked > 0) {
      const nextDue = entries.map((r) => Number(r.due) || Infinity).sort((a, b) => a - b)[0];
      const hrs = Number.isFinite(nextDue) ? Math.max(1, Math.round((nextDue - now) / 3600000)) : 24;
      bodyHtml = `
        <div>Trí nhớ dài hạn SM-2 đang giữ <strong>${totalTracked} từ</strong> (${masteredCount} từ nhớ sâu). Lần nhắc ôn tiếp theo sau khoảng <strong>${hrs} giờ</strong>.</div>
        <div class="lb36-srs-btns">
          <button type="button" class="lb31-btn lb31-btn-primary" id="lb36-go-deep">🧠 Luyện Gõ sâu câu</button>
          <button type="button" class="lb31-btn lb31-btn-muted" id="lb36-dismiss-ok">Để sau</button>
        </div>`;
    } else {
      bodyHtml = `
        <div>Hệ thống <strong>SM-2 Trí nhớ dài hạn</strong> sẽ tự động nhắc em ôn lại bài cũ sau <strong>1 ngày · 3 ngày · 7 ngày · 14 ngày</strong> ngay khi em học 5 từ đầu tiên hôm nay!</div>
        <div class="lb36-srs-btns">
          <button type="button" class="lb31-btn lb31-btn-primary" id="lb36-go-deep">🚀 Bắt đầu 5 từ hôm nay</button>
          <button type="button" class="lb31-btn lb31-btn-muted" id="lb36-dismiss-ok">Đã hiểu</button>
        </div>`;
    }

    box.innerHTML = `
      <div class="lb36-srs-top">
        <div class="lb36-srs-title">🔔 Nhắc Ôn Bài Cũ · Trí Nhớ Dài Hạn</div>
        <button type="button" class="lb36-srs-x" id="lb36-srs-close" aria-label="Đóng">✕</button>
      </div>
      ${bodyHtml}
    `;
    document.body.appendChild(box);

    const hideBox = () => box.classList.remove('show');
    box.querySelector('#lb36-srs-close').addEventListener('click', hideBox);
    const okBtn = box.querySelector('#lb36-dismiss-ok');
    if (okBtn) okBtn.addEventListener('click', hideBox);

    function openDueInMode(vmode) {
      hideBox();
      switchAppTab('vocab');
      setTimeout(() => {
        const dueChk = document.getElementById('filterDueOnly');
        if (dueChk && !dueChk.checked) dueChk.click();
        const mBtn = document.querySelector(`[data-vmode="${vmode}"]`);
        if (mBtn) mBtn.click();
      }, 150);
    }

    const dueFc = box.querySelector('#lb36-go-due-fc');
    if (dueFc) dueFc.addEventListener('click', () => openDueInMode('flashcard'));
    const dueTp = box.querySelector('#lb36-go-due-type');
    if (dueTp) dueTp.addEventListener('click', () => openDueInMode('typing'));
    const goDeep = box.querySelector('#lb36-go-deep');
    if (goDeep) goDeep.addEventListener('click', () => {
      hideBox();
      switchAppTab('vocab');
      setTimeout(() => {
        const mBtn = document.querySelector('[data-vmode="deep"]');
        if (mBtn) mBtn.click();
      }, 150);
    });

    setTimeout(() => box.classList.add('show'), 900);
  }

  function boot() {
    openTabFromHash();
    window.addEventListener('hashchange', openTabFromHash);
    initUpdateBanner();
    initLiveAiVoiceCoach();
    initSrsReviewReminder();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
