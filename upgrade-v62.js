/* ==========================================================================
   Lucas Band 8.0 — Upgrade v62:
   1. AIO Mechanical Keystroke Click ("cạch cạch cạch") + Word-by-Word Bounce Pop
      (Only bounces & chimes on correct words; wrong words get NO bounce + gentle thud)
   2. +42 Curated High-Yield IELTS Words across all 7 Bands (Cam 19-20 & Ngọc Bách)
   3. 24-Topic Grammar Mastery Studio: Band 0.0–5.0 | 5.0–6.5 | 6.5–8.0+
      + Focused 1-Screen Study Rooms for Grammar, Speaking & Writing (AIO Style)
   ========================================================================== */
(() => {
  'use strict';

  const LS_SFX = 'lucas_v62_sfx';
  let sfxEnabled = localStorage.getItem(LS_SFX) !== '0'; // Default ON

  const esc = (s) => String(s || '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));

  const say = (text, accent = 'en-GB', rate = 0.9, onDone = null) => {
    if (typeof window.v52SpeakHD === 'function') window.v52SpeakHD(text, accent, rate, onDone);
    else if (typeof window.speakText === 'function') window.speakText(text, accent, rate, onDone);
  };

  /* ========================================================================
     1. WEB AUDIO MECHANICAL KEYSTROKE ("CẠCH CẠCH") + WORD-POP CHIME ENGINE
     ======================================================================== */
  let actx = null;
  const LS_SFX_PROFILE = 'lucas_v64_sfx_profile';
  const SFX_PROFILES = [
    { id: 'cream', label: '⌨️ Phím Cơ Thật' },
    { id: 'click', label: '⚡ Click AIO' },
    { id: 'off',   label: '🔇 Tắt tiếng' }
  ];
  let sfxProfile = localStorage.getItem(LS_SFX_PROFILE) || 'cream';
  if (!SFX_PROFILES.some((p) => p.id === sfxProfile)) sfxProfile = 'cream';

  const REAL_WAV_URLS = {
    cream: ['./sounds/cream_1.wav', './sounds/cream_2.wav', './sounds/cream_3.wav', './sounds/cream_4.wav'],
    click: ['./sounds/click_1.wav', './sounds/click_2.wav', './sounds/click_3.wav']
  };
  const decodedPacks = { cream: [], click: [] };
  const rawWavPacks = { cream: [], click: [] };
  let wavDecodeStarted = false;

  // Pre-fetch raw WAV bytes immediately on page load (no user gesture needed for fetch!)
  Object.keys(REAL_WAV_URLS).forEach((packName) => {
    REAL_WAV_URLS[packName].forEach((url) => {
      fetch(url)
        .then((r) => (r.ok ? r.arrayBuffer() : null))
        .then((ab) => {
          if (!ab) return;
          rawWavPacks[packName].push(ab);
          if (actx) {
            actx.decodeAudioData(ab.slice(0))
              .then((buf) => { if (buf) decodedPacks[packName].push(buf); })
              .catch(() => {});
          }
        })
        .catch(() => {});
    });
  });

  function loadRealKeyboardWavs(ctx) {
    if (wavDecodeStarted || !ctx) return;
    wavDecodeStarted = true;
    Object.keys(rawWavPacks).forEach((packName) => {
      rawWavPacks[packName].forEach((ab) => {
        ctx.decodeAudioData(ab.slice(0))
          .then((buf) => { if (buf) decodedPacks[packName].push(buf); })
          .catch(() => {});
      });
    });
  }

  function getAudioCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!actx) actx = new AC();
    if (actx.state === 'suspended') actx.resume().catch(() => {});
    loadRealKeyboardWavs(actx);
    return actx;
  }

  // Unlock AudioContext & preload real WAV recordings on first touch/click
  const unlockAudioOnce = () => {
    getAudioCtx();
    document.removeEventListener('pointerdown', unlockAudioOnce, true);
    document.removeEventListener('touchstart', unlockAudioOnce, true);
    document.removeEventListener('keydown', unlockAudioOnce, true);
  };
  document.addEventListener('pointerdown', unlockAudioOnce, true);
  document.addEventListener('touchstart', unlockAudioOnce, true);
  document.addEventListener('keydown', unlockAudioOnce, true);

  let lastClickTs = 0;
  let lastPickedIdx = -1;
  function playKeyClick(mode = false) {
    if (sfxProfile === 'off') return;
    const tMs = performance.now();
    if (tMs - lastClickTs < 24) return;
    lastClickTs = tMs;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const pack = decodedPacks[sfxProfile] && decodedPacks[sfxProfile].length
      ? decodedPacks[sfxProfile]
      : (decodedPacks.cream.length ? decodedPacks.cream : decodedPacks.click);
    if (!pack || !pack.length) return;
    try {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      // Never repeat the exact same recording twice in a row (Monkeytype/AIO naturalness!)
      let idx = Math.floor(Math.random() * pack.length);
      if (pack.length > 1 && idx === lastPickedIdx) idx = (idx + 1) % pack.length;
      lastPickedIdx = idx;

      const src = ctx.createBufferSource();
      src.buffer = pack[idx];
      // Slight pitch shift for Spacebar (deeper) vs Backspace (slightly crisper)
      if (mode === true || mode === 'space') src.playbackRate.value = 0.88 + Math.random() * 0.04;
      else if (mode === 'back') src.playbackRate.value = 1.04 + Math.random() * 0.05;
      else src.playbackRate.value = 0.97 + Math.random() * 0.06;

      const gain = ctx.createGain();
      gain.gain.value = (mode === true || mode === 'space') ? 0.82 : 0.72;
      src.connect(gain);
      gain.connect(ctx.destination);
      src.start(ctx.currentTime);
    } catch {}
  }

  function playWordCorrectChime(wordIndex = 0) {
    if (sfxProfile === 'off') return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const notes = [523.25, 587.33, 659.25, 783.99, 880.0];
      const freq = notes[wordIndex % notes.length];
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.075, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } catch {}
  }

  function playWrongThud() {
    if (sfxProfile === 'off') return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(85, now + 0.075);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
    } catch {}
  }

  function attachKeyClickToInput(el) {
    if (!el || el.dataset.v62ClickBound) return;
    el.dataset.v62ClickBound = '1';
    el.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Shift' || e.key === 'CapsLock' || e.key === 'Tab' || e.key === 'Escape') return;
      const mode = (e.code === 'Space' || e.key === 'Enter') ? 'space' : (e.key === 'Backspace' ? 'back' : false);
      playKeyClick(mode);
    });
    el.addEventListener('beforeinput', (e) => {
      const mode = (e && e.data === ' ') ? 'space' : (e && e.inputType && e.inputType.includes('delete') ? 'back' : false);
      playKeyClick(mode);
    });
    el.addEventListener('input', (e) => {
      const mode = (e && e.data === ' ') ? 'space' : (e && e.inputType && e.inputType.includes('delete') ? 'back' : false);
      playKeyClick(mode);
    });
  }

  function initDeepTypingAudioAndBounce() {
    const inp = document.getElementById('deepTypingInput');
    const liveEl = document.getElementById('deepLiveDiff');
    if (!inp || !liveEl || inp.dataset.v62Bound) return;
    inp.dataset.v62Bound = '1';

    // Sound Profile Cyclable Pill right in Deep Typing controls
    const hintBtn = document.getElementById('deepHintBtn');
    if (hintBtn && !document.getElementById('v62-sfx-toggle')) {
      const sfxBtn = document.createElement('button');
      sfxBtn.id = 'v62-sfx-toggle';
      sfxBtn.type = 'button';
      sfxBtn.title = 'Bấm để đổi kiểu âm thanh phím gõ (Creamy AIO / Êm nhẹ / Giọt nước / Tắt)';
      const syncBtn = () => {
        const cur = SFX_PROFILES.find((p) => p.id === sfxProfile) || SFX_PROFILES[0];
        sfxBtn.classList.toggle('on', sfxProfile !== 'off');
        sfxBtn.textContent = cur.label;
      };
      sfxBtn.onclick = () => {
        const curIdx = SFX_PROFILES.findIndex((p) => p.id === sfxProfile);
        sfxProfile = SFX_PROFILES[(curIdx + 1) % SFX_PROFILES.length].id;
        sfxEnabled = sfxProfile !== 'off';
        try {
          localStorage.setItem(LS_SFX_PROFILE, sfxProfile);
          localStorage.setItem(LS_SFX, sfxEnabled ? '1' : '0');
        } catch {}
        syncBtn();
        if (sfxEnabled) playKeyClick(false);
      };
      syncBtn();
      hintBtn.parentNode.insertBefore(sfxBtn, hintBtn);
    }

    attachKeyClickToInput(inp);

    // Track exact vs wrong word counts to trigger bounce ONLY when a word is newly correct & no error occurred
    let prevCorrectCount = 0;
    let prevWrongCount = 0;
    let lastTarget = '';

    const obs = new MutationObserver(() => {
      const curTarget = String(window.__activeDeepTarget || '');
      if (curTarget !== lastTarget) {
        lastTarget = curTarget;
        prevCorrectCount = 0;
        prevWrongCount = 0;
      }

      const chips = Array.from(liveEl.querySelectorAll('span'));
      const correctChips = chips.filter((sp) => sp.textContent && sp.textContent.includes('✓'));
      const wrongChips = chips.filter((sp) => sp.className && sp.className.includes('line-through'));

      if (wrongChips.length > prevWrongCount) {
        // Wrong word typed -> NO bounce effect on chips, subtle shake & muted thud!
        playWrongThud();
        inp.classList.remove('v62-wrong-shake');
        void inp.offsetWidth;
        inp.classList.add('v62-wrong-shake');
      } else if (correctChips.length > prevCorrectCount && wrongChips.length === 0) {
        // Newly completed correct word -> bounce pop + crystalline chime!
        const newest = correctChips[correctChips.length - 1];
        if (newest) {
          newest.classList.add('v62-word-pop');
          playWordCorrectChime(correctChips.length - 1);
        }
      }
      prevCorrectCount = correctChips.length;
      prevWrongCount = wrongChips.length;
    });
    obs.observe(liveEl, { childList: true, subtree: true });
  }

  /* ========================================================================
     2. +42 EXTRA HIGH-YIELD IELTS VOCABULARY ACROSS ALL 7 BANDS
     ======================================================================== */
  const V62_EXTRA_VOCAB = [
    // Band 0-3.5 (6)
    { word: 'receipt', ipa: '/rɪˈsiːt/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'hóa đơn, biên lai mua hàng', col: 'keep the printed receipt', ex: 'Please keep your receipt if you want to exchange the shoes.', exVi: 'Vui lòng giữ lại biên lai nếu bạn muốn đổi đôi giày.', syn: 'bill, proof of purchase', tip: 'Chữ p bị câm — đọc là /rɪˈsiːt/, rất hay ra ở Listening Part 1.' },
    { word: 'luggage', ipa: '/ˈlʌɡ.ɪdʒ/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'hành lý khi đi du lịch', col: 'pack light travel luggage', ex: 'Passengers can store heavy luggage near the train door.', exVi: 'Hành khách có thể đặt hành lý nặng gần cửa tàu.', syn: 'baggage, suitcases', tip: 'Danh từ KHÔNG đếm được (không viết luggages!).' },
    { word: 'directions', ipa: '/daɪˈrek.ʃənz/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'lời chỉ đường, phương hướng', col: 'ask for clear directions', ex: 'A friendly local gave us clear directions to the museum.', exVi: 'Một người dân thân thiện đã chỉ đường rõ ràng cho chúng tôi tới bảo tàng.', syn: 'instructions, guidance', tip: 'Từ khóa cốt lõi cho Listening Part 2 Map Labelling.' },
    { word: 'ingredient', ipa: '/ɪnˈɡriː.di.ənt/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'nguyên liệu nấu ăn / thành phần', col: 'fresh local cooking ingredients', ex: 'Traditional soup tastes best with fresh local ingredients.', exVi: 'Món súp truyền thống ngon nhất khi nấu bằng nguyên liệu tươi địa phương.', syn: 'component, element', tip: 'Từ tủ Speaking Part 1 & 2 chủ đề Food.' },
    { word: 'relaxing', ipa: '/rɪˈlæk.sɪŋ/', pos: 'adj', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'thư giãn, giúp thoải mái đầu óc', col: 'a relaxing weekend getaway', ex: 'Listening to soft jazz after work is deeply relaxing.', exVi: 'Nghe nhạc jazz nhẹ sau giờ làm việc giúp thư giãn sâu.', syn: 'calming, soothing', tip: 'Phân biệt: "relaxing" (cho sự vật) vs "relaxed" (cảm giác của người).' },
    { word: 'furniture', ipa: '/ˈfɜː.nɪ.tʃər/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'đồ nội thất trong nhà', col: 'modern wooden home furniture', ex: 'The bright apartment comes with simple wooden furniture.', exVi: 'Căn hộ sáng sủa có sẵn đồ nội thất gỗ đơn giản.', syn: 'furnishings', tip: 'Danh từ KHÔNG đếm được — không thêm -s.' },

    // Band 3.5-4.5 (6)
    { word: 'confident', ipa: '/ˈkɒn.fɪ.dənt/', pos: 'adj', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'tự tin vào bản thân', col: 'feel confident speaking English', ex: 'Daily practice makes learners far more confident during interviews.', exVi: 'Luyện tập mỗi ngày giúp người học tự tin hơn nhiều khi phỏng vấn.', syn: 'self-assured, certain', tip: 'Đi với giới từ "about" hoặc "in" (confident about my speaking).' },
    { word: 'creative', ipa: '/kriˈeɪ.tɪv/', pos: 'adj', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'sáng tạo, giàu ý tưởng mới', col: 'develop creative problem-solving skills', ex: 'Art classes encourage young children to think in creative ways.', exVi: 'Lớp học nghệ thuật khuyến khích trẻ nhỏ suy nghĩ theo cách sáng tạo.', syn: 'imaginative, inventive', tip: 'Danh từ là "creativity" — hay dùng cho chủ đề Education & AI.' },
    { word: 'memorable', ipa: '/ˈmem.ər.ə.bəl/', pos: 'adj', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'spoken', meaning: 'đáng nhớ, khó quên', col: 'a truly memorable childhood trip', ex: 'Visiting Ha Long Bay at sunrise was an unforgettable, memorable experience.', exVi: 'Thăm Vịnh Hạ Long lúc bình minh là một trải nghiệm khó quên và đáng nhớ.', syn: 'unforgettable, remarkable', tip: 'Từ mở đầu vàng cho mọi đề Speaking Part 2 tả kỷ niệm.' },
    { word: 'organize', ipa: '/ˈɔː.ɡə.naɪz/', pos: 'v', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'tổ chức, sắp xếp ngăn nắp', col: 'organize a community charity event', ex: 'Students helped organize a book fair to raise money for rural schools.', exVi: 'Sinh viên giúp tổ chức hội sách để gây quỹ cho trường học nông thôn.', syn: 'arrange, coordinate', tip: 'Anh-Anh viết "organise", Anh-Mỹ viết "organize" — IELTS chấp nhận cả hai.' },
    { word: 'pollution', ipa: '/pəˈluː.ʃən/', pos: 'n', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'sự ô nhiễm môi trường', col: 'reduce urban air pollution', ex: 'Planting street trees helps reduce both air and noise pollution.', exVi: 'Trồng cây xanh ven đường giúp giảm cả ô nhiễm không khí lẫn tiếng ồn.', syn: 'contamination', tip: 'Kết hợp đẹp: "combat / curb / reduce pollution".' },
    { word: 'solution', ipa: '/səˈluː.ʃən/', pos: 'n', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'giải pháp xử lý vấn đề', col: 'a practical long-term solution', ex: 'Expanding public transit is a practical solution to traffic jams.', exVi: 'Mở rộng giao thông công cộng là giải pháp thiết thực cho kẹt xe.', syn: 'remedy, answer, measure', tip: 'Luôn đi với giới từ "to" (a solution TO a problem — KHÔNG dùng "for").' },

    // Band 5.0-5.5 (6)
    { word: 'consequence', ipa: '/ˈkɒn.sɪ.kwəns/', pos: 'n', band: '5.0-5.5', topic: 'Writing Task 2', reg: 'academic', meaning: 'hậu quả, kết quả kéo theo', col: 'face serious long-term consequences', ex: 'Ignoring climate warnings will bring severe economic consequences.', exVi: 'Phớt lờ cảnh báo khí hậu sẽ mang lại hậu quả kinh tế nghiêm trọng.', syn: 'result, outcome, effect', tip: 'Trạng từ nối "Consequently," là từ nối Band 7.0+ thay cho "So".' },
    { word: 'emphasis', ipa: '/ˈem.fə.sɪs/', pos: 'n', band: '5.0-5.5', topic: 'Education', reg: 'academic', meaning: 'sự nhấn mạnh, chú trọng', col: 'place greater emphasis on', ex: 'Modern schools should place greater emphasis on practical communication.', exVi: 'Trường học hiện đại nên chú trọng nhiều hơn vào giao tiếp thực tế.', syn: 'focus, priority, stress', tip: 'Cụm tủ: "place / put emphasis ON + N/V-ing".' },
    { word: 'impact', ipa: '/ˈɪm.pækt/', pos: 'n', band: '5.0-5.5', topic: 'Environment', reg: 'academic', meaning: 'tác động mạnh mẽ, ảnh hưởng lớn', col: 'a profound social impact', ex: 'Social media has had a profound impact on how youth consume news.', exVi: 'Mạng xã hội đã tạo ra tác động sâu sắc tới cách giới trẻ đọc tin tức.', syn: 'effect, influence', tip: 'Đi với giới từ "on" (have an impact ON).' },
    { word: 'promote', ipa: '/prəˈməʊt/', pos: 'v', band: '5.0-5.5', topic: 'Health', reg: 'academic', meaning: 'thúc đẩy, khuyến khích phát triển', col: 'promote active healthy lifestyles', ex: 'Community sports clubs promote healthy habits across all age groups.', exVi: 'Câu lạc bộ thể thao cộng đồng thúc đẩy thói quen sống khỏe ở mọi lứa tuổi.', syn: 'encourage, foster, boost', tip: 'Động từ đa năng cho mọi đoạn giải pháp Writing Task 2.' },
    { word: 'significant', ipa: '/sɪɡˈnɪf.ɪ.kənt/', pos: 'adj', band: '5.0-5.5', topic: 'Writing Task 1', reg: 'academic', meaning: 'đáng kể, rõ rệt, quan trọng', col: 'a significant upward shift', ex: 'There was a significant rise in electric vehicle sales after 2022.', exVi: 'Có sự gia tăng đáng kể trong doanh số xe điện sau năm 2022.', syn: 'considerable, substantial, notable', tip: 'Từ trụ cột cho Task 1 thay cho "big".' },
    { word: 'urban', ipa: '/ˈɜː.bən/', pos: 'adj', band: '5.0-5.5', topic: 'Urbanization', reg: 'academic', meaning: 'thuộc về đô thị, thành phố', col: 'rapidly expanding urban centers', ex: 'Urban residents often enjoy better hospitals but higher living costs.', exVi: 'Cư dân đô thị thường có bệnh viện tốt hơn nhưng chi phí sống cao hơn.', syn: 'metropolitan, city', tip: 'Đối lập với "rural" (nông thôn) — cặp từ tủ Task 1 & 2.' },

    // Band 6.0-6.5 (6)
    { word: 'accessible', ipa: '/əkˈses.ə.bəl/', pos: 'adj', band: '6.0-6.5', topic: 'Education & EdTech (2026)', reg: 'academic', meaning: 'dễ tiếp cận, mọi người đều dùng được', col: 'make quality education accessible', ex: 'Free online lectures have made university courses accessible worldwide.', exVi: 'Bài giảng trực tuyến miễn phí đã giúp các khóa đại học dễ tiếp cận toàn cầu.', syn: 'reachable, attainable, open', tip: 'Đi với giới từ "to" (accessible TO everyone).' },
    { word: 'biodiversity', ipa: '/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/', pos: 'n', band: '6.0-6.5', topic: 'Environment', reg: 'academic', meaning: 'sự đa dạng sinh học', col: 'protect fragile wetland biodiversity', ex: 'Restoring coastal wetlands helps safeguard rare wildlife biodiversity.', exVi: 'Phục hồi vùng đất ngập nước ven biển giúp bảo vệ đa dạng sinh học quý hiếm.', syn: 'ecological variety', tip: 'Chủ đề trực tiếp của Cambridge IELTS 19 Test 3 (Wetlands).' },
    { word: 'collaborate', ipa: '/kəˈlæb.ə.reɪt/', pos: 'v', band: '6.0-6.5', topic: 'Future of Work (2026)', reg: 'academic', meaning: 'hợp tác chặt chẽ cùng làm việc', col: 'collaborate across global time zones', ex: 'Engineers from four countries collaborate seamlessly using cloud tools.', exVi: 'Kỹ sư từ bốn quốc gia hợp tác mượt mà nhờ công cụ đám mây.', syn: 'cooperate, team up', tip: 'Danh từ "collaboration" rất ăn điểm ở chủ đề Work & Study.' },
    { word: 'productivity', ipa: '/ˌprɒd.ʌkˈtɪv.ə.ti/', pos: 'n', band: '6.0-6.5', topic: 'Work & Economy', reg: 'academic', meaning: 'năng suất lao động, hiệu suất làm việc', col: 'boost workplace productivity', ex: 'Shorter meetings and clear priorities significantly boost team productivity.', exVi: 'Cuộc họp ngắn hơn và ưu tiên rõ ràng tăng đáng kể năng suất nhóm.', syn: 'output, efficiency', tip: 'Từ khóa chủ chốt chủ đề Work / 4-Day Workweek.' },
    { word: 'resilient', ipa: '/rɪˈzɪl.jənt/', pos: 'adj', band: '6.0-6.5', topic: 'Mental Health & Sleep (2026)', reg: 'academic', meaning: 'kiên cường, nhanh phục hồi sau khó khăn', col: 'build emotionally resilient youth', ex: 'Supportive mentors help young people grow more emotionally resilient.', exVi: 'Người dẫn dắt tận tâm giúp người trẻ trở nên kiên cường hơn về mặt cảm xúc.', syn: 'tough, adaptable, strong', tip: 'Dùng rất hay cho cả Climate (resilient cities) lẫn Mental Health.' },
    { word: 'transparency', ipa: '/trænˈspær.ən.si/', pos: 'n', band: '6.0-6.5', topic: 'AI & Digital Ethics (2026)', reg: 'academic', meaning: 'tính minh bạch, công khai rõ ràng', col: 'demand greater algorithmic transparency', ex: 'Public trust grows when institutions operate with full financial transparency.', exVi: 'Niềm tin công chúng tăng lên khi các tổ chức vận hành minh bạch tài chính.', syn: 'openness, clarity', tip: 'Từ tủ chủ đề Government, Business & AI Ethics.' },

    // Band 7.0 (6)
    { word: 'catalyst', ipa: '/ˈkæt.əl.ɪst/', pos: 'n', band: '7.0', topic: 'Technology', reg: 'academic', meaning: 'chất xúc tác, động lực thúc đẩy thay đổi nhanh', col: 'act as a catalyst for innovation', ex: 'High-speed broadband acted as a catalyst for rural e-commerce.', exVi: 'Internet tốc độ cao đóng vai trò chất xúc tác cho thương mại điện tử nông thôn.', syn: 'spark, trigger, driver', tip: 'Cụm C1 rất ấn tượng: "serve / act as a catalyst for...".' },
    { word: 'complacent', ipa: '/kəmˈpleɪ.sənt/', pos: 'adj', band: '7.0', topic: 'Society & Culture', reg: 'academic', meaning: 'tự mãn, chủ quan không chịu cải tiến', col: 'grow complacent about cybersecurity', ex: 'Companies cannot afford to become complacent amid rapid market shifts.', exVi: 'Doanh nghiệp không thể chủ quan tự mãn giữa biến động thị trường nhanh.', syn: 'self-satisfied, unconcerned', tip: 'Dùng sắc bén ở Speaking Part 3 & Writing Task 2.' },
    { word: 'conducive', ipa: '/kənˈdjuː.sɪv/', pos: 'adj', band: '7.0', topic: 'Education', reg: 'academic', meaning: 'tạo điều kiện thuận lợi cho việc gì', col: 'conducive to deep concentration', ex: 'A quiet, sunlit desk is highly conducive to deep concentration.', exVi: 'Bàn học yên tĩnh ngập nắng rất thuận lợi cho sự tập trung sâu.', syn: 'favorable, helpful', tip: 'Luôn đi với giới từ "to" (conducive TO + N/V-ing).' },
    { word: 'disseminate', ipa: '/dɪˈsem.ɪ.neɪt/', pos: 'v', band: '7.0', topic: 'Media & Misinformation (2026)', reg: 'academic', meaning: 'phổ biến, lan truyền thông tin rộng rãi', col: 'disseminate verified scientific knowledge', ex: 'Public broadcasters disseminate vital health alerts during emergencies.', exVi: 'Đài phát thanh công cộng phổ biến các cảnh báo y tế thiết yếu khi khẩn cấp.', syn: 'spread, circulate, distribute', tip: 'Thay học thuật cho "spread information" ở Band 7.5+.' },
    { word: 'reconcile', ipa: '/ˈrek.ən.saɪl/', pos: 'v', band: '7.0', topic: 'Environment', reg: 'academic', meaning: 'dung hòa hai mục tiêu tưởng chừng đối lập', col: 'reconcile economic growth with conservation', ex: 'Smart policies can reconcile economic growth with environmental protection.', exVi: 'Chính sách thông minh có thể dung hòa tăng trưởng kinh tế với bảo vệ môi trường.', syn: 'balance, harmonize', tip: 'Động từ tuyệt vời cho câu Kết bài Discussion Essay.' },
    { word: 'viable', ipa: '/ˈvaɪ.ə.bəl/', pos: 'adj', band: '7.0', topic: 'Climate & Green Tech (2026)', reg: 'academic', meaning: 'khả thi, có thể tồn tại và vận hành bền vững', col: 'an economically viable alternative', ex: 'Battery storage has made solar power a commercially viable option.', exVi: 'Pin lưu trữ đã biến điện mặt trời thành lựa chọn khả thi về thương mại.', syn: 'feasible, workable, sustainable', tip: 'Collocation tủ: "a viable alternative / solution".' },

    // Band 7.5 (6)
    { word: 'disproportionate', ipa: '/ˌdɪs.prəˈpɔː.ʃən.ət/', pos: 'adj', band: '7.5', topic: 'Global Economy & Fintech (2026)', reg: 'academic', meaning: 'không cân xứng, chênh lệch quá mức', col: 'bear a disproportionate financial burden', ex: 'Low-income households bear a disproportionate share of inflation costs.', exVi: 'Các hộ thu nhập thấp gánh phần chi phí lạm phát không cân xứng.', syn: 'excessive, uneven', tip: 'Cụm C1 cực đắt giá trong Writing Task 1 & 2.' },
    { word: 'encroach', ipa: '/ɪnˈkrəʊtʃ/', pos: 'v', band: '7.5', topic: 'Urbanization', reg: 'academic', meaning: 'lấn chiếm dần sang không gian/quyền lợi khác', col: 'encroach on natural wildlife habitats', ex: 'Unplanned suburban sprawl continues to encroach on fertile farmland.', exVi: 'Đô thị hóa ngoại ô tự phát tiếp tục lấn chiếm đất nông nghiệp màu mỡ.', syn: 'intrude on, invade', tip: 'Đi với giới từ "on / upon" — cực chuẩn cho đề Urbanization & Work-life balance.' },
    { word: 'innate', ipa: '/ɪˈneɪt/', pos: 'adj', band: '7.5', topic: 'Science & Psychology', reg: 'academic', meaning: 'bẩm sinh, có sẵn từ khi sinh ra', col: 'innate talent versus deliberate practice', ex: 'Psychologists debate whether musical ability is innate or learned.', exVi: 'Các nhà tâm lý tranh luận liệu năng khiếu âm nhạc là bẩm sinh hay do rèn luyện.', syn: 'inborn, natural, inherent', tip: 'Chủ đề tủ Cambridge IELTS 19 Test 2 (Gifted child / Nature vs Nurture).' },
    { word: 'mitigation', ipa: '/ˌmɪt.ɪˈɡeɪ.ʃən/', pos: 'n', band: '7.5', topic: 'Climate & Green Tech (2026)', reg: 'academic', meaning: 'sự giảm thiểu tác hại', col: 'climate change mitigation strategies', ex: 'Coastal cities are investing heavily in flood mitigation infrastructure.', exVi: 'Các thành phố ven biển đang đầu tư mạnh vào hạ tầng giảm thiểu lũ lụt.', syn: 'reduction, alleviation', tip: 'Danh từ hóa của "mitigate" giúp câu Task 2 cực kỳ súc tích.' },
    { word: 'untenable', ipa: '/ʌnˈten.ə.bəl/', pos: 'adj', band: '7.5', topic: 'Environment', reg: 'academic', meaning: 'không thể duy trì hay biện hộ thêm được nữa', col: 'become environmentally untenable', ex: 'Relying solely on landfills has become environmentally untenable.', exVi: 'Chỉ dựa vào bãi chôn lấp rác đã trở nên không thể duy trì về mặt môi trường.', syn: 'unsustainable, indefensible', tip: 'Tính từ C2 dùng cực mạnh khi chốt luận điểm phản đối.' },
    { word: 'watershed', ipa: '/ˈwɔː.tə.ʃed/', pos: 'n', band: '7.5', topic: 'Technology', reg: 'academic', meaning: 'bước ngoặt lịch sử làm thay đổi hoàn toàn', col: 'mark a watershed moment in history', ex: 'The arrival of mobile internet marked a watershed moment for education.', exVi: 'Sự ra đời của internet di động đánh dấu bước ngoặt lịch sử cho giáo dục.', syn: 'turning point, milestone', tip: 'Cụm C2 dùng tự nhiên cho cả Writing & Speaking Part 2–3.' },

    // Band 8.0 (6)
    { word: 'double-edged sword', ipa: '/ˌdʌb.əl.edʒd ˈsɔːd/', pos: 'idiom', band: '8.0', topic: 'AI & Digital Ethics (2026)', reg: 'core', meaning: 'con dao hai lưỡi (vừa có lợi vừa có hại)', col: 'prove to be a double-edged sword', ex: 'Generative AI has proven to be a double-edged sword for creative industries.', exVi: 'AI tạo sinh đã chứng tỏ là con dao hai lưỡi đối với các ngành sáng tạo.', syn: 'mixed blessing', tip: 'Dùng cực mượt cho mở bài/chuyển đoạn bài Advantages & Disadvantages.' },
    { word: 'silver lining', ipa: '/ˌsɪl.vər ˈlaɪ.nɪŋ/', pos: 'idiom', band: '8.0', topic: 'Speaking Idioms', reg: 'spoken', meaning: 'tia hy vọng / mặt tích cực trong khó khăn', col: 'find a silver lining in setbacks', ex: 'Losing my first job had a silver lining because it pushed me to reskill.', exVi: 'Mất công việc đầu tiên lại có mặt tích cực vì nó thúc đẩy tôi học kỹ năng mới.', syn: 'bright side, hidden benefit', tip: 'Idiom tự nhiên ăn điểm Speaking Part 2 kể về thử thách.' },
    { word: 'panacea', ipa: '/ˌpæn.əˈsiː.ə/', pos: 'n', band: '8.0', topic: 'Government & Policy', reg: 'academic', meaning: 'liều thuốc vạn năng giải quyết mọi vấn đề', col: 'no single panacea for inequality', ex: 'Higher salaries alone are not a panacea for teacher burnout.', exVi: 'Chỉ tăng lương thôi không phải liều thuốc vạn năng cho sự kiệt sức của giáo viên.', syn: 'cure-all, universal remedy', tip: 'Từ C2 chuẩn giám khảo dùng để phản biện các giải pháp đơn giản hóa.' },
    { word: 'myopic', ipa: '/maɪˈɒp.ɪk/', pos: 'adj', band: '8.0', topic: 'Government & Policy', reg: 'academic', meaning: 'thiển cận, chỉ nhìn cái lợi trước mắt', col: 'a myopic short-term economic policy', ex: 'Cutting education budgets to save money this year is deeply myopic.', exVi: 'Cắt giảm ngân sách giáo dục để tiết kiệm năm nay là cực kỳ thiển cận.', syn: 'short-sighted', tip: 'Nâng cấp từ "short-sighted" lên Band 8.5 ngay lập tức.' },
    { word: 'paradigm shift', ipa: '/ˈpær.ə.daɪm ʃɪft/', pos: 'colloc', band: '8.0', topic: 'Future of Work (2026)', reg: 'academic', meaning: 'sự chuyển dịch mô hình mang tính cách mạng', col: 'trigger a major paradigm shift', ex: 'Remote collaboration triggered a lasting paradigm shift in office culture.', exVi: 'Hợp tác từ xa đã kích hoạt sự chuyển dịch mô hình lâu dài trong văn hóa văn phòng.', syn: 'fundamental transformation', tip: 'Collocation C2 cực mạnh cho chủ đề Work, Education & Energy.' },
    { word: 'stewardship', ipa: '/ˈstjuː.əd.ʃɪp/', pos: 'n', band: '8.0', topic: 'Climate & Green Tech (2026)', reg: 'academic', meaning: 'trách nhiệm quản lý và bảo vệ bền vững', col: 'responsible environmental stewardship', ex: 'Environmental stewardship requires balancing today’s needs with future generations.', exVi: 'Trách nhiệm bảo vệ môi trường đòi hỏi cân bằng nhu cầu hôm nay với thế hệ tương lai.', syn: 'custodianship, responsible care', tip: 'Từ C2 cực ấn tượng cho Kết bài chủ đề Environment.' }
  ];

  function injectV62Vocab() {
    if (typeof BASE_VOCAB === 'undefined' || !Array.isArray(BASE_VOCAB)) return;
    const map = new Map();
    for (let i = 0; i < BASE_VOCAB.length; i++) {
      const x = BASE_VOCAB[i];
      if (x && x.word) map.set(String(x.word).toLowerCase().trim(), x);
    }
    V62_EXTRA_VOCAB.forEach((it, idx) => {
      const k = it.word.toLowerCase().trim();
      const hit = map.get(k);
      if (hit) {
        if (!hit.col && it.col) hit.col = it.col;
        if (!hit.exVi && it.exVi) hit.exVi = it.exVi;
        if (!hit.tip && it.tip) hit.tip = it.tip;
        return;
      }
      const rec = {
        id: `v62_${idx + 1}`,
        word: it.word, ipa: it.ipa, pos: it.pos, band: it.band, topic: it.topic, reg: it.reg,
        type: it.word.includes(' ') ? 'Collocation' : 'Word',
        meaning: it.meaning, col: it.col, ex: it.ex, exVi: it.exVi, syn: it.syn, tip: it.tip
      };
      BASE_VOCAB.push(rec);
      map.set(k, rec);
    });
    window.__vocabFilterCache = null;
  }

  /* ========================================================================
     3. FULL-SCREEN FOCUSED STUDY ROOM ENGINE (#v62-focus-room)
     ======================================================================== */
  function openFocusRoom(title, badge, renderContentFn) {
    let room = document.getElementById('v62-focus-room');
    if (!room) {
      room = document.createElement('div');
      room.id = 'v62-focus-room';
      room.setAttribute('role', 'dialog');
      room.setAttribute('aria-modal', 'true');
      document.body.appendChild(room);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && room.classList.contains('open')) {
          room.classList.remove('open');
          document.body.style.overflow = '';
        }
      });
    }
    room.innerHTML = `
      <div class="v62-focus-shell">
        <div class="v62-focus-topbar">
          <div>
            <span class="v51-j-badge">${esc(badge)}</span>
            <h2 style="font-family:'Fraunces',Georgia,serif;font-size:18px;font-weight:800;margin:4px 0 0">${esc(title)}</h2>
          </div>
          <button type="button" id="v62-focus-exit" class="v52-vbtn pri">← Thoát phòng tập trung</button>
        </div>
        <div id="v62-focus-body"></div>
      </div>
    `;
    room.querySelector('#v62-focus-exit').onclick = () => {
      room.classList.remove('open');
      document.body.style.overflow = '';
    };
    const body = room.querySelector('#v62-focus-body');
    renderContentFn(body);
    room.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  /* ========================================================================
     4. 34-TOPIC GRAMMAR MASTERY STUDIO (Mất Gốc Số 0 -> 5.0 -> 6.5 -> 8.0+)
     ======================================================================== */
  const GRAMMAR_TIERS = {
    'zero': {
      label: '🐣 Mất Gốc Số 0 (10 Bài Siêu Dễ)',
      lessons: [
        { title: 'Bài 1: 7 từ chỉ "Ai" (I / You / He / She...)', explain: 'Trong tiếng Anh, đầu câu luôn cần biết AI đang làm việc gì. Chỉ có đúng 7 từ cơ bản này — thuộc 7 từ này là ghép được mọi câu!', formula: 'I (Tôi) · You (Bạn) · We (Chúng tôi) · They (Họ) · He (Anh ấy) · She (Cô ấy) · It (Nó/Vật)', trap: 'Đừng nhầm He (con trai) với She (con gái), còn đồ vật/con vật 1 cái thì dùng It.', ex: 'I am a student. She is my friend. They live in Hanoi.', vi: 'Tôi là sinh viên. Cô ấy là bạn tôi. Họ sống ở Hà Nội.', q: 'Muốn nói "Cô ấy là giáo viên", chọn từ đầu câu nào?', opts: ['He is a teacher.', 'She is a teacher.', 'It is a teacher.'], ans: 1, exp: 'Chính xác! "Cô ấy" (nữ) luôn dùng She.' },
        { title: 'Bài 2: Động từ "am / is / are" (Thì · Là · Ở)', explain: 'Khi câu KHÔNG có hành động (chỉ tả tính chất như "vui, đẹp, cao" hoặc nghề nghiệp "là sinh viên"), tiếng Anh BẮT BUỘC phải có am / is / are ở giữa.', formula: 'I → am  |  He / She / It → is  |  You / We / They → are', trap: 'Người Việt hay bỏ quên am/is/are: viết "I happy" ❌ → Đúng phải là "I am happy" ✅!', ex: 'I am happy today. This coffee is hot. We are ready.', vi: 'Hôm nay tôi vui. Ly cà phê này nóng. Chúng tôi đã sẵn sàng.', q: 'Điền từ đúng vào chỗ trống: "She ___ very kind." (Cô ấy rất tốt bụng)', opts: ['am', 'is', 'are'], ans: 1, exp: 'Quá chuẩn! He / She / It luôn đi với "is".' },
        { title: 'Bài 3: Ghép câu 3 mảnh (Ai + Làm gì + Cái gì)', explain: 'Thứ tự câu tiếng Anh GIỐNG HỆT tiếng Việt! Cứ xếp đúng 3 mảnh: [Ai] + [Làm gì] + [Cái gì] là ra câu chuẩn ngay.', formula: '[Ai - S]  +  [Hành động - V]  +  [Cái gì - O]', trap: 'Đừng thêm "am/is/are" trước động từ thường! Không viết "I am like coffee" ❌ → Chỉ viết "I like coffee" ✅.', ex: 'I drink water every morning. We study English together.', vi: 'Tôi uống nước mỗi sáng. Chúng tôi học tiếng Anh cùng nhau.', q: 'Chọn câu ĐÚNG nghĩa "Tôi thích nghe nhạc":', opts: ['I am like music.', 'I like music.', 'Like I music.'], ans: 1, exp: 'Chuẩn 100%! "like" đã là động từ rồi nên không cần thêm "am".' },
        { title: 'Bài 4: Thói quen hằng ngày (Khi nào thêm -s?)', explain: 'Khi nói về thói quen mỗi ngày, chỉ cần nhớ ĐÚNG 1 QUY TẮC: Nếu chủ ngữ là 1 người khác (He / She / It / tên 1 người) thì thêm đuôi -s vào động từ.', formula: 'I/You/We/They + V gốc (work)  |  He/She/It + V-s (works)', trap: 'Hay quên chữ -s ở cuối khi nói về bố, mẹ, bạn mình (My brother work ❌ → My brother works ✅).', ex: 'I read books at night, and my sister reads comics.', vi: 'Tôi đọc sách buổi tối, còn em gái tôi đọc truyện tranh.', q: 'Chọn câu ĐÚNG cho "Anh ấy uống cà phê mỗi sáng":', opts: ['He drink coffee every morning.', 'He drinks coffee every morning.', 'He is drink coffee every morning.'], ans: 1, exp: 'Tuyệt vời! Chủ ngữ là "He" nên động từ "drink" phải thêm -s thành "drinks".' },
        { title: 'Bài 5: Nói "Không..." & Đặt câu hỏi "Có... không?"', explain: 'Muốn nói "không làm gì", chỉ cần kẹp "don’t" (hoặc "doesn’t" cho He/She/It) trước động từ. Muốn hỏi, đưa "Do / Does" lên đầu câu.', formula: 'Phủ định: don’t / doesn’t + V gốc  |  Hỏi: Do / Does + S + V gốc?', trap: 'Khi đã dùng "doesn’t" hoặc "Does", động từ phía sau TRẢ VỀ GỐC (không thêm -s nữa: Does she likes ❌ → Does she like ✅).', ex: 'I don’t eat fast food. Do you like reading books?', vi: 'Tôi không ăn đồ ăn nhanh. Bạn có thích đọc sách không?', q: 'Chọn câu đúng nghĩa "Tôi không uống trà":', opts: ['I no drink tea.', 'I am not drink tea.', 'I don’t drink tea.'], ans: 2, exp: 'Chuẩn xác! Phủ định với động từ thường "drink" dùng "don’t drink".' },
        { title: 'Bài 6: Kể chuyện Hôm Qua (Quá khứ đơn)', explain: 'Chuyện ĐÃ XẢY RA hôm qua, tuần trước, năm ngoái: chỉ cần thêm đuôi "-ed" vào động từ (work → worked). Một vài từ quen thuộc đổi chữ (go → went, eat → ate).', formula: 'Chuyện đã qua: V-ed (worked, played) · Hoặc đổi dạng (go→went, see→saw, buy→bought)', trap: 'Thấy chữ "yesterday / last week / in 2022" là nhớ đổi sang quá khứ ngay nhé!', ex: 'Yesterday, I walked to the park and bought a warm cup of tea.', vi: 'Hôm qua tôi đi bộ ra công viên và mua một ly trà ấm.', q: 'Chọn câu ĐÚNG cho "Hôm qua tôi đã đi học":', opts: ['Yesterday, I go to school.', 'Yesterday, I went to school.', 'Yesterday, I going to school.'], ans: 1, exp: 'Đúng rồi! Quá khứ của "go" là "went".' },
        { title: 'Bài 7: Nói về Ngày Mai (Tương lai đơn — Dễ nhất!)', explain: 'Thì dễ nhất tiếng Anh! Bất kể chủ ngữ là ai (I, He, She, They...), muốn nói "SẼ làm gì" chỉ cần đặt "will" trước động từ gốc.', formula: 'Mọi chủ ngữ + will + V gốc (KHÔNG thêm s/ed/ing!)', trap: 'Không thêm "to" sau will (I will to study ❌ → I will study ✅).', ex: 'Tomorrow, I will wake up early and practice English for twenty minutes.', vi: 'Ngày mai tôi sẽ dậy sớm và luyện tiếng Anh 20 phút.', q: 'Chọn câu ĐÚNG cho "Cô ấy sẽ thăm Hà Nội tuần tới":', opts: ['She will visits Hanoi next week.', 'She will to visit Hanoi next week.', 'She will visit Hanoi next week.'], ans: 2, exp: 'Quá chuẩn! Sau "will" luôn là động từ gốc "visit".' },
        { title: 'Bài 8: Một cái (a / an) & Nhiều cái (thêm -s)', explain: 'Trong tiếng Anh, nếu đếm được 1 cái thì nhớ đặt "a" (hoặc "an" trước âm u, e, o, a, i). Từ 2 cái trở lên thì thêm "-s" vào cuối danh từ.', formula: '1 cái: a book · an apple  |  Nhiều cái: two books · three apples', trap: 'Tiếng Việt nói "Tôi có 2 cuốn sách" không đổi chữ sách, nhưng tiếng Anh BẮT BUỘC thêm -s: "two books" ✅.', ex: 'I have an orange and two bananas in my bag.', vi: 'Tôi có một quả cam và hai quả chuối trong túi.', q: 'Chọn cụm viết ĐÚNG 100%:', opts: ['a apple and two book', 'an apple and two books', 'an apple and two book'], ans: 1, exp: 'Chính xác! "apple" bắt đầu bằng nguyên âm a → dùng "an"; "two" là số nhiều → "books".' },
        { title: 'Bài 9: Tính từ đứng TRƯỚC Danh từ (Ngược tiếng Việt!)', explain: 'Đây là điểm khác lớn nhất so với tiếng Việt: Tiếng Việt nói "ngôi nhà ĐẸP", tiếng Anh phải đảo ngược thành "ĐẸP ngôi nhà" (beautiful house)!', formula: 'a / an + [Tính từ mô tả] + [Danh từ]', trap: 'Không dịch xuôi từng chữ "a house big" ❌ → Phải đảo lại thành "a big house" ✅!', ex: 'We live in a quiet room near a beautiful green park.', vi: 'Chúng tôi sống trong một căn phòng yên tĩnh gần một công viên xanh đẹp.', q: 'Dịch đúng cụm "một tách cà phê nóng":', opts: ['a coffee hot', 'a hot coffee', 'hot a coffee'], ans: 1, exp: 'Quá chuẩn! Tính từ "hot" đứng trước danh từ "coffee" → "a hot coffee".' },
        { title: 'Bài 10: Nối 2 câu ngắn bằng and / but / because / so', explain: 'Ghép 2 câu ngắn thành 1 câu dài tự nhiên chỉ bằng 4 từ nối cực dễ: and (và), but (nhưng), because (bởi vì), so (vì vậy).', formula: 'Câu 1 + and / but / because / so + Câu 2', trap: 'Nhớ KHÔNG dùng cả "because" lẫn "so" trong cùng 1 câu (chỉ chọn 1 trong 2 từ thôi!).', ex: 'I study English every day because I want to get a better job.', vi: 'Tôi học tiếng Anh mỗi ngày bởi vì tôi muốn có công việc tốt hơn.', q: 'Điền từ nối đúng nghĩa "Tôi mệt NHƯNG tôi vẫn vui":', opts: ['I am tired and I am happy.', 'I am tired because I am happy.', 'I am tired, but I am still happy.'], ans: 2, exp: 'Chuẩn 100%! Hai ý trái ngược nhau nối bằng "but" (nhưng).' }
      ]
    },
    '0-5.0': {
      label: '🌱 Band 3.5 → 5.0 (Nền tảng IELTS)',
      lessons: [
        { title: '1. 6 Thì cốt lõi IELTS', formula: 'HTĐ (sự thật) · QKĐ (quá khứ) · HTHT (have/has + V3) · TLĐ (will + V) · QKTD · Bị động (be + V3)', trap: 'Hay quên thêm -s/-es ngôi thứ 3 số ít (He go ❌ → He goes ✅) và quên chia QKĐ khi kể chuyện Part 2.', ex: 'Renewable energy has grown rapidly since 2015, and sales rose sharply last year.', vi: 'Năng lượng tái tạo đã tăng nhanh từ 2015, và doanh số đã tăng mạnh năm ngoái.', q: 'Chọn câu chia thì ĐÚNG cho biểu đồ năm 2010–2020:', opts: ['Car sales rise sharply in 2015.', 'Car sales rose sharply in 2015.', 'Car sales has risen in 2015.'], ans: 1, exp: 'Mốc quá khứ cụ thể "in 2015" bắt buộc dùng Quá khứ đơn (rose).' },
        { title: '2. Câu đơn S–V–O (Bỏ Vietlish)', formula: 'Chủ ngữ (S) + Động từ chính (V) + Tân ngữ (O) — Mỗi mệnh đề CHỈ có 1 động từ chính!', trap: 'Lỗi kinh điển của người Việt: "I am agree" ❌ (thừa am), "Many people very like" ❌ (thiếu be/dùng sai vị trí).', ex: 'Many young adults prefer working in flexible hybrid teams.', vi: 'Nhiều người trẻ thích làm việc trong các nhóm kết hợp linh hoạt.', q: 'Chọn câu KHÔNG dính lỗi Vietlish:', opts: ['I am totally agree with this opinion.', 'There are many students like online courses.', 'Many students appreciate the flexibility of online courses.'], ans: 2, exp: '"agree" là động từ thường (không đi với am); không viết "There are S + V" thiếu "who".' },
        { title: '3. Mạo từ a / an / the / Ø', formula: 'a/an (đếm được số ít lần đầu) · the (đã xác định/duy nhất) · Ø (số nhiều chung chung & không đếm được)', trap: 'Viết "The education is important" ❌ → Đúng là "Education is important" ✅ (khái niệm chung không dùng the).', ex: 'Access to quality education is a fundamental right in the modern world.', vi: 'Tiếp cận giáo dục chất lượng là quyền cơ bản trong thế giới hiện đại.', q: 'Chọn câu dùng mạo từ CHUẨN IELTS:', opts: ['The pollution is a serious problem in cities.', 'Pollution is a serious problem in major cities.', 'A pollution is serious problem in major cities.'], ans: 1, exp: '"Pollution" là danh từ không đếm được nói chung → không dùng a/the.' },
        { title: '4. Giới từ Thời gian & Nơi chốn', formula: 'IN (tháng/năm/thế kỷ/thành phố) · ON (ngày/thứ/bề mặt) · AT (giờ cụ thể/địa điểm nhỏ) · BY (trước hạn)', trap: 'Hay nhầm "in Monday" ❌ → "on Monday" ✅; "in 7 p.m." ❌ → "at 7 p.m." ✅.', ex: 'The library opens at 8 a.m. on weekdays and remains busy in winter.', vi: 'Thư viện mở cửa lúc 8 giờ sáng các ngày trong tuần và rất đông vào mùa đông.', q: 'Điền giới từ đúng: "Sales peaked ___ 2020 ___ Monday morning."', opts: ['on / in', 'in / on', 'at / on'], ans: 1, exp: 'Năm dùng IN (in 2020), thứ/buổi của thứ dùng ON (on Monday morning).' },
        { title: '5. So sánh hơn & So sánh nhất', formula: 'Ngắn: adj-er than / the adj-est · Dài: more + adj + than / the most + adj · Bằng: as + adj + as', trap: 'Không viết "more cheaper" ❌ hay "the most biggest" ❌ (trùng lặp so sánh kép).', ex: 'Public rail is far more affordable and cleaner than private air travel.', vi: 'Đường sắt công cộng phải chăng hơn nhiều và sạch hơn hàng không cá nhân.', q: 'Chọn câu so sánh ĐÚNG chuẩn Task 1:', opts: ['City A was more bigger than City B.', 'City A was significantly larger than City B.', 'City A was the most large than City B.'], ans: 1, exp: 'Tính từ ngắn "large" → "larger than", thêm trạng từ "significantly" tăng điểm Band.' },
        { title: '6. Động từ khuyết thiếu (Modals)', formula: 'S + should / must / ought to / can / might + V(nguyên thể không to)', trap: 'Sau modal verb TUYỆT ĐỐI không chia -s/-ed và không có "to" (should to invest ❌ → should invest ✅).', ex: 'Municipal authorities should invest in safe bike lanes to reduce congestion.', vi: 'Chính quyền thành phố nên đầu tư làn xe đạp an toàn để giảm ùn tắc.', q: 'Chọn câu đúng ngữ pháp:', opts: ['Governments must to enact stricter laws.', 'Governments should enacting stricter laws.', 'Governments should enact stricter environmental laws.'], ans: 2, exp: 'Sau "should / must" luôn là động từ nguyên mẫu không "to" (enact).' },
        { title: '7. Danh từ Không đếm được hay sai', formula: 'information · advice · equipment · furniture · luggage · traffic · pollution · research → Luôn số ít (IS / MUCH)!', trap: 'Người Việt hay viết "many informations", "an advice", "equipments" ❌ → Đúng: "a piece of advice", "much information" ✅.', ex: 'Reliable research shows that modern medical equipment saves countless lives.', vi: 'Nghiên cứu đáng tin cậy cho thấy thiết bị y tế hiện đại cứu sống vô số người.', q: 'Chọn câu KHÔNG sai danh từ không đếm được:', opts: ['The teacher gave me many useful advices.', 'The library bought new computer equipments.', 'The study provides valuable information for parents.'], ans: 2, exp: 'advice, equipment, information đều không đếm được → không thêm -s và không dùng many.' },
        { title: '8. Câu ghép & Bẫy "Although... but"', formula: 'Although + S + V, S + V (KHÔNG có but) · Because + S + V, S + V (KHÔNG có so)', trap: 'Cặp từ nối kép "Although..., but..." và "Because..., so..." là lỗi trừ điểm GRA nặng nhất của thí sinh Việt Nam!', ex: 'Although remote work offers flexibility, some employees miss face-to-face teamwork.', vi: 'Dù làm việc từ xa mang lại sự linh hoạt, một số nhân viên vẫn nhớ làm việc trực tiếp.', q: 'Chọn câu đúng 100%:', opts: ['Although traffic was heavy, but we arrived on time.', 'Because the cost was high, so they cancelled it.', 'Although traffic was heavy, we arrived on time.'], ans: 2, exp: 'Chỉ dùng 1 liên từ cho 2 mệnh đề: đã có Although thì bỏ hẳn but!' }
      ]
    },
    '5.0-6.5': {
      label: '📘 Band 5.0 → 6.5 (Bứt phá câu phức)',
      lessons: [
        { title: '1. Mệnh đề quan hệ & ", which"', formula: 'S + V + O, which + V(số ít) — thay thế cho CẢ mệnh đề phía trước để nêu hệ quả!', trap: 'Không dùng "that" sau dấu phẩy (", that" ❌ → ", which" ✅) và động từ sau ", which" phải chia số ít.', ex: 'Many workers check emails late at night, which severely disrupts sleep quality.', vi: 'Nhiều nhân viên kiểm tra email khuya, điều này phá vỡ nghiêm trọng chất lượng giấc ngủ.', q: 'Chọn câu dùng mệnh đề quan hệ chuẩn Band 6.5+:', opts: ['Cities built more parks, that improved air quality.', 'Cities built more parks, which improved air quality.', 'Cities built more parks, which improving air quality.'], ans: 1, exp: 'Dùng ", which + V(chia thì)" để nối hệ quả cho cả mệnh đề trước.' },
        { title: '2. Bị động học thuật (Task 1 & 2)', formula: 'be + V3/ed · It is widely believed that... · S + has been converted into + N', trap: 'Quên động từ "be" trong bị động ("The factory demolished" ❌ → "The factory was demolished" ✅).', ex: 'The former warehouse was demolished and converted into a waterfront library.', vi: 'Nhà kho cũ đã bị phá bỏ và chuyển đổi thành thư viện ven sông.', q: 'Chọn câu bị động ĐÚNG cho Task 1 Process:', opts: ['The plastic bottles wash and shred into flakes.', 'The plastic bottles are washed and shredded into flakes.', 'The plastic bottles are washing into flakes.'], ans: 1, exp: 'Chai nhựa chịu tác động nên bắt buộc dùng Hiện tại đơn Bị động (are washed and shredded).' },
        { title: '3. Câu điều kiện Loại 1 & 2', formula: 'Loại 1 (có thật): If + HTĐ, will/can + V · Loại 2 (giả định): If + QKĐ (were), would/could + V', trap: 'Hay chia "will" ngay trong vế If ("If it will rain" ❌ → "If it rains" ✅).', ex: 'If cities subsidized electric buses, commuters would rely far less on private cars.', vi: 'Nếu thành phố trợ giá xe buýt điện, người đi làm sẽ ít phụ thuộc xe cá nhân hơn nhiều.', q: 'Hoàn thành câu điều kiện loại 2: "If schools ___ media literacy, students would spot fake news easily."', opts: ['teach', 'taught', 'will teach'], ans: 1, exp: 'Điều kiện loại 2 (giả định): If + Quá khứ đơn (taught), S + would + V.' },
        { title: '4. Nhượng bộ: Although vs Despite', formula: 'Although / Even though / Whereas + S + V · Despite / In spite of + Noun / V-ing', trap: 'Viết "Despite it rained" ❌ → Đúng: "Despite the heavy rain" hoặc "Despite the fact that it rained" ✅.', ex: 'Despite its high upfront cost, solar energy pays for itself within a few years.', vi: 'Dù chi phí ban đầu cao, năng lượng mặt trời tự hoàn vốn trong vài năm.', q: 'Chọn câu đúng cấu trúc Despite:', opts: ['Despite technology is useful, it causes distraction.', 'Despite being useful, technology can cause distraction.', 'In spite of it is useful, technology causes distraction.'], ans: 1, exp: 'Sau Despite / In spite of phải là Danh từ hoặc V-ing (being useful).' },
        { title: '5. Danh động từ (V-ing) làm Chủ ngữ', formula: 'V-ing + (O) + V(số ít) — Biến câu thành văn phong học thuật gọn gàng!', trap: 'Khi V-ing làm chủ ngữ, động từ chính LUÔN chia số ít ("Reading books are good" ❌ → "Reading books is good" ✅).', ex: 'Investing in preventive healthcare lowers long-term hospital expenditure.', vi: 'Đầu tư vào y tế dự phòng làm giảm chi phí bệnh viện dài hạn.', q: 'Chọn động từ đúng: "Expanding metro networks ___ traffic congestion."', opts: ['alleviate', 'alleviates', 'are alleviating'], ans: 1, exp: 'Chủ ngữ là cụm V-ing "Expanding metro networks" → luôn chia động từ số ít (alleviates).' },
        { title: '6. Hedging (Rào đón học thuật)', formula: 'tend to · is likely to · appear to · may / might · a substantial proportion of (tránh all/always/definitely)', trap: 'Giám khảo IELTS trừ điểm lập luận cực đoan ("AI will definitely destroy all jobs" ❌).', ex: 'Rapid automation is likely to displace a substantial proportion of routine clerical roles.', vi: 'Tự động hóa nhanh có khả năng thay thế một tỷ lệ đáng kể công việc văn phòng lặp lại.', q: 'Câu nào mang văn phong học thuật Band 7.0 tốt nhất?', opts: ['Social media definitely ruins every teenager’s life.', 'Excessive social media use tends to impair teenagers’ concentration.', 'All teenagers always hate reading books.'], ans: 1, exp: 'Dùng "Excessive..." và "tends to" thể hiện tư duy khách quan, chuẩn học thuật.' },
        { title: '7. Danh từ hóa (Nominalization)', formula: 'V + Adv (grew rapidly) → Adj + Noun (a rapid growth) — Chìa khóa tăng Band Task 1 & 2!', trap: 'Viết toàn câu ngắn lặp động từ "increased... then decreased..." khiến bài Task 1 kẹt ở Band 6.0.', ex: 'There was a sharp decline in coal usage, followed by a steady expansion in wind power.', vi: 'Đã có sự sụt giảm mạnh trong tiêu thụ than, tiếp nối bởi sự mở rộng đều của điện gió.', q: 'Danh từ hóa câu "Online sales rose dramatically":', opts: ['There was a dramatic rise in online sales.', 'Online sales had dramatically rose.', 'There rose dramatically online sales.'], ans: 0, exp: '"There was a + Adj + Noun + in + N" là cấu trúc vàng Task 1.' },
        { title: '8. Nguyên nhân – Kết quả nâng cao', formula: 'stem from / be attributable to (bắt nguồn từ) · trigger / give rise to / result in (dẫn đến)', trap: 'Nhầm chiều "result in" (dẫn đến kết quả) với "result from" (bắt nguồn từ nguyên nhân).', ex: 'Rising housing unaffordability is largely attributable to rapid urban migration.', vi: 'Tình trạng giá nhà vượt tầm với phần lớn bắt nguồn từ di cư đô thị nhanh.', q: 'Chọn cụm đúng nghĩa "ô nhiễm bắt nguồn từ khí thải xe cộ":', opts: ['Air pollution results in vehicle emissions.', 'Air pollution stems from vehicle emissions.', 'Air pollution triggers vehicle emissions.'], ans: 1, exp: '"stem from / result from" = bắt nguồn từ (Nguyên nhân đứng sau).' }
      ]
    },
    '6.5-8.0': {
      label: '👑 Band 6.5 → 8.0+ (Tinh hoa GRA)',
      lessons: [
        { title: '1. Đảo ngữ phủ định (Negative Inversion)', formula: 'Not only + trợ ĐT + S + V, but S + also + V · Seldom / Rarely + do/does + S + V', trap: 'Quên đảo trợ động từ lên trước chủ ngữ ("Not only cycling saves" ❌ → "Not only does cycling save" ✅).', ex: 'Not only does cycling reduce emissions, but it also improves cardiovascular health.', vi: 'Đạp xe không chỉ giảm khí thải mà còn cải thiện sức khỏe tim mạch.', q: 'Chọn câu đảo ngữ CHUẨN Band 8.0:', opts: ['Not only electric cars cut pollution, but they save fuel.', 'Not only do electric cars cut pollution, but they also save fuel.', 'Not only does electric cars cut pollution, but also save fuel.'], ans: 1, exp: '"electric cars" số nhiều → mượn trợ động từ "do" + động từ nguyên mẫu "cut".' },
        { title: '2. Đảo ngữ câu điều kiện (Were / Should)', formula: 'Should + S + V, S + will/may + V (Loại 1) · Were + S + to V, S + would + V (Loại 2)', trap: 'Nhớ BỎ chữ "If" khi đã đảo "Should / Were" lên đầu câu!', ex: 'Were governments to subsidize green transit, private car usage would decline markedly.', vi: 'Nếu chính phủ trợ giá giao thông xanh, việc dùng xe cá nhân sẽ giảm rõ rệt.', q: 'Viết lại bằng đảo ngữ điều kiện loại 2: "If cities built more parks..."', opts: ['Were cities to build more parks...', 'If were cities to build more parks...', 'Should cities built more parks...'], ans: 0, exp: 'Đảo ngữ loại 2: "Were + S + to V" (bỏ hẳn If).' },
        { title: '3. Mệnh đề phân từ (Participle Clauses)', formula: 'V-ing / Having + V3 (chủ động) · V3/ed (bị động) + , S + V (CÙNG 1 CHỦ NGỮ!)', trap: 'Lỗi lệch chủ ngữ (Dangling modifier): 2 vế bắt buộc phải nói về CÙNG 1 đối tượng!', ex: 'Faced with escalating living costs, many young graduates delay buying homes.', vi: 'Đối mặt với chi phí sống leo thang, nhiều sinh viên mới ra trường trì hoãn mua nhà.', q: 'Chọn câu dùng mệnh đề phân từ ĐÚNG:', opts: ['Facing with high costs, housing becomes unaffordable.', 'Faced with rising energy bills, households are adopting solar panels.', 'Having build the metro, traffic fell.'], ans: 1, exp: '"households" là chủ ngữ chung bị tác động bởi "Faced with..." → chuẩn xác 100%.' },
        { title: '4. Câu chẻ nhấn mạnh (Cleft Sentences)', formula: 'It is + X + (, rather than Y,) + that + V · What + S + V + is + ...', trap: 'Dùng rất hiệu quả cho câu Luận điểm (Topic Sentence) và Speaking Part 3 để nhấn mạnh ý.', ex: 'It is consistent daily practice, rather than innate talent, that drives fluency.', vi: 'Chính sự luyện tập đều đặn mỗi ngày, chứ không phải tài năng bẩm sinh, mới tạo ra sự trôi chảy.', q: 'Chọn câu chẻ chuẩn Band 8.0+:', opts: ['What matters most is equitable access to education.', 'What matters most are equitable access to education.', 'It is lack of sleep who causes burnout.'], ans: 0, exp: 'Mệnh đề "What matters most" làm chủ ngữ luôn đi với động từ số ít "is".' },
        { title: '5. Thức giả định (Subjunctive Mood)', formula: 'It is imperative / vital / essential that + S + (should) + V(nguyên thể)', trap: 'Dù chủ ngữ là số ít (the government), động từ sau "that" vẫn để NGUYÊN THỂ (enact, không thêm -s!).', ex: 'It is imperative that the government enact stringent laws to protect user privacy.', vi: 'Điều cấp thiết là chính phủ phải ban hành luật nghiêm ngặt để bảo vệ quyền riêng tư.', q: 'Chọn đáp án chuẩn thức giả định Band 8.5:', opts: ['It is vital that every school teaches digital literacy.', 'It is vital that every school teach digital literacy.', 'It is vital that every school teaching digital literacy.'], ans: 1, exp: 'Thức giả định dùng V nguyên mẫu không chia (teach) sau "It is vital that + S".' },
        { title: '6. So sánh kép (Double Comparatives)', formula: 'The + more/adj-er + S + V, the + more/adj-er + S + V', trap: 'Rất ấn tượng khi diễn tả mối quan hệ tỷ lệ thuận/nghịch trong Task 2 & Speaking Part 3.', ex: 'The more heavily cities invest in rail, the less dependent citizens become on cars.', vi: 'Thành phố càng đầu tư mạnh vào đường sắt, người dân càng ít phụ thuộc vào ô tô.', q: 'Chọn câu so sánh kép ĐÚNG:', opts: ['The more we recycle, the less waste ends up in landfills.', 'More we recycle, less waste ends up in landfills.', 'The more we recycle, the fewer waste ends up in landfills.'], ans: 0, exp: 'Bắt buộc có "The" ở cả 2 vế, và "waste" không đếm được nên dùng "less" (không dùng fewer).' },
        { title: '7. Cụm "With + N + V-ing / V3" mở câu', formula: 'With + Danh từ + V-ing (đang diễn ra) / V3 (bị động), S + V', trap: 'Giúp mở bài Task 2 cực kỳ súc tích thay cho "Because ... is growing very fast".', ex: 'With artificial intelligence advancing rapidly, universities must redesign assessment methods.', vi: 'Với việc trí tuệ nhân tạo tiến bộ nhanh, đại học phải thiết kế lại phương pháp đánh giá.', q: 'Chọn câu mở bài dùng With-clause chuẩn Band 8.5:', opts: ['With populations are aging, healthcare costs rise.', 'With populations aging rapidly, healthcare systems face growing strain.', 'With aging populations rapidly, healthcare faces strain.'], ans: 1, exp: 'Sau "With + N" dùng trực tiếp V-ing (aging), KHÔNG thêm "are".' },
        { title: '8. Cấu trúc song song 3 vế (Parallelism)', formula: 'S + V1..., V2..., and V3... (3 cụm cùng loại từ / cùng dạng động từ)', trap: 'Phá vỡ song song ("helps save time, reducing stress, and healthy" ❌) làm câu bị gãy nhịp.', ex: 'Public libraries provide equitable access to books, offer quiet study spaces, and foster community ties.', vi: 'Thư viện công cung cấp quyền tiếp cận sách công bằng, tạo không gian học yên tĩnh và nuôi dưỡng gắn kết cộng đồng.', q: 'Chọn câu đạt chuẩn song song 3 vế:', opts: ['Cycling saves money, improves fitness, and reduces carbon emissions.', 'Cycling saves money, improving fitness, and to reduce emissions.', 'Cycling saves money, fitness improvement, and reduces emissions.'], ans: 0, exp: 'Cả 3 động từ đều chia đồng nhất Hiện tại đơn: saves, improves, reduces.' }
      ]
    }
  };

  function renderGrammarStudioInto(container, isInFocusRoom = false) {
    let tier = 'zero';
    let lIdx = 0;
    let picked = null;

    const render = () => {
      const curTier = GRAMMAR_TIERS[tier];
      const les = curTier.lessons[lIdx] || curTier.lessons[0];

      container.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">
          <div>
            <span class="v51-j-badge">📐 GIÁO TRÌNH NGỮ PHÁP 4 TẦNG (MẤT GỐC SỐ 0 → 5.0 → 6.5 → 8.0+)</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin:4px 0 0">34 chuyên đề từ con số 0 cực dễ hiểu — học tới đâu chắc tới đó</h3>
          </div>
          ${!isInFocusRoom ? `<button type="button" id="v62-open-gram-focus" class="v52-vbtn pri">🎯 Mở Phòng Tập Trung 1 Màn Hình</button>` : ''}
        </div>

        <div class="v62-band-seg">
          ${Object.keys(GRAMMAR_TIERS).map((k) => `
            <button type="button" class="v62-band-btn ${k === tier ? 'active' : ''}" data-g62-tier="${k}">${esc(GRAMMAR_TIERS[k].label)}</button>
          `).join('')}
        </div>

        <div class="v62-topic-grid" style="margin-top:10px">
          ${curTier.lessons.map((it, i) => `
            <button type="button" class="v62-topic-btn ${i === lIdx ? 'active' : ''}" data-g62-idx="${i}">${esc(it.title)}</button>
          `).join('')}
        </div>

        <div class="v62-lesson-card" style="margin-top:12px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <strong style="font-size:15.5px;color:var(--accent)">${esc(les.title)}</strong>
            <div style="display:flex;gap:5px;flex-wrap:wrap">
              <button type="button" class="v52-vbtn pri" id="v62-g-say">🔊 Nghe câu mẫu</button>
              <button type="button" class="v52-vbtn" id="v62-g-slow">🐢 Nghe chậm</button>
              <button type="button" class="v52-vbtn" id="v62-g-next">Bài tiếp →</button>
            </div>
          </div>

          ${les.explain ? `<div style="padding:10px 13px;border-radius:12px;background:rgba(14,90,84,0.08);border:1px solid rgba(14,90,84,0.22);font-size:13px;line-height:1.55">💡 <strong>Hiểu siêu nhanh:</strong> ${esc(les.explain)}</div>` : ''}
          <div class="v62-formula-box">🧩 Công thức: ${esc(les.formula)}</div>
          <div class="v62-trap-box">⚠️ <strong>Lỗi người Việt hay sai:</strong> ${esc(les.trap)}</div>

          <div style="padding:11px 13px;border-radius:13px;background:var(--surface-card);border:1px solid var(--border-subtle)">
            <div style="font-family:'Fraunces',Georgia,serif;font-size:15px;font-weight:700;line-height:1.6">“${esc(les.ex)}”</div>
            <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px">🇻🇳 ${esc(les.vi)}</div>
          </div>

          <div style="padding-top:8px;border-top:1px dashed var(--border-subtle)">
            <div style="font-size:13px;font-weight:800;margin-bottom:7px">✍️ Bài tập chốt kiến thức: ${esc(les.q)}</div>
            <div style="display:flex;flex-direction:column;gap:6px">
              ${les.opts.map((o, i) => `
                <button type="button" class="v57-opt-btn ${picked === i ? (i === les.ans ? 'ok' : 'err') : ''}" data-g62-opt="${i}">
                  ${String.fromCharCode(65 + i)}. ${esc(o)}
                </button>
              `).join('')}
            </div>
            ${picked !== null ? `<div style="margin-top:8px;font-size:12.5px;font-weight:700;color:${picked === les.ans ? '#15803D' : '#B91C1C'}">💡 ${esc(les.exp)}</div>` : ''}
          </div>
        </div>
      `;

      const fBtn = container.querySelector('#v62-open-gram-focus');
      if (fBtn) {
        fBtn.onclick = () => openFocusRoom('Phòng Ngữ Pháp Chuyên Sâu (0.0 → 8.0+)', '🎯 PHÒNG HỌC TẬP TRUNG 1 MÀN HÌNH · GRAMMAR', (body) => {
          renderGrammarStudioInto(body, true);
        });
      }
      container.querySelectorAll('[data-g62-tier]').forEach((b) => {
        b.onclick = () => { playKeyClick(false); tier = b.dataset.g62Tier; lIdx = 0; picked = null; render(); };
      });
      container.querySelectorAll('[data-g62-idx]').forEach((b) => {
        b.onclick = () => { playKeyClick(false); lIdx = Number(b.dataset.g62Idx); picked = null; render(); };
      });
      container.querySelector('#v62-g-say').onclick = () => say(les.ex, 'en-GB', 0.9);
      const slowB = container.querySelector('#v62-g-slow');
      if (slowB) slowB.onclick = () => say(les.ex, 'en-GB', 0.72);
      container.querySelector('#v62-g-next').onclick = () => {
        playKeyClick(true);
        lIdx = (lIdx + 1) % curTier.lessons.length;
        picked = null;
        render();
      };
      container.querySelectorAll('[data-g62-opt]').forEach((b) => {
        b.onclick = () => {
          picked = Number(b.dataset.g62Opt);
          if (picked === les.ans) {
            playWordCorrectChime(2);
            if (typeof window.addXp === 'function') window.addXp(5, false);
          } else {
            playWrongThud();
          }
          render();
        };
      });
    };
    render();
  }

  /* ========================================================================
     5. FOCUSED 1-SCREEN SPEAKING ROOM & WRITING ROOM (BAND 0-5 | 5-6.5 | 6.5-8+)
     ======================================================================== */
  const SPEAK_ROOMS = {
    '0-5.0': [
      { part: 'Part 1 · Daily Routine', q: 'What do you usually do in the morning?', plan: 'Answer (Thói quen) → Time (Mấy giờ) → Reason (Vì sao thích)', sample: 'I usually wake up around six thirty, make a quick cup of coffee, and review English flashcards for fifteen minutes. Starting the day quietly helps me feel focused and energetic.', vi: 'Tôi thường dậy khoảng 6 giờ 30, pha tách cà phê nhanh và ôn thẻ từ tiếng Anh 15 phút. Bắt đầu ngày mới yên tĩnh giúp tôi thấy tập trung và tràn đầy năng lượng.' },
      { part: 'Part 2 · A Quiet Place', q: 'Describe a quiet place where you like to study or relax.', plan: 'Where (Ở đâu) → What it looks like (Không gian) → What you do (Làm gì) → Why (Lý do)', sample: 'My favorite quiet spot is a small public library near my home. It has large windows, wooden desks, and a peaceful atmosphere. Whenever I have an exam, I go there to read without phone distractions.', vi: 'Nơi yên tĩnh yêu thích của tôi là một thư viện công nhỏ gần nhà. Nơi đó có cửa sổ lớn, bàn gỗ và không khí thanh bình. Mỗi khi có kỳ thi, tôi đến đó đọc bài không bị điện thoại làm phiền.' }
    ],
    '5.0-6.5': [
      { part: 'Part 2 · A Useful App', q: 'Describe an app or website that helps you learn something new.', plan: 'Name & Purpose → Key Features → Personal Benefit → Recommendation', sample: 'One application I rely on daily is a spaced-repetition vocabulary app. What makes it effective is that it schedules reviews right before I forget a phrase, allowing me to build a steady study habit even on busy days.', vi: 'Một ứng dụng tôi dùng hằng ngày là app từ vựng lặp lại ngắt quãng. Điều làm nó hiệu quả là nó hẹn ôn ngay trước lúc tôi sắp quên cụm từ, giúp tôi xây thói quen học đều ngay cả ngày bận.' },
      { part: 'Part 3 · Online Learning', q: 'Do you think online classes will replace traditional classrooms?', plan: 'Direct Answer → Advantage of Online → Why Classrooms Stay', sample: 'Online courses offer unmatched flexibility and lower costs, especially for working adults. However, I doubt they will fully replace physical classrooms because face-to-face mentorship and peer interaction remain vital for younger learners.', vi: 'Khóa học trực tuyến mang lại sự linh hoạt và chi phí thấp vượt trội, nhất là với người đi làm. Tuy nhiên, tôi không nghĩ chúng sẽ thay thế hoàn toàn lớp học truyền thống vì sự dẫn dắt trực tiếp vẫn thiết yếu cho học sinh nhỏ.' }
    ],
    '6.5-8.0': [
      { part: 'Part 2 · A Watershed Milestone', q: 'Describe a challenging goal you achieved through persistence.', plan: 'Context → Initial Obstacle → Disciplined Strategy → Lasting Impact', sample: 'Delivering my first English presentation was a genuine watershed moment for me. Initially, I felt overwhelmed by stage fright, yet by rehearsing relentlessly every morning and recording my intonation, I turned anxiety into lasting self-assurance.', vi: 'Thuyết trình tiếng Anh lần đầu là một bước ngoặt thật sự với tôi. Ban đầu tôi choáng ngợp vì sợ sân khấu, nhưng nhờ luyện tập bền bỉ mỗi sáng và tự ghi âm sửa ngữ điệu, tôi đã biến lo âu thành sự tự tin bền vững.' },
      { part: 'Part 3 · Technology & Jobs', q: 'How should societies respond to artificial intelligence reshaping careers?', plan: 'Balanced Thesis → Government Role → Individual Adaptation', sample: 'Artificial intelligence is clearly a double-edged sword. While it automates routine clerical tasks at an unprecedented pace, policymakers and universities must collaborate to reskill workers continuously so that innovation elevates rather than marginalizes people.', vi: 'Trí tuệ nhân tạo rõ ràng là con dao hai lưỡi. Dù nó tự động hóa việc lặp lại với tốc độ chưa từng có, nhà hoạch định chính sách và đại học phải hợp tác đào tạo lại người lao động liên tục để đổi mới nâng tầm con người thay vì gạt họ ra bên lề.' }
    ]
  };

  function openFocusedSpeakingRoom() {
    openFocusRoom('Phòng Luyện Nói Tập Trung (Band 0.0 → 8.0+)', '🎙️ PHÒNG SPEAKING 1 MÀN HÌNH · CHUẨN AIO × NGỌC BÁCH', (body) => {
      let tier = '5.0-6.5';
      let idx = 0;
      let sec = 120;
      let timer = null;

      const render = () => {
        const list = SPEAK_ROOMS[tier];
        const cur = list[idx % list.length];
        body.innerHTML = `
          <div class="v62-band-seg">
            <button type="button" class="v62-band-btn ${tier === '0-5.0' ? 'active' : ''}" data-sp62="0-5.0">🌱 Band 0.0 → 5.0</button>
            <button type="button" class="v62-band-btn ${tier === '5.0-6.5' ? 'active' : ''}" data-sp62="5.0-6.5">📘 Band 5.0 → 6.5</button>
            <button type="button" class="v62-band-btn ${tier === '6.5-8.0' ? 'active' : ''}" data-sp62="6.5-8.0">👑 Band 6.5 → 8.0+</button>
          </div>

          <div class="v62-lesson-card" style="margin-top:12px">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px">
              <span class="v51-keycap">${esc(cur.part)}</span>
              <div style="display:flex;gap:6px;align-items:center">
                <span id="v62-sp-clock" class="v51-keycap">⏱ ${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}</span>
                <button type="button" class="v52-vbtn" id="v62-sp-tbtn">${timer ? '⏸ Dừng' : '▶ Bấm giờ 2p'}</button>
                <button type="button" class="v52-vbtn" id="v62-sp-next">Đề tiếp →</button>
              </div>
            </div>
            <div style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;color:var(--accent)">❓ ${esc(cur.q)}</div>
            <div style="font-size:12px;color:var(--text-secondary)">🧭 <strong>Dàn ý nhanh:</strong> ${esc(cur.plan)}</div>
            <div style="padding:12px 14px;border-radius:14px;background:var(--surface-card);border:1px solid var(--border-subtle);font-family:'Fraunces',Georgia,serif;font-size:15px;line-height:1.7">
              “${esc(cur.sample)}”
            </div>
            <div style="font-size:12.5px;color:var(--text-secondary)">🇻🇳 ${esc(cur.vi)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:4px">
              <button type="button" class="v52-vbtn pri" id="v62-sp-say">🔊 Nghe chuẩn HD</button>
              <button type="button" class="v52-vbtn" id="v62-sp-slow">🐢 Shadowing 0.78x</button>
              <button type="button" class="v52-vbtn" id="v62-sp-mic">🎙️ Thu âm &amp; Chấm giọng (Mic Pro)</button>
            </div>
          </div>
        `;
        body.querySelectorAll('[data-sp62]').forEach((b) => {
          b.onclick = () => { playKeyClick(false); tier = b.dataset.sp62; idx = 0; render(); };
        });
        body.querySelector('#v62-sp-next').onclick = () => { playKeyClick(true); idx = (idx + 1) % list.length; render(); };
        body.querySelector('#v62-sp-say').onclick = () => say(cur.sample, 'en-GB', 0.92);
        body.querySelector('#v62-sp-slow').onclick = () => say(cur.sample, 'en-GB', 0.78);
        body.querySelector('#v62-sp-mic').onclick = () => {
          if (window.v58ProMic) window.v58ProMic.open(cur.sample, `Speaking ${tier}`);
        };
        body.querySelector('#v62-sp-tbtn').onclick = () => {
          if (timer) { clearInterval(timer); timer = null; render(); return; }
          sec = 120;
          timer = setInterval(() => {
            sec = Math.max(0, sec - 1);
            const cl = body.querySelector('#v62-sp-clock');
            if (cl) cl.textContent = `⏱ ${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
            if (sec === 0) { clearInterval(timer); timer = null; playWordCorrectChime(4); render(); }
          }, 1000);
          render();
        };
      };
      render();
    });
  }

  const WRITE_ROOMS = {
    '0-5.0': {
      badge: 'Band 0.0 → 5.0 · Câu chuẩn S–V–O & Đoạn ngắn 100 từ',
      prompt: 'Some people prefer studying alone, while others prefer studying in a group. Which do you prefer?',
      guide: 'Mở đoạn: Nêu rõ lựa chọn (In my opinion, I prefer...) · Lý do 1: First of all, ... because... · Ví dụ: For example, ... · Chốt: Therefore, ...',
      sample: 'In my opinion, studying alone is more effective for learning English. First of all, a quiet room helps me concentrate deeply without noise or distractions. For example, I can practice listening and typing new sentences at my own pace. Therefore, independent study allows me to remember lessons much faster.'
    },
    '5.0-6.5': {
      badge: 'Band 5.0 → 6.5 · Đoạn PEEL có câu phức & Collocation',
      prompt: 'Public transport should be made free to reduce traffic congestion. Do you agree or disagree?',
      guide: 'Point (Luận điểm) → Explain (Mệnh đề quan hệ ", which") → Example (Ví dụ đô thị) → Link (Chốt vấn đề).',
      sample: 'Offering free public transit is a pragmatic measure to alleviate severe urban congestion. When daily commuting costs are removed, drivers are far more likely to leave private cars at home, which directly lowers air pollution and peak-hour delays. For instance, several European cities have recorded noticeable drops in traffic after subsidizing metro passes.'
    },
    '6.5-8.0': {
      badge: 'Band 6.5 → 8.0+ · Đảo ngữ, Hedging & Từ vựng C1/C2 Ngọc Bách',
      prompt: 'With artificial intelligence automating many jobs, universities should focus only on practical skills. To what extent do you agree?',
      guide: 'Mở bằng With-clause/Nhượng bộ → Lập luận sâu + Đảo ngữ (Not only does...) → Từ vựng C1/C2 (render obsolete, transferable skills).',
      sample: 'With artificial intelligence advancing at an unprecedented pace, some argue that universities should abandon theory in favor of narrow vocational training. While marketable skills are undeniably valuable, I contend that higher education must continue to foster critical thinking. Not only does analytical inquiry help graduates adapt when specific tools are rendered obsolete, but it also equips them to scrutinize complex ethical challenges.'
    }
  };

  function openFocusedWritingRoom() {
    openFocusRoom('Phòng Luyện Viết Tập Trung (Band 0.0 → 8.0+)', '✍️ PHÒNG WRITING 1 MÀN HÌNH · GÕ CẠCH CẠCH & CHẤM NHANH', (body) => {
      let tier = '5.0-6.5';
      let showSample = false;

      const render = () => {
        const cur = WRITE_ROOMS[tier];
        const draftKey = `lucas_v62_write_${tier}`;
        const saved = localStorage.getItem(draftKey) || '';
        const wc = saved.trim() ? saved.trim().split(/\s+/).length : 0;

        body.innerHTML = `
          <div class="v62-band-seg">
            <button type="button" class="v62-band-btn ${tier === '0-5.0' ? 'active' : ''}" data-wr62="0-5.0">🌱 Band 0.0 → 5.0</button>
            <button type="button" class="v62-band-btn ${tier === '5.0-6.5' ? 'active' : ''}" data-wr62="5.0-6.5">📘 Band 5.0 → 6.5</button>
            <button type="button" class="v62-band-btn ${tier === '6.5-8.0' ? 'active' : ''}" data-wr62="6.5-8.0">👑 Band 6.5 → 8.0+</button>
          </div>

          <div class="v62-lesson-card" style="margin-top:12px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="v51-keycap">${esc(cur.badge)}</span>
              <span id="v62-wr-wc" class="v51-keycap">📝 ${wc} từ</span>
            </div>
            <div style="font-family:'Fraunces',Georgia,serif;font-size:16px;font-weight:800;color:var(--accent)">📌 Đề bài: ${esc(cur.prompt)}</div>
            <div style="font-size:12px;color:var(--text-secondary)">📐 <strong>Khung gợi ý:</strong> ${esc(cur.guide)}</div>

            <textarea id="v62-wr-area" class="v62-textarea" placeholder="Bắt đầu gõ đoạn văn tiếng Anh tại đây (có tiếng gõ cạch cạch & tự động lưu bài)...">${esc(saved)}</textarea>

            <div style="display:flex;flex-wrap:wrap;gap:7px">
              <button type="button" class="v52-vbtn pri" id="v62-wr-sample">${showSample ? '🙈 Ẩn bài mẫu' : '👁️ Xem bài mẫu chuẩn Band'}</button>
              <button type="button" class="v52-vbtn" id="v62-wr-say">🔊 Nghe bài mẫu HD</button>
              <button type="button" class="v52-vbtn" id="v62-wr-copy">📋 Đưa sang Phòng Viết chính</button>
            </div>

            ${showSample ? `
              <div style="padding:12px 14px;border-radius:14px;background:var(--surface-card);border:1.5px solid var(--accent);font-family:'Fraunces',Georgia,serif;font-size:14.5px;line-height:1.7">
                ${esc(cur.sample)}
              </div>
            ` : ''}
          </div>
        `;

        body.querySelectorAll('[data-wr62]').forEach((b) => {
          b.onclick = () => { playKeyClick(false); tier = b.dataset.wr62; showSample = false; render(); };
        });
        const area = body.querySelector('#v62-wr-area');
        attachKeyClickToInput(area);
        area.addEventListener('input', () => {
          try { localStorage.setItem(draftKey, area.value); } catch {}
          const n = area.value.trim() ? area.value.trim().split(/\s+/).length : 0;
          const wcEl = body.querySelector('#v62-wr-wc');
          if (wcEl) wcEl.textContent = `📝 ${n} từ`;
        });
        body.querySelector('#v62-wr-sample').onclick = () => { showSample = !showSample; render(); };
        body.querySelector('#v62-wr-say').onclick = () => say(cur.sample, 'en-GB', 0.9);
        body.querySelector('#v62-wr-copy').onclick = () => {
          const mainArea = document.getElementById('writeArea');
          if (mainArea && area.value.trim()) {
            mainArea.value = area.value;
            mainArea.dispatchEvent(new Event('input', { bubbles: true }));
            if (typeof window.showToast === 'function') window.showToast('📋 Đã chép bài sang Phòng Viết chính!', 'success');
          }
        };
      };
      render();
    });
  }

  /* ========================================================================
     6. MOUNT GRAMMAR STUDIO & FOCUSED ROOM LAUNCHERS ON SPEAKING / WRITING
     ======================================================================== */
  function mountAllV62Modules() {
    // A. Mount 24-topic Grammar 3-Band Studio at top of #tab-grammar
    const gramTab = document.getElementById('tab-grammar');
    if (gramTab && !document.getElementById('v62-grammar-studio')) {
      const box = document.createElement('section');
      box.id = 'v62-grammar-studio';
      box.className = 'v57-studio';
      gramTab.insertBefore(box, gramTab.firstChild);
      renderGrammarStudioInto(box, false);
    }

    // B. Add 1-tap Focused Room launcher button into Speaking & Writing subbars
    const addFocusLauncher = (barId, btnId, label, handler) => {
      const bar = document.getElementById(barId);
      if (!bar || document.getElementById(btnId)) return;
      const btn = document.createElement('button');
      btn.id = btnId;
      btn.type = 'button';
      btn.className = 'v52-vbtn pri';
      btn.style.marginLeft = 'auto';
      btn.textContent = label;
      btn.onclick = (e) => {
        e.stopPropagation();
        playKeyClick(true);
        handler();
      };
      bar.appendChild(btn);
    };

    addFocusLauncher('v54-bar-speaking', 'v62-launch-speak-focus', '🎯 Phòng Speaking Tập Trung', openFocusedSpeakingRoom);
    addFocusLauncher('v54-bar-writing', 'v62-launch-write-focus', '🎯 Phòng Writing Tập Trung', openFocusedWritingRoom);
  }

  function boot() {
    injectV62Vocab();
    initDeepTypingAudioAndBounce();
    setTimeout(mountAllV62Modules, 560);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
