/* ==========================================================================
   Lucas Band 8.0 — Upgrade v80 JS (120-Session Roadmap · Target Band 7.0–7.5)
   - Countdown to December 2027 IELTS Exam + 12-Month Plan (T1 → T12/2027)
   - 120 Rich Sessions (30 Sessions × 4 Bands: 0-3.5 | 4.0-5.0 | 5.5-6.5 | 7.0-8.0)
     • Every 6th session (Buổi 6, 12, 18, 24, 30) = Tổng ôn & Mini-test chấm điểm
     • Regular sessions pull 4-5 real IELTS vocab/collocations + Grammar + Trap
       + Listening/Reading mini-passage + Writing Task 1/2 outline + Speaking Part 2 Cue Card
   - Migrates existing v79 progress seamlessly. Zero data loss.
   - Syncs live with #v76-band-bar. Theme-safe (all 7 themes) & v74 audio-safe.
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

  const MONTHS_2027 = [
    { m: 1, title: 'T1/2027 · Dựng nền', goal: 'Chốt nền tảng ngữ pháp cốt lõi, 150+ cụm đời thường, làm quen phát âm UK/US & Shadowing 10p/ngày.', band: '0-3.5' },
    { m: 2, title: 'T2/2027 · Phản xạ câu', goal: 'Ghép câu đơn → câu phức cơ bản (because/so/although), luyện Nghe điền số/tên không sai chính tả.', band: '0-3.5' },
    { m: 3, title: 'T3/2027 · Nền tảng 4.5', goal: 'Mở rộng Collocation chủ đề Study, Work, Health, Travel. Luyện Speaking Part 1 trả lời 2–3 câu rõ ý.', band: '4.0-5.0' },
    { m: 4, title: 'T4/2027 · Tăng tốc 5.0', goal: 'Thành thạo công thức Writing Task 1 xu hướng cơ bản (S+V+Adv) và Reading TRUE/FALSE định vị bằng chứng.', band: '4.0-5.0' },
    { m: 5, title: 'T5/2027 · Bước nhảy 5.5', goal: 'Bật mạnh paraphrase cơ bản, nối câu mượt Writing Task 2 dạng Opinion & Discussion.', band: '5.5-6.5' },
    { m: 6, title: 'T6/2027 · Ổn định 6.0', goal: 'Luyện sâu Listening bẫy đổi ý (Multiple Choice) và Speaking Part 2 Cue Card nói đủ 2 phút.', band: '5.5-6.5' },
    { m: 7, title: 'T7/2027 · Bật 6.5+', goal: 'Hoàn thiện 4 tiêu chí Writing (TR/CC/LR/GRA), luyện sửa lỗi Clinic mỗi ngày để giảm lỗi ngữ pháp nhỏ.', band: '5.5-6.5' },
    { m: 8, title: 'T8/2027 · Bứt phá 7.0', goal: 'Nạp Collocation C1 chủ đề nóng (AI, Green Economy, Mental Health), luyện phản biện Speaking Part 3.', band: '7.0-8.0' },
    { m: 9, title: 'T9/2027 · Sâu Writing 7.5', goal: 'Viết trọn bài Task 1 + Task 2 bấm giờ 60 phút (3 bài/tuần), ưu tiên mệnh đề quan hệ & đảo ngữ chuẩn.', band: '7.0-8.0' },
    { m: 10, title: 'T10/2027 · Sâu Speaking 7.5', goal: 'Shadowing Idioms tự nhiên, giữ nhịp nói trôi chảy & phản xạ câu hỏi 2 chiều không ngập ngừng.', band: '7.0-8.0' },
    { m: 11, title: 'T11/2027 · Tổng duyệt đề', goal: 'Thi thử Full 4 kỹ năng bấm giờ thật 2 lần/tuần, vá toàn bộ lỗ hổng từ nhật ký lỗi sai.', band: '7.0-8.0' },
    { m: 12, title: 'T12/2027 · Chốt Band!', goal: 'Ôn nhẹ từ hay sai, giữ tâm lý vững vàng & ngủ đủ giấc trước ngày thi thật. Đích 7.0–7.5!', band: '7.0-8.0' }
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
      // Migrate existing v79 progress so user loses NOTHING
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
    const diff = EXAM_DATE.getTime() - Date.now();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }

  /* ========================================================================
     BAND-MATCHED TOPIC, GRAMMAR, WRITING & SPEAKING BLUEPRINTS (30/BAND)
     ======================================================================== */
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
      { r: 'Hiện tại đơn: I/You/We/They + V; He/She/It + V-s/es.', trap: 'Hay quên "-s" khi chủ ngữ là He / She / It.', ex: 'She wakes up early and studies English daily.' },
      { r: 'Quá khứ đơn: việc đã xong hôm qua/tuần trước dùng V-ed hoặc V2.', trap: 'Hay giữ nguyên động từ hiện tại dù có "yesterday".', ex: 'Yesterday I visited my grandparents and cooked dinner.' },
      { r: 'Dùng "like / enjoy / love + V-ing" nói sở thích.', trap: 'Tránh nói "I like watch TV" (thiếu -ing).', ex: 'I enjoy listening to soft music after work.' },
      { r: 'Dùng "because" nêu lý do, KHÔNG đi kèm "so" cùng câu.', trap: 'Hay dịch thô "Because..., so...".', ex: 'I stayed home because it rained heavily.' },
      { r: 'Giới từ đi với động từ: listen TO, wait FOR, look AT.', trap: 'Hay thiếu giới từ "to" sau "listen".', ex: 'We listen to short English podcasts every night.' }
    ],
    '4.0-5.0': [
      { r: 'So sánh hơn: tính từ ngắn + -er / more + tính từ dài + than.', trap: 'Tránh "more fast" — đúng phải là "faster".', ex: 'Cycling is healthier than taking a motorbike.' },
      { r: 'Cấu trúc "It takes + thời gian + to V".', trap: 'Hay quên "to" trước động từ chính.', ex: 'It takes twenty minutes to review five phrases.' },
      { r: 'Câu bị động đơn giản: S + can be + V3/ed.', trap: 'Hay quên "be" sau "can" trong câu bị động.', ex: 'Plastic bottles can be recycled easily at home.' },
      { r: 'Dùng "to + V" hoặc "so that + S + can" chỉ mục đích.', trap: 'Hay viết "for buy books" thay vì "to buy books".', ex: 'I save money so that I can buy good books.' },
      { r: 'Collocation chuẩn: MAKE friends, DO homework, TAKE a break.', trap: 'Hay nhầm "do friends / make homework".', ex: 'Taking a short break helps me focus much better.' }
    ],
    '5.5-6.5': [
      { r: 'Mệnh đề nhượng bộ "Although + S + V, S + V".', trap: 'TUYỆT ĐỐI bỏ "but" khi đã có "Although".', ex: 'Although remote work is flexible, it requires discipline.' },
      { r: 'Mệnh đề quan hệ: "who" cho người, "which" cho sự vật.', trap: 'Hay dùng nhầm "who" cho "app / policy / city".', ex: 'Apps which track habits help learners stay consistent.' },
      { r: 'V-ing làm chủ ngữ luôn đi với động từ số ít.', trap: 'Hay chia "helps" thành "help" sai chủ ngữ.', ex: 'Prioritizing sleep improves daytime concentration.' },
      { r: 'Dùng "By + V-ing" đầu câu để nêu giải pháp Task 2.', trap: 'Hay viết "By reduce" thay vì "By reducing".', ex: 'By expanding bike lanes, cities reduce smog.' },
      { r: 'Dùng "While" đầu câu để đối chiếu hai mặt tự nhiên.', trap: 'Viết câu rời rạc thiếu liên kết Coherence.', ex: 'While malls are modern, local markets feel warmer.' }
    ],
    '7.0-8.0': [
      { r: 'Cấu trúc "Despite + N/V-ing" (nâng cấp học thuật).', trap: 'Không viết "Despite it rained" — phải là "Despite the rain".', ex: 'Despite rising costs, demand for green tech remains high.' },
      { r: 'Đảo ngữ "Not only does/can + S + V, but it also + V".', trap: 'Quên đảo trợ động từ khi đưa "Not only" lên đầu câu.', ex: 'Not only does solar cut bills, but it also lowers emissions.' },
      { r: 'Mệnh đề phân từ hiện tại: "V-ing..., S + V".', trap: 'Hai vế phải cùng 1 chủ ngữ thực hiện hành động.', ex: 'Addressing root causes, governments build lasting safety.' },
      { r: 'Cấu trúc đối chiếu C1: "S1 + V1, whereas S2 + V2".', trap: 'Dùng quá nhiều "but" làm giảm điểm Coherence.', ex: 'Retraining helps workers, whereas neglect widens inequality.' },
      { r: 'Bác bỏ tinh tế: "Far from + V-ing, S + V".', trap: 'Dùng động từ nguyên mẫu sau "far from" (sai).', ex: 'Far from harming culture, travel fosters mutual respect.' }
    ]
  };

  const WRITING_TEMPLATES = {
    '0-3.5': 'Task 1/2 cơ bản: Mở ý trực tiếp → Nêu 1 lý do bằng "because" → Cho 1 ví dụ "For example," (tối thiểu 2 câu chắc ngữ pháp).',
    '4.0-5.0': 'Task 2 khung 4 câu: Quan điểm (In my opinion...) → Lý do (The main reason is...) → Ví dụ (For instance...) → Chốt ngắn (Therefore...).',
    '5.5-6.5': 'Task 1: S + rose/fell + adv (from X to Y). Task 2 PEEL: Point → Explain → Example → Link rõ ràng.',
    '7.0-8.0': 'Task 1: Time/Place witnessed a dramatic surge, peaking at X. Task 2: Thesis cân bằng 2 chiều (Admittedly..., however on balance...) + Collocation C1.'
  };

  const SPEAKING_FRAMES = {
    '0-3.5': 'Mở ý: "Yes, I really like..." → Lý do: "because it is easy and fun." → Ví dụ: "For example, I do it every week."',
    '4.0-5.0': 'Mở ý: "To be honest, I tend to..." → Phát triển: "On top of that, it helps me..." → Chốt: "So I really enjoy it."',
    '5.5-6.5': 'Cue Card 2p: Mở đề ("Off the top of my head...") → Kể chi tiết (When/Where/Why) → Cảm nhận ("What struck me most was...") → Chốt.',
    '7.0-8.0': 'Part 2–3 Band 7.5+: Mở ("It is fair to say that...") → Thừa nhận 2 chiều ("Admittedly..., yet...") → Idiom tự nhiên → Chốt ("By and large, it has genuinely paid off.").'
  };

  /* Build a clean band-bucketed pool from BASE_VOCAB so all 120 sessions get real words */
  function getBandPool(band) {
    const all = Array.isArray(window.BASE_VOCAB) ? window.BASE_VOCAB : [];
    const match = all.filter((item) => {
      const b = parseFloat(String(item.band || '5.0').split('-')[0]);
      if (isNaN(b)) return band === '4.0-5.0';
      if (band === '0-3.5') return b <= 4.0;
      if (band === '4.0-5.0') return b >= 4.0 && b <= 5.5;
      if (band === '5.5-6.5') return b >= 5.5 && b <= 6.8;
      return b >= 6.8;
    });
    return match.length >= 20 ? match : all.slice(0, 80);
  }

  function getSessionData(band, idx) {
    const dayNum = idx + 1; // 1..30
    const isReview = dayNum % 6 === 0; // Days 6, 12, 18, 24, 30
    const pool = getBandPool(band);
    if (isReview) {
      // Review session pulls 5 items from the previous 5 sessions
      const prevItems = [];
      for (let k = idx - 5; k < idx; k++) {
        if (k < 0) continue;
        const start = (k * 4) % Math.max(1, pool.length);
        if (pool[start]) prevItems.push(pool[start]);
      }
      return { dayNum, isReview: true, theme: `Tổng ôn & Mini-test #${dayNum / 6} (Buổi ${dayNum - 5}–${dayNum - 1})`, reviewItems: prevItems };
    }

    const topicIdx = idx - Math.floor(idx / 6); // 0..24
    const topic = TOPICS_25[topicIdx % TOPICS_25.length];
    const words = [];
    const count = 4;
    const baseOffset = (topicIdx * count) % Math.max(1, pool.length);
    for (let j = 0; j < count; j++) {
      const it = pool[(baseOffset + j) % pool.length];
      if (it) words.push(it);
    }
    const gList = GRAMMAR_BANK[band] || GRAMMAR_BANK['0-3.5'];
    const gram = gList[topicIdx % gList.length];
    const lead = words[0] || { word: 'daily practice', ex: 'Consistent daily practice builds lasting fluency.', exVi: 'Luyện tập đều đặn mỗi ngày tạo sự trôi chảy bền vững.', meaning: 'luyện tập hằng ngày' };
    const second = words[1] || lead;

    return {
      dayNum,
      isReview: false,
      theme: `Buổi ${dayNum} · ${topic}`,
      topic,
      words,
      gram,
      listenTxt: lead.ex || `We should practice ${lead.word} together with ${second.word} every day.`,
      listenQ: `Trong câu vừa nghe, cụm từ khóa chính là gì?`,
      listenOpts: [lead.word, second.word === lead.word ? 'morning traffic' : second.word, 'random hobby'],
      listenOk: 0,
      writePrompt: `Viết 1 câu dùng ít nhất 1 từ khóa của buổi (${words.slice(0, 2).map((x) => `"${x.word}"`).join(' hoặc ')}) — áp dụng đúng khung Writing chặng ${band}:`,
      writeOutline: WRITING_TEMPLATES[band],
      writeModel: lead.ex || `To improve steadily, I focus on ${lead.word} in my daily life.`,
      speakQ: band === '7.0-8.0'
        ? `How important is "${topic}" in modern society? Give a balanced 2-sided answer.`
        : `Tell me about your experience with "${topic}" (2–3 sentences).`,
      speakFrame: SPEAKING_FRAMES[band],
      speakModel: second.ex || lead.ex || `To be honest, ${lead.word} plays an important role in my routine.`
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

      const mainBody = d.isReview ? `
        <div class="v79-step" style="margin-top:10px;border-color:#d97706;background:rgba(245,158,11,0.06)">
          <div class="v79-step-head">
            <span class="v79-step-title" style="color:#b45309">📝 MINI-TEST CHỐT 5 BUỔI (KIỂM TRA NHỚ LÂU)</span>
            <span class="v65-pill">${d.reviewItems.length} câu</span>
          </div>
          <div style="font-size:12.5px">Chọn đúng nghĩa tiếng Việt của 5 từ/cụm trọng tâm đã học ở 5 buổi trước:</div>
          <div id="v80-quiz-score" style="font-weight:800;font-size:13px;color:var(--accent)"></div>
          ${d.reviewItems.map((it, qi) => {
            const distractors = getBandPool(b).filter((x) => x.word !== it.word).slice(qi * 2, qi * 2 + 2);
            const opts = [it.meaning, ...(distractors.map((x) => x.meaning || 'ý khác'))];
            const rot = (qi % opts.length);
            const shuffled = opts.map((_, k) => opts[(k + rot) % opts.length]);
            const okPos = shuffled.indexOf(it.meaning);
            return `
              <div class="v80-quiz-item" data-v80-qi="${qi}" data-v80-ok="${okPos}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                  <strong>Câu ${qi + 1}: ${esc(it.word)}</strong>
                  <button type="button" class="v76-btn pri" data-v80-uk="${esc(it.word)}" style="padding:2px 7px;min-height:24px">UK</button>
                </div>
                ${shuffled.map((op, oi) => `<button type="button" class="v80-q-opt" data-v80-ans="${oi}">${esc(String(op).split(/[;(]/)[0])}</button>`).join('')}
              </div>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="v79-steps ${isQuick ? '' : 'full-cols'}">
          <!-- STEP 1: 4 REAL VOCAB ITEMS -->
          <div class="v79-step v79-step-wide ${sDone(1) ? 'step-done' : ''}">
            <div class="v79-step-head">
              <span class="v79-step-title">1️⃣ Từ vựng &amp; Collocation buổi này (${d.words.length} cụm · gấp đôi v79)</span>
              <label class="v79-chk"><input type="checkbox" data-v80-st="1" ${sDone(1) ? 'checked' : ''} /> Xong</label>
            </div>
            <div class="v80-vgrid">
              ${d.words.map((v) => `
                <div class="v79-vocab-mini">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                    <strong>${esc(v.word)}</strong>
                    <div class="v76-btns">
                      <button type="button" class="v76-btn pri" data-v80-uk="${esc(v.word)}" style="padding:2px 6px;min-height:24px">UK</button>
                      <button type="button" class="v76-btn" data-v80-us="${esc(v.word)}" style="padding:2px 6px;min-height:24px">US</button>
                    </div>
                  </div>
                  <div style="font-size:11px;color:var(--text-secondary)">${esc(v.ipa || '')} · Band ${esc(v.band || b)}</div>
                  <div>🇻🇳 <strong>${esc(String(v.meaning || '').split(/[;]/)[0])}</strong></div>
                  ${v.ex ? `<div style="font-size:11.5px;margin-top:2px"><em>“${esc(v.ex)}”</em> <button type="button" class="v76-btn" data-v80-uk="${esc(v.ex)}" style="padding:1px 5px;min-height:22px">🔊</button></div>` : ''}
                  ${v.exVi ? `<div style="font-size:11px;color:var(--text-secondary)">↳ ${esc(v.exVi)}</div>` : ''}
                </div>
              `).join('')}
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
              <span class="v79-step-title">3️⃣ Nghe / Đọc thực chiến</span>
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

          <!-- STEP 4: WRITING TASK 1/2 -->
          <div class="v79-step v79-step-wide ${sDone(4) ? 'step-done' : ''}">
            <div class="v79-step-head">
              <span class="v79-step-title">4️⃣ Writing thực chiến (dàn ý chuẩn 7.0–7.5)</span>
              <label class="v79-chk"><input type="checkbox" data-v80-st="4" ${sDone(4) ? 'checked' : ''} /> Xong</label>
            </div>
            <div class="v80-outline">📋 <strong>Khung dàn ý:</strong> ${esc(d.writeOutline)}</div>
            <div style="font-size:12.5px">${esc(d.writePrompt)}</div>
            <textarea class="v79-textarea" id="v80-w-in" placeholder="Gõ 1–2 câu của bạn vào đây..."></textarea>
            <div class="v76-btns">
              <button type="button" class="v76-btn pri" id="v80-w-chk">Kiểm tra từ khóa &amp; Xem câu mẫu</button>
              <button type="button" class="v76-btn" data-v80-uk="${esc(d.writeModel)}">🔊 Mẫu</button>
            </div>
            <div id="v80-w-fb"></div>
          </div>
          ` : ''}

          <!-- STEP 5: SPEAKING CUE CARD -->
          <div class="v79-step v79-step-wide ${sDone(5) ? 'step-done' : ''}">
            <div class="v79-step-head">
              <span class="v79-step-title">${isQuick ? '3️⃣' : '5️⃣'} Speaking Part 1–2–3 Shadowing (bật lên 7.0–7.5)</span>
              <label class="v79-chk"><input type="checkbox" data-v80-st="5" ${sDone(5) ? 'checked' : ''} /> Xong</label>
            </div>
            <div style="font-size:13px;font-weight:700">${esc(d.speakQ)}</div>
            <div class="v80-outline">🗣️ <strong>Khung trả lời:</strong> ${esc(d.speakFrame)}</div>
            <div class="v79-vocab-mini">
              <em>“${esc(d.speakModel)}”</em>
              <div class="v76-btns" style="margin-top:6px">
                <button type="button" class="v76-btn pri" data-v80-uk="${esc(d.speakModel)}">🔊 UK</button>
                <button type="button" class="v76-btn" data-v80-sl="${esc(d.speakModel)}">🐢 Chậm 0.72×</button>
              </div>
            </div>
          </div>
        </div>
      `;

      card.innerHTML = `
        <div class="v80-cd-banner">
          <div>
            <div style="font-size:11.5px;font-weight:800;color:var(--accent)">⏳ ĐẾM NGƯỢC KỲ THI IELTS THÁNG 12/2027 · ĐÍCH BAND 7.0–7.5</div>
            <div style="font-size:12px;color:var(--text-secondary)">Trọng tâm: 30–45p/ngày · Bật mạnh Writing &amp; Speaking · Tiến độ toàn khóa: <b>${allDoneCount}/120 buổi</b></div>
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
            <span class="v51-j-badge">🎓 v80 · GIÁO ÁN 120 BUỔI (30 BUỔI/BAND) · ${esc(BAND_LABELS[b].toUpperCase())}</span>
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
            <span>📝 Ngày 6, 12, 18, 24, 30 = Tổng ôn &amp; Mini-test</span>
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
      card.querySelectorAll('[data-v80-m]').forEach((btn) => {
        btn.onclick = () => { state.monthIdx = Number(btn.dataset.v80M); saveState(); render(); };
      });
      card.querySelectorAll('[data-v80-mode]').forEach((btn) => {
        btn.onclick = () => { state.mode = btn.dataset.v80Mode; saveState(); render(); };
      });
      card.querySelectorAll('[data-v80-day]').forEach((btn) => {
        btn.onclick = () => { state.dayByBand[b] = Number(btn.dataset.v80Day); saveState(); render(); };
      });
      card.querySelectorAll('[data-v80-uk]').forEach((btn) => { btn.onclick = () => say(btn.dataset.v80Uk, 'en-GB', 0.92); });
      card.querySelectorAll('[data-v80-us]').forEach((btn) => { btn.onclick = () => say(btn.dataset.v80Us, 'en-US', 0.92); });
      card.querySelectorAll('[data-v80-sl]').forEach((btn) => { btn.onclick = () => say(btn.dataset.v80Sl, 'en-GB', 0.72); });
      card.querySelectorAll('[data-v80-st]').forEach((cb) => {
        cb.onchange = () => { state.stepsDone[`${lessonKey}_${cb.dataset.v80St}`] = cb.checked; saveState(); render(); };
      });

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
          card.querySelector('#v80-w-fb').innerHTML = `<div class="v76-fb ${hit ? 'ok' : 'bad'}">${hit ? `✅ Tuyệt vời! Bạn đã lồng đúng từ khóa <b>${esc(hit.word)}</b>.` : '💡 Gợi ý: thêm ít nhất 1 từ khóa buổi này vào câu nhé!'}<div style="margin-top:3px"><strong>Câu mẫu:</strong> <em>“${esc(d.writeModel)}”</em></div></div>`;
        };
      }

      // Review Mini-Test grading
      if (d.isReview) {
        const answers = {};
        card.querySelectorAll('.v80-quiz-item').forEach((qiEl) => {
          const qi = Number(qiEl.dataset.v80Qi);
          const ok = Number(qiEl.dataset.v80Ok);
          qiEl.querySelectorAll('[data-v80-ans]').forEach((ob) => {
            ob.onclick = () => {
              const pick = Number(ob.dataset.v80Ans);
              qiEl.querySelectorAll('[data-v80-ans]').forEach((x) => x.classList.remove('correct', 'wrong'));
              ob.classList.add(pick === ok ? 'correct' : 'wrong');
              if (pick !== ok) qiEl.querySelectorAll('[data-v80-ans]')[ok]?.classList.add('correct');
              answers[qi] = pick === ok;
              const score = Object.values(answers).filter(Boolean).length;
              const totalQ = d.reviewItems.length;
              card.querySelector('#v80-quiz-score').textContent = `Điểm hiện tại: ${score}/${totalQ} ${score === totalQ ? '🏆 Xuất sắc!' : '— tiếp tục nào!'}`;
            };
          });
        });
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
    setTimeout(mountRoadmap, 1200);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
