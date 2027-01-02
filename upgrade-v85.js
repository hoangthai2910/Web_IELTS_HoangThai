/* ==========================================================================
   Lucas Band 8.0 — Upgrade v85 JS (IELTS Ngọc Bách 12/2026–Q1/2027 Pack)
   1. Speaking Forecast Q1/2027 (star probability ★★★/★★/★) + 6 Shared Stories
      (Story Grafting) mounted in #tab-speaking
   2. Writing Task 2: 6 Common Error Groups (bilingual EN/VI) + 5 Essay-Type
      Band 8.5–9.0 Templates + Quick Idea Bank + 3-Column Comparison Table
      mounted in #tab-writing
   3. Listening Dictation (Nghe chép chính tả) word-by-word checker in #tab-listening
   4. Reading Skimming/Scanning & 20m/passage strategy + drill in #tab-reading
   Theme-safe (all 7 themes incl. Kindle Paper) & v74 audio-safe.
   ========================================================================== */
(() => {
  'use strict';

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function normWord(s) {
    return String(s || '').toLowerCase().replace(/[^a-z0-9'-]/g, '');
  }

  function say(text, lang = 'en-GB', rate = 0.92) {
    if (!text) return;
    if (typeof window.v52SpeakHD === 'function') window.v52SpeakHD(text, lang, rate);
    else if (typeof window.speakText === 'function') window.speakText(text, lang, rate);
  }

  /* ========================================================================
     1. SPEAKING Q1/2027 FORECAST + 6 SHARED STORIES (#tab-speaking)
     ======================================================================== */
  const SP_FORECAST = [
    { star: '★★★ Rất cao', topic: 'Public Building / Library', q: 'Describe a public building you enjoy visiting.', a: 'To be honest, our central library is my go-to sanctuary whenever I need quiet focus and a well-ventilated reading hall.' },
    { star: '★★★ Rất cao', topic: 'Useful Habit / Skill', q: 'Describe a useful skill you learned online.', a: 'Within a fortnight of daily shadowing, my spoken rhythm started to grow on me and genuinely paid off in class.' },
    { star: '★★ Cao', topic: 'Work / Study Balance', q: 'Do you find it easy to manage your daily time?', a: 'Admittedly mornings get hectic, yet sticking to a calm three-step checklist helps me avoid burnout.' },
    { star: '★★ Cao', topic: 'Memorable Trip', q: 'Describe a place off the beaten track you visited.', a: 'We spent a quiet weekend exploring coastal lanes, enjoying breathtaking scenery and warm local hospitality.' },
    { star: '★ Trung bình', topic: 'Local Food / Dish', q: 'Describe a traditional meal you shared with family.', a: 'At family feasts, everyone loves to sample a little from each dish while catching up on old memories.' }
  ];

  const SHARED_STORIES = [
    { title: 'Chuyện 1 · Cô giáo / Người cố vấn truyền cảm hứng', fits: 'Person you admire · Good teacher · Person who helped you · Advice you received', line: 'Whenever I hit a tough deadline, I turn to my mentor for clear feedback and draw valuable lessons from her patience.' },
    { title: 'Chuyện 2 · Thói quen chạy bộ sáng sớm ở công viên', fits: 'Healthy habit · Outdoor place · Way to relieve stress · Change you made', line: 'Jogging at sunrise kills two birds with one stone: boosting stamina while helping me recharge my batteries.' },
    { title: 'Chuyện 3 · Chuyến đi làng chài yên bình miền Trung', fits: 'Memorable trip · Quiet place · Off the beaten track · Time with family', line: 'That coastal village was completely off the beaten track, offering breathtaking scenery and unforgettable local hospitality.' },
    { title: 'Chuyện 4 · Ứng dụng học tiếng Anh tự làm / dùng hằng ngày', fits: 'Useful app · Technology you rely on · Time-saving tool · Daily routine', line: 'Its user-friendly interface streamlines my daily review and keeps me well-informed without overwhelming notifications.' },
    { title: 'Chuyện 5 · Thư viện công cộng yên tĩnh gần nhà', fits: 'Public building · Place to study · Free activity · Favorite room', line: 'It is spacious, well-ventilated, and within walking distance—ideal for deep reading without phone distractions.' },
    { title: 'Chuyện 6 · Bữa cơm tự nấu cuối tuần cùng gia đình', fits: 'Favorite meal · Family tradition · Home activity · Saving money', line: 'Cooking with locally sourced ingredients keeps us close-knit and saves money compared to dining out.' }
  ];

  function mountNgocBachSpeaking() {
    const tab = document.getElementById('tab-speaking');
    if (!tab || document.getElementById('v85-nb-speaking')) return;
    const card = document.createElement('div');
    card.id = 'v85-nb-speaking';
    card.className = 'v85-card';
    let cur = 'forecast';

    const render = () => {
      card.innerHTML = `
        <span class="v51-j-badge">🌟 v85 · NGỌC BÁCH SPEAKING Q1/2027 · DỰ ĐOÁN &amp; 6 CÂU CHUYỆN DÙNG CHUNG</span>
        <div class="v83-tabs">
          <button type="button" class="v83-tab ${cur === 'forecast' ? 'active' : ''}" data-v85-sp="forecast">🔥 Dự đoán Quý 1/2027</button>
          <button type="button" class="v83-tab ${cur === 'stories' ? 'active' : ''}" data-v85-sp="stories">🧩 6 Câu chuyện ghép đề</button>
        </div>
        <div class="v83-grid cols-2">
          ${cur === 'forecast'
            ? SP_FORECAST.map((f) => `
              <div class="v83-box">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                  <span class="v85-stars">${esc(f.star)}</span>
                  <div class="v76-btns">
                    <button type="button" class="v76-btn pri" data-v85-uk="${esc(f.a)}" style="min-height:24px;padding:2px 6px">UK</button>
                    <button type="button" class="v76-btn" data-v85-sl="${esc(f.a)}" style="min-height:24px;padding:2px 6px">Chậm</button>
                  </div>
                </div>
                <div style="font-weight:800;margin-top:3px">${esc(f.topic)}</div>
                <div style="font-size:12px;color:var(--text-secondary)">${esc(f.q)}</div>
                <div style="margin-top:4px"><em>“${esc(f.a)}”</em></div>
              </div>
            `).join('')
            : SHARED_STORIES.map((st) => `
              <div class="v83-box">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                  <strong style="color:var(--accent)">${esc(st.title)}</strong>
                  <button type="button" class="v76-btn pri" data-v85-uk="${esc(st.line)}" style="min-height:24px;padding:2px 6px">UK</button>
                </div>
                <div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px"><b>Ghép được cho:</b> ${esc(st.fits)}</div>
                <div style="margin-top:4px"><em>“${esc(st.line)}”</em></div>
              </div>
            `).join('')}
        </div>
      `;
      card.querySelectorAll('[data-v85-sp]').forEach((b) => { b.onclick = () => { cur = b.dataset.v85Sp; render(); }; });
      card.querySelectorAll('[data-v85-uk]').forEach((b) => { b.onclick = () => say(b.dataset.v85Uk, 'en-GB', 0.92); });
      card.querySelectorAll('[data-v85-sl]').forEach((b) => { b.onclick = () => say(b.dataset.v85Sl, 'en-GB', 0.72); });
    };
    render();
    tab.insertBefore(card, tab.firstChild);
  }

  /* ========================================================================
     2. WRITING TASK 2: 6 ERROR GROUPS + 5 TEMPLATES + IDEAS + 3-COL TABLE
     ======================================================================== */
  const WR_ERRORS = [
    { grp: '1. Thiếu chia động từ số ít', bad: 'Online learning help students save time.', fix: 'Online learning helps students save time.', why: 'Gerund "learning" is singular → verb takes -s. / Danh động từ luôn chia số ít.' },
    { grp: '2. Lặp Because + so / Although + but', bad: 'Although it is costly, but many buy it.', fix: 'Although it is costly, many buy it.', why: 'Never pair two conjunctions in one clause. / Không dùng 2 liên từ cùng 1 câu.' },
    { grp: '3. Danh từ không đếm được thêm -s', bad: 'Websites give many useful informations.', fix: 'Websites give much useful information.', why: '"Information / advice / equipment" are uncountable. / Không thêm -s.' },
    { grp: '4. Collocation dịch thô', bad: 'Cities must solve big traffic very fast.', fix: 'Cities must tackle heavy congestion swiftly.', why: 'Use natural collocations ("heavy traffic/congestion"). / Tránh dịch từng chữ.' },
    { grp: '5. Giới từ sai sau động từ', bad: 'Children depend too much in phones.', fix: 'Children depend too much on phones.', why: 'Always "depend/rely ON". / Luôn đi với giới từ ON.' },
    { grp: '6. Nhầm Despite + mệnh đề', bad: 'Despite the rain was heavy, we went.', fix: 'Despite the heavy rain, we went.', why: '"Despite" takes a noun/V-ing, not S+V. / Sau Despite chỉ dùng cụm danh từ.' }
  ];

  const WR_TEMPLATES = [
    { type: 'Opinion (Agree/Disagree)', line: 'While some argue that [X], I firmly believe that [Y] brings far greater long-term benefits.' },
    { type: 'Discuss Both Views', line: 'There are compelling arguments on both sides; however, on balance, I lean toward the view that [Y].' },
    { type: 'Advantages vs Disadvantages', line: 'Although [X] undeniably poses certain drawbacks, its overall advantages outweigh these concerns.' },
    { type: 'Problem & Solution', line: 'This trend stems largely from [Cause]; consequently, governments should implement [Solution] immediately.' },
    { type: 'Two-part Question', line: 'Several underlying factors explain why [Q1], and addressing them requires coordinated efforts toward [Q2].' }
  ];

  const WR_IDEAS = [
    { topic: 'Education', ideas: '• Học online linh hoạt chi phí · Phát triển tư duy phản biện thay học vẹt · Kỹ năng thực hành nghề nghiệp' },
    { topic: 'Technology / AI', ideas: '• Tự động hóa tăng năng suất · Lo ngại quyền riêng tư dữ liệu · Cần luật minh bạch & kỹ năng số' },
    { topic: 'Environment', ideas: '• Năng lượng tái tạo giảm khí thải · Trợ giá xe buýt/tàu điện · Đánh thuế nhựa dùng một lần' },
    { topic: 'Health', ideas: '• Lối sống ít vận động gây béo phì · Giáo dục dinh dưỡng sớm · Ưu tiên sức khỏe tinh thần nơi công sở' },
    { topic: 'Society & Work', ideas: '• Khoảng cách thế hệ · Cân bằng công việc – gia đình · Đào tạo lại nhân lực trước làn sóng AI' }
  ];

  function mountNgocBachWriting() {
    const tab = document.getElementById('tab-writing');
    if (!tab || document.getElementById('v85-nb-writing')) return;
    const card = document.createElement('div');
    card.id = 'v85-nb-writing';
    card.className = 'v85-card';
    let cur = 'errors';

    const render = () => {
      card.innerHTML = `
        <span class="v51-j-badge">✍️ v85 · NGỌC BÁCH WRITING 2027 · 6 NHÓM LỖI · 5 DẠNG MẪU CÂU · Ý TƯỞNG · BẢNG 3 CỘT</span>
        <div class="v83-tabs">
          <button type="button" class="v83-tab ${cur === 'errors' ? 'active' : ''}" data-v85-wr="errors">⚠️ 6 Nhóm lỗi sai</button>
          <button type="button" class="v83-tab ${cur === 'tpl' ? 'active' : ''}" data-v85-wr="tpl">📐 5 Dạng Band 8.5–9</button>
          <button type="button" class="v83-tab ${cur === 'ideas' ? 'active' : ''}" data-v85-wr="ideas">💡 Chống bí ý</button>
          <button type="button" class="v83-tab ${cur === '3col' ? 'active' : ''}" data-v85-wr="3col">📊 Bảng 3 cột chuẩn</button>
        </div>
        ${cur === 'errors' ? `
          <div class="v83-grid cols-2">
            ${WR_ERRORS.map((e) => `
              <div class="v83-box">
                <strong>${esc(e.grp)}</strong>
                <div class="v83-cmp-bad">❌ ${esc(e.bad)}</div>
                <div class="v83-cmp-good">✅ ${esc(e.fix)}</div>
                <div style="font-size:11.5px;color:var(--text-secondary)">💡 ${esc(e.why)}</div>
              </div>
            `).join('')}
          </div>
        ` : cur === 'tpl' ? `
          <div class="v83-grid cols-2">
            ${WR_TEMPLATES.map((t) => `
              <div class="v83-box">
                <strong style="color:var(--accent)">${esc(t.type)}</strong>
                <div style="margin-top:3px"><em>“${esc(t.line)}”</em></div>
                <button type="button" class="v76-btn pri" data-v85-uk="${esc(t.line)}" style="margin-top:5px;min-height:24px;padding:2px 6px">UK</button>
              </div>
            `).join('')}
          </div>
        ` : cur === 'ideas' ? `
          <div class="v83-grid cols-2">
            ${WR_IDEAS.map((i) => `<div class="v83-box"><strong style="color:var(--accent)">${esc(i.topic)}</strong><div style="margin-top:3px">${esc(i.ideas)}</div></div>`).join('')}
          </div>
        ` : `
          <div style="overflow-x:auto">
            <table class="v85-3col">
              <thead><tr><th>Bài mẫu gốc (EN)</th><th>Bản dịch tiếng Việt</th><th>Cụm ăn điểm (LR)</th></tr></thead>
              <tbody>
                <tr>
                  <td>To <mark class="v76-ev-hl">tackle global warming</mark>, governments must <mark class="v76-ev-hl">allocate budgetary resources</mark> to clean transit.</td>
                  <td>Để giải quyết nóng lên toàn cầu, chính phủ phải phân bổ ngân sách vào giao thông sạch.</td>
                  <td><b>tackle global warming</b><br/><b>allocate budgetary resources</b></td>
                </tr>
                <tr>
                  <td>Schools should <mark class="v76-ev-hl">tailor the curriculum</mark> to nurture a <mark class="v76-ev-hl">well-rounded education</mark>.</td>
                  <td>Trường học nên điều chỉnh chương trình để tạo nền giáo dục toàn diện.</td>
                  <td><b>tailor the curriculum</b><br/><b>well-rounded education</b></td>
                </tr>
              </tbody>
            </table>
          </div>
        `}
      `;
      card.querySelectorAll('[data-v85-wr]').forEach((b) => { b.onclick = () => { cur = b.dataset.v85Wr; render(); }; });
      card.querySelectorAll('[data-v85-uk]').forEach((b) => { b.onclick = () => say(b.dataset.v85Uk, 'en-GB', 0.9); });
    };
    render();
    tab.insertBefore(card, tab.firstChild);
  }

  /* ========================================================================
     3. LISTENING DICTATION (NGHE CHÉP CHÍNH TẢ) (#tab-listening)
     ======================================================================== */
  const DICT_LINES = [
    'Public libraries help students focus without digital distractions.',
    'Expanding dedicated cycling lanes slashes morning traffic emissions.',
    'Regular physical exercise dramatically improves mental well-being.',
    'Good managers delegate tasks effectively instead of micromanaging.'
  ];

  function mountDictationLab() {
    const tab = document.getElementById('tab-listening');
    if (!tab || document.getElementById('v85-dictation')) return;
    const card = document.createElement('div');
    card.id = 'v85-dictation';
    card.className = 'v85-card';
    let idx = 0;

    const render = () => {
      const target = DICT_LINES[idx % DICT_LINES.length];
      card.innerHTML = `
        <span class="v51-j-badge">🎧 v85 · NGHE CHÉP CHÍNH TẢ (PHƯƠNG PHÁP NGỌC BÁCH)</span>
        <h3 class="v76-title" style="margin-top:4px">Câu ${idx + 1}/${DICT_LINES.length} — Bấm nghe rồi chép lại đúng từng từ</h3>
        <div class="v76-btns" style="margin:8px 0">
          <button type="button" class="v76-btn pri" id="v85-d-uk">🔊 Nghe UK</button>
          <button type="button" class="v76-btn" id="v85-d-sl">🐢 Chậm 0.72×</button>
          <button type="button" class="v76-btn" id="v85-d-nxt">Câu tiếp →</button>
        </div>
        <input type="text" class="v84-input" id="v85-d-in" placeholder="Gõ lại nguyên câu bạn nghe được..." autocomplete="off" />
        <button type="button" class="v76-btn pri" id="v85-d-chk" style="margin-top:8px">✓ So từng từ</button>
        <div id="v85-d-out" style="margin-top:8px;font-size:13px;line-height:1.6"></div>
      `;
      card.querySelector('#v85-d-uk').onclick = () => say(target, 'en-GB', 0.92);
      card.querySelector('#v85-d-sl').onclick = () => say(target, 'en-GB', 0.72);
      card.querySelector('#v85-d-nxt').onclick = () => { idx = (idx + 1) % DICT_LINES.length; render(); };
      card.querySelector('#v85-d-chk').onclick = () => {
        const userWords = (card.querySelector('#v85-d-in').value || '').trim().split(/\s+/).filter(Boolean);
        const goalWords = target.split(/\s+/);
        const html = goalWords.map((gw, i) => {
          const ok = userWords[i] && normWord(userWords[i]) === normWord(gw);
          return `<span class="${ok ? 'v85-diff-ok' : 'v85-diff-bad'}">${esc(gw)}</span>`;
        }).join(' ');
        const score = goalWords.filter((gw, i) => userWords[i] && normWord(userWords[i]) === normWord(gw)).length;
        card.querySelector('#v85-d-out').innerHTML = `<strong>Đúng ${score}/${goalWords.length} từ:</strong> ${html}`;
      };
    };
    render();
    tab.insertBefore(card, tab.firstChild);
  }

  /* ========================================================================
     4. READING SKIMMING / SCANNING & 20-MIN STRATEGY (#tab-reading)
     ======================================================================== */
  function mountReadingStrategy() {
    const tab = document.getElementById('tab-reading');
    if (!tab || document.getElementById('v85-read-strat')) return;
    const card = document.createElement('div');
    card.id = 'v85-read-strat';
    card.className = 'v85-card';
    card.innerHTML = `
      <span class="v51-j-badge">📖 v85 · CHIẾN THUẬT READING 20P/PASSAGE (SKIMMING &amp; SCANNING)</span>
      <div class="v83-grid cols-2" style="margin-top:8px">
        <div class="v83-box"><strong>⏱ Phân bổ 60 phút chuẩn:</strong><br/>• Passage 1 (dễ): <b>15–17 phút</b><br/>• Passage 2 (vừa): <b>20 phút</b><br/>• Passage 3 (khó): <b>23–25 phút</b><br/>→ Điền đáp án trực tiếp, không để trống câu cuối.</div>
        <div class="v83-box"><strong>🔎 Quy tắc Skimming → Scanning:</strong><br/>• Skim <b>câu đầu &amp; câu cuối</b> mỗi đoạn để bắt ý chính.<br/>• Scan <b>tên riêng, số liệu, từ khóa đồng nghĩa</b>.<br/>• Đừng đọc hiểu 100% từng từ khó — tập trung câu chứa đáp án!</div>
      </div>
    `;
    tab.insertBefore(card, tab.firstChild);
  }

  function boot() {
    setTimeout(() => {
      mountNgocBachSpeaking();
      mountNgocBachWriting();
      mountDictationLab();
      mountReadingStrategy();
    }, 1550);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
