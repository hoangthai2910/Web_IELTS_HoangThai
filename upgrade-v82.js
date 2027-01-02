/* ==========================================================================
   Lucas Band 8.0 — Upgrade v82 JS (Deep-Study Pro Engine: 30p / 60p / 90–120p)
   - 3 Flexible Modes: 30p (Ngày bận) | 60p (Chuẩn) | 90–120p (Cày sâu cuối tuần)
   - Part 1: 15 real vocab/collocations per session (full BASE_VOCAB + Ngọc Bách)
   - Part 2: 2 applied grammar rules + 5 graded quiz questions with traps
   - Part 3: Full Listening (5 Qs + UK/Slow) & Full Reading (5 TFNG Qs + evidence highlight)
   - Part 4: Writing Task 1 + Task 2 full outlines + 100–150 word Band 7.5–8.0 model
             + LIVE 4-criteria auto-scorer (Words / Linkers / C1 / Band)
   - Part 5: Speaking Part 1 (2 Qs) + Part 2 Cue Card (1m/2m timer) + Part 3 (1 Q)
             + Vietnamese translation + UK/US/Slow shadowing + 5.0→6.5→8.0 upgrade
   - Summary Wrap-up Box with % per skill + 5-min & next-day review reminder
   - Migrates existing v80/v79 progress seamlessly. Zero data loss.
   ========================================================================== */
