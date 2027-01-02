/* ==========================================================================
   Lucas Band 8.0 — Upgrade v80/v81 JS (120-Session Roadmap · Target 7.0–7.5)
   - Fixes BASE_VOCAB global lookup (lexical const BASE_VOCAB in index.html)
   - Pulls 10–12 REAL vocab/collocations per session (full pool + v72–v78 Ngọc Bách)
   - Clearly tags "⭐ Cốt lõi" vs "🚀 Ăn điểm 7.0–7.5" with IPA, topic, exVi, audio
   - 60% focus on Writing & Speaking: Ngọc Bách Task 2 Band 7.5–8.0 model paragraphs
     (highlighted phrases + Vietnamese translation + UK audio) & Speaking Part 1–3
     2026–2027 model answers with UK / Chậm Shadowing
   - Every 6th session (Buổi 6, 12, 18, 24, 30) = 4-Part Graded Mini-Test:
       Vocab + Grammar Trap + Listening + Writing Error Fix
   - Migrates/preserves all progress. Theme-safe (all 7 themes) & v74 audio-safe.
   ========================================================================== */
(() => {
  'use strict';

  const LS_BAND = 'lucas_v76_band';
  const LS_V79 = 'lucas_v79_syllabus_state';
  const LS_STATE = 'lucas_v80_roadmap_state';
  const EXAM_DATE = new Date('2027-12-01T00:00:00+07:00');
  const VALID_BANDS = ['0-3.5', '4.0-5.0', '5.5-6.5', '7.0-8.0'];
  const BAND_LABELS = {
    '0-3.5': '🌱 0–3.5 Mất gốc',
    '4.0-5.0': '🧱 4.0–5.0 Nền tảng',
    '5.5-6.5': '🚀 5.5–6.5 Tăng tốc',
    '7.0-8.0': '🏆 7.0–8.0+ Chuyên sâu'
  };

  function getGlobalVocab() {
    if (typeof BASE_VOCAB !== 'undefined' && Array.isArray(BASE_VOCAB)) {
      window.BASE_VOCAB = BASE_VOCAB;
      return BASE_VOCAB;
    }
    if (Array.isArray(window.BASE_VOCAB)) return window.BASE_VOCAB;
    if (typeof window.getAllVocab === 'function') {
      try {
        const res = window.getAllVocab();
        if (Array.isArray(res)) return res;
      } catch {}
    }
    return [];
  }

  const MONTHS_2027 = [
    { m: 1, title: 'T1/2027 · Dựng nền', goal: 'Chốt nền tảng ngữ pháp cốt lõi, 150+ cụm đời thường, làm quen phát âm UK/US & Shadowing 10p/ngày.' },
    { m: 2, title: 'T2/2027 · Phản xạ câu', goal: 'Ghép câu đơn → câu phức cơ bản (because/so/although), luyện Nghe điền số/tên không sai chính tả.' },
    { m: 3, title: 'T3/2027 · Nền tảng 4.5', goal: 'Mở rộng Collocation chủ đề Study, Work, Health, Travel. Luyện Speaking Part 1 trả lời 2–3 câu rõ ý.' },
    { m: 4, title: 'T4/2027 · Tăng tốc 5.0', goal: 'Thành thạo công thức Writing Task 1 xu hướng cơ bản (S+V+Adv) và Reading TRUE/FALSE định vị bằng chứng.' },
    { m: 5, title: 'T5/2027 · Bước nhảy 5.5', goal: 'Bật mạnh paraphrase, nối câu mượt Writing Task 2 dạng Opinion & Discussion (ưu tiên 60% Writing/Speaking).' },
    { m: 6, title: 'T6/2027 · Ổn định 6.0', goal: 'Luyện sâu Listening bẫy đổi ý (Multiple Choice) và Speaking Part 2 Cue Card nói đủ 2 phút.' },
    { m: 7, title: 'T7/2027 · Bật 6.5+', goal: 'Hoàn thiện 4 tiêu chí Writing (TR/CC/LR/GRA), luyện sửa lỗi Clinic mỗi ngày giảm lỗi ngữ pháp nhỏ.' },
    { m: 8, title: 'T8/2027 · Bứt phá 7.0', goal: 'Nạp Collocation C1 chủ đề nóng (AI, Green Economy, Mental Health), phản biện Speaking Part 3.' },
    { m: 9, title: 'T9/2027 · Sâu Writing 7.5', goal: 'Viết trọn bài Task 1 + Task 2 bấm giờ 60 phút (3 bài/tuần), ưu tiên mệnh đề quan hệ & đảo ngữ chuẩn.' },
    { m: 10, title: 'T10/2027 · Sâu Speaking 7.5', goal: 'Shadowing Idioms tự nhiên, giữ nhịp nói trôi chảy & phản xạ câu hỏi 2 chiều không ngập ngừng.' },
    { m: 11, title: 'T11/2027 · Tổng duyệt đề', goal: 'Thi thử Full 4 kỹ năng bấm giờ thật 2 lần/tuần, vá toàn bộ lỗ hổng từ nhật ký lỗi sai.' },
    { m: 12, title: 'T12/2027 · Chốt Band!', goal: 'Ôn nhẹ từ hay sai, giữ tâm lý vững vàng & ngủ đủ giấc trước ngày thi thật. Đích 7.0–7.5!' }
  ];

  function getBand() {
    try {
      const b = localStorage.getItem(LS_BAND);
      return VALID_BANDS.includes(b) ? b : '0-3.5';
    } catch { return '0-3.5'; }
  }

  let state = (() => {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_STATE) || 'null');
      if (raw && typeof raw === 'object') return raw;
      const old = JSON.parse(localStorage.getItem(LS_V79) || '{}');
      return {
        mode: old.mode === 'quick' ? 'quick' : 'full',
        monthIdx: Math.min(11, Math.max(0, new Date().getMonth())),
        dayByBand: old.dayByBand && typeof old.dayByBand === 'object' ? old.dayByBand : {},
        stepsDone: old.stepsDone && typeof old.stepsDone === 'object' ? old.stepsDone : {},
        lessonsDone: old.lessonsDone && typeof old.lessonsDone === 'object' ? old.lessonsDone : {}
      };
    } catch {
      return { mode: 'full', monthIdx: 0, dayByBand: {}, stepsDone: {}, lessonsDone: {} };
    }
  })();

  function saveState() {
    try { localStorage.setItem(LS_STATE, JSON.stringify(state)); } catch {}
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function say(text, lang = 'en-GB', rate = 0.92) {
    if (!text) return;
    if (typeof window.v52SpeakHD === 'function') window.v52SpeakHD(text, lang, rate);
    else if (typeof window.speakText === 'function') window.speakText(text, lang, rate);
  }

  function daysToExam() {
    return Math.max(0, Math.ceil((EXAM_DATE.getTime() - Date.now()) / 86400000));
  }

  const TOPICS_25 = [
    'Thói quen sáng & Năng lượng', 'Gia đình & Người thân', 'Học tập & Ghi nhớ sâu',
    'Sức khỏe & Giấc ngủ', 'Ẩm thực & Nấu ăn tại nhà', 'Đi lại & Giao thông',
    'Mua sắm & Tài chính cá nhân', 'Thể thao & Vận động', 'Công nghệ & Điện thoại',
    'Môi trường & Sống xanh', 'Du lịch & Văn hóa', 'Công việc & Sự nghiệp',
    'Bạn bè & Giao tiếp', 'Nhà cửa & Không gian sống', 'Sách, Nhạc & Giải trí',
    'Quảng cáo & Tiêu dùng', 'Động vật & Thiên nhiên', 'Kỹ năng số & Tự học',
    'Tình nguyện & Cộng đồng', 'Thời gian & Quản lý lịch', 'Lịch sử & Truyền thống',
    'Đô thị hóa & Thành phố', 'Tin tức & Mạng xã hội', 'Sức khỏe tinh thần', 'Mục tiêu & Tương lai'
  ];

  const GRAMMAR_BANK = {
    '0-3.5': [
      { r: 'Hiện tại đơn: I/You/We/They + V; He/She/It + V-s/es.', trap: 'Hay quên "-s" khi chủ ngữ là He / She / It.', ex: 'She wakes up early and studies English daily.', q: 'Chọn câu đúng:', opts: ['He wake up early.', 'He wakes up early.'], ok: 1 },
      { r: 'Quá khứ đơn: việc đã xong hôm qua/tuần trước dùng V-ed hoặc V2.', trap: 'Hay giữ nguyên động từ hiện tại dù có "yesterday".', ex: 'Yesterday I visited my grandparents and cooked dinner.', q: 'Chọn câu đúng:', opts: ['Yesterday I went home.', 'Yesterday I go home.'], ok: 0 },
      { r: 'Dùng "like / enjoy / love + V-ing" nói sở thích.', trap: 'Tránh nói "I like watch TV" (thiếu -ing).', ex: 'I enjoy listening to soft music after work.', q: 'Chọn câu đúng:', opts: ['I enjoy reading.', 'I enjoy read.'], ok: 0 },
      { r: 'Dùng "because" nêu lý do, KHÔNG đi kèm "so" cùng câu.', trap: 'Hay dịch thô "Because..., so...".', ex: 'I stayed home because it rained heavily.', q: 'Chọn câu đúng:', opts: ['Because it rained, so I stayed home.', 'Because it rained, I stayed home.'], ok: 1 }
    ],
    '4.0-5.0': [
      { r: 'So sánh hơn: tính từ ngắn + -er / more + tính từ dài + than.', trap: 'Tránh "more fast" — đúng phải là "faster".', ex: 'Cycling is healthier than taking a motorbike.', q: 'Chọn câu đúng:', opts: ['The train is faster than the bus.', 'The train is more fast than the bus.'], ok: 0 },
      { r: 'Cấu trúc "It takes + thời gian + to V".', trap: 'Hay quên "to" trước động từ chính.', ex: 'It takes twenty minutes to review ten phrases.', q: 'Chọn câu đúng:', opts: ['It takes 10 minutes learn.', 'It takes 10 minutes to learn.'], ok: 1 },
      { r: 'Câu bị động đơn giản: S + can be + V3/ed.', trap: 'Hay quên "be" sau "can" trong câu bị động.', ex: 'Plastic bottles can be recycled easily at home.', q: 'Chọn câu đúng:', opts: ['Bottles can be recycled.', 'Bottles can recycled.'], ok: 0 },
      { r: 'Dùng "to + V" chỉ mục đích (tránh "for + V nguyên mẫu").', trap: 'Hay viết "for buy books" thay vì "to buy books".', ex: 'I save money so that I can buy good books.', q: 'Chọn câu đúng:', opts: ['I study to pass IELTS.', 'I study for pass IELTS.'], ok: 0 }
    ],
    '5.5-6.5': [
      { r: 'Mệnh đề nhượng bộ "Although + S + V, S + V".', trap: 'TUYỆT ĐỐI bỏ "but" khi đã có "Although".', ex: 'Although remote work is flexible, it requires discipline.', q: 'Chọn câu đúng:', opts: ['Although it rained, but we walked.', 'Although it rained, we walked.'], ok: 1 },
      { r: 'Mệnh đề quan hệ: "who" cho người, "which" cho sự vật.', trap: 'Hay dùng nhầm "who" cho "app / policy / city".', ex: 'Apps which track habits help learners stay consistent.', q: 'Chọn câu đúng:', opts: ['The app which I use is fast.', 'The app who I use is fast.'], ok: 0 },
      { r: 'V-ing làm chủ ngữ luôn đi với động từ số ít.', trap: 'Hay chia "improves" thành "improve" sai chủ ngữ.', ex: 'Prioritizing sleep improves daytime concentration.', q: 'Chọn câu đúng:', opts: ['Reading daily improves focus.', 'Reading daily improve focus.'], ok: 0 },
      { r: 'Dùng "By + V-ing" đầu câu nêu giải pháp Task 2.', trap: 'Hay viết "By reduce" thay vì "By reducing".', ex: 'By expanding bike lanes, cities reduce smog.', q: 'Chọn câu đúng:', opts: ['By reducing waste, cities improve.', 'By reduce waste, cities improve.'], ok: 0 }
    ],
    '7.0-8.0': [
      { r: 'Cấu trúc "Despite + N/V-ing" (nâng cấp học thuật).', trap: 'Không viết "Despite it rained" — phải là "Despite the rain".', ex: 'Despite rising costs, demand for green tech remains high.', q: 'Chọn câu đúng:', opts: ['Despite the high cost, sales grew.', 'Despite the cost was high, sales grew.'], ok: 0 },
      { r: 'Đảo ngữ "Not only does/can + S + V, but it also + V".', trap: 'Quên đảo trợ động từ khi đưa "Not only" lên đầu câu.', ex: 'Not only does solar cut bills, but it also lowers emissions.', q: 'Chọn câu đúng:', opts: ['Not only does it help, but it saves time.', 'Not only it helps, but it saves time.'], ok: 0 },
      { r: 'Cấu trúc đối chiếu C1: "S1 + V1, whereas S2 + V2".', trap: 'Dùng quá nhiều "but" làm giảm điểm Coherence.', ex: 'Retraining helps workers, whereas neglect widens inequality.', q: 'Chọn câu đúng:', opts: ['Some save, whereas others overspend.', 'Some save, whereas overspend.'], ok: 0 },
      { r: 'Bác bỏ tinh tế: "Far from + V-ing, S + V".', trap: 'Dùng động từ nguyên mẫu sau "far from" (sai).', ex: 'Far from harming culture, travel fosters mutual respect.', q: 'Chọn câu đúng:', opts: ['Far from weakening ties, it helps.', 'Far from weaken ties, it helps.'], ok: 0 }
    ]
  };

  /* IELTS Ngọc Bách Band 7.5–8.0 Writing Task 2 model paragraphs (highlighted + VI) */
  const NB_WRITING_MODELS = [
    {
      topic: 'Education & Technology',
      en: `It is undeniable that <mark class="v76-ev-hl">distance learning</mark> enables working adults to <mark class="v76-ev-hl">acquire practical skills</mark> flexibly; however, schools must still <mark class="v76-ev-hl">tailor the curriculum</mark> to foster a <mark class="v76-ev-hl">well-rounded education</mark>.`,
      vi: 'Không thể phủ nhận học từ xa giúp người đi làm tiếp thu kỹ năng thực tế linh hoạt; tuy nhiên nhà trường vẫn phải điều chỉnh chương trình học để mang lại nền giáo dục toàn diện.',
      bad: 'Online study is good for people learn skills, but school need make good program for student.',
      fix: 'Distance learning enables adults to acquire practical skills, yet schools must tailor the curriculum for a well-rounded education.',
      why: 'Thay từ lặp đơn giản bằng 4 cụm Collocation tủ Ngọc Bách → bật Lexical Resource lên 7.5–8.0.'
    },
    {
      topic: 'Environment & Government',
      en: `To <mark class="v76-ev-hl">tackle global warming</mark> effectively, authorities should <mark class="v76-ev-hl">allocate budgetary resources</mark> to <mark class="v76-ev-hl">renewable energy sources</mark> and <mark class="v76-ev-hl">subsidize public transport</mark> so commuters reduce daily emissions.`,
      vi: 'Để giải quyết hiệu quả nóng lên toàn cầu, chính quyền nên phân bổ ngân sách vào nguồn năng lượng tái tạo và trợ giá giao thông công cộng để người dân giảm khí thải hằng ngày.',
      bad: 'Government should give money for green energy and cheap bus to stop hot earth.',
      fix: 'Authorities should allocate budgetary resources to renewable energy sources and subsidize public transport to tackle global warming.',
      why: 'Dùng động từ học thuật (tackle, allocate, subsidize) thay cho "give money / stop".'
    },
    {
      topic: 'Health & Work-Life',
      en: `In modern cities, <mark class="v76-ev-hl">a sedentary lifestyle</mark> frequently harms <mark class="v76-ev-hl">mental well-being</mark>. Consequently, employers should encourage flexible shifts so staff can <mark class="v76-ev-hl">strike a work-life balance</mark> and <mark class="v76-ev-hl">take regular physical exercise</mark>.`,
      vi: 'Ở đô thị hiện đại, lối sống ít vận động thường gây hại sức khỏe tinh thần. Do đó, doanh nghiệp nên linh hoạt ca làm để nhân viên cân bằng công việc – cuộc sống và tập thể dục đều đặn.',
      bad: 'Sitting all day is bad for brain. Company should let worker have balance and do sport.',
      fix: 'A sedentary lifestyle harms mental well-being, so employers should help staff strike a work-life balance and take regular physical exercise.',
      why: 'Liên kết nhân quả "Consequently" + 4 collocation chuẩn giám khảo IELTS.'
    },
    {
      topic: 'AI & Society 2026–2027',
      en: `Although artificial intelligence helps firms <mark class="v76-ev-hl">streamline daily tasks</mark>, unchecked automation can <mark class="v76-ev-hl">pose ethical dilemmas</mark>. Therefore, governments must <mark class="v76-ev-hl">implement stricter legislation</mark> to <mark class="v76-ev-hl">safeguard algorithmic fairness</mark>.`,
      vi: 'Dù AI giúp doanh nghiệp tinh gọn công việc hằng ngày, tự động hóa thiếu kiểm soát có thể đặt ra lưỡng nan đạo đức. Do đó, chính phủ cần thực thi luật chặt chẽ để bảo vệ công bằng thuật toán.',
      bad: 'AI makes work faster, but it has bad problems so government must make strong laws.',
      fix: 'Although AI streamlines daily tasks, governments must implement stricter legislation to safeguard algorithmic fairness.',
      why: 'Câu phức nhượng bộ Band 8.0+ đúng trọng tâm đề nóng AI 2026–2027.'
    }
  ];

  /* IELTS Ngọc Bách Speaking Part 1–2–3 2026–2027 model answers */
  const NB_SPEAKING_MODELS = [
    { part: 'Part 1 · Weekends', q: 'What do you usually do on weekends?', a: 'After a hectic week, I love to put my feet up with a warm cup of tea and recharge my batteries by reading quietly.', vi: 'Sau tuần bận rộn, tôi thích gác chân nghỉ bên tách trà ấm và nạp năng lượng bằng cách đọc sách yên tĩnh.' },
    { part: 'Part 2 · A Useful Habit', q: 'Describe a habit that improved your life.', a: 'Off the top of my head, morning jogging really started to grow on me. It kills two birds with one stone by building up stamina and clearing my mind.', vi: 'Nghĩ ngay thì thói quen chạy sáng dần khiến tôi mê. Nó một mũi tên trúng hai đích: tăng sức bền và thư giãn đầu óc.' },
    { part: 'Part 3 · Online Learning', q: 'Will online courses replace traditional schools?', a: 'It is fair to say that distance learning is a double-edged sword. Admittedly it offers flexibility; however, on balance, human mentors remain irreplaceable.', vi: 'Công bằng mà nói học từ xa là con dao hai lưỡi. Nó linh hoạt thật nhưng xét tổng thể, người thầy trực tiếp vẫn không thể thay thế.' },
    { part: 'Part 2 · Travel', q: 'Describe a memorable trip you took.', a: 'Last summer we spent a fortnight off the beaten track, enjoying breathtaking scenery and sampling a little from each local dish.', vi: 'Hè rồi chúng tôi dành hai tuần đi nơi hoang sơ ít khách, ngắm cảnh đẹp đến nín thở và nếm thử chút mỗi món địa phương.' }
  ];

  function getBandPool(band) {
    const all = getGlobalVocab();
    const match = all.filter((item) => {
      const b = parseFloat(String(item.band || '5.0').split('-')[0]);
      if (isNaN(b)) return band === '4.0-5.0';
      if (band === '0-3.5') return b <= 4.5;
      if (band === '4.0-5.0') return b >= 4.0 && b <= 5.5;
      if (band === '5.5-6.5') return b >= 5.5 && b <= 6.8;
      return b >= 6.8;
    });
    return match.length >= 20 ? match : all;
  }

  function getSessionData(band, idx) {
    const dayNum = idx + 1;
    const isReview = dayNum % 6 === 0;
    const pool = getBandPool(band);
    if (isReview) {
      const prevItems = [];
      for (let k = Math.max(0, idx - 5); k < idx; k++) {
        const start = (k * 10) % Math.max(1, pool.length);
        if (pool[start]) prevItems.push(pool[start]);
      }
      const gList = GRAMMAR_BANK[band] || GRAMMAR_BANK['0-3.5'];
      const gQuiz = gList.slice(0, 2);
      const wModel = NB_WRITING_MODELS[(dayNum / 6 - 1) % NB_WRITING_MODELS.length];
      return { dayNum, isReview: true, theme: `Tổng ôn & Mini-test #${dayNum / 6} (Buổi ${dayNum - 5}–${dayNum - 1})`, reviewItems: prevItems, gQuiz, wModel };
    }

    const topicIdx = idx - Math.floor(idx / 6);
    const topic = TOPICS_25[topicIdx % TOPICS_25.length];
    const words = [];
    const targetCount = 10; // 10 rich words/collocations per session!
    const baseOffset = (topicIdx * targetCount) % Math.max(1, pool.length);
    for (let j = 0; j < targetCount; j++) {
      const it = pool[(baseOffset + j) % pool.length];
      if (it) words.push(it);
    }
    const gList = GRAMMAR_BANK[band] || GRAMMAR_BANK['0-3.5'];
    const gram = gList[topicIdx % gList.length];
    const wModel = NB_WRITING_MODELS[topicIdx % NB_WRITING_MODELS.length];
    const sModel = NB_SPEAKING_MODELS[topicIdx % NB_SPEAKING_MODELS.length];
    const lead = words[0] || { word: 'daily practice', ex: 'Consistent daily practice builds lasting fluency.', meaning: 'luyện tập hằng ngày' };
    const second = words[1] || lead;

    return {
      dayNum, isReview: false, theme: `Buổi ${dayNum} · ${topic}`, topic,
      words, gram, wModel, sModel,
      listenTxt: lead.ex || `We should practice ${lead.word} together with ${second.word} every day.`,
      listenQ: 'Trong câu vừa nghe, cụm từ khóa chính là gì?',
      listenOpts: [lead.word, second.word === lead.word ? 'morning traffic' : second.word, 'random hobby'],
      listenOk: 0
    };
  }

  function mountRoadmap() {
    const tab = document.getElementById('tab-dashboard');
    if (!tab || document.getElementById('v80-roadmap-card')) return;
    document.body.classList.add('v80-active');

    const card = document.createElement('div');
    card.id = 'v80-roadmap-card';

    const render = () => {
      const b = getBand();
      const totalDays = 30;
      const dayIdx = Math.min(totalDays - 1, Math.max(0, Number(state.dayByBand[b] || 0)));
      const d = getSessionData(b, dayIdx);
      const isQuick = state.mode === 'quick';
      const lessonKey = `${b}_${dayIdx}`;
      const isDone = !!state.lessonsDone[lessonKey];
      const sDone = (n) => !!state.stepsDone[`${lessonKey}_${n}`];
      const bandDoneCount = Array.from({ length: totalDays }, (_, i) => state.lessonsDone[`${b}_${i}`]).filter(Boolean).length;
      const allDoneCount = VALID_BANDS.reduce((acc, bk) => (
        acc + Array.from({ length: totalDays }, (_, i) => state.lessonsDone[`${bk}_${i}`]).filter(Boolean).length
      ), 0);
      const pct = Math.round((bandDoneCount / totalDays) * 100);
      const mIdx = Math.min(11, Math.max(0, Number(state.monthIdx || 0)));
      const curM = MONTHS_2027[mIdx];
      const livePoolSize = getGlobalVocab().length;

      const mainBody = d.isReview ? `
        <div class="v79-step" style="margin-top:10px;border-color:#d97706;background:rgba(245,158,11,0.06)">
          <div class="v79-step-head">
            <span class="v79-step-title" style="color:#b45309">📝 MINI-TEST 4 PHẦN (TỪ VỰNG + NGỮ PHÁP + NGHE + WRITING)</span>
            <span class="v65-pill" id="v80-quiz-score">Chưa chấm</span>
          </div>

          <div style="font-weight:800;font-size:12.5px">Phần 1 · Từ vựng đã học (5 câu)</div>
          ${d.reviewItems.map((it, qi) => {
            const distractors = getBandPool(b).filter((x) => x.word !== it.word).slice(qi * 2, qi * 2 + 2);
            const opts = [it.meaning, ...(distractors.map((x) => x.meaning || 'ý khác'))];
            const rot = (qi % opts.length);
            const shuffled = opts.map((_, k) => opts[(k + rot) % opts.length]);
            const okPos = shuffled.indexOf(it.meaning);
            return `
              <div class="v80-quiz-item" data-v80-qi="v${qi}" data-v80-ok="${okPos}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                  <strong>${qi + 1}. ${esc(it.word)}</strong>
                  <button type="button" class="v76-btn pri" data-v80-uk="${esc(it.word)}" style="padding:2px 7px;min-height:24px">UK</button>
                </div>
                ${shuffled.map((op, oi) => `<button type="button" class="v80-q-opt" data-v80-ans="${oi}">${esc(String(op).split(/[;(]/)[0])}</button>`).join('')}
              </div>
            `;
          }).join('')}

          <div style="font-weight:800;font-size:12.5px;margin-top:8px">Phần 2 · Ngữ pháp &amp; Bẫy hay sai (2 câu)</div>
          ${d.gQuiz.map((gq, gi) => `
            <div class="v80-quiz-item" data-v80-qi="g${gi}" data-v80-ok="${gq.ok}">
              <div><strong>${gi + 1}. ${esc(gq.q)}</strong> <span style="font-size:11.5px;color:#b91c1c">(${esc(gq.trap)})</span></div>
              ${gq.opts.map((op, oi) => `<button type="button" class="v80-q-opt" data-v80-ans="${oi}">${esc(op)}</button>`).join('')}
            </div>
          `).join('')}

          <div style="font-weight:800;font-size:12.5px;margin-top:8px">Phần 3 · Nghe nhanh (UK / Chậm)</div>
          <div class="v80-quiz-item">
            <div class="v76-btns">
              <button type="button" class="v76-btn pri" data-v80-uk="${esc(d.reviewItems[0]?.ex || d.wModel.fix)}">🔊 Nghe UK</button>
              <button type="button" class="v76-btn" data-v80-sl="${esc(d.reviewItems[0]?.ex || d.wModel.fix)}">🐢 Chậm 0.72×</button>
            </div>
            <div style="font-size:12px;margin-top:4px;color:var(--text-secondary)">Gợi ý: nghe kỹ collocation chính được đọc trong câu.</div>
          </div>

          <div style="font-weight:800;font-size:12.5px;margin-top:8px">Phần 4 · Sửa lỗi Writing Task 2 chuẩn Ngọc Bách</div>
          <div class="v80-quiz-item">
            <div style="color:#b91c1c;font-size:12.5px"><strong>Câu lỗi:</strong> “${esc(d.wModel.bad)}”</div>
            <button type="button" class="v76-btn pri" id="v80-rev-wfix" style="margin-top:6px">Xem bản sửa Band 7.5+ &amp; giải thích</button>
            <div id="v80-rev-wout"></div>
          </div>
        </div>
      ` : `
        <div class="v79-steps ${isQuick ? '' : 'full-cols'}">
          <!-- STEP 1: 10 REAL VOCAB ITEMS -->
          <div class="v79-step v79-step-wide ${sDone(1) ? 'step-done' : ''}">
            <div class="v79-step-head">
              <span class="v79-step-title">1️⃣ Từ vựng &amp; Collocation buổi này (${d.words.length} mục từ kho ${livePoolSize.toLocaleString('vi-VN')} từ thật)</span>
              <label class="v79-chk"><input type="checkbox" data-v80-st="1" ${sDone(1) ? 'checked' : ''} /> Xong</label>
            </div>
            <div class="v80-vgrid">
              ${d.words.map((v, vi) => {
                const isHigh = parseFloat(String(v.band || '5')) >= 7.0 || vi >= 5;
                return `
                  <div class="v79-vocab-mini">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px">
                      <div>
                        <span class="v65-pill" style="font-size:9.5px;padding:1px 6px">${isHigh ? '🚀 Ăn điểm 7.0–7.5' : '⭐ Cốt lõi'}</span>
                        <div style="font-weight:800;font-size:13.5px;margin-top:2px">${esc(v.word)}</div>
                      </div>
                      <div class="v76-btns">
                        <button type="button" class="v76-btn pri" data-v80-uk="${esc(v.word)}" style="padding:2px 6px;min-height:24px">UK</button>
                        <button type="button" class="v76-btn" data-v80-us="${esc(v.word)}" style="padding:2px 6px;min-height:24px">US</button>
                      </div>
                    </div>
                    <div style="font-size:11px;color:var(--text-secondary)">${esc(v.ipa || '')} · Band ${esc(v.band || b)} · ${esc(v.topic || d.topic)}</div>
                    <div>🇻🇳 <strong>${esc(String(v.meaning || '').split(/[;]/)[0])}</strong></div>
                    ${v.ex ? `<div style="font-size:11.5px;margin-top:2px"><em>“${esc(v.ex)}”</em> <button type="button" class="v76-btn" data-v80-uk="${esc(v.ex)}" style="padding:1px 5px;min-height:22px">🔊</button></div>` : ''}
                    ${v.exVi ? `<div style="font-size:11px;color:var(--text-secondary)">↳ ${esc(v.exVi)}</div>` : ''}
                    ${v.tip ? `<div style="font-size:11px;color:var(--accent);font-weight:700;margin-top:2px">💡 ${esc(v.tip)}</div>` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- STEP 2: GRAMMAR + TRAP -->
          <div class="v79-step ${sDone(2) ? 'step-done' : ''}">
            <div class="v79-step-head">
              <span class="v79-step-title">2️⃣ Ngữ pháp áp dụng &amp; Bẫy hay sai</span>
              <label class="v79-chk"><input type="checkbox" data-v80-st="2" ${sDone(2) ? 'checked' : ''} /> Xong</label>
            </div>
            <div style="font-size:12.5px;line-height:1.5">${esc(d.gram.r)}</div>
            <div class="v80-trap">⚠️ <strong>Bẫy hay sai:</strong> ${esc(d.gram.trap)}</div>
            <div class="v79-vocab-mini"><em>“${esc(d.gram.ex)}”</em> <button type="button" class="v76-btn" data-v80-uk="${esc(d.gram.ex)}" style="padding:2px 6px;min-height:24px;margin-left:4px">🔊</button></div>
          </div>

          ${!isQuick ? `
          <!-- STEP 3: LISTEN / READ -->
          <div class="v79-step ${sDone(3) ? 'step-done' : ''}">
            <div class="v79-step-head">
              <span class="v79-step-title">3️⃣ Nghe / Đọc ngắn</span>
              <label class="v79-chk"><input type="checkbox" data-v80-st="3" ${sDone(3) ? 'checked' : ''} /> Xong</label>
            </div>
            <div class="v76-btns">
              <button type="button" class="v76-btn pri" data-v80-uk="${esc(d.listenTxt)}" style="min-height:28px">🔊 Nghe UK</button>
              <button type="button" class="v76-btn" data-v80-sl="${esc(d.listenTxt)}" style="min-height:28px">🐢 Chậm</button>
            </div>
            <div style="font-size:12.5px;font-weight:700">${esc(d.listenQ)}</div>
            <div class="v76-btns">
              ${d.listenOpts.map((op, oi) => `<button type="button" class="v76-btn" data-v80-lopt="${oi}">${esc(op)}</button>`).join('')}
            </div>
            <div id="v80-l-fb"></div>
          </div>

          <!-- STEP 4: WRITING TASK 2 NGỌC BÁCH MODEL (60% PRIORITY) -->
          <div class="v79-step v79-step-wide ${sDone(4) ? 'step-done' : ''}">
            <div class="v79-step-head">
              <span class="v79-step-title">4️⃣ Writing Task 2 chuẩn IELTS Ngọc Bách · ${esc(d.wModel.topic)}</span>
              <label class="v79-chk"><input type="checkbox" data-v80-st="4" ${sDone(4) ? 'checked' : ''} /> Xong</label>
            </div>
            <div class="v76-passage" style="font-size:13px">${d.wModel.en}</div>
            <div style="font-size:12px;color:var(--text-secondary)">↳ ${esc(d.wModel.vi)}</div>
            <textarea class="v79-textarea" id="v80-w-in" placeholder="Tự viết 1–2 câu dùng lại ít nhất 1 cụm tô vàng hoặc từ khóa của buổi..."></textarea>
            <div class="v76-btns">
              <button type="button" class="v76-btn pri" id="v80-w-chk">Kiểm tra từ khóa</button>
              <button type="button" class="v76-btn" data-v80-uk="${esc(d.wModel.fix)}">🔊 Nghe bản chuẩn</button>
            </div>
            <div id="v80-w-fb"></div>
          </div>
          ` : ''}

          <!-- STEP 5: SPEAKING PART 1–3 NGỌC BÁCH (60% PRIORITY) -->
          <div class="v79-step v79-step-wide ${sDone(5) ? 'step-done' : ''}">
            <div class="v79-step-head">
              <span class="v79-step-title">${isQuick ? '3️⃣' : '5️⃣'} Speaking Ngọc Bách 2026–2027 · ${esc(d.sModel.part)}</span>
              <label class="v79-chk"><input type="checkbox" data-v80-st="5" ${sDone(5) ? 'checked' : ''} /> Xong</label>
            </div>
            <div style="font-size:13px;font-weight:700">${esc(d.sModel.q)}</div>
            <div class="v79-vocab-mini">
              <em>“${esc(d.sModel.a)}”</em>
              <div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px">↳ ${esc(d.sModel.vi)}</div>
              <div class="v76-btns" style="margin-top:6px">
                <button type="button" class="v76-btn pri" data-v80-uk="${esc(d.sModel.a)}">🔊 UK</button>
                <button type="button" class="v76-btn" data-v80-sl="${esc(d.sModel.a)}">🐢 Chậm 0.72×</button>
              </div>
            </div>
          </div>
        </div>
      `;

      card.innerHTML = `
        <div class="v80-cd-banner">
          <div>
            <div style="font-size:11.5px;font-weight:800;color:var(--accent)">⏳ ĐẾM NGƯỢC KỲ THI IELTS THÁNG 12/2027 · ĐÍCH 7.0–7.5 (60% WRITING &amp; SPEAKING)</div>
            <div style="font-size:12px;color:var(--text-secondary)">Kho từ thật đang kết nối: <b>${livePoolSize.toLocaleString('vi-VN')} mục</b> · Tiến độ toàn khóa: <b>${allDoneCount}/120 buổi</b></div>
          </div>
          <div class="v80-cd-num">Còn ${daysToExam()} ngày</div>
        </div>

        <div class="v80-month-strip">
          ${MONTHS_2027.map((mo, i) => `
            <button type="button" class="v80-m-pill ${i === mIdx ? 'active' : ''}" data-v80-m="${i}">T${mo.m}</button>
          `).join('')}
        </div>
        <div class="v80-m-detail"><strong>${esc(curM.title)}:</strong> ${esc(curM.goal)}</div>

        <div class="v79-top-row">
          <div>
            <span class="v51-j-badge">🎓 v81 · GIÁO ÁN 120 BUỔI (10 CỤM/BUỔI) · ${esc(BAND_LABELS[b].toUpperCase())}</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin:4px 0 0">${esc(d.theme)}</h3>
          </div>
          <div class="v79-mode-switch">
            <button type="button" class="v79-mode-btn ${isQuick ? 'active' : ''}" data-v80-mode="quick">⚡ Bận 10p</button>
            <button type="button" class="v79-mode-btn ${!isQuick ? 'active' : ''}" data-v80-mode="full">📚 Đủ 30–45p</button>
          </div>
        </div>

        <div class="v79-prog-wrap">
          <div class="v79-prog-meta">
            <span>Chặng ${esc(b)}: <b>${bandDoneCount}/30 buổi</b> (${pct}%)</span>
            <span>📝 Ngày 6, 12, 18, 24, 30 = Mini-test 4 phần</span>
          </div>
          <div class="v79-prog-track"><div class="v79-prog-fill" style="width:${pct}%"></div></div>
        </div>

        <div class="v80-day-grid">
          ${Array.from({ length: totalDays }, (_, i) => {
            const rev = (i + 1) % 6 === 0;
            const dn = !!state.lessonsDone[`${b}_${i}`];
            return `<button type="button" class="v80-day-btn ${rev ? 'review-day' : ''} ${i === dayIdx ? 'active' : ''} ${dn ? 'done' : ''}" data-v80-day="${i}">${dn ? '✅' : (rev ? '📝' : '')}${i + 1}</button>`;
          }).join('')}
        </div>

        ${mainBody}

        <div class="v79-footer">
          <button type="button" class="v76-btn pri" id="v80-finish-day">${isDone ? '✅ Đã hoàn thành buổi này' : '✓ Hoàn thành buổi học'}</button>
          ${dayIdx < totalDays - 1 ? `<button type="button" class="v76-btn" id="v80-next-day">Sang Buổi ${dayIdx + 2} →</button>` : `<span style="font-size:12px;font-weight:800;color:var(--accent)">🏆 Hoàn tất trọn 30 buổi chặng ${esc(b)}!</span>`}
        </div>
      `;

      // Wire events
      card.querySelectorAll('[data-v80-m]').forEach((btn) => { btn.onclick = () => { state.monthIdx = Number(btn.dataset.v80M); saveState(); render(); }; });
      card.querySelectorAll('[data-v80-mode]').forEach((btn) => { btn.onclick = () => { state.mode = btn.dataset.v80Mode; saveState(); render(); }; });
      card.querySelectorAll('[data-v80-day]').forEach((btn) => { btn.onclick = () => { state.dayByBand[b] = Number(btn.dataset.v80Day); saveState(); render(); }; });
      card.querySelectorAll('[data-v80-uk]').forEach((btn) => { btn.onclick = () => say(btn.dataset.v80Uk, 'en-GB', 0.92); });
      card.querySelectorAll('[data-v80-us]').forEach((btn) => { btn.onclick = () => say(btn.dataset.v80Us, 'en-US', 0.92); });
      card.querySelectorAll('[data-v80-sl]').forEach((btn) => { btn.onclick = () => say(btn.dataset.v80Sl, 'en-GB', 0.72); });
      card.querySelectorAll('[data-v80-st]').forEach((cb) => { cb.onchange = () => { state.stepsDone[`${lessonKey}_${cb.dataset.v80St}`] = cb.checked; saveState(); render(); }; });

      card.querySelectorAll('[data-v80-lopt]').forEach((btn) => {
        btn.onclick = () => {
          const ok = Number(btn.dataset.v80Lopt) === d.listenOk;
          card.querySelector('#v80-l-fb').innerHTML = `<div class="v76-fb ${ok ? 'ok' : 'bad'}">${ok ? '✅ Chính xác!' : `❌ Đáp án: <b>${esc(d.listenOpts[d.listenOk])}</b>.`}</div>`;
        };
      });

      const wChk = card.querySelector('#v80-w-chk');
      if (wChk) {
        wChk.onclick = () => {
          const txt = (card.querySelector('#v80-w-in').value || '').toLowerCase();
          const hit = (d.words || []).find((v) => txt.includes(String(v.word || '').toLowerCase().split(' ')[0]));
          card.querySelector('#v80-w-fb').innerHTML = `<div class="v76-fb ${hit ? 'ok' : 'bad'}">${hit ? `✅ Tuyệt vời! Bạn đã lồng đúng từ khóa <b>${esc(hit.word)}</b>.` : '💡 Gợi ý: thêm ít nhất 1 cụm từ khóa buổi này vào câu nhé!'}</div>`;
        };
      }

      if (d.isReview) {
        const answers = {};
        const totalQ = d.reviewItems.length + d.gQuiz.length;
        card.querySelectorAll('.v80-quiz-item[data-v80-qi]').forEach((qiEl) => {
          const qi = qiEl.dataset.v80Qi;
          const ok = Number(qiEl.dataset.v80Ok);
          qiEl.querySelectorAll('[data-v80-ans]').forEach((ob) => {
            ob.onclick = () => {
              const pick = Number(ob.dataset.v80Ans);
              qiEl.querySelectorAll('[data-v80-ans]').forEach((x) => x.classList.remove('correct', 'wrong'));
              ob.classList.add(pick === ok ? 'correct' : 'wrong');
              if (pick !== ok) qiEl.querySelectorAll('[data-v80-ans]')[ok]?.classList.add('correct');
              answers[qi] = pick === ok;
              const score = Object.values(answers).filter(Boolean).length;
              card.querySelector('#v80-quiz-score').textContent = `Điểm: ${score}/${totalQ}`;
            };
          });
        });
        const wBtn = card.querySelector('#v80-rev-wfix');
        if (wBtn) wBtn.onclick = () => {
          card.querySelector('#v80-rev-wout').innerHTML = `<div class="v76-explain-panel"><strong style="color:#15803d">Bản sửa Band 7.5+:</strong> “${esc(d.wModel.fix)}”<div style="margin-top:3px">💡 ${esc(d.wModel.why)}</div></div>`;
        };
      }

      const fin = card.querySelector('#v80-finish-day');
      if (fin) fin.onclick = () => { state.lessonsDone[lessonKey] = !state.lessonsDone[lessonKey]; saveState(); render(); };
      const nxt = card.querySelector('#v80-next-day');
      if (nxt) nxt.onclick = () => { state.dayByBand[b] = dayIdx + 1; saveState(); render(); };
    };

    render();
    document.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest && e.target.closest('[data-v76-band]');
      if (btn) setTimeout(render, 60);
    });
    tab.insertBefore(card, tab.firstChild);
  }

  function boot() {
    setTimeout(mountRoadmap, 1250);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
