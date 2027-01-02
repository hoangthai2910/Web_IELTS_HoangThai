/* ==========================================================================
   Lucas Band 8.0 — Upgrade v89 JS
   1. Clean 1-row header on tablet/laptop (moves secondary pills into #v41HeaderMoreMenu)
   2. Legacy Vietnamese meaning patcher (window.v89PatchVi) for Band 0–5.0 items
   3. SRS Wrong-Word Review Engine (5m → 1d → 3d → 7d) with focused typing mini-test
   4. Balanced 4-Skill Band 0–5.0 Booster Pack:
      - Listening: 10 short Part-1 fill-in-the-blank drills + trap notes
      - Reading: 3 short T/F/NG passages (100–140w) + VI explanations & bilingual toggle
      - Writing: 5 core sentence frames + 6 beginner errors with UK audio
      - Speaking: 10 short 2–3 sentence Part 1 answers with Because/For example/Actually
   Theme-safe (all 7 themes incl. Kindle Paper) & v74 audio-safe.
   ========================================================================== */
(() => {
  'use strict';

  const LS_SRS = 'lucas_v89_srs_err';
  // 5 minutes → 1 day → 3 days → 7 days
  const SRS_INTERVALS = [5 * 60e3, 24 * 3600e3, 3 * 24 * 3600e3, 7 * 24 * 3600e3];
  const SRS_LABELS = ['5 phút', '1 ngày', '3 ngày', '7 ngày'];

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[.,!?;:]+$/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function say(text, lang = 'en-GB', rate = 0.9) {
    if (!text) return;
    if (typeof window.v52SpeakHD === 'function') window.v52SpeakHD(text, lang, rate);
    else if (typeof window.speakText === 'function') window.speakText(text, lang, rate);
  }

  /* ========================================================================
     1. COLLAPSE SECONDARY HEADER BUTTONS INTO ⚙️ Tiện ích (1-ROW HEADER)
     ======================================================================== */
  function organizeHeader() {
    const header = document.querySelector('header.aio-top-header');
    const menu = document.querySelector('#v41HeaderMoreMenu > div');
    if (!header || !menu) return;
    const rightGroup = header.querySelector(':scope > div:last-child');
    if (!rightGroup) return;

    let bucket = menu.querySelector('#v89-moved-tools');
    if (!bucket) {
      bucket = document.createElement('div');
      bucket.id = 'v89-moved-tools';
      menu.appendChild(bucket);
    }

    const KEEP_IDS = new Set(['openQuickDictBtn', 'v41QuickCaptureBtn', 'themeToggleBtn', 'v41HeaderMoreMenu']);
    const children = Array.from(rightGroup.children);
    for (const el of children) {
      if (KEEP_IDS.has(el.id)) continue;
      // Keep the Streak/XP capsule & Mastered capsule visible
      if (el.querySelector('#headerStreak') || el.querySelector('#headerMastered')) continue;
      // Move secondary pills (Mic Pro, Phím Windows, Chạm từ, Giao diện, extra 25:00 timer) into drawer
      const txt = (el.textContent || '').trim();
      if (/Mic Pro|Phím Windows|Chạm từ|Giao diện|25:00|^\d{1,2}:\d{2}$/i.test(txt) || (el.id && /v57|v58|v59|v60|v61|v62|v51|pomo/i.test(el.id))) {
        bucket.appendChild(el);
      }
    }
    if (!bucket.children.length) bucket.remove();
  }

  /* ========================================================================
     2. LEGACY VIETNAMESE MEANING PATCHER (collocVi / exVi)
     ======================================================================== */
  const COLLOC_VI_HINTS = [
    { rx: /\bsave\s+(?:valuable\s+)?time\b/i, vi: 'tiết kiệm thời gian quý báu' },
    { rx: /\bwaste\s+time\b/i, vi: 'lãng phí thời gian' },
    { rx: /\bspend\s+time\b/i, vi: 'dành thời gian' },
    { rx: /\bmake\s+(?:a\s+)?(?:clear\s+)?plan\b/i, vi: 'lập một kế hoạch rõ ràng' },
    { rx: /\bmake\s+(?:a\s+)?(?:strong\s+)?effort\b/i, vi: 'nỗ lực hết mình' },
    { rx: /\bmake\s+friends?\b/i, vi: 'kết bạn' },
    { rx: /\btake\s+(?:a\s+)?(?:short\s+)?break\b/i, vi: 'nghỉ giải lao ngắn' },
    { rx: /\btake\s+(?:short\s+)?notes?\b/i, vi: 'ghi chú ngắn gọn' },
    { rx: /\bheavy\s+traffic\b/i, vi: 'giao thông ùn tắc nặng' },
    { rx: /\bclose\s+friend\b/i, vi: 'người bạn thân thiết' },
    { rx: /\bdaily\s+routine\b/i, vi: 'thói quen sinh hoạt hằng ngày' },
    { rx: /\bhealthy\s+diet\b/i, vi: 'chế độ ăn lành mạnh' },
    { rx: /\bpublic\s+transport\b/i, vi: 'phương tiện công cộng' },
    { rx: /\bclean\s+energy\b/i, vi: 'năng lượng sạch' },
    { rx: /\bmental\s+health\b/i, vi: 'sức khỏe tinh thần' },
    { rx: /\bgood\s+habit\b/i, vi: 'thói quen tốt' },
    { rx: /\bsleep\s+well\b/i, vi: 'ngủ ngon giấc' },
    { rx: /\bpart-time\s+job\b/i, vi: 'công việc bán thời gian' },
    { rx: /\blisten\s+to\s+music\b/i, vi: 'nghe nhạc' },
    { rx: /\bkeep\s+(?:it\s+)?clean\b/i, vi: 'giữ sạch sẽ' }
  ];

  window.v89PatchVi = function patchVi(rec) {
    if (!rec) return rec;
    const singleVi = String(rec.meaning || '').trim();
    let collocVi = String(rec.collocVi || '').trim();
    let exVi = String(rec.exVi || '').trim();
    if (!collocVi || norm(collocVi) === norm(singleVi)) {
      const hit = COLLOC_VI_HINTS.find((h) => h.rx.test(String(rec.colloc || '')));
      if (hit) collocVi = hit.vi;
      else if (rec.colloc && singleVi) collocVi = `cụm gắn với "${singleVi}" (${rec.colloc})`;
    }
    if (!exVi || norm(exVi) === norm(singleVi)) {
      exVi = collocVi && norm(collocVi) !== norm(singleVi)
        ? `Câu mẫu dùng "${collocVi}" — bấm Xem phân tích S+V+O để hiểu từng từ.`
        : `Câu ví dụ dùng từ "${rec.single || ''}" (${singleVi}).`;
    }
    rec.collocVi = collocVi;
    rec.exVi = exVi;
    return rec;
  };

  /* ========================================================================
     3. SRS WRONG-WORD ENGINE (5m → 1d → 3d → 7d) + MINI-TEST MODAL
     ======================================================================== */
  function loadSrs() {
    try {
      const r = JSON.parse(localStorage.getItem(LS_SRS) || '[]');
      return Array.isArray(r) ? r : [];
    } catch { return []; }
  }

  function saveSrs(list) {
    try { localStorage.setItem(LS_SRS, JSON.stringify(list.slice(0, 120))); } catch {}
  }

  window.v89RecordWrong = function recordWrong(target, vi, stage = 0) {
    const t = String(target || '').trim();
    if (!t) return;
    const list = loadSrs();
    const key = norm(t);
    const existing = list.find((x) => norm(x.target) === key);
    const now = Date.now();
    if (existing) {
      existing.step = 0;
      existing.due = now + SRS_INTERVALS[0];
      existing.wrongs = (existing.wrongs || 1) + 1;
      if (vi && !existing.vi) existing.vi = vi;
    } else {
      list.unshift({
        target: t,
        vi: String(vi || '').trim(),
        stage: Number(stage) || 0,
        step: 0,
        due: now + SRS_INTERVALS[0],
        wrongs: 1,
        addedAt: now
      });
    }
    saveSrs(list);
  };

  window.v89GetDueCount = function getDueCount() {
    const now = Date.now();
    return loadSrs().filter((x) => x.due <= now).length;
  };

  window.v89GetSrsTotal = function getSrsTotal() {
    return loadSrs().length;
  };

  window.v89OpenSrsModal = function openSrsModal() {
    document.getElementById('v89-srs-overlay')?.remove();
    const all = loadSrs();
    const now = Date.now();
    const dueFirst = [...all.filter((x) => x.due <= now), ...all.filter((x) => x.due > now)];

    const overlay = document.createElement('div');
    overlay.id = 'v89-srs-overlay';
    let idx = 0;
    let passed = 0;

    const renderModal = () => {
      const list = loadSrs();
      const ordered = [...list.filter((x) => x.due <= Date.now()), ...list.filter((x) => x.due > Date.now())];
      const cur = ordered[idx];

      if (!cur || !ordered.length) {
        overlay.innerHTML = `
          <div id="v89-srs-modal">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
              <strong style="font-size:16px">🔁 Ôn SRS Từ hay sai (5p → 1 → 3 → 7 ngày)</strong>
              <button type="button" class="v76-btn" id="v89-srs-close">✕</button>
            </div>
            <div style="margin:18px 0;text-align:center;font-size:14px">
              ${passed > 0 ? `🎉 Tuyệt vời! Bạn đã ôn xong <b>${passed}</b> mục trong phiên này.` : '✨ Hiện chưa có từ sai nào cần ôn lại — cứ gõ sâu tiếp nhé!'}
            </div>
            <button type="button" class="v76-btn pri" id="v89-srs-done" style="width:100%">Đóng lại</button>
          </div>
        `;
        overlay.querySelector('#v89-srs-close').onclick = () => overlay.remove();
        overlay.querySelector('#v89-srs-done').onclick = () => overlay.remove();
        return;
      }

      const isDue = cur.due <= Date.now();
      const stepLabel = SRS_LABELS[Math.min(cur.step || 0, SRS_LABELS.length - 1)];
      const stageTag = cur.stage === 0 ? 'TỪ ĐƠN' : cur.stage === 1 ? 'CẢ CỤM' : 'CẢ CÂU';

      overlay.innerHTML = `
        <div id="v89-srs-modal">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
            <strong style="font-size:15px">🔁 Mini-test Ôn từ đã sai</strong>
            <button type="button" class="v76-btn" id="v89-srs-close">✕</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;align-items:center">
            <span class="v89-srs-step-pill">${isDue ? '⏰ ĐẾN HẠN' : '⏳ Chưa tới giờ'} · Mốc: ${stepLabel}</span>
            <span class="v89-tag">${stageTag}</span>
            <span style="font-size:11.5px;color:var(--text-secondary)">Sai ${cur.wrongs || 1} lần · Còn ${ordered.length} mục</span>
          </div>
          <div style="margin:14px 0 6px;font-size:15px;font-weight:800">${esc(cur.vi || 'Nghe và gõ lại đúng từ/cụm/câu bạn từng sai')}</div>
          <div class="v76-btns">
            <button type="button" class="v76-btn pri" id="v89-srs-uk">🔊 Nghe UK</button>
            <button type="button" class="v76-btn" id="v89-srs-slow">🐢 Chậm 0.72×</button>
            <button type="button" class="v76-btn" id="v89-srs-peek">👁 Xem đáp án</button>
          </div>
          <input type="text" class="v84-input" id="v89-srs-in" style="margin-top:10px" placeholder="Gõ lại đúng đáp án rồi nhấn Enter..." autocomplete="off" spellcheck="false" />
          <div class="v76-btns" style="margin-top:8px">
            <button type="button" class="v76-btn pri" id="v89-srs-chk">✓ Kiểm tra</button>
            <button type="button" class="v76-btn" id="v89-srs-skip">⏭ Bỏ qua (đã nhớ)</button>
          </div>
          <div id="v89-srs-fb" style="margin-top:8px;font-size:13px"></div>
          <div id="v89-srs-ana"></div>
        </div>
      `;

      overlay.querySelector('#v89-srs-close').onclick = () => overlay.remove();
      overlay.querySelector('#v89-srs-uk').onclick = () => say(cur.target, 'en-GB', 0.92);
      overlay.querySelector('#v89-srs-slow').onclick = () => say(cur.target, 'en-GB', 0.72);
      const inp = overlay.querySelector('#v89-srs-in');
      const fb = overlay.querySelector('#v89-srs-fb');
      const ana = overlay.querySelector('#v89-srs-ana');
      setTimeout(() => inp?.focus(), 40);

      overlay.querySelector('#v89-srs-peek').onclick = () => {
        fb.innerHTML = `<div class="v76-fb">Đáp án: <b>${esc(cur.target)}</b></div>`;
        if (typeof window.v88RenderAnalyzer === 'function') {
          ana.innerHTML = '';
          window.v88RenderAnalyzer(ana, cur.target, cur.stage === 1 ? 'PHÂN TÍCH CỤM TỪ' : 'PHÂN TÍCH CẤU TRÚC CÂU');
        }
      };

      overlay.querySelector('#v89-srs-skip').onclick = () => {
        const fresh = loadSrs().filter((x) => norm(x.target) !== norm(cur.target));
        saveSrs(fresh);
        passed += 1;
        idx = 0;
        renderModal();
      };

      const check = () => {
        if (!inp.value.trim()) return;
        if (norm(inp.value) === norm(cur.target)) {
          const fresh = loadSrs();
          const item = fresh.find((x) => norm(x.target) === norm(cur.target));
          if (item) {
            const nextStep = (item.step || 0) + 1;
            if (nextStep >= SRS_INTERVALS.length) {
              saveSrs(fresh.filter((x) => norm(x.target) !== norm(cur.target)));
              fb.innerHTML = `<div class="v76-fb ok">🏆 Đã nhớ chắc qua đủ mốc 7 ngày! Đã xóa khỏi danh sách hay sai.</div>`;
            } else {
              item.step = nextStep;
              item.due = Date.now() + SRS_INTERVALS[nextStep];
              saveSrs(fresh);
              fb.innerHTML = `<div class="v76-fb ok">✅ Chính xác! Hẹn ôn lại sau <b>${SRS_LABELS[nextStep]}</b>.</div>`;
            }
          }
          passed += 1;
          setTimeout(() => { idx = 0; renderModal(); }, 900);
        } else {
          fb.innerHTML = `<div class="v76-fb bad">❌ Chưa khớp — nghe lại hoặc bấm Xem đáp án nhé!</div>`;
          say(cur.target, 'en-GB', 0.85);
        }
      };

      overlay.querySelector('#v89-srs-chk').onclick = check;
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); check(); }
      });
    };

    overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.remove(); });
    document.body.appendChild(overlay);
    renderModal();
    if (dueFirst.length) say(dueFirst[0].target, 'en-GB', 0.9);
  };

  /* ========================================================================
     4. BALANCED 4-SKILL BAND 0–5.0 BOOSTER PACK
     ======================================================================== */
  const LISTEN_DRILLS = [
    { text: 'The library opens at nine thirty every morning.', blank: 'nine thirty', prompt: 'The library opens at ________ every morning.', tip: 'Chú ý nghe rõ giờ: nine thirty (9:30), tránh nhầm với thirteen.' },
    { text: 'Please write your full name on the yellow form.', blank: 'yellow form', prompt: 'Please write your full name on the ________.', tip: 'Tính từ màu sắc (yellow) đứng trước danh từ (form).' },
    { text: 'I usually take the bus to work because it is cheap.', blank: 'take the bus', prompt: 'I usually ________ to work because it is cheap.', tip: 'Cụm cố định: take the bus (không nói go the bus).' },
    { text: 'The coffee shop is next to the post office.', blank: 'next to', prompt: 'The coffee shop is ________ the post office.', tip: 'Nối âm nhẹ: /neks tuː/.' },
    { text: 'My phone number ends with double four seven.', blank: 'double four seven', prompt: 'My phone number ends with ________.', tip: 'Part 1 rất hay đọc "double" (2 số giống nhau: 447).' },
    { text: 'We moved to a quiet flat near the city park.', blank: 'quiet flat', prompt: 'We moved to a ________ near the city park.', tip: 'quiet (/kwaɪət/ = yên tĩnh), tránh nhầm với quite.' },
    { text: 'The ticket costs fifteen pounds for adults.', blank: 'fifteen pounds', prompt: 'The ticket costs ________ for adults.', tip: 'Trọng âm vào đuôi -TEEN để phân biệt fifteen (15) ≠ fifty (50).' },
    { text: 'Can I book a table for two on Friday evening?', blank: 'Friday evening', prompt: 'Can I book a table for two on ________?', tip: 'Thứ + buổi trong ngày luôn đi với giới từ ON.' },
    { text: 'She forgot to bring her umbrella this afternoon.', blank: 'umbrella', prompt: 'She forgot to bring her ________ this afternoon.', tip: 'Nhớ mạo từ "her" và phát âm trọng âm âm 2: um-BREL-la.' },
    { text: 'Breakfast is served between seven and nine.', blank: 'between seven and nine', prompt: 'Breakfast is served ________.', tip: 'Cấu trúc cố định: between A and B.' }
  ];

  const READ_PASSAGES = [
    {
      title: 'Bài 1 · A Small Neighbourhood Café (112 từ)',
      en: [
        'Green Bean is a small café near my house.',
        'It opens at seven in the morning and closes at eight at night.',
        'Many students go there because the Wi-Fi is fast and the tables are quiet.',
        'The owner, Mr Nam, always smiles and remembers regular customers’ names.',
        'A cup of iced coffee costs only thirty thousand dong, so it is affordable for young people.',
        'On weekends, the café gets busy after nine, so I prefer coming early to read my English book.'
      ],
      vi: [
        'Green Bean là một quán cà phê nhỏ gần nhà tôi.',
        'Quán mở lúc 7 giờ sáng và đóng lúc 8 giờ tối.',
        'Nhiều sinh viên tới đó vì Wi-Fi nhanh và bàn ghế yên tĩnh.',
        'Chủ quán, anh Nam, luôn mỉm cười và nhớ tên khách quen.',
        'Một ly cà phê đá chỉ 30.000 đồng nên rất hợp túi tiền người trẻ.',
        'Cuối tuần, quán đông sau 9 giờ nên tôi thích đến sớm để đọc sách tiếng Anh.'
      ],
      qs: [
        { q: 'Green Bean closes at 7 pm.', ans: 'False', exp: 'Bài viết ghi "closes at eight at night" (8 giờ tối).' },
        { q: 'Students like the café because it has fast Wi-Fi.', ans: 'True', exp: 'Đoạn câu 3: "because the Wi-Fi is fast and the tables are quiet".' },
        { q: 'The café sells fresh sandwiches every morning.', ans: 'Not Given', exp: 'Bài chỉ nhắc cà phê đá, không hề nhắc bánh mì kẹp.' }
      ]
    },
    {
      title: 'Bài 2 · Cycling to School (108 từ)',
      en: [
        'Every weekday, Linh rides her bicycle to school instead of taking a motorbike.',
        'The trip takes only fifteen minutes along a tree-lined street.',
        'She started cycling two years ago to save money and stay healthy.',
        'At first, she felt tired on hot days, but now her legs are much stronger.',
        'Cycling also reduces air pollution and makes the street quieter for everyone.'
      ],
      vi: [
        'Mỗi ngày đi học, Linh đạp xe thay vì đi xe máy.',
        'Chuyến đi chỉ mất 15 phút dọc theo con đường rợp bóng cây.',
        'Cô bắt đầu đạp xe cách đây 2 năm để tiết kiệm tiền và khỏe mạnh.',
        'Lúc đầu cô thấy mệt vào ngày nóng, nhưng giờ chân khỏe hơn nhiều.',
        'Đạp xe cũng giảm ô nhiễm không khí và giúp đường phố yên tĩnh hơn.'
      ],
      qs: [
        { q: 'Linh started riding a bike two years ago.', ans: 'True', exp: 'Câu 3 ghi rõ "started cycling two years ago".' },
        { q: 'She still feels very tired every time she cycles.', ans: 'False', exp: 'Câu 4 nói "At first, she felt tired... but now her legs are much stronger".' },
        { q: 'Linh bought her bicycle from her uncle.', ans: 'Not Given', exp: 'Không có thông tin ai mua xe đạp.' }
      ]
    },
    {
      title: 'Bài 3 · Learning 15 Minutes a Day (115 từ)',
      en: [
        'Many beginners try to study English for three hours in one day and then quit.',
        'However, teachers agree that short daily practice works much better.',
        'Spending fifteen minutes every morning helps your brain remember new words for a long time.',
        'You can listen to a short audio clip on the bus or type five simple sentences before bed.',
        'Small steps look slow at first, yet after six months you will see a big change in confidence.'
      ],
      vi: [
        'Nhiều người mới cố học tiếng Anh 3 tiếng trong 1 ngày rồi bỏ cuộc.',
        'Tuy nhiên, giáo viên đồng ý rằng luyện ngắn mỗi ngày hiệu quả hơn nhiều.',
        'Dành 15 phút mỗi sáng giúp não nhớ từ mới lâu dài.',
        'Bạn có thể nghe 1 đoạn audio ngắn trên xe buýt hoặc gõ 5 câu đơn giản trước khi ngủ.',
        'Bước nhỏ trông chậm lúc đầu, nhưng sau 6 tháng bạn sẽ thấy sự tự tin tăng rõ rệt.'
      ],
      qs: [
        { q: 'Studying 15 minutes daily is better than quitting after 3 hours.', ans: 'True', exp: 'Câu 1–2 khẳng định "short daily practice works much better".' },
        { q: 'You must study English for six hours every weekend.', ans: 'False', exp: 'Bài khuyên luyện 15 phút/ngày, không bắt buộc 6 tiếng cuối tuần.' },
        { q: 'Listening while driving a car is illegal in the text.', ans: 'Not Given', exp: 'Bài chỉ gợi ý nghe trên xe buýt, không đề cập luật lái xe.' }
      ]
    }
  ];

  const WRITE_FRAMES = [
    { name: 'S + V + O (Câu đơn chuẩn)', pat: 'Chủ ngữ + Động từ + Tân ngữ', ex: 'Students read short stories every evening.', vi: 'Học sinh đọc truyện ngắn mỗi tối.' },
    { name: 'because (Nêu lý do)', pat: 'Mệnh đề 1 + because + S + V', ex: 'I wake up early because I want to exercise.', vi: 'Tôi dậy sớm vì tôi muốn tập thể dục.' },
    { name: 'although (Nhượng bộ)', pat: 'Although + S + V, S + V', ex: 'Although English feels hard, daily practice helps.', vi: 'Dù tiếng Anh thấy khó, luyện mỗi ngày vẫn giúp ích.' },
    { name: 'so (Kết quả)', pat: 'Nguyên nhân, so + kết quả', ex: 'It rained heavily, so we stayed at home.', vi: 'Trời mưa to nên chúng tôi ở nhà.' },
    { name: 'to + V (Mục đích)', pat: 'S + V + to + V nguyên mẫu', ex: 'She saves money to buy a new laptop.', vi: 'Cô ấy tiết kiệm tiền để mua laptop mới.' }
  ];

  const WRITE_ERRORS = [
    { err: 'Thiếu to-be trước tính từ', bad: 'She very tired today.', ok: 'She is very tired today.', why: 'Tiếng Việt nói "cô ấy rất mệt", nhưng tiếng Anh BẮT BUỘC có is/are/was/were.' },
    { err: 'Quên -s ngôi thứ 3 số ít', bad: 'He go to school by bus.', ok: 'He goes to school by bus.', why: 'Chủ ngữ he/she/it ở Hiện tại đơn luôn thêm -s/-es.' },
    { err: 'Dùng sai thì quá khứ', bad: 'Yesterday I visit my friend.', ok: 'Yesterday I visited my friend.', why: 'Có "Yesterday" → động từ PHẢI chia quá khứ (visited).' },
    { err: 'Thiếu / sai giới từ', bad: 'I listen music every night.', ok: 'I listen to music every night.', why: 'Sau listen luôn phải có giới từ TO.' },
    { err: 'Nhầm make vs do', bad: 'I want to do a clear plan.', ok: 'I want to make a clear plan.', why: 'Lập kế hoạch dùng MAKE a plan; làm bài tập dùng DO homework.' },
    { err: 'Câu cụt thiếu chủ ngữ', bad: 'Very useful for students.', ok: 'This app is very useful for students.', why: 'Mọi câu tiếng Anh chuẩn phải có đủ S + V.' }
  ];

  const SPEAK_P1 = [
    { topic: 'Work / Study', q: 'What do you do?', ans: 'Actually, I am a student preparing for IELTS. I spend an hour daily on typing and listening because I want to improve steadily.', vi: 'Thực ra mình là học sinh đang ôn IELTS. Mình dành 1 tiếng mỗi ngày để gõ từ và nghe vì muốn tiến bộ đều.' },
    { topic: 'Work / Study', q: 'Do you like your study routine?', ans: 'Yes, I really like it. For example, studying in short blocks keeps my mind fresh and stops me from feeling bored.', vi: 'Có, mình rất thích. Ví dụ, học từng chặng ngắn giúp đầu óc tỉnh táo và không chán.' },
    { topic: 'Hobbies', q: 'What do you do in your free time?', ans: 'I usually listen to podcasts or take a short walk. It helps me relax after a busy day at school.', vi: 'Mình thường nghe podcast hoặc đi bộ ngắn. Nó giúp mình thư giãn sau ngày bận rộn.' },
    { topic: 'Hobbies', q: 'Do you prefer indoor or outdoor activities?', ans: 'Actually, I prefer outdoor activities because fresh air gives me more energy. For example, jogging in the park makes me sleep better.', vi: 'Thực ra mình thích hoạt động ngoài trời vì không khí trong lành cho thêm năng lượng.' },
    { topic: 'Home', q: 'Where do you live?', ans: 'I live in a small, quiet house with my family. My favourite place is the living room because it feels warm and bright.', vi: 'Mình sống ở một ngôi nhà nhỏ yên tĩnh cùng gia đình. Chỗ mình thích nhất là phòng khách vì ấm và sáng.' },
    { topic: 'Home', q: 'What would you like to change about your room?', ans: 'I would like to add a bigger desk so I can keep my books tidy and focus better on studying.', vi: 'Mình muốn thêm một cái bàn lớn hơn để xếp sách gọn và tập trung học hơn.' },
    { topic: 'Food', q: 'What is your favourite food?', ans: 'My favourite food is Vietnamese noodle soup because it is warm and tasty. I often eat it for breakfast on weekends.', vi: 'Món yêu thích của mình là phở vì ấm và ngon. Mình hay ăn sáng cuối tuần.' },
    { topic: 'Food', q: 'Do you like cooking?', ans: 'Yes, I enjoy simple home cooking. For example, making eggs and soup saves money and feels healthier than fast food.', vi: 'Có, mình thích nấu món đơn giản ở nhà vì tiết kiệm và lành mạnh hơn đồ ăn nhanh.' },
    { topic: 'Daily Life', q: 'Are you a morning person?', ans: 'Actually, yes. In the morning my house is very quiet, so it is the best time for me to learn new words.', vi: 'Thực ra có. Buổi sáng nhà rất yên tĩnh nên học từ mới vào giờ đó tốt nhất.' },
    { topic: 'Daily Life', q: 'How do you travel every day?', ans: 'I usually take the bus because it is cheap and safe. While riding, I often review flashcards on my phone.', vi: 'Mình thường đi xe buýt vì rẻ và an toàn. Trên đường đi mình hay ôn flashcard trên điện thoại.' }
  ];

  function mountListening() {
    const tab = document.getElementById('tab-listening');
    if (!tab || document.getElementById('v89-listen-card')) return;
    const card = document.createElement('div');
    card.id = 'v89-listen-card';
    card.className = 'v89-card';
    card.innerHTML = `
      <span class="v51-j-badge">🎧 v89 · NGHE ĐIỀN TỪ PART 1 (0–5.0 · 10 CÂU THỰC CHIẾN)</span>
      <h3 class="v76-title" style="margin-top:4px">Bấm nghe UK → gõ cụm bị ẩn → xem giải thích bẫy nối âm &amp; số/giờ</h3>
      <div class="v89-grid cols-2">
        ${LISTEN_DRILLS.map((d, i) => `
          <div class="v89-item">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <b>Câu ${i + 1}</b>
              <div class="v76-btns">
                <button type="button" class="v76-btn pri" data-v89-lsay="${i}" style="min-height:24px;padding:2px 7px">UK</button>
                <button type="button" class="v76-btn" data-v89-lslow="${i}" style="min-height:24px;padding:2px 7px">0.72×</button>
              </div>
            </div>
            <div style="margin-top:4px">${esc(d.prompt)}</div>
            <input type="text" class="v89-input" data-v89-lin="${i}" placeholder="Gõ cụm còn thiếu..." autocomplete="off" />
            <div class="v76-btns" style="margin-top:6px">
              <button type="button" class="v76-btn pri" data-v89-lchk="${i}" style="min-height:24px;padding:2px 8px">Kiểm tra</button>
            </div>
            <div id="v89-lfb-${i}" style="margin-top:4px;font-size:11.5px"></div>
          </div>
        `).join('')}
      </div>
    `;
    card.querySelectorAll('[data-v89-lsay]').forEach((b) => { b.onclick = () => say(LISTEN_DRILLS[b.dataset.v89Lsay].text, 'en-GB', 0.9); });
    card.querySelectorAll('[data-v89-lslow]').forEach((b) => { b.onclick = () => say(LISTEN_DRILLS[b.dataset.v89Lslow].text, 'en-GB', 0.72); });
    card.querySelectorAll('[data-v89-lchk]').forEach((b) => {
      b.onclick = () => {
        const i = Number(b.dataset.v89Lchk);
        const val = norm(card.querySelector(`[data-v89-lin="${i}"]`).value);
        const d = LISTEN_DRILLS[i];
        const fb = card.querySelector(`#v89-lfb-${i}`);
        if (val === norm(d.blank)) fb.innerHTML = `<span style="color:#15803d;font-weight:700">✅ Chuẩn! ${esc(d.tip)}</span>`;
        else fb.innerHTML = `<span style="color:#b91c1c;font-weight:700">❌ Đáp án: <b>${esc(d.blank)}</b>.</span> ${esc(d.tip)}`;
      };
    });
    tab.insertBefore(card, tab.firstChild);
  }

  function mountReading() {
    const tab = document.getElementById('tab-reading');
    if (!tab || document.getElementById('v89-read-card')) return;
    const card = document.createElement('div');
    card.id = 'v89-read-card';
    card.className = 'v89-card';
    card.innerHTML = `
      <span class="v51-j-badge">📖 v89 · ĐỌC HIỂU T/F/NG NỀN TẢNG (BAND 4.0–5.0 · SONG NGỮ TỪNG CÂU)</span>
      <h3 class="v76-title" style="margin-top:4px">3 đoạn đọc ngắn 100–140 từ kèm giải thích tiếng Việt rõ ràng</h3>
      <div style="display:grid;gap:12px;margin-top:10px">
        ${READ_PASSAGES.map((p, pi) => `
          <div class="v89-item">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
              <strong>${esc(p.title)}</strong>
              <div class="v76-btns">
                <button type="button" class="v76-btn pri" data-v89-rsay="${pi}" style="min-height:24px;padding:2px 8px">🔊 Nghe đoạn</button>
                <button type="button" class="v76-btn" data-v89-rvi="${pi}" style="min-height:24px;padding:2px 8px">🇻🇳 Hiện dịch</button>
              </div>
            </div>
            <div style="margin-top:6px">
              ${p.en.map((line, li) => `<div style="margin-bottom:3px">${esc(line)}<div class="v89-rvi-${pi}" style="display:none;color:var(--text-secondary);font-size:11.5px">↳ ${esc(p.vi[li])}</div></div>`).join('')}
            </div>
            <div style="margin-top:8px;display:grid;gap:6px">
              ${p.qs.map((q, qi) => `
                <div style="padding:7px;border-radius:8px;background:var(--surface-card,#fff)">
                  <div><b>${qi + 1}.</b> ${esc(q.q)}</div>
                  <div class="v76-btns" style="margin-top:4px">
                    ${['True', 'False', 'Not Given'].map((opt) => `<button type="button" class="v76-btn" data-v89-rq="${pi}-${qi}-${opt}" style="min-height:24px;padding:2px 8px">${opt}</button>`).join('')}
                  </div>
                  <div id="v89-rfb-${pi}-${qi}" style="margin-top:3px;font-size:11.5px"></div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
    card.querySelectorAll('[data-v89-rsay]').forEach((b) => {
      b.onclick = () => say(READ_PASSAGES[b.dataset.v89Rsay].en.join(' '), 'en-GB', 0.9);
    });
    card.querySelectorAll('[data-v89-rvi]').forEach((b) => {
      b.onclick = () => {
        const pi = b.dataset.v89Rvi;
        card.querySelectorAll(`.v89-rvi-${pi}`).forEach((el) => {
          el.style.display = el.style.display === 'none' ? 'block' : 'none';
        });
      };
    });
    card.querySelectorAll('[data-v89-rq]').forEach((b) => {
      b.onclick = () => {
        const [pi, qi, pick] = b.dataset.v89Rq.split('-');
        const q = READ_PASSAGES[pi].qs[qi];
        const fb = card.querySelector(`#v89-rfb-${pi}-${qi}`);
        if (pick === q.ans) fb.innerHTML = `<span style="color:#15803d;font-weight:700">✅ Đúng (${q.ans})!</span> ${esc(q.exp)}`;
        else fb.innerHTML = `<span style="color:#b91c1c;font-weight:700">❌ Đáp án đúng: ${q.ans}.</span> ${esc(q.exp)}`;
      };
    });
    tab.insertBefore(card, tab.firstChild);
  }

  function mountWriting() {
    const tab = document.getElementById('tab-writing');
    if (!tab || document.getElementById('v89-write-card')) return;
    const card = document.createElement('div');
    card.id = 'v89-write-card';
    card.className = 'v89-card';
    card.innerHTML = `
      <span class="v51-j-badge">✍️ v89 · KHUNG CÂU NỀN TẢNG &amp; 6 LỖI MẤT GỐC HAY GẶP (0–5.0)</span>
      <h3 class="v76-title" style="margin-top:4px">5 khung câu ăn điểm chắc tay + 6 lỗi phải né trước khi viết Task 2</h3>
      <div class="v89-grid cols-2">
        ${WRITE_FRAMES.map((f) => `
          <div class="v89-item">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <strong>${esc(f.name)}</strong>
              <button type="button" class="v76-btn pri" data-v89-wsay="${esc(f.ex)}" style="min-height:24px;padding:2px 7px">UK</button>
            </div>
            <div style="font-size:11.5px;color:var(--accent);font-weight:700;margin-top:2px">📐 ${esc(f.pat)}</div>
            <div style="margin-top:3px"><em>${esc(f.ex)}</em></div>
            <div style="font-size:11.5px;color:var(--text-secondary)">↳ ${esc(f.vi)}</div>
          </div>
        `).join('')}
      </div>
      <div class="v89-grid cols-2" style="margin-top:10px">
        ${WRITE_ERRORS.map((e) => `
          <div class="v89-item">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <strong>⚠️ ${esc(e.err)}</strong>
              <button type="button" class="v76-btn pri" data-v89-wsay="${esc(e.ok)}" style="min-height:24px;padding:2px 7px">UK</button>
            </div>
            <div style="margin-top:3px"><span class="v89-tag bad">SAI</span><s>${esc(e.bad)}</s></div>
            <div style="margin-top:2px"><span class="v89-tag ok">ĐÚNG</span><b>${esc(e.ok)}</b></div>
            <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px">💡 ${esc(e.why)}</div>
          </div>
        `).join('')}
      </div>
    `;
    card.querySelectorAll('[data-v89-wsay]').forEach((b) => { b.onclick = () => say(b.dataset.v89Wsay, 'en-GB', 0.9); });
    tab.insertBefore(card, tab.firstChild);
  }

  function mountSpeaking() {
    const tab = document.getElementById('tab-speaking');
    if (!tab || document.getElementById('v89-speak-card')) return;
    const card = document.createElement('div');
    card.id = 'v89-speak-card';
    card.className = 'v89-card';
    card.innerHTML = `
      <span class="v51-j-badge">🎙 v89 · SPEAKING PART 1 NỀN TẢNG (10 MẪU NGẮN 2–3 CÂU)</span>
      <h3 class="v76-title" style="margin-top:4px">Công thức nối ý tự nhiên: Actually / Because / For example</h3>
      <div class="v89-grid cols-2">
        ${SPEAK_P1.map((s) => `
          <div class="v89-item">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <span class="v89-tag">${esc(s.topic)}</span>
              <button type="button" class="v76-btn pri" data-v89-ssay="${esc(s.ans)}" style="min-height:24px;padding:2px 7px">UK</button>
            </div>
            <div style="font-weight:800;margin-top:4px">Q: ${esc(s.q)}</div>
            <div style="margin-top:3px">“${esc(s.ans)}”</div>
            <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px">↳ ${esc(s.vi)}</div>
          </div>
        `).join('')}
      </div>
    `;
    card.querySelectorAll('[data-v89-ssay]').forEach((b) => { b.onclick = () => say(b.dataset.v89Ssay, 'en-GB', 0.9); });
    tab.insertBefore(card, tab.firstChild);
  }

  function boot() {
    setTimeout(organizeHeader, 1200);
    setTimeout(organizeHeader, 2800);
    setTimeout(() => {
      mountListening();
      mountReading();
      mountWriting();
      mountSpeaking();
    }, 1700);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
