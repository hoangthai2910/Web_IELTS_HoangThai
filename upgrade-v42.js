(() => {
  'use strict';

  const LS_ERRORS = 'lexiband_v42_errors';
  const LS_TARGET = 'lexiband_v42_target';
  const LS_SPRINT = 'lexiband_v42_sprint_best';
  const LS_STREAK = 'lexiband_v42_streak';

  const loadJson = (k, fb) => {
    try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? fb : v; } catch { return fb; }
  };
  const saveJson = (k, v) => {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
  };
  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function speak(text, accent = 'en-GB', rate = 0.92) {
    if (!text) return;
    if (typeof window.speakText === 'function') {
      try { window.speakText(String(text).trim(), accent, rate); return; } catch {}
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text).trim());
      u.lang = accent;
      u.rate = rate;
      window.speechSynthesis.speak(u);
    }
  }

  function roundIelts(x) {
    const f = x - Math.floor(x);
    return f >= 0.75 ? Math.floor(x) + 1 : (f >= 0.25 ? Math.floor(x) + 0.5 : Math.floor(x));
  }

  // --- DATA FOR MODULE 2 (SPRINT) & MODULE 4 (PHRASE VAULT) ---
  const SPRINT_POOL = [
    { en: 'mitigate climate change', vi: 'giảm nhẹ biến đổi khí hậu' },
    { en: 'exacerbate traffic congestion', vi: 'làm trầm trọng ùn tắc giao thông' },
    { en: 'foster critical thinking', vi: 'nuôi dưỡng tư duy phản biện' },
    { en: 'detrimental to mental health', vi: 'có hại cho sức khỏe tinh thần' },
    { en: 'allocate public funds', vi: 'phân bổ ngân sách công' },
    { en: 'a sedentary lifestyle', vi: 'lối sống ít vận động' },
    { en: 'empirical evidence suggests', vi: 'bằng chứng thực nghiệm cho thấy' },
    { en: 'strengthen social cohesion', vi: 'củng cố sự gắn kết xã hội' },
    { en: 'render skills obsolete', vi: 'khiến kỹ năng trở nên lỗi thời' },
    { en: 'preserve cultural heritage', vi: 'bảo tồn di sản văn hóa' },
    { en: 'combat online misinformation', vi: 'chống thông tin sai lệch trực tuyến' },
    { en: 'narrow the attainment gap', vi: 'thu hẹp khoảng cách thành tích' },
    { en: 'sustainable energy sources', vi: 'nguồn năng lượng bền vững' },
    { en: 'psychological resilience', vi: 'khả năng phục hồi tâm lý' },
    { en: 'disruptive innovation', vi: 'đổi mới mang tính đột phá' },
    { en: 'a notable upward trend', vi: 'một xu hướng tăng đáng chú ý' }
  ];

  const VAULT_DATA = [
    { cat: 'Task 1', src: 'increase very fast', tgt: 'experience a dramatic surge', vi: 'tăng vọt mạnh mẽ' },
    { cat: 'Task 1', src: 'decrease a little', tgt: 'witness a modest decline', vi: 'giảm nhẹ' },
    { cat: 'Task 1', src: 'stay the same', tgt: 'remain relatively stable', vi: 'duy trì tương đối ổn định' },
    { cat: 'Task 1', src: 'reach the highest point', tgt: 'peak at approximately', vi: 'đạt đỉnh ở mức khoảng' },
    { cat: 'Task 1', src: 'go up and down', tgt: 'fluctuate considerably', vi: 'dao động đáng kể' },
    { cat: 'Task 1', src: 'be bigger than', tgt: 'outstrip / surpass by a wide margin', vi: 'vượt xa với cách biệt lớn' },

    { cat: 'Task 2', src: 'Many people think that', tgt: 'It is widely argued that', vi: 'Nhiều người lập luận rằng' },
    { cat: 'Task 2', src: 'Very bad for society', tgt: 'exert a detrimental impact on society', vi: 'gây tác động bất lợi cho xã hội' },
    { cat: 'Task 2', src: 'Solve this problem', tgt: 'address this pressing issue', vi: 'giải quyết vấn đề cấp bách này' },
    { cat: 'Task 2', src: 'Although it is true', tgt: 'Admittedly, while this perspective holds merit', vi: 'Thừa nhận rằng dù quan điểm này có lý' },
    { cat: 'Task 2', src: 'A lot of money', tgt: 'substantial financial investment', vi: 'khoản đầu tư tài chính đáng kể' },
    { cat: 'Task 2', src: 'In short / Finally', tgt: 'In conclusion, despite valid concerns', vi: 'Tóm lại, bất chấp những lo ngại hợp lý' },

    { cat: 'Speaking', src: 'I like it', tgt: 'I lean heavily toward', vi: 'Tôi thiên hẳn về' },
    { cat: 'Speaking', src: 'Because', tgt: 'The primary reason behind this is that', vi: 'Lý do chính đằng sau là' },
    { cat: 'Speaking', src: 'For example', tgt: 'To put it in perspective, take ... as an example', vi: 'Để dễ hình dung, lấy ... làm ví dụ' },
    { cat: 'Speaking', src: 'It is important', tgt: 'It plays a pivotal role in', vi: 'Nó đóng vai trò then chốt trong' },
    { cat: 'Speaking', src: 'I do not know', tgt: 'I have not given it much thought, yet I suppose', vi: 'Tôi chưa nghĩ kỹ nhưng tôi cho rằng' },
    { cat: 'Speaking', src: 'In the past vs now', tgt: 'Whereas previously ..., nowadays ...', vi: 'Trong khi trước đây ..., ngày nay ...' },

    { cat: 'Reading', src: 'rare → common', tgt: 'from a rare privilege to a mainstream model', vi: 'từ đặc quyền hiếm → mô hình phổ biến' },
    { cat: 'Reading', src: 'reduce the harm', tgt: 'mitigate the adverse effects', vi: 'giảm nhẹ tác động xấu' },
    { cat: 'Reading', src: 'make worse', tgt: 'exacerbate the situation', vi: 'làm tình hình trầm trọng hơn' },
    { cat: 'Reading', src: 'long-lasting', tgt: 'durable and sustainable benefits', vi: 'lợi ích bền vững lâu dài' },
    { cat: 'Reading', src: 'proof from studies', tgt: 'empirical evidence', vi: 'bằng chứng thực nghiệm' },
    { cat: 'Reading', src: 'too much info', tgt: 'information overload', vi: 'quá tải thông tin' }
  ];

  // --- STYLES ---
  function injectStyles() {
    if (document.getElementById('lb42-style')) return;
    const st = document.createElement('style');
    st.id = 'lb42-style';
    st.textContent = `
      #lb42-fab {
        position: fixed; right: 16px; bottom: 84px; z-index: 9990;
        display: inline-flex; align-items: center; gap: 6px;
        padding: 10px 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,.25);
        background: #0F4C4F; color: #fff; font: 700 13px/1 Inter, system-ui, sans-serif;
        box-shadow: 0 10px 26px rgba(15,76,79,.38); cursor: pointer;
        transition: transform .15s ease, box-shadow .15s ease;
      }
      #lb42-fab:hover { transform: translateY(-2px); box-shadow: 0 14px 30px rgba(15,76,79,.46); }
      #lb42-backdrop {
        position: fixed; inset: 0; z-index: 9995; background: rgba(15,23,42,.52);
        display: none; align-items: center; justify-content: center; padding: 12px;
      }
      #lb42-backdrop.open { display: flex; }
      #lb42-modal {
        width: 100%; max-width: 860px; max-height: 90vh; display: flex; flex-direction: column;
        background: var(--surface, #FBFBF8); color: var(--text, #161C1E);
        border: 1px solid var(--border-subtle, #E2E2D8); border-radius: 18px;
        overflow: hidden; box-shadow: 0 24px 60px rgba(0,0,0,.35);
        font-family: Inter, system-ui, sans-serif;
      }
      .lb42-head {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        padding: 14px 18px; background: #0F4C4F; color: #fff;
      }
      .lb42-head h3 { margin: 0; font-size: 15px; font-weight: 700; }
      .lb42-close {
        border: none; background: rgba(255,255,255,.16); color: #fff;
        padding: 6px 10px; border-radius: 8px; cursor: pointer; font-weight: 700; font-size: 12px;
      }
      .lb42-tabs {
        display: flex; flex-wrap: wrap; gap: 6px; padding: 10px 14px;
        border-bottom: 1px solid var(--border-subtle, #E2E2D8);
        background: rgba(15,76,79,.05);
      }
      .lb42-tab {
        padding: 6px 12px; border-radius: 999px; border: 1px solid var(--border-subtle, #D5D5C9);
        background: var(--surface, #fff); color: var(--text, #161C1E);
        font-size: 12px; font-weight: 600; cursor: pointer;
      }
      .lb42-tab.active { background: #0F4C4F; color: #fff; border-color: #0F4C4F; }
      .lb42-body { padding: 16px; overflow-y: auto; flex: 1; }
      .lb42-card {
        border: 1px solid var(--border-subtle, #E2E2D8); border-radius: 12px;
        padding: 12px; margin-bottom: 10px; background: rgba(255,255,255,.65);
      }
      .dark .lb42-card, [data-theme="dark"] .lb42-card { background: rgba(255,255,255,.04); }
      .lb42-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
      .lb42-space { justify-content: space-between; }
      .lb42-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; }
      .lb42-in, .lb42-sel, .lb42-ta {
        width: 100%; padding: 8px 10px; border-radius: 9px;
        border: 1px solid var(--border-subtle, #CBD5E1);
        background: var(--surface, #fff); color: var(--text, #161C1E);
        font-size: 13px; font-family: inherit;
      }
      .lb42-btn {
        padding: 7px 12px; border-radius: 9px; border: 1px solid var(--border-subtle, #CBD5E1);
        background: var(--surface, #fff); color: var(--text, #161C1E);
        font-size: 12px; font-weight: 600; cursor: pointer;
      }
      .lb42-btn-pri { background: #0F4C4F; color: #fff; border-color: #0F4C4F; }
      .lb42-btn-gold { background: #F59E0B; color: #111827; border-color: #F59E0B; }
      .lb42-badge {
        display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 11px;
        font-weight: 700; background: rgba(15,76,79,.12); color: #0F4C4F;
      }
      .dark .lb42-badge, [data-theme="dark"] .lb42-badge { background: rgba(63,178,181,.2); color: #5EEAD4; }
      .lb42-bar { height: 8px; border-radius: 99px; background: rgba(100,116,139,.2); overflow: hidden; margin-top: 6px; }
      .lb42-bar > div { height: 100%; background: #0F4C4F; transition: width .25s; }
      .lb42-kpi { font-size: 22px; font-weight: 800; color: #0F4C4F; font-family: 'JetBrains Mono', monospace; }
      .dark .lb42-kpi, [data-theme="dark"] .lb42-kpi { color: #5EEAD4; }
      .lb42-muted { font-size: 12px; opacity: .78; line-height: 1.5; }
    `;
    document.head.appendChild(st);
  }

  // --- BUILD UI ---
  function buildUI() {
    if (document.getElementById('lb42-fab')) return;
    injectStyles();

    const fab = document.createElement('button');
    fab.id = 'lb42-fab';
    fab.type = 'button';
    fab.innerHTML = '🚀 v42 · 4 Cải Tiến';
    document.body.appendChild(fab);

    const bd = document.createElement('div');
    bd.id = 'lb42-backdrop';
    bd.innerHTML = `
      <div id="lb42-modal" role="dialog" aria-modal="true" aria-label="Lucas Band 8.0 — 4 Phần Cải Tiến">
        <div class="lb42-head">
          <h3>🚀 Lucas Band 8.0 — 4 Phần Cải Tiến Mới</h3>
          <button type="button" class="lb42-close" id="lb42-close">Đóng (ESC)</button>
        </div>
        <div class="lb42-tabs">
          <button type="button" class="lb42-tab active" data-t="errors">🧠 1. Sổ Tay Lỗi Sai</button>
          <button type="button" class="lb42-tab" data-t="sprint">⚡ 2. Ôn Nhanh 60s</button>
          <button type="button" class="lb42-tab" data-t="target">📊 3. Mục Tiêu &amp; Band</button>
          <button type="button" class="lb42-tab" data-t="vault">🗂️ 4. Kho Paraphrase 8.0</button>
        </div>
        <div class="lb42-body" id="lb42-body"></div>
      </div>
    `;
    document.body.appendChild(bd);

    const body = bd.querySelector('#lb42-body');
    const close = () => bd.classList.remove('open');
    fab.onclick = () => { bd.classList.add('open'); renderTab('errors'); };
    bd.querySelector('#lb42-close').onclick = close;
    bd.onclick = (e) => { if (e.target === bd) close(); };
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && bd.classList.contains('open')) close(); });

    bd.querySelectorAll('.lb42-tab').forEach(btn => {
      btn.onclick = () => {
        bd.querySelectorAll('.lb42-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderTab(btn.dataset.t);
      };
    });

    let sprintTimer = null;
    function stopSprint() { if (sprintTimer) { clearInterval(sprintTimer); sprintTimer = null; } }

    function renderTab(tab) {
      stopSprint();
      if (tab === 'errors') renderErrors(body);
      else if (tab === 'sprint') renderSprint(body);
      else if (tab === 'target') renderTarget(body);
      else renderVault(body);
    }

    // 1. SỔ TAY LỖI SAI
    function renderErrors(el) {
      let filter = 'all';
      let q = '';
      const draw = () => {
        const list = loadJson(LS_ERRORS, []);
        const shown = list.filter(it =>
          (filter === 'all' || it.skill === filter) &&
          (!q || (it.wrong + ' ' + it.fix + ' ' + it.note).toLowerCase().includes(q.toLowerCase()))
        );
        el.innerHTML = `
          <div class="lb42-card">
            <div class="lb42-grid" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr));margin-bottom:8px">
              <select class="lb42-sel" id="e-skill">
                <option value="Writing">Writing</option>
                <option value="Speaking">Speaking</option>
                <option value="Reading">Reading</option>
                <option value="Listening">Listening</option>
              </select>
              <select class="lb42-sel" id="e-type">
                <option value="Grammar">Ngữ pháp</option>
                <option value="Spelling">Chính tả</option>
                <option value="Collocation">Collocation / Từ vựng</option>
                <option value="Paraphrase">Paraphrase</option>
                <option value="Pronunciation">Phát âm</option>
              </select>
            </div>
            <input class="lb42-in" id="e-wrong" placeholder="Câu/từ sai của em..." style="margin-bottom:6px" />
            <input class="lb42-in" id="e-fix" placeholder="Câu/từ sửa chuẩn Band 7.5+..." style="margin-bottom:6px" />
            <div class="lb42-row lb42-space">
              <input class="lb42-in" id="e-note" placeholder="Ghi chú ngắn (vì sao sai?)" style="flex:1;min-width:180px" />
              <button type="button" class="lb42-btn lb42-btn-pri" id="e-add">+ Lưu lỗi</button>
            </div>
          </div>
          <div class="lb42-row lb42-space" style="margin-bottom:10px">
            <div class="lb42-row">
              ${['all', 'Writing', 'Speaking', 'Reading', 'Listening'].map(s =>
                `<button type="button" class="lb42-btn ${filter===s?'lb42-btn-pri':''}" data-ef="${s}">${s==='all'?'Tất cả ('+list.length+')':s}</button>`
              ).join('')}
            </div>
            <input class="lb42-in" id="e-search" value="${esc(q)}" placeholder="Tìm lỗi..." style="width:170px" />
          </div>
          <div id="e-list">
            ${shown.length ? shown.map((it) => `
              <div class="lb42-card" style="opacity:${it.done?'.65':'1'}">
                <div class="lb42-row lb42-space">
                  <div class="lb42-row">
                    <span class="lb42-badge">${esc(it.skill)} · ${esc(it.type)}</span>
                    ${it.done ? '<span class="lb42-badge">✅ Đã khắc phục</span>' : ''}
                  </div>
                  <div class="lb42-row">
                    <button type="button" class="lb42-btn" data-edone="${it.id}">${it.done?'Ôn lại':'Đã nhớ'}</button>
                    <button type="button" class="lb42-btn" data-edel="${it.id}">Xóa</button>
                  </div>
                </div>
                <div style="margin-top:6px;font-size:13px">
                  <span style="text-decoration:line-through;color:#DC2626">${esc(it.wrong)}</span>
                  <span style="margin:0 6px">→</span>
                  <strong style="color:#166534">${esc(it.fix)}</strong>
                </div>
                ${it.note ? `<div class="lb42-muted" style="margin-top:4px">💡 ${esc(it.note)}</div>` : ''}
              </div>
            `).join('') : `<div class="lb42-card lb42-muted">Chưa có lỗi nào trong bộ lọc này. Em thêm lỗi sai khi luyện bài để ôn lại trước khi thi nhé!</div>`}
          </div>
        `;
        el.querySelector('#e-add').onclick = () => {
          const wrong = el.querySelector('#e-wrong').value.trim();
          const fix = el.querySelector('#e-fix').value.trim();
          if (!wrong || !fix) return;
          const next = [{
            id: Date.now(),
            skill: el.querySelector('#e-skill').value,
            type: el.querySelector('#e-type').value,
            wrong, fix,
            note: el.querySelector('#e-note').value.trim(),
            done: false
          }, ...loadJson(LS_ERRORS, [])];
          saveJson(LS_ERRORS, next);
          draw();
        };
        el.querySelectorAll('[data-ef]').forEach(b => b.onclick = () => { filter = b.dataset.ef; draw(); });
        el.querySelector('#e-search').oninput = (ev) => { q = ev.target.value; draw(); };
        el.querySelectorAll('[data-edone]').forEach(b => b.onclick = () => {
          const id = Number(b.dataset.edone);
          const next = loadJson(LS_ERRORS, []).map(x => x.id === id ? { ...x, done: !x.done } : x);
          saveJson(LS_ERRORS, next); draw();
        });
        el.querySelectorAll('[data-edel]').forEach(b => b.onclick = () => {
          const id = Number(b.dataset.edel);
          saveJson(LS_ERRORS, loadJson(LS_ERRORS, []).filter(x => x.id !== id)); draw();
        });
      };
      draw();
    }

    // 2. ÔN NHANH 60S (ACTIVE TYPING SPRINT)
    function renderSprint(el) {
      let timeLeft = 60, score = 0, streak = 0, idx = Math.floor(Math.random() * SPRINT_POOL.length);
      let running = false;
      const best = Number(localStorage.getItem(LS_SPRINT) || 0);

      el.innerHTML = `
        <div class="lb42-grid" style="margin-bottom:12px">
          <div class="lb42-card" style="margin:0"><div class="lb42-muted">Thời gian</div><div class="lb42-kpi" id="sp-time">60s</div></div>
          <div class="lb42-card" style="margin:0"><div class="lb42-muted">Điểm / Chuỗi đúng</div><div class="lb42-kpi" id="sp-score">0 (x0)</div></div>
          <div class="lb42-card" style="margin:0"><div class="lb42-muted">Kỷ lục cá nhân</div><div class="lb42-kpi" id="sp-best">${best}</div></div>
        </div>
        <div class="lb42-card">
          <div class="lb42-row lb42-space">
            <span class="lb42-badge">Gõ nhanh cụm Band 7.5–8.0</span>
            <div class="lb42-row">
              <button type="button" class="lb42-btn" id="sp-uk">🔊 UK</button>
              <button type="button" class="lb42-btn lb42-btn-gold" id="sp-start">▶ Bắt đầu 60s</button>
            </div>
          </div>
          <div style="font-size:18px;font-weight:800;margin:10px 0 4px" id="sp-en"></div>
          <div class="lb42-muted" id="sp-vi" style="margin-bottom:10px"></div>
          <input class="lb42-in" id="sp-in" placeholder="Gõ chính xác cụm tiếng Anh rồi nhấn Enter..." autocomplete="off" spellcheck="false" />
          <div class="lb42-muted" id="sp-fb" style="margin-top:8px;font-weight:600"></div>
        </div>
      `;

      const showItem = () => {
        el.querySelector('#sp-en').textContent = SPRINT_POOL[idx].en;
        el.querySelector('#sp-vi').textContent = 'Nghĩa: ' + SPRINT_POOL[idx].vi;
        el.querySelector('#sp-in').value = '';
      };
      showItem();
      el.querySelector('#sp-uk').onclick = () => speak(SPRINT_POOL[idx].en, 'en-GB', 0.92);

      const start = () => {
        stopSprint();
        timeLeft = 60; score = 0; streak = 0; running = true;
        el.querySelector('#sp-time').textContent = '60s';
        el.querySelector('#sp-score').textContent = '0 (x0)';
        el.querySelector('#sp-fb').textContent = '🔥 Bắt đầu! Gõ nhanh và nhấn Enter.';
        el.querySelector('#sp-in').focus();
        sprintTimer = setInterval(() => {
          timeLeft--;
          el.querySelector('#sp-time').textContent = timeLeft + 's';
          if (timeLeft <= 0) {
            stopSprint(); running = false;
            const prev = Number(localStorage.getItem(LS_SPRINT) || 0);
            if (score > prev) {
              localStorage.setItem(LS_SPRINT, String(score));
              el.querySelector('#sp-best').textContent = String(score);
              el.querySelector('#sp-fb').textContent = `🏆 Hết giờ! Kỷ lục mới: ${score} cụm!`;
            } else {
              el.querySelector('#sp-fb').textContent = `⏰ Hết giờ! Em gõ đúng ${score} cụm.`;
            }
          }
        }, 1000);
      };
      el.querySelector('#sp-start').onclick = start;

      el.querySelector('#sp-in').addEventListener('keydown', (e) => {
        if (e.key !== 'Enter') return;
        const val = e.target.value.trim().toLowerCase().replace(/\s+/g, ' ');
        const tgt = SPRINT_POOL[idx].en.toLowerCase();
        if (val === tgt) {
          score++; streak++;
          el.querySelector('#sp-score').textContent = `${score} (x${streak})`;
          el.querySelector('#sp-fb').textContent = '✅ Chính xác!';
          idx = (idx + 1 + Math.floor(Math.random() * 3)) % SPRINT_POOL.length;
          showItem();
        } else {
          streak = 0;
          el.querySelector('#sp-score').textContent = `${score} (x0)`;
          el.querySelector('#sp-fb').textContent = `❌ Chưa khớp — gõ lại: "${SPRINT_POOL[idx].en}"`;
        }
      });
    }

    // 3. MỤC TIÊU TUẦN & BAND TRACKER
    function renderTarget(el) {
      const data = loadJson(LS_TARGET, { goal: 7.5, L: 6.5, R: 6.5, W: 6.0, S: 6.0 });
      const streakInfo = loadJson(LS_STREAK, { days: 0, last: '' });
      const today = new Date().toISOString().slice(0, 10);

      const draw = () => {
        const overall = roundIelts((Number(data.L) + Number(data.R) + Number(data.W) + Number(data.S)) / 4);
        const pct = Math.min(100, Math.round((overall / Number(data.goal || 8)) * 100));
        el.innerHTML = `
          <div class="lb42-grid" style="margin-bottom:12px">
            <div class="lb42-card" style="margin:0"><div class="lb42-muted">Overall hiện tại</div><div class="lb42-kpi">${overall.toFixed(1)}</div></div>
            <div class="lb42-card" style="margin:0"><div class="lb42-muted">Mục tiêu Band</div><div class="lb42-kpi">${Number(data.goal).toFixed(1)}</div></div>
            <div class="lb42-card" style="margin:0"><div class="lb42-muted">Chuỗi ngày học</div><div class="lb42-kpi">${streakInfo.days} ngày</div></div>
          </div>
          <div class="lb42-card">
            <div class="lb42-row lb42-space">
              <strong>Cập nhật điểm ước lượng 4 kỹ năng</strong>
              <button type="button" class="lb42-btn lb42-btn-gold" id="tg-checkin">${streakInfo.last===today?'✅ Đã check-in hôm nay':'🔥 Check-in học hôm nay'}</button>
            </div>
            <div class="lb42-grid" style="margin-top:10px">
              <div><label class="lb42-muted">Mục tiêu</label><input class="lb42-in" type="number" step="0.5" min="4" max="9" id="tg-goal" value="${data.goal}" /></div>
              <div><label class="lb42-muted">Listening</label><input class="lb42-in" type="number" step="0.5" min="0" max="9" id="tg-L" value="${data.L}" /></div>
              <div><label class="lb42-muted">Reading</label><input class="lb42-in" type="number" step="0.5" min="0" max="9" id="tg-R" value="${data.R}" /></div>
              <div><label class="lb42-muted">Writing</label><input class="lb42-in" type="number" step="0.5" min="0" max="9" id="tg-W" value="${data.W}" /></div>
              <div><label class="lb42-muted">Speaking</label><input class="lb42-in" type="number" step="0.5" min="0" max="9" id="tg-S" value="${data.S}" /></div>
            </div>
            <div style="margin-top:12px">
              <div class="lb42-row lb42-space"><span class="lb42-muted">Tiến độ chạm mục tiêu</span><strong>${pct}%</strong></div>
              <div class="lb42-bar"><div style="width:${pct}%"></div></div>
            </div>
            <div style="margin-top:12px;text-align:right">
              <button type="button" class="lb42-btn lb42-btn-pri" id="tg-save">Lưu mục tiêu</button>
            </div>
          </div>
        `;
        el.querySelector('#tg-save').onclick = () => {
          data.goal = Number(el.querySelector('#tg-goal').value || 7.5);
          data.L = Number(el.querySelector('#tg-L').value || 0);
          data.R = Number(el.querySelector('#tg-R').value || 0);
          data.W = Number(el.querySelector('#tg-W').value || 0);
          data.S = Number(el.querySelector('#tg-S').value || 0);
          saveJson(LS_TARGET, data);
          draw();
        };
        el.querySelector('#tg-checkin').onclick = () => {
          if (streakInfo.last !== today) {
            const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
            streakInfo.days = streakInfo.last === yesterday ? streakInfo.days + 1 : 1;
            streakInfo.last = today;
            saveJson(LS_STREAK, streakInfo);
            draw();
          }
        };
      };
      draw();
    }

    // 4. KHO PARAPHRASE & MẪU CÂU BAND 8.0
    function renderVault(el) {
      let cat = 'all';
      const draw = () => {
        const items = VAULT_DATA.filter(x => cat === 'all' || x.cat === cat);
        el.innerHTML = `
          <div class="lb42-row" style="margin-bottom:10px">
            ${['all', 'Task 1', 'Task 2', 'Speaking', 'Reading'].map(c =>
              `<button type="button" class="lb42-btn ${cat===c?'lb42-btn-pri':''}" data-vc="${c}">${c==='all'?'Tất cả ('+VAULT_DATA.length+')':c}</button>`
            ).join('')}
          </div>
          ${items.map((it, i) => `
            <div class="lb42-card">
              <div class="lb42-row lb42-space">
                <span class="lb42-badge">${esc(it.cat)}</span>
                <div class="lb42-row">
                  <button type="button" class="lb42-btn" data-vspeak="${i}">🔊 Nghe</button>
                  <button type="button" class="lb42-btn" data-vcopy="${i}">📋 Copy</button>
                </div>
              </div>
              <div style="margin-top:6px;font-size:13px">
                <span class="lb42-muted">${esc(it.src)}</span>
                <span style="margin:0 6px">→</span>
                <strong style="color:#0F4C4F">${esc(it.tgt)}</strong>
              </div>
              <div class="lb42-muted" style="margin-top:2px">${esc(it.vi)}</div>
              <div class="lb42-row" style="margin-top:6px">
                <input class="lb42-in" data-vtype="${i}" placeholder="Gõ lại cụm nâng cấp để nhớ sâu..." style="flex:1;min-width:180px;font-size:12px" />
                <span class="lb42-muted" id="vfb-${i}"></span>
              </div>
            </div>
          `).join('')}
        `;
        el.querySelectorAll('[data-vc]').forEach(b => b.onclick = () => { cat = b.dataset.vc; draw(); });
        el.querySelectorAll('[data-vspeak]').forEach(b => b.onclick = () => speak(items[Number(b.dataset.vspeak)].tgt, 'en-GB', 0.9));
        el.querySelectorAll('[data-vcopy]').forEach(b => b.onclick = () => {
          const txt = items[Number(b.dataset.vcopy)].tgt;
          if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
          b.textContent = '✅ Đã copy';
          setTimeout(() => { b.textContent = '📋 Copy'; }, 1000);
        });
        el.querySelectorAll('[data-vtype]').forEach(inp => {
          inp.oninput = () => {
            const idx = Number(inp.dataset.vtype);
            const tgt = items[idx].tgt.toLowerCase();
            const val = inp.value.trim().toLowerCase();
            const fb = el.querySelector('#vfb-' + idx);
            if (!val) fb.textContent = '';
            else if (val === tgt) fb.textContent = '✅ Chuẩn!';
            else if (tgt.startsWith(val)) fb.textContent = '…đang đúng';
            else fb.textContent = '❌ sai ký tự';
          };
        });
      };
      draw();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildUI);
  else buildUI();
})();
