/* LexiBand 8.0 Pro — Upgrade v30/v31 Drop-in Script (Hash Nav, Update Banner & Live On-Page AI Teacher) */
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
    banner.innerHTML = '<span>✨ Đã có bản LexiBand v31 mới!</span><button type="button" id="lb30-reload">Cập nhật ngay</button>';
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

  // -------------------------------------------------------------------------
  // Thầy Giáo AI Nói Trực Tiếp Trên Bài (Live On-Page Voice Coach)
  // Giữ nguyên khung chat #aiTutorModal & #aiTutorFab, thêm khả năng đọc/giảng
  // trực tiếp theo đúng bài đang mở trên màn hình.
  // -------------------------------------------------------------------------
  function cleanTxt(el) {
    return el ? (el.textContent || '').replace(/\s+/g, ' ').trim() : '';
  }

  function getActiveTabId() {
    const sec = document.querySelector('section.tab-panel:not(.hidden)');
    return sec ? sec.id.replace(/^tab-/, '') : 'dashboard';
  }

  function getCurrentLessonContext() {
    const tab = getActiveTabId();

    if (tab === 'vocab') {
      const word = cleanTxt(document.getElementById('fcWord')) || cleanTxt(document.querySelector('#tab-vocab h3'));
      const ipa = cleanTxt(document.getElementById('fcIpa'));
      const meaning = cleanTxt(document.getElementById('fcMeaning'));
      const col = cleanTxt(document.getElementById('fcCol'));
      const ex = cleanTxt(document.getElementById('fcExample'));
      const tip = cleanTxt(document.getElementById('fcTip'));
      if (word) {
        const viParts = [`Từ đang học là "${word}"`];
        if (meaning) viParts.push(`nghĩa là ${meaning}.`);
        if (col) viParts.push(`Cụm đi kèm hay dùng: ${col}.`);
        if (tip) viParts.push(tip);
        return {
          tag: '📚 Từ vựng & Cụm từ',
          vi: viParts.join(' '),
          en: ex ? `${word}. ${ex}` : word,
          displayEn: ex ? `${word} ${ipa ? `(${ipa})` : ''} — ${ex}` : `${word} ${ipa}`
        };
      }
      return {
        tag: '📚 Từ vựng & Cụm từ',
        vi: 'Em đang ở Kho Từ vựng SRS với hơn 6.490 từ và cụm từ chuẩn Band 0.0 đến 8.5. Hãy chọn 1 thẻ Flashcard hoặc bấm Gõ câu để thầy giảng và đọc mẫu ngay trên bài nhé.',
        en: 'Consistent daily active recall is the fastest path to IELTS Band 8.0.',
        displayEn: 'Consistent daily active recall is the fastest path to IELTS Band 8.0.'
      };
    }

    if (tab === 'listening') {
      const title = cleanTxt(document.getElementById('lTitle')) || cleanTxt(document.querySelector('#tab-listening h2, #tab-listening h3'));
      const tip = cleanTxt(document.getElementById('lTip'));
      const dict = cleanTxt(document.getElementById('lDictPrompt')) || cleanTxt(document.querySelector('#tab-listening .italic'));
      return {
        tag: '🎧 Listening Lab',
        vi: `Bài nghe hiện tại: ${title || 'Luyện nghe IELTS'}. ${tip || 'Hãy nghe kỹ các từ khóa chuyển hướng như however, actually, instead để tránh bẫy tự sửa đáp án.'}`,
        en: dict || 'Listen carefully for self-corrections and paraphrases rather than exact word matches.',
        displayEn: dict || 'Focus on distractors: however, actually, instead, originally...'
      };
    }

    if (tab === 'reading') {
      const title = cleanTxt(document.getElementById('rTitle')) || cleanTxt(document.querySelector('#tab-reading h2, #tab-reading h3'));
      const firstPara = cleanTxt(document.querySelector('#rPassage p'));
      const firstParaShort = firstPara ? firstPara.slice(0, 220) : '';
      return {
        tag: '📖 Reading Lab',
        vi: `Bài đọc: ${title || 'IELTS Academic Reading'}. Mẹo nhanh: Đọc câu hỏi trước, gạch từ khóa khó đổi (tên riêng, số năm), sau đó dò cụm đồng nghĩa (Paraphrase) trong đoạn văn — tuyệt đối không suy diễn ngoài bài với dạng Not Given.`,
        en: firstParaShort || 'Always match meaning through paraphrases rather than hunting for identical words.',
        displayEn: firstParaShort ? firstParaShort + (firstPara.length > 220 ? '...' : '') : 'Scan keywords → verify Paraphrase → distinguish False vs Not Given.'
      };
    }

    if (tab === 'writing') {
      const prompt = cleanTxt(document.getElementById('wPromptText')) || cleanTxt(document.querySelector('#tab-writing h3'));
      const vocabChips = Array.from(document.querySelectorAll('#wVocabHints span, #wVocabBox span'))
        .map(el => cleanTxt(el)).filter(Boolean).slice(0, 5);
      const vStr = vocabChips.length ? `Cụm từ ăn điểm nên lồng ghép: ${vocabChips.join(', ')}.` : 'Nhớ viết câu mở đoạn (Topic Sentence) rõ ràng, kèm giải thích và 1 ví dụ cụ thể.';
      return {
        tag: '✍️ Writing Lab',
        vi: `Thầy gợi ý nhanh cho đề viết này: Dành 4 phút lập dàn ý 2 luận điểm chính, tránh khẳng định tuyệt đối bằng Hedging (tend to, is likely to). ${vStr}`,
        en: prompt ? prompt.slice(0, 220) : 'A compelling argument can be made that balanced policy strikes a delicate compromise.',
        displayEn: vocabChips.length ? `Từ vựng gợi ý: ${vocabChips.join(' · ')}` : (prompt ? prompt.slice(0, 180) + '...' : '')
      };
    }

    if (tab === 'speaking') {
      const firstCard = document.querySelector('#speakingCardsGrid > div');
      const q = cleanTxt(firstCard ? firstCard.querySelector('h3') : null);
      const tip = cleanTxt(firstCard ? firstCard.querySelector('p') : null);
      const sample = cleanTxt(firstCard ? firstCard.querySelector('p.italic') : null).replace(/^"|"$/g, '');
      return {
        tag: '🗣️ Speaking Studio',
        vi: `Mẹo nói tự nhiên: Mở câu bằng Discourse Marker (To be completely candid / Broadly speaking), trả lời trực tiếp rồi mở rộng thêm lý do và ví dụ. ${tip ? 'Gợi ý câu đầu: ' + tip : ''}`,
        en: sample ? sample.slice(0, 260) : (q || 'To be completely candid, speaking naturally matters far more than memorizing rare words.'),
        displayEn: q ? `Câu hỏi: ${q.split('\n')[0]}` : 'Shadowing mẫu Band 8.0 trực tiếp ngay trên trang.'
      };
    }

    if (tab === 'grammar') {
      const firstCard = document.querySelector('#grammarGrid > div');
      const title = cleanTxt(firstCard ? firstCard.querySelector('h3') : null);
      const high = cleanTxt(firstCard ? firstCard.querySelector('.text-sage-700 + p, .font-medium') : null);
      return {
        tag: '📐 Cấu trúc câu Band 7.5–8.5+',
        vi: `Trong phần Ngữ pháp nâng cao, mỗi bài viết chỉ cần dùng chính xác 2 đến 3 cấu trúc đắt giá như Đảo ngữ, Câu chẻ, Cụm phân từ With hoặc Thức giả định là đủ chạm Band 8.0 Grammatical Range. ${title ? 'Ví dụ nổi bật: ' + title + '.' : ''}`,
        en: high || 'Were municipal authorities to invest earlier in public transit, urban gridlock would ease substantially.',
        displayEn: high || 'Were municipal authorities to invest earlier in public transit, urban gridlock would ease substantially.'
      };
    }

    return {
      tag: '🎓 Thầy AI IELTS 8.0',
      vi: 'Chào em! Thầy có thể giảng bài và đọc phát âm mẫu trực tiếp ngay trên từng tab Từ vựng, Nghe, Đọc, Viết, Nói và Ngữ pháp mà không cần mở khung chat. Khi cần hỏi chi tiết hoặc chấm bài viết, em bấm nút Mở khung chat bất cứ lúc nào nhé!',
      en: 'Welcome back! Let us focus on one small, high-impact IELTS skill right now.',
      displayEn: 'Mở bất kỳ tab kỹ năng nào rồi bấm "Giảng bài này" để thầy hướng dẫn trực tiếp.'
    };
  }

  function initLiveAiVoiceCoach() {
    if (document.getElementById('lb31-live-fab')) return;

    const fab = document.createElement('button');
    fab.id = 'lb31-live-fab';
    fab.type = 'button';
    fab.setAttribute('aria-label', 'Thầy giáo AI nói trực tiếp trên bài');
    fab.innerHTML = '<span class="lb31-dot"></span><span>🎙️ Thầy AI giảng bài</span>';
    document.body.appendChild(fab);

    const card = document.createElement('aside');
    card.id = 'lb31-live-card';
    card.setAttribute('aria-live', 'polite');
    card.innerHTML = `
      <div class="lb31-head">
        <div class="lb31-head-title"><span>🎓</span><span>Thầy AI Giảng Trực Tiếp</span></div>
        <button type="button" class="lb31-close" id="lb31-close-btn" aria-label="Đóng">✕</button>
      </div>
      <div class="lb31-body">
        <div class="lb31-ctx-tag" id="lb31-ctx-tag">🎓 Thầy AI IELTS 8.0</div>
        <div id="lb31-vi-text"></div>
        <div class="lb31-en-box" id="lb31-en-text"></div>
      </div>
      <div class="lb31-actions">
        <button type="button" class="lb31-btn lb31-btn-primary" id="lb31-speak-vi">🔊 Giảng bài này</button>
        <button type="button" class="lb31-btn lb31-btn-gold" id="lb31-speak-en">🇬🇧 Đọc mẫu Anh</button>
        <button type="button" class="lb31-btn lb31-btn-muted" id="lb31-stop-btn">⏹ Dừng</button>
        <button type="button" class="lb31-btn lb31-btn-muted" id="lb31-open-chat">💬 Khung chat</button>
      </div>
      <div class="lb31-foot">
        <label><input type="checkbox" id="lb31-auto-speak" /> Tự đọc khi chuyển tab</label>
        <span id="lb31-status">Sẵn sàng</span>
      </div>
    `;
    document.body.appendChild(card);

    const tagEl = card.querySelector('#lb31-ctx-tag');
    const viEl = card.querySelector('#lb31-vi-text');
    const enEl = card.querySelector('#lb31-en-text');
    const statusEl = card.querySelector('#lb31-status');
    const autoChk = card.querySelector('#lb31-auto-speak');

    let currentCtx = getCurrentLessonContext();
    let isSpeaking = false;

    function setSpeakingUI(active, label) {
      isSpeaking = active;
      fab.classList.toggle('speaking', active);
      statusEl.textContent = label || (active ? 'Đang giảng...' : 'Sẵn sàng');
    }

    function stopVoice() {
      try { if (typeof window.stopAllAudio === 'function') window.stopAllAudio(); } catch (_) {}
      try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (_) {}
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
      setSpeakingUI(true, 'Đang giảng (Việt → Anh)...');
      speakDirect(currentCtx.vi, 'vi-VN', 1.0, () => {
        if (!isSpeaking) return;
        if (currentCtx.en) {
          setSpeakingUI(true, 'Đang đọc mẫu en-GB...');
          speakDirect(currentCtx.en, 'en-GB', 0.92, () => setSpeakingUI(false, 'Xong bài giảng'));
        } else {
          setSpeakingUI(false, 'Xong bài giảng');
        }
      });
    }

    function playEnglishOnly() {
      refreshContext();
      if (!currentCtx.en) return;
      setSpeakingUI(true, 'Đang đọc mẫu en-GB...');
      speakDirect(currentCtx.en, 'en-GB', 0.92, () => setSpeakingUI(false, 'Sẵn sàng'));
    }

    fab.addEventListener('click', () => {
      const willOpen = !card.classList.contains('open');
      card.classList.toggle('open', willOpen);
      if (willOpen) {
        refreshContext();
        playBilingualLesson();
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
    card.querySelector('#lb31-stop-btn').addEventListener('click', stopVoice);
    card.querySelector('#lb31-open-chat').addEventListener('click', () => {
      stopVoice();
      card.classList.remove('open');
      if (typeof window.openAiTutor === 'function') window.openAiTutor('chat');
      else {
        const oldFab = document.getElementById('aiTutorFab');
        if (oldFab) oldFab.click();
      }
    });

    // Update bubble automatically when user switches tabs
    document.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest ? e.target.closest('[data-tab], .spart-btn, #fcNext, #fcPrev') : null;
      if (!btn) return;
      setTimeout(() => {
        if (card.classList.contains('open')) {
          refreshContext();
          if (autoChk.checked) playBilingualLesson();
        }
      }, 180);
    });
  }

  function boot() {
    openTabFromHash();
    window.addEventListener('hashchange', openTabFromHash);
    initUpdateBanner();
    initLiveAiVoiceCoach();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
