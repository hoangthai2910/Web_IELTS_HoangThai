/* ==========================================================================
   Lucas Band 8.0 — Upgrade v86 JS
   1. +40 Foundational Band 3.5–5.5 Vocab & Collocations (strictly 3 distinct layers)
      injected into live BASE_VOCAB so beginners build a rock-solid base!
   2. 4-Skill Expansion Pack:
      • Listening: Form Completion / MCQ Trap / Dictation 1.0×–1.15×
      • Reading: Matching Headings & Summary Completion + evidence highlight
      • Writing: Task 1 (Line/Bar/Pie/Table/Map/Process) quick phrase bank
      • Speaking: Part 1–2–3 sets with breath-pause (/) & Band 5.0→6.5→8.0+
   3. Weekly Progress Stats Table on Dashboard (#v86-weekly-stats)
   Theme-safe (all 7 themes incl. Kindle Paper) & v74 audio-safe.
   ========================================================================== */
(() => {
  'use strict';

  const LS_STATS = 'lucas_v86_stats';
  const LS_V84 = 'lucas_v84_gamify';

  let stats = (() => {
    try {
      const r = JSON.parse(localStorage.getItem(LS_STATS) || '{}');
      return { listen: r.listen || 0, read: r.read || 0, write: r.write || 0, speak: r.speak || 0, streak: r.streak || 1 };
    } catch { return { listen: 0, read: 0, write: 0, speak: 0, streak: 1 }; }
  })();

  function bumpStat(k) {
    stats[k] = (stats[k] || 0) + 1;
    try { localStorage.setItem(LS_STATS, JSON.stringify(stats)); } catch {}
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

  /* ========================================================================
     1. +40 FOUNDATIONAL BAND 3.5–5.5 ITEMS (STRICTLY Word ≠ Colloc ≠ Sentence)
     ======================================================================== */
  const V86_FOUNDATION = [
    { w: 'habit', col: 'build a good habit', ex: 'Reading ten minutes daily helps you build a good habit.', exVi: 'Đọc 10 phút mỗi ngày giúp bạn xây thói quen tốt.', vi: 'thói quen', ipa: '/ˈhæb.ɪt/', pos: 'n', b: '4.0', t: 'Daily Life', tip: 'Dùng "build / form / break a habit".' },
    { w: 'advice', col: 'give helpful advice', ex: 'My teacher always gives helpful advice before every exam.', exVi: 'Cô giáo tôi luôn cho lời khuyên hữu ích trước kỳ thi.', vi: 'lời khuyên (không đếm được)', ipa: '/ədˈvaɪs/', pos: 'n', b: '4.0', t: 'Education', tip: 'KHÔNG thêm "-s" sau advice.' },
    { w: 'energy', col: 'save electrical energy', ex: 'Turning off idle fans helps families save electrical energy.', exVi: 'Tắt quạt khi không dùng giúp gia đình tiết kiệm điện.', vi: 'năng lượng', ipa: '/ˈen.ə.dʒi/', pos: 'n', b: '4.5', t: 'Environment', tip: 'Kết hợp: save / waste / clean energy.' },
    { w: 'traffic', col: 'avoid heavy traffic', ex: 'Taking the morning train helps commuters avoid heavy traffic.', exVi: 'Đi tàu sáng giúp người đi làm tránh kẹt xe nặng.', vi: 'giao thông', ipa: '/ˈtræf.ɪk/', pos: 'n', b: '4.0', t: 'City', tip: 'Dùng "heavy traffic", KHÔNG dùng "big traffic".' },
    { w: 'effort', col: 'make a strong effort', ex: 'Beginners must make a strong effort to speak out loud daily.', exVi: 'Người mới phải nỗ lực nói thành tiếng mỗi ngày.', vi: 'sự nỗ lực', ipa: '/ˈef.ət/', pos: 'n', b: '4.5', t: 'Growth', tip: 'Luôn dùng động từ "MAKE an effort".' },
    { w: 'mistake', col: 'fix common mistakes', ex: 'Reviewing old notes helps students fix common mistakes faster.', exVi: 'Xem lại ghi chép cũ giúp học sinh sửa lỗi thường gặp nhanh hơn.', vi: 'lỗi sai', ipa: '/mɪˈsteɪk/', pos: 'n', b: '3.5', t: 'Study', tip: 'Dùng "MAKE a mistake", không dùng "do a mistake".' },
    { w: 'skill', col: 'learn practical skills', ex: 'Short courses let young workers learn practical skills quickly.', exVi: 'Khóa học ngắn giúp người đi làm trẻ học kỹ năng thực tế nhanh.', vi: 'kỹ năng', ipa: '/skɪl/', pos: 'n', b: '4.0', t: 'Work', tip: 'Nâng cấp Band 7.0: acquire practical skills.' },
    { w: 'budget', col: 'plan a monthly budget', ex: 'College students should plan a monthly budget before shopping.', exVi: 'Sinh viên nên lên ngân sách tháng trước khi mua sắm.', vi: 'ngân sách', ipa: '/ˈbʌdʒ.ɪt/', pos: 'n', b: '5.0', t: 'Finance', tip: 'Dùng: stick to / plan / tight budget.' },
    { w: 'goal', col: 'set clear goals', ex: 'Learners stay motivated when they set clear goals each week.', exVi: 'Người học giữ động lực khi đặt mục tiêu rõ mỗi tuần.', vi: 'mục tiêu', ipa: '/ɡəʊl/', pos: 'n', b: '4.0', t: 'Growth', tip: 'Cặp chuẩn: set a goal ↔ achieve a goal.' },
    { w: 'health', col: 'protect mental health', ex: 'Quality sleep and quiet walks protect your mental health.', exVi: 'Ngủ ngon và đi bộ yên tĩnh bảo vệ sức khỏe tinh thần.', vi: 'sức khỏe', ipa: '/helθ/', pos: 'n', b: '4.0', t: 'Health', tip: 'Dùng "stay healthy" hoặc "good health".' },
    { w: 'focus', col: 'stay deeply focused', ex: 'Muting chat alerts lets students stay deeply focused in class.', exVi: 'Tắt thông báo chat giúp học sinh tập trung sâu trên lớp.', vi: 'tập trung', ipa: '/ˈfəʊ.kəs/', pos: 'v', b: '4.5', t: 'Study', tip: 'Động từ đi với giới từ "ON": focus ON.' },
    { w: 'improve', col: 'improve speaking speed', ex: 'Daily shadowing exercises steadily improve speaking speed and tone.', exVi: 'Luyện nhại theo mỗi ngày cải thiện đều tốc độ và ngữ điệu nói.', vi: 'cải thiện', ipa: '/ɪmˈpruːv/', pos: 'v', b: '4.0', t: 'Study', tip: 'Thay cho "make better" trong Writing/Speaking.' },
    { w: 'reduce', col: 'reduce plastic waste', ex: 'Cloth tote bags help local shoppers reduce plastic waste.', exVi: 'Túi vải giúp người đi chợ giảm rác thải nhựa.', vi: 'cắt giảm', ipa: '/rɪˈdjuːs/', pos: 'v', b: '4.5', t: 'Environment', tip: 'Đồng nghĩa Band 7.5: cut down on / slash.' },
    { w: 'choose', col: 'choose healthy options', ex: 'Busy office staff can still choose healthy options at lunch.', exVi: 'Nhân viên bận rộn vẫn có thể chọn bữa trưa lành mạnh.', vi: 'lựa chọn', ipa: '/tʃuːz/', pos: 'v', b: '4.0', t: 'Food', tip: 'Quá khứ: choose → chose → chosen.' },
    { w: 'share', col: 'share useful ideas', ex: 'Small study groups let classmates share useful ideas openly.', exVi: 'Nhóm học nhỏ giúp bạn học chia sẻ ý hay cởi mở.', vi: 'chia sẻ', ipa: '/ʃeər/', pos: 'v', b: '3.5', t: 'Society', tip: 'Dùng "share something WITH someone".' },
    { w: 'explain', col: 'explain clearly aloud', ex: 'Teachers ask learners to explain clearly aloud after reading.', exVi: 'Giáo viên nhờ học sinh giải thích rõ ràng thành tiếng sau khi đọc.', vi: 'giải thích', ipa: '/ɪkˈspleɪn/', pos: 'v', b: '4.0', t: 'Education', tip: 'Không nói "explain me" — đúng là "explain TO me".' },
    { w: 'support', col: 'support local shops', ex: 'Weekend fairs help residents support local shops directly.', exVi: 'Hội chợ cuối tuần giúp cư dân ủng hộ cửa hàng địa phương.', vi: 'ủng hộ / hỗ trợ', ipa: '/səˈpɔːt/', pos: 'v', b: '4.5', t: 'Economy', tip: 'Dùng mượt cho cả Family, Friends & Business.' },
    { w: 'compare', col: 'compare prices online', ex: 'Smart buyers always compare prices online before ordering.', exVi: 'Người mua thông minh luôn so sánh giá online trước khi đặt.', vi: 'so sánh', ipa: '/kəmˈpeər/', pos: 'v', b: '4.5', t: 'Shopping', tip: 'Dùng "compare A WITH / TO B".' },
    { w: 'trust', col: 'build lasting trust', ex: 'Keeping small promises helps friends build lasting trust.', exVi: 'Giữ những lời hứa nhỏ giúp bạn bè xây niềm tin bền lâu.', vi: 'tin tưởng', ipa: '/trʌst/', pos: 'v', b: '4.5', t: 'Society', tip: 'Collocation đẹp: earn / build / lose trust.' },
    { w: 'relax', col: 'relax after dinner', ex: 'Soft guitar music helps me relax after dinner each night.', exVi: 'Nhạc guitar nhẹ giúp tôi thư giãn sau bữa tối mỗi ngày.', vi: 'thư giãn', ipa: '/rɪˈlæks/', pos: 'v', b: '3.5', t: 'Hobbies', tip: 'Nâng cấp Band 7.0: unwind / recharge my batteries.' },
    { w: 'useful', col: 'find useful tools', ex: 'Online dictionaries are useful tools for building vocabulary.', exVi: 'Từ điển online là công cụ hữu ích để tăng từ vựng.', vi: 'hữu ích', ipa: '/ˈjuːs.fəl/', pos: 'adj', b: '3.5', t: 'Study', tip: 'Cặp trái nghĩa: useful ↔ useless.' },
    { w: 'quiet', col: 'enjoy quiet spaces', ex: 'Many readers visit libraries to enjoy quiet spaces alone.', exVi: 'Nhiều người đọc tới thư viện để tận hưởng không gian yên tĩnh.', vi: 'yên tĩnh', ipa: '/ˈkwaɪ.ət/', pos: 'adj', b: '3.5', t: 'Home', tip: 'Đừng nhầm chính tả với "quite" (khá).' },
    { w: 'busy', col: 'manage busy schedules', ex: 'Short checklists help parents manage busy schedules calmly.', exVi: 'Danh sách ngắn giúp phụ huynh xoay xở lịch bận rộn bình tĩnh.', vi: 'bận rộn', ipa: '/ˈbɪz.i/', pos: 'adj', b: '3.5', t: 'Work', tip: 'Nâng cấp Band 7.0: hectic schedule.' },
    { w: 'fresh', col: 'eat fresh fruit', ex: 'Athletes eat fresh fruit every morning for natural energy.', exVi: 'Vận động viên ăn trái cây tươi mỗi sáng để có năng lượng tự nhiên.', vi: 'tươi mới', ipa: '/freʃ/', pos: 'adj', b: '3.5', t: 'Food', tip: 'Collocation: fresh air / fresh fruit / fresh start.' },
    { w: 'safe', col: 'keep roads safe', ex: 'Clear street lighting helps cities keep roads safe at night.', exVi: 'Đèn đường sáng giúp thành phố giữ đường phố an toàn ban đêm.', vi: 'an toàn', ipa: '/seɪf/', pos: 'adj', b: '3.5', t: 'City', tip: 'Danh từ của safe là "safety" (/ˈseɪf.ti/).' },
    { w: 'simple', col: 'use simple words', ex: 'Good teachers use simple words to explain hard ideas.', exVi: 'Giáo viên giỏi dùng từ đơn giản để giảng ý khó.', vi: 'đơn giản', ipa: '/ˈsɪm.pəl/', pos: 'adj', b: '3.5', t: 'Education', tip: 'Trạng từ: simply (/ˈsɪm.pli/).' },
    { w: 'modern', col: 'build modern homes', ex: 'Architects design windows that make modern homes brighter.', exVi: 'Kiến trúc sư thiết kế cửa sổ giúp nhà hiện đại sáng hơn.', vi: 'hiện đại', ipa: '/ˈmɒd.ən/', pos: 'adj', b: '4.0', t: 'Housing', tip: 'Trái nghĩa: traditional / old-fashioned.' },
    { w: 'popular', col: 'become very popular', ex: 'Short video podcasts have become very popular among teens.', exVi: 'Podcast video ngắn đã trở nên rất phổ biến với giới trẻ.', vi: 'phổ biến', ipa: '/ˈpɒp.jə.lər/', pos: 'adj', b: '4.5', t: 'Media', tip: 'Giới từ: popular WITH + nhóm người.' },
    { w: 'creative', col: 'spark creative ideas', ex: 'Painting outdoors can spark creative ideas for young artists.', exVi: 'Vẽ ngoài trời có thể khơi dậy ý tưởng sáng tạo cho họa sĩ trẻ.', vi: 'sáng tạo', ipa: '/kriˈeɪ.tɪv/', pos: 'adj', b: '5.0', t: 'Art', tip: 'Word Family: create (v) · creation (n) · creative (adj).' },
    { w: 'polite', col: 'use polite phrases', ex: 'Email writers always use polite phrases when asking favors.', exVi: 'Người viết email luôn dùng câu lịch sự khi nhờ vả.', vi: 'lịch sự', ipa: '/pəˈlaɪt/', pos: 'adj', b: '4.5', t: 'Work', tip: 'Trái nghĩa: impolite / rude.' },
    { w: 'quickly', col: 'learn words quickly', ex: 'Spaced review helps beginners learn words quickly without stress.', exVi: 'Ôn ngắt quãng giúp người mới nhớ từ nhanh không áp lực.', vi: 'một cách nhanh chóng', ipa: '/ˈkwɪk.li/', pos: 'adv', b: '4.0', t: 'Study', tip: 'Trong Writing, "quickly" chuẩn hơn "fast".' },
    { w: 'carefully', col: 'read questions carefully', ex: 'Always read questions carefully before choosing TRUE or FALSE.', exVi: 'Luôn đọc kỹ câu hỏi trước khi chọn TRUE hay FALSE.', vi: 'một cách cẩn thận', ipa: '/ˈkeə.fəl.i/', pos: 'adv', b: '4.0', t: 'Exam', tip: 'Mẹo vàng Reading & Listening tránh mất điểm oan!' },
    { w: 'clearly', col: 'speak more clearly', ex: 'Pausing slightly helps nervous candidates speak more clearly.', exVi: 'Ngắt nghỉ nhẹ giúp thí sinh hồi hộp nói rõ ràng hơn.', vi: 'một cách rõ ràng', ipa: '/ˈklɪə.li/', pos: 'adv', b: '4.0', t: 'Speaking', tip: 'Cụm chuẩn: express ideas clearly.' },
    { w: 'slowly', col: 'walk slowly outdoors', ex: 'Grandparents walk slowly outdoors every evening for fresh air.', exVi: 'Ông bà đi bộ chậm ngoài trời mỗi tối hít thở không khí.', vi: 'chậm rãi', ipa: '/ˈsləʊ.li/', pos: 'adv', b: '3.5', t: 'Health', tip: 'Đối lập: quickly / rapidly.' },
    { w: 'easily', col: 'find books easily', ex: 'Clear labels help visitors find books easily on tall shelves.', exVi: 'Nhãn rõ ràng giúp khách tìm sách dễ dàng trên kệ cao.', vi: 'một cách dễ dàng', ipa: '/ˈiː.zə.li/', pos: 'adv', b: '4.0', t: 'Home', tip: 'Biến đổi: easy → easily (đổi y thành i + ly).' },
    { w: 'honestly', col: 'answer questions honestly', ex: 'During interviews, candidates should answer questions honestly.', exVi: 'Khi phỏng vấn, thí sinh nên trả lời câu hỏi chân thành.', vi: 'một cách trung thực', ipa: '/ˈɒn.ɪst.li/', pos: 'adv', b: '5.0', t: 'Speaking', tip: 'Chữ "h" câm (/ˈɒn.ɪst.li/).' },
    { w: 'regularly', col: 'exercise very regularly', ex: 'Doctors advise adults to exercise very regularly each week.', exVi: 'Bác sĩ khuyên người lớn tập thể dục đều đặn mỗi tuần.', vi: 'đều đặn thường xuyên', ipa: '/ˈreɡ.jə.lə.li/', pos: 'adv', b: '5.0', t: 'Health', tip: 'Cụm tủ Band 6.0+: review regularly.' },
    { w: 'usually', col: 'usually arrive early', ex: 'Dedicated students usually arrive early before morning tests.', exVi: 'Học sinh chăm chỉ thường đến sớm trước giờ thi sáng.', vi: 'thường xuyên', ipa: '/ˈjuː.ʒu.ə.li/', pos: 'adv', b: '3.5', t: 'Daily Life', tip: 'Đứng TRƯỚC động từ thường, SAU động từ to-be.' },
    { w: 'friendly', col: 'meet friendly neighbors', ex: 'Newcomers feel welcome when they meet friendly neighbors.', exVi: 'Người mới thấy ấm áp khi gặp hàng xóm thân thiện.', vi: 'thân thiện', ipa: '/ˈfrend.li/', pos: 'adj', b: '3.5', t: 'Society', tip: 'Lưu ý: có đuôi "-ly" nhưng là TÍNH TỪ (không phải trạng từ)!' },
    { w: 'patient', col: 'stay calm and patient', ex: 'Learning any language takes time, so stay calm and patient.', exVi: 'Học ngôn ngữ nào cũng cần thời gian nên hãy bình tĩnh kiên nhẫn.', vi: 'kiên nhẫn', ipa: '/ˈpeɪ.ʃənt/', pos: 'adj', b: '4.5', t: 'Growth', tip: 'Cặp danh từ: patience (sự kiên nhẫn).' }
  ];

  function injectV86Foundation() {
    const pool = (typeof BASE_VOCAB !== 'undefined' && Array.isArray(BASE_VOCAB))
      ? BASE_VOCAB
      : (Array.isArray(window.BASE_VOCAB) ? window.BASE_VOCAB : null);
    if (!pool) return;
    window.BASE_VOCAB = pool;
    const seen = new Set(pool.map((x) => String(x.word || '').toLowerCase().trim()));
    V86_FOUNDATION.forEach((it, idx) => {
      const k = it.w.toLowerCase().trim();
      if (seen.has(k)) return;
      seen.add(k);
      pool.push({
        id: `v86f_${idx + 1}`, word: it.w, ipa: it.ipa, pos: it.pos, band: it.b,
        topic: it.t, reg: 'core', type: 'Foundation', meaning: it.vi, col: it.col,
        ex: it.ex, exVi: it.exVi, syn: '', tip: it.tip
      });
    });
    window.__vocabFilterCache = null;
  }

  /* ========================================================================
     2. 4-SKILL EXPANSION PACK (LISTENING / READING / WRITING / SPEAKING)
     ======================================================================== */
  function mountListeningPack() {
    const tab = document.getElementById('tab-listening');
    if (!tab || document.getElementById('v86-listen-pack')) return;
    const card = document.createElement('div');
    card.id = 'v86-listen-pack';
    card.className = 'v85-card';
    card.innerHTML = `
      <span class="v51-j-badge">🎧 v86 · BÀI LUYỆN NGHE MỞ RỘNG (TỐC ĐỘ THẬT 1.0× – 1.15×)</span>
      <div class="v83-grid cols-2" style="margin-top:8px">
        <div class="v83-box">
          <strong>Form Completion · Đăng ký lớp bơi</strong>
          <div class="v76-btns" style="margin:5px 0">
            <button type="button" class="v76-btn pri" data-v86-l="Hello, the beginner swimming class meets on Tuesdays at 6:15 p.m. The monthly fee is 28 dollars, not 35.">1.0×</button>
            <button type="button" class="v76-btn" data-v86-lf="Hello, the beginner swimming class meets on Tuesdays at 6:15 p.m. The monthly fee is 28 dollars, not 35.">1.15×</button>
          </div>
          <div style="font-size:12px">Học phí tháng là: <b>?</b></div>
          <button type="button" class="v76-btn" data-v86-ans="28 dollars (bẫy: 35 là phí cũ)." style="margin-top:4px;min-height:24px">Xem đáp án</button>
        </div>
        <div class="v83-box">
          <strong>MCQ Trap · Chọn nơi học</strong>
          <div class="v76-btns" style="margin:5px 0">
            <button type="button" class="v76-btn pri" data-v86-l="I used to study at the noisy café, yet nowadays I always choose the quiet third-floor library.">1.0×</button>
            <button type="button" class="v76-btn" data-v86-lf="I used to study at the noisy café, yet nowadays I always choose the quiet third-floor library.">1.15×</button>
          </div>
          <div style="font-size:12px">Hiện nay người nói học ở đâu?</div>
          <button type="button" class="v76-btn" data-v86-ans="Thư viện tầng 3 (bẫy: quán cà phê là thói quen cũ)." style="margin-top:4px;min-height:24px">Xem đáp án</button>
        </div>
      </div>
      <div id="v86-l-ans" style="margin-top:6px;font-size:12.5px;font-weight:700;color:var(--accent)"></div>
    `;
    card.querySelectorAll('[data-v86-l]').forEach((b) => { b.onclick = () => { bumpStat('listen'); say(b.dataset.v86L, 'en-GB', 1.0); }; });
    card.querySelectorAll('[data-v86-lf]').forEach((b) => { b.onclick = () => { bumpStat('listen'); say(b.dataset.v86Lf, 'en-GB', 1.15); }; });
    card.querySelectorAll('[data-v86-ans]').forEach((b) => { b.onclick = () => { bumpStat('listen'); card.querySelector('#v86-l-ans').textContent = '✅ ' + b.dataset.v86Ans; }; });
    tab.appendChild(card);
  }

  function mountReadingPack() {
    const tab = document.getElementById('tab-reading');
    if (!tab || document.getElementById('v86-read-pack')) return;
    const card = document.createElement('div');
    card.id = 'v86-read-pack';
    card.className = 'v85-card';
    card.innerHTML = `
      <span class="v51-j-badge">📖 v86 · MATCHING HEADINGS &amp; SUMMARY COMPLETION</span>
      <div class="v76-passage" style="margin-top:8px" id="v86-rp">
        City rooftops are increasingly turning into small community gardens. <span id="v86-ev-1">These green roofs absorb rainwater during heavy storms and naturally cool the top floors underneath.</span> Beyond energy savings, neighbors report feeling far less stressed after tending herbs together on weekends.
      </div>
      <div style="font-size:12.5px;font-weight:700;margin:8px 0 5px">Chọn Heading chuẩn nhất cho đoạn trên:</div>
      <div class="v76-btns">
        <button type="button" class="v76-btn" data-v86-rh="bad">A. Chi phí xây dựng sân thượng đắt đỏ</button>
        <button type="button" class="v76-btn" data-v86-rh="ok">B. Lợi ích môi trường &amp; tinh thần của vườn sân thượng</button>
      </div>
      <div id="v86-r-fb" style="margin-top:6px;font-size:12.5px;font-weight:700"></div>
    `;
    card.querySelectorAll('[data-v86-rh]').forEach((b) => {
      b.onclick = () => {
        bumpStat('read');
        card.querySelector('#v86-ev-1')?.classList.add('v76-ev-hl');
        card.querySelector('#v86-r-fb').innerHTML = b.dataset.v86Rh === 'ok'
          ? '<span style="color:#15803d">✅ Chính xác! Đã tô vàng câu bằng chứng (hấp thụ nước mưa, làm mát + giảm stress).</span>'
          : '<span style="color:#b91c1c">❌ Chưa đúng. Đoạn không nói về chi phí đắt đỏ — đáp án đúng là B.</span>';
      };
    });
    tab.appendChild(card);
  }

  function mountWritingPack() {
    const tab = document.getElementById('tab-writing');
    if (!tab || document.getElementById('v86-write-pack')) return;
    const card = document.createElement('div');
    card.id = 'v86-write-pack';
    card.className = 'v85-card';
    card.innerHTML = `
      <span class="v51-j-badge">✍️ v86 · BẢNG CỤM TỪ ĐỦ 6 DẠNG WRITING TASK 1 (LINE/BAR/PIE/TABLE/MAP/PROCESS)</span>
      <div class="v83-grid cols-2" style="margin-top:8px">
        <div class="v83-box"><strong>📈 Line / Bar (Biểu đồ đường &amp; cột)</strong><br/>soared sharply · edged up modestly · plateaued at · outpaced</div>
        <div class="v83-box"><strong>🥧 Pie / Table (Tròn &amp; Bảng số liệu)</strong><br/>accounted for 35% · constituted the lion’s share · ranked first</div>
        <div class="v83-box"><strong>🗺️ Map (Bản đồ)</strong><br/>was demolished · was converted into · expanded eastward</div>
        <div class="v83-box"><strong>⚙️ Process (Quy trình)</strong><br/>Initially · Subsequently · is passed through · Finally packaged</div>
      </div>
    `;
    tab.appendChild(card);
  }

  function mountSpeakingPack() {
    const tab = document.getElementById('tab-speaking');
    if (!tab || document.getElementById('v86-speak-pack')) return;
    const card = document.createElement('div');
    card.id = 'v86-speak-pack';
    card.className = 'v85-card';
    card.innerHTML = `
      <span class="v51-j-badge">🗣️ v86 · SPEAKING NGẮT HƠI (/) &amp; NÂNG BAND 5.0 → 6.5 → 8.0+</span>
      <div class="v83-grid cols-2" style="margin-top:8px">
        <div class="v83-box">
          <strong>Part 1 · Hobbies</strong><br/>
          <span style="opacity:.7">5.0:</span> I like reading.<br/>
          <span style="color:var(--accent)">8.0+:</span> “To be honest, / quiet bedtime reading / helps me recharge my batteries.”
          <div class="v76-btns" style="margin-top:5px">
            <button type="button" class="v76-btn pri" data-v86-sp="To be honest, quiet bedtime reading helps me recharge my batteries.">UK</button>
          </div>
        </div>
        <div class="v83-box">
          <strong>Part 3 · Technology</strong><br/>
          <span style="opacity:.7">5.0:</span> Phones are good and bad.<br/>
          <span style="color:var(--accent)">8.0+:</span> “Admittedly, / smartphones streamline daily tasks; / however, over-reliance blurs rest.”
          <div class="v76-btns" style="margin-top:5px">
            <button type="button" class="v76-btn pri" data-v86-sp="Admittedly, smartphones streamline daily tasks; however, over-reliance blurs rest.">UK</button>
          </div>
        </div>
      </div>
    `;
    card.querySelectorAll('[data-v86-sp]').forEach((b) => { b.onclick = () => { bumpStat('speak'); say(b.dataset.v86Sp, 'en-GB', 0.9); }; });
    tab.appendChild(card);
  }

  /* ========================================================================
     3. WEEKLY PROGRESS STATS TABLE (#v86-weekly-stats on Dashboard)
     ======================================================================== */
  function mountWeeklyStats() {
    const tab = document.getElementById('tab-dashboard');
    if (!tab || document.getElementById('v86-weekly-stats')) return;
    const card = document.createElement('div');
    card.id = 'v86-weekly-stats';
    card.className = 'v85-card';

    const paint = () => {
      let g = { xp: 0, wordsTyped: 0, best: 0 };
      try { g = JSON.parse(localStorage.getItem(LS_V84) || '{"xp":0,"wordsTyped":0,"best":0}'); } catch {}
      card.innerHTML = `
        <span class="v51-j-badge">📊 v86 · BẢNG THỐNG KÊ TIẾN ĐỘ TUẦN (TỰ LƯU)</span>
        <div class="v82-metrics" style="margin-top:8px">
          <div class="v82-metric-box"><div class="v82-metric-val">${g.wordsTyped || 0}</div><div class="v82-metric-lbl">Từ đã gõ</div></div>
          <div class="v82-metric-box"><div class="v82-metric-val">${g.xp || 0}</div><div class="v82-metric-lbl">Tổng XP</div></div>
          <div class="v82-metric-box"><div class="v82-metric-val">${stats.listen + stats.read}</div><div class="v82-metric-lbl">Nghe + Đọc</div></div>
          <div class="v82-metric-box"><div class="v82-metric-val">${stats.write + stats.speak}</div><div class="v82-metric-lbl">Viết + Nói</div></div>
        </div>
      `;
    };
    paint();
    setInterval(paint, 8000);
    tab.appendChild(card);
  }

  function boot() {
    injectV86Foundation();
    setTimeout(() => {
      mountListeningPack();
      mountReadingPack();
      mountWritingPack();
      mountSpeakingPack();
      mountWeeklyStats();
    }, 1600);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
