/* Lucas Band 8.0 — Upgrade v47: Wisdom Quotes, Anti-Overwhelm Zen Mode, Curiosity Spark & 4-Skill Mastery */
(() => {
  'use strict';

  const LS_V47 = 'lexiband_v47_done';
  const LS_ZEN = 'lexiband_v47_zen';
  const loadDone = () => { try { return JSON.parse(localStorage.getItem(LS_V47) || '{}'); } catch { return {}; } };
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const norm = (s) => String(s || '').trim().toLowerCase().replace(/[^a-z0-9'\s.-]/g, '').replace(/\s+/g, ' ');

  function celebrate(ev) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cx = ev && ev.clientX ? ev.clientX : window.innerWidth / 2;
    const cy = ev && ev.clientY ? ev.clientY : window.innerHeight / 3;
    const colors = ['#F5C351', '#14B8A6', '#0F5C5E', '#22C55E', '#F59E0B'];
    for (let i = 0; i < 16; i++) {
      const p = document.createElement('span');
      p.className = 'v47-particle';
      const ang = (Math.PI * 2 * i) / 16 + (Math.random() * 0.3);
      const dist = 36 + Math.random() * 54;
      p.style.left = cx + 'px';
      p.style.top = cy + 'px';
      p.style.background = colors[i % colors.length];
      p.style.setProperty('--dx', Math.round(Math.cos(ang) * dist) + 'px');
      p.style.setProperty('--dy', Math.round(Math.sin(ang) * dist) + 'px');
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 780);
    }
  }

  function markV47(id, ev) {
    const st = loadDone();
    if (!st[id]) {
      st[id] = Date.now();
      try { localStorage.setItem(LS_V47, JSON.stringify(st)); } catch {}
      if (typeof window.addXp === 'function') window.addXp(20, true);
      celebrate(ev);
      return true;
    }
    celebrate(ev);
    return false;
  }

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

  // =========================================================================
  // 1. GREAT ACHIEVERS WISDOM QUOTES (EN + VIETNAMESE TRANSLATION + AUDIO)
  // =========================================================================
  const WISDOM_QUOTES = [
    { en: 'We are what we repeatedly do. Excellence, then, is not an act, but a habit.', vi: 'Chúng ta là kết quả của những gì ta làm lặp đi lặp lại. Vì vậy, sự xuất sắc không phải là một hành động, mà là một thói quen.', author: 'Aristotle', role: 'Triết gia Hy Lạp cổ đại' },
    { en: 'It always seems impossible until it is done.', vi: 'Mọi việc luôn có vẻ bất khả thi cho đến khi nó được hoàn thành.', author: 'Nelson Mandela', role: 'Cố Tổng thống Nam Phi · Nobel Hòa bình' },
    { en: 'Education is the most powerful weapon which you can use to change the world.', vi: 'Giáo dục là vũ khí mạnh mẽ nhất mà bạn có thể dùng để thay đổi thế giới.', author: 'Nelson Mandela', role: 'Nhà lãnh đạo kiệt xuất' },
    { en: 'An investment in knowledge pays the best interest.', vi: 'Đầu tư vào tri thức luôn mang lại mức sinh lời cao nhất.', author: 'Benjamin Franklin', role: 'Nhà khoa học & Chính khách Hoa Kỳ' },
    { en: 'The secret of getting ahead is getting started.', vi: 'Bí quyết để tiến lên phía trước đơn giản là hãy bắt đầu ngay.', author: 'Mark Twain', role: 'Đại văn hào Hoa Kỳ' },
    { en: 'Success is the sum of small efforts, repeated day in and day out.', vi: 'Thành công là tổng hòa của những nỗ lực nhỏ bé, được lặp lại ngày qua ngày.', author: 'Robert Collier', role: 'Tác giả & Học giả' },
    { en: 'Nothing in life is to be feared, it is only to be understood.', vi: 'Không có gì trong cuộc sống đáng để sợ hãi, chỉ có những điều cần được thấu hiểu.', author: 'Marie Curie', role: 'Nhà bác học · 2 Giải Nobel' },
    { en: 'Learning never exhausts the mind.', vi: 'Việc học hỏi không bao giờ làm kiệt sức tâm trí.', author: 'Leonardo da Vinci', role: 'Thiên tài Phục Hưng' },
    { en: 'I fear not the man who has practiced 10,000 kicks once, but I fear the man who has practiced one kick 10,000 times.', vi: 'Tôi không sợ người tập 10.000 cú đá một lần, mà sợ người tập một cú đá 10.000 lần.', author: 'Bruce Lee', role: 'Huyền thoại võ thuật & Triết gia' },
    { en: 'Stay hungry, stay foolish.', vi: 'Hãy luôn khát khao, hãy luôn dại khờ (không ngừng học hỏi điều mới).', author: 'Steve Jobs', role: 'Đồng sáng lập Apple' },
    { en: 'Discipline equals freedom.', vi: 'Kỷ luật chính là tự do.', author: 'Jocko Willink', role: 'Tác giả & Chuyên gia lãnh đạo' },
    { en: 'Waste no more time arguing about what a good person should be. Be one.', vi: 'Đừng phí thời gian tranh luận thế nào là một người giỏi. Hãy hành động để trở thành người đó.', author: 'Marcus Aurelius', role: 'Hoàng đế & Triết gia Khắc kỷ' },
    { en: 'Luck is what happens when preparation meets opportunity.', vi: 'May mắn là điều xảy ra khi sự chuẩn bị kỹ lưỡng gặp đúng cơ hội.', author: 'Seneca', role: 'Triết gia La Mã cổ đại' },
    { en: 'Genius is one percent inspiration and ninety-nine percent perspiration.', vi: 'Thiên tài chỉ có 1% là cảm hứng và 99% là mồ hôi khổ luyện.', author: 'Thomas Edison', role: 'Nhà phát minh vĩ đại' },
    { en: 'It does not matter how slowly you go as long as you do not stop.', vi: 'Không quan trọng bạn đi chậm thế nào, miễn là bạn không dừng lại.', author: 'Confucius (Khổng Tử)', role: 'Nhà tư tưởng vĩ đại' },
    { en: 'The only way to do great work is to love what you do.', vi: 'Cách duy nhất để tạo nên công việc xuất sắc là yêu những gì bạn làm.', author: 'Steve Jobs', role: 'Doanh nhân công nghệ' },
    { en: 'In the middle of difficulty lies opportunity.', vi: 'Ngay giữa tâm điểm của khó khăn luôn ẩn chứa cơ hội.', author: 'Albert Einstein', role: 'Nhà vật lý lý thuyết · Nobel Vật lý' },
    { en: 'You miss 100% of the shots you don’t take.', vi: 'Bạn chắc chắn bỏ lỡ 100% những cơ hội mà bạn không dám thử.', author: 'Wayne Gretzky', role: 'Huyền thoại thể thao' }
  ];

  function mountWisdomBanner() {
    const host = document.getElementById('tab-dashboard');
    if (!host || document.getElementById('v47-wisdom-bar')) return;
    const box = document.createElement('div');
    box.id = 'v47-wisdom-bar';
    box.className = 'v47-quote-banner';
    host.insertBefore(box, host.firstChild);

    let qIdx = new Date().getDate() % WISDOM_QUOTES.length;
    function render() {
      const q = WISDOM_QUOTES[qIdx];
      box.innerHTML = `
        <div class="v47-row v47-space" style="margin-bottom:4px">
          <span class="v47-badge">✨ CHÂM NGÔN BẬC THÀNH TÀI · LUCAS BAND 8.0</span>
          <div class="v47-row">
            <button type="button" class="v47-btn" id="v47-q-uk" style="padding:4px 9px;font-size:11px">🔊 Nghe UK</button>
            <button type="button" class="v47-btn" id="v47-q-us" style="padding:4px 9px;font-size:11px">🇺🇸 US</button>
            <button type="button" class="v47-btn v47-btn-gold" id="v47-q-next" style="padding:4px 10px;font-size:11px">↻ Câu khác</button>
          </div>
        </div>
        <div class="v47-quote-en">“${esc(q.en)}”</div>
        <div class="v47-quote-vi">↳ ${esc(q.vi)}</div>
        <div class="v47-row v47-space" style="margin-top:8px">
          <span class="v47-quote-author">— ${esc(q.author)} · <span style="opacity:.78;font-weight:500">${esc(q.role)}</span></span>
          <span class="v47-sub" style="font-size:11px">Câu ${qIdx + 1}/${WISDOM_QUOTES.length}</span>
        </div>
      `;
      box.querySelector('#v47-q-uk').onclick = () => speak(q.en, 'en-GB', 0.9);
      box.querySelector('#v47-q-us').onclick = () => speak(q.en, 'en-US', 0.9);
      box.querySelector('#v47-q-next').onclick = () => { qIdx = (qIdx + 1) % WISDOM_QUOTES.length; render(); };
    }
    render();
  }

  // =========================================================================
  // 2. CURIOSITY SPARK (BITE-SIZED 30s DOPAMINE MICRO-QUIZ ON DASHBOARD)
  // =========================================================================
  const SPARKS = [
    { id: 'sp1', tag: 'Từ vựng Band 8.0', q: 'Thay vì nói "very bad for health" (Band 5.5), cụm học thuật Band 8.0 nào chuẩn nhất?', opts: ['detrimental to health', 'broken for health', 'heavy on health'], ans: 0, exp: '"exert a detrimental impact on" / "detrimental to" là cụm ăn điểm Lexical Resource cực mạnh.' },
    { id: 'sp2', tag: 'Bẫy Reading T/F/NG', q: 'Bài đọc nói "Some Nordic cities fund coastal wetlands." Đề hỏi "All European nations fund wetlands." Chọn gì?', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ans: 2, exp: 'Bài chỉ nói "một vài thành phố Bắc Âu", không hề khẳng định hay phủ định toàn bộ châu Âu → NOT GIVEN!' },
    { id: 'sp3', tag: 'Trọng âm Đa từ loại', q: 'Trong câu "Scientists RECORD data daily", từ RECORD là Động từ nên nhấn vào âm tiết mấy?', opts: ['Âm tiết 1 (/ˈrek.ɔːd/)', 'Âm tiết 2 (/rɪˈkɔːd/)'], ans: 1, exp: 'Quy tắc vàng: Danh từ 2 âm tiết nhấn âm 1, Động từ 2 âm tiết nhấn âm 2 (reCORD, preSENT, inCREASE).' },
    { id: 'sp4', tag: 'Writing Cohesion', q: 'Câu nào KHÔNG mắc lỗi sai ngữ pháp kinh điển của người Việt?', opts: ['Although it rains, but I still go.', 'Although it rains, I still go.', 'Despite it rains, I still go.'], ans: 1, exp: 'Đã dùng "Although" thì bỏ "but". Còn "Despite" chỉ đi với Danh từ/V-ing, không đi với S + V.' },
    { id: 'sp5', tag: 'Speaking Tự nhiên', q: 'Khi gặp câu hỏi Part 3 khó và cần 2 giây suy nghĩ tự nhiên như người bản xứ, nên mở lời thế nào?', opts: ['Um... uh... I do not know.', 'That is a nuanced question; off the top of my head, I would say...'], ans: 1, exp: 'Dùng Discourse Marker tự nhiên giúp kéo điểm Fluency & Coherence lên Band 7.5–8.0 ngay lập tức.' }
  ];

  function mountCuriositySpark() {
    const host = document.getElementById('tab-dashboard');
    if (!host || document.getElementById('v47-spark')) return;
    const box = document.createElement('div');
    box.id = 'v47-spark';
    box.className = 'v47-box';
    const wbar = document.getElementById('v47-wisdom-bar');
    if (wbar && wbar.nextSibling) host.insertBefore(box, wbar.nextSibling);
    else host.insertBefore(box, host.firstChild);

    let idx = 0;
    function render() {
      const it = SPARKS[idx];
      const st = loadDone();
      const doneCnt = SPARKS.filter(x => st['v47_' + x.id]).length;
      box.innerHTML = `
        <div class="v47-head" style="margin-bottom:8px">
          <div>
            <span class="v47-badge">🔥 KÍCH THÍCH HỌC 30 GIÂY · KHÔNG BỊ NGỢP (${doneCnt}/${SPARKS.length})</span>
            <h3 class="v47-h3">⚡ 1 Bí Mật Band 8.0 Nhanh Trước Khi Vào Học</h3>
          </div>
          <button type="button" class="v47-btn" id="v47-sp-next">Câu tiếp →</button>
        </div>
        <div class="v47-card">
          <div style="font-weight:700;font-size:13.5px;margin-bottom:8px">[${esc(it.tag)}] ${esc(it.q)}</div>
          <div class="v47-row">
            ${it.opts.map((o, i) => `<button type="button" class="v47-btn" data-spopt="${i}">${esc(o)}</button>`).join('')}
          </div>
          <div id="v47-sp-fb" class="v47-fb" style="display:none"></div>
        </div>
      `;
      box.querySelector('#v47-sp-next').onclick = () => { idx = (idx + 1) % SPARKS.length; render(); };
      box.querySelectorAll('[data-spopt]').forEach(btn => {
        btn.onclick = (ev) => {
          const pick = Number(btn.dataset.spopt);
          const fb = box.querySelector('#v47-sp-fb');
          fb.style.display = 'block';
          if (pick === it.ans) {
            const fresh = markV47('v47_' + it.id, ev);
            fb.className = 'v47-fb ok';
            fb.innerHTML = `🎉 <strong>Chuẩn xác!${fresh ? ' (+20 XP)' : ''}</strong> — ${esc(it.exp)}`;
          } else {
            fb.className = 'v47-fb bad';
            fb.innerHTML = `💡 Chưa đúng rồi! Đáp án chuẩn là <strong>${esc(it.opts[it.ans])}</strong>. ${esc(it.exp)}`;
          }
        };
      });
    }
    render();
  }

  // =========================================================================
  // 3. ZEN ANTI-OVERWHELM CONTROLLER (COLLAPSE EXTRA STUDIOS INTO CLEAN CAPSULES)
  // =========================================================================
  const COLLAPSIBLE_IDS = [
    ['v43-pos-studio', '🔤 Xưởng Từ Loại Word-Form & POS Slot (v43)'],
    ['v45-pos-aio', '🧬 Từ Đa Loại Multi-POS & Gõ Từng Từ (v45)'],
    ['v43-listen-studio', '🎧 Radar Bẫy Đổi Ý Listening Part 1–4 (v43)'],
    ['v44-listen-pacing', '🎙️ Mô Phỏng Nhịp Phòng Thi 15s–Băng–10s (v44)'],
    ['v45-listen-aio', '🎬 Dán Transcript Riêng Tự Tạo Bài Nghe (v45)'],
    ['v43-read-studio', '📖 Bẻ Khóa Bẫy T/F/NG + Khóa Paraphrase (v43)'],
    ['v44-read-scan', '⚡ Quét Skim & Scan Tốc Độ 30 Giây (v44)'],
    ['v45-read-aio', '🔍 Dán Bài Đọc Chạm Từ Tra Nghĩa Tại Chỗ (v45)'],
    ['v46-qtype-matrix', '🧭 Cẩm Nang 6 Dạng Câu Hỏi Khó Nhất 2026 (v46)'],
    ['v43-write-studio', '✍️ Xưởng Viết Lại Câu Band 5.5 → 8.5 (v43)'],
    ['v45-write-aio', '🧱 Xưởng Ghép Đoạn Thân Bài PEEL 4 Câu (v45)'],
    ['v43-speak-studio', '🎤 Lò Luyện Nói Kèm Cụm Ăn Điểm (v43)'],
    ['v44-speak-stress', '🎵 Trọng Âm Câu & Ngắt Nhịp ELSA Style (v44)'],
    ['v45-speak-aio', '🗣️ Chuỗi Luyện Phát Âm IPA 4 Tầng (v45)']
  ];

  function applyZenMode(zenOn) {
    COLLAPSIBLE_IDS.forEach(([id, title]) => {
      const el = document.getElementById(id);
      if (!el) return;
      let hdr = el.querySelector('.v47-collapse-hdr');
      if (!hdr) {
        hdr = document.createElement('div');
        hdr.className = 'v47-collapse-hdr';
        hdr.innerHTML = `<strong style="font-size:13px">${esc(title)}</strong><button type="button" class="v47-collapse-toggle">Mở xưởng ↓</button>`;
        el.insertBefore(hdr, el.firstChild);
        const toggleFn = (e) => {
          if (e) e.stopPropagation();
          const collapsed = el.classList.toggle('v47-collapsed-studio');
          hdr.querySelector('.v47-collapse-toggle').textContent = collapsed ? 'Mở xưởng ↓' : 'Thu gọn ↑';
        };
        hdr.querySelector('.v47-collapse-toggle').onclick = toggleFn;
        el.addEventListener('click', (e) => {
          if (el.classList.contains('v47-collapsed-studio')) toggleFn(e);
        });
      }
      if (zenOn) {
        el.classList.add('v47-collapsed-studio');
        hdr.style.display = 'flex';
        hdr.querySelector('.v47-collapse-toggle').textContent = 'Mở xưởng ↓';
      } else {
        el.classList.remove('v47-collapsed-studio');
        hdr.style.display = 'none';
      }
    });
  }

  function mountZenToggleBar() {
    const main = document.querySelector('main');
    if (!main || document.getElementById('v47-zen-bar')) return;
    let zenOn = localStorage.getItem(LS_ZEN) !== '0'; // Default ON for calm, non-overwhelming UX
    const bar = document.createElement('div');
    bar.id = 'v47-zen-bar';
    bar.className = 'v47-zen-bar';
    main.insertBefore(bar, main.firstChild);

    function renderBar() {
      bar.innerHTML = `
        <div class="v47-row">
          <span class="v47-badge">🌿 CHỐNG NGỢP · TẬP TRUNG SÂU</span>
          <span class="v47-sub">${zenOn ? 'Đang thu gọn các xưởng nâng cao thành thanh 1 dòng — bấm vào xưởng nào mới mở xưởng đó.' : 'Đang mở rộng toàn bộ các xưởng luyện tập trên trang.'}</span>
        </div>
        <button type="button" class="v47-btn ${zenOn ? 'v47-btn-pri' : ''}" id="v47-zen-btn">
          ${zenOn ? '🌿 Chế độ Gọn: BẬT (Mở rộng tất cả)' : '📂 Đang Mở Tất Cả (Bật Chế độ Gọn)'}
        </button>
      `;
      bar.querySelector('#v47-zen-btn').onclick = () => {
        zenOn = !zenOn;
        try { localStorage.setItem(LS_ZEN, zenOn ? '1' : '0'); } catch {}
        applyZenMode(zenOn);
        renderBar();
      };
    }
    renderBar();
    setTimeout(() => applyZenMode(zenOn), 350);
  }

  // =========================================================================
  // 4. LISTENING v47: CONNECTED SPEECH & FAST-SPEECH DECODER (6 REAL PATTERNS)
  // =========================================================================
  const CONNECTED_DRILLS = [
    { id: 'cs1', rule: 'Nối phụ âm + nguyên âm (Linking)', written: 'not at all', fast: 'no-ta-tall', sent: 'It is not at all surprising that urban rent rose rapidly.', gap: 'not at all', exp: 'Âm /t/ cuối "not" và "at" nối sang nguyên âm sau khiến nghe liền như 1 từ "no-ta-tall".' },
    { id: 'cs2', rule: 'Đồng hóa âm /d/ + /t/ (Elision)', written: 'used to', fast: 'yoos-tə', sent: 'Commuters used to rely heavily on petrol motorbikes.', gap: 'used to', exp: 'Âm /d/ bị nuốt khi đứng trước /t/ nên người bản xứ đọc gọn là /ˈjuːstə/.' },
    { id: 'cs3', rule: 'Dạng yếu (Weak Form "of")', written: 'a lot of', fast: 'ə-lo-dəv', sent: 'A lot of graduates now pursue digital micro-credentials.', gap: 'a lot of', exp: '"of" đọc lướt rất nhẹ /əv/ hoặc /ə/, không đọc rõ "óp".' },
    { id: 'cs4', rule: 'Nuốt âm /t/ giữa 2 phụ âm', written: 'next week', fast: 'nex-week', sent: 'The library workshop has been moved to next week.', gap: 'next week', exp: 'Âm /t/ kẹp giữa /ks/ và /w/ thường bị nuốt mất khi nói tốc độ thi thật.' },
    { id: 'cs5', rule: 'Nối âm /r/ (Linking R)', written: 'far away', fast: 'fa-rə-way', sent: 'The new renewable plant is located far away from housing.', gap: 'far away', exp: 'Giọng Anh-Anh bình thường không đọc /r/ cuối "far", nhưng sẽ bật /r/ nối sang "away".' },
    { id: 'cs6', rule: 'Giảm âm cụm động từ', written: 'had to', fast: 'hat-tə', sent: 'Planners had to redesign the coastal flood barrier.', gap: 'had to', exp: '"had to" đọc nhanh gần như /ˈhættə/ với âm /t/ nối liền.' }
  ];

  function mountListeningV47() {
    const host = document.getElementById('tab-listening');
    if (!host || document.getElementById('v47-listen-connected')) return;
    const box = document.createElement('div');
    box.id = 'v47-listen-connected';
    box.className = 'v47-box';
    host.insertBefore(box, host.children[2] || null);

    let idx = 0;
    function render() {
      const it = CONNECTED_DRILLS[idx];
      const st = loadDone();
      const doneCnt = CONNECTED_DRILLS.filter(x => st['v47_' + x.id]).length;
      box.innerHTML = `
        <div class="v47-head">
          <div>
            <span class="v47-badge">LISTENING v47 · GIẢI MÃ NỐI ÂM &amp; NUỐT ÂM (${doneCnt}/${CONNECTED_DRILLS.length})</span>
            <h3 class="v47-h3">🎧 Vì Sao Người Bản Xứ Nói Nhanh? (Connected Speech Decoder)</h3>
            <p class="v47-sub">Nghe so sánh tốc độ chậm <strong>0.72x</strong> và tốc độ thi thật <strong>1.05x</strong> rồi gõ lại đúng cụm nối âm em nghe được.</p>
          </div>
          <div class="v47-row">
            <button type="button" class="v47-btn" id="v47-cs-prev">←</button>
            <button type="button" class="v47-btn v47-btn-pri" id="v47-cs-next">Mẫu tiếp →</button>
          </div>
        </div>
        <div class="v47-card">
          <div class="v47-row v47-space" style="margin-bottom:8px">
            <div><span class="v47-badge">${esc(it.rule)}</span> <strong style="margin-left:6px;font-family:monospace">${esc(it.written)} → "${esc(it.fast)}"</strong></div>
            <div class="v47-row">
              <button type="button" class="v47-btn" id="v47-cs-slow">🐢 0.72x Chậm</button>
              <button type="button" class="v47-btn v47-btn-gold" id="v47-cs-fast">⚡ 1.05x Tốc độ thi</button>
            </div>
          </div>
          <div style="font-family:Fraunces,Georgia,serif;font-size:15px;margin-bottom:8px">"${esc(it.sent.replace(new RegExp(it.gap, 'i'), '________'))}"</div>
          <div class="v47-row">
            <input class="v47-in" id="v47-cs-in" placeholder="Gõ cụm nối âm bị che ở trên..." style="flex:1;min-width:180px" autocomplete="off" />
            <button type="button" class="v47-btn v47-btn-ok" id="v47-cs-chk">✓ Chấm (+20 XP)</button>
          </div>
          <div id="v47-cs-fb" class="v47-fb" style="display:none"></div>
        </div>
      `;
      box.querySelector('#v47-cs-prev').onclick = () => { idx = (idx - 1 + CONNECTED_DRILLS.length) % CONNECTED_DRILLS.length; render(); };
      box.querySelector('#v47-cs-next').onclick = () => { idx = (idx + 1) % CONNECTED_DRILLS.length; render(); };
      box.querySelector('#v47-cs-slow').onclick = () => speak(it.sent, 'en-GB', 0.72);
      box.querySelector('#v47-cs-fast').onclick = () => speak(it.sent, 'en-GB', 1.05);
      const chk = (ev) => {
        const hit = norm(box.querySelector('#v47-cs-in').value) === norm(it.gap);
        const fb = box.querySelector('#v47-cs-fb');
        fb.style.display = 'block';
        if (hit) {
          const fresh = markV47('v47_' + it.id, ev);
          fb.className = 'v47-fb ok';
          fb.innerHTML = `✅ <strong>Tai bắt âm quá chuẩn!${fresh ? ' (+20 XP)' : ''}</strong> — ${esc(it.exp)}<br><em>"${esc(it.sent)}"</em>`;
        } else {
          fb.className = 'v47-fb bad';
          fb.innerHTML = `❌ Chưa khớp! Cụm chuẩn là <strong>"${esc(it.gap)}"</strong>. ${esc(it.exp)}`;
        }
      };
      box.querySelector('#v47-cs-chk').onclick = chk;
      box.querySelector('#v47-cs-in').onkeydown = (e) => { if (e.key === 'Enter') chk(e); };
    }
    render();
  }

  // =========================================================================
  // 5. READING v47: PARAPHRASE MATCH SPRINT (ADDICTIVE 2-COLUMN GAME)
  // =========================================================================
  const MATCH_BOARDS = [
    {
      id: 'mb1', name: '🌿 Môi trường',
      pairs: [
        ['reduce harmful effects', 'mitigate adverse impacts'],
        ['use up completely', 'deplete natural reserves'],
        ['cannot be reversed', 'irreversible ecological damage'],
        ['cut down forests', 'large-scale deforestation'],
        ['clean energy', 'renewable power sources']
      ]
    },
    {
      id: 'mb2', name: '🎓 Giáo dục & AI',
      pairs: [
        ['memorize mechanically', 'rely on rote learning'],
        ['study by yourself', 'foster learner autonomy'],
        ['copy others’ work', 'commit academic plagiarism'],
        ['practical job training', 'vocational education'],
        ['personalize lessons', 'adaptive learning software']
      ]
    },
    {
      id: 'mb3', name: '🧠 Sức khỏe & Đô thị',
      pairs: [
        ['sit too much', 'a sedentary lifestyle'],
        ['lack of sleep', 'chronic sleep deprivation'],
        ['ease traffic jams', 'alleviate peak-hour congestion'],
        ['mental toughness', 'psychological resilience'],
        ['older population', 'aging demographic']
      ]
    }
  ];

  function mountReadingV47() {
    const host = document.getElementById('tab-reading');
    if (!host || document.getElementById('v47-read-match')) return;
    const box = document.createElement('div');
    box.id = 'v47-read-match';
    box.className = 'v47-box';
    host.insertBefore(box, host.children[2] || null);

    let bIdx = 0, selL = null, matched = new Set(), rightOrder = [];
    function resetBoard() {
      selL = null; matched = new Set();
      rightOrder = MATCH_BOARDS[bIdx].pairs.map((p, i) => ({ i, txt: p[1] })).sort(() => Math.random() - 0.5);
    }
    resetBoard();

    function render() {
      const board = MATCH_BOARDS[bIdx];
      box.innerHTML = `
        <div class="v47-head">
          <div>
            <span class="v47-badge">READING v47 · PARAPHRASE MATCH SPRINT (${matched.size}/${board.pairs.length})</span>
            <h3 class="v47-h3">🧩 Trò Chơi Nối Cặp Paraphrase (Từ Câu Hỏi ↔ Từ Bài Đọc Band 8.0)</h3>
            <p class="v47-sub">Chạm 1 cụm bên trái (cách diễn đạt trong câu hỏi) rồi chạm đúng cụm đồng nghĩa học thuật bên phải (trong bài đọc).</p>
          </div>
          <div class="v47-row">
            ${MATCH_BOARDS.map((b, i) => `<button type="button" class="v47-tab ${i === bIdx ? 'active' : ''}" data-rmb="${i}">${b.name}</button>`).join('')}
          </div>
        </div>
        <div class="v47-card">
          <div class="v47-grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
            <div class="v47-match-col">
              <div class="v47-sub"><strong>Cột A · Trong câu hỏi</strong></div>
              ${board.pairs.map((p, i) => `<button type="button" class="v47-mitem ${matched.has(i) ? 'done' : (selL === i ? 'sel' : '')}" data-ml="${i}" ${matched.has(i) ? 'disabled' : ''}>${matched.has(i) ? '✅ ' : ''}${esc(p[0])}</button>`).join('')}
            </div>
            <div class="v47-match-col">
              <div class="v47-sub"><strong>Cột B · Paraphrase trong bài đọc</strong></div>
              ${rightOrder.map(r => `<button type="button" class="v47-mitem ${matched.has(r.i) ? 'done' : ''}" data-mr="${r.i}" ${matched.has(r.i) ? 'disabled' : ''}>${matched.has(r.i) ? '✅ ' : ''}${esc(r.txt)}</button>`).join('')}
            </div>
          </div>
          <div id="v47-rm-fb" class="v47-fb" style="display:${matched.size === board.pairs.length ? 'block' : 'none'}">
            ${matched.size === board.pairs.length ? '🏆 <strong>Hoàn hảo 5/5 cặp Paraphrase!</strong> Em chọn chủ đề tiếp theo để luyện thêm nhé!' : ''}
          </div>
        </div>
      `;
      box.querySelectorAll('[data-rmb]').forEach(b => b.onclick = () => { bIdx = Number(b.dataset.rmb); resetBoard(); render(); });
      box.querySelectorAll('[data-ml]').forEach(b => b.onclick = () => { selL = Number(b.dataset.ml); render(); });
      box.querySelectorAll('[data-mr]').forEach(b => b.onclick = (ev) => {
        if (selL === null) return;
        const rIdx = Number(b.dataset.mr);
        if (rIdx === selL) {
          matched.add(selL);
          speak(board.pairs[selL][1], 'en-GB', 0.92);
          selL = null;
          if (matched.size === board.pairs.length) markV47('v47_' + board.id, ev);
          render();
        } else {
          b.classList.add('err');
          setTimeout(() => b.classList.remove('err'), 450);
        }
      });
    }
    render();
  }

  // =========================================================================
  // 6. WRITING v47: ACADEMIC HEDGING & COHESION PRECISION LAB
  // =========================================================================
  const HEDGE_DRILLS = [
    { id: 'hd1', bad: 'Smartphones always destroy children’s concentration.', opts: ['Smartphones 100% ruin all kids forever.', 'Excessive smartphone use is likely to impair adolescents’ concentration.', 'Phones are very bad for concentration.'], ans: 1, exp: 'Giám khảo IELTS trừ điểm khẳng định tuyệt đối ("always destroy"). Dùng "is likely to impair" đạt chuẩn Band 8.0+.' },
    { id: 'hd2', bad: 'Remote work is good. It saves time. Some workers feel lonely.', opts: ['Remote work is good and saves time and lonely.', 'While remote work eliminates daily commutes, it may foster a sense of isolation among junior staff.', 'Remote work saves time, however, lonely workers exist.'], ans: 1, exp: 'Kết nối 2 ý đối lập mượt mà bằng mệnh đề nhượng bộ "While..." + hedging "may foster".' },
    { id: 'hd3', bad: 'Every government must ban all petrol cars tomorrow to fix pollution.', opts: ['Policymakers should gradually phase out petrol vehicles alongside expanding affordable public rail.', 'Governments have to kill petrol cars right now.', 'Petrol cars must be banned immediately everywhere.'], ans: 0, exp: 'Giải pháp thực tế, cân bằng ("gradually phase out... alongside expanding...") luôn đạt điểm Task Response cao hơn.' },
    { id: 'hd4', bad: 'People think money is the only thing that makes workers happy.', opts: ['Money is always the single cause of job joy.', 'Although competitive remuneration matters, non-financial factors such as autonomy also play a pivotal role.', 'Workers only want money and nothing else.'], ans: 1, exp: 'Cấu trúc "Although..., ... also play a pivotal role" giúp lập luận sắc bén và đa chiều.' }
  ];

  function mountWritingV47() {
    const host = document.getElementById('tab-writing');
    if (!host || document.getElementById('v47-write-hedge')) return;
    const box = document.createElement('div');
    box.id = 'v47-write-hedge';
    box.className = 'v47-box';
    host.insertBefore(box, host.children[3] || null);

    let idx = 0;
    function render() {
      const it = HEDGE_DRILLS[idx];
      const st = loadDone();
      const doneCnt = HEDGE_DRILLS.filter(x => st['v47_' + x.id]).length;
      box.innerHTML = `
        <div class="v47-head">
          <div>
            <span class="v47-badge">WRITING v47 · HEDGING &amp; COHESION PRECISION (${doneCnt}/${HEDGE_DRILLS.length})</span>
            <h3 class="v47-h3">⚖️ Nâng Cấp Câu Khẳng Định Tuyệt Đối Lên Văn Phong Học Thuật 8.5</h3>
            <p class="v47-sub">Chọn phương án chuẩn học thuật nhất — sau khi đúng có thể bấm <strong>📋 Chèn vào bài viết</strong> để áp dụng ngay.</p>
          </div>
          <div class="v47-row">
            <button type="button" class="v47-btn" id="v47-hd-prev">←</button>
            <button type="button" class="v47-btn v47-btn-pri" id="v47-hd-next">Câu tiếp →</button>
          </div>
        </div>
        <div class="v47-card">
          <div style="padding:8px 10px;border-radius:9px;background:rgba(220,38,38,.08);font-size:13px;margin-bottom:10px"><strong>❌ Câu Band 5.5 (khẳng định cực đoan / rời rạc):</strong> "${esc(it.bad)}"</div>
          <div style="display:flex;flex-direction:column;gap:7px">
            ${it.opts.map((o, i) => `<button type="button" class="v47-mitem" data-hdopt="${i}">${String.fromCharCode(65 + i)}. ${esc(o)}</button>`).join('')}
          </div>
          <div id="v47-hd-fb" class="v47-fb" style="display:none"></div>
        </div>
      `;
      box.querySelector('#v47-hd-prev').onclick = () => { idx = (idx - 1 + HEDGE_DRILLS.length) % HEDGE_DRILLS.length; render(); };
      box.querySelector('#v47-hd-next').onclick = () => { idx = (idx + 1) % HEDGE_DRILLS.length; render(); };
      box.querySelectorAll('[data-hdopt]').forEach(btn => {
        btn.onclick = (ev) => {
          const pick = Number(btn.dataset.hdopt);
          const fb = box.querySelector('#v47-hd-fb');
          fb.style.display = 'block';
          const bestSent = it.opts[it.ans];
          if (pick === it.ans) {
            const fresh = markV47('v47_' + it.id, ev);
            fb.className = 'v47-fb ok';
            fb.innerHTML = `✅ <strong>Chuẩn Band 8.5!${fresh ? ' (+20 XP)' : ''}</strong> — ${esc(it.exp)}<div style="margin-top:6px"><button type="button" class="v47-btn v47-btn-gold" id="v47-hd-ins">📋 Chèn câu này vào khung viết</button></div>`;
            fb.querySelector('#v47-hd-ins').onclick = () => {
              const ta = document.getElementById('writeArea');
              if (ta) { ta.value = (ta.value.trim() ? ta.value.trim() + ' ' : '') + bestSent; ta.focus(); }
            };
          } else {
            fb.className = 'v47-fb bad';
            fb.innerHTML = `❌ Chưa tối ưu! Đáp án Band 8.5 là <strong>${String.fromCharCode(65 + it.ans)}</strong>. ${esc(it.exp)}`;
          }
        };
      });
    }
    render();
  }

  // =========================================================================
  // 7. SPEAKING v47: PART 3 CURVEBALL & NATURAL DISCOURSE REFLEX
  // =========================================================================
  const REFLEX_DRILLS = [
    { id: 'rf1', q: 'Do you think artificial intelligence will replace human teachers in the future?', curve: 'Follow-up xoáy: "But isn’t AI much cheaper and available 24/7?"', markers: ['That is a nuanced question,', 'Off the top of my head,', 'Admittedly,', 'Looking at the bigger picture,'], model: 'That is a nuanced question. Admittedly, AI tutors are affordable and available around the clock, which is fantastic for drilling vocabulary. Looking at the bigger picture, however, human teachers remain irreplaceable because they inspire curiosity and provide emotional mentorship.' },
    { id: 'rf2', q: 'Should cities charge drivers a fee to enter downtown areas during rush hour?', curve: 'Follow-up xoáy: "Wouldn’t that be unfair to low-income commuters?"', markers: ['To be completely honest,', 'On the one hand,', 'Having said that,', 'In the long run,'], model: 'To be completely honest, congestion fees can feel harsh at first. Having said that, if municipal authorities reinvest that revenue directly into punctual electric buses and lower fares, low-income commuters actually save money and time in the long run.' },
    { id: 'rf3', q: 'Why do many young adults struggle to maintain healthy sleep habits nowadays?', curve: 'Follow-up xoáy: "Do you think schools or parents are more responsible?"', markers: ['From my perspective,', 'A major culprit is', 'On top of that,', 'Ultimately,'], model: 'From my perspective, a major culprit is late-night doomscrolling fueled by short-form video algorithms. On top of that, academic pressure keeps students glued to screens past midnight. Ultimately, both parents and schools need to model healthier digital boundaries.' }
  ];

  function mountSpeakingV47() {
    const host = document.getElementById('tab-speaking');
    if (!host || document.getElementById('v47-speak-reflex')) return;
    const box = document.createElement('div');
    box.id = 'v47-speak-reflex';
    box.className = 'v47-box';
    host.insertBefore(box, host.children[3] || null);

    let idx = 0, showCurve = false, showModel = false;
    function render() {
      const it = REFLEX_DRILLS[idx];
      box.innerHTML = `
        <div class="v47-head">
          <div>
            <span class="v47-badge">SPEAKING v47 · PHẢN XẠ HỎI XOÁY PART 3 (BAND 8.0+)</span>
            <h3 class="v47-h3">💬 Luyện Phản Xạ Câu Hỏi Xoáy &amp; Từ Dẫn Tự Nhiên (Discourse Markers)</h3>
            <p class="v47-sub">Tập trả lời câu hỏi chính, sau đó bật <strong>⚡ Câu hỏi xoáy</strong> để rèn bản lĩnh phòng thi thật không bị đứng hình.</p>
          </div>
          <div class="v47-row">
            <button type="button" class="v47-btn" id="v47-rf-prev">←</button>
            <button type="button" class="v47-btn v47-btn-pri" id="v47-rf-next">Chủ đề tiếp →</button>
          </div>
        </div>
        <div class="v47-card">
          <div class="v47-row v47-space" style="margin-bottom:6px">
            <strong style="font-family:Fraunces,Georgia,serif;font-size:15.5px">👨‍🏫 Examiner: "${esc(it.q)}"</strong>
            <button type="button" class="v47-btn" id="v47-rf-hearq">🔊 Nghe giám khảo</button>
          </div>
          <div class="v47-row" style="margin-bottom:8px">
            <span class="v47-sub">Cụm mở lời tự nhiên (bấm nghe):</span>
            ${it.markers.map(m => `<button type="button" class="v47-btn" data-rfm="${esc(m)}" style="padding:4px 9px;font-size:11.5px">🔊 ${esc(m)}</button>`).join('')}
          </div>
          <div class="v47-row" style="margin-bottom:8px">
            <button type="button" class="v47-btn v47-btn-gold" id="v47-rf-curve">⚡ Bật câu hỏi xoáy (Curveball)</button>
            <button type="button" class="v47-btn v47-btn-ok" id="v47-rf-model">👁 Xem &amp; Nghe mẫu Band 8.5 (+20 XP)</button>
          </div>
          ${showCurve ? `<div class="v47-fb" style="border-color:#D99426;background:var(--v47-gold-soft)"><strong>🔥 ${esc(it.curve)}</strong></div>` : ''}
          ${showModel ? `<div class="v47-fb ok"><strong>Mẫu Band 8.5:</strong> <em>"${esc(it.model)}"</em></div>` : ''}
        </div>
      `;
      box.querySelector('#v47-rf-prev').onclick = () => { idx = (idx - 1 + REFLEX_DRILLS.length) % REFLEX_DRILLS.length; showCurve = false; showModel = false; render(); };
      box.querySelector('#v47-rf-next').onclick = () => { idx = (idx + 1) % REFLEX_DRILLS.length; showCurve = false; showModel = false; render(); };
      box.querySelector('#v47-rf-hearq').onclick = () => speak(it.q, 'en-GB', 0.92);
      box.querySelectorAll('[data-rfm]').forEach(b => b.onclick = () => speak(b.dataset.rfm, 'en-GB', 0.9));
      box.querySelector('#v47-rf-curve').onclick = () => { showCurve = true; render(); speak(it.curve.replace(/^Follow-up xoáy:\s*/i, ''), 'en-GB', 0.94); };
      box.querySelector('#v47-rf-model').onclick = (ev) => { showModel = true; markV47('v47_' + it.id, ev); render(); speak(it.model, 'en-GB', 0.9); };
    }
    render();
  }

  function bootV47() {
    mountWisdomBanner();
    mountCuriositySpark();
    mountListeningV47();
    mountReadingV47();
    mountWritingV47();
    mountSpeakingV47();
    mountZenToggleBar();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootV47);
  else bootV47();
})();