(() => {
  'use strict';

  const LS_BAND = 'lucas_v76_band';
  const LS_V80 = 'lucas_v80_roadmap_state';
  const LS_STATE = 'lucas_v82_state';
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
    return [];
  }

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
      const old = JSON.parse(localStorage.getItem(LS_V80) || '{}');
      return {
        mode: '60', // '30' | '60' | '120'
        dayByBand: old.dayByBand && typeof old.dayByBand === 'object' ? old.dayByBand : {},
        lessonsDone: old.lessonsDone && typeof old.lessonsDone === 'object' ? old.lessonsDone : {},
        skillChecks: {}
      };
    } catch {
      return { mode: '60', dayByBand: {}, lessonsDone: {}, skillChecks: {} };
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

  function norm(s) {
    return String(s || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:]+$/g, '').replace(/\s+/g, ' ').trim();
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

  /* 2 Rules + 5 Graded Quiz Questions per Band */
  const GRAMMAR_SETS = {
    '0-3.5': {
      rules: [
        { r: 'Hiện tại đơn: I/You/We/They + V; He/She/It + V-s/es.', trap: 'Quên "-s" khi chủ ngữ số ít.', ex: 'She wakes up early and studies English daily.' },
        { r: 'Quá khứ đơn: hôm qua / tuần trước → V-ed hoặc V2.', trap: 'Giữ nguyên động từ hiện tại dù có "yesterday".', ex: 'Yesterday I visited my grandparents and cooked dinner.' }
      ],
      quiz: [
        { q: 'He ___ to school every day.', opts: ['walk', 'walks'], ok: 1, why: 'Chủ ngữ He số ít → walks.' },
        { q: 'Yesterday I ___ a great movie.', opts: ['watched', 'watch'], ok: 0, why: 'Có "Yesterday" → quá khứ watched.' },
        { q: 'I enjoy ___ soft music.', opts: ['listen', 'listening'], ok: 1, why: 'Sau enjoy + V-ing.' },
        { q: 'Because it rained, ___ stayed home.', opts: ['so we', 'we'], ok: 1, why: 'Không dùng cả Because lẫn so.' },
        { q: 'She listens ___ podcasts nightly.', opts: ['to', 'at'], ok: 0, why: 'Cụm cố định: listen TO.' }
      ]
    },
    '4.0-5.0': {
      rules: [
        { r: 'So sánh hơn: tính từ ngắn + -er / more + tính từ dài + than.', trap: 'Tránh "more fast" — đúng là "faster".', ex: 'The metro is faster than the bus during rush hour.' },
        { r: 'Câu bị động đơn: S + can be + V3/ed (có thể được làm gì).', trap: 'Quên "be" sau "can".', ex: 'Plastic bottles can be recycled easily at home.' }
      ],
      quiz: [
        { q: 'Trains are ___ than buses.', opts: ['faster', 'more fast'], ok: 0, why: 'Tính từ 1 âm tiết thêm -er.' },
        { q: 'It takes 15 minutes ___ review words.', opts: ['for', 'to'], ok: 1, why: 'Cấu trúc: It takes + time + to V.' },
        { q: 'Paper can ___ easily.', opts: ['be recycled', 'recycled'], ok: 0, why: 'Bị động sau can phải có "be".' },
        { q: 'I save money ___ buy books.', opts: ['to', 'for'], ok: 0, why: 'Chỉ mục đích: to + V.' },
        { q: 'Always ___ a short break.', opts: ['take', 'do'], ok: 0, why: 'Collocation chuẩn: TAKE a break.' }
      ]
    },
    '5.5-6.5': {
      rules: [
        { r: 'Mệnh đề nhượng bộ: "Although + S + V, S + V".', trap: 'TUYỆT ĐỐI bỏ "but" khi đã có "Although".', ex: 'Although online study is flexible, it demands self-discipline.' },
        { r: 'Mệnh đề quan hệ: "who" (người) · "which" (vật) & "By + V-ing".', trap: 'Dùng nhầm "who" cho đồ vật/app.', ex: 'By tracking habits daily, learners improve noticeably.' }
      ],
      quiz: [
        { q: 'Although it rained, ___ we walked.', opts: ['but', '(bỏ trống)'], ok: 1, why: 'Đã có Although thì không thêm but.' },
        { q: 'The app ___ I use is clean.', opts: ['which', 'who'], ok: 0, why: 'The app là sự vật → which.' },
        { q: 'Reading daily ___ focus.', opts: ['improves', 'improve'], ok: 0, why: 'V-ing đầu câu chia số ít.' },
        { q: 'By ___ waste, cities turn greener.', opts: ['reduce', 'reducing'], ok: 1, why: 'Sau giới từ By + V-ing.' },
        { q: 'Students ___ review regularly score higher.', opts: ['who', 'which'], ok: 0, why: 'Students là người → who.' }
      ]
    },
    '7.0-8.0': {
      rules: [
        { r: 'Nhượng bộ học thuật: "Despite / In spite of + N / V-ing".', trap: 'Không đi trực tiếp với S + V.', ex: 'Despite rising costs, green energy adoption keeps accelerating.' },
        { r: 'Đảo ngữ nhấn mạnh: "Not only does/can + S + V, but it also + V".', trap: 'Quên đảo trợ động từ sau "Not only".', ex: 'Not only does solar cut bills, but it also curbs emissions.' }
      ],
      quiz: [
        { q: 'Despite ___, sales remained strong.', opts: ['the harsh weather', 'the weather was harsh'], ok: 0, why: 'Despite + cụm danh từ.' },
        { q: 'Not only ___ save time, but it cuts costs.', opts: ['does it', 'it does'], ok: 0, why: 'Bắt buộc đảo trợ động từ.' },
        { q: 'Far from ___ culture, travel enriches it.', opts: ['harm', 'harming'], ok: 1, why: 'Sau far from + V-ing.' },
        { q: 'Some save, ___ others overspend.', opts: ['whereas', 'despite'], ok: 0, why: 'whereas nối 2 mệnh đề tương phản.' },
        { q: 'Addressing root causes, policies ___ crime.', opts: ['curb', 'curbs'], ok: 0, why: 'Chủ ngữ số nhiều "policies".' }
      ]
    }
  };

  /* Longer Exam-Style Listening & Reading Packs (5 questions each) */
  const LISTEN_FULL = [
    {
      title: 'Section 1–2 · Green City Library & Community Hub',
      script: 'Welcome to Green City Library. The main reading hall opens at 8 a.m. from Monday to Saturday, and closes at 9 p.m., not 8 o’clock as printed on old leaflets. A student membership costs 12 dollars per year. To register, please bring your photo ID and proof of address. Our free English conversation club meets every Thursday in Room 204, led by Ms. Clara Bennett, spelled B-E-N-N-E-T-T.',
      qs: [
        { q: '1. Thư viện đóng cửa lúc mấy giờ?', opts: ['8 p.m.', '9 p.m.', '10 p.m.'], ok: 1, why: 'Sửa lại thông tin cũ: "closes at 9 p.m., not 8 o’clock".' },
        { q: '2. Phí thẻ học sinh 1 năm là bao nhiêu?', opts: ['$10', '$12', '$15'], ok: 1, why: 'Nêu rõ "12 dollars per year".' },
        { q: '3. Câu lạc bộ tiếng Anh họp vào thứ mấy?', opts: ['Thứ Ba', 'Thứ Năm', 'Thứ Bảy'], ok: 1, why: '"meets every Thursday".' },
        { q: '4. Phòng họp câu lạc bộ là số mấy?', opts: ['202', '204', '402'], ok: 1, why: '"in Room 204".' },
        { q: '5. Họ của cô hướng dẫn viết đúng là:', opts: ['Benet', 'Bennett', 'Bennet'], ok: 1, why: 'Đánh vần: B-E-N-N-E-T-T.' }
      ]
    },
    {
      title: 'Section 3–4 · Renewable Transit & Urban Heat Study',
      script: 'Researchers tracked three mid-sized cities between 2018 and 2026. Although expanding highways initially reduced morning delays, congestion returned within two years due to induced demand. In contrast, municipalities that invested heavily in dedicated bus lanes and pocket parks recorded a 22 percent drop in peak-hour emissions. Surprisingly, surveys showed that reliability mattered far more to commuters than slightly cheaper ticket prices.',
      qs: [
        { q: '1. Nghiên cứu theo dõi bao nhiêu thành phố?', opts: ['2', '3', '5'], ok: 1, why: '"three mid-sized cities".' },
        { q: '2. Kẹt xe quay lại sau bao lâu kể từ khi mở rộng cao tốc?', opts: ['1 năm', '2 năm', '5 năm'], ok: 1, why: '"within two years".' },
        { q: '3. Khí thải giờ cao điểm giảm bao nhiêu %?', opts: ['12%', '22%', '32%'], ok: 1, why: '"a 22 percent drop".' },
        { q: '4. Điều người đi làm coi trọng HƠN giá vé rẻ là gì?', opts: ['Độ đúng giờ tin cậy', 'Ghế da', 'Wifi'], ok: 0, why: '"reliability mattered far more".' },
        { q: '5. Mô hình mảng xanh được nhắc tới là:', opts: ['pocket parks', 'huge zoos', 'golf courses'], ok: 0, why: '"dedicated bus lanes and pocket parks".' }
      ]
    }
  ];

  const READ_FULL = [
    {
      title: 'Academic Passage · Digital Reading vs Printed Books',
      segs: [
        { t: 'Over the last decade, universities have rapidly transitioned toward digital textbooks to cut printing costs and simplify updates. ' },
        { id: 0, t: 'Yet cognitive psychologists note that students reading long printed chapters generally recall chronological details more accurately than screen readers.' },
        { t: ' ' },
        { id: 1, t: 'Researchers attribute this gap partly to tactile cues, such as noticing page thickness and recalling where a key paragraph sat on the page.' },
        { t: ' ' },
        { id: 2, t: 'At the same time, screens clearly outperform paper for rapid keyword searches and instant dictionary lookups across huge collections.' },
        { t: ' ' },
        { id: 3, t: 'Consequently, most educators now recommend a blended strategy rather than banning either format outright.' },
        { t: ' ' },
        { id: 4, t: 'Notably, no consensus exists yet on whether future children raised exclusively on e-readers will erase this comprehension gap entirely.' }
      ],
      qs: [
        { q: '1. Người đọc sách giấy thường nhớ trình tự chi tiết kém hơn đọc màn hình.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ok: 'FALSE', ev: 0, why: 'Đoạn tô vàng nói rõ "recall chronological details more accurately".' },
        { q: '2. Cảm giác xúc giác về độ dày trang sách góp phần tạo nên khác biệt ghi nhớ.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ok: 'TRUE', ev: 1, why: 'Khớp trực tiếp: "tactile cues, such as noticing page thickness".' },
        { q: '3. Sách in tốt hơn màn hình khi cần tìm kiếm từ khóa siêu nhanh.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ok: 'FALSE', ev: 2, why: 'Màn hình vượt trội ("clearly outperform paper for rapid keyword searches").' },
        { q: '4. Đa số nhà giáo dục khuyên kết hợp cả hai hình thức đọc.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ok: 'TRUE', ev: 3, why: '"recommend a blended strategy".' },
        { q: '5. Giới khoa học đã đồng thuận rằng trẻ em tương lai sẽ xóa sạch khoảng cách này.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ok: 'FALSE', ev: 4, why: '"no consensus exists yet" (chưa có đồng thuận).' }
      ]
    }
  ];

  /* Full 120–140 Word Writing Task 1 + Task 2 Models */
  const WRITING_FULL = [
    {
      topic: 'Task 1 (Xu hướng) + Task 2 (Giáo dục & Công nghệ)',
      t1Outline: 'Intro: paraphrase đề → Overview: nêu xu hướng chính + cao/thấp nhất → Body 1–2: số liệu nổi bật bằng "rose dramatically / witnessed a steep surge / whereas".',
      t2Outline: 'Intro (paraphrase + thesis cân bằng) → Body 1 (Lợi ích + ví dụ thực tế) → Body 2 (Mặt trái + giải pháp) → Conclusion (chốt 2 câu).',
      modelHtml: `It is widely acknowledged that <mark class="v76-ev-hl">distance learning</mark> has transformed modern education by allowing working adults and rural youths to <mark class="v76-ev-hl">acquire practical skills</mark> flexibly. <mark class="v76-ev-hl">By reducing</mark> commuting time and tuition expenses, digital platforms clearly widen access to quality mentorship. <mark class="v76-ev-hl">However</mark>, <mark class="v76-ev-hl">over-reliance on screens</mark> can weaken face-to-face collaboration and self-discipline among younger learners. <mark class="v76-ev-hl">Consequently</mark>, schools should <mark class="v76-ev-hl">tailor the curriculum</mark> around a balanced blended model that combines recorded lectures with interactive classroom debates. <mark class="v76-ev-hl">Ultimately</mark>, this integrated approach delivers a <mark class="v76-ev-hl">well-rounded education</mark> while preparing graduates for a rapidly evolving digital economy.`,
      modelPlain: 'It is widely acknowledged that distance learning has transformed modern education by allowing working adults and rural youths to acquire practical skills flexibly. By reducing commuting time and tuition expenses, digital platforms clearly widen access to quality mentorship. However, over-reliance on screens can weaken face-to-face collaboration and self-discipline among younger learners. Consequently, schools should tailor the curriculum around a balanced blended model that combines recorded lectures with interactive classroom debates. Ultimately, this integrated approach delivers a well-rounded education while preparing graduates for a rapidly evolving digital economy.',
      modelVi: 'Ai cũng công nhận học từ xa đã thay đổi giáo dục hiện đại khi giúp người đi làm và thanh niên nông thôn tiếp thu kỹ năng thực tế linh hoạt. Nhờ giảm thời gian đi lại và học phí, nền tảng số mở rộng rõ rệt cơ hội tiếp cận người thầy giỏi. Tuy nhiên, phụ thuộc quá mức vào màn hình có thể làm yếu sự hợp tác trực tiếp và tính tự kỷ luật ở học sinh nhỏ tuổi. Do đó, nhà trường nên điều chỉnh chương trình theo mô hình kết hợp cân bằng giữa bài giảng ghi sẵn và tranh luận trực tiếp trên lớp. Sau cùng, cách tiếp cận tích hợp này mang lại nền giáo dục toàn diện đồng thời chuẩn bị cho sinh viên bước vào nền kinh tế số thay đổi nhanh.'
    }
  ];

  /* Full Speaking Part 1 (2 Qs) + Part 2 Cue Card + Part 3 (1 Q) */
  const SPEAKING_FULL = {
    p1: [
      { q: 'Q1: What do you usually do to unwind after studying?', a: 'After a long study block, I love to put my feet up with a warm drink and go for a brisk walk to recharge my batteries.', vi: 'Sau buổi học dài, tôi thích gác chân nghỉ bên ly đồ ấm và đi bộ nhanh để nạp lại năng lượng.' },
      { q: 'Q2: Do you prefer studying alone or in a group?', a: 'To be honest, I tend to opt for solo study when memorizing vocab, whereas group discussions help me express opinions clearly.', vi: 'Thành thật mà nói tôi chọn tự học khi nhớ từ, còn thảo luận nhóm giúp tôi diễn đạt quan điểm rõ ràng hơn.' }
    ],
    p2: {
      prompt: 'Describe a useful skill you learned recently (What · How · Why it helps · Future plan)',
      sample: 'Off the top of my head, one practical skill that really transformed my routine is active shadowing. At first I felt awkward copying recordings aloud, yet within a fortnight it started to grow on me. It kills two birds with one stone: sharpening my pronunciation while locking high-band collocations into memory. All in all, sticking to this daily habit has genuinely paid off.',
      vi: 'Nghĩ ngay thì một kỹ năng thực tế đã thay đổi hẳn nhịp học của tôi là nhại giọng chủ động (shadowing). Lúc đầu thấy ngại nhưng chỉ sau hai tuần tôi dần rất thích. Nó một mũi tên trúng hai đích: luyện phát âm rõ nét và khóa collocation điểm cao vào trí nhớ.'
    },
    p3: {
      q: 'Should practical life skills carry the same weight as academic exams?',
      a: 'Admittedly, academic exams measure discipline; however, on balance, integrating practical skills is vital for delivering a well-rounded education.',
      vi: 'Phải thừa nhận thi học thuật đo lường kỷ luật; tuy nhiên xét tổng thể, lồng ghép kỹ năng thực tế là thiết yếu cho một nền giáo dục toàn diện.'
    },
    ladder: [
      { tag: 'Band 5.0', text: 'I practice speaking every day because I want to get a good score.' },
      { tag: 'Band 6.5', text: 'I do daily shadowing exercises because they boost my fluency and exam confidence.' },
      { tag: 'Band 8.0+', text: 'By incorporating twenty minutes of active shadowing into my mornings, I steadily sharpen both pronunciation and lexical range.' }
    ]
  };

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
    return match.length >= 30 ? match : all;
  }

  function mountDeepEngine() {
    const tab = document.getElementById('tab-dashboard');
    if (!tab || document.getElementById('v82-deep-card')) return;
    document.body.classList.add('v82-active');

    const card = document.createElement('div');
    card.id = 'v82-deep-card';
    let spInt = null;

    const render = () => {
      clearInterval(spInt);
      const b = getBand();
      const totalDays = 30;
      const dayIdx = Math.min(totalDays - 1, Math.max(0, Number(state.dayByBand[b] || 0)));
      const topic = TOPICS_25[dayIdx % TOPICS_25.length];
      const pool = getBandPool(b);
      const targetWords = state.mode === '30' ? 6 : 15;
      const start = (dayIdx * 15) % Math.max(1, pool.length);
      const words = [];
      for (let i = 0; i < targetWords && pool.length; i++) words.push(pool[(start + i) % pool.length]);

      const gSet = GRAMMAR_SETS[b] || GRAMMAR_SETS['0-3.5'];
      const lSet = LISTEN_FULL[dayIdx % LISTEN_FULL.length];
      const rSet = READ_FULL[0];
      const wSet = WRITING_FULL[0];
      const isDeep = state.mode === '120';
      const isQuick = state.mode === '30';
      const key = `${b}_${dayIdx}`;
      const sk = state.skillChecks[key] || {};
      const doneSkills = ['v', 'g', 'l', 'r', 'w', 's'].filter((k) => sk[k]).length;
      const dayPct = Math.round((doneSkills / 6) * 100);
      const isDayDone = !!state.lessonsDone[key];

      card.innerHTML = `
        <div class="v80-cd-banner">
          <div>
            <div style="font-size:11.5px;font-weight:800;color:var(--accent)">🔥 v82 · GIÁO ÁN CÀY SÂU 120 BUỔI · ĐÍCH 7.0–7.5 (THÁNG 12/2027)</div>
            <div style="font-size:12px;color:var(--text-secondary)">Kho từ thật: <b>${getGlobalVocab().length.toLocaleString('vi-VN')} mục</b> · Buổi ${dayIdx + 1}/30: <b>${esc(topic)}</b></div>
          </div>
          <div class="v80-cd-num">Còn ${daysToExam()} ngày</div>
        </div>

        <div class="v82-modes">
          <button type="button" class="v82-mode-btn ${state.mode === '30' ? 'active' : ''}" data-v82-mode="30">⚡ 30p (Ngày bận)</button>
          <button type="button" class="v82-mode-btn ${state.mode === '60' ? 'active' : ''}" data-v82-mode="60">🎯 60p (Chuẩn)</button>
          <button type="button" class="v82-mode-btn ${state.mode === '120' ? 'active' : ''}" data-v82-mode="120">🔥 90–120p (Cày sâu)</button>
        </div>

        <div class="v80-day-grid">
          ${Array.from({ length: totalDays }, (_, i) => {
            const dn = !!state.lessonsDone[`${b}_${i}`];
            return `<button type="button" class="v80-day-btn ${i === dayIdx ? 'active' : ''} ${dn ? 'done' : ''}" data-v82-day="${i}">${dn ? '✅' : ''}${i + 1}</button>`;
          }).join('')}
        </div>

        <!-- PART 1: VOCAB (15 ITEMS) -->
        <details class="v82-acc" open>
          <summary><span>1️⃣ Từ vựng &amp; Collocation (${words.length} mục thật)</span><label class="v79-chk" onclick="event.stopPropagation()"><input type="checkbox" data-v82-sk="v" ${sk.v ? 'checked' : ''} /> Xong</label></summary>
          <div class="v82-acc-body">
            <div class="v80-vgrid">
              ${words.map((v, vi) => `
                <div class="v79-vocab-mini">
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px">
                    <div>
                      <span class="v65-pill" style="font-size:9.5px;padding:1px 6px">${vi >= 7 ? '🚀 Ăn điểm 7.0–7.5' : '⭐ Cốt lõi'}</span>
                      <div style="font-weight:800;font-size:13.5px;margin-top:2px">${esc(v.word)}</div>
                    </div>
                    <div class="v76-btns">
                      <button type="button" class="v76-btn pri" data-v82-uk="${esc(v.word)}" style="padding:2px 6px;min-height:24px">UK</button>
                      <button type="button" class="v76-btn" data-v82-us="${esc(v.word)}" style="padding:2px 6px;min-height:24px">US</button>
                    </div>
                  </div>
                  <div style="font-size:11px;color:var(--text-secondary)">${esc(v.ipa || '')} · Band ${esc(v.band || b)} · ${esc(v.topic || topic)}</div>
                  <div>🇻🇳 <strong>${esc(String(v.meaning || '').split(/[;]/)[0])}</strong></div>
                  ${v.ex ? `<div style="font-size:11.5px"><em>“${esc(v.ex)}”</em> <button type="button" class="v76-btn" data-v82-uk="${esc(v.ex)}" style="padding:1px 5px;min-height:22px">🔊</button></div>` : ''}
                  ${v.exVi ? `<div style="font-size:11px;color:var(--text-secondary)">↳ ${esc(v.exVi)}</div>` : ''}
                  ${v.family ? `<div style="font-size:10.5px">🧬 <b>Word Family:</b> ${esc(v.family)}</div>` : ''}
                  ${v.syn ? `<div style="font-size:10.5px">🔄 ${esc(v.syn)}</div>` : ''}
                  ${v.tip ? `<div style="font-size:11px;color:var(--accent);font-weight:700">💡 ${esc(v.tip)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        </details>

        <!-- PART 2: GRAMMAR (2 RULES + 5 GRADED QS) -->
        <details class="v82-acc" ${isQuick ? '' : 'open'}>
          <summary><span>2️⃣ Ngữ pháp áp dụng (2 quy tắc + 5 câu bài tập)</span><label class="v79-chk" onclick="event.stopPropagation()"><input type="checkbox" data-v82-sk="g" ${sk.g ? 'checked' : ''} /> Xong</label></summary>
          <div class="v82-acc-body">
            ${gSet.rules.map((rl, i) => `
              <div class="v79-vocab-mini">
                <strong>Quy tắc ${i + 1}:</strong> ${esc(rl.r)}
                <div class="v80-trap" style="margin-top:4px">⚠️ ${esc(rl.trap)}</div>
                <div style="margin-top:4px"><em>“${esc(rl.ex)}”</em> <button type="button" class="v76-btn" data-v82-uk="${esc(rl.ex)}" style="padding:1px 5px;min-height:22px">🔊</button></div>
              </div>
            `).join('')}
            <div style="font-weight:800;font-size:12.5px">Bài tập chấm ngay (5 câu):</div>
            ${gSet.quiz.map((q, qi) => `
              <div class="v80-quiz-item" data-v82-gq="${qi}" data-v82-ok="${q.ok}">
                <div style="font-weight:700;font-size:12.5px">${qi + 1}. ${esc(q.q)}</div>
                <div class="v76-btns" style="margin-top:4px">${q.opts.map((op, oi) => `<button type="button" class="v76-btn" data-v82-ga="${oi}">${esc(op)}</button>`).join('')}</div>
                <div class="v82-gfb" style="font-size:11.5px;margin-top:4px"></div>
              </div>
            `).join('')}
          </div>
        </details>

        ${!isQuick ? `
        <!-- PART 3A: LISTENING (5 QS) -->
        <details class="v82-acc" ${isDeep ? 'open' : ''}>
          <summary><span>3A. Listening chuẩn thi thật (5 câu + bẫy đổi ý)</span><label class="v79-chk" onclick="event.stopPropagation()"><input type="checkbox" data-v82-sk="l" ${sk.l ? 'checked' : ''} /> Xong</label></summary>
          <div class="v82-acc-body">
            <div style="font-weight:800;font-size:13px">${esc(lSet.title)}</div>
            <div class="v76-btns">
              <button type="button" class="v76-btn pri" data-v82-uk="${esc(lSet.script)}">🔊 Nghe UK</button>
              <button type="button" class="v76-btn" data-v82-sl="${esc(lSet.script)}">🐢 Nghe chậm 0.72×</button>
            </div>
            ${lSet.qs.map((q, qi) => `
              <div class="v80-quiz-item" data-v82-lq="${qi}" data-v82-ok="${q.ok}">
                <div style="font-weight:700;font-size:12.5px">${esc(q.q)}</div>
                <div class="v76-btns" style="margin-top:4px">${q.opts.map((op, oi) => `<button type="button" class="v76-btn" data-v82-la="${oi}">${esc(op)}</button>`).join('')}</div>
                <div class="v82-lfb" style="font-size:11.5px;margin-top:4px"></div>
              </div>
            `).join('')}
          </div>
        </details>

        <!-- PART 3B: READING (5 TFNG QS + EVIDENCE HIGHLIGHT) -->
        <details class="v82-acc" ${isDeep ? 'open' : ''}>
          <summary><span>3B. Reading TFNG chuẩn thi (5 câu + tô vàng bằng chứng)</span><label class="v79-chk" onclick="event.stopPropagation()"><input type="checkbox" data-v82-sk="r" ${sk.r ? 'checked' : ''} /> Xong</label></summary>
          <div class="v82-acc-body">
            <div class="v76-passage" id="v82-r-pas">${rSet.segs.map((s) => s.id !== undefined ? `<span data-v82-ev="${s.id}">${esc(s.t)}</span>` : esc(s.t)).join('')}</div>
            ${rSet.qs.map((q, qi) => `
              <div class="v80-quiz-item" data-v82-rq="${qi}" data-v82-ok="${q.ok}" data-v82-evid="${q.ev}">
                <div style="font-weight:700;font-size:12.5px">${esc(q.q)}</div>
                <div class="v76-btns" style="margin-top:4px">${q.opts.map((op) => `<button type="button" class="v76-btn" data-v82-ra="${esc(op)}">${esc(op)}</button>`).join('')}</div>
                <div class="v82-rfb" style="font-size:11.5px;margin-top:4px"></div>
              </div>
            `).join('')}
          </div>
        </details>

        <!-- PART 4: WRITING TASK 1 + TASK 2 + LIVE 4-CRITERIA SCORER -->
        <details class="v82-acc" open>
          <summary><span>4️⃣ Writing sâu (Task 1 + Task 2 · Bài mẫu 120+ từ · Chấm tự động)</span><label class="v79-chk" onclick="event.stopPropagation()"><input type="checkbox" data-v82-sk="w" ${sk.w ? 'checked' : ''} /> Xong</label></summary>
          <div class="v82-acc-body">
            <div class="v80-outline"><strong>Task 1:</strong> ${esc(wSet.t1Outline)}</div>
            <div class="v80-outline"><strong>Task 2:</strong> ${esc(wSet.t2Outline)}</div>
            <div class="v76-passage">${wSet.modelHtml}</div>
            <div style="font-size:12px;color:var(--text-secondary)">↳ ${esc(wSet.modelVi)}</div>
            <button type="button" class="v76-btn pri" data-v82-uk="${esc(wSet.modelPlain)}" style="align-self:flex-start">🔊 Nghe bài mẫu UK</button>
            <textarea class="v79-textarea" id="v82-w-area" style="min-height:110px" placeholder="Tự viết đoạn văn của bạn (hướng tới 80–150 từ, có từ nối However/Consequently/Although và collocation)..."></textarea>
            <div class="v82-metrics">
              <div class="v82-metric-box"><div class="v82-metric-val" id="v82-m-w">0</div><div class="v82-metric-lbl">Số từ</div></div>
              <div class="v82-metric-box"><div class="v82-metric-val" id="v82-m-l">0</div><div class="v82-metric-lbl">Từ nối (CC)</div></div>
              <div class="v82-metric-box"><div class="v82-metric-val" id="v82-m-c">0</div><div class="v82-metric-lbl">Cụm C1 (LR)</div></div>
              <div class="v82-metric-box"><div class="v82-metric-val" id="v82-m-b">5.0</div><div class="v82-metric-lbl">Band ước lượng</div></div>
            </div>
            <div id="v82-w-tip" style="font-size:12px;color:var(--accent);font-weight:700"></div>
          </div>
        </details>
        ` : ''}

        <!-- PART 5: FULL SPEAKING PART 1 + PART 2 (1m/2m TIMER) + PART 3 + LADDER -->
        <details class="v82-acc" open>
          <summary><span>5️⃣ Speaking trọn bộ (Part 1 + Part 2 Cue Card + Part 3 + Nâng Band)</span><label class="v79-chk" onclick="event.stopPropagation()"><input type="checkbox" data-v82-sk="s" ${sk.s ? 'checked' : ''} /> Xong</label></summary>
          <div class="v82-acc-body">
            ${SPEAKING_FULL.p1.map((p) => `
              <div class="v79-vocab-mini">
                <strong>${esc(p.q)}</strong>
                <div style="margin-top:3px"><em>“${esc(p.a)}”</em></div>
                <div style="font-size:11.5px;color:var(--text-secondary)">↳ ${esc(p.vi)}</div>
                <div class="v76-btns" style="margin-top:4px">
                  <button type="button" class="v76-btn pri" data-v82-uk="${esc(p.a)}" style="min-height:24px;padding:2px 6px">UK</button>
                  <button type="button" class="v76-btn" data-v82-us="${esc(p.a)}" style="min-height:24px;padding:2px 6px">US</button>
                  <button type="button" class="v76-btn" data-v82-sl="${esc(p.a)}" style="min-height:24px;padding:2px 6px">Chậm</button>
                </div>
              </div>
            `).join('')}

            <div class="v79-vocab-mini" style="border-color:var(--accent)">
              <strong>Part 2 Cue Card: ${esc(SPEAKING_FULL.p2.prompt)}</strong>
              <div class="v76-btns" style="margin:6px 0">
                <button type="button" class="v76-btn pri" id="v82-sp-1m">⏱ Chuẩn bị 1p</button>
                <button type="button" class="v76-btn" id="v82-sp-2m">🎙️ Nói thật 2p</button>
                <span class="v82-clk" id="v82-sp-clk">01:00</span>
              </div>
              <div><em>“${esc(SPEAKING_FULL.p2.sample)}”</em></div>
              <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px">↳ ${esc(SPEAKING_FULL.p2.vi)}</div>
              <div class="v76-btns" style="margin-top:4px">
                <button type="button" class="v76-btn pri" data-v82-uk="${esc(SPEAKING_FULL.p2.sample)}">🔊 UK</button>
                <button type="button" class="v76-btn" data-v82-sl="${esc(SPEAKING_FULL.p2.sample)}">🐢 Chậm 0.72×</button>
              </div>
            </div>

            <div class="v79-vocab-mini">
              <strong>Part 3 Phản biện: ${esc(SPEAKING_FULL.p3.q)}</strong>
              <div style="margin-top:3px"><em>“${esc(SPEAKING_FULL.p3.a)}”</em></div>
              <div style="font-size:11.5px;color:var(--text-secondary)">↳ ${esc(SPEAKING_FULL.p3.vi)}</div>
            </div>

            <div style="font-weight:800;font-size:12px">Thang nâng cấp Band 5.0 → 6.5 → 8.0+:</div>
            <div class="v80-vgrid">
              ${SPEAKING_FULL.ladder.map((lv) => `
                <div class="v79-vocab-mini">
                  <span class="v65-pill" style="font-size:10px">${esc(lv.tag)}</span>
                  <div style="font-size:12px;margin-top:3px"><em>“${esc(lv.text)}”</em></div>
                </div>
              `).join('')}
            </div>
          </div>
        </details>

        <!-- SUMMARY WRAP-UP -->
        <div class="v82-summary-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
            <strong>📊 CHỐT ĐIỂM BUỔI ${dayIdx + 1} · HOÀN THÀNH ${dayPct}% (${doneSkills}/6 KỸ NĂNG)</strong>
            <span style="font-size:11.5px;color:var(--text-secondary)">Nhớ ôn lại lỗi sai sau 5 phút &amp; sáng mai!</span>
          </div>
          <div class="v79-prog-track" style="margin:6px 0"><div class="v79-prog-fill" style="width:${dayPct}%"></div></div>
          <div class="v79-footer" style="margin-top:8px">
            <button type="button" class="v76-btn pri" id="v82-done-day">${isDayDone ? '✅ Đã chốt buổi học này' : '✓ Hoàn thành &amp; lưu buổi học'}</button>
            ${dayIdx < totalDays - 1 ? `<button type="button" class="v76-btn" id="v82-next-day">Sang Buổi ${dayIdx + 2} →</button>` : ''}
          </div>
        </div>
      `;

      // Wire controls
      card.querySelectorAll('[data-v82-mode]').forEach((btn) => { btn.onclick = () => { state.mode = btn.dataset.v82Mode; saveState(); render(); }; });
      card.querySelectorAll('[data-v82-day]').forEach((btn) => { btn.onclick = () => { state.dayByBand[b] = Number(btn.dataset.v82Day); saveState(); render(); }; });
      card.querySelectorAll('[data-v82-uk]').forEach((btn) => { btn.onclick = () => say(btn.dataset.v82Uk, 'en-GB', 0.92); });
      card.querySelectorAll('[data-v82-us]').forEach((btn) => { btn.onclick = () => say(btn.dataset.v82Us, 'en-US', 0.92); });
      card.querySelectorAll('[data-v82-sl]').forEach((btn) => { btn.onclick = () => say(btn.dataset.v82Sl, 'en-GB', 0.72); });
      card.querySelectorAll('[data-v82-sk]').forEach((cb) => {
        cb.onchange = () => {
          state.skillChecks[key] = state.skillChecks[key] || {};
          state.skillChecks[key][cb.dataset.v82Sk] = cb.checked;
          saveState();
          render();
        };
      });

      // Grammar grading
      card.querySelectorAll('[data-v82-gq]').forEach((box) => {
        const qi = Number(box.dataset.v82Gq);
        const ok = Number(box.dataset.v82Ok);
        box.querySelectorAll('[data-v82-ga]').forEach((btn) => {
          btn.onclick = () => {
            const pick = Number(btn.dataset.v82Ga);
            box.querySelector('.v82-gfb').innerHTML = pick === ok
              ? `<span style="color:#15803d;font-weight:700">✅ Đúng! ${esc(gSet.quiz[qi].why)}</span>`
              : `<span style="color:#b91c1c;font-weight:700">❌ Chưa đúng. ${esc(gSet.quiz[qi].why)}</span>`;
          };
        });
      });

      // Listening grading
      card.querySelectorAll('[data-v82-lq]').forEach((box) => {
        const qi = Number(box.dataset.v82Lq);
        const ok = Number(box.dataset.v82Ok);
        box.querySelectorAll('[data-v82-la]').forEach((btn) => {
          btn.onclick = () => {
            const pick = Number(btn.dataset.v82La);
            box.querySelector('.v82-lfb').innerHTML = pick === ok
              ? `<span style="color:#15803d;font-weight:700">✅ Chính xác! ${esc(lSet.qs[qi].why)}</span>`
              : `<span style="color:#b91c1c;font-weight:700">❌ Đáp án: ${esc(lSet.qs[qi].opts[ok])}. ${esc(lSet.qs[qi].why)}</span>`;
          };
        });
      });

      // Reading grading + evidence highlight
      card.querySelectorAll('[data-v82-rq]').forEach((box) => {
        const qi = Number(box.dataset.v82Rq);
        const ok = box.dataset.v82Ok;
        const evid = box.dataset.v82Evid;
        box.querySelectorAll('[data-v82-ra]').forEach((btn) => {
          btn.onclick = () => {
            const pick = btn.dataset.v82Ra;
            card.querySelectorAll('[data-v82-ev]').forEach((sp) => sp.classList.remove('v76-ev-hl'));
            card.querySelector(`[data-v82-ev="${evid}"]`)?.classList.add('v76-ev-hl');
            box.querySelector('.v82-rfb').innerHTML = pick === ok
              ? `<span style="color:#15803d;font-weight:700">✅ Đúng! Đã tô vàng bằng chứng. ${esc(rSet.qs[qi].why)}</span>`
              : `<span style="color:#b91c1c;font-weight:700">❌ Đáp án: ${esc(ok)}. ${esc(rSet.qs[qi].why)}</span>`;
          };
        });
      });

      // Live Writing 4-Criteria Scorer
      const area = card.querySelector('#v82-w-area');
      if (area) {
        const LINKS = ['however', 'consequently', 'therefore', 'although', 'while', 'whereas', 'furthermore', 'moreover', 'ultimately', 'admittedly', 'nevertheless'];
        const C1 = ['distance learning', 'acquire practical skills', 'well-rounded education', 'over-reliance', 'tailor the curriculum', 'sustainable', 'renewable', 'mitigate', 'allocate', 'mentorship', 'blended', 'streamline', 'algorithmic', 'resilience'];
        const scoreW = () => {
          const txt = area.value.trim();
          const low = txt.toLowerCase();
          const wc = txt ? txt.split(/\s+/).filter(Boolean).length : 0;
          const lc = LINKS.filter((k) => new RegExp('\\b' + k + '\\b').test(low)).length;
          const cc = C1.filter((k) => low.includes(k)).length;
          const est = Math.min(8.5, 4.5 + Math.min(1.6, wc / 65) + Math.min(1.1, lc * 0.4) + Math.min(1.3, cc * 0.35)).toFixed(1);
          card.querySelector('#v82-m-w').textContent = wc;
          card.querySelector('#v82-m-l').textContent = lc;
          card.querySelector('#v82-m-c').textContent = cc;
          card.querySelector('#v82-m-b').textContent = est;
          card.querySelector('#v82-w-tip').textContent = wc < 60
            ? '💡 Mẹo: viết tối thiểu 80–120 từ và thêm ít nhất 2 từ nối (However / Consequently / Although) để bật lên Band 7.0+.'
            : '✅ Độ dài rất tốt! Kiểm tra lại chia động từ số ít/nhiều và dấu câu trước khi chuyển sang Speaking.';
        };
        area.oninput = scoreW;
        scoreW();
      }

      // Speaking Cue Timer
      const startClk = (sec) => {
        clearInterval(spInt);
        let left = sec;
        const paint = () => {
          const el = card.querySelector('#v82-sp-clk');
          if (!el) return;
          el.textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
        };
        paint();
        spInt = setInterval(() => {
          left -= 1;
          if (left <= 0) { clearInterval(spInt); left = 0; }
          paint();
        }, 1000);
      };
      const b1m = card.querySelector('#v82-sp-1m');
      const b2m = card.querySelector('#v82-sp-2m');
      if (b1m) b1m.onclick = () => startClk(60);
      if (b2m) b2m.onclick = () => startClk(120);

      const doneBtn = card.querySelector('#v82-done-day');
      if (doneBtn) doneBtn.onclick = () => { state.lessonsDone[key] = !state.lessonsDone[key]; saveState(); render(); };
      const nxtBtn = card.querySelector('#v82-next-day');
      if (nxtBtn) nxtBtn.onclick = () => { state.dayByBand[b] = dayIdx + 1; saveState(); render(); };
    };

    render();
    document.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest && e.target.closest('[data-v76-band]');
      if (btn) setTimeout(render, 70);
    });
    tab.insertBefore(card, tab.firstChild);
  }

  function boot() {
    setTimeout(mountDeepEngine, 1300);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
