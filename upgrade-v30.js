/* Lucas Band 8.0 Pro — Upgrade v30/v32 Drop-in Script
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
    banner.style.zIndex = '100080';
    banner.innerHTML = '<span>✨ Đã có bản Lucas Band 8.0 v72 (Bento Dashboard + 15p/ngày · Kho +60 cụm Collocation IELTS Ngọc Bách 10 chủ đề · Listening điền từ, Reading soi dẫn chứng, Writing chấm nhanh 4 tiêu chí &amp; Speaking Cue Card 1p/2p)!</span><button type="button" id="lb30-reload">Cập nhật ngay</button>';
    document.body.appendChild(banner);
    let waiting = null;
    let refreshing = false;
    banner.querySelector('#lb30-reload').onclick = () => {
      if (waiting) waiting.postMessage({ type: 'SKIP_WAITING' });
      window.location.reload();
    };
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });
    navigator.serviceWorker.getRegistration().then((reg) => {
      if (!reg) return;
      reg.update().catch(() => {});
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') reg.update().catch(() => {});
      });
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
    const vtype = String(w.pos || w.type || '').trim();
    const gram = String(w.gram || '').trim();
    const fam = String(w.family || '').trim();
    const ant = String(w.ant || '').trim();
    const col = String(w.col || w.collocation || '').trim();
    const syn = String(w.syn || '').trim();
    const ex = String(w.ex || w.example || '').trim();
    const tip = String(w.tip || '').trim();

    const viParts = [`Từ đang học (${modeLabel}) là "${word}"`];
    if (vtype) viParts.push(`(${vtype}${gram ? ' · ' + gram : ''})`);
    if (meaning) viParts.push(`nghĩa là: ${meaning}.`);
    if (fam) viParts.push(`Gia đình từ: ${fam}.`);
    if (col) viParts.push(`Cụm đi kèm: ${col}.`);
    if (syn) viParts.push(`Đồng nghĩa: ${syn}.`);
    if (ant) viParts.push(`Trái nghĩa: ${ant}.`);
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
      if (isVisible('vocab-deep-view') && window.__activeDeepWord) {
        return buildVocabCoachPayload(window.__activeDeepWord, 'Học sâu gõ câu');
      }
      if (isVisible('vocab-typing-view') && window.__activeTypingWord) {
        return buildVocabCoachPayload(window.__activeTypingWord, 'Gõ từ chính tả');
      }
      if (isVisible('vocab-poslab-view')) {
        return {
          tag: '🔤 Xưởng Từ loại & Word Family',
          vi: 'Ở đây em nắm chắc 8 từ loại, nhãn ngữ pháp [C]/[U]/[T]/[I], 131 gia đình từ, 45 bài Word Form và 35 bẫy giới từ. Muốn phân biệt cặp từ nào, bấm Khung chat hỏi thầy ngay nhé!',
          en: 'Sustainable development requires consistent environmental regulation.',
          pronTarget: 'Sustainable development requires consistent environmental regulation.',
          displayEn: 'Chọn từ bất kỳ trong bảng Word Family hoặc bấm Bẫy [C]/[U] để luyện phản xạ!'
        };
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
        tag: '📚 Từ vựng & Cụm từ (6.631 mục)',
        vi: 'Kho 6.631 từ & cụm từ chuẩn IELTS và đời thực (0 trùng lặp), đầy đủ IPA Anh-Anh, nhãn ngữ pháp [C]/[U]/[T]/[I], Văn phong Academic/Spoken, Gia đình từ và Từ trái nghĩa. Chọn thẻ rồi bấm Giảng bài này nhé!',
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
        vi: `Bài nghe hiện tại: ${title || 'IELTS Listening'}. ${tip || 'Mẹo phòng thi thật: Nghe kỹ từ bẫy đổi ý (actually, sorry, instead) và luyện Điền từ Form/Note bên dưới.'}`,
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
        vi: `Bài đọc hiện tại: ${title || 'IELTS Academic Reading'}. Bật nút "🧠 X-Ray Cấu trúc" hoặc "🔬 Tách S-V-O" để đọc hiểu kiểu DOL Linearthinking mà không bị ngợp!`,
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
        vi: `Mẹo phòng thi Writing cho đề hiện tại: Theo dõi thanh Radar 5 trụ cột phía trên khung viết, giữ văn phong học thuật (không dùng don't/kids/stuff). ${vStr}`,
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
        vi: `Chuẩn thi Speaking: Nói tự nhiên, rõ âm cuối (-s/-ed/-t/-k), dùng sổ nháp PPF cho Part 2 ngay trên Phòng Thi Nói Ảo! ${tip ? 'Gợi ý: ' + tip : ''}`,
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
        tag: '📐 Cấu trúc câu & Sửa lỗi (3.0→8.5+)',
        vi: `Luyện kết hợp 20 cấu trúc Tự đặt câu, 20 ca Bác Sĩ Sửa Lỗi Câu (Sentence Surgery) và phương pháp Huy Forum Flash · Ngọc Bách · DOL Linearthinking. ${title ? 'Đang xem: ' + title + '.' : ''}`,
        en: high || 'Having invested heavily in rail infrastructure for a decade, the city curtailed peak-hour gridlock.',
        pronTarget: high || 'Having invested heavily in rail infrastructure for a decade, the city curtailed peak-hour gridlock.',
        displayEn: high || 'Having invested heavily in rail infrastructure for a decade, the city curtailed peak-hour gridlock.'
      };
    }

    if (tab === 'foundation') {
      return {
        tag: '🌱 Nền tảng 0.0 → 3.5',
        vi: 'Giai đoạn xóa mù gốc: Chạm nghe 44 âm IPA, phân biệt 6 cặp âm người Việt hay nhầm, và thuộc 7 khung câu sống còn trước khi nhảy lên Band 5.0.',
        en: 'Clear pronunciation starts with mastering vowel length and final consonant sounds.',
        pronTarget: 'Clear pronunciation starts with mastering vowel length and final consonant sounds.',
        displayEn: 'Chạm từng ký hiệu IPA để nghe chuẩn Anh-Anh & bấm Mic đọc thử!'
      };
    }

    if (tab === 'mocktest') {
      return {
        tag: '🏆 Phòng Thi Thử 4 Kỹ Năng',
        vi: 'Đặt đồng hồ áp lực thi thật! Làm trọn Listening → Reading → Writing → Speaking rồi bấm Nộp bài để nhận biểu đồ Band chính thức.',
        en: 'Stay calm, manage your pacing, and never leave a question blank on the exam.',
        pronTarget: 'Stay calm, manage your pacing, and never leave a question blank on the exam.',
        displayEn: 'Mẹo phòng thi máy tính 2026: Dùng Highlight/Note trong Reading và chừa 3 phút soát chính tả Writing.'
      };
    }

    if (tab === 'coachv3') {
      return {
        tag: '🎓 Master Coach V3.0',
        vi: '6 Module Boss giúp phát hiện ảo tưởng tiến bộ, dự báo ngày đạt Band mục tiêu, chọn giám khảo đa nhân cách và lưu 5 sổ tay tri thức.',
        en: 'Deliberate practice on your weakest criterion unlocks the fastest band jump.',
        pronTarget: 'Deliberate practice on your weakest criterion unlocks the fastest band jump.',
        displayEn: 'Bấm Họp 5 Chuyên gia hoặc kích hoạt Giao thức Vỡ Trần khi bị kẹt Band!'
      };
    }

    if (tab === 'mindset' || tab === 'planner') {
      return {
        tag: tab === 'mindset' ? '🧠 Tư duy IELTS 8.0' : '🗓️ Kế hoạch 12 tuần',
        vi: 'Học đều mỗi ngày 15–30 phút bền bỉ hơn hẳn học dồn cuối tuần. Hãy bám đúng cột mốc từng tuần và ôn từ ở Thời điểm Vàng.',
        en: 'Steady daily consistency outperforms occasional bursts of motivation.',
        pronTarget: 'Steady daily consistency outperforms occasional bursts of motivation.',
        displayEn: 'Tick hoàn thành nhiệm vụ mỗi ngày để giữ chuỗi Streak và tích lũy XP!'
      };
    }

    return {
      tag: '🎓 Thầy AI IELTS 8.0 · v40',
      vi: 'Chào em! Hôm nay em đang ở Tổng quan. Hãy mở tab "🎯 15p" để hoàn thành 3 bước nhẹ, hoặc bấm Khung chat để thầy chẩn đoán điểm yếu từ lịch sử học SRS của em!',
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
        <div class="lb31-head-title"><span>🎓</span><span>Thầy AI &amp; Giám Khảo IELTS 2026</span></div>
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
          <div style="font-size:11.5px;opacity:0.85;">Chỉ cần hoàn thành 3 bước nhỏ hôm nay thay vì cố học hết 6.631 từ:</div>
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

  // =========================================================================
  // v38 MODULE 1: XƯỞNG TỰ ĐẶT CÂU IELTS (CƠ BẢN 3.0 -> NÂNG CAO 8.5+)
  // =========================================================================
  function initSentenceWorkshop() {
    const host = document.getElementById('v38SentenceWorkshop');
    if (!host) return;

    const STORE_KEY = 'lexiband_v38_sentences';
    let savedMap = {};
    try { savedMap = JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {}; } catch (_) {}

    const LEVELS = [
      { id: 'basic', label: '🌱 Cơ bản (3.0–4.5)' },
      { id: 'bridge', label: '🌉 Cầu nối (5.0–6.0)' },
      { id: 'upper', label: '🎯 Trung cấp cao (6.5–7.5)' },
      { id: 'advanced', label: '🏆 Nâng cao (8.0–8.5+)' }
    ];

    const PATTERNS = [
      // BASIC 3.0 - 4.5
      {
        id: 'b1', level: 'basic', band: '3.0–4.0', title: '1. Câu đơn chuẩn S + V + O + (Nơi chốn / Thời gian)',
        formula: 'Subject + Verb + Object + (Place) + (Time)',
        explain: 'Nền tảng chống mất gốc: Mọi câu tiếng Anh BẮT BUỘC có 1 Chủ ngữ (S) và 1 Động từ chính (V) chia theo thì.',
        starters: ['Many students', 'use public transport', 'every day', 'in big cities'],
        sample: 'Many students use public transport in big cities every day.',
        sampleVi: 'Nhiều học sinh sử dụng phương tiện công cộng ở các thành phố lớn mỗi ngày.',
        check: (s) => ({
          ok: /\b(is|are|was|were|have|has|had|do|does|did|can|will|should|use|uses|study|studies|work|works|learn|learns|live|lives|play|plays|read|reads|make|makes|help|helps|need|needs|want|wants|like|likes|go|goes|get|gets|take|takes|give|gives|improve|improves|reduce|reduces|increase|increases|[a-z]+ed|[a-z]+s)\b/i.test(s) && s.split(/\s+/).length >= 5,
          hint: 'Hãy đảm bảo câu có ít nhất 5 từ gồm Chủ ngữ + Động từ chính + Tân ngữ (vd: Students learn English every day.).'
        })
      },
      {
        id: 'b2', level: 'basic', band: '3.5–4.5', title: '2. Giới thiệu sự tồn tại: There is / There are',
        formula: 'There is + (a/an + N ít) / There are + (N nhiều) + Place',
        explain: 'Tránh lỗi người Việt hay dịch "In Vietnam have many...". Luôn dùng "There is / There are" để nói "có cái gì ở đâu".',
        starters: ['There are', 'many benefits', 'in my hometown', 'several serious problems'],
        sample: 'There are several green parks in my neighborhood for families to relax.',
        sampleVi: 'Có một vài công viên xanh trong khu tôi sống để các gia đình thư giãn.',
        check: (s) => ({
          ok: /\bthere\s+(is|are|was|were|will\s+be|has\s+been|have\s+been)\b/i.test(s),
          hint: 'Câu cần chứa cụm "There is / There are / There was / There were" (không dùng "Have many...").'
        })
      },
      {
        id: 'b3', level: 'basic', band: '3.5–4.5', title: '3. Nêu quan điểm kèm lý do: S + be + adj + because...',
        formula: 'S + is/are + adj + because + S + V',
        explain: 'Công thức trả lời Speaking Part 1 & mở ý Writing cực dễ áp dụng theo kiểu Ngọc Bách: Nêu nhận định + lý do ngay lập tức.',
        starters: ['Online learning is', 'convenient', 'because', 'students can study at home'],
        sample: 'Online learning is convenient because students can study at their own pace.',
        sampleVi: 'Học trực tuyến rất tiện lợi vì học sinh có thể học theo tốc độ của riêng mình.',
        check: (s) => ({
          ok: /\b(because|since|as)\b/i.test(s) && s.split(/\s+/).length >= 7,
          hint: 'Hãy dùng từ nối chỉ lý do "because / since" kèm mệnh đề S + V phía sau.'
        })
      },
      {
        id: 'b4', level: 'basic', band: '4.0–4.5', title: '4. So sánh sở thích: Prefer A to B',
        formula: 'S + prefer(s) + N/V-ing + to + N/V-ing',
        explain: 'Lưu ý: Prefer đi với giới từ "to", TUYỆT ĐỐI không dùng "than" (sai: prefer tea than coffee).',
        starters: ['I prefer', 'working from home', 'to', 'commuting to the office'],
        sample: 'Many young employees prefer working from home to commuting to the office.',
        sampleVi: 'Nhiều nhân viên trẻ thích làm việc tại nhà hơn là đi lại tới văn phòng.',
        check: (s) => {
          if (/\bprefer\b.*\bthan\b/i.test(s)) return { ok: false, hint: 'Bẫy phổ biến! Sau "prefer" phải dùng "to", KHÔNG dùng "than".' };
          return {
            ok: /\bprefer(s|red)?\b.+\bto\b/i.test(s),
            hint: 'Hãy viết theo khung: S + prefer(s) + A + to + B.'
          };
        }
      },
      {
        id: 'b5', level: 'basic', band: '4.0–4.5', title: '5. Diễn tả thời gian / chi phí: Spend + time/money + V-ing',
        formula: 'S + spend(s) + time/money + V-ing',
        explain: 'Sau "spend" luôn là động từ đuôi -ing (không dùng "to V").',
        starters: ['Teenagers spend', 'too much time', 'scrolling on social media', 'a lot of money'],
        sample: 'Many teenagers spend too much time scrolling on social media every evening.',
        sampleVi: 'Nhiều thanh thiếu niên dành quá nhiều thời gian lướt mạng xã hội mỗi tối.',
        check: (s) => {
          if (/\bspend(s|ing)?\b.+\bto\s+[a-z]+\b/i.test(s) && !/\b[a-z]+ing\b/i.test(s)) {
            return { ok: false, hint: 'Bẫy! Sau "spend + thời gian/tiền" phải dùng V-ing, không dùng "to V".' };
          }
          return {
            ok: /\b(spend|spends|spent)\b.+\b[a-z]{3,}ing\b/i.test(s),
            hint: 'Hãy dùng động từ "spend/spends/spent" + thời gian/tiền + V-ing.'
          };
        }
      },
      // BRIDGE 5.0 - 6.0
      {
        id: 'm1', level: 'bridge', band: '5.0–6.0', title: '6. Nhượng bộ 2 vế: Although / Even though (KHÔNG dùng "but")',
        formula: 'Although / Even though + S1 + V1, S2 + V2',
        explain: 'Lỗi kinh điển của người Việt là viết "Although ... but ...". Trong tiếng Anh chỉ chọn 1 trong 2!',
        starters: ['Although', 'remote work saves time,', 'some workers still feel', 'isolated'],
        sample: 'Although remote work saves commuting time, some employees still feel isolated at home.',
        sampleVi: 'Mặc dù làm việc từ xa tiết kiệm thời gian đi lại, một số nhân viên vẫn cảm thấy cô lập ở nhà.',
        check: (s) => {
          if (/\b(although|even though|though)\b.+\bbut\b/i.test(s)) {
            return { ok: false, hint: 'Bẫy người Việt! Đã có "Although / Even though" thì PHẢI BỎ "but".' };
          }
          return {
            ok: /\b(although|even though|though|whereas|while)\b/i.test(s) && s.includes(','),
            hint: 'Hãy dùng "Although / Even though" ở đầu câu và ngăn cách 2 mệnh đề bằng dấu phẩy (,).'
          };
        }
      },
      {
        id: 'm2', level: 'bridge', band: '5.0–6.0', title: '7. Mệnh đề quan hệ: who / which / that',
        formula: 'Noun + who / which / that + V + ...',
        explain: 'Gộp 2 câu rời rạc thành 1 câu phức mượt mà — tiêu chí bắt buộc để vượt ngưỡng GRA 6.0.',
        starters: ['Students who', 'read books regularly', 'which helps', 'develop critical thinking'],
        sample: 'Students who read academic articles regularly tend to develop stronger critical thinking skills.',
        sampleVi: 'Học sinh đọc các bài viết học thuật thường xuyên có xu hướng phát triển tư duy phản biện tốt hơn.',
        check: (s) => ({
          ok: /\b(who|which|that|where|whose)\b/i.test(s) && s.split(/\s+/).length >= 8,
          hint: 'Hãy dùng đại từ quan hệ "who / which / that / where" để bổ nghĩa cho danh từ và mở rộng câu dài ít nhất 8 từ.'
        })
      },
      {
        id: 'm3', level: 'bridge', band: '5.5–6.0', title: '8. Câu điều kiện giả định (Type 1 & Type 2)',
        formula: 'If + S + V(hiện tại), S + will/can + V  |  If + S + V2/were, S + would/could + V',
        explain: 'Dùng trong Writing Task 2 để nêu hệ quả nếu chính phủ áp dụng hoặc không áp dụng một giải pháp.',
        starters: ['If governments invest', 'in public transport,', 'traffic congestion will', 'significantly decrease'],
        sample: 'If governments invest more in public transport, urban traffic congestion will decrease noticeably.',
        sampleVi: 'Nếu chính phủ đầu tư nhiều hơn vào giao thông công cộng, ùn tắc đô thị sẽ giảm rõ rệt.',
        check: (s) => ({
          ok: /\bif\b.+\b(will|would|can|could|may|might)\b/i.test(s) && s.split(/\s+/).length >= 8,
          hint: 'Hãy viết đủ 2 vế câu điều kiện: "If + mệnh đề điều kiện, S + will/would/can/could + V".'
        })
      },
      {
        id: 'm4', level: 'bridge', band: '5.5–6.0', title: '9. Nhấn mạnh 2 ý song song: Not only ... but also ...',
        formula: 'S + V + not only + A + but also + B',
        explain: 'Giúp liệt kê 2 lợi ích/hệ quả tự nhiên hơn hẳn việc lặp lại "and ... and ...".',
        starters: ['Regular exercise', 'not only improves', 'physical health', 'but also reduces stress'],
        sample: 'Regular exercise not only improves physical health but also reduces daily mental stress.',
        sampleVi: 'Tập thể dục đều đặn không chỉ cải thiện sức khỏe thể chất mà còn giảm căng thẳng tinh thần hằng ngày.',
        check: (s) => ({
          ok: /\bnot only\b.+\bbut\b/i.test(s),
          hint: 'Hãy dùng đủ cặp cấu trúc "not only ... but (also) ...".'
        })
      },
      {
        id: 'm5', level: 'bridge', band: '5.0–6.0', title: '10. So sánh quá khứ & hiện tại: Used to + V',
        formula: 'S + used to + V(nguyên mẫu), but now + S + V',
        explain: 'Cực kỳ ăn điểm trong Speaking Part 1/2/3 khi giám khảo hỏi về sự thay đổi theo thời gian.',
        starters: ['People used to', 'write letters by hand,', 'but nowadays', 'they send instant messages'],
        sample: 'People used to write letters by hand, but nowadays most communicate via instant messaging apps.',
        sampleVi: 'Mọi người từng viết thư tay, nhưng ngày nay hầu hết giao tiếp qua ứng dụng nhắn tin tức thì.',
        check: (s) => ({
          ok: /\bused to\s+[a-z]+\b/i.test(s),
          hint: 'Hãy dùng cụm "used to + động từ nguyên mẫu" để diễn tả thói quen trong quá khứ.'
        })
      },
      // UPPER-MID 6.5 - 7.5
      {
        id: 'u1', level: 'upper', band: '6.5–7.5', title: '11. Mệnh đề phân từ (Participle Clause: V-ing / V3)',
        formula: 'V-ing / V3 + ..., S + V  (Cùng 1 chủ ngữ ở cả 2 vế)',
        explain: 'Rút gọn câu phức cực gọn gàng, giúp bài Writing thoát khỏi cảm giác rườm rà Band 6.0.',
        starters: ['Faced with rising costs,', 'many young families', 'Encouraging renewable energy,', 'governments can'],
        sample: 'Faced with rising living costs, many young couples choose to delay having children.',
        sampleVi: 'Đối mặt với chi phí sinh hoạt tăng cao, nhiều cặp đôi trẻ chọn trì hoãn việc sinh con.',
        check: (s) => ({
          ok: /^([A-Z][a-z]+(ing|ed)|Faced|Driven|Given|Compared|Built|Designed|Exposed|Encouraged)\b[^,]+,\s+\S+/i.test(s.trim()),
          hint: 'Hãy mở đầu câu bằng V-ing hoặc V3/ed (vd: Faced with..., Living in...), sau đó có dấu phẩy (,) rồi đến S + V.'
        })
      },
      {
        id: 'u2', level: 'upper', band: '6.5–7.5', title: '12. Câu chẻ nhấn mạnh (Cleft Sentence)',
        formula: 'It is + [Trọng tâm] + that / who + V',
        explain: 'Nhấn mạnh chính xác nguyên nhân hoặc đối tượng then chốt trong câu chủ đề (Topic Sentence).',
        starters: ['It is', 'the lack of affordable housing', 'that forces', 'young workers to move away'],
        sample: 'It is the lack of affordable housing that forces many young workers to leave major cities.',
        sampleVi: 'Chính sự thiếu hụt nhà ở giá phải chăng mới là điều buộc nhiều lao động trẻ rời bỏ thành phố lớn.',
        check: (s) => ({
          ok: /\bit\s+(is|was)\b.+\b(that|who)\b/i.test(s),
          hint: 'Hãy viết theo khung: "It is/was + [đối tượng cần nhấn mạnh] + that/who + V".'
        })
      },
      {
        id: 'u3', level: 'upper', band: '7.0–7.5', title: '13. Danh từ hóa học thuật (Nominalization)',
        formula: 'The + [Danh từ hóa] + of + [N] + leads to / results in / contributes to + [N]',
        explain: 'Bí quyết biến văn nói thành văn học thuật Band 7.5+: đổi động từ/tính từ thành cụm danh từ làm chủ ngữ.',
        starters: ['The rapid expansion of', 'social media', 'has led to', 'a decline in face-to-face communication'],
        sample: 'The rapid expansion of social media has led to a noticeable decline in face-to-face interaction.',
        sampleVi: 'Sự mở rộng nhanh chóng của mạng xã hội đã dẫn đến sự sụt giảm đáng kể trong tương tác trực tiếp.',
        check: (s) => ({
          ok: /\bthe\s+[a-z\s]{2,30}\s+of\b.+\b(leads? to|led to|results? in|resulted in|contributes? to|causes?|caused|has|have|is|are|creates?|triggers?|drives?)\b/i.test(s),
          hint: 'Hãy mở đầu bằng cụm danh từ hóa "The + [N] + of + [N]" kết hợp động từ nguyên nhân–kết quả (leads to / results in / contributes to).'
        })
      },
      {
        id: 'u4', level: 'upper', band: '6.5–7.5', title: '14. Ngôn ngữ khách quan (Academic Hedging)',
        formula: 'S + tend(s) to / is likely to / appear(s) to / may + V',
        explain: 'Giám khảo IELTS trừ điểm lập luận tuyệt đối hóa ("always / all people"). Dùng Hedging giúp câu thuyết phục và chuẩn học thuật.',
        starters: ['Overreliance on AI', 'is likely to', 'tend to', 'undermine independent thinking'],
        sample: 'Overreliance on AI tools is likely to weaken students’ independent problem-solving skills over time.',
        sampleVi: 'Việc phụ thuộc quá mức vào công cụ AI có khả năng làm suy yếu kỹ năng giải quyết vấn đề độc lập của học sinh.',
        check: (s) => ({
          ok: /\b(tend to|tends to|is likely to|are likely to|appear to|appears to|seem to|seems to|can potentially|may|might)\b/i.test(s),
          hint: 'Hãy đưa cụm rào chắn học thuật vào câu: "tend(s) to / is likely to / appear(s) to / may".'
        })
      },
      {
        id: 'u5', level: 'upper', band: '7.0–7.5', title: '15. Mệnh đề quan hệ nối cả câu (, which + V)',
        formula: 'Main Clause (S + V), which + V(số ít) + ...',
        explain: 'Dấu phẩy + "which" thay thế cho CẢ MỆNH ĐỀ phía trước để nêu hệ quả — cực mượt cho Writing Task 2.',
        starters: ['Factories release untreated waste,', 'which severely pollutes', 'local rivers', 'which in turn'],
        sample: 'Many commuters still rely on private cars, which significantly worsens urban air pollution.',
        sampleVi: 'Nhiều người đi làm vẫn phụ thuộc vào xe cá nhân, điều này làm trầm trọng thêm ô nhiễm không khí đô thị.',
        check: (s) => ({
          ok: /,\s*which\s+(in turn\s+)?[a-z]+/i.test(s),
          hint: 'Hãy đặt dấu phẩy ngay trước "which" (", which + động từ số ít") để nêu hệ quả của cả vế trước.'
        })
      },
      // ADVANCED 8.0 - 8.5+
      {
        id: 'a1', level: 'advanced', band: '8.0–8.5', title: '16. Đảo ngữ nhấn mạnh (Negative Inversion)',
        formula: 'Not only / Rarely / Seldom / Only by + V-ing + aux (do/does/did/can/will) + S + V',
        explain: 'Cấu trúc ăn điểm GRA 8.0+ rất tự nhiên nếu dùng đúng 1–2 lần trong bài Writing Task 2.',
        starters: ['Not only does', 'public transport reduce emissions,', 'but it also', 'Only by investing in education can'],
        sample: 'Not only does public transport reduce carbon emissions, but it also eases daily traffic congestion.',
        sampleVi: 'Giao thông công cộng không chỉ giảm phát thải carbon mà còn giảm bớt ùn tắc giao thông hằng ngày.',
        check: (s) => ({
          ok: /\b(not only|rarely|seldom|never|hardly|little|only by|only when|only through)\b.+\b(do|does|did|can|could|will|would|should|has|have|had|is|are|was|were)\b/i.test(s),
          hint: 'Hãy đặt từ phủ định/nhấn mạnh (Not only / Rarely / Only by...) lên đầu câu rồi đảo trợ động từ (does/can/will/should) lên trước chủ ngữ.'
        })
      },
      {
        id: 'a2', level: 'advanced', band: '8.0–8.5', title: '17. Đảo ngữ câu điều kiện (Were S to V / Had S V3)',
        formula: 'Were + S + to V, S + would + V  |  Had + S + V3, S + would have + V3',
        explain: 'Thay thế "If" bằng đảo ngữ giúp câu đề xuất chính sách (Writing Task 2) sắc bén chuẩn Band 8.5.',
        starters: ['Were governments to', 'subsidize solar panels,', 'more households would', 'Had authorities acted earlier,'],
        sample: 'Were governments to subsidize solar energy, more households would transition away from fossil fuels.',
        sampleVi: 'Nếu chính phủ trợ cấp năng lượng mặt trời, nhiều hộ gia đình hơn sẽ chuyển đổi khỏi nhiên liệu hóa thạch.',
        check: (s) => ({
          ok: /\b(were\s+\S+(?:\s+\S+)?\s+to\s+[a-z]+|had\s+\S+(?:\s+\S+)?\s+[a-z]+(ed|en|t|n)|should\s+\S+(?:\s+\S+)?\s+[a-z]+)\b.+\b(would|could|might|will)\b/i.test(s),
          hint: 'Hãy viết theo khung: "Were + S + to V, S + would..." hoặc "Had + S + V3, S + would have...".'
        })
      },
      {
        id: 'a3', level: 'advanced', band: '8.0–8.5', title: '18. Cấu trúc tuyệt đối cô đọng bối cảnh (With + N + V-ing/V3)',
        formula: 'With + Noun + V-ing / V3, S + V',
        explain: 'Mở đầu bài Writing Task 2 hoặc mô tả xu hướng Task 1 cực gọn và giàu thông tin.',
        starters: ['With urban populations', 'growing rapidly,', 'cities must upgrade', 'With automation replacing routine jobs,'],
        sample: 'With urban populations expanding rapidly, municipal authorities must invest heavily in public housing.',
        sampleVi: 'Với dân số đô thị tăng nhanh chóng, chính quyền thành phố phải đầu tư mạnh vào nhà ở công cộng.',
        check: (s) => ({
          ok: /\bwith\s+[^,]+\b([a-z]{3,}ing|[a-z]{3,}ed|rising|growing|declining|increasing|falling|driven|forced)\b[^,]*,\s*\S+/i.test(s),
          hint: 'Hãy mở đầu bằng "With + Danh từ + V-ing/V3," rồi nối với mệnh đề chính S + V.'
        })
      },
      {
        id: 'a4', level: 'advanced', band: '8.0–8.5', title: '19. Giả định thức học thuật (Subjunctive Mood)',
        formula: 'It is imperative / crucial / vital that + S + (should) + V(nguyên mẫu)',
        explain: 'Cực kỳ đắt giá cho câu kết luận (Conclusion) hoặc đoạn đề xuất giải pháp Writing Task 2.',
        starters: ['It is imperative that', 'policymakers', 'enforce stricter regulations', 'It is vital that'],
        sample: 'It is imperative that policymakers enforce stricter regulations on industrial plastic waste.',
        sampleVi: 'Điều cấp thiết là các nhà hoạch định chính sách phải thực thi quy định nghiêm ngặt hơn về rác thải nhựa công nghiệp.',
        check: (s) => ({
          ok: /\bit is\s+(imperative|crucial|vital|essential|necessary|urgent)\s+that\b/i.test(s) && s.split(/\s+/).length >= 9,
          hint: 'Hãy dùng khung "It is imperative/crucial/vital/essential that + S + V(nguyên mẫu)...".'
        })
      },
      {
        id: 'a5', level: 'advanced', band: '8.0–8.5+', title: '20. Chuỗi nhân quả tinh tế: Having + V3 / ... whereby + S + V',
        formula: 'Having + V3, S + V  |  ... a system whereby + S + V',
        explain: 'Thể hiện sự kiểm soát ngữ pháp đỉnh cao (Band 8.5 GRA) cho cả Writing Task 2 và Speaking Part 3.',
        starters: ['Having recognized', 'the risks of burnout,', 'a system whereby', 'employees can choose flexible hours'],
        sample: 'Many companies have adopted a system whereby employees can choose flexible working hours.',
        sampleVi: 'Nhiều công ty đã áp dụng một hệ thống mà theo đó nhân viên có thể chọn giờ làm việc linh hoạt.',
        check: (s) => ({
          ok: /\b(having\s+[a-z]+(ed|en|t|n)\b.+\,|whereby\s+\S+)/i.test(s),
          hint: 'Hãy dùng "Having + V3, S + V" hoặc "... whereby + S + V".'
        })
      }
    ];

    let activeLevel = 'basic';
    let activePatternId = PATTERNS[0].id;

    function saveMap() {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(savedMap)); } catch (_) {}
    }

    function render() {
      const levelItems = PATTERNS.filter((p) => p.level === activeLevel);
      if (!levelItems.some((p) => p.id === activePatternId)) activePatternId = levelItems[0].id;
      const cur = PATTERNS.find((p) => p.id === activePatternId) || levelItems[0];
      const doneCount = Object.keys(savedMap).length;
      const savedText = savedMap[cur.id] || '';

      host.innerHTML = `
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <span class="font-mono px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-200 text-[10px] font-bold">XƯỞNG TỰ ĐẶT CÂU THỰC CHIẾN · CƠ BẢN 3.0 → NÂNG CAO 8.5+</span>
            <h3 class="font-serif text-lg font-bold mt-1">✍️ Tự Đặt Câu Theo 20 Cấu Trúc Vàng IELTS</h3>
            <p class="text-xs text-muted">Chọn cấp độ → xem công thức &amp; câu mẫu → tự đặt câu của riêng bạn → hệ thống kiểm tra đúng khung cấu trúc, chấm lỗi bẫy &amp; đọc giọng Anh chuẩn.</p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <span class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200">✓ Đã luyện ${doneCount} / ${PATTERNS.length} mẫu</span>
          </div>
        </div>

        <div class="flex flex-wrap gap-1.5" role="tablist">
          ${LEVELS.map((lv) => `<button type="button" data-v38-lv="${lv.id}" class="v38-pill ${lv.id === activeLevel ? 'active' : ''}">${lv.label}</button>`).join('')}
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-5 space-y-1.5">
            ${levelItems.map((p) => {
              const isDone = !!savedMap[p.id];
              const isSel = p.id === cur.id;
              return `
                <button type="button" data-v38-pid="${p.id}" class="w-full text-left p-2.5 rounded-xl border transition text-xs ${
                  isSel
                    ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-900/30 font-semibold'
                    : 'surface-muted border-transparent hover:border-indigo-400/50'
                }">
                  <div class="flex items-center justify-between gap-2">
                    <span class="truncate">${p.title}</span>
                    <span class="font-mono text-[10px] shrink-0 ${isDone ? 'text-emerald-600 dark:text-emerald-300 font-bold' : 'text-muted'}">${isDone ? '✓ Đã đặt' : p.band}</span>
                  </div>
                </button>`;
            }).join('')}
          </div>

          <div class="lg:col-span-7 surface-muted rounded-xl p-4 space-y-3 border" style="border-color: var(--border-subtle)">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-200">Band ${cur.band}</span>
              <span class="font-mono text-xs font-bold text-teal-700 dark:text-teal-300">${cur.formula}</span>
            </div>
            <p class="text-xs text-muted leading-relaxed">${cur.explain}</p>

            <div class="p-3 rounded-lg bg-white/70 dark:bg-black/20 border text-xs space-y-1" style="border-color: var(--border-subtle)">
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono text-[10px] font-bold uppercase text-teal-700 dark:text-teal-300">Câu mẫu chuẩn IELTS</span>
                <button type="button" id="v38SpeakSampleBtn" class="px-2 py-0.5 rounded bg-teal-50 text-teal-800 dark:bg-teal-900/40 dark:text-teal-200 text-[11px] font-semibold hover:opacity-85">🔊 Nghe mẫu</button>
              </div>
              <div class="font-medium italic">"${cur.sample}"</div>
              <div class="text-[11px] text-muted">${cur.sampleVi}</div>
            </div>

            <div class="space-y-1.5">
              <div class="text-[11px] font-semibold text-muted">Bấm cụm gợi ý để ghép nhanh vào ô viết:</div>
              <div class="flex flex-wrap gap-1.5">
                ${cur.starters.map((st) => `<button type="button" data-v38-chip="${st.replace(/"/g, '&quot;')}" class="v38-chip">+ ${st}</button>`).join('')}
              </div>
            </div>

            <div class="space-y-2">
              <textarea id="v38UserSentence" rows="2" placeholder="Nhập câu tiếng Anh bạn tự đặt theo công thức trên (nhớ viết hoa đầu câu và có dấu chấm cuối câu)..." class="w-full p-2.5 rounded-xl border text-xs sm:text-sm bg-white dark:bg-[#0f1720] focus:outline-none focus:ring-2 focus:ring-indigo-500" style="border-color: var(--border-subtle)">${savedText.replace(/</g, '&lt;')}</textarea>
              <div class="flex flex-wrap items-center gap-2">
                <button type="button" id="v38CheckBtn" class="px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition">✅ Kiểm tra cấu trúc (+5 XP)</button>
                <button type="button" id="v38SpeakMineBtn" class="px-3 py-1.5 rounded-lg bg-teal-700 text-white text-xs font-semibold hover:bg-teal-800 transition">🔊 Nghe câu mình viết</button>
                <button type="button" id="v38NextPatBtn" class="ml-auto px-3 py-1.5 rounded-lg surface-card border text-xs font-semibold hover:opacity-85" style="border-color: var(--border-subtle)">Mẫu tiếp theo →</button>
              </div>
              <div id="v38CheckFeedback" class="hidden p-2.5 rounded-lg text-xs leading-relaxed"></div>
            </div>
          </div>
        </div>
      `;

      host.querySelectorAll('[data-v38-lv]').forEach((b) => {
        b.addEventListener('click', () => { activeLevel = b.dataset.v38Lv; render(); });
      });
      host.querySelectorAll('[data-v38-pid]').forEach((b) => {
        b.addEventListener('click', () => { activePatternId = b.dataset.v38Pid; render(); });
      });
      const inputEl = host.querySelector('#v38UserSentence');
      host.querySelectorAll('[data-v38-chip]').forEach((c) => {
        c.addEventListener('click', () => {
          if (!inputEl) return;
          const curVal = inputEl.value.trim();
          inputEl.value = curVal ? `${curVal} ${c.dataset.v38Chip}` : c.dataset.v38Chip;
          inputEl.focus();
        });
      });
      const speakSampleBtn = host.querySelector('#v38SpeakSampleBtn');
      if (speakSampleBtn) {
        speakSampleBtn.addEventListener('click', () => {
          if (typeof window.speakText === 'function') window.speakText(cur.sample, 'en-GB', 0.92);
        });
      }
      const speakMineBtn = host.querySelector('#v38SpeakMineBtn');
      if (speakMineBtn) {
        speakMineBtn.addEventListener('click', () => {
          const val = (inputEl && inputEl.value || '').trim();
          if (!val) {
            if (typeof window.showToast === 'function') window.showToast('Hãy gõ câu của bạn trước rồi bấm nghe nhé!', 'info');
            return;
          }
          if (typeof window.speakText === 'function') window.speakText(val, 'en-GB', 0.92);
        });
      }
      const checkBtn = host.querySelector('#v38CheckBtn');
      const fbEl = host.querySelector('#v38CheckFeedback');
      if (checkBtn && fbEl) {
        checkBtn.addEventListener('click', () => {
          const val = (inputEl && inputEl.value || '').trim();
          fbEl.classList.remove('hidden');
          if (!val) {
            fbEl.className = 'p-2.5 rounded-lg text-xs bg-amber-50 text-amber-900 dark:bg-amber-900/30 dark:text-amber-200';
            fbEl.textContent = '⚠️ Bạn chưa nhập câu. Hãy bấm các cụm gợi ý ở trên hoặc tự gõ 1 câu hoàn chỉnh rồi kiểm tra nhé!';
            return;
          }
          const res = cur.check(val);
          const notes = [];
          if (!/^[A-Z]/.test(val)) notes.push('Nhớ viết hoa chữ cái đầu câu.');
          if (!/[.!?]$/.test(val)) notes.push('Nhớ thêm dấu chấm (.) ở cuối câu.');
          if (res.ok) {
            const firstTime = !savedMap[cur.id];
            savedMap[cur.id] = val;
            saveMap();
            if (firstTime && typeof window.addXp === 'function') window.addXp(5);
            fbEl.className = 'p-2.5 rounded-lg text-xs bg-emerald-50 text-emerald-900 dark:bg-emerald-900/30 dark:text-emerald-200 font-medium';
            fbEl.innerHTML = `✅ <strong>Chuẩn cấu trúc Band ${cur.band}!</strong> Câu của bạn đã được lưu lại.${firstTime ? ' (+5 XP)' : ''}${notes.length ? ' <br>💡 Góp ý nhỏ: ' + notes.join(' ') : ''}`;
          } else {
            fbEl.className = 'p-2.5 rounded-lg text-xs bg-rose-50 text-rose-900 dark:bg-rose-900/30 dark:text-rose-200';
            fbEl.innerHTML = `❌ <strong>Chưa khớp khung cấu trúc:</strong> ${res.hint}${notes.length ? ' ' + notes.join(' ') : ''}`;
          }
        });
      }
      const nextBtn = host.querySelector('#v38NextPatBtn');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          const idx = PATTERNS.findIndex((p) => p.id === cur.id);
          const next = PATTERNS[(idx + 1) % PATTERNS.length];
          activeLevel = next.level;
          activePatternId = next.id;
          render();
        });
      }
    }

    render();
  }

  // =========================================================================
  // v38 MODULE 2: TINH HOA PHƯƠNG PHÁP CAO THỦ IELTS VIỆT NAM
  // (Huy Forum / Forum Flash · IELTS Ngọc Bách · DOL Linearthinking)
  // =========================================================================
  function initVnMastersHub() {
    const host = document.getElementById('v38VnMastersHub');
    if (!host) return;

    let activeTab = 'huy';
    let dolStep = 0;

    const DOL_LADDER = [
      {
        band: 'Bước 1 · Band 5.0 (1 câu đúng khung S-V-O)',
        en: 'Public transport reduces traffic jams.',
        vi: 'Viết 1 câu ĐÚNG ngữ pháp trước — tuyệt đối không cố viết câu dài khi chưa chắc khung S + V + O.',
        tag: 'Linearthinking: Simplify'
      },
      {
        band: 'Bước 2 · Band 6.5 (Cụ thể hóa — Specify)',
        en: 'Investing in reliable public transport significantly reduces daily traffic congestion in major cities.',
        vi: 'Cụ thể hóa (Specify): "Public transport" → "Investing in reliable public transport"; "traffic jams" → "daily traffic congestion in major cities".',
        tag: 'Linearthinking: Specify'
      },
      {
        band: 'Bước 3 · Band 7.5 (2 câu liên kết — Read/Write Connection)',
        en: 'Investing in reliable public transport significantly reduces daily traffic congestion in major cities. As a result, commuters spend less time on the road and urban air quality improves noticeably.',
        vi: 'Nối nguyên nhân → hệ quả trực tiếp (As a result), câu sau móc chặt vào ý câu trước, không bị nhảy cóc ý.',
        tag: 'Linearthinking: Connection'
      },
      {
        band: 'Bước 4 · Band 8.0+ (Hoàn thiện đoạn luận điểm sắc nét)',
        en: 'Investing in reliable public transport significantly reduces daily traffic congestion in major cities. When trains and buses run punctually at affordable fares, commuters are far more likely to leave private cars at home. Consequently, cities experience not only smoother traffic flow but also a measurable drop in carbon emissions.',
        vi: 'Đủ 3 tầng: Luận điểm rõ → Cơ chế cụ thể (When...) → Hệ quả kép (not only... but also...). Đơn giản, mạch lạc, không nhồi từ hiếm!',
        tag: 'Chuẩn Ngọc Bách × DOL 8.0+'
      }
    ];

    function render() {
      let bodyHtml = '';
      if (activeTab === 'huy') {
        bodyHtml = `
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div class="p-3.5 rounded-xl surface-muted space-y-1.5">
              <div class="font-bold text-amber-700 dark:text-amber-300">⚡ 1. Phản xạ Flash 3 Giây</div>
              <p class="text-muted leading-relaxed">Nguyên tắc cốt lõi của <strong>Huy Forum (Forum Flash)</strong>: Nhìn nghĩa tiếng Việt hoặc ý tưởng → <strong>bật ra từ/cụm tiếng Anh trong dưới 3 giây</strong>. Nếu phải ngẫm quá 3 giây, từ đó chưa vào trí nhớ chủ động để dùng khi Speaking/Writing.</p>
            </div>
            <div class="p-3.5 rounded-xl surface-muted space-y-1.5">
              <div class="font-bold text-amber-700 dark:text-amber-300">🧩 2. Học theo Cụm Ý (Idea Chunks)</div>
              <p class="text-muted leading-relaxed">Không học từ đơn lẻ rời rạc. Học theo <strong>Từ loại + Collocation ăn khớp</strong> (vd: <em>mitigate (v) + climate risks</em> thay vì chỉ nhớ <em>mitigate = giảm nhẹ</em>) để ghép câu không bị sai văn phong.</p>
            </div>
            <div class="p-3.5 rounded-xl surface-muted space-y-1.5">
              <div class="font-bold text-amber-700 dark:text-amber-300">🔁 3. Quét ngắn – Lặp siêu tốc</div>
              <p class="text-muted leading-relaxed">Mỗi phiên chỉ quét nhanh 15–20 từ trong 3 phút. Từ nào bật được trong 3s → cho qua ngay; từ nào khựng lại → giữ lại ôn tiếp cho đến khi thành phản xạ tự nhiên.</p>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-amber-50/80 dark:bg-amber-900/20 border border-amber-300/60 dark:border-amber-700/50 text-xs">
            <span><strong>Thực hành ngay:</strong> Mở chế độ <strong>⚡ Forum Flash 3s</strong> trực tiếp trên kho 6.631 từ vựng (có đếm ngược 3 giây + từ loại + đọc giọng Anh)!</span>
            <button type="button" id="v38LaunchFlashBtn" class="px-3.5 py-1.5 rounded-lg bg-amber-600 text-white font-bold hover:bg-amber-700 transition">⚡ Mở Forum Flash 3s ngay</button>
          </div>
        `;
      } else if (activeTab === 'ngocbach') {
        bodyHtml = `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div class="p-3.5 rounded-xl surface-muted space-y-2">
              <div class="font-bold text-teal-700 dark:text-teal-300">📘 3 Nguyên tắc vàng IELTS Ngọc Bách</div>
              <ul class="space-y-1.5 text-muted list-disc pl-4 leading-relaxed">
                <li><strong>Đơn giản:</strong> Không viết câu 4–5 dòng rối rắm. Câu gọn, rõ chủ–vị nhưng chính xác 100% luôn đạt điểm cao hơn câu dài đầy lỗi ngữ pháp.</li>
                <li><strong>Hiệu quả:</strong> Học 1 bộ <strong>Topic Vocabulary</strong> (Education, Environment, Work, Health...) có sẵn ví dụ thực chiến để <strong>xài chung cho cả Writing Task 2 lẫn Speaking Part 3</strong>.</li>
                <li><strong>Dễ áp dụng:</strong> Tránh bẫy nhồi từ hiếm (C2 cổ điển) sai ngữ cảnh — thay vào đó dùng đúng <em>Collocation tự nhiên</em> và <em>ý tưởng rõ ràng</em>.</li>
              </ul>
            </div>
            <div class="p-3.5 rounded-xl surface-muted space-y-2">
              <div class="font-bold text-teal-700 dark:text-teal-300">⚖️ So sánh: Nhồi từ khó (6.0) vs Ngọc Bách Style (8.0+)</div>
              <div class="p-2.5 rounded-lg bg-rose-50/70 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800/50">
                <div class="font-bold text-rose-700 dark:text-rose-300">❌ Nhồi từ sai ngữ cảnh (Band 6.0):</div>
                <div class="italic mt-0.5">"Indubitably, the proliferation of vehicular locomotion exacerbates metropolitan atmospheric contamination."</div>
              </div>
              <div class="p-2.5 rounded-lg bg-emerald-50/70 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50">
                <div class="font-bold text-emerald-700 dark:text-emerald-300">✅ Đơn giản · Tự nhiên · Chuẩn Collocation (Band 8.0+):</div>
                <div class="italic mt-0.5">"Clearly, the growing number of private vehicles has severely worsened air pollution in major cities."</div>
                <button type="button" id="v38SpeakNbBtn" class="mt-1.5 px-2 py-0.5 rounded bg-emerald-700 text-white text-[10px] font-bold">🔊 Nghe câu chuẩn Band 8.0</button>
              </div>
            </div>
          </div>
        `;
      } else {
        const curStep = DOL_LADDER[dolStep];
        bodyHtml = `
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div class="p-3 rounded-xl surface-muted space-y-1">
              <div class="font-bold text-indigo-700 dark:text-indigo-300">🔍 1. Simplify (Reading)</div>
              <p class="text-muted leading-relaxed">Gặp câu Reading dài 40 từ? Cắt bỏ mệnh đề phụ &amp; trạng ngữ, chỉ giữ lại <strong>S – V – O cốt lõi</strong> để hiểu 100% ý chính mà không cần dịch từng chữ.</p>
            </div>
            <div class="p-3 rounded-xl surface-muted space-y-1">
              <div class="font-bold text-indigo-700 dark:text-indigo-300">🔗 2. Read Connection</div>
              <p class="text-muted leading-relaxed">Đọc mối liên kết giữa Câu 1 → Câu 2 (giải thích, tương phản, hay bổ sung?) để giải cực nhanh dạng <em>Matching Headings</em> và <em>True/False/Not Given</em>.</p>
            </div>
            <div class="p-3 rounded-xl surface-muted space-y-1">
              <div class="font-bold text-indigo-700 dark:text-indigo-300">🎯 3. Specify (Writing/Speaking)</div>
              <p class="text-muted leading-relaxed">Đề bài càng trừu tượng ("society", "modern life") càng phải <strong>cụ thể hóa</strong> thành đối tượng đời thực (học sinh, người đi làm, gia đình trẻ) để không bao giờ bị bí ý.</p>
            </div>
          </div>

          <div class="space-y-2.5 pt-1">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="text-xs font-bold">🪜 Bậc thang 4 bước nâng cấp câu (Bấm từng bước để xem cách phát triển):</div>
              <div class="flex flex-wrap gap-1">
                ${DOL_LADDER.map((st, idx) => `<button type="button" data-v38-dol="${idx}" class="v38-pill ${idx === dolStep ? 'active' : ''}">Bước ${idx + 1}</button>`).join('')}
              </div>
            </div>
            <div class="v38-ladder-step active space-y-1.5 text-xs">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="font-bold text-teal-800 dark:text-teal-200">${curStep.band}</span>
                <div class="flex items-center gap-2">
                  <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-200 font-bold">${curStep.tag}</span>
                  <button type="button" id="v38SpeakDolBtn" class="px-2 py-0.5 rounded bg-teal-700 text-white text-[10px] font-bold">🔊 Nghe câu</button>
                </div>
              </div>
              <div class="font-serif text-sm font-medium italic leading-relaxed">"${curStep.en}"</div>
              <div class="text-[11.5px] text-muted">${curStep.vi}</div>
            </div>
          </div>
        `;
      }

      host.innerHTML = `
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <span class="font-mono px-2 py-0.5 rounded bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200 text-[10px] font-bold">TINH HOA PHƯƠNG PHÁP CAO THỦ IELTS VIỆT NAM</span>
            <h3 class="font-serif text-lg font-bold mt-1">🇻🇳 Học Theo Huy Forum Flash · IELTS Ngọc Bách · DOL Linearthinking</h3>
            <p class="text-xs text-muted">Chắt lọc những tư duy thực chiến hiệu quả nhất cho người Việt: Phản xạ 3 giây, Đơn giản – Hiệu quả, và Tư duy Tuyến tính.</p>
          </div>
          <div class="flex flex-wrap gap-1.5 shrink-0">
            <button type="button" data-v38-mtab="huy" class="v38-pill ${activeTab === 'huy' ? 'active' : ''}">⚡ Huy Forum Flash</button>
            <button type="button" data-v38-mtab="ngocbach" class="v38-pill ${activeTab === 'ngocbach' ? 'active' : ''}">📘 IELTS Ngọc Bách</button>
            <button type="button" data-v38-mtab="dol" class="v38-pill ${activeTab === 'dol' ? 'active' : ''}">🧠 DOL Linearthinking</button>
          </div>
        </div>
        ${bodyHtml}
      `;

      host.querySelectorAll('[data-v38-mtab]').forEach((b) => {
        b.addEventListener('click', () => { activeTab = b.dataset.v38Mtab; render(); });
      });
      host.querySelectorAll('[data-v38-dol]').forEach((b) => {
        b.addEventListener('click', () => { dolStep = Number(b.dataset.v38Dol) || 0; render(); });
      });
      const launchFlash = host.querySelector('#v38LaunchFlashBtn');
      if (launchFlash) {
        launchFlash.addEventListener('click', () => {
          const vocabTabBtn = document.querySelector('[data-tab="vocab"]');
          if (vocabTabBtn) vocabTabBtn.click();
          setTimeout(() => {
            const fBtn = document.getElementById('forumFlashBtn');
            if (fBtn) fBtn.click();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }, 120);
        });
      }
      const speakNb = host.querySelector('#v38SpeakNbBtn');
      if (speakNb) {
        speakNb.addEventListener('click', () => {
          if (typeof window.speakText === 'function') {
            window.speakText('Clearly, the growing number of private vehicles has severely worsened air pollution in major cities.', 'en-GB', 0.92);
          }
        });
      }
      const speakDol = host.querySelector('#v38SpeakDolBtn');
      if (speakDol) {
        speakDol.addEventListener('click', () => {
          if (typeof window.speakText === 'function') window.speakText(DOL_LADDER[dolStep].en, 'en-GB', 0.92);
        });
      }
    }

    render();
  }

  // =========================================================================
  // v38 MODULE 3: FORUM FLASH 3 GIÂY (PHẢN XẠ TỪ VỰNG KIỂU HUY FORUM)
  // =========================================================================
  function initForumFlash3s() {
    const toggleBtn = document.getElementById('forumFlashBtn');
    const bar = document.getElementById('forumFlashBar');
    if (!toggleBtn || !bar) return;

    let running = false;
    let deck = [];
    let idx = 0;
    let revealed = false;
    let timer = null;
    let leftMs = 3000;
    let streak = 0;
    let hits = 0;
    let total = 0;

    function stopTimer() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    function buildDeck() {
      const list = (typeof window.getFilteredVocab === 'function') ? window.getFilteredVocab() : [];
      const nowTs = Date.now();
      let srs = {};
      try { srs = (JSON.parse(localStorage.getItem('lexiband_75_v2') || '{}') || {}).srs || {}; } catch (_) {}
      const dueOrNew = list.filter((w) => {
        const r = srs[w.id];
        return !r || Number(r.due) <= nowTs;
      });
      const pool = (dueOrNew.length >= 10 ? dueOrNew : list).slice();
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
      }
      deck = pool.slice(0, 40);
      idx = 0;
    }

    function revealCurrent(autoSpeak) {
      stopTimer();
      revealed = true;
      renderCard();
      const w = deck[idx];
      if (autoSpeak && w && typeof window.speakText === 'function') {
        window.speakText(w.word, 'en-GB', 0.95);
      }
    }

    function startCard() {
      stopTimer();
      if (!deck.length) buildDeck();
      if (!deck.length) return;
      if (idx >= deck.length) { buildDeck(); }
      revealed = false;
      leftMs = 3000;
      renderCard();
      timer = setInterval(() => {
        leftMs -= 100;
        const fill = bar.querySelector('#v38FlashFill');
        const secEl = bar.querySelector('#v38FlashSec');
        if (fill) fill.style.transform = `scaleX(${Math.max(0, leftMs / 3000)})`;
        if (secEl) secEl.textContent = `${Math.max(0, leftMs / 1000).toFixed(1)}s`;
        if (leftMs <= 0) {
          revealCurrent(true);
        }
      }, 100);
    }

    function renderCard() {
      const w = deck[idx];
      if (!w) return;
      const pm = (typeof window.getPosMeta === 'function') ? window.getPosMeta(w) : { label: w.pos || 'vocab', cls: 'surface-muted' };

      bar.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200 text-[10px] font-bold">⚡ FORUM FLASH 3 GIÂY (HUY FORUM STYLE)</span>
            <span class="font-mono text-[11px] font-bold text-muted">Chuỗi: 🔥 ${streak} · Chuẩn: ${hits}/${total}</span>
          </div>
          <button type="button" id="v38FlashClose" class="px-2 py-1 rounded-md surface-muted text-xs font-semibold text-rose-600">✕ Đóng</button>
        </div>

        <div class="v38-flash-track"><div id="v38FlashFill" class="v38-flash-fill" style="transform: scaleX(${revealed ? 0 : Math.max(0, leftMs / 3000)})"></div></div>

        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="space-y-1 min-w-0">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded ${pm.cls}">${pm.label}</span>
              <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-teal-50 text-teal-700 dark:bg-teal-900/40 dark:text-teal-200">Band ${w.band}</span>
              <span class="text-[10px] text-muted">${w.topic}</span>
              <span id="v38FlashSec" class="font-mono text-[11px] font-extrabold text-amber-700 dark:text-amber-300 ml-1">${revealed ? 'Đã mở!' : (leftMs / 1000).toFixed(1) + 's'}</span>
            </div>
            <div class="text-sm sm:text-base font-bold">Nghĩa Việt: <span class="text-teal-800 dark:text-teal-200">${w.meaning}</span></div>
            ${revealed ? `
              <div class="pt-1 space-y-0.5">
                <div class="font-serif text-xl font-bold text-indigo-700 dark:text-indigo-300">${w.word} <span class="font-mono text-xs text-muted font-normal">${w.ipa || ''}</span></div>
                ${w.col ? `<div class="text-xs text-muted"><strong>Collocation:</strong> ${w.col}</div>` : ''}
                ${w.ex ? `<div class="text-xs italic text-muted">"${w.ex}"</div>` : ''}
              </div>
            ` : `<div class="text-xs text-muted italic">👉 Nghĩ nhanh và nói to từ/cụm tiếng Anh trong đầu trước khi hết 3 giây!</div>`}
          </div>

          <div class="flex flex-wrap items-center gap-1.5 shrink-0">
            ${!revealed
              ? `<button type="button" id="v38FlashReveal" class="px-3.5 py-2 rounded-lg bg-amber-600 text-white text-xs font-bold hover:bg-amber-700">👁️ Hiện đáp án</button>`
              : `
                <button type="button" id="v38FlashSpeak" class="px-2.5 py-2 rounded-lg surface-muted text-xs font-semibold">🔊 Nghe</button>
                <button type="button" id="v38FlashHit" class="px-3 py-2 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700">⚡ Bật được (+5 XP)</button>
                <button type="button" id="v38FlashMiss" class="px-3 py-2 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700">🔄 Chưa kịp</button>
              `
            }
          </div>
        </div>
      `;

      const closeBtn = bar.querySelector('#v38FlashClose');
      if (closeBtn) closeBtn.addEventListener('click', () => { running = false; stopTimer(); bar.classList.add('hidden'); });
      const revBtn = bar.querySelector('#v38FlashReveal');
      if (revBtn) revBtn.addEventListener('click', () => revealCurrent(true));
      const spkBtn = bar.querySelector('#v38FlashSpeak');
      if (spkBtn) spkBtn.addEventListener('click', () => { if (typeof window.speakText === 'function') window.speakText(w.word, 'en-GB', 0.92); });
      const hitBtn = bar.querySelector('#v38FlashHit');
      if (hitBtn) hitBtn.addEventListener('click', () => {
        streak++; hits++; total++;
        if (typeof window.addXp === 'function') window.addXp(5);
        idx++; startCard();
      });
      const missBtn = bar.querySelector('#v38FlashMiss');
      if (missBtn) missBtn.addEventListener('click', () => {
        streak = 0; total++;
        deck.push(w);
        idx++; startCard();
      });
    }

    toggleBtn.addEventListener('click', () => {
      running = !running;
      if (!running) {
        stopTimer();
        bar.classList.add('hidden');
        return;
      }
      bar.classList.remove('hidden');
      buildDeck();
      startCard();
    });
  }

  function boot() {
    openTabFromHash();
    window.addEventListener('hashchange', openTabFromHash);
    initUpdateBanner();
    initLiveAiVoiceCoach();
    initSrsReviewReminder();
    initSentenceWorkshop();
    initVnMastersHub();
    initForumFlash3s();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
