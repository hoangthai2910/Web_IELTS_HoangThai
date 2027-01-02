/* ==========================================================================
   Lucas Band 8.0 — Upgrade v83 JS (70% IELTS + 30% Native Real-Life Fluency)
   1. Email / Letter / Meeting Report Lab (#v83-email-lab in #tab-writing)
   2. Native Connected Speech + 6 Real-Life Dialogues + Vietlish Fixes
      (#v83-native-listen in #tab-listening & #v83-native-speak in #tab-speaking)
   3. Real-Life & Workplace Vocab + Informal ↔ Formal Switcher (#v83-real-vocab in #tab-vocab)
   4. 6-Skill Progress Radar + Weak-Spot Jump Button (#v83-skill-radar in #tab-dashboard)
   Theme-safe (all 7 themes incl. Kindle Paper) & v74 audio-safe.
   ========================================================================== */
(() => {
  'use strict';

  const LS_V82 = 'lucas_v82_state';
  const LS_V83 = 'lucas_v83_practice';

  let v83State = (() => {
    try {
      const r = JSON.parse(localStorage.getItem(LS_V83) || '{}');
      return r && typeof r === 'object' ? r : {};
    } catch { return {}; }
  })();

  function bumpPractice(skill) {
    v83State[skill] = (v83State[skill] || 0) + 1;
    try { localStorage.setItem(LS_V83, JSON.stringify(v83State)); } catch {}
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
     1. EMAIL / LETTER / REPORT LAB (#tab-writing)
     ======================================================================== */
  const EMAIL_PACKS = {
    formal: {
      title: 'Email công việc & IELTS General Task 1 (Trang trọng)',
      items: [
        {
          label: 'Xin nghỉ phép lịch sự',
          en: 'Dear Ms. Carter,\n\nI am writing to formally request two days of annual leave on March 14 and 15 to attend a family event. All urgent tasks will be completed beforehand, and David has kindly agreed to cover my inbox.\n\nThank you for your understanding.\n\nKind regards,\nMinh Nguyen',
          vi: 'Kính gửi cô Carter, tôi viết thư này xin nghỉ phép 2 ngày (14–15/3) để dự việc gia đình. Mọi việc gấp sẽ hoàn thành trước và David sẽ hỗ trợ hộp thư của tôi. Cảm ơn cô đã thông cảm. Trân trọng, Minh.'
        },
        {
          label: 'Khiếu nại dịch vụ chuyên nghiệp',
          en: 'Dear Customer Support Team,\n\nI recently ordered a desk lamp (Order #4821), yet it arrived with a cracked shade. I would appreciate it if you could arrange a replacement or issue a full refund at your earliest convenience.\n\nI look forward to your prompt reply.\n\nYours sincerely,\nHoang Thai',
          vi: 'Kính gửi Bộ phận CSKH, tôi mới đặt đèn bàn (#4821) nhưng hàng đến bị nứt chao. Tôi rất mong quý bên đổi sản phẩm mới hoặc hoàn tiền đầy đủ sớm nhất có thể. Trân trọng.'
        }
      ]
    },
    casual: {
      title: 'Email & Tin nhắn thân mật đời thường (Bạn bè / Đồng nghiệp)',
      items: [
        {
          label: 'Rủ đi cà phê cuối tuần',
          en: 'Hey Linh,\n\nHope your week is going well! Are you free this Saturday afternoon to grab a quick coffee near the lake? Let me know what time works best for you.\n\nCheers,\nThai',
          vi: 'Chào Linh, chúc tuần mới suôn sẻ nha! Chiều thứ Bảy này cậu rảnh đi uống cà phê nhanh gần hồ không? Báo mình giờ cậu tiện nhất nhé!'
        },
        {
          label: 'Xin dời lịch hẹn khéo léo',
          en: 'Hi Mark,\n\nSo sorry for the last-minute change! Something urgent popped up at work today. Could we push our call to tomorrow morning around 10 instead? Thanks for being so flexible!\n\nBest,\nThai',
          vi: 'Chào Mark, xin lỗi báo gấp nha! Công việc đột xuất có việc gấp. Mình dời cuộc gọi sang 10h sáng mai được không? Cảm ơn cậu đã thông cảm nhé!'
        }
      ]
    },
    report: {
      title: 'Báo cáo ngắn & Tóm tắt ý họp kiểu Tây',
      items: [
        {
          label: 'Tóm tắt sau buổi họp (Meeting Recap)',
          en: 'Hi team,\n\nThanks for joining today’s sync. Here is a quick recap:\n• Key decision: Launch the pilot version on April 10.\n• Action items: Anna to finalize slides by Wednesday; Thai to test mobile audio.\n• Next check-in: Friday at 2:00 p.m.\n\nPlease reply if I missed anything.',
          vi: 'Chào cả nhóm, cảm ơn mọi người đã họp hôm nay. Tóm tắt nhanh: Chốt chạy thử ngày 10/4. Việc cần làm: Anna xong slide thứ Tư; Thai test âm thanh mobile. Họp lại thứ Sáu 2h chiều. Nhắn lại nếu mình ghi sót nhé.'
        }
      ]
    },
    mistakes: {
      title: 'Bộ câu Mở–Nối–Kết thư & Lỗi dịch thô tiếng Việt cần tránh',
      pairs: [
        { bad: 'I write this email to ask you...', good: 'I am writing to inquire about...', why: 'Người bản xứ luôn dùng thì hiện tại tiếp diễn khi mở thư công việc.' },
        { bad: 'Please give me back email fast.', good: 'I look forward to your prompt reply.', why: 'Nghe lịch sự và tự nhiên hơn rất nhiều.' },
        { bad: 'Sorry because I am late reply.', good: 'Apologies for the delayed response.', why: 'Chuẩn văn phong email công sở quốc tế.' },
        { bad: 'If you have problem, tell me.', good: 'Please feel free to reach out if you need any assistance.', why: 'Cụm "feel free to reach out" cực kỳ Tây và thân thiện.' }
      ]
    }
  };

  function mountEmailLab() {
    const tab = document.getElementById('tab-writing');
    if (!tab || document.getElementById('v83-email-lab')) return;
    const card = document.createElement('div');
    card.id = 'v83-email-lab';
    card.className = 'v83-card';
    let cur = 'formal';

    const render = () => {
      const p = EMAIL_PACKS[cur];
      card.innerHTML = `
        <span class="v51-j-badge">✉️ v83 · PHÒNG VIẾT THƯ, EMAIL &amp; BÁO CÁO NHƯ NGƯỜI BẢN XỨ</span>
        <h3 class="v76-title" style="margin-top:4px">${esc(p.title)}</h3>
        <div class="v83-tabs">
          <button type="button" class="v83-tab ${cur === 'formal' ? 'active' : ''}" data-v83-em="formal">🏢 Công việc / GT Task 1</button>
          <button type="button" class="v83-tab ${cur === 'casual' ? 'active' : ''}" data-v83-em="casual">😊 Thân mật</button>
          <button type="button" class="v83-tab ${cur === 'report' ? 'active' : ''}" data-v83-em="report">📋 Tóm tắt họp</button>
          <button type="button" class="v83-tab ${cur === 'mistakes' ? 'active' : ''}" data-v83-em="mistakes">⚠️ Tránh dịch thô</button>
        </div>

        ${p.items ? `
          <div class="v83-grid cols-2">
            ${p.items.map((it) => `
              <div class="v83-box">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                  <strong>${esc(it.label)}</strong>
                  <div class="v76-btns">
                    <button type="button" class="v76-btn pri" data-v83-uk="${esc(it.en)}" style="min-height:24px;padding:2px 7px">UK</button>
                    <button type="button" class="v76-btn" data-v83-us="${esc(it.en)}" style="min-height:24px;padding:2px 7px">US</button>
                  </div>
                </div>
                <div class="v83-pre">${esc(it.en)}</div>
                <div style="font-size:12px;color:var(--text-secondary)">↳ ${esc(it.vi)}</div>
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="v83-grid cols-2">
            ${p.pairs.map((x) => `
              <div class="v83-box">
                <div class="v83-cmp-bad">❌ Dịch thô: ${esc(x.bad)}</div>
                <div class="v83-cmp-good" style="margin-top:3px">✅ Chuẩn Tây: ${esc(x.good)}</div>
                <div style="font-size:12px;color:var(--text-secondary);margin-top:3px">💡 ${esc(x.why)}</div>
                <button type="button" class="v76-btn pri" data-v83-uk="${esc(x.good)}" style="margin-top:5px;min-height:24px;padding:2px 7px">🔊 Nghe mẫu</button>
              </div>
            `).join('')}
          </div>
        `}

        <div class="v83-box" style="margin-top:10px">
          <strong>✍️ Tự luyện viết nhanh 1 email ngắn (kiểm tra độ lịch sự tự động):</strong>
          <textarea class="v79-textarea" id="v83-em-in" style="margin-top:6px" placeholder="Ví dụ: Dear..., I am writing to..., Thank you..., Kind regards..."></textarea>
          <div id="v83-em-score" style="font-size:12px;font-weight:700;color:var(--accent);margin-top:5px"></div>
        </div>
      `;

      card.querySelectorAll('[data-v83-em]').forEach((b) => { b.onclick = () => { cur = b.dataset.v83Em; render(); }; });
      card.querySelectorAll('[data-v83-uk]').forEach((b) => { b.onclick = () => { bumpPractice('email'); say(b.dataset.v83Uk, 'en-GB', 0.92); }; });
      card.querySelectorAll('[data-v83-us]').forEach((b) => { b.onclick = () => { bumpPractice('email'); say(b.dataset.v83Us, 'en-US', 0.92); }; });
      const area = card.querySelector('#v83-em-in');
      const sc = card.querySelector('#v83-em-score');
      const POLITE = ['dear', 'kind regards', 'yours sincerely', 'would appreciate', 'look forward', 'thank you', 'apologies', 'please', 'feel free', 'cheers'];
      area.oninput = () => {
        const txt = area.value.trim();
        const low = txt.toLowerCase();
        const wc = txt ? txt.split(/\s+/).filter(Boolean).length : 0;
        const pc = POLITE.filter((k) => low.includes(k)).length;
        sc.textContent = `Số từ: ${wc} · Điểm lịch sự/tự nhiên: ${Math.min(10, pc * 2)}/10 ${pc >= 3 ? '✅ Rất chuẩn người bản xứ!' : '— thêm lời chào/kết lịch sự (Dear / Thank you / Kind regards)'}`;
      };
    };

    render();
    tab.insertBefore(card, tab.firstChild);
  }

  /* ========================================================================
     2. CONNECTED SPEECH + 6 REAL-LIFE DIALOGUES (#tab-listening & #tab-speaking)
     ======================================================================== */
  const REDUCTIONS = [
    { raw: 'going to', fast: 'gonna', ex: 'I am going to grab some coffee before the meeting.', vi: 'sắp / dự định sẽ' },
    { raw: 'want to', fast: 'wanna', ex: 'Do you want to join us for lunch today?', vi: 'muốn làm gì' },
    { raw: 'kind of', fast: 'kinda', ex: 'This lesson feels kind of tricky at first.', vi: 'hơi hơi / kiểu như' },
    { raw: 'could have', fast: "could've", ex: 'We could have taken the earlier train.', vi: 'lẽ ra đã có thể' },
    { raw: 'let me', fast: 'lemme', ex: 'Let me double-check the schedule for you.', vi: 'để tôi...' },
    { raw: 'got to', fast: 'gotta', ex: 'I have got to leave right now or I will miss the bus.', vi: 'phải làm gì gấp' },
    { raw: 'out of', fast: 'outta', ex: 'We are completely out of milk this morning.', vi: 'hết sạch / ra khỏi' },
    { raw: 'don’t know', fast: 'dunno', ex: 'I do not know if the flight is delayed yet.', vi: 'không biết nữa' }
  ];

  const DIALOGUES = [
    { scene: '☕ Quán cà phê', lines: 'A: Could I get an ICED LATTE / with OAT MILK, please?\nB: Sure THING! / For HERE or to GO?' },
    { scene: '✈️ Sân bay', lines: 'A: Is the flight to London / STILL on TIME?\nB: It’s been DELAYED by twenty minutes. / Keep an eye on Gate FOUR.' },
    { scene: '🏥 Bệnh viện', lines: 'A: I’ve had a persistent COUGH / for about THREE days.\nB: Let me CHECK your temperature / and write you a PRESCRIPTION.' },
    { scene: '💼 Phỏng vấn', lines: 'A: What’s your BIGGEST strength / when working under PRESSURE?\nB: I stay CALM, prioritize CLEARLY, / and keep the team UPDATED.' },
    { scene: '👥 Họp nhóm', lines: 'A: Just to PIGGYBACK on Anna’s point, / maybe we can launch NEXT week.\nB: Good CALL. / Let’s lock that IN.' },
    { scene: '📞 Gọi điện', lines: 'A: Sorry, you’re BREAKING up a bit. / Could you REPEAT that?\nB: No WORRIES — I’ll text you / the ADDRESS right now.' }
  ];

  function mountNativeListening() {
    const tab = document.getElementById('tab-listening');
    if (!tab || document.getElementById('v83-native-listen')) return;
    const card = document.createElement('div');
    card.id = 'v83-native-listen';
    card.className = 'v83-card';
    card.innerHTML = `
      <span class="v51-j-badge">🎧 v83 · NGHE NỐI ÂM, NUỐT ÂM &amp; TỐC ĐỘ THẬT (1.0× – 1.15×)</span>
      <h3 class="v76-title" style="margin-top:4px">Luyện tai bắt nhịp kiểu người nước ngoài nói chuyện ngoài đời</h3>
      <div class="v83-grid cols-2" style="margin-top:8px">
        ${REDUCTIONS.map((r) => `
          <div class="v83-box">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <span><b>${esc(r.raw)}</b> → <strong style="color:var(--accent)">${esc(r.fast)}</strong> <small>(${esc(r.vi)})</small></span>
              <div class="v76-btns">
                <button type="button" class="v76-btn pri" data-v83-fast="${esc(r.ex)}" style="min-height:24px;padding:2px 6px">1.15×</button>
                <button type="button" class="v76-btn" data-v83-norm="${esc(r.ex)}" style="min-height:24px;padding:2px 6px">1.0×</button>
                <button type="button" class="v76-btn" data-v83-slow="${esc(r.ex)}" style="min-height:24px;padding:2px 6px">0.72×</button>
              </div>
            </div>
            <div style="font-size:12px;margin-top:3px"><em>“${esc(r.ex)}”</em></div>
          </div>
        `).join('')}
      </div>
    `;
    card.querySelectorAll('[data-v83-fast]').forEach((b) => { b.onclick = () => { bumpPractice('native'); say(b.dataset.v83Fast, 'en-US', 1.12); }; });
    card.querySelectorAll('[data-v83-norm]').forEach((b) => { b.onclick = () => { bumpPractice('native'); say(b.dataset.v83Norm, 'en-US', 1.0); }; });
    card.querySelectorAll('[data-v83-slow]').forEach((b) => { b.onclick = () => { bumpPractice('native'); say(b.dataset.v83Slow, 'en-US', 0.72); }; });
    tab.appendChild(card);
  }

  function mountNativeSpeaking() {
    const tab = document.getElementById('tab-speaking');
    if (!tab || document.getElementById('v83-native-speak')) return;
    const card = document.createElement('div');
    card.id = 'v83-native-speak';
    card.className = 'v83-card';
    card.innerHTML = `
      <span class="v51-j-badge">🗣️ v83 · 6 HỘI THOẠI THỰC TẾ CÓ NGẮT HƠI (/) &amp; NHẤN TRỌNG ÂM</span>
      <h3 class="v76-title" style="margin-top:4px">Đọc IN HOA mạnh hơn, nghỉ ngắn ở dấu "/" để nói tự nhiên như người bản xứ</h3>
      <div class="v83-grid cols-2" style="margin-top:8px">
        ${DIALOGUES.map((d) => `
          <div class="v83-box">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <strong>${esc(d.scene)}</strong>
              <div class="v76-btns">
                <button type="button" class="v76-btn pri" data-v83-duk="${esc(d.lines.replace(/\//g, ','))}" style="min-height:24px;padding:2px 6px">UK</button>
                <button type="button" class="v76-btn" data-v83-dsl="${esc(d.lines.replace(/\//g, ','))}" style="min-height:24px;padding:2px 6px">Chậm</button>
              </div>
            </div>
            <div class="v83-pre">${esc(d.lines)}</div>
          </div>
        `).join('')}
      </div>
    `;
    card.querySelectorAll('[data-v83-duk]').forEach((b) => { b.onclick = () => { bumpPractice('native'); say(b.dataset.v83Duk, 'en-GB', 0.92); }; });
    card.querySelectorAll('[data-v83-dsl]').forEach((b) => { b.onclick = () => { bumpPractice('native'); say(b.dataset.v83Dsl, 'en-GB', 0.74); }; });
    tab.appendChild(card);
  }

  /* ========================================================================
     3. REAL-LIFE & WORKPLACE VOCAB + INFORMAL ↔ FORMAL (#tab-vocab)
     ======================================================================== */
  const REAL_VOCAB = {
    reflex: {
      title: 'Phản xạ giao tiếp hằng ngày',
      items: [
        { en: 'Wait a second, could you say that again?', vi: 'Chờ chút, bạn nhắc lại câu đó giúp mình nhé.' },
        { en: 'That makes total sense.', vi: 'Nghe hoàn toàn hợp lý luôn.' },
        { en: 'I’d love to, but I’ve got a lot on my plate.', vi: 'Mình rất thích nhưng hiện đang quá nhiều việc.' },
        { en: 'No worries at all, take your time.', vi: 'Không sao đâu, bạn cứ từ từ nhé.' },
        { en: 'Fair enough, let’s agree to disagree.', vi: 'Cũng hợp lý, thôi mỗi người giữ góc nhìn riêng nhé.' },
        { en: 'I couldn’t agree more!', vi: 'Tôi hoàn toàn đồng ý!' }
      ]
    },
    slang: {
      title: 'Slang & Phrasal Verbs phim / podcast / công sở',
      items: [
        { en: 'wrap up', vi: 'kết thúc gọn gàng (Let’s wrap up the meeting.)' },
        { en: 'figure out', vi: 'tìm ra cách giải quyết (I will figure it out.)' },
        { en: 'touch base', vi: 'liên hệ cập nhật nhanh (Let’s touch base Friday.)' },
        { en: 'on the same page', vi: 'cùng hiểu chung một ý' },
        { en: 'hang out', vi: 'đi chơi thư giãn cùng bạn' },
        { en: 'rain check', vi: 'hẹn lại dịp khác (Can I take a rain check?)' }
      ]
    },
    compare: {
      title: 'So sánh Thân mật (Informal) ↔ Trang trọng (Formal)',
      pairs: [
        { inf: 'Thanks a lot!', frm: 'I sincerely appreciate your assistance.' },
        { inf: 'Can you send it?', frm: 'Could you please forward the document?' },
        { inf: 'I’m sorry I missed it.', frm: 'My apologies for missing the session.' },
        { inf: 'Let’s talk later.', frm: 'Shall we schedule a follow-up call?' }
      ]
    }
  };

  function mountRealVocab() {
    const tab = document.getElementById('tab-vocab');
    if (!tab || document.getElementById('v83-real-vocab')) return;
    const card = document.createElement('div');
    card.id = 'v83-real-vocab';
    card.className = 'v83-card';
    let cur = 'reflex';

    const render = () => {
      const d = REAL_VOCAB[cur];
      card.innerHTML = `
        <span class="v51-j-badge">🌍 v83 · VỐN TỪ ĐỜI THỰC, CÔNG SỞ &amp; INFORMAL ↔ FORMAL</span>
        <h3 class="v76-title" style="margin-top:4px">${esc(d.title)}</h3>
        <div class="v83-tabs">
          <button type="button" class="v83-tab ${cur === 'reflex' ? 'active' : ''}" data-v83-rv="reflex">💬 Phản xạ hằng ngày</button>
          <button type="button" class="v83-tab ${cur === 'slang' ? 'active' : ''}" data-v83-rv="slang">🎬 Slang &amp; Công sở</button>
          <button type="button" class="v83-tab ${cur === 'compare' ? 'active' : ''}" data-v83-rv="compare">⚖️ Informal ↔ Formal</button>
        </div>
        <div class="v83-grid cols-2">
          ${d.items ? d.items.map((x) => `
            <div class="v83-box">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <strong style="color:var(--accent)">${esc(x.en)}</strong>
                <button type="button" class="v76-btn pri" data-v83-ruk="${esc(x.en)}" style="min-height:24px;padding:2px 6px">UK</button>
              </div>
              <div style="font-size:12px;margin-top:3px">🇻🇳 ${esc(x.vi)}</div>
            </div>
          `).join('') : d.pairs.map((x) => `
            <div class="v83-box">
              <div><span style="opacity:.75">Thân mật:</span> <b>${esc(x.inf)}</b></div>
              <div style="margin-top:3px;color:var(--accent)"><span>Trang trọng:</span> <strong>${esc(x.frm)}</strong></div>
              <button type="button" class="v76-btn pri" data-v83-ruk="${esc(x.frm)}" style="margin-top:5px;min-height:24px;padding:2px 6px">🔊 Nghe chuẩn</button>
            </div>
          `).join('')}
        </div>
      `;
      card.querySelectorAll('[data-v83-rv]').forEach((b) => { b.onclick = () => { cur = b.dataset.v83Rv; render(); }; });
      card.querySelectorAll('[data-v83-ruk]').forEach((b) => { b.onclick = () => { bumpPractice('native'); say(b.dataset.v83Ruk, 'en-GB', 0.92); }; });
    };
    render();
    tab.appendChild(card);
  }

  /* ========================================================================
     4. 6-SKILL PROGRESS RADAR + WEAK-SPOT JUMP (#tab-dashboard)
     ======================================================================== */
  function mountSkillRadar() {
    const tab = document.getElementById('tab-dashboard');
    if (!tab || document.getElementById('v83-skill-radar')) return;
    const card = document.createElement('div');
    card.id = 'v83-skill-radar';
    card.className = 'v83-card';

    const paint = () => {
      let v82 = { skillChecks: {} };
      try { v82 = JSON.parse(localStorage.getItem(LS_V82) || '{"skillChecks":{}}'); } catch {}
      const checks = Object.values(v82.skillChecks || {});
      const countSk = (k) => checks.filter((c) => c && c[k]).length;
      const tracks = [
        { name: 'Từ vựng', tab: 'vocab', pct: Math.min(100, countSk('v') * 12) },
        { name: 'Nghe IELTS', tab: 'listening', pct: Math.min(100, countSk('l') * 14) },
        { name: 'Đọc IELTS', tab: 'reading', pct: Math.min(100, countSk('r') * 14) },
        { name: 'Viết / Email', tab: 'writing', pct: Math.min(100, countSk('w') * 14 + (v83State.email || 0) * 6) },
        { name: 'Nói IELTS', tab: 'speaking', pct: Math.min(100, countSk('s') * 14) },
        { name: 'Phản xạ bản xứ', tab: 'speaking', pct: Math.min(100, (v83State.native || 0) * 8) }
      ];
      const weakest = [...tracks].sort((a, b) => a.pct - b.pct)[0];

      card.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px">
          <div>
            <span class="v51-j-badge">📊 v83 · THEO DÕI 6 KỸ NĂNG (70% IELTS + 30% BẢN XỨ)</span>
            <div style="font-size:12.5px;margin-top:3px">Điểm cần vá ngay hôm nay: <strong style="color:#b45309">${esc(weakest.name)} (${weakest.pct}%)</strong></div>
          </div>
          <button type="button" class="v76-btn pri" id="v83-jump-weak">Vá ${esc(weakest.name)} ngay →</button>
        </div>
        <div class="v83-radar-grid">
          ${tracks.map((tr) => `
            <div class="v83-radar-item ${tr.name === weakest.name ? 'weak' : ''}">
              <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800">
                <span>${esc(tr.name)}</span><span>${tr.pct}%</span>
              </div>
              <div class="v83-bar-track"><div class="v83-bar-fill" style="width:${tr.pct}%"></div></div>
            </div>
          `).join('')}
        </div>
      `;
      card.querySelector('#v83-jump-weak').onclick = () => {
        document.querySelector(`[data-tab="${weakest.tab}"]`)?.click();
      };
    };

    paint();
    tab.appendChild(card);
  }

  function boot() {
    setTimeout(() => {
      mountEmailLab();
      mountNativeListening();
      mountNativeSpeaking();
      mountRealVocab();
      mountSkillRadar();
    }, 1400);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
