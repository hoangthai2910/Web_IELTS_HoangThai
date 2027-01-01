/* ==========================================================================
   Lucas Band 8.0 — Upgrade v67:
   1. Dedicated Mobile Mode vs Tablet/Laptop Mode Switcher (auto + manual)
   2. Writing Error Clinic & Interactive Standard Band 7.5+ Essay Diff:
      - Top: Draft with wavy red underline + compact non-overlapping top correction pill
      - Bottom: Standard Band 7.5+ essay with colored corrected words (tap -> shows wrong vs fix + explanation)
   3. +30 Commonly Confused & Native-Upgrade IELTS Words Pack
   ========================================================================== */
(() => {
  'use strict';

  const LS_DEVICE = 'lucas_v67_device_mode';

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function say(text, lang = 'en-GB', rate = 0.92) {
    if (!text) return;
    if (typeof window.speakHD === 'function') window.speakHD(text, lang, rate);
    else if (typeof window.speakText === 'function') window.speakText(text, lang, rate);
  }

  /* ========================================================================
     1. DEDICATED MOBILE MODE vs TABLET/LAPTOP MODE
     ======================================================================== */
  function getAutoDevice() {
    return window.innerWidth < 768 ? 'mobile' : 'desktop';
  }

  function applyDeviceMode(pref) {
    const mode = (pref === 'mobile' || pref === 'desktop') ? pref : getAutoDevice();
    document.documentElement.setAttribute('data-v67-device', mode);
    const bar = document.getElementById('v67-device-bar');
    if (bar) {
      bar.querySelectorAll('.v67-dev-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.dev === mode);
      });
    }
  }

  function mountDeviceSwitcher() {
    if (document.getElementById('v67-device-bar')) return;
    const saved = localStorage.getItem(LS_DEVICE) || 'auto';
    const bar = document.createElement('div');
    bar.id = 'v67-device-bar';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Chế độ hiển thị Điện thoại hoặc Tablet/Laptop');
    bar.innerHTML = `
      <button type="button" class="v67-dev-btn" data-dev="mobile" title="Giao diện gọn 1 cột cho Điện thoại">📱 Điện thoại</button>
      <button type="button" class="v67-dev-btn" data-dev="desktop" title="Giao diện rộng 2 cột cho Tablet / Laptop">💻 Tablet/PC</button>
    `;
    document.body.appendChild(bar);

    bar.querySelectorAll('.v67-dev-btn').forEach((btn) => {
      btn.onclick = () => {
        const m = btn.dataset.dev;
        localStorage.setItem(LS_DEVICE, m);
        applyDeviceMode(m);
      };
    });

    applyDeviceMode(saved);
    window.addEventListener('resize', () => {
      if ((localStorage.getItem(LS_DEVICE) || 'auto') === 'auto') {
        applyDeviceMode('auto');
      }
    });
  }

  /* ========================================================================
     2. WRITING ERROR CLINIC & INTERACTIVE BAND 7.5+ ESSAY DIFF
     ======================================================================== */
  const WRITING_CLINIC_ESSAYS = [
    {
      title: 'Task 2 · Giáo dục trực tuyến (Online Learning)',
      level: 'Band 5.0 → Band 7.5+',
      // Segments: either plain string or { id, bad, fix, why }
      draft: [
        'Nowadays, many students ',
        { id: 'e1', bad: 'prefers', fix: 'prefer', why: 'Chủ ngữ số nhiều "many students" → động từ nguyên mẫu "prefer" (không thêm s).' },
        ' studying online ',
        { id: 'e2', bad: 'because', fix: 'since', why: 'Dùng "since" hoặc "as" giúp tránh lặp từ "because" và tạo văn phong học thuật mượt hơn.' },
        ' they can find ',
        { id: 'e3', bad: 'many informations', fix: 'abundant information', why: '"Information" là danh từ KHÔNG đếm được — tuyệt đối không thêm "s" và không dùng "many"!' },
        ' at home. ',
        { id: 'e4', bad: 'Because', fix: 'Although', why: 'Bẫy người Việt hay mắc: KHÔNG dùng cả "Because ... so ..." trong cùng 1 câu! Hoặc dùng "Although ..." khi hai vế trái chiều.' },
        ' online classes save time, ',
        { id: 'e5', bad: 'so some learners', fix: 'some learners', why: 'Đã có liên từ ở đầu câu thì vế sau tuyệt đối bỏ "so" hoặc "but" đi.' },
        ' still struggle to ',
        { id: 'e6', bad: 'concentrate in', fix: 'concentrate on', why: 'Giới từ chuẩn bắt buộc: "concentrate ON + N/V-ing" (tập trung vào).' },
        ' their lessons without a teacher.'
      ],
      model: [
        'Nowadays, a growing number of students ',
        { id: 'e1', text: 'prefer' },
        ' online courses ',
        { id: 'e2', text: 'since' },
        ' they can access ',
        { id: 'e3', text: 'abundant information' },
        ' flexibly from home. ',
        { id: 'e4', text: 'Although' },
        ' virtual classes save commuting time, ',
        { id: 'e5', text: 'some learners' },
        ' still struggle to ',
        { id: 'e6', text: 'concentrate on' },
        ' complex lessons without direct teacher supervision.'
      ],
      modelFullText: 'Nowadays, a growing number of students prefer online courses since they can access abundant information flexibly from home. Although virtual classes save commuting time, some learners still struggle to concentrate on complex lessons without direct teacher supervision.'
    },
    {
      title: 'Task 2 · Bảo vệ môi trường & Giao thông',
      level: 'Band 5.0 → Band 7.5+',
      draft: [
        'Air pollution ',
        { id: 'm1', bad: 'affect to', fix: 'affects', why: '"Affect" là ngoại động từ đi thẳng với tân ngữ (KHÔNG có "to") và chủ ngữ số ít "Air pollution" phải chia "affects"!' },
        ' public health seriously in big cities. Therefore, government should ',
        { id: 'm2', bad: 'discuss about', fix: 'address', why: 'KHÔNG dùng "discuss about"! Dùng "discuss + N" hoặc động từ Band 7.5+ "address + issue" (giải quyết vấn đề).' },
        ' this problem quickly. People ought to ',
        { id: 'm3', bad: 'cut down', fix: 'cut down on', why: 'Cụm động từ đầy đủ để cắt giảm thứ gì phải có giới từ "on": "cut down ON private cars".' },
        ' private cars and use ',
        { id: 'm4', bad: 'public transports', fix: 'public transit', why: '"Transport" (Anh-Anh) là danh từ không đếm được — không thêm "s"! Dùng "public transport" hoặc "public transit".' },
        ' to ',
        { id: 'm5', bad: 'make air cleaner', fix: 'mitigate urban emissions', why: 'Nâng từ cụm thông thường "make air cleaner" (Band 5.0) lên collocation học thuật "mitigate urban emissions" (Band 7.5+).' },
        '.'
      ],
      model: [
        'Air pollution severely ',
        { id: 'm1', text: 'affects' },
        ' public health across major cities. Consequently, authorities must ',
        { id: 'm2', text: 'address' },
        ' this crisis urgently. Commuters ought to ',
        { id: 'm3', text: 'cut down on' },
        ' private vehicle use and adopt reliable ',
        { id: 'm4', text: 'public transit' },
        ' to ',
        { id: 'm5', text: 'mitigate urban emissions' },
        '.'
      ],
      modelFullText: 'Air pollution severely affects public health across major cities. Consequently, authorities must address this crisis urgently. Commuters ought to cut down on private vehicle use and adopt reliable public transit to mitigate urban emissions.'
    },
    {
      title: 'Task 2 · Điện thoại & Sự tập trung',
      level: 'Band 5.0 → Band 7.5+',
      draft: [
        'In modern life, smartphone is ',
        { id: 't1', bad: 'very convenient for me', fix: 'indispensable', why: 'Trong Writing Task 2 tránh ngôi thứ nhất "for me" ở câu mở đầu khái quát; dùng tính từ học thuật "indispensable" (không thể thiếu).' },
        ', ',
        { id: 't2', bad: 'however many people', fix: '; however, many users', why: 'Lỗi Comma Splice rất hay mất điểm GRA! Trước "however" phải dùng dấu chấm (.) hoặc chấm phẩy (;), và sau "however" có dấu phẩy (,).' },
        ' spend too much time ',
        { id: 't3', bad: 'to scroll', fix: 'scrolling', why: 'Công thức bắt buộc: "spend + time/money + V-ing" (KHÔNG dùng "to V").' },
        ' social media. This habit ',
        { id: 't4', bad: 'make them tired', fix: 'erodes their focus', why: 'Chủ ngữ số ít "This habit" phải chia động từ thêm s; nâng cấp lên "erodes their focus" (bào mòn sự tập trung) ăn điểm Lexical Resource.' },
        ' and reduces work productivity.'
      ],
      model: [
        'In contemporary society, smartphones have become ',
        { id: 't1', text: 'indispensable' },
        '',
        { id: 't2', text: '; however, many users' },
        ' spend excessive hours ',
        { id: 't3', text: 'scrolling' },
        ' through short-form feeds. This habit gradually ',
        { id: 't4', text: 'erodes their focus' },
        ' and undermines overall workplace productivity.'
      ],
      modelFullText: 'In contemporary society, smartphones have become indispensable; however, many users spend excessive hours scrolling through short-form feeds. This habit gradually erodes their focus and undermines overall workplace productivity.'
    },
    {
      title: 'Task 1 · Biểu đồ Đường (Năng lượng sạch 2010–2020)',
      level: 'Band 5.0 → Band 7.5+',
      draft: [
        'Between 2010 and 2020, solar power output ',
        { id: 'g1', bad: 'is increased', fix: 'rose sharply', why: 'Động từ "increase/rise" là nội động từ — KHÔNG chia bị động "is increased"! Và mốc 2010–2020 đã qua nên phải dùng Quá khứ đơn.' },
        ' from 10% ',
        { id: 'g2', bad: 'until', fix: 'to', why: 'Cặp giới từ số liệu chuẩn bắt buộc: "from X TO Y" (KHÔNG dùng "from X until Y").' },
        ' 42%. Meanwhile, coal usage ',
        { id: 'g3', bad: 'go down', fix: 'declined steadily', why: 'Sai thì Quá khứ đơn + từ "go down" quá thông tục; đổi thành "declined steadily" chuẩn Band 7.5+.' },
        ', ',
        { id: 'g4', bad: 'reached', fix: 'reaching', why: 'Rút gọn mệnh đề quan hệ/kết quả sau dấu phẩy phải dùng V-ing ("reaching its lowest level") để tránh 2 động từ chính không có từ nối!' },
        ' its lowest level in 2020.'
      ],
      model: [
        'Between 2010 and 2020, solar power output ',
        { id: 'g1', text: 'rose sharply' },
        ' from 10% ',
        { id: 'g2', text: 'to' },
        ' 42%. Meanwhile, coal consumption ',
        { id: 'g3', text: 'declined steadily' },
        ', ',
        { id: 'g4', text: 'reaching' },
        ' its lowest point in the final year.'
      ],
      modelFullText: 'Between 2010 and 2020, solar power output rose sharply from 10% to 42%. Meanwhile, coal consumption declined steadily, reaching its lowest point in the final year.'
    },
    {
      title: 'Task 2 · Cân bằng Công việc & Cuộc sống (Work-Life Balance)',
      level: 'Band 5.0 → Band 7.5+',
      draft: [
        'Many employees work overtime every day ',
        { id: 'w1', bad: 'for earning', fix: 'to earn', why: 'Diễn đạt mục đích của hành động dùng "to + V" (to earn), KHÔNG dùng "for + V-ing"!' },
        ' higher salaries. However, ',
        { id: 'w2', bad: 'this cause', fix: 'this causes', why: 'Đại từ số ít "this" làm chủ ngữ bắt buộc động từ phải chia số ít "causes".' },
        ' serious health problems and ',
        { id: 'w3', bad: 'less time', fix: 'leaves little time', why: 'Thiếu động từ song song với "causes" — dùng "leaves little time" giúp câu cân đối và tự nhiên hơn.' },
        ' for family. Companies should offer ',
        { id: 'w4', bad: 'flexible working time', fix: 'flexible working hours', why: 'Collocation chuẩn bản xứ luôn dùng số nhiều "flexible working hours" (giờ làm việc linh hoạt).' },
        ' so staff can ',
        { id: 'w5', bad: 'cope up with', fix: 'cope with', why: 'Lỗi cực phổ biến: chỉ dùng "cope WITH" — tuyệt đối không có chữ "up"!' },
        ' daily stress.'
      ],
      model: [
        'Many employees routinely work overtime ',
        { id: 'w1', text: 'to earn' },
        ' higher incomes. However, ',
        { id: 'w2', text: 'this causes' },
        ' chronic fatigue and ',
        { id: 'w3', text: 'leaves little time' },
        ' for family life. Employers ought to offer ',
        { id: 'w4', text: 'flexible working hours' },
        ' so staff can effectively ',
        { id: 'w5', text: 'cope with' },
        ' workplace pressure.'
      ],
      modelFullText: 'Many employees routinely work overtime to earn higher incomes. However, this causes chronic fatigue and leaves little time for family life. Employers ought to offer flexible working hours so staff can effectively cope with workplace pressure.'
    },
    {
      title: 'Task 1 · Biểu đồ Cột (Chi tiêu Hộ gia đình)',
      level: 'Band 5.0 → Band 7.5+',
      draft: [
        'The bar chart ',
        { id: 'b1', bad: 'compare', fix: 'compares', why: 'Chủ ngữ số ít "The bar chart" → động từ mở bài Task 1 bắt buộc thêm s: "compares"!' },
        ' household spending ',
        { id: 'b2', bad: 'in', fix: 'across', why: 'So sánh nhiều quốc gia/thành phố dùng "across four nations" tự nhiên và học thuật hơn "in".' },
        ' four nations in 2020. Overall, housing ',
        { id: 'b3', bad: 'was the biggest', fix: 'accounted for the largest share', why: 'Thay "was the biggest" (Band 5.0) bằng cụm tủ Task 1 "accounted for the largest share" (chiếm tỷ trọng lớn nhất → Band 7.5+).' },
        ' of expenditure, ',
        { id: 'b4', bad: 'but', fix: 'whereas', why: 'Dùng liên từ đối chiếu học thuật "whereas" thay cho "but" trong Task 1.' },
        ' leisure received the smallest proportion.'
      ],
      model: [
        'The bar chart ',
        { id: 'b1', text: 'compares' },
        ' household spending ',
        { id: 'b2', text: 'across' },
        ' four nations in 2020. Overall, housing ',
        { id: 'b3', text: 'accounted for the largest share' },
        ' of expenditure, ',
        { id: 'b4', text: 'whereas' },
        ' leisure consistently received the smallest proportion.'
      ],
      modelFullText: 'The bar chart compares household spending across four nations in 2020. Overall, housing accounted for the largest share of expenditure, whereas leisure consistently received the smallest proportion.'
    }
  ];

  function mountWritingErrorClinic() {
    const tab = document.getElementById('tab-writing');
    if (!tab || document.getElementById('v67-writing-clinic')) return;

    const card = document.createElement('div');
    card.id = 'v67-writing-clinic';
    card.className = 'v67-clinic-card';

    let eIdx = 0;
    let selectedId = null;

    const render = () => {
      const essay = WRITING_CLINIC_ESSAYS[eIdx];
      const errMap = {};
      essay.draft.forEach((seg) => {
        if (seg && typeof seg === 'object') errMap[seg.id] = seg;
      });
      if (!selectedId || !errMap[selectedId]) {
        selectedId = Object.keys(errMap)[0] || null;
      }
      const activeErr = selectedId ? errMap[selectedId] : null;

      const draftHtml = essay.draft.map((seg) => {
        if (typeof seg === 'string') return esc(seg);
        return `<span class="v67-err-wrap ${seg.id === selectedId ? 'active' : ''}" data-v67-err="${seg.id}" title="Bấm để xem giải thích lỗi"><span class="v67-err-sup">${esc(seg.fix)}</span><span class="v67-err-bad">${esc(seg.bad)}</span></span>`;
      }).join('');

      const modelHtml = essay.model.map((seg) => {
        if (typeof seg === 'string') return esc(seg);
        return `<span class="v67-fix-word ${seg.id === selectedId ? 'active' : ''}" data-v67-err="${seg.id}" title="Bấm để xem từ sai ở trên và cách sửa">${esc(seg.text)}</span>`;
      }).join('');

      card.innerHTML = `
        <div class="v65-skill-head">
          <div>
            <span class="v51-j-badge">✍️ PHÒNG SỬA LỖI WRITING CHUẨN GIÁM KHẢO · ${esc(essay.level)}</span>
            <h3 class="v65-skill-title">${esc(essay.title)} (${eIdx + 1}/${WRITING_CLINIC_ESSAYS.length})</h3>
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            <button type="button" class="v52-vbtn pri" id="v67-cl-say">🔊 Nghe bài chuẩn</button>
            <button type="button" class="v52-vbtn" id="v67-cl-slow">🐢 Nghe chậm</button>
            <button type="button" class="v52-vbtn" id="v67-cl-next">Đề tiếp →</button>
          </div>
        </div>

        <div style="font-size:12.5px;color:var(--text-secondary);margin-bottom:8px">
          👇 <strong>Phần trên:</strong> chữ gạch chân đỏ là lỗi hay sai (có từ sửa gọn phía trên không che dòng). <strong>Phần dưới:</strong> bài văn chuẩn — <em>bấm vào các cụm màu xanh</em> để đối chiếu ngay lỗi sai &amp; cách sửa!
        </div>

        <div class="v67-clinic-grid">
          <div>
            <div style="font-size:12px;font-weight:800;color:#b91c1c;margin-bottom:5px">1️⃣ BÀI VIẾT CÓ LỖI HAY SAI (Gạch chân + Sửa trên đầu)</div>
            <div class="v67-essay-draft">${draftHtml}</div>
          </div>

          <div>
            <div style="font-size:12px;font-weight:800;color:#0f766e;margin-bottom:5px">2️⃣ BÀI VĂN CHUẨN BAND 7.5+ (Bấm chữ màu xanh để xem lỗi cũ → từ mới)</div>
            <div class="v67-essay-model" style="margin-top:0">${modelHtml}</div>
          </div>
        </div>

        ${activeErr ? `
          <div class="v67-inspector" id="v67-inspector">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px">
              <div>
                <span style="color:#b91c1c;font-weight:800">❌ Từ sai:</span> <s style="color:#b91c1c">${esc(activeErr.bad)}</s>
                &nbsp;→&nbsp;
                <span style="color:#0f766e;font-weight:800">✅ Sửa chuẩn:</span> <strong style="color:#0f766e">${esc(activeErr.fix)}</strong>
              </div>
              <button type="button" class="v52-vbtn" id="v67-ins-say" style="padding:3px 9px;font-size:11.5px">🔊 Nghe cụm chuẩn</button>
            </div>
            <div style="margin-top:5px">💡 <strong>Giải thích &amp; Quy tắc tránh sai:</strong> ${esc(activeErr.why)}</div>
          </div>
        ` : ''}
      `;

      card.querySelector('#v67-cl-say').onclick = () => say(essay.modelFullText, 'en-GB', 0.92);
      card.querySelector('#v67-cl-slow').onclick = () => say(essay.modelFullText, 'en-GB', 0.78);
      card.querySelector('#v67-cl-next').onclick = () => {
        eIdx = (eIdx + 1) % WRITING_CLINIC_ESSAYS.length;
        selectedId = null;
        render();
      };
      const insSay = card.querySelector('#v67-ins-say');
      if (insSay && activeErr) insSay.onclick = () => say(activeErr.fix, 'en-GB', 0.9);

      card.querySelectorAll('[data-v67-err]').forEach((el) => {
        el.onclick = () => {
          selectedId = el.dataset.v67Err;
          render();
        };
      });
    };

    render();
    const v65W = document.getElementById('v65-writing-pro');
    if (v65W && v65W.parentNode) v65W.parentNode.insertBefore(card, v65W);
    else tab.appendChild(card);
  }

  /* ========================================================================
     3. +30 COMMONLY CONFUSED & HIGH-IMPACT IELTS / NATIVE VOCAB PACK
     ======================================================================== */
  const V67_VOCAB_PACK = [
    // Band 0-3.5 (6)
    { word: 'lend', ipa: '/lend/', pos: 'v', band: '0-3.5', topic: 'Common Traps (Hay Sai)', reg: 'core', meaning: 'cho ai đó mượn (đồ vật, tiền)', col: 'lend a pen to a classmate', ex: 'Could you lend me your charger for twenty minutes?', exVi: 'Bạn có thể cho mình mượn cục sạc hai mươi phút được không?', syn: 'loan', tip: '⚠️ Hay nhầm: LEND (cho đi mượn) ≠ BORROW (mượn về). Mẹo: Lend = Let it go!' },
    { word: 'bored', ipa: '/bɔːd/', pos: 'adj', band: '0-3.5', topic: 'Common Traps (Hay Sai)', reg: 'spoken', meaning: 'cảm thấy chán nản (dùng cho người)', col: 'get bored waiting in line', ex: 'Children easily get bored during long car journeys without music.', exVi: 'Trẻ em dễ cảm thấy chán trong những chuyến xe dài không có nhạc.', syn: 'uninterested', tip: '⚠️ Hay nhầm: "I am BORED" (tôi thấy chán) ≠ "I am BORING" (tôi là người nhàm chán)!' },
    { word: 'funny', ipa: '/ˈfʌn.i/', pos: 'adj', band: '0-3.5', topic: 'Common Traps (Hay Sai)', reg: 'spoken', meaning: 'hài hước, gây cười', col: 'tell a really funny story', ex: 'My uncle always tells funny jokes at family dinners.', exVi: 'Chú tôi luôn kể những câu chuyện hài hước trong bữa tối gia đình.', syn: 'humorous, amusing', tip: '⚠️ Hay nhầm: FUNNY = buồn cười; FUN = vui vẻ thú vị ("The party was fun", không nói "funny"!).' },
    { word: 'listen to', ipa: '/ˈlɪs.ən tuː/', pos: 'phrasal', band: '0-3.5', topic: 'Common Traps (Hay Sai)', reg: 'core', meaning: 'lắng nghe (luôn có giới từ TO)', col: 'listen to English podcasts daily', ex: 'I listen to short BBC news clips while making breakfast.', exVi: 'Tôi nghe các đoạn tin ngắn của BBC trong lúc làm bữa sáng.', syn: 'tune in to', tip: '⚠️ Lỗi người Việt hay quên: Luôn nói "listen TO music", tuyệt đối không nói "listen music"!' },
    { word: 'arrive at', ipa: '/əˈraɪv æt/', pos: 'phrasal', band: '0-3.5', topic: 'Common Traps (Hay Sai)', reg: 'core', meaning: 'đến nơi (địa điểm nhỏ: sân bay, ga, trường)', col: 'arrive at the airport early', ex: 'Passengers should arrive at the station fifteen minutes before departure.', exVi: 'Hành khách nên đến nhà ga sớm mười lăm phút trước giờ khởi hành.', syn: 'reach, get to', tip: '⚠️ Quy tắc vàng: arrive AT (địa điểm nhỏ) · arrive IN (thành phố/quốc gia) · KHÔNG dùng "arrive to"!' },
    { word: 'depend on', ipa: '/dɪˈpend ɒn/', pos: 'phrasal', band: '0-3.5', topic: 'Common Traps (Hay Sai)', reg: 'core', meaning: 'phụ thuộc vào, tùy vào', col: 'depend on daily weather conditions', ex: 'Our weekend picnic plans depend on whether it rains tomorrow.', exVi: 'Kế hoạch dã ngoại cuối tuần của chúng tôi phụ thuộc vào việc mai có mưa không.', syn: 'rely on', tip: '⚠️ Luôn đi với "ON" — không bao giờ dùng "depend in" hay "depend to".' },

    // Band 3.5-4.5 (6)
    { word: 'affect', ipa: '/əˈfekt/', pos: 'v', band: '3.5-4.5', topic: 'Common Traps (Hay Sai)', reg: 'core', meaning: 'ảnh hưởng trực tiếp đến (ĐỘNG TỪ)', col: 'directly affect sleep quality', ex: 'Drinking strong coffee late at night can affect your deep sleep.', exVi: 'Uống cà phê đậm vào tối muộn có thể ảnh hưởng tới giấc ngủ sâu của bạn.', syn: 'influence, impact', tip: '⚠️ Cặp hay nhầm số 1: AFFECT (động từ, KHÔNG có "to") ≠ EFFECT (danh từ: have an effect on).' },
    { word: 'effect', ipa: '/ɪˈfekt/', pos: 'n', band: '3.5-4.5', topic: 'Common Traps (Hay Sai)', reg: 'core', meaning: 'tác động, hiệu ứng, kết quả (DANH TỪ)', col: 'have a positive effect on health', ex: 'Regular morning walks have a calming effect on anxious minds.', exVi: 'Đi bộ buổi sáng đều đặn có tác dụng làm dịu tâm trí lo âu.', syn: 'impact, result', tip: '🧠 Mẹo nhớ: Affect = Action (Động từ) · Effect = End result (Danh từ).' },
    { word: 'raise', ipa: '/reɪz/', pos: 'v', band: '3.5-4.5', topic: 'Common Traps (Hay Sai)', reg: 'core', meaning: 'nâng lên, nuôi dưỡng, gây quỹ (cần tân ngữ)', col: 'raise public awareness of recycling', ex: 'School campaigns help raise awareness about saving clean water.', exVi: 'Các chiến dịch ở trường giúp nâng cao nhận thức về tiết kiệm nước sạch.', syn: 'lift, boost, elevate', tip: '⚠️ Hay nhầm: RAISE + tân ngữ (raise money/awareness) ≠ RISE (tự tăng lên, không có tân ngữ).' },
    { word: 'hardly', ipa: '/ˈhɑːd.li/', pos: 'adv', band: '3.5-4.5', topic: 'Common Traps (Hay Sai)', reg: 'core', meaning: 'hầu như không, hiếm khi (KHÔNG phải chăm chỉ!)', col: 'hardly ever eat fast food', ex: 'Because I work near home, I hardly ever sit in traffic jams.', exVi: 'Vì làm việc gần nhà nên tôi hầu như không bao giờ bị kẹt xe.', syn: 'scarcely, barely', tip: '⚠️ Bẫy kinh điển: "work hard" = làm việc chăm chỉ · "hardly work" = hầu như KHÔNG làm việc!' },
    { word: 'sensible', ipa: '/ˈsen.sə.bəl/', pos: 'adj', band: '3.5-4.5', topic: 'Common Traps (Hay Sai)', reg: 'core', meaning: 'hợp lý, khôn ngoan, biết suy xét', col: 'make a sensible financial choice', ex: 'Saving ten percent of your monthly salary is a sensible habit.', exVi: 'Tiết kiệm mười phần trăm lương hằng tháng là một thói quen khôn ngoan.', syn: 'wise, reasonable, practical', tip: '⚠️ Hay nhầm: SENSIBLE (khôn ngoan, hợp lý) ≠ SENSITIVE (nhạy cảm, dễ tổn thương).' },
    { word: 'economical', ipa: '/ˌiː.kəˈnɒm.ɪ.kəl/', pos: 'adj', band: '3.5-4.5', topic: 'Common Traps (Hay Sai)', reg: 'core', meaning: 'tiết kiệm (nhiên liệu, chi phí)', col: 'an economical hybrid family car', ex: 'Small electric scooters are far more economical for short city trips.', exVi: 'Xe máy điện nhỏ tiết kiệm hơn nhiều cho các chuyến đi ngắn trong thành phố.', syn: 'cost-effective, thrifty', tip: '⚠️ Hay nhầm: ECONOMICAL (tiết kiệm) ≠ ECONOMIC (thuộc về nền kinh tế: economic growth).' },

    // Band 5.0-5.5 (6)
    { word: 'historic', ipa: '/hɪˈstɒr.ɪk/', pos: 'adj', band: '5.0-5.5', topic: 'Common Traps (Hay Sai)', reg: 'academic', meaning: 'mang tính bước ngoặt lịch sử, nổi tiếng lâu đời', col: 'preserve historic old quarter buildings', ex: 'Hoi An is famous for its well-preserved historic wooden houses.', exVi: 'Hội An nổi tiếng với những ngôi nhà gỗ cổ mang giá trị lịch sử được bảo tồn tốt.', syn: 'landmark, famous in history', tip: '⚠️ Hay nhầm: HISTORIC (quan trọng trong lịch sử) ≠ HISTORICAL (liên quan đến lịch sử: historical novel).' },
    { word: 'especially', ipa: '/ɪˈspeʃ.əl.i/', pos: 'adv', band: '5.0-5.5', topic: 'Common Traps (Hay Sai)', reg: 'core', meaning: 'đặc biệt là, nhất là (nhấn mạnh 1 đối tượng)', col: 'especially popular among teenagers', ex: 'Vietnamese pho tastes wonderful, especially on chilly winter mornings.', exVi: 'Phở Việt Nam ngon tuyệt vời, nhất là vào những sáng mùa đông se lạnh.', syn: 'particularly, above all', tip: '⚠️ Hay nhầm: ESPECIALLY = đặc biệt là · SPECIALLY = được làm riêng cho mục đích gì (specially designed).' },
    { word: 'complain about', ipa: '/kəmˈpleɪn əˈbaʊt/', pos: 'phrasal', band: '5.0-5.5', topic: 'Common Traps (Hay Sai)', reg: 'core', meaning: 'phàn nàn về điều gì đó', col: 'complain about noisy late-night traffic', ex: 'Residents frequently complain about poor street lighting along the canal.', exVi: 'Cư dân thường xuyên phàn nàn về hệ thống đèn đường kém dọc con kênh.', syn: 'protest against, grumble about', tip: '⚠️ Danh từ là "complaint" (có chữ t ở cuối: make a complaint!).' },
    { word: 'cope with', ipa: '/kəʊp wɪð/', pos: 'phrasal', band: '5.0-5.5', topic: 'Mental Health & Sleep (2026)', reg: 'core', meaning: 'đối phó, xoay xở vượt qua áp lực', col: 'cope with heavy exam pressure', ex: 'Deep breathing exercises help students cope with speaking test nerves.', exVi: 'Bài tập hít thở sâu giúp học sinh vượt qua cảm giác run trước phòng thi nói.', syn: 'deal with, handle, manage', tip: '⚠️ Lỗi hay gặp: Luôn dùng "cope WITH", tuyệt đối không viết "cope up with"!' },
    { word: 'worthwhile', ipa: '/ˌwɜːθˈwaɪl/', pos: 'adj', band: '5.0-5.5', topic: 'Education', reg: 'core', meaning: 'đáng công sức, xứng đáng bỏ thời gian/tiền bạc', col: 'a genuinely worthwhile investment', ex: 'Volunteering at a community library proved to be a worthwhile experience.', exVi: 'Làm tình nguyện tại thư viện cộng đồng hóa ra là trải nghiệm vô cùng xứng đáng.', syn: 'rewarding, valuable', tip: '🧠 Nâng cấp mượt từ "good/useful" cho cả Speaking Part 2 & Writing Task 2.' },
    { word: 'access', ipa: '/ˈæk.ses/', pos: 'n', band: '5.0-5.5', topic: 'Common Traps (Hay Sai)', reg: 'academic', meaning: 'quyền tiếp cận, khả năng sử dụng', col: 'equal access to clean healthcare', ex: 'Rural clinics need reliable access to affordable diagnostic equipment.', exVi: 'Trạm y tế nông thôn cần khả năng tiếp cận ổn định với thiết bị chẩn đoán giá hợp lý.', syn: 'entry, availability', tip: '⚠️ Danh từ: "have access TO + N" (có TO) · Động từ: "access + N" (KHÔNG có TO!).' },

    // Band 6.0-7.0 (6)
    { word: 'indispensable', ipa: '/ˌɪn.dɪˈspen.sə.bəl/', pos: 'adj', band: '6.0-6.5', topic: 'Technology', reg: 'academic', meaning: 'không thể thiếu được, cực kỳ thiết yếu', col: 'become an indispensable daily tool', ex: 'Digital maps have become an indispensable tool for modern travelers.', exVi: 'Bản đồ số đã trở thành công cụ không thể thiếu với du khách hiện đại.', syn: 'essential, vital, irreplaceable', tip: '🧠 Thay thế Band 7.5+ cho "very important / very necessary".' },
    { word: 'undermine', ipa: '/ˌʌn.dəˈmaɪn/', pos: 'v', band: '6.0-6.5', topic: 'Society & Culture', reg: 'academic', meaning: 'làm suy yếu dần, phá hoại nền tảng', col: 'undermine public trust in media', ex: 'Misleading headlines quickly undermine public trust in online journalism.', exVi: 'Những tiêu đề gây hiểu lầm nhanh chóng làm suy yếu niềm tin công chúng vào báo mạng.', syn: 'weaken, erode, damage', tip: '🧠 Động từ C1 cực sắc dùng cho chủ đề Media, Health & Education.' },
    { word: 'viable', ipa: '/ˈvaɪ.ə.bəl/', pos: 'adj', band: '6.0-6.5', topic: 'Environment', reg: 'academic', meaning: 'khả thi, có thể thực hiện bền vững lâu dài', col: 'a financially viable green alternative', ex: 'Electric ferries are becoming a viable alternative on busy river routes.', exVi: 'Phà chạy điện đang trở thành giải pháp thay thế khả thi trên các tuyến sông đông đúc.', syn: 'feasible, workable, practical', tip: '🧠 Cụm tủ Task 2 Solution: "a viable long-term solution".' },
    { word: 'prevalent', ipa: '/ˈprev.əl.ənt/', pos: 'adj', band: '7.0', topic: 'Health', reg: 'academic', meaning: 'phổ biến rộng rãi, thịnh hành (thường dùng cho xu hướng/bệnh)', col: 'become increasingly prevalent among adults', ex: 'Sedentary desk jobs have made back pain prevalent among office workers.', exVi: 'Công việc văn phòng ngồi nhiều đã khiến đau lưng trở nên phổ biến ở dân công sở.', syn: 'widespread, common, pervasive', tip: '🧠 Nâng cấp Band 7.5 cho "very common" trong câu mở bài Task 2.' },
    { word: 'alleviate', ipa: '/əˈliː.vi.eɪt/', pos: 'v', band: '7.0', topic: 'Urbanization', reg: 'academic', meaning: 'làm giảm nhẹ, xoa dịu (áp lực, ùn tắc, đau đớn)', col: 'alleviate rush-hour traffic pressure', ex: 'Flexible office hours can noticeably alleviate morning commuter congestion.', exVi: 'Giờ làm việc linh hoạt có thể giảm nhẹ rõ rệt tình trạng ùn tắc buổi sáng.', syn: 'ease, relieve, mitigate', tip: '🧠 Cặp động từ vàng Writing Task 2: alleviate traffic / alleviate poverty / alleviate stress.' },
    { word: 'compelling', ipa: '/kəmˈpel.ɪŋ/', pos: 'adj', band: '7.0', topic: 'Writing Task 2', reg: 'academic', meaning: 'thuyết phục mạnh mẽ, cuốn hút khó cưỡng', col: 'present a compelling argument for', ex: 'Economists present compelling evidence that early schooling boosts lifelong earnings.', exVi: 'Các nhà kinh tế đưa ra bằng chứng thuyết phục rằng giáo dục sớm tăng thu nhập trọn đời.', syn: 'convincing, persuasive, forceful', tip: '🧠 Dùng cực hay cho cụm "compelling reasons / compelling evidence"!' },

    // Band 7.5-8.0 (6)
    { word: 'counterproductive', ipa: '/ˌkaʊn.tə.prəˈdʌk.tɪv/', pos: 'adj', band: '7.5', topic: 'Government & Policy', reg: 'academic', meaning: 'phản tác dụng, gây kết quả ngược với mong muốn', col: 'prove counterproductive in practice', ex: 'Imposing overly harsh fines without alternatives can prove counterproductive.', exVi: 'Áp đặt mức phạt quá nặng mà không có giải pháp thay thế có thể gây phản tác dụng.', syn: 'self-defeating, backfiring', tip: '🧠 Tính từ phản biện Band 8.0 cực mạnh khi đánh giá giải pháp trong Task 2!' },
    { word: 'short-sighted', ipa: '/ˌʃɔːtˈsaɪ.tɪd/', pos: 'adj', band: '7.5', topic: 'Environment', reg: 'core', meaning: 'thiển cận, thiếu tầm nhìn dài hạn', col: 'a short-sighted urban planning decision', ex: 'Cutting funding for preventive healthcare is a short-sighted budget measure.', exVi: 'Cắt giảm ngân sách y tế dự phòng là một biện pháp tài chính thiển cận.', syn: 'myopic, narrow-minded', tip: '🧠 Dễ dùng mượt ở cả Speaking Part 3 lẫn Writing Task 2.' },
    { word: 'bolster', ipa: '/ˈbəʊl.stər/', pos: 'v', band: '7.5', topic: 'Work & Economy', reg: 'academic', meaning: 'củng cố, tăng cường sức mạnh cho', col: 'bolster local economic resilience', ex: 'Targeted small-business grants help bolster regional employment.', exVi: 'Các khoản hỗ trợ doanh nghiệp nhỏ có mục tiêu giúp củng cố việc làm địa phương.', syn: 'strengthen, reinforce, fortify', tip: '🧠 Nâng cấp C1/C2 cho động từ "strengthen / support".' },
    { word: 'detrimental', ipa: '/ˌdet.rɪˈmen.təl/', pos: 'adj', band: '7.5', topic: 'Health', reg: 'academic', meaning: 'có hại nghiêm trọng đối với', col: 'have a detrimental impact on sleep', ex: 'Chronic noise exposure is highly detrimental to cardiovascular health.', exVi: 'Tiếp xúc tiếng ồn kéo dài cực kỳ có hại cho sức khỏe tim mạch.', syn: 'harmful, damaging, adverse', tip: '⚠️ Luôn đi với giới từ "TO": be detrimental TO + N!' },
    { word: 'far-reaching', ipa: '/ˌfɑːˈriː.tʃɪŋ/', pos: 'adj', band: '8.0', topic: 'Society & Culture', reg: 'academic', meaning: 'có tầm ảnh hưởng sâu rộng lâu dài', col: 'have far-reaching social consequences', ex: 'Demographic shifts will have far-reaching implications for housing design.', exVi: 'Sự chuyển dịch nhân khẩu học sẽ tạo ra những hệ quả sâu rộng tới thiết kế nhà ở.', syn: 'wide-ranging, profound, sweeping', tip: '🧠 Cụm Band 8.5 cực đẹp cho câu mở đoạn hoặc kết bài Task 2!' },
    { word: 'paramount', ipa: '/ˈpær.ə.maʊnt/', pos: 'adj', band: '8.0', topic: 'Government & Policy', reg: 'academic', meaning: 'tối thượng, quan trọng bậc nhất trên hết', col: 'be of paramount importance', ex: 'Protecting children’s data privacy online is of paramount importance.', exVi: 'Bảo vệ quyền riêng tư dữ liệu trẻ em trên mạng có tầm quan trọng tối thượng.', syn: 'supreme, foremost, vital', tip: '🧠 Công thức C2 chuẩn giám khảo: "X is of paramount importance."' }
  ];

  function injectV67Vocab() {
    if (typeof BASE_VOCAB === 'undefined' || !Array.isArray(BASE_VOCAB)) return;
    const map = new Map();
    for (let i = 0; i < BASE_VOCAB.length; i++) {
      const x = BASE_VOCAB[i];
      if (x && x.word) map.set(String(x.word).toLowerCase().trim(), x);
    }
    V67_VOCAB_PACK.forEach((it, idx) => {
      const k = it.word.toLowerCase().trim();
      const hit = map.get(k);
      if (hit) {
        if (!hit.col && it.col) hit.col = it.col;
        if (!hit.exVi && it.exVi) hit.exVi = it.exVi;
        if (!hit.tip && it.tip) hit.tip = it.tip;
        if (!hit.ipa && it.ipa) hit.ipa = it.ipa;
        return;
      }
      const rec = {
        id: `v67_${idx + 1}`,
        word: it.word, ipa: it.ipa, pos: it.pos, band: it.band, topic: it.topic, reg: it.reg,
        type: it.word.includes(' ') ? 'Collocation' : 'Word',
        meaning: it.meaning, col: it.col, ex: it.ex, exVi: it.exVi, syn: it.syn, tip: it.tip
      };
      BASE_VOCAB.push(rec);
      map.set(k, rec);
    });
    window.__vocabFilterCache = null;
  }

  function boot() {
    injectV67Vocab();
    mountDeviceSwitcher();
    setTimeout(mountWritingErrorClinic, 500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
