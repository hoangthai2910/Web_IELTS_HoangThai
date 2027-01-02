/* ==========================================================================
   Lucas Band 8.0 — Upgrade v52: Grand Editorial 3D Graphics, HD Natural Voice,
   Deep Typing Phrase-by-Phrase Vietnamese Gloss, 12-Category POS Vault,
   & 4-Skill Authentic IELTS Exam Mastery Studios
   ========================================================================== */
(() => {
  'use strict';

  const esc = (s) => String(s || '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));

  /* ========================================================================
     1. HD NATURAL VOICE ENGINE (Fixes flat/robotic phrase audio)
     ======================================================================== */
  let cachedVoices = [];
  function loadVoices() {
    if (!('speechSynthesis' in window)) return [];
    const list = window.speechSynthesis.getVoices() || [];
    if (list.length) cachedVoices = list;
    return cachedVoices;
  }
  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  const IS_ANDROID_TABLET = /android|honor|huawei|harmony|magicos|pad/i.test(navigator.userAgent || '');

  function sanitizeTtsText(raw) {
    return String(raw || '')
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ')
      .replace(/[“”„‟]/g, '"')
      .replace(/[‘’‚‛]/g, "'")
      .replace(/\s*[→↔•·|]\s*/g, ', ')
      .replace(/\([^)]*\)/g, ' ')
      .replace(/\bsb\b/gi, 'someone')
      .replace(/\bsth\b/gi, 'something')
      .replace(/\s*\/\s*/g, ' or ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Pre-unlocked reusable Audio element (NEVER set crossOrigin on TTS MP3!)
  const LS_VOICE_ENGINE = 'lucas_v70_voice_engine';
  function getVoiceEngine() {
    const v = localStorage.getItem(LS_VOICE_ENGINE);
    return (v === 'google' || v === 'device') ? v : 'studio';
  }

  // Persistent unlocked Audio element so iOS/Android/Xiaomi/Samsung/Honor never throw NotAllowedError on fallback/chunk 2+
  let unlockedAudioEl = null;
  function getUnlockedAudio() {
    if (!unlockedAudioEl) {
      unlockedAudioEl = new Audio();
      unlockedAudioEl.preload = 'auto';
      unlockedAudioEl.setAttribute('playsinline', '');
      unlockedAudioEl.setAttribute('webkit-playsinline', '');
    }
    return unlockedAudioEl;
  }

  function stopActiveMp3() {
    if (!unlockedAudioEl) return;
    try {
      unlockedAudioEl.onplaying = null;
      unlockedAudioEl.onloadedmetadata = null;
      unlockedAudioEl.onended = null;
      unlockedAudioEl.onerror = null;
      unlockedAudioEl.pause();
    } catch {}
  }

  function buildMp3Urls(chunk, accent, replayNonce) {
    const isUs = String(accent || 'en-GB').toLowerCase().includes('us');
    const q = encodeURIComponent(chunk);
    const tl = isUs ? 'en-US' : 'en-GB';
    // Cache-buster nonce forces non-seekable TTS streams (no Accept-Ranges) to replay cleanly from byte 0 on every tap!
    const cb = replayNonce ? `&_r=${replayNonce}` : '';
    const youdao = `https://dict.youdao.com/dictvoice?audio=${q}&type=${isUs ? 2 : 1}${cb}`;
    const google = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${tl}&q=${q}${cb}`;
    return getVoiceEngine() === 'google' ? [google, youdao] : [youdao, google];
  }

  function speakViaBrowserSynth(clean, accent, rate, onDone) {
    if (!('speechSynthesis' in window)) {
      if (typeof onDone === 'function') onDone();
      return;
    }
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
      if (window.speechSynthesis.paused) window.speechSynthesis.resume();
    } catch {}
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = accent;
    const bestVoice = pickBestVoice(accent);
    if (bestVoice) u.voice = bestVoice;
    u.rate = Math.min(1.2, Math.max(0.72, Number(rate) || 0.92));
    u.pitch = 1.0;
    u.volume = 0.94;
    keepUtterances.push(u);
    if (keepUtterances.length > 10) keepUtterances.shift();
    u.onend = () => { if (typeof onDone === 'function') onDone(); };
    u.onerror = () => { if (typeof onDone === 'function') onDone(); };
    try { window.speechSynthesis.speak(u); } catch { if (typeof onDone === 'function') onDone(); }
  }

  let mp3Run = 0;
  function playOnlineTtsMp3(text, accent = 'en-GB', rate = 0.92, onDone = null) {
    const clean = sanitizeTtsText(text);
    if (!clean) { if (onDone) onDone(); return; }
    const myMp3 = ++mp3Run;
    const replayNonce = `${Date.now()}_${myMp3}`;
    stopActiveMp3();
    if ('speechSynthesis' in window && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    const parts = clean.length > 165
      ? clean.match(/[^.!?,;]+[.!?,;]*/g).map((s) => s.trim()).filter(Boolean)
      : [clean];
    const audio = getUnlockedAudio();
    window.__v52SharedAudio = audio;
    let pIdx = 0;

    const playNextPart = () => {
      if (myMp3 !== mp3Run) return;
      if (pIdx >= parts.length) {
        if (typeof onDone === 'function') onDone();
        return;
      }
      const chunk = parts[pIdx++].slice(0, 180);
      const urls = buildMp3Urls(chunk, accent, replayNonce);
      let uIdx = 0;

      const tryUrl = () => {
        if (myMp3 !== mp3Run) return;
        stopActiveMp3();
        if (uIdx >= urls.length) {
          window.__v73AudioState = { ok: false, fallback: 'synth', text: chunk };
          speakViaBrowserSynth(chunk, accent, rate, () => {
            if (myMp3 === mp3Run) playNextPart();
          });
          return;
        }
        const url = urls[uIdx++];
        const targetRate = Math.min(1.18, Math.max(0.8, Number(rate) || 0.94));
        audio.volume = 0.95;

        let started = false;
        let failed = false;
        const failAndNext = (reason) => {
          if (failed || myMp3 !== mp3Run) return;
          failed = true;
          clearTimeout(stallTimer);
          window.__v73AudioState = { ok: false, reason, url };
          tryUrl();
        };

        // 4.0s stall guard: generous enough for mobile networks so valid Youdao MP3s aren't killed prematurely
        const stallTimer = setTimeout(() => {
          if (!started && myMp3 === mp3Run) failAndNext('stall');
        }, 4000);

        audio.onloadedmetadata = () => {
          if (myMp3 !== mp3Run) return;
          try {
            audio.preservesPitch = true;
            audio.mozPreservesPitch = true;
            audio.webkitPreservesPitch = true;
            audio.playbackRate = targetRate;
          } catch {}
        };
        audio.onplaying = () => {
          if (myMp3 !== mp3Run) { try { audio.pause(); } catch {} return; }
          started = true;
          clearTimeout(stallTimer);
          window.__v73AudioState = { ok: true, url };
        };
        audio.onended = () => {
          clearTimeout(stallTimer);
          if (myMp3 !== mp3Run) return;
          if (pIdx < parts.length) playNextPart();
          else if (typeof onDone === 'function') onDone();
        };
        audio.onerror = () => {
          failAndNext('error');
        };

        audio.src = url;

        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch((err) => {
            if (myMp3 !== mp3Run) return;
            failAndNext(err && err.name ? err.name : 'play-rejected');
          });
        }
      };
      tryUrl();
    };
    playNextPart();
  }

  function pickBestVoice(accent = 'en-GB') {
    const voices = loadVoices();
    if (!voices.length) return null;
    const langPrefix = accent.toLowerCase().slice(0, 5);
    const shortLang = accent.toLowerCase().slice(0, 2);
    const scoreVoice = (v) => {
      const name = (v.name || '').toLowerCase();
      const lang = (v.lang || '').toLowerCase();
      let s = 0;
      if (lang.startsWith(langPrefix)) s += 55;
      else if (lang.startsWith(shortLang)) s += 20;
      else return -200;
      if (/espeak|compact|robot|eloquence|fred|albert|whisper|zarvox|trinoids|bells|boing|bubbles|cellos|bad news|good news|wobble|superstar/.test(name)) s -= 120;
      if (IS_ANDROID_TABLET) {
        if (v.localService === true) s += 65;
        else s -= 35;
        if (/google|english|en-gb|en-us/.test(name)) s += 25;
      } else {
        if (/natural|neural|online \(natural\)/.test(name)) s += 70;
        if (/google uk english|google us english|google australian/.test(name)) s += 56;
        if (/enhanced|premium|siri|libby|ryan|sonia|aria|jenny|guy|daniel|samantha|karen|serena|martha|ava|allison|nicky/.test(name)) s += 46;
        if (v.localService === false) s += 8;
      }
      return s;
    };
    const ranked = [...voices].sort((a, b) => scoreVoice(b) - scoreVoice(a));
    return ranked[0] && scoreVoice(ranked[0]) > -50 ? ranked[0] : null;
  }

  const keepUtterances = [];
  function speakHD(text, accent = 'en-GB', rate = 0.92, onDone = null) {
    const clean = sanitizeTtsText(text);
    if (!clean) { if (onDone) onDone(); return; }
    if (navigator.onLine === false || getVoiceEngine() === 'device') {
      stopActiveMp3();
      speakViaBrowserSynth(clean, accent, rate, onDone);
    } else {
      playOnlineTtsMp3(clean, accent, rate, onDone);
    }
  }
  window.v52SpeakHD = speakHD;
  window.speakHD = speakHD;
  window.v52StopAudio = stopActiveMp3;
  window.v61PlayMp3Direct = playOnlineTtsMp3;

  // Mount 1-tap Voice Engine Switcher next to #deepSpeakSlowBtn so user can always test/switch voices
  function mountVoiceEngineBtn() {
    const slowBtn = document.getElementById('deepSpeakSlowBtn');
    if (!slowBtn || !slowBtn.parentNode || document.getElementById('v70-voice-eng-btn')) return;
    const btn = document.createElement('button');
    btn.id = 'v70-voice-eng-btn';
    btn.type = 'button';
    btn.className = 'px-2.5 py-1 rounded-lg surface-card text-xs font-semibold hover:opacity-85 transition whitespace-nowrap shrink-0';
    btn.style.whiteSpace = 'nowrap';
    btn.style.flexShrink = '0';
    const labels = { studio: '🎙️ Studio', google: '🌐 Google', device: '📱 Máy' };
    const sync = () => { btn.textContent = labels[getVoiceEngine()]; btn.title = 'Đổi nguồn giọng đọc nếu giọng hiện tại không hợp tai'; };
    sync();
    btn.onclick = () => {
      const order = ['studio', 'google', 'device'];
      const next = order[(order.indexOf(getVoiceEngine()) + 1) % order.length];
      localStorage.setItem(LS_VOICE_ENGINE, next);
      sync();
      speakHD(window.__activeDeepTarget || 'Voice ready', 'en-GB', 0.92);
    };
    slowBtn.parentNode.appendChild(btn);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(mountVoiceEngineBtn, 300));
  else setTimeout(mountVoiceEngineBtn, 300);

  /* ========================================================================
     2. CURATED HIGH-BAND IELTS PHRASE PACK (100% Rich Vietnamese Chunk Gloss)
     ======================================================================== */
  const IELTS_PHRASE_PACK = [
    {
      band: '8.0',
      topic: 'Environment',
      en: 'mitigate the adverse impacts of climate change',
      viFull: 'giảm thiểu những tác động bất lợi của biến đổi khí hậu',
      chunks: [
        { en: 'mitigate', vi: 'giảm thiểu, làm dịu bớt', pos: 'v. (C1)' },
        { en: 'the adverse impacts', vi: 'những tác động bất lợi/tiêu cực', pos: 'n.p (C1)' },
        { en: 'of climate change', vi: 'của biến đổi khí hậu', pos: 'prep.p' }
      ],
      tip: 'Thay cho "reduce bad effects" (Band 5.5) → ăn trọn điểm Lexical Resource Band 8.0.'
    },
    {
      band: '8.0',
      topic: 'Education',
      en: 'foster critical thinking and independent inquiry',
      viFull: 'nuôi dưỡng tư duy phản biện và khả năng tự tìm tòi độc lập',
      chunks: [
        { en: 'foster', vi: 'nuôi dưỡng, thúc đẩy phát triển', pos: 'v. (C1)' },
        { en: 'critical thinking', vi: 'tư duy phản biện', pos: 'colloc.' },
        { en: 'independent inquiry', vi: 'khả năng tự tìm tòi nghiên cứu độc lập', pos: 'n.p (C2)' }
      ],
      tip: 'Cụm tủ cực đắt giá cho IELTS Writing Task 2 chủ đề Giáo dục & AI.'
    },
    {
      band: '8.0',
      topic: 'Society',
      en: 'exacerbate socioeconomic disparities in urban areas',
      viFull: 'làm trầm trọng thêm sự chênh lệch kinh tế - xã hội ở khu vực đô thị',
      chunks: [
        { en: 'exacerbate', vi: 'làm trầm trọng thêm (vấn đề xấu)', pos: 'v. (C2)' },
        { en: 'socioeconomic disparities', vi: 'sự chênh lệch kinh tế - xã hội', pos: 'n.p (C2)' },
        { en: 'in urban areas', vi: 'tại các khu vực đô thị', pos: 'prep.p' }
      ],
      tip: 'Tránh dùng "make worse" — "exacerbate + disparities" là collocation chuẩn giám khảo.'
    },
    {
      band: '7.5',
      topic: 'Government',
      en: 'allocate substantial public funding to renewable infrastructure',
      viFull: 'phân bổ nguồn ngân sách công đáng kể cho hạ tầng năng lượng tái tạo',
      chunks: [
        { en: 'allocate ... to', vi: 'phân bổ (ngân sách/nguồn lực) cho', pos: 'v.+prep (C1)' },
        { en: 'substantial public funding', vi: 'nguồn ngân sách công đáng kể', pos: 'n.p (C1)' },
        { en: 'renewable infrastructure', vi: 'hạ tầng năng lượng tái tạo', pos: 'n.p' }
      ],
      tip: 'Dùng thay cho "spend a lot of government money on" để nâng từ Band 6.0 lên 7.5+.'
    },
    {
      band: '8.5',
      topic: 'Technology',
      en: 'pose an unprecedented threat to personal privacy',
      viFull: 'đặt ra mối đe dọa chưa từng có đối với quyền riêng tư cá nhân',
      chunks: [
        { en: 'pose a threat to', vi: 'đặt ra mối đe dọa đối với', pos: 'colloc. (C1)' },
        { en: 'unprecedented', vi: 'chưa từng có tiền lệ', pos: 'adj. (C2)' },
        { en: 'personal privacy', vi: 'quyền riêng tư cá nhân', pos: 'n.p' }
      ],
      tip: 'Chú ý giới từ bắt buộc: pose a threat TO (không dùng "for").'
    },
    {
      band: '8.0',
      topic: 'Health',
      en: 'a sedentary lifestyle is conducive to chronic illnesses',
      viFull: 'lối sống ít vận động dễ dẫn đến các căn bệnh mãn tính',
      chunks: [
        { en: 'a sedentary lifestyle', vi: 'lối sống ngồi nhiều, ít vận động', pos: 'colloc. (C1)' },
        { en: 'is conducive to', vi: 'tạo điều kiện / dễ dẫn đến', pos: 'adj.+prep (C2)' },
        { en: 'chronic illnesses', vi: 'các bệnh mãn tính lâu dài', pos: 'n.p (C1)' }
      ],
      tip: 'Cụm "conducive to + N/V-ing" giúp câu ngắn gọn nhưng đạt chuẩn học thuật C2.'
    },
    {
      band: '8.0',
      topic: 'Work & Economy',
      en: 'strike a sustainable balance between work and leisure',
      viFull: 'đạt được sự cân bằng bền vững giữa công việc và thời gian nghỉ ngơi',
      chunks: [
        { en: 'strike a balance', vi: 'tìm ra / đạt được sự cân bằng', pos: 'colloc. (C1)' },
        { en: 'sustainable', vi: 'bền vững, duy trì được lâu dài', pos: 'adj. (C1)' },
        { en: 'between work and leisure', vi: 'giữa công việc và giải trí/nghỉ ngơi', pos: 'prep.p' }
      ],
      tip: 'Dùng tốt cho cả Speaking Part 1–3 lẫn Writing Task 2.'
    },
    {
      band: '8.5',
      topic: 'Policy',
      en: 'enforce stringent regulations to curb carbon emissions',
      viFull: 'thực thi các quy định nghiêm ngặt nhằm kiềm chế lượng khí thải carbon',
      chunks: [
        { en: 'enforce stringent regulations', vi: 'thực thi các quy định nghiêm ngặt', pos: 'colloc. (C2)' },
        { en: 'to curb', vi: 'nhằm kiềm chế, hạn chế lại', pos: 'v. (C1)' },
        { en: 'carbon emissions', vi: 'lượng khí thải carbon', pos: 'n.p' }
      ],
      tip: 'Cặp động từ "enforce" (thực thi luật) + "curb" (kiềm chế) cực tự nhiên trong IELTS.'
    },
    {
      band: '8.0',
      topic: 'Task 1 Data',
      en: 'experienced a pronounced upward trajectory throughout the period',
      viFull: 'ghi nhận một xu hướng tăng rõ rệt xuyên suốt giai đoạn',
      chunks: [
        { en: 'experienced', vi: 'trải qua / ghi nhận (số liệu)', pos: 'v. (Task 1)' },
        { en: 'a pronounced upward trajectory', vi: 'một quỹ đạo / xu hướng tăng rõ rệt', pos: 'n.p (C2)' },
        { en: 'throughout the period', vi: 'xuyên suốt cả giai đoạn', pos: 'prep.p' }
      ],
      tip: 'Thay cho "increased a lot during the time" trong IELTS Writing Task 1.'
    },
    {
      band: '8.0',
      topic: 'Culture',
      en: 'preserve cultural heritage in the face of globalization',
      viFull: 'gìn giữ di sản văn hóa trước làn sóng toàn cầu hóa',
      chunks: [
        { en: 'preserve cultural heritage', vi: 'bảo tồn di sản văn hóa', pos: 'colloc. (C1)' },
        { en: 'in the face of', vi: 'khi đối mặt với / trước làn sóng', pos: 'prep.p (C1)' },
        { en: 'globalization', vi: 'quá trình toàn cầu hóa', pos: 'n.' }
      ],
      tip: 'Cụm "in the face of + N" tạo sắc thái trang trọng rất tốt cho câu mở/kết đoạn.'
    }
  ];

  // Common academic phrase gloss lookup for auto-breaking any sentence in Deep Typing
  const COMMON_CHUNKS_VI = {
    'in order to': { vi: 'để mà / nhằm mục đích', pos: 'conj.p' },
    'as a result': { vi: 'kết quả là / do đó', pos: 'discourse' },
    'on the other hand': { vi: 'mặt khác (tương phản)', pos: 'discourse' },
    'for instance': { vi: 'ví dụ như là', pos: 'discourse' },
    'for example': { vi: 'chẳng hạn như', pos: 'discourse' },
    'in addition': { vi: 'thêm vào đó', pos: 'discourse' },
    'due to': { vi: 'bởi vì / do (nguyên nhân)', pos: 'prep.p' },
    'because of': { vi: 'bởi vì', pos: 'prep.p' },
    'play a vital role': { vi: 'đóng một vai trò thiết yếu', pos: 'colloc.' },
    'play a crucial role': { vi: 'đóng vai trò then chốt', pos: 'colloc.' },
    'have a significant impact': { vi: 'có tác động đáng kể', pos: 'colloc.' },
    'climate change': { vi: 'biến đổi khí hậu', pos: 'n.p' },
    'public transport': { vi: 'giao thông công cộng', pos: 'n.p' },
    'quality of life': { vi: 'chất lượng cuộc sống', pos: 'n.p' },
    'mental health': { vi: 'sức khỏe tinh thần', pos: 'n.p' },
    'economic growth': { vi: 'tăng trưởng kinh tế', pos: 'n.p' },
    'artificial intelligence': { vi: 'trí tuệ nhân tạo', pos: 'n.p' },
    'higher education': { vi: 'giáo dục đại học', pos: 'n.p' },
    'renewable energy': { vi: 'năng lượng tái tạo', pos: 'n.p' },
    'social media': { vi: 'mạng xã hội', pos: 'n.p' },
    'in the long run': { vi: 'về lâu về dài', pos: 'idiom' },
    'take into account': { vi: 'cân nhắc, tính đến', pos: 'colloc.' },
    'lead to': { vi: 'dẫn đến (hệ quả)', pos: 'v.+prep' },
    'contribute to': { vi: 'góp phần vào', pos: 'v.+prep' },
    'result in': { vi: 'gây ra / dẫn tới', pos: 'v.+prep' },
    'depend on': { vi: 'phụ thuộc vào', pos: 'v.+prep' },
    'focus on': { vi: 'tập trung vào', pos: 'v.+prep' }
  };

  function findVocabEntry(word) {
    const key = String(word || '').toLowerCase().replace(/^[^a-z]+|[^a-z'-]+$/g, '');
    if (!key) return null;
    const lists = [window.VOCAB_DATA, window.VOCAB, window.EXTENDED_VOCAB, window.CORE_VOCAB].filter(Array.isArray);
    for (const arr of lists) {
      const hit = arr.find((x) => x && x.word && String(x.word).toLowerCase() === key);
      if (hit) return hit;
    }
    return null;
  }

  function analyzeAnySentenceChunks(sentence, fallbackVi) {
    const raw = String(sentence || '').replace(/\s+/g, ' ').trim();
    if (!raw) return [];
    const low = raw.toLowerCase();

    // Exact match in curated IELTS pack first
    const exact = IELTS_PHRASE_PACK.find((p) => p.en.toLowerCase() === low);
    if (exact) return exact.chunks;

    const results = [];
    // 1. Check known multi-word phrases inside the sentence
    Object.keys(COMMON_CHUNKS_VI).forEach((phrase) => {
      if (low.includes(phrase)) {
        results.push({ en: phrase, vi: COMMON_CHUNKS_VI[phrase].vi, pos: COMMON_CHUNKS_VI[phrase].pos });
      }
    });

    // 2. Extract key content words from the lexicon (skip short function words)
    const STOP = new Set(['the', 'and', 'for', 'that', 'this', 'with', 'from', 'are', 'was', 'were', 'has', 'have', 'had', 'been', 'will', 'can', 'not', 'but', 'you', 'your', 'they', 'their', 'his', 'her', 'its', 'our', 'into', 'than', 'more', 'most', 'very', 'some', 'many', 'much']);
    const words = raw.split(/\s+/);
    const seen = new Set(results.map((r) => r.en.toLowerCase()));
    for (const w of words) {
      const clean = w.replace(/^[^a-zA-Z]+|[^a-zA-Z'-]+$/g, '');
      const lw = clean.toLowerCase();
      if (lw.length < 3 || STOP.has(lw) || seen.has(lw)) continue;
      const entry = findVocabEntry(lw);
      if (entry && (entry.meaning || entry.vi)) {
        seen.add(lw);
        results.push({
          en: clean,
          vi: entry.meaning || entry.vi,
          pos: entry.pos || entry.type || 'lexis'
        });
      }
      if (results.length >= 6) break;
    }

    if (!results.length && fallbackVi) {
      results.push({ en: raw, vi: fallbackVi, pos: 'cụm câu' });
    }
    return results;
  }

  /* ========================================================================
     3. MOUNT GRAND AIO 3D EDITORIAL HERO ON #tab-dashboard
     ======================================================================== */
  function mountGrandDashboardHero() {
    const dash = document.getElementById('tab-dashboard');
    if (!dash || document.getElementById('v52-grand-hero')) return;

    // Remove older v51 strip if somehow present
    const oldStrip = document.getElementById('v51-aio-journey');
    if (oldStrip) oldStrip.remove();

    const hero = document.createElement('section');
    hero.id = 'v52-grand-hero';
    hero.setAttribute('aria-label', 'AIO English Grand Editorial Hero');
    hero.innerHTML = `
      <div class="v52-hero-top">
        <div class="v52-hero-crest">
          <div class="v52-ring-wrap" aria-hidden="true">
            <svg viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="33" fill="none" stroke="rgba(14,90,84,0.16)" stroke-width="6.5" />
              <circle cx="40" cy="40" r="33" fill="none" stroke="url(#v52RingGrad)" stroke-width="6.5" stroke-linecap="round" stroke-dasharray="207.3" stroke-dashoffset="42" />
              <defs>
                <linearGradient id="v52RingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#0E5A54" />
                  <stop offset="55%" stop-color="#14B8A6" />
                  <stop offset="100%" stop-color="#D99426" />
                </linearGradient>
              </defs>
            </svg>
            <div class="v52-ring-center">
              <span class="v52-ring-band">8.0</span>
              <span class="v52-ring-sub">IELTS</span>
            </div>
          </div>
          <div>
            <span class="v51-j-badge">✨ LUCAS BAND 8.0 · AIO EDITORIAL EDITION v52</span>
            <h2 style="font-family:'Fraunces',Georgia,serif;font-size:clamp(1.2rem,2.4vw,1.55rem);font-weight:800;margin:6px 0 3px;line-height:1.2">
              Không gian học IELTS sâu, mượt &amp; chuẩn phòng thi
            </h2>
            <p style="font-size:12.5px;color:var(--text-secondary);max-width:580px;line-height:1.45">
              Nền giấy ấm chống mỏi mắt · Gõ cụm từ có nghĩa tiếng Việt từng cụm + Giọng đọc HD tự nhiên · 12 nhóm Từ loại chuyên sâu · 4 kỹ năng bám sát đề thi thật.
            </p>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <button type="button" class="v52-vbtn pri" data-v52-nav="vocab" data-v52-deep="1" style="padding:9px 15px;font-size:12.5px">⌨️ Gõ Cụm Sâu (HD Voice)</button>
          <button type="button" class="v52-vbtn" data-v52-nav="grammar" style="padding:9px 14px;font-size:12.5px">🧩 12 Nhóm Từ Loại</button>
        </div>
      </div>

      <div class="v52-journey-grid">
        <button type="button" class="v52-jcard" data-v52-nav="vocab" data-v52-deep="1">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <span class="v52-jcard-icon" style="background:rgba(14,90,84,0.14);color:#0E5A54">⌨️</span>
            <span class="v51-keycap">HD Voice</span>
          </div>
          <div>
            <div style="font-size:13.5px;font-weight:800">Gõ Cụm &amp; Câu Sâu</div>
            <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px">Nghĩa tiếng Việt từng cụm + nghe giọng tự nhiên</div>
          </div>
        </button>

        <button type="button" class="v52-jcard" data-v52-nav="listening">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <span class="v52-jcard-icon" style="background:rgba(37,99,235,0.13);color:#2563EB">🎧</span>
            <span class="v51-keycap">Bẫy Nghe</span>
          </div>
          <div>
            <div style="font-size:13.5px;font-weight:800">Listening Distractor</div>
            <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px">Luyện bắt bẫy tự sửa lời chuẩn Part 1–4</div>
          </div>
        </button>

        <button type="button" class="v52-jcard" data-v52-nav="reading">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <span class="v52-jcard-icon" style="background:rgba(21,128,61,0.13);color:#15803D">📖</span>
            <span class="v51-keycap">T/F/NG</span>
          </div>
          <div>
            <div style="font-size:13.5px;font-weight:800">Reading Paraphrase</div>
            <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px">Ma trận từ đồng nghĩa &amp; chạm đúp tra từ</div>
          </div>
        </button>

        <button type="button" class="v52-jcard" data-v52-nav="writing">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <span class="v52-jcard-icon" style="background:rgba(199,107,42,0.15);color:#C76B2A">✍️</span>
            <span class="v51-keycap">Band 8.0</span>
          </div>
          <div>
            <div style="font-size:13.5px;font-weight:800">Writing &amp; Speaking</div>
            <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px">Khung PEEL, số liệu Task 1 &amp; Idioms Part 1–3</div>
          </div>
        </button>
      </div>
    `;

    dash.insertBefore(hero, dash.firstChild);

    hero.querySelectorAll('[data-v52-nav]').forEach((btn) => {
      btn.onclick = () => {
        const tab = btn.dataset.v52Nav;
        const openDeep = btn.dataset.v52Deep === '1';
        const navBtn = document.querySelector(`[data-tab="${tab}"]`);
        const runNav = () => {
          if (navBtn) navBtn.click();
          if (openDeep) {
            setTimeout(() => {
              const deepBtn = document.querySelector('[data-vmode="deep"], #vocabModeDeepBtn');
              if (deepBtn) deepBtn.click();
            }, 60);
          }
        };
        if (document.startViewTransition) document.startViewTransition(runNav);
        else runNav();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    });
  }

  /* ========================================================================
     4. UPGRADE DEEP TYPING: PHRASE VIETNAMESE GLOSS + HD VOICE + PACK
     ======================================================================== */
  function mountDeepTypingUpgrade() {
    const deepView = document.getElementById('vocab-deep-view');
    const previewEl = document.getElementById('deepModelPreview');
    const meaningEl = document.getElementById('deepMeaningVi');
    const inputEl = document.getElementById('deepTypingInput');
    if (!deepView || !previewEl || document.getElementById('v52-deep-phrase-card')) return;

    const card = document.createElement('div');
    card.id = 'v52-deep-phrase-card';

    // Insert directly after the preview box container
    const metaBox = previewEl.parentElement;
    if (metaBox && metaBox.parentElement) {
      metaBox.parentElement.insertBefore(card, metaBox.nextSibling);
    } else {
      deepView.appendChild(card);
    }

    let currentAccent = 'en-GB';
    let packIdx = 0;
    let packMode = false;

    const getCurrentText = () => {
      if (packMode) return IELTS_PHRASE_PACK[packIdx].en;
      const realTarget = String(window.__activeDeepTarget || '').trim();
      if (realTarget) return realTarget;
      const fallback = (previewEl.textContent || '').replace(/[•_]+/g, ' ').replace(/\s+/g, ' ').trim();
      if (/đang ẩn|🔒|bắt đầu gõ/i.test(fallback)) return '';
      return fallback;
    };

    const renderPhraseCard = () => {
      const activeText = getCurrentText();
      const activePack = packMode ? IELTS_PHRASE_PACK[packIdx] : null;
      const chunks = activePack
        ? activePack.chunks
        : analyzeAnySentenceChunks(activeText, meaningEl ? meaningEl.textContent : '');
      const fullVi = activePack
        ? activePack.viFull
        : (meaningEl && meaningEl.textContent && !/Nghĩa tiếng Việt\.\.\./.test(meaningEl.textContent)
            ? meaningEl.textContent.trim()
            : 'Bấm vào từng cụm bên dưới để nghe phát âm HD & xem nghĩa chi tiết.');

      card.innerHTML = `
        <div class="v52-voice-bar">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <span style="font-size:11px;font-weight:800;color:var(--accent)">🎙️ GIỌNG ĐỌC HD TỰ NHIÊN &amp; NGHĨA TỪNG CỤM</span>
            ${activePack ? `<span class="v51-keycap" style="font-size:10px">Band ${activePack.band} · ${activePack.topic}</span>` : ''}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:5px">
            <button type="button" class="v52-vbtn pri" id="v52-hd-play">🔊 Nghe cả cụm (${currentAccent === 'en-GB' ? 'UK' : currentAccent === 'en-AU' ? 'AU' : 'US'})</button>
            <button type="button" class="v52-vbtn" id="v52-hd-slow">🐢 Chậm rõ 0.72x</button>
            <button type="button" class="v52-vbtn" id="v52-hd-accent">🌍 Đổi giọng</button>
            <button type="button" class="v52-vbtn" id="v52-pack-toggle" style="border-color:var(--terra,#C76B2A);color:var(--terra,#C76B2A)">
              ${packMode ? '↩ Về kho từ gốc' : '✨ Gõ Cụm Band 8.0 (10 cụm tủ)'}
            </button>
          </div>
        </div>

        ${packMode ? `
          <div style="padding:10px 12px;border-radius:12px;background:var(--surface-card);border:1px solid var(--border-strong);margin-bottom:8px">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
              <div style="font-family:'JetBrains Mono',monospace;font-size:14px;font-weight:700;color:var(--accent)">${esc(activePack.en)}</div>
              <div style="display:flex;gap:5px">
                <button type="button" class="v52-vbtn" id="v52-pack-prev">← Cụm trước</button>
                <button type="button" class="v52-vbtn pri" id="v52-pack-next">Cụm sau (${packIdx + 1}/${IELTS_PHRASE_PACK.length}) →</button>
              </div>
            </div>
            <div style="font-size:12px;color:var(--text-secondary);margin-top:4px">💡 <strong>Mẹo giám khảo:</strong> ${esc(activePack.tip)}</div>
          </div>
        ` : ''}

        <div style="font-size:12.5px;line-height:1.48;margin-bottom:6px">
          <strong>🇻🇳 Nghĩa cả cụm / câu:</strong> <span style="color:var(--text-primary)">${esc(fullVi)}</span>
        </div>

        <div class="v52-chunk-list">
          ${chunks.map((c, i) => `
            <button type="button" class="v52-chunk-item" data-v52-chunk="${i}" title="Bấm để nghe riêng cụm này bằng giọng HD">
              <div class="v52-chunk-en">
                <span>${esc(c.en)}</span>
                <span style="font-size:12px;opacity:.75">🔊</span>
              </div>
              <div class="v52-chunk-vi">${esc(c.vi)}</div>
              <span class="v52-chunk-pos">${esc(c.pos)}</span>
            </button>
          `).join('')}
        </div>
      `;

      card.querySelector('#v52-hd-play').onclick = () => speakHD(activeText, currentAccent, 0.92);
      card.querySelector('#v52-hd-slow').onclick = () => speakHD(activeText, currentAccent, 0.72);
      card.querySelector('#v52-hd-accent').onclick = () => {
        const order = ['en-GB', 'en-AU', 'en-US'];
        currentAccent = order[(order.indexOf(currentAccent) + 1) % order.length];
        renderPhraseCard();
        speakHD(activeText, currentAccent, 0.92);
      };
      card.querySelector('#v52-pack-toggle').onclick = () => {
        packMode = !packMode;
        if (packMode && inputEl) {
          inputEl.value = '';
          inputEl.placeholder = `Gõ lại cụm Band 8.0: "${IELTS_PHRASE_PACK[packIdx].en}"...`;
          inputEl.focus();
          speakHD(IELTS_PHRASE_PACK[packIdx].en, currentAccent, 0.9);
        }
        renderPhraseCard();
      };
      if (packMode) {
        card.querySelector('#v52-pack-prev').onclick = () => {
          packIdx = (packIdx - 1 + IELTS_PHRASE_PACK.length) % IELTS_PHRASE_PACK.length;
          if (inputEl) { inputEl.value = ''; inputEl.focus(); }
          renderPhraseCard();
          speakHD(IELTS_PHRASE_PACK[packIdx].en, currentAccent, 0.9);
        };
        card.querySelector('#v52-pack-next').onclick = () => {
          packIdx = (packIdx + 1) % IELTS_PHRASE_PACK.length;
          if (inputEl) { inputEl.value = ''; inputEl.focus(); }
          renderPhraseCard();
          speakHD(IELTS_PHRASE_PACK[packIdx].en, currentAccent, 0.9);
        };
      }
      card.querySelectorAll('.v52-chunk-item').forEach((b) => {
        b.onclick = () => {
          const item = chunks[Number(b.dataset.v52Chunk)];
          if (item) speakHD(item.en, currentAccent, 0.86);
        };
      });
    };

    // Upgrade existing UK / US / Slow buttons to use HD Natural Voice
    const ukBtn = document.getElementById('deepSpeakUkBtn');
    const usBtn = document.getElementById('deepSpeakUsBtn');
    const slowBtn = document.getElementById('deepSpeakSlowBtn');
    if (ukBtn) ukBtn.addEventListener('click', (e) => { e.stopImmediatePropagation(); speakHD(getCurrentText(), 'en-GB', 0.92); }, true);
    if (usBtn) usBtn.addEventListener('click', (e) => { e.stopImmediatePropagation(); speakHD(getCurrentText(), 'en-US', 0.92); }, true);
    if (slowBtn) slowBtn.addEventListener('click', (e) => { e.stopImmediatePropagation(); speakHD(getCurrentText(), currentAccent, 0.72); }, true);

    // Auto-sync whenever the word/phrase changes in Deep Typing
    const obs = new MutationObserver(() => { if (!packMode) renderPhraseCard(); });
    obs.observe(previewEl, { childList: true, characterData: true, subtree: true });
    if (meaningEl) obs.observe(meaningEl, { childList: true, characterData: true, subtree: true });

    renderPhraseCard();
  }

  /* ========================================================================
     5. EXPANDED 12-CATEGORY POS & WORD-FAMILY VAULT (Mounted in #tab-grammar)
     ======================================================================== */
  const POS_CATEGORIES = [
    {
      id: 'nom',
      label: '1. Danh từ hóa (Nominalization)',
      desc: 'Biến động từ/tính từ thành cụm danh từ học thuật — bí quyết nhảy vọt từ Band 6.5 lên 8.0+.',
      items: [
        { en: 'rapid urbanization', vi: 'quá trình đô thị hóa nhanh chóng (thay cho: cities grow fast)', ex: 'Rapid urbanization has strained public infrastructure.' },
        { en: 'environmental degradation', vi: 'sự suy thoái môi trường (thay cho: environment gets worse)', ex: 'Industrial waste accelerates environmental degradation.' },
        { en: 'technological proliferation', vi: 'sự lan rộng mạnh mẽ của công nghệ', ex: 'Technological proliferation has reshaped modern workplaces.' },
        { en: 'the allocation of resources', vi: 'việc phân bổ nguồn lực', ex: 'Equitable allocation of resources reduces regional inequality.' }
      ]
    },
    {
      id: 'verbs',
      label: '2. Động từ Học thuật & Nhân quả',
      desc: 'Nhóm động từ chính xác thay cho "make / get / do / have" trong Writing & Speaking.',
      items: [
        { en: 'ameliorate / alleviate', vi: 'cải thiện / làm dịu nhẹ vấn đề khó khăn', ex: 'Targeted subsidies can alleviate poverty among rural families.' },
        { en: 'exacerbate / aggravate', vi: 'làm trầm trọng thêm tình hình xấu', ex: 'Unregulated tourism may exacerbate housing shortages.' },
        { en: 'trigger / precipitate', vi: 'châm ngòi / dẫn đến đột ngột', ex: 'Rising fuel costs can trigger inflation across supply chains.' },
        { en: 'corroborate / substantiate', vi: 'củng cố / chứng minh bằng bằng chứng', ex: 'Recent census data corroborates this demographic shift.' }
      ]
    },
    {
      id: 'adj',
      label: '3. Tính từ Học thuật & Phân từ (-ed/-ing)',
      desc: 'Tính từ sắc nét giúp miêu tả mức độ chính xác (tránh lạm dụng "good / bad / big / important").',
      items: [
        { en: 'indispensable / pivotal', vi: 'không thể thiếu / mang tính then chốt', ex: 'Early childhood literacy plays a pivotal role in lifelong learning.' },
        { en: 'detrimental / deleterious', vi: 'gây hại nghiêm trọng (đi với giới từ TO)', ex: 'Prolonged screen exposure is detrimental to adolescent sleep.' },
        { en: 'ubiquitous / pervasive', vi: 'phổ biến khắp nơi, hiện diện mọi lúc', ex: 'Smartphones have become ubiquitous in contemporary classrooms.' },
        { en: 'compelling / persuasive', vi: 'thuyết phục mạnh mẽ (phân từ hiện tại -ing)', ex: 'There is compelling evidence linking diet to longevity.' }
      ]
    },
    {
      id: 'adv',
      label: '4. Trạng từ Rào đón (Hedging Adverbs)',
      desc: 'Giảm tính cực đoan ("always/never"), thể hiện tư duy học thuật khách quan chuẩn Band 8.0.',
      items: [
        { en: 'arguably', vi: 'có thể lập luận rằng / khá chắc chắn rằng', ex: 'Education is arguably the most reliable engine of social mobility.' },
        { en: 'predominantly', vi: 'chủ yếu là / phần lớn là', ex: 'The workforce in this sector is predominantly female.' },
        { en: 'disproportionately', vi: 'một cách không cân xứng / chênh lệch quá mức', ex: 'Inflation disproportionately affects low-income households.' },
        { en: 'marginally', vi: 'chỉ ở mức nhẹ / không đáng kể (cực tốt cho Task 1)', ex: 'Unemployment declined marginally from 5.2% to 5.0%.' }
      ]
    },
    {
      id: 'prep',
      label: '5. Giới từ Phụ thuộc (Dependent Prepositions)',
      desc: 'Lỗi mất điểm nhiều nhất của thí sinh Việt Nam — học trọn cụm Tính từ/Động từ + Giới từ bắt buộc.',
      items: [
        { en: 'conducive TO', vi: 'có lợi cho / tạo điều kiện cho', ex: 'A quiet study environment is conducive to deep concentration.' },
        { en: 'susceptible / vulnerable TO', vi: 'dễ bị tổn thương / dễ mắc phải', ex: 'Coastal megacities are highly vulnerable to rising sea levels.' },
        { en: 'attributed TO', vi: 'được quy cho (nguyên nhân là)', ex: 'The sharp drop in sales was attributed to shifting consumer habits.' },
        { en: 'commensurate WITH', vi: 'tương xứng với', ex: 'Salaries should be commensurate with teachers’ workload.' }
      ]
    },
    {
      id: 'disc',
      label: '6. Từ nối & Liên từ Cấp cao (Cohesion)',
      desc: 'Nâng điểm Coherence & Cohesion lên Band 8.0 mà không bị máy móc như "Firstly / Secondly".',
      items: [
        { en: 'Notwithstanding + N', vi: 'Mặc dù / Bất chấp (trang trọng hơn Despite)', ex: 'Notwithstanding these drawbacks, remote work boosts flexibility.' },
        { en: 'Whereas / While', vi: 'Trong khi đó (so sánh tương phản 2 vế)', ex: 'Whereas urban youth favor startups, older workers prefer stability.' },
        { en: 'Provided that', vi: 'Miễn là / Với điều kiện rằng', ex: 'AI tutors are effective, provided that human teachers oversee progress.' },
        { en: 'Consequently / Hence', vi: 'Do đó / Hệ quả là', ex: 'Public transit was expanded; consequently, congestion eased.' }
      ]
    },
    {
      id: 'quant',
      label: '7. Lượng từ & Từ hạn định (Task 1 Precision)',
      desc: 'Miêu tả tỷ lệ, phần trăm chính xác tuyệt đối trong IELTS Writing Task 1.',
      items: [
        { en: 'a negligible proportion of', vi: 'một tỷ lệ không đáng kể (dưới 5%)', ex: 'Only a negligible proportion of energy came from geothermal sources.' },
        { en: 'the overwhelming majority of', vi: 'đại đa số áp đảo (trên 80%)', ex: 'The overwhelming majority of respondents supported green taxes.' },
        { en: 'roughly a twofold increase', vi: 'mức tăng xấp xỉ gấp đôi', ex: 'Solar capacity saw roughly a twofold increase between 2015 and 2020.' },
        { en: 'a marginal minority of', vi: 'một nhóm thiểu số rất nhỏ', ex: 'A marginal minority of commuters still relied on bicycles.' }
      ]
    },
    {
      id: 'wf',
      label: '8. Bảng Gia đình từ 4 Dạng (N · V · Adj · Adv)',
      desc: 'Chuyển đổi linh hoạt 4 loại từ để Paraphrase câu hỏi IELTS cực nhanh không lặp từ.',
      table: [
        { n: 'sustainability (sự bền vững)', v: 'sustain (duy trì)', adj: 'sustainable (bền vững)', adv: 'sustainably (một cách bền vững)' },
        { n: 'proliferation (sự nhân rộng)', v: 'proliferate (tăng nhanh)', adj: 'prolific (dồi dào)', adv: 'prolifically (một cách dồi dào)' },
        { n: 'deterioration (sự suy giảm)', v: 'deteriorate (xấu đi)', adj: 'deteriorating (đang xấu đi)', adv: 'markedly worse (tệ rõ rệt)' },
        { n: 'implementation (sự thực thi)', v: 'implement (triển khai)', adj: 'implementable (khả thi)', adv: 'effectively (hiệu quả)' },
        { n: 'disparity (sự chênh lệch)', v: 'diverge (phân hóa)', adj: 'disparate (khác biệt lớn)', adv: 'disproportionately (không cân xứng)' },
        { n: 'innovation (sự đổi mới)', v: 'innovate (đổi mới)', adj: 'innovative (sáng tạo)', adv: 'innovatively (đầy sáng tạo)' }
      ]
    }
  ];

  function mountPosVault() {
    const gramTab = document.getElementById('tab-grammar');
    if (!gramTab || document.getElementById('v52-pos-vault')) return;

    const box = document.createElement('section');
    box.id = 'v52-pos-vault';
    box.className = 'v52-studio-box';
    gramTab.insertBefore(box, gramTab.firstChild);

    let activeId = POS_CATEGORIES[0].id;
    const render = () => {
      const cat = POS_CATEGORIES.find((c) => c.id === activeId) || POS_CATEGORIES[0];
      box.innerHTML = `
        <div class="v52-studio-hdr">
          <div>
            <span class="v51-j-badge">🧩 KHO TỪ LOẠI CHUYÊN SÂU IELTS BAND 7.5–8.5+</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin-top:5px">
              Hệ thống Từ loại, Collocations &amp; Gia đình từ Học thuật
            </h3>
          </div>
          <span class="v51-keycap">${POS_CATEGORIES.length} Nhóm cốt lõi</span>
        </div>

        <div class="v52-pill-tabs">
          ${POS_CATEGORIES.map((c) => `<button type="button" class="v52-pill-tab ${c.id === activeId ? 'active' : ''}" data-pos-cat="${c.id}">${esc(c.label)}</button>`).join('')}
        </div>

        <p style="font-size:12.5px;color:var(--text-secondary);margin-bottom:12px">💡 ${esc(cat.desc)}</p>

        ${cat.table ? `
          <div style="overflow-x:auto">
            <table class="v52-wf-table">
              <thead><tr><th>Danh từ (Noun)</th><th>Động từ (Verb)</th><th>Tính từ (Adj)</th><th>Trạng từ (Adv)</th></tr></thead>
              <tbody>
                ${cat.table.map((row) => `
                  <tr>
                    <td><button type="button" class="v52-vbtn" data-say="${esc(row.n.split(' (')[0])}" style="border:none;box-shadow:none;padding:2px 4px;background:transparent">🔊 ${esc(row.n)}</button></td>
                    <td><button type="button" class="v52-vbtn" data-say="${esc(row.v.split(' (')[0])}" style="border:none;box-shadow:none;padding:2px 4px;background:transparent">🔊 ${esc(row.v)}</button></td>
                    <td><button type="button" class="v52-vbtn" data-say="${esc(row.adj.split(' (')[0])}" style="border:none;box-shadow:none;padding:2px 4px;background:transparent">🔊 ${esc(row.adj)}</button></td>
                    <td><button type="button" class="v52-vbtn" data-say="${esc(row.adv.split(' (')[0])}" style="border:none;box-shadow:none;padding:2px 4px;background:transparent">🔊 ${esc(row.adv)}</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : `
          <div class="v52-card-grid">
            ${cat.items.map((it) => `
              <div class="v52-mini-card">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                  <strong style="color:var(--accent);font-size:13.5px">${esc(it.en)}</strong>
                  <button type="button" class="v52-vbtn" data-say="${esc(it.en + '. ' + it.ex)}" title="Nghe cụm và câu mẫu HD">🔊 HD</button>
                </div>
                <div style="font-size:12px;margin-top:4px;font-weight:600">🇻🇳 ${esc(it.vi)}</div>
                <div style="font-size:11.5px;color:var(--text-secondary);margin-top:5px;font-style:italic">“${esc(it.ex)}”</div>
              </div>
            `).join('')}
          </div>
        `}
      `;

      box.querySelectorAll('[data-pos-cat]').forEach((b) => {
        b.onclick = () => { activeId = b.dataset.posCat; render(); };
      });
      box.querySelectorAll('[data-say]').forEach((b) => {
        b.onclick = () => speakHD(b.dataset.say, 'en-GB', 0.9);
      });
    };

    render();
  }

  /* ========================================================================
     6. 4-SKILL AUTHENTIC IELTS EXAM MASTERY STUDIOS
     ======================================================================== */
  function mountSkillMasteryPanels() {
    // A. LISTENING: Distractor Trap Lab
    const listenTab = document.getElementById('tab-listening');
    if (listenTab && !document.getElementById('v52-listen-traps')) {
      const traps = [
        {
          part: 'Part 1 · Đổi giá tiền',
          audio: 'The standard membership used to be forty-five pounds a month, oh wait — since April it went up to fifty-two pounds, though students only pay thirty-eight.',
          trap: 'Bẫy 3 con số: £45 (giá cũ) → £52 (giá người lớn) → Đáp án sinh viên: £38.',
          vi: 'Gói tiêu chuẩn trước đây là 45 bảng, khoan — từ tháng 4 tăng lên 52 bảng, nhưng sinh viên chỉ trả 38 bảng.'
        },
        {
          part: 'Part 2 · Sửa địa điểm',
          audio: 'We originally planned to hold the orientation in the Main Hall, actually no, they are repainting it, so please head to the West Wing Lecture Room instead.',
          trap: 'Từ khóa lật kèo: "originally planned ... actually no ... instead" → Đáp án: West Wing Lecture Room.',
          vi: 'Ban đầu định tổ chức ở Sảnh Chính, à không, họ đang sơn lại, nên hãy sang Phòng Giảng đường Cánh Tây.'
        },
        {
          part: 'Part 3 · Đồng ý nửa vời',
          audio: 'Student A: I thought the survey sample was too small. Student B: True, a hundred people sounds modest, yet the demographic diversity made the findings surprisingly reliable.',
          trap: 'Bẫy "True, ... yet ..." — thí sinh B thừa nhận nhỏ nhưng kết luận là đáng tin cậy (reliable).',
          vi: 'Đúng là 100 người nghe có vẻ ít, nhưng sự đa dạng nhân khẩu học giúp kết quả đáng tin cậy bất ngờ.'
        }
      ];
      const el = document.createElement('section');
      el.id = 'v52-listen-traps';
      el.className = 'v52-studio-box';
      el.innerHTML = `
        <div class="v52-studio-hdr">
          <div>
            <span class="v51-j-badge">🎧 LISTENING REAL-EXAM · BẪY TỰ SỬA LỜI (DISTRACTORS)</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:16.5px;font-weight:800;margin-top:5px">Phòng luyện bắt bẫy đề thi IELTS thật (Giọng HD)</h3>
          </div>
        </div>
        <div class="v52-card-grid">
          ${traps.map((t, i) => `
            <div class="v52-mini-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <span class="v51-keycap">${esc(t.part)}</span>
                <button type="button" class="v52-vbtn pri" data-lsay="${i}">🔊 Nghe HD</button>
              </div>
              <p style="font-size:12px;margin-top:8px;line-height:1.45">“${esc(t.audio)}”</p>
              <div style="font-size:11.5px;color:var(--text-secondary);margin-top:5px">🇻🇳 ${esc(t.vi)}</div>
              <div style="font-size:11.5px;color:var(--accent);font-weight:700;margin-top:6px">🎯 ${esc(t.trap)}</div>
            </div>
          `).join('')}
        </div>
      `;
      listenTab.appendChild(el);
      el.querySelectorAll('[data-lsay]').forEach((b) => {
        b.onclick = () => speakHD(traps[Number(b.dataset.lsay)].audio, 'en-GB', 0.92);
      });
    }

    // B. READING: T/F/NG & Paraphrase Decoder
    const readTab = document.getElementById('tab-reading');
    if (readTab && !document.getElementById('v52-read-paraphrase')) {
      const pairs = [
        { q: 'The project was abandoned due to lack of funds.', text: 'Construction was halted indefinitely after municipal budgets were slashed.', ans: 'TRUE', vi: 'abandoned = halted indefinitely (dừng vô thời hạn); lack of funds = budgets were slashed (cắt ngân sách).' },
        { q: 'All local residents opposed the new railway line.', text: 'While several neighbourhood groups protested, commuters welcomed the faster link.', ans: 'FALSE', vi: 'Bẫy từ tuyệt đối "All" — bài đọc nói người đi làm ủng hộ (mâu thuẫn trực tiếp → FALSE).' },
        { q: 'The architect won an international award for the bridge.', text: 'The bridge quickly became the city’s most photographed landmark.', ans: 'NOT GIVEN', vi: 'Bài chỉ nói công trình được chụp ảnh nhiều nhất, KHÔNG hề nhắc có đoạt giải thưởng quốc tế hay không.' }
      ];
      const el = document.createElement('section');
      el.id = 'v52-read-paraphrase';
      el.className = 'v52-studio-box';
      el.innerHTML = `
        <div class="v52-studio-hdr">
          <div>
            <span class="v51-j-badge">📖 READING REAL-EXAM · GIẢI MÃ T/F/NG &amp; PARAPHRASE</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:16.5px;font-weight:800;margin-top:5px">Phân biệt chuẩn xác TRUE · FALSE · NOT GIVEN</h3>
          </div>
        </div>
        <div class="v52-card-grid">
          ${pairs.map((p) => `
            <div class="v52-mini-card">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <span class="v51-keycap" style="color:${p.ans === 'TRUE' ? '#15803D' : p.ans === 'FALSE' ? '#B91C1C' : '#A16207'}">${p.ans}</span>
                <button type="button" class="v52-vbtn" data-rsay="${esc(p.text)}">🔊 Nghe câu gốc</button>
              </div>
              <div style="font-size:12px;margin-top:7px"><strong>Đề hỏi:</strong> ${esc(p.q)}</div>
              <div style="font-size:12px;margin-top:4px;color:var(--text-secondary)"><strong>Bài đọc:</strong> ${esc(p.text)}</div>
              <div style="font-size:11.5px;color:var(--accent);font-weight:600;margin-top:6px">💡 ${esc(p.vi)}</div>
            </div>
          `).join('')}
        </div>
      `;
      readTab.appendChild(el);
      el.querySelectorAll('[data-rsay]').forEach((b) => {
        b.onclick = () => speakHD(b.dataset.rsay, 'en-GB', 0.9);
      });
    }

    // C. WRITING: Task 1 Trend Bank & Task 2 Band 8.0 PEEL Blueprint
    const writeTab = document.getElementById('tab-writing');
    if (writeTab && !document.getElementById('v52-write-blueprint')) {
      const blocks = [
        { tag: 'Task 1 · Tăng vọt & Chạm đỉnh', en: 'Surged dramatically to a peak of 78% before levelling off.', vi: 'Tăng vọt mạnh mẽ lên đỉnh 78% trước khi chững lại đi ngang.' },
        { tag: 'Task 1 · So sánh gấp đôi', en: 'Accounted for nearly double the proportion recorded in 2010.', vi: 'Chiếm tỷ lệ gần gấp đôi so với con số ghi nhận năm 2010.' },
        { tag: 'Task 2 · Point (Câu chủ đề)', en: 'A primary argument in favour of green subsidies is their long-term economic payoff.', vi: 'Lập luận chính ủng hộ trợ cấp xanh là lợi ích kinh tế lâu dài của chúng.' },
        { tag: 'Task 2 · Explain & Example', en: 'This is largely because lower upfront costs incentivize households to adopt solar panels, as evidenced by Germany’s energy transition.', vi: 'Điều này chủ yếu vì chi phí ban đầu thấp khuyến khích hộ gia đình lắp điện mặt trời, minh chứng qua quá trình chuyển đổi năng lượng của Đức.' }
      ];
      const el = document.createElement('section');
      el.id = 'v52-write-blueprint';
      el.className = 'v52-studio-box';
      el.innerHTML = `
        <div class="v52-studio-hdr">
          <div>
            <span class="v51-j-badge">✍️ WRITING REAL-EXAM · KHUNG BAND 8.0 TASK 1 &amp; PEEL TASK 2</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:16.5px;font-weight:800;margin-top:5px">Cụm câu ăn điểm Task Achievement &amp; Coherence</h3>
          </div>
        </div>
        <div class="v52-card-grid">
          ${blocks.map((b) => `
            <div class="v52-mini-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <span class="v51-keycap">${esc(b.tag)}</span>
                <button type="button" class="v52-vbtn" data-wsay="${esc(b.en)}">🔊 Nghe HD</button>
              </div>
              <div style="font-size:12.5px;font-weight:700;color:var(--accent);margin-top:7px">${esc(b.en)}</div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:4px">🇻🇳 ${esc(b.vi)}</div>
            </div>
          `).join('')}
        </div>
      `;
      writeTab.appendChild(el);
      el.querySelectorAll('[data-wsay]').forEach((b) => {
        b.onclick = () => speakHD(b.dataset.wsay, 'en-GB', 0.9);
      });
    }

    // D. SPEAKING: Natural Band 8.0 Discourse & Idioms
    const speakTab = document.getElementById('tab-speaking');
    if (speakTab && !document.getElementById('v52-speak-natural')) {
      const idioms = [
        { part: 'Part 1 · Mua thời gian tự nhiên', en: 'Off the top of my head, I’d say...', vi: 'Nghĩ nhanh trong đầu thì tôi sẽ nói rằng...', ex: 'Off the top of my head, I’d say cycling is my favourite way to unwind.' },
        { part: 'Part 2 · Kể chuyện có chiều sâu', en: 'What struck me most about it was...', vi: 'Điều khiến tôi ấn tượng nhất về nó là...', ex: 'What struck me most about the museum was how interactive every gallery felt.' },
        { part: 'Part 3 · Nêu 2 chiều Band 8.0', en: 'It’s a double-edged sword, really.', vi: 'Thực ra đó là một con dao hai lưỡi.', ex: 'Remote work is a double-edged sword: it saves commuting time, yet it can blur work-life boundaries.' }
      ];
      const el = document.createElement('section');
      el.id = 'v52-speak-natural';
      el.className = 'v52-studio-box';
      el.innerHTML = `
        <div class="v52-studio-hdr">
          <div>
            <span class="v51-j-badge">🎙️ SPEAKING REAL-EXAM · PHẢN XẠ TỰ NHIÊN PART 1–2–3</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:16.5px;font-weight:800;margin-top:5px">Cụm nói tự nhiên như người bản xứ (Giọng HD)</h3>
          </div>
        </div>
        <div class="v52-card-grid">
          ${idioms.map((id) => `
            <div class="v52-mini-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <span class="v51-keycap">${esc(id.part)}</span>
                <button type="button" class="v52-vbtn pri" data-ssay="${esc(id.ex)}">🔊 Nghe mẫu</button>
              </div>
              <div style="font-size:13px;font-weight:800;color:var(--accent);margin-top:7px">${esc(id.en)}</div>
              <div style="font-size:12px;margin-top:3px">🇻🇳 ${esc(id.vi)}</div>
              <div style="font-size:11.5px;color:var(--text-secondary);margin-top:5px;font-style:italic">“${esc(id.ex)}”</div>
            </div>
          `).join('')}
        </div>
      `;
      speakTab.appendChild(el);
      el.querySelectorAll('[data-ssay]').forEach((b) => {
        b.onclick = () => speakHD(b.dataset.ssay, 'en-GB', 0.94);
      });
    }
  }

  function boot() {
    mountGrandDashboardHero();
    mountDeepTypingUpgrade();
    mountPosVault();
    mountSkillMasteryPanels();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
