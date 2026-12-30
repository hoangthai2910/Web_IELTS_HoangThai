/* LexiBand 8.0 Pro — Upgrade v44: Learned from Top IELTS & Language Platforms (2026) */
(() => {
  'use strict';

  const LS_V44 = 'lexiband_v44_done';
  const loadJson = (k, fb) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? fb : v; } catch { return fb; } };
  const saveJson = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const norm = (s) => String(s || '').trim().toLowerCase().replace(/[^a-z0-9\s.-]/g, '').replace(/\s+/g, ' ');

  function markV44(id) {
    const st = loadJson(LS_V44, {});
    if (!st[id]) {
      st[id] = Date.now();
      saveJson(LS_V44, st);
      if (typeof window.addXp === 'function') window.addXp(20, true);
      return true;
    }
    return false;
  }

  function speak(text, lang = 'en-GB', rate = 0.92, onEnd) {
    if (!text) { if (onEnd) onEnd(); return; }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text).trim());
      u.lang = lang; u.rate = rate;
      if (onEnd) u.onend = onEnd;
      window.speechSynthesis.speak(u);
    } else if (onEnd) {
      onEnd();
    }
  }

  function goTab(tabId, scrollId) {
    const btn = document.querySelector(`[data-tab="${tabId}"]`);
    if (btn) btn.click();
    if (scrollId) {
      setTimeout(() => {
        const el = document.getElementById(scrollId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }

  // =========================================================================
  // 1. DASHBOARD: ADAPTIVE WEAKNESS ANALYTICS & FSRS RETENTION RADAR
  //    (Inspired by IELTS Test Pro + IELTS Ai Pro + Anki FSRS)
  // =========================================================================
  function mountDashboardAnalytics() {
    const host = document.getElementById('tab-dashboard');
    if (!host || document.getElementById('v44-analytics')) return;
    const box = document.createElement('div');
    box.id = 'v44-analytics';
    box.className = 'v44-panel';
    host.insertBefore(box, host.children[1] || host.firstChild);

    function render() {
      const mainSt = loadJson('lexiband_75_v2', {});
      const v43 = loadJson('lexiband_v43_progress', {});
      const v44 = loadJson(LS_V44, {});
      const errs = loadJson('lexiband_v42_errors', []);

      const srsEntries = Object.values(mainSt.srs || {});
      const now = Date.now();
      const dueCnt = srsEntries.filter(r => r && Number(r.due) <= now).length;
      const stableCnt = srsEntries.filter(r => r && Number(r.interval || 0) >= 7).length;
      const retentionPct = srsEntries.length ? Math.round(((srsEntries.length - dueCnt) / srsEntries.length) * 100) : 100;

      const countPrefix = (obj, pre) => Object.keys(obj).filter(k => k.startsWith(pre)).length;
      const stats = [
        { key: 'pos', name: '🔤 Từ loại (POS)', done: countPrefix(v43, 'v43_pf') + countPrefix(v43, 'v43_ps'), total: 32, tab: 'vocab', scroll: 'v43-pos-studio' },
        { key: 'listen', name: '🎧 Listening (Bẫy & Nhịp thi)', done: countPrefix(v43, 'v43_lt') + countPrefix(v44, 'v44_lp'), total: 9, tab: 'listening', scroll: 'v44-listen-pacing' },
        { key: 'read', name: '📖 Reading (T/F/NG & Scan)', done: countPrefix(v43, 'v43_rt') + countPrefix(v44, 'v44_rs'), total: 10, tab: 'reading', scroll: 'v44-read-scan' },
        { key: 'write', name: '✍️ Writing (Nâng câu 8.5)', done: countPrefix(v43, 'v43_wr'), total: 5, tab: 'writing', scroll: 'v43-write-studio' },
        { key: 'speak', name: '🎤 Speaking (Trọng âm & Cụm)', done: countPrefix(v43, 'v43_sp') + countPrefix(v44, 'v44_ss'), total: 12, tab: 'speaking', scroll: 'v44-speak-stress' }
      ];

      // Pick lowest completion ratio as the #1 adaptive next step
      const weakest = stats.slice().sort((a, b) => (a.done / a.total) - (b.done / b.total))[0];
      const openErrs = errs.filter(e => !e.done).length;

      box.innerHTML = `
        <div class="v44-top">
          <div>
            <span class="v44-tag">HỌC HỎI WEB LỚN v44 · ANKI FSRS × IELTS TEST PRO ANALYTICS</span>
            <h3 class="v44-h3">🧭 Radar Điểm Yếu &amp; Dự Báo Độ Nhớ (Adaptive Next-Step)</h3>
            <p class="v44-sub">Không chỉ ghi lại điểm — hệ thống tự tìm đúng mảng yếu nhất để đề xuất <strong>1 bài học ưu tiên ngay lúc này</strong>.</p>
          </div>
          <button type="button" class="v44-btn v44-btn-pri" id="v44-next-act">⚡ Luyện ngay: ${esc(weakest.name)} →</button>
        </div>
        <div class="v44-grid" style="margin-bottom:10px">
          <div class="v44-card">
            <div class="v44-sub">Tỷ lệ giữ trí nhớ (FSRS Est.)</div>
            <div class="v44-kpi">${retentionPct}%</div>
            <div class="v44-sub">${stableCnt} từ nhớ bền · ${dueCnt} từ đến hạn</div>
          </div>
          <div class="v44-card">
            <div class="v44-sub">Lỗi sai chưa khắc phục</div>
            <div class="v44-kpi">${openErrs}</div>
            <div class="v44-sub">Từ Sổ tay lỗi sai v42</div>
          </div>
          <div class="v44-card">
            <div class="v44-sub">Mảng cần đẩy mạnh nhất</div>
            <div class="v44-kpi" style="font-size:1rem;margin-top:6px">${esc(weakest.name)}</div>
            <div class="v44-sub">Hoàn thành ${weakest.done}/${weakest.total} bài</div>
          </div>
        </div>
        <div class="v44-grid">
          ${stats.map(s => {
            const pct = Math.round((s.done / s.total) * 100);
            return `
              <div class="v44-card" style="cursor:pointer" data-v44-jump="${s.tab}|${s.scroll}">
                <div class="v44-row v44-space"><strong style="font-size:12px">${esc(s.name)}</strong><span class="v44-sub" style="font-family:monospace">${pct}%</span></div>
                <div class="v44-bar"><div style="width:${pct}%"></div></div>
              </div>`;
          }).join('')}
        </div>
      `;

      box.querySelector('#v44-next-act').onclick = () => goTab(weakest.tab, weakest.scroll);
      box.querySelectorAll('[data-v44-jump]').forEach(el => {
        el.onclick = () => {
          const [t, sc] = el.dataset.v44Jump.split('|');
          goTab(t, sc);
        };
      });
    }
    render();
    window.addEventListener('v40:tab-changed', (e) => { if (!e.detail || e.detail.tab === 'dashboard') render(); });
  }

  // =========================================================================
  // 2. READING: BRITISH COUNCIL MICRO-SKILLS — 30-SECOND SKIM & SCAN TRAINER
  // =========================================================================
  const SCAN_DRILLS = [
    {
      id: 'rs1', skill: 'Scanning Số liệu (30s)',
      q: 'Tìm nhanh: Dự án rừng ngập mặn tại vùng đồng bằng đã cắt giảm chiều cao sóng bão khoảng bao nhiêu phần trăm?',
      ans: ['60', '60%', 'sixty'],
      text: 'Coastal engineers across Southeast Asia have studied natural flood defenses since 2014. While concrete seawalls cost up to $4 million per kilometre and require heavy maintenance after typhoons, empirical field measurements demonstrate that a 100-metre belt of dense mangrove trees reduces cyclone wave heights by roughly 60 percent. In addition, the muddy root zones act as nurseries for juvenile crabs and fish, boosting local catches by 35 percent within five years.',
      tip: 'Kỹ thuật Scan: Mắt lướt tìm con số & ký hiệu % gắn với "wave heights" — bỏ qua $4 million và 35% (thông tin nhiễu).'
    },
    {
      id: 'rs2', skill: 'Scanning Tên riêng & Năm (30s)',
      q: 'Tìm nhanh: Thành phố nào được nhắc tới đã thử nghiệm hệ thống đèn đường cảm biến từ năm 2019?',
      ans: ['copenhagen'],
      text: 'Smart urban lighting is rapidly replacing sodium streetlamps across Europe. Oslo invested heavily in electric ferries in 2017, whereas Copenhagen piloted adaptive motion-sensor streetlights in 2019 that dim automatically when roads are empty. Planners in Amsterdam later adopted a similar model in 2022, reporting a 42 percent drop in municipal electricity bills.',
      tip: 'Kỹ thuật Scan: Khóa mắt vào chữ viết hoa (tên thành phố) đứng ngay cạnh mốc năm "2019" → Copenhagen.'
    },
    {
      id: 'rs3', skill: 'Skimming Ý chính (30s)',
      q: 'Đọc lướt câu đầu & câu cuối: Từ khóa 1 chữ chỉ nguyên nhân chính khiến nhiều nhân viên trẻ khó hòa nhập khi làm việc từ xa hoàn toàn là gì? (gợi ý: bắt đầu bằng chữ "m")',
      ans: ['mentorship'],
      text: 'Full-time remote work offers undeniable convenience by removing daily commutes and allowing flexible childcare. However, recent workplace surveys reveal a hidden drawback for recent university graduates entering their first jobs. Without sitting beside experienced teammates, junior staff miss casual feedback, spontaneous troubleshooting, and daily observation. Consequently, human-resource scholars warn that losing informal mentorship slows early career progression.',
      tip: 'Kỹ thuật Skim (British Council): Đọc câu chuyển ý "However" và câu kết "Consequently" để bắt ngay từ khóa lõi "mentorship".'
    },
    {
      id: 'rs4', skill: 'Signposting Tương phản (30s)',
      q: 'Tìm nhanh sau từ chỉ hướng "Conversely": Loại năng lượng nào được nhắc tới là có chi phí lắp đặt ban đầu cao nhưng ổn định quanh năm?',
      ans: ['geothermal', 'geothermal energy'],
      text: 'Solar panels and offshore wind turbines have fallen sharply in price over the past decade, yet their daily output still fluctuates with cloud cover and wind speed. Conversely, geothermal energy requires high upfront drilling investment but delivers steady, weather-independent heating and electricity 24 hours a day throughout the year.',
      tip: 'Kỹ thuật Signposting: Bám đúng từ nối tương phản "Conversely," để nhảy thẳng tới đáp án "geothermal".'
    }
  ];

  function mountReadingMicroSkills() {
    const host = document.getElementById('tab-reading');
    if (!host || document.getElementById('v44-read-scan')) return;
    const box = document.createElement('div');
    box.id = 'v44-read-scan';
    box.className = 'v44-panel';
    host.appendChild(box);

    let idx = 0, timer = null, sec = 30;
    const stopT = () => { if (timer) { clearInterval(timer); timer = null; } };

    function render() {
      stopT(); sec = 30;
      const it = SCAN_DRILLS[idx];
      const st = loadJson(LS_V44, {});
      const doneCnt = SCAN_DRILLS.filter(x => st['v44_' + x.id]).length;
      box.innerHTML = `
        <div class="v44-top">
          <div>
            <span class="v44-tag">BRITISH COUNCIL MICRO-SKILLS v44 · SKIM &amp; SCAN 30s (${doneCnt}/${SCAN_DRILLS.length})</span>
            <h3 class="v44-h3">⚡ Luyện Tốc Độ Skimming, Scanning &amp; Signposting (30 Giây)</h3>
            <p class="v44-sub">Rèn phản xạ quét số liệu, tên riêng và từ chỉ hướng (<em>However, Conversely, Consequently</em>) không cần dịch cả đoạn.</p>
          </div>
          <div class="v44-row">
            <span class="v44-phase" id="v44-rs-clock">⏱ 30s</span>
            <button type="button" class="v44-btn v44-btn-gold" id="v44-rs-start">▶ Bấm giờ 30s</button>
            <button type="button" class="v44-btn" id="v44-rs-next">Bài tiếp →</button>
          </div>
        </div>
        <div class="v44-card">
          <div style="font-weight:700;font-size:13.5px;margin-bottom:8px">${esc(it.skill)} — ${esc(it.q)}</div>
          <p id="v44-rs-txt" style="font-family:Fraunces,Georgia,serif;font-size:14.5px;line-height:1.75;padding:10px;border-radius:10px;background:var(--surface-card,#fff);margin-bottom:10px">${esc(it.text)}</p>
          <div class="v44-row">
            <input class="v44-in" id="v44-rs-in" placeholder="Gõ thật nhanh đáp án tìm được..." style="flex:1;min-width:190px" autocomplete="off" />
            <button type="button" class="v44-btn v44-btn-ok" id="v44-rs-chk">✓ Chốt đáp án (+20 XP)</button>
          </div>
          <div id="v44-rs-fb" class="v44-fb" style="display:none"></div>
        </div>
      `;
      box.querySelector('#v44-rs-start').onclick = () => {
        stopT(); sec = 30;
        const clk = box.querySelector('#v44-rs-clock');
        clk.classList.add('active');
        clk.textContent = '⏱ 30s';
        box.querySelector('#v44-rs-in').focus();
        timer = setInterval(() => {
          sec--;
          clk.textContent = `⏱ ${sec}s`;
          if (sec <= 0) {
            stopT();
            clk.textContent = '⏰ Hết 30s!';
          }
        }, 1000);
      };
      box.querySelector('#v44-rs-next').onclick = () => { idx = (idx + 1) % SCAN_DRILLS.length; render(); };
      const check = () => {
        stopT();
        const val = norm(box.querySelector('#v44-rs-in').value);
        const hit = it.ans.some(a => norm(a) === val);
        const fb = box.querySelector('#v44-rs-fb');
        fb.style.display = 'block';
        if (hit) {
          const fresh = markV44('v44_' + it.id);
          fb.className = 'v44-fb ok';
          fb.innerHTML = `✅ <strong>Quét cực chuẩn (${30 - sec}s)!${fresh ? ' (+20 XP)' : ''}</strong> — ${esc(it.tip)}`;
        } else {
          fb.className = 'v44-fb bad';
          fb.innerHTML = `❌ Chưa khớp! Đáp án: <strong>${esc(it.ans[0])}</strong>. ${esc(it.tip)}`;
        }
      };
      box.querySelector('#v44-rs-chk').onclick = check;
      box.querySelector('#v44-rs-in').onkeydown = (e) => { if (e.key === 'Enter') check(); };
    }
    render();
  }

  // =========================================================================
  // 3. LISTENING: CAMBRIDGE / PREPAREBUDDY REAL-EXAM NARRATOR PACING SIMULATOR
  //    (15s Pre-Read Question Pause -> Narrator Audio -> 10s Check Pause)
  // =========================================================================
  const PACING_SETS = [
    {
      id: 'lp1', title: 'Part 1: Đặt phòng Học nhóm Thư viện',
      intro: 'You will hear a student booking a study room at the university library. First, you have fifteen seconds to look at questions one and two.',
      audio: 'Librarian: Central Library desk, how can I help? Student: Hi, I need a quiet room for four people on Friday morning. Librarian: Let me see. Room 204 is booked, so I will put you in Room 312 on the third floor. Please bring your student ID card to collect the key at nine fifteen.',
      qs: [
        { label: '1. Assigned room number:', ans: ['312', 'room 312'] },
        { label: '2. Key pickup time:', ans: ['9:15', '9.15', 'nine fifteen'] }
      ]
    },
    {
      id: 'lp2', title: 'Part 2: Thông báo Chuyến đi Thực địa',
      intro: 'You will hear a coordinator giving instructions for a coastal field trip. First, you have fifteen seconds to look at questions one and two.',
      audio: 'Good morning everyone. Our coach departs from the South Car Park at seven forty-five sharp, not eight o clock as printed on the old leaflet. Make sure you pack waterproof boots because the estuary path gets muddy after high tide.',
      qs: [
        { label: '1. Exact coach departure time:', ans: ['7:45', '7.45', 'seven forty-five'] },
        { label: '2. Required footwear: waterproof', ans: ['boots'] }
      ]
    },
    {
      id: 'lp3', title: 'Part 4: Bài giảng Ngắn về Vi nhựa',
      intro: 'You will hear part of an environmental science lecture on microplastics. First, you have fifteen seconds to read questions one and two.',
      audio: 'Recent marine surveys reveal that synthetic clothing fibres released during household laundry account for roughly thirty-five percent of microplastics along coastlines. Engineers are now testing mesh filters inside washing machines to capture these fibres before wastewater reaches rivers.',
      qs: [
        { label: '1. Percentage from synthetic laundry (%):', ans: ['35', 'thirty-five'] },
        { label: '2. Device tested inside washing machines: mesh', ans: ['filters'] }
      ]
    }
  ];

  function mountListeningPacing() {
    const host = document.getElementById('tab-listening');
    if (!host || document.getElementById('v44-listen-pacing')) return;
    const box = document.createElement('div');
    box.id = 'v44-listen-pacing';
    box.className = 'v44-panel';
    host.appendChild(box);

    let idx = 0, timer = null;
    const stopAll = () => {
      if (timer) { clearInterval(timer); timer = null; }
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };

    function render() {
      stopAll();
      const s = PACING_SETS[idx];
      const st = loadJson(LS_V44, {});
      const doneCnt = PACING_SETS.filter(x => st['v44_' + x.id]).length;
      box.innerHTML = `
        <div class="v44-top">
          <div>
            <span class="v44-tag">CAMBRIDGE / PREPAREBUDDY PACING v44 (${doneCnt}/${PACING_SETS.length})</span>
            <h3 class="v44-h3">🎙️ Mô Phỏng Nhịp Phòng Thi Thật (Đọc trước 15s → Nghe băng → Soát 10s)</h3>
            <p class="v44-sub">Tập thói quen vàng của thí sinh Band 8.0: đọc câu hỏi và đoán loại từ cần điền <strong>trong 15 giây chờ trước khi băng chạy</strong>.</p>
          </div>
          <div class="v44-row">
            <button type="button" class="v44-btn v44-btn-pri" id="v44-lp-run">▶ Chạy đúng nhịp thi thật</button>
            <button type="button" class="v44-btn" id="v44-lp-stop">⏹ Dừng</button>
            <button type="button" class="v44-btn" id="v44-lp-next">Đề tiếp →</button>
          </div>
        </div>
        <div class="v44-card">
          <div class="v44-row v44-space" style="margin-bottom:10px">
            <strong>${esc(s.title)}</strong>
            <span class="v44-phase" id="v44-lp-phase">Sẵn sàng · Bấm Chạy để bắt đầu</span>
          </div>
          <div class="v44-grid" style="margin-bottom:10px">
            ${s.qs.map((q, qi) => `
              <div>
                <label class="v44-sub"><strong>${esc(q.label)}</strong></label>
                <input class="v44-in" data-lpq="${qi}" placeholder="Gõ đáp án khi đang nghe..." autocomplete="off" />
              </div>`).join('')}
          </div>
          <div class="v44-row v44-space">
            <span class="v44-sub">Mẹo: Gõ thẳng vào ô ngay khi băng đọc tới ý đó (giống thi máy tính).</span>
            <button type="button" class="v44-btn v44-btn-ok" id="v44-lp-chk">✓ Chấm điểm (+20 XP)</button>
          </div>
          <div id="v44-lp-fb" class="v44-fb" style="display:none"></div>
        </div>
      `;

      const phaseEl = box.querySelector('#v44-lp-phase');
      box.querySelector('#v44-lp-stop').onclick = () => { stopAll(); phaseEl.classList.remove('active'); phaseEl.textContent = 'Đã dừng'; };
      box.querySelector('#v44-lp-next').onclick = () => { idx = (idx + 1) % PACING_SETS.length; render(); };

      box.querySelector('#v44-lp-run').onclick = () => {
        stopAll();
        phaseEl.classList.add('active');
        phaseEl.textContent = '📢 Narrator Intro...';
        speak(s.intro, 'en-GB', 0.94, () => {
          let pre = 15;
          phaseEl.textContent = `👀 Đọc trước câu hỏi & đoán từ: ${pre}s`;
          timer = setInterval(() => {
            pre--;
            phaseEl.textContent = `👀 Đọc trước câu hỏi & đoán từ: ${pre}s`;
            if (pre <= 0) {
              clearInterval(timer); timer = null;
              phaseEl.textContent = '🎧 Đang phát băng thi thật...';
              speak(s.audio, 'en-GB', 0.92, () => {
                let chk = 10;
                phaseEl.textContent = `🔎 Soát chính tả & số nhiều: ${chk}s`;
                timer = setInterval(() => {
                  chk--;
                  phaseEl.textContent = `🔎 Soát chính tả & số nhiều: ${chk}s`;
                  if (chk <= 0) {
                    clearInterval(timer); timer = null;
                    phaseEl.textContent = '✅ Hết giờ — Bấm Chấm điểm!';
                  }
                }, 1000);
              });
            }
          }, 1000);
        });
      };

      box.querySelector('#v44-lp-chk').onclick = () => {
        stopAll();
        let ok = 0;
        const details = s.qs.map((q, qi) => {
          const inp = box.querySelector(`[data-lpq="${qi}"]`);
          const hit = q.ans.some(a => norm(a) === norm(inp.value));
          if (hit) ok++;
          return `${hit ? '✅' : '❌'} Câu ${qi + 1}: Đáp án chuẩn <strong>${esc(q.ans[0])}</strong>`;
        });
        const fb = box.querySelector('#v44-lp-fb');
        fb.style.display = 'block';
        const fresh = ok === s.qs.length ? markV44('v44_' + s.id) : false;
        fb.className = ok === s.qs.length ? 'v44-fb ok' : 'v44-fb bad';
        fb.innerHTML = `<strong>Kết quả: ${ok}/${s.qs.length}${fresh ? ' (+20 XP!)' : ''}</strong><br>${details.join(' · ')}`;
      };
    }
    render();
  }

  // =========================================================================
  // 4. SPEAKING: ELSA-INSPIRED SENTENCE STRESS & CHUNKING TRAINER (6 SENTENCES)
  // =========================================================================
  const STRESS_DRILLS = [
    { id: 'ss1', words: ['PUBLIC', 'TRANSPORT', '|', 'SIGNIFICANTLY', 'REDUCES', 'TRAFFIC', 'CONGESTION.'], strong: ['PUBLIC', 'TRANSPORT', 'SIGNIFICANTLY', 'REDUCES', 'TRAFFIC', 'CONGESTION.'], raw: 'Public transport significantly reduces traffic congestion.', tip: 'Nhấn mạnh các từ mang nghĩa (danh từ, động từ chính, trạng từ), lướt nhẹ từ chức năng.' },
    { id: 'ss2', words: ['to', 'be', 'HONEST,', '|', 'I', 'PREFER', 'STUDYING', 'EARLY', 'in', 'the', 'MORNING.'], strong: ['HONEST,', 'PREFER', 'STUDYING', 'EARLY', 'MORNING.'], raw: 'To be honest, I prefer studying early in the morning.', tip: 'Ngắt nghỉ ngắn ở dấu phẩy sau "To be honest" và nhấn vào 4 từ khóa chính.' },
    { id: 'ss3', words: ['ALTHOUGH', 'REMOTE', 'WORK', 'SAVES', 'TIME,', '|', 'SOME', 'GRADUATES', 'FEEL', 'ISOLATED.'], strong: ['ALTHOUGH', 'REMOTE', 'WORK', 'SAVES', 'TIME,', 'GRADUATES', 'FEEL', 'ISOLATED.'], raw: 'Although remote work saves time, some graduates feel isolated.', tip: 'Nhấn nhẹ nhịp tương phản ở "Although" và giữ tông giọng tự nhiên khi sang vế hai.' },
    { id: 'ss4', words: ['INVESTING', 'in', 'RENEWABLE', 'ENERGY', '|', 'CREATES', 'SUSTAINABLE', 'LOCAL', 'JOBS.'], strong: ['INVESTING', 'RENEWABLE', 'ENERGY', 'CREATES', 'SUSTAINABLE', 'LOCAL', 'JOBS.'], raw: 'Investing in renewable energy creates sustainable local jobs.', tip: 'Lướt nhanh giới từ "in" để câu có nhịp điệu (rhythm) tự nhiên như người bản xứ.' },
    { id: 'ss5', words: ['ON', 'the', 'FLIP', 'SIDE,', '|', 'EXCESSIVE', 'SCREEN', 'TIME', 'HARMS', 'SLEEP', 'QUALITY.'], strong: ['FLIP', 'SIDE,', 'EXCESSIVE', 'SCREEN', 'TIME', 'HARMS', 'SLEEP', 'QUALITY.'], raw: 'On the flip side, excessive screen time harms sleep quality.', tip: 'Cụm chuyển ý "On the flip side" nhấn vào FLIP SIDE, sau đó ngắt nhịp 0.4 giây.' },
    { id: 'ss6', words: ['IN', 'the', 'LONG', 'RUN,', '|', 'PREVENTIVE', 'HEALTHCARE', 'SAVES', 'PUBLIC', 'FUNDS.'], strong: ['LONG', 'RUN,', 'PREVENTIVE', 'HEALTHCARE', 'SAVES', 'PUBLIC', 'FUNDS.'], raw: 'In the long run, preventive healthcare saves public funds.', tip: 'Bật rõ âm cuối /s/ ở "saves" và "funds" để không bị trừ điểm Pronunciation.' }
  ];

  function mountSpeakingStress() {
    const host = document.getElementById('tab-speaking');
    if (!host || document.getElementById('v44-speak-stress')) return;
    const box = document.createElement('div');
    box.id = 'v44-speak-stress';
    box.className = 'v44-panel';
    host.appendChild(box);

    let idx = 0, showKey = false;
    let picked = new Set();

    function render() {
      const it = STRESS_DRILLS[idx];
      const st = loadJson(LS_V44, {});
      const doneCnt = STRESS_DRILLS.filter(x => st['v44_' + x.id]).length;
      const strongSet = new Set(it.strong.map(x => x.toLowerCase()));

      box.innerHTML = `
        <div class="v44-top">
          <div>
            <span class="v44-tag">ELSA PRONUNCIATION STYLE v44 · SENTENCE STRESS &amp; CHUNKING (${doneCnt}/${STRESS_DRILLS.length})</span>
            <h3 class="v44-h3">🎵 Luyện Trọng Âm Câu &amp; Ngắt Nhịp (Pronunciation Band 7.5–8.5)</h3>
            <p class="v44-sub">Chạm chọn các <strong>từ khóa cần nhấn trọng âm (Content Words)</strong> trước dấu ngắt nhịp <span class="v44-pause">|</span>, rồi nghe mẫu và đọc nhại theo.</p>
          </div>
          <div class="v44-row">
            <button type="button" class="v44-btn v44-btn-pri" id="v44-ss-play">🔊 Nghe nhịp chuẩn</button>
            <button type="button" class="v44-btn" id="v44-ss-slow">🐢 0.78x</button>
            <button type="button" class="v44-btn" id="v44-ss-next">Câu tiếp →</button>
          </div>
        </div>
        <div class="v44-card">
          <div style="font-size:16px;line-height:2.1;margin-bottom:10px">
            ${it.words.map((w, wi) => {
              if (w === '|') return `<span class="v44-pause" title="Ngắt nhịp thở nhẹ">|</span>`;
              const low = w.toLowerCase();
              let cls = 'v44-stress-w';
              if (showKey) {
                if (strongSet.has(low) && picked.has(wi)) cls += ' hit strong';
                else if (strongSet.has(low)) cls += ' strong';
                else if (picked.has(wi)) cls += ' miss';
              } else if (picked.has(wi)) {
                cls += ' picked';
              }
              return `<span class="${cls}" data-ssw="${wi}">${esc(showKey ? w : w.toLowerCase())}</span>`;
            }).join(' ')}
          </div>
          <div class="v44-row v44-space">
            <span class="v44-sub">💡 ${esc(it.tip)}</span>
            <button type="button" class="v44-btn v44-btn-ok" id="v44-ss-chk">✓ Kiểm tra trọng âm (+20 XP)</button>
          </div>
          <div id="v44-ss-fb" class="v44-fb" style="display:${showKey ? 'block' : 'none'}"></div>
        </div>
      `;

      box.querySelector('#v44-ss-play').onclick = () => speak(it.raw, 'en-GB', 0.92);
      box.querySelector('#v44-ss-slow').onclick = () => speak(it.raw, 'en-GB', 0.78);
      box.querySelector('#v44-ss-next').onclick = () => { idx = (idx + 1) % STRESS_DRILLS.length; showKey = false; picked = new Set(); render(); };
      box.querySelectorAll('[data-ssw]').forEach(el => {
        el.onclick = () => {
          if (showKey) return;
          const wi = Number(el.dataset.ssw);
          if (picked.has(wi)) picked.delete(wi); else picked.add(wi);
          render();
        };
      });
      box.querySelector('#v44-ss-chk').onclick = () => {
        showKey = true;
        let hits = 0;
        it.words.forEach((w, wi) => { if (w !== '|' && strongSet.has(w.toLowerCase()) && picked.has(wi)) hits++; });
        const fresh = hits >= Math.ceil(it.strong.length * 0.6) ? markV44('v44_' + it.id) : false;
        render();
        const fb = box.querySelector('#v44-ss-fb');
        if (fb) {
          fb.style.display = 'block';
          fb.className = hits >= Math.ceil(it.strong.length * 0.6) ? 'v44-fb ok' : 'v44-fb';
          fb.innerHTML = `🎯 Em bắt đúng <strong>${hits}/${it.strong.length}</strong> từ mang trọng âm chính${fresh ? ' (+20 XP!)' : ''}. Các từ IN HOA tô vàng là từ cần nhấn mạnh &amp; kéo dài hơn khi nói.`;
        }
        speak(it.raw, 'en-GB', 0.9);
      };
    }
    render();
  }

  function bootV44() {
    mountDashboardAnalytics();
    mountReadingMicroSkills();
    mountListeningPacing();
    mountSpeakingStress();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootV44);
  else bootV44();
})();
