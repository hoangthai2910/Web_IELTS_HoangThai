/* LexiBand 8.0 Pro — Upgrade v45: UI/UX Pro Max + Graphify Knowledge Map + AIO English v1.3.0 Patterns */
(() => {
  'use strict';

  const LS_V45 = 'lexiband_v45_done';
  const loadDone = () => { try { return JSON.parse(localStorage.getItem(LS_V45) || '{}'); } catch { return {}; } };
  const markV45 = (id) => {
    const st = loadDone();
    if (!st[id]) {
      st[id] = Date.now();
      try { localStorage.setItem(LS_V45, JSON.stringify(st)); } catch {}
      if (typeof window.addXp === 'function') window.addXp(20, true);
      return true;
    }
    return false;
  };

  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const norm = (s) => String(s || '').trim().toLowerCase().replace(/[^a-z0-9'\s.-]/g, '').replace(/\s+/g, ' ');

  function speak(text, lang = 'en-GB', rate = 0.92) {
    if (!text) return;
    if (typeof window.speakText === 'function') {
      try { window.speakText(String(text).trim(), lang, rate); return; } catch {}
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text).trim());
      u.lang = lang; u.rate = rate;
      window.speechSynthesis.speak(u);
    }
  }

  function goTab(tab, scrollId) {
    const btn = document.querySelector(`[data-tab="${tab}"]`);
    if (btn) btn.click();
    if (scrollId) {
      setTimeout(() => {
        const el = document.getElementById(scrollId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }

  // =========================================================================
  // 1. GRAPHIFY-INSPIRED INTERACTIVE IELTS KNOWLEDGE GRAPH (TAB DASHBOARD)
  //    Visualizes connections between POS, 4 Skills, Grammar & AIO Methods
  // =========================================================================
  const GRAPH_NODES = [
    {
      id: 'pos', icon: '🔤', title: 'Từ loại & Đa từ loại (POS)', role: 'God Node · Nền tảng câu',
      links: ['Reading Gap-Fill', 'Writing GRA/LR', 'Listening Chính tả', 'Speaking Trọng âm'],
      desc: '1 từ có thể vừa là Danh từ vừa là Động từ (record, present, contrast, permit, increase). Nắm rõ vị trí từ loại giúp tránh 40% lỗi mất điểm Writing & Reading.',
      cta: 'Mở Xưởng Đa Từ Loại v45', tab: 'vocab', scroll: 'v45-pos-aio'
    },
    {
      id: 'listen', icon: '🎧', title: 'Listening 4 Chế Độ (AIO)', role: 'Nghe · Chép · Nhại · Bẫy',
      links: ['Bẫy đổi ý (Distractors)', 'Nhịp thi 15s–Băng–10s', 'Dán bài tự luyện v45', 'Âm cuối -s/-ed'],
      desc: 'Kết hợp nghe thụ động + chép chính tả từng câu + dán bất kỳ đoạn thoại nào của riêng em để tự tạo bài luyện 4 chế độ như AIO English.',
      cta: 'Mở Studio Tự Dán Bài Nghe', tab: 'listening', scroll: 'v45-listen-aio'
    },
    {
      id: 'read', icon: '📖', title: 'Reading & Dịch 3 Tầng', role: 'Skim/Scan · Paraphrase · T/F/NG',
      links: ['Bẻ khóa T/F/NG', 'Quét 30s (BC Micro-Skills)', 'Chạm từ tra tại chỗ', 'Tách khung S–V–O'],
      desc: 'Dán bất kỳ bài báo/đề Reading nào, chạm vào từng từ để tra nghĩa + IPA + từ loại ngay trong kho 6.631 từ mà không cần rời trang.',
      cta: 'Mở Studio Đọc & Chạm Từ', tab: 'reading', scroll: 'v45-read-aio'
    },
    {
      id: 'write', icon: '✍️', title: 'Writing PEEL & Rewrite 8.5', role: 'TR · CC · LR · GRA',
      links: ['Danh từ hóa (Nominalization)', 'Nhượng bộ (Although/While)', 'Đảo ngữ Band 8.0', 'Khung PEEL 4 câu'],
      desc: 'Lắp ghép trọn vẹn 1 đoạn Body Task 2 theo công thức PEEL (Point → Explain → Example → Link) có chấm tự động từ nối và cảnh báo văn nói.',
      cta: 'Mở Xưởng Ghép Đoạn PEEL', tab: 'writing', scroll: 'v45-write-aio'
    },
    {
      id: 'speak', icon: '🎤', title: 'Speaking IPA 4 Tầng (AIO)', role: 'Âm → Từ → Cụm → Câu',
      links: ['Trọng âm câu (Chunking)', 'Phân biệt cặp âm dễ nhầm', 'Collocation Part 1–3', 'Ghi âm tại máy'],
      desc: 'Luyện phát âm theo đúng chuỗi 4 bậc của AIO English: Âm IPA chuẩn → Từ đơn → Cụm từ → Cả câu hoàn chỉnh, kèm nhận diện giọng nói ngay trên thiết bị.',
      cta: 'Mở Chuỗi IPA 4 Tầng', tab: 'speaking', scroll: 'v45-speak-aio'
    }
  ];

  function mountKnowledgeGraph() {
    const host = document.getElementById('tab-dashboard');
    if (!host || document.getElementById('v45-kgraph')) return;
    const box = document.createElement('div');
    box.id = 'v45-kgraph';
    box.className = 'v45-box';
    const anchor = document.getElementById('v44-analytics');
    if (anchor && anchor.nextSibling) host.insertBefore(box, anchor.nextSibling);
    else host.appendChild(box);

    let activeId = 'pos';
    function render() {
      const cur = GRAPH_NODES.find(n => n.id === activeId) || GRAPH_NODES[0];
      box.innerHTML = `
        <div class="v45-head">
          <div>
            <span class="v45-badge">GRAPHIFY KNOWLEDGE MAP v45 · SƠ ĐỒ TƯ DUY 5 TRỤ CỘT</span>
            <h3 class="v45-h3">🕸️ Bản Đồ Tri Thức IELTS (Chạm từng nút để xem liên kết kỹ năng)</h3>
            <p class="v45-sub">Học theo mạng lưới liên kết giữa <strong>Từ loại ↔ 4 Kỹ năng</strong> thay vì học rời rạc.</p>
          </div>
        </div>
        <div class="v45-graph-wrap">
          ${GRAPH_NODES.map(n => `
            <button type="button" class="v45-node ${n.id === activeId ? 'active' : ''}" data-gnode="${n.id}">
              <div style="font-size:18px;margin-bottom:3px">${n.icon}</div>
              <div style="font-weight:800;font-size:12.5px;line-height:1.3">${esc(n.title)}</div>
              <div class="v45-sub" style="font-size:11px;margin-top:2px">${esc(n.role)}</div>
            </button>`).join('')}
        </div>
        <div class="v45-card">
          <div class="v45-row v45-space" style="margin-bottom:6px">
            <strong style="font-size:14px">${cur.icon} ${esc(cur.title)}</strong>
            <button type="button" class="v45-btn v45-btn-pri" id="v45-g-go">${esc(cur.cta)} →</button>
          </div>
          <p class="v45-sub" style="margin-bottom:8px">${esc(cur.desc)}</p>
          <div class="v45-row">
            <span class="v45-sub"><strong>Kết nối trực tiếp:</strong></span>
            ${cur.links.map(l => `<span class="v45-pos-tag">↳ ${esc(l)}</span>`).join('')}
          </div>
        </div>
      `;
      box.querySelectorAll('[data-gnode]').forEach(b => b.onclick = () => { activeId = b.dataset.gnode; render(); });
      box.querySelector('#v45-g-go').onclick = () => goTab(cur.tab, cur.scroll);
    }
    render();
  }

  // =========================================================================
  // 2. VOCAB / POS v45: MULTI-POS HOMONYMS & STRESS SHIFT + AIO TYPING DIFF
  //    (Inspired by AIO English v1.3.0: 1 word with multiple POS + exact missing-word diff)
  // =========================================================================
  const MULTI_POS_BANK = [
    {
      id: 'mp1', word: 'record',
      forms: [
        { pos: 'n', ipa: '/ˈrek.ɔːd/', vi: 'kỷ lục / hồ sơ (nhấn âm 1)', ex: 'The city set a new record for solar power.' },
        { pos: 'v', ipa: '/rɪˈkɔːd/', vi: 'ghi âm / ghi nhận (nhấn âm 2)', ex: 'Sensors record air quality every ten minutes.' }
      ],
      q: 'Trong câu "Scientists ___ temperatures daily.", từ "record" đóng vai trò gì và nhấn âm mấy?',
      opts: ['Danh từ (n) · nhấn âm 1 /ˈrek.ɔːd/', 'Động từ (v) · nhấn âm 2 /rɪˈkɔːd/'], ans: 1
    },
    {
      id: 'mp2', word: 'present',
      forms: [
        { pos: 'n', ipa: '/ˈprez.ənt/', vi: 'món quà / hiện tại (nhấn âm 1)', ex: 'At present, remote work is widely accepted.' },
        { pos: 'v', ipa: '/prɪˈzent/', vi: 'trình bày / gây ra (nhấn âm 2)', ex: 'Rapid urbanization presents serious housing challenges.' },
        { pos: 'adj', ipa: '/ˈprez.ənt/', vi: 'có mặt / hiện tại', ex: 'All team members were present at the seminar.' }
      ],
      q: 'Trong câu "Climate change ___ severe risks to coastal cities.", từ "presents" là loại từ nào?',
      opts: ['Động từ (v) · nhấn âm 2 /prɪˈzent/', 'Danh từ (n) · nhấn âm 1 /ˈprez.ənt/'], ans: 0
    },
    {
      id: 'mp3', word: 'conduct',
      forms: [
        { pos: 'n', ipa: '/ˈkɒn.dʌkt/', vi: 'hành vi / cách cư xử (nhấn âm 1)', ex: 'Universities enforce a strict code of conduct.' },
        { pos: 'v', ipa: '/kənˈdʌkt/', vi: 'tiến hành nghiên cứu (nhấn âm 2)', ex: 'Researchers conduct experiments to test hypotheses.' }
      ],
      q: 'Collocation Writing Task 2 chuẩn "___ empirical research" dùng loại từ & trọng âm nào?',
      opts: ['Động từ (v) · nhấn âm 2 /kənˈdʌkt/', 'Danh từ (n) · nhấn âm 1 /ˈkɒn.dʌkt/'], ans: 0
    },
    {
      id: 'mp4', word: 'contrast',
      forms: [
        { pos: 'n', ipa: '/ˈkɒn.trɑːst/', vi: 'sự tương phản (nhấn âm 1)', ex: 'By contrast, coal consumption fell steadily.' },
        { pos: 'v', ipa: '/kənˈtrɑːst/', vi: 'đối chiếu, làm nổi bật khác biệt (nhấn âm 2)', ex: 'The report contrasts urban and rural healthcare.' }
      ],
      q: 'Trong cụm nối Task 1 "By ___, wind power surged.", từ "contrast" là loại từ gì?',
      opts: ['Danh từ (n) · nhấn âm 1 /ˈkɒn.trɑːst/', 'Động từ (v) · nhấn âm 2 /kənˈtrɑːst/'], ans: 0
    },
    {
      id: 'mp5', word: 'permit',
      forms: [
        { pos: 'n', ipa: '/ˈpɜː.mɪt/', vi: 'giấy phép (nhấn âm 1)', ex: 'Drivers need a special permit to enter the green zone.' },
        { pos: 'v', ipa: '/pəˈmɪt/', vi: 'cho phép (nhấn âm 2)', ex: 'Flexible policies permit staff to work from home.' }
      ],
      q: 'Trong câu "A parking ___ is required on campus.", chọn loại từ & trọng âm chuẩn:',
      opts: ['Danh từ (n) · nhấn âm 1 /ˈpɜː.mɪt/', 'Động từ (v) · nhấn âm 2 /pəˈmɪt/'], ans: 0
    },
    {
      id: 'mp6', word: 'increase',
      forms: [
        { pos: 'n', ipa: '/ˈɪŋ.kriːs/', vi: 'sự gia tăng (nhấn âm 1)', ex: 'There was a sharp increase in electric car sales.' },
        { pos: 'v', ipa: '/ɪnˈkriːs/', vi: 'tăng lên (nhấn âm 2)', ex: 'Public subsidies increase renewable energy adoption.' }
      ],
      q: 'Trong câu Task 1 "There was a steady ___ in tuition fees.", từ loại là gì?',
      opts: ['Danh từ (n) · nhấn âm 1 /ˈɪŋ.kriːs/', 'Động từ (v) · nhấn âm 2 /ɪnˈkriːs/'], ans: 0
    },
    {
      id: 'mp7', word: 'advocate',
      forms: [
        { pos: 'n', ipa: '/ˈæd.və.kət/', vi: 'người ủng hộ (đuôi /-ət/)', ex: 'She is a vocal advocate of lifelong learning.' },
        { pos: 'v', ipa: '/ˈæd.və.keɪt/', vi: 'ủng hộ / đề xướng (đuôi /-eɪt/)', ex: 'Many educators advocate project-based assessment.' }
      ],
      q: 'Trong câu "Economists ___ higher taxes on sugary drinks.", từ "advocate" đọc đuôi thế nào?',
      opts: ['Động từ (v) · đuôi /-eɪt/', 'Danh từ (n) · đuôi /-ət/'], ans: 0
    },
    {
      id: 'mp8', word: 'address',
      forms: [
        { pos: 'n', ipa: '/əˈdres/', vi: 'địa chỉ / bài diễn văn', ex: 'Please write your current email address clearly.' },
        { pos: 'v', ipa: '/əˈdres/', vi: 'giải quyết vấn đề (Band 7.5+)', ex: 'Governments must address affordable housing shortages.' }
      ],
      q: 'Trong Writing Task 2 "___ this pressing issue", từ "address" mang nghĩa nào?',
      opts: ['Động từ (v): giải quyết vấn đề', 'Danh từ (n): địa chỉ nhà'], ans: 0
    }
  ];

  function mountMultiPosAio() {
    const host = document.getElementById('tab-vocab');
    if (!host || document.getElementById('v45-pos-aio')) return;
    const box = document.createElement('div');
    box.id = 'v45-pos-aio';
    box.className = 'v45-box';
    host.appendChild(box);

    let idx = 0;
    function render() {
      const it = MULTI_POS_BANK[idx];
      const st = loadDone();
      const doneCnt = MULTI_POS_BANK.filter(x => st['v45_' + x.id]).length;
      const sampleSentence = it.forms[0].ex;

      box.innerHTML = `
        <div class="v45-head">
          <div>
            <span class="v45-badge">AIO ENGLISH MULTI-POS v45 · 1 TỪ NHIỀU TỪ LOẠI &amp; ĐỔI TRỌNG ÂM (${doneCnt}/${MULTI_POS_BANK.length})</span>
            <h3 class="v45-h3">🧬 Từ Đa Loại (Noun ↔ Verb ↔ Adj) &amp; Chấm Gõ Câu Từng Từ</h3>
            <p class="v45-sub">Học sâu 1 từ ở nhiều vai trò từ loại khác nhau (đặc biệt quy tắc đổi trọng âm Danh từ âm 1 ↔ Động từ âm 2 cực hay gặp trong Speaking &amp; Listening).</p>
          </div>
          <div class="v45-row">
            <button type="button" class="v45-btn" id="v45-mp-prev">←</button>
            <button type="button" class="v45-btn v45-btn-pri" id="v45-mp-next">Từ tiếp →</button>
          </div>
        </div>
        <div class="v45-card">
          <div class="v45-row v45-space" style="margin-bottom:8px">
            <div style="font-family:Fraunces,Georgia,serif;font-size:22px;font-weight:800">${esc(it.word)}</div>
            <span class="v45-badge">${it.forms.length} loại từ</span>
          </div>
          <div class="v45-grid" style="margin-bottom:10px">
            ${it.forms.map((f, fi) => `
              <div style="padding:9px 10px;border-radius:10px;background:var(--surface-card,#fff);border:1px solid var(--border-subtle,#d8ceba)">
                <div class="v45-row v45-space">
                  <div><span class="v45-pos-tag">${esc(f.pos)}</span> <span style="font-family:monospace;font-size:11.5px">${esc(f.ipa)}</span></div>
                  <button type="button" class="v45-btn" data-mpsay="${fi}" style="padding:3px 7px;font-size:11px">🔊</button>
                </div>
                <div style="font-weight:700;font-size:12.5px;margin-top:4px">${esc(f.vi)}</div>
                <div class="v45-sub" style="font-style:italic;margin-top:3px">"${esc(f.ex)}"</div>
              </div>`).join('')}
          </div>

          <div style="font-weight:700;font-size:13px;margin-bottom:6px">🎯 Trắc nghiệm nhanh: ${esc(it.q)}</div>
          <div class="v45-row" style="margin-bottom:10px">
            ${it.opts.map((o, oi) => `<button type="button" class="v45-btn" data-mpq="${oi}">${esc(o)}</button>`).join('')}
          </div>

          <div style="border-top:1px dashed var(--border-strong,#c2b69e);padding-top:10px">
            <div class="v45-sub" style="margin-bottom:5px"><strong>⌨️ Gõ nhanh câu mẫu (chỉ đúng từ thiếu kiểu AIO v1.3.0):</strong> "${esc(sampleSentence)}"</div>
            <div class="v45-row">
              <input class="v45-in" id="v45-mp-type" placeholder="Gõ lại câu mẫu rồi bấm Kiểm tra..." style="flex:1;min-width:200px" autocomplete="off" />
              <button type="button" class="v45-btn v45-btn-ok" id="v45-mp-tchk">Kiểm tra từng từ</button>
            </div>
            <div id="v45-mp-diff" style="margin-top:6px"></div>
          </div>
          <div id="v45-mp-fb" class="v45-fb" style="display:none"></div>
        </div>
      `;

      box.querySelector('#v45-mp-prev').onclick = () => { idx = (idx - 1 + MULTI_POS_BANK.length) % MULTI_POS_BANK.length; render(); };
      box.querySelector('#v45-mp-next').onclick = () => { idx = (idx + 1) % MULTI_POS_BANK.length; render(); };
      box.querySelectorAll('[data-mpsay]').forEach(b => b.onclick = () => speak(it.forms[Number(b.dataset.mpsay)].ex, 'en-GB', 0.9));
      box.querySelectorAll('[data-mpq]').forEach(b => {
        b.onclick = () => {
          const fb = box.querySelector('#v45-mp-fb');
          fb.style.display = 'block';
          if (Number(b.dataset.mpq) === it.ans) {
            const fresh = markV45('v45_' + it.id);
            fb.className = 'v45-fb ok';
            fb.innerHTML = `✅ <strong>Chính xác!${fresh ? ' (+20 XP)' : ''}</strong> — Hãy bấm loa nghe lại câu ví dụ để nhớ nhịp trọng âm nhé.`;
          } else {
            fb.className = 'v45-fb bad';
            fb.innerHTML = `❌ Chưa đúng! Đáp án chuẩn là: <strong>${esc(it.opts[it.ans])}</strong>`;
          }
        };
      });
      const checkDiff = () => {
        const targetToks = sampleSentence.split(/\s+/).filter(Boolean);
        const userToks = box.querySelector('#v45-mp-type').value.trim().split(/\s+/).filter(Boolean);
        const userSet = new Set(userToks.map(norm));
        let hits = 0;
        const chips = targetToks.map((w, i) => {
          const exact = norm(userToks[i] || '') === norm(w) || userSet.has(norm(w));
          if (exact) hits++;
          return `<span class="v45-tok ${exact ? 'ok' : 'miss'}" data-tsay="${esc(w)}"><strong>${esc(w)}</strong><span style="font-size:9.5px;opacity:.75">${exact ? '✓ đúng' : 'thiếu/sai'}</span></span>`;
        }).join('');
        const diffEl = box.querySelector('#v45-mp-diff');
        diffEl.innerHTML = `<div class="v45-sub">Khớp <strong>${hits}/${targetToks.length}</strong> từ (chạm từ để nghe):</div><div>${chips}</div>`;
        diffEl.querySelectorAll('[data-tsay]').forEach(el => el.onclick = () => speak(el.dataset.tsay, 'en-GB', 0.88));
        if (hits === targetToks.length) { markV45('v45_t_' + it.id); speak(sampleSentence, 'en-GB', 0.92); }
      };
      box.querySelector('#v45-mp-tchk').onclick = checkDiff;
      box.querySelector('#v45-mp-type').onkeydown = (e) => { if (e.key === 'Enter') checkDiff(); };
    }
    render();
  }

  // =========================================================================
  // 3. LISTENING v45: AIO CUSTOM PASTE-TO-PRACTICE 4-MODE STUDIO
  //    Paste ANY English transcript -> Auto-splits into sentences for Subtitles/Dictation/Shadowing
  // =========================================================================
  function mountListeningAioCustom() {
    const host = document.getElementById('tab-listening');
    if (!host || document.getElementById('v45-listen-aio')) return;
    const box = document.createElement('div');
    box.id = 'v45-listen-aio';
    box.className = 'v45-box';
    host.appendChild(box);

    let sentences = [
      'Sustainable public transit reduces urban air pollution significantly.',
      'Although online courses offer flexibility, students still need self-discipline.',
      'Empirical research confirms that consistent daily practice outperforms cramming.'
    ];
    let sIdx = 0;

    function render() {
      const cur = sentences[sIdx] || sentences[0];
      box.innerHTML = `
        <div class="v45-head">
          <div>
            <span class="v45-badge">AIO ENGLISH CUSTOM AUDIO STUDIO v45</span>
            <h3 class="v45-h3">🎬 Dán Đoạn Văn / Transcript Riêng → Tự Tạo Bài Nghe &amp; Chép Chính Tả</h3>
            <p class="v45-sub">Học theo tính năng nổi bật của AIO English: dán lời thoại YouTube, BBC hoặc bài nghe IELTS của em vào đây để tách câu nghe lặp, chép chính tả và nhại giọng.</p>
          </div>
        </div>
        <div class="v45-card" style="margin-bottom:10px">
          <textarea class="v45-ta" id="v45-la-src" rows="2" placeholder="Dán đoạn tiếng Anh bất kỳ (tách câu bằng dấu chấm)...">${esc(sentences.join(' '))}</textarea>
          <div class="v45-row v45-space" style="margin-top:6px">
            <span class="v45-sub">Hiện có <strong>${sentences.length} câu</strong> sẵn sàng luyện</span>
            <button type="button" class="v45-btn v45-btn-pri" id="v45-la-build">⚡ Tách câu &amp; Tạo bài luyện</button>
          </div>
        </div>
        <div class="v45-card">
          <div class="v45-row v45-space" style="margin-bottom:8px">
            <span class="v45-badge">Câu ${sIdx + 1} / ${sentences.length}</span>
            <div class="v45-row">
              <button type="button" class="v45-btn v45-btn-pri" id="v45-la-uk">🔊 UK (0.92x)</button>
              <button type="button" class="v45-btn" id="v45-la-us">🇺🇸 US</button>
              <button type="button" class="v45-btn" id="v45-la-slow">🐢 0.75x</button>
              <button type="button" class="v45-btn" id="v45-la-prev">←</button>
              <button type="button" class="v45-btn" id="v45-la-next">Câu tiếp →</button>
            </div>
          </div>
          <div class="v45-row">
            <input class="v45-in" id="v45-la-in" placeholder="Nghe rồi gõ lại chính xác câu vừa phát..." style="flex:1;min-width:200px" autocomplete="off" />
            <button type="button" class="v45-btn v45-btn-ok" id="v45-la-chk">✓ Chấm từng từ</button>
            <button type="button" class="v45-btn" id="v45-la-show">👁 Hiện câu gốc</button>
          </div>
          <div id="v45-la-fb" class="v45-fb" style="display:none"></div>
        </div>
      `;
      box.querySelector('#v45-la-build').onclick = () => {
        const raw = box.querySelector('#v45-la-src').value.trim();
        const parts = raw.split(/(?<=[.!?])\s+/).map(x => x.trim()).filter(x => x.length > 4);
        if (parts.length) { sentences = parts; sIdx = 0; render(); }
      };
      box.querySelector('#v45-la-uk').onclick = () => speak(cur, 'en-GB', 0.92);
      box.querySelector('#v45-la-us').onclick = () => speak(cur, 'en-US', 0.92);
      box.querySelector('#v45-la-slow').onclick = () => speak(cur, 'en-GB', 0.75);
      box.querySelector('#v45-la-prev').onclick = () => { sIdx = (sIdx - 1 + sentences.length) % sentences.length; render(); };
      box.querySelector('#v45-la-next').onclick = () => { sIdx = (sIdx + 1) % sentences.length; render(); };
      box.querySelector('#v45-la-show').onclick = () => {
        const fb = box.querySelector('#v45-la-fb');
        fb.style.display = 'block'; fb.className = 'v45-fb';
        fb.innerHTML = `<strong>Câu gốc:</strong> <em>${esc(cur)}</em>`;
      };
      const chk = () => {
        const targetW = cur.split(/\s+/).filter(Boolean);
        const userW = box.querySelector('#v45-la-in').value.trim().split(/\s+/).filter(Boolean);
        let hits = 0;
        const html = targetW.map((w, i) => {
          const ok = norm(userW[i] || '') === norm(w);
          if (ok) hits++;
          return `<span class="v45-tok ${ok ? 'ok' : 'miss'}"><strong>${esc(w)}</strong><span style="font-size:9px">${ok ? '✓' : 'sai/thiếu'}</span></span>`;
        }).join('');
        const fb = box.querySelector('#v45-la-fb');
        fb.style.display = 'block';
        fb.className = hits === targetW.length ? 'v45-fb ok' : 'v45-fb';
        fb.innerHTML = `<div><strong>Độ chính xác: ${Math.round((hits / targetW.length) * 100)}% (${hits}/${targetW.length})</strong></div><div style="margin-top:5px">${html}</div>`;
        if (hits === targetW.length) markV45('v45_la_' + sIdx);
      };
      box.querySelector('#v45-la-chk').onclick = chk;
      box.querySelector('#v45-la-in').onkeydown = (e) => { if (e.key === 'Enter') chk(); };
    }
    render();
  }

  // =========================================================================
  // 4. READING v45: AIO TAP-ANY-WORD LIVE READER (CONNECTED TO 6,631-WORD DICT)
  // =========================================================================
  function mountReadingAioReader() {
    const host = document.getElementById('tab-reading');
    if (!host || document.getElementById('v45-read-aio')) return;
    const box = document.createElement('div');
    box.id = 'v45-read-aio';
    box.className = 'v45-box';
    host.appendChild(box);

    let customText = 'Urban forests mitigate extreme summer temperatures while strengthening community resilience. Moreover, investing in sustainable infrastructure generates long-term economic dividends.';

    function lookupWord(rawWord) {
      const clean = rawWord.toLowerCase().replace(/[^a-z'-]/g, '');
      if (!clean) return null;
      const all = typeof window.getAllVocab === 'function' ? window.getAllVocab() : [];
      const cands = typeof window.__lemmatizeAio === 'function' ? window.__lemmatizeAio(clean) : [clean, clean.replace(/s$/, ''), clean.replace(/ed$/, ''), clean.replace(/ing$/, '')];
      for (const c of cands) {
        const hit = all.find(w => w && w.word && w.word.toLowerCase() === c);
        if (hit) return hit;
      }
      return null;
    }

    function render() {
      const tokens = customText.split(/(\s+)/);
      box.innerHTML = `
        <div class="v45-head">
          <div>
            <span class="v45-badge">AIO ENGLISH TAP-TO-LOOKUP READER v45 · KẾT NỐI 6.631 TỪ</span>
            <h3 class="v45-h3">🔍 Dán Bài Đọc Bất Kỳ → Chạm Từng Từ Tra Nghĩa, Từ Loại &amp; IPA Tức Thì</h3>
            <p class="v45-sub">Dán đoạn Reading IELTS hoặc tin tức bất kỳ — chạm vào từng từ tiếng Anh bên dưới để nghe phát âm &amp; tra trực tiếp trong kho 6.631 từ.</p>
          </div>
        </div>
        <div class="v45-card" style="margin-bottom:10px">
          <textarea class="v45-ta" id="v45-ra-src" rows="2" placeholder="Dán đoạn đọc tiếng Anh của em vào đây...">${esc(customText)}</textarea>
          <div class="v45-row v45-space" style="margin-top:6px">
            <span class="v45-sub">Tự động nhận diện từ gốc (ví dụ: <em>temperatures → temperature</em>)</span>
            <button type="button" class="v45-btn v45-btn-pri" id="v45-ra-load">📖 Nạp vào khung đọc chạm từ</button>
          </div>
        </div>
        <div class="v45-card">
          <div style="font-family:Fraunces,Georgia,serif;font-size:15.5px;line-height:1.9;padding:10px;border-radius:10px;background:var(--surface-card,#fff)">
            ${tokens.map(t => /^\s+$/.test(t) ? t : `<span class="v45-tap-word" data-rtap="${esc(t)}">${esc(t)}</span>`).join('')}
          </div>
          <div id="v45-ra-lookup" class="v45-fb" style="display:none"></div>
        </div>
      `;
      box.querySelector('#v45-ra-load').onclick = () => {
        const val = box.querySelector('#v45-ra-src').value.trim();
        if (val) { customText = val; render(); }
      };
      box.querySelectorAll('[data-rtap]').forEach(el => {
        el.onclick = () => {
          const w = el.dataset.rtap;
          const clean = w.replace(/[^a-zA-Z'-]/g, '');
          speak(clean, 'en-GB', 0.9);
          const hit = lookupWord(clean);
          const lk = box.querySelector('#v45-ra-lookup');
          lk.style.display = 'block';
          if (hit) {
            lk.className = 'v45-fb ok';
            lk.innerHTML = `<strong>${esc(hit.word)}</strong> <span class="v45-pos-tag">${esc(hit.pos || 'word')}</span> <span style="font-family:monospace">${esc(hit.ipa || '')}</span> · Band ${esc(hit.band || '7.0')}<br><strong>Nghĩa:</strong> ${esc(hit.meaning)}${hit.col ? ` · <strong>Colloc:</strong> ${esc(hit.col)}` : ''}`;
          } else {
            lk.className = 'v45-fb';
            lk.innerHTML = `🔊 Đã phát âm <strong>"${esc(clean)}"</strong> (từ cơ bản hoặc chưa có trong kho từ điển offline).`;
          }
        };
      });
    }
    render();
  }

  // =========================================================================
  // 5. WRITING v45: PEEL 4-SENTENCE PARAGRAPH BUILDER (BAND 7.5–8.5)
  // =========================================================================
  function mountWritingPeelBuilder() {
    const host = document.getElementById('tab-writing');
    if (!host || document.getElementById('v45-write-aio')) return;
    const box = document.createElement('div');
    box.id = 'v45-write-aio';
    box.className = 'v45-box';
    host.appendChild(box);

    box.innerHTML = `
      <div class="v45-head">
        <div>
          <span class="v45-badge">WRITING PEEL PARAGRAPH BUILDER v45 · CHUẨN GIÁM KHẢO</span>
          <h3 class="v45-h3">🧱 Xưởng Ghép Đoạn Thân Bài PEEL (4 Câu Gọn Sắc Band 8.0)</h3>
          <p class="v45-sub">Viết từng ô theo đúng 4 bước <strong>Point → Explain → Example → Link</strong> rồi bấm Ghép đoạn &amp; Chấm 4 tiêu chí.</p>
        </div>
        <button type="button" class="v45-btn v45-btn-gold" id="v45-peel-demo">✨ Chèn đoạn mẫu Band 8.0</button>
      </div>
      <div class="v45-card">
        <div class="v45-grid" style="grid-template-columns:1fr;gap:8px">
          <div><label class="v45-sub"><strong>1. P — Point (Câu chủ đề trực diện):</strong></label><input class="v45-in" id="v45-p1" placeholder="Vd: Investing in reliable public transit significantly reduces urban air pollution." /></div>
          <div><label class="v45-sub"><strong>2. E — Explain (Giải thích cơ chế nhân–quả):</strong></label><input class="v45-in" id="v45-p2" placeholder="Vd: This is primarily because punctual metro lines encourage commuters to leave private cars at home." /></div>
          <div><label class="v45-sub"><strong>3. E — Example (Ví dụ cụ thể):</strong></label><input class="v45-in" id="v45-p3" placeholder="Vd: For instance, European cities that expanded electric rail witnessed a measurable drop in carbon emissions." /></div>
          <div><label class="v45-sub"><strong>4. L — Link (Chốt ý nối lại đề bài):</strong></label><input class="v45-in" id="v45-p4" placeholder="Vd: Consequently, prioritizing public transport is a viable strategy for sustainable cities." /></div>
        </div>
        <div class="v45-row v45-space" style="margin-top:10px">
          <button type="button" class="v45-btn" id="v45-peel-hear">🔊 Nghe cả đoạn</button>
          <button type="button" class="v45-btn v45-btn-ok" id="v45-peel-chk">✓ Ghép đoạn &amp; Chấm (+20 XP)</button>
        </div>
        <div id="v45-peel-fb" class="v45-fb" style="display:none"></div>
      </div>
    `;

    box.querySelector('#v45-peel-demo').onclick = () => {
      box.querySelector('#v45-p1').value = 'Investing in reliable public transit significantly reduces urban air pollution.';
      box.querySelector('#v45-p2').value = 'This is primarily because punctual metro and bus networks encourage daily commuters to leave private vehicles at home.';
      box.querySelector('#v45-p3').value = 'For instance, several European capitals that subsidized electric rail witnessed a measurable decline in peak-hour carbon emissions.';
      box.querySelector('#v45-p4').value = 'Consequently, prioritizing public transport represents a viable long-term solution for sustainable urban growth.';
    };
    const fullPara = () => [1, 2, 3, 4].map(n => box.querySelector('#v45-p' + n).value.trim()).filter(Boolean).join(' ');
    box.querySelector('#v45-peel-hear').onclick = () => speak(fullPara(), 'en-GB', 0.92);
    box.querySelector('#v45-peel-chk').onclick = () => {
      const filled = [1, 2, 3, 4].filter(n => box.querySelector('#v45-p' + n).value.trim().length > 10).length;
      const para = fullPara();
      const wc = para ? para.split(/\s+/).length : 0;
      const low = para.toLowerCase();
      const linkers = ['because', 'for instance', 'for example', 'consequently', 'therefore', 'however', 'moreover', 'whereas'].filter(x => low.includes(x));
      const fb = box.querySelector('#v45-peel-fb');
      fb.style.display = 'block';
      if (filled < 4) {
        fb.className = 'v45-fb bad';
        fb.textContent = `⚠️ Em mới điền ${filled}/4 thành phần PEEL. Hãy hoàn thiện đủ cả 4 câu để tạo thành đoạn Body chuẩn nhé!`;
        return;
      }
      const fresh = markV45('v45_peel_para');
      fb.className = 'v45-fb ok';
      fb.innerHTML = `<strong>✅ Hoàn thiện đoạn PEEL (${wc} từ · ${linkers.length} từ nối: ${linkers.join(', ') || 'thêm For instance / Consequently'})${fresh ? ' · +20 XP!' : ''}</strong><div style="margin-top:6px;font-family:Fraunces,Georgia,serif;font-size:14.5px;line-height:1.7">${esc(para)}</div>`;
    };
  }

  // =========================================================================
  // 6. SPEAKING v45: AIO 4-LEVEL IPA SOUND LADDER (SOUND -> WORD -> PHRASE -> SENTENCE)
  // =========================================================================
  const IPA_LADDERS = [
    { id: 'il1', sym: '/θ/ vs /s/', tip: 'Đặt nhẹ đầu lưỡi giữa 2 hàm răng rồi thổi hơi cho /θ/ (think), không đọc thành /t/ hay /s/.', word: 'think · thorough · growth', phrase: 'economic growth · think thoroughly', sent: 'Healthy economic growth requires thorough long-term planning.' },
    { id: 'il2', sym: '/iː/ vs /ɪ/', tip: '/iː/ kéo dài và căng khóe miệng (sheep, reach); /ɪ/ ngắn gọn thả lỏng (ship, rich).', word: 'reach · peak · sit', phrase: 'reach a peak · green cities', sent: 'Clean energy adoption is expected to reach a peak this decade.' },
    { id: 'il3', sym: '/æ/ vs /e/', tip: '/æ/ mở rộng hàm dưới (expand, traffic); /e/ mở miệng vừa phải (benefit, trend).', word: 'expand · traffic · benefit', phrase: 'heavy traffic · rapid expansion', sent: 'Rapid urban expansion often leads to heavy traffic and stress.' },
    { id: 'il4', sym: 'Âm cuối /-t/ /-d/ /-s/', tip: 'Người Việt hay nuốt âm cuối làm mất điểm Pronunciation. Luôn bật nhẹ âm cuối ở danh từ số nhiều và động từ -ed.', word: 'costs · impacts · reduced', phrase: 'reduced costs · environmental impacts', sent: 'Modern filters reduced costs and minimized environmental impacts.' }
  ];

  function mountSpeakingIpaLadder() {
    const host = document.getElementById('tab-speaking');
    if (!host || document.getElementById('v45-speak-aio')) return;
    const box = document.createElement('div');
    box.id = 'v45-speak-aio';
    box.className = 'v45-box';
    host.appendChild(box);

    let idx = 0;
    function render() {
      const it = IPA_LADDERS[idx];
      const st = loadDone();
      const doneCnt = IPA_LADDERS.filter(x => st['v45_' + x.id]).length;
      box.innerHTML = `
        <div class="v45-head">
          <div>
            <span class="v45-badge">AIO ENGLISH IPA 4 TẦNG v45 (${doneCnt}/${IPA_LADDERS.length})</span>
            <h3 class="v45-h3">🗣️ Chuỗi Luyện Phát Âm 4 Bậc: Âm IPA → Từ → Cụm → Cả Câu</h3>
            <p class="v45-sub">Luyện tuần tự từ âm đơn đến cả câu học thuật IELTS giúp phát âm rõ ràng, không bị nuốt âm cuối.</p>
          </div>
          <div class="v45-row">
            <button type="button" class="v45-btn" id="v45-il-prev">←</button>
            <button type="button" class="v45-btn v45-btn-pri" id="v45-il-next">Cặp âm tiếp →</button>
          </div>
        </div>
        <div class="v45-card">
          <div class="v45-row v45-space" style="margin-bottom:8px">
            <strong style="font-size:16px;font-family:monospace;color:#0f4c4f">${esc(it.sym)}</strong>
            <span class="v45-sub">💡 ${esc(it.tip)}</span>
          </div>
          <div class="v45-grid" style="margin-bottom:10px">
            <div style="padding:9px;border-radius:10px;background:var(--surface-card,#fff);border:1px solid var(--border-subtle,#d8ceba)">
              <div class="v45-sub"><strong>Bậc 1 · Từ đơn</strong></div>
              <div style="font-weight:700;margin:4px 0">${esc(it.word)}</div>
              <button type="button" class="v45-btn" id="v45-il-w">🔊 Nghe từ</button>
            </div>
            <div style="padding:9px;border-radius:10px;background:var(--surface-card,#fff);border:1px solid var(--border-subtle,#d8ceba)">
              <div class="v45-sub"><strong>Bậc 2 · Cụm từ</strong></div>
              <div style="font-weight:700;margin:4px 0">${esc(it.phrase)}</div>
              <button type="button" class="v45-btn" id="v45-il-p">🔊 Nghe cụm</button>
            </div>
            <div style="padding:9px;border-radius:10px;background:var(--surface-card,#fff);border:1px solid var(--border-subtle,#d8ceba)">
              <div class="v45-sub"><strong>Bậc 3 · Cả câu IELTS</strong></div>
              <div style="font-weight:700;margin:4px 0;font-style:italic">"${esc(it.sent)}"</div>
              <button type="button" class="v45-btn v45-btn-pri" id="v45-il-s">🔊 Nghe câu</button>
            </div>
          </div>
          <div class="v45-row v45-space">
            <button type="button" class="v45-btn v45-btn-gold" id="v45-il-mic">🎙 Đọc cả câu để chấm phát âm tại máy</button>
            <button type="button" class="v45-btn v45-btn-ok" id="v45-il-done">✓ Đã luyện xong bậc này (+20 XP)</button>
          </div>
          <div id="v45-il-fb" class="v45-fb" style="display:none"></div>
        </div>
      `;
      box.querySelector('#v45-il-prev').onclick = () => { idx = (idx - 1 + IPA_LADDERS.length) % IPA_LADDERS.length; render(); };
      box.querySelector('#v45-il-next').onclick = () => { idx = (idx + 1) % IPA_LADDERS.length; render(); };
      box.querySelector('#v45-il-w').onclick = () => speak(it.word.replace(/·/g, ','), 'en-GB', 0.85);
      box.querySelector('#v45-il-p').onclick = () => speak(it.phrase.replace(/·/g, ','), 'en-GB', 0.88);
      box.querySelector('#v45-il-s').onclick = () => speak(it.sent, 'en-GB', 0.9);
      box.querySelector('#v45-il-done').onclick = () => {
        const fresh = markV45('v45_' + it.id);
        const fb = box.querySelector('#v45-il-fb');
        fb.style.display = 'block'; fb.className = 'v45-fb ok';
        fb.textContent = `✅ Đã ghi nhận hoàn thành luyện âm ${it.sym}${fresh ? ' (+20 XP!)' : ''}!`;
      };
      box.querySelector('#v45-il-mic').onclick = () => {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        const fb = box.querySelector('#v45-il-fb');
        fb.style.display = 'block';
        if (!SR) { fb.className = 'v45-fb'; fb.textContent = 'Trình duyệt hiện tại không bật micro nhận diện — em bấm 🔊 Nghe câu rồi đọc nhại 3 lần nhé!'; return; }
        const sr = new SR();
        sr.lang = 'en-GB';
        fb.className = 'v45-fb'; fb.textContent = '🎙 Đang nghe em đọc...';
        sr.onresult = (ev) => {
          const spoken = ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : '';
          const tgtW = it.sent.split(/\s+/).map(norm).filter(Boolean);
          const spSet = new Set(spoken.split(/\s+/).map(norm).filter(Boolean));
          const hits = tgtW.filter(w => spSet.has(w)).length;
          const pct = Math.round((hits / Math.max(1, tgtW.length)) * 100);
          fb.className = pct >= 70 ? 'v45-fb ok' : 'v45-fb';
          fb.innerHTML = `🎯 <strong>Độ khớp phát âm: ${pct}%</strong> (Máy nghe được: <em>"${esc(spoken)}"</em>)`;
          if (pct >= 70) markV45('v45_' + it.id);
        };
        sr.onerror = () => { fb.textContent = '⚠️ Không nhận được micro — kiểm tra quyền micro trình duyệt.'; };
        sr.start();
      };
    }
    render();
  }

  function bootV45() {
    mountKnowledgeGraph();
    mountMultiPosAio();
    mountListeningAioCustom();
    mountReadingAioReader();
    mountWritingPeelBuilder();
    mountSpeakingIpaLadder();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootV45);
  else bootV45();
})();
