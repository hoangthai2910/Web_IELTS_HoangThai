/* LexiBand 8.0 Pro — Upgrade v43: 4 Skills Mastery + Deep POS Matrix & Slot Trainer */
(() => {
  'use strict';

  const LS_V43 = 'lexiband_v43_progress';
  const loadProg = () => { try { return JSON.parse(localStorage.getItem(LS_V43) || '{}'); } catch { return {}; } };
  const saveProg = (p) => { try { localStorage.setItem(LS_V43, JSON.stringify(p)); } catch {} };
  const markDone = (key) => {
    const p = loadProg();
    if (!p[key]) {
      p[key] = Date.now();
      saveProg(p);
      if (typeof window.addXp === 'function') window.addXp(15, true);
      return true;
    }
    return false;
  };

  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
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

  // =========================================================================
  // MODULE 0 (VOCAB / POS): LIVE WORD-FORM MATRIX (20 ROOTS) + POS SLOT TRAINER (12 DRILLS)
  // =========================================================================
  const POS_FAMILIES = [
    { id: 'pf1', root: 'SUSTAIN', vi: 'bền vững / duy trì', n: 'sustainability', v: 'sustain', adj: 'sustainable', adv: 'sustainably', tip: 'Hậu tố -ability (N), -able (Adj), -ably (Adv).' },
    { id: 'pf2', root: 'INNOVATE', vi: 'đổi mới sáng tạo', n: 'innovation', v: 'innovate', adj: 'innovative', adv: 'innovatively', tip: '-tion (N), -ate (V), -ive (Adj), -ively (Adv).' },
    { id: 'pf3', root: 'REGULATE', vi: 'điều tiết / quy định', n: 'regulation', v: 'regulate', adj: 'regulatory', adv: '', tip: 'Danh từ: regulation; Tính từ học thuật: regulatory.' },
    { id: 'pf4', root: 'ANALYZE', vi: 'phân tích', n: 'analysis', v: 'analyze', adj: 'analytical', adv: 'analytically', tip: 'Chú ý danh từ số ít analysis → số nhiều analyses.' },
    { id: 'pf5', root: 'ECONOMY', vi: 'kinh tế / tiết kiệm', n: 'economy', v: 'economize', adj: 'economic', adv: 'economically', tip: 'economic = thuộc kinh tế ≠ economical = tiết kiệm.' },
    { id: 'pf6', root: 'PRODUCT', vi: 'sản xuất / năng suất', n: 'productivity', v: 'produce', adj: 'productive', adv: 'productively', tip: 'Năng suất = productivity; Sản phẩm = product.' },
    { id: 'pf7', root: 'DIVERSE', vi: 'đa dạng hóa', n: 'diversity', v: 'diversify', adj: 'diverse', adv: 'diversely', tip: 'Động từ thêm -ify (diversify); Danh từ -ity.' },
    { id: 'pf8', root: 'SIGNIFY', vi: 'đáng kể / có ý nghĩa', n: 'significance', v: 'signify', adj: 'significant', adv: 'significantly', tip: 'Task 1 cực hay dùng: rose significantly (V + Adv).' },
    { id: 'pf9', root: 'EFFICIENT', vi: 'hiệu quả / năng suất', n: 'efficiency', v: '', adj: 'efficient', adv: 'efficiently', tip: '-ent (Adj) → -ency (N) → -ently (Adv).' },
    { id: 'pf10', root: 'CONSERVE', vi: 'bảo tồn', n: 'conservation', v: 'conserve', adj: 'conservative', adv: 'conservatively', tip: 'Wildlife conservation = bảo tồn động vật hoang dã.' },
    { id: 'pf11', root: 'ACCESS', vi: 'tiếp cận', n: 'access', v: 'access', adj: 'accessible', adv: 'accessibly', tip: 'Danh từ access + TO; Động từ access + O (không to).' },
    { id: 'pf12', root: 'BENEFIT', vi: 'lợi ích / có lợi', n: 'benefit', v: 'benefit', adj: 'beneficial', adv: 'beneficially', tip: 'be beneficial to/for thay cho good for Band 5.0.' },
    { id: 'pf13', root: 'RELY', vi: 'tin cậy / phụ thuộc', n: 'reliance', v: 'rely', adj: 'reliable', adv: 'reliably', tip: 'rely ON (V); reliance ON (N); reliable source (Adj).' },
    { id: 'pf14', root: 'COMPETE', vi: 'cạnh tranh', n: 'competition', v: 'compete', adj: 'competitive', adv: 'competitively', tip: 'a competitive job market = thị trường việc làm cạnh tranh.' },
    { id: 'pf15', root: 'FLEXIBLE', vi: 'linh hoạt', n: 'flexibility', v: 'flex', adj: 'flexible', adv: 'flexibly', tip: '-ble (Adj) → -bility (N) → -bly (Adv).' },
    { id: 'pf16', root: 'CONSISTENT', vi: 'nhất quán / đều đặn', n: 'consistency', v: 'consist', adj: 'consistent', adv: 'consistently', tip: 'consist OF (bao gồm); consistent effort (nỗ lực đều).' },
    { id: 'pf17', root: 'PERSUADE', vi: 'thuyết phục', n: 'persuasion', v: 'persuade', adj: 'persuasive', adv: 'persuasively', tip: 'a persuasive argument = lập luận đầy sức thuyết phục.' },
    { id: 'pf18', root: 'URBAN', vi: 'đô thị hóa', n: 'urbanization', v: 'urbanize', adj: 'urban', adv: '', tip: 'Rapid urbanization = quá trình đô thị hóa nhanh.' },
    { id: 'pf19', root: 'RESILIENT', vi: 'bền bỉ / phục hồi', n: 'resilience', v: '', adj: 'resilient', adv: 'resiliently', tip: 'psychological resilience = sức bền tâm lý.' },
    { id: 'pf20', root: 'COMPARE', vi: 'so sánh', n: 'comparison', v: 'compare', adj: 'comparative', adv: 'comparatively', tip: 'in comparison with = so sánh với.' }
  ];

  const POS_SLOTS = [
    { id: 'ps1', slot: 'the + [ ___ ] + of', s: 'The ___ of artificial intelligence has reshaped modern offices.', opts: ['proliferate (v)', 'proliferation (n)', 'prolific (adj)', 'prolifically (adv)'], ans: 1, exp: 'Giữa mạo từ "The" và giới từ "of" bắt buộc là DANH TỪ (proliferation).' },
    { id: 'ps2', slot: 'V + [ ___ ]', s: 'Solar electricity generation grew ___ between 2015 and 2025.', opts: ['dramatic (adj)', 'drama (n)', 'dramatically (adv)', 'dramatize (v)'], ans: 2, exp: 'Bổ nghĩa cho động từ "grew" (tăng như thế nào?) phải dùng TRẠNG TỪ (dramatically).' },
    { id: 'ps3', slot: 'a + [ ___ ] + N', s: 'Poor sleep poses a ___ threat to adolescent concentration.', opts: ['substance (n)', 'substantial (adj)', 'substantially (adv)', 'substantiate (v)'], ans: 1, exp: 'Giữa mạo từ "a" và danh từ "threat" cần TÍNH TỪ (substantial).' },
    { id: 'ps4', slot: 'Modal (must/should) + [ ___ ]', s: 'Authorities must ___ public funds more transparently.', opts: ['allocation (n)', 'allocative (adj)', 'allocate (v)', 'allocated (adj)'], ans: 2, exp: 'Sau động từ khuyết thiếu "must" bắt buộc dùng ĐỘNG TỪ nguyên mẫu (allocate).' },
    { id: 'ps5', slot: 'be + Adv + [ ___ ]', s: 'Public transport is becoming increasingly ___ in megacities.', opts: ['afford (v)', 'affordability (n)', 'affordable (adj)', 'affordably (adv)'], ans: 2, exp: 'Sau linking verb "become" + trạng từ "increasingly" cần TÍNH TỪ (affordable).' },
    { id: 'ps6', slot: 'Prep (in/by/for) + [ ___ ]', s: 'Cities cut emissions by ___ heavily in electric rail networks.', opts: ['invest (v)', 'investment (n)', 'investing (V-ing)', 'investor (n)'], ans: 2, exp: 'Sau giới từ "by" + có tân ngữ phía sau ("in electric rail") dùng V-ing (investing).' },
    { id: 'ps7', slot: 'have + [ ___ ] + V3', s: 'Digital platforms have ___ altered how news is consumed.', opts: ['fundamental (adj)', 'fundament (n)', 'fundamentally (adv)', 'fundamentals (n)'], ans: 2, exp: 'Giữa trợ động từ "have" và phân từ "altered" cần TRẠNG TỪ (fundamentally).' },
    { id: 'ps8', slot: 'Adj + [ ___ ] (Chủ ngữ)', s: 'Strict environmental ___ can curb industrial river pollution.', opts: ['regulate (v)', 'regulatory (adj)', 'regulation (n)', 'regulated (adj)'], ans: 2, exp: 'Sau tính từ "environmental" làm chủ ngữ cho "can curb" cần DANH TỪ (regulation).' },
    { id: 'ps9', slot: 'remain + [ ___ ]', s: 'Untreated chemical waste remains ___ to marine life for decades.', opts: ['hazard (n)', 'hazardous (adj)', 'hazardously (adv)', 'hazards (n)'], ans: 1, exp: 'Sau động từ nối "remain" (vẫn duy trì trạng thái) cần TÍNH TỪ (hazardous).' },
    { id: 'ps10', slot: '[ ___ ] + Adj', s: 'It is ___ viable to power island towns with offshore wind.', opts: ['economy (n)', 'economic (adj)', 'economical (adj)', 'economically (adv)'], ans: 3, exp: 'Đứng trước tính từ "viable" để bổ nghĩa cho nó phải dùng TRẠNG TỪ (economically).' },
    { id: 'ps11', slot: 'help + [ ___ ] + O', s: 'Urban parks help ___ the urban heat island effect.', opts: ['mitigation (n)', 'mitigate (v)', 'mitigated (adj)', 'mitigating (V-ing)'], ans: 1, exp: 'Cấu trúc "help + (to) V nguyên mẫu" → help mitigate.' },
    { id: 'ps12', slot: 'Lack of + [ ___ ]', s: 'Lack of ___ often undermines long-term language mastery.', opts: ['consistent (adj)', 'consistently (adv)', 'consistency (n)', 'consist (v)'], ans: 2, exp: 'Sau cụm giới từ "Lack of" bắt buộc dùng DANH TỪ (consistency).' }
  ];

  function mountPosStudio() {
    const host = document.getElementById('tab-vocab');
    if (!host || document.getElementById('v43-pos-studio')) return;
    const box = document.createElement('div');
    box.id = 'v43-pos-studio';
    box.className = 'v43-box';
    host.appendChild(box);

    let mode = 'matrix';
    let fIdx = 0;
    let sIdx = 0;

    function render() {
      const prog = loadProg();
      const doneFam = POS_FAMILIES.filter(x => prog['v43_' + x.id]).length;
      const doneSlot = POS_SLOTS.filter(x => prog['v43_' + x.id]).length;

      let inner = '';
      if (mode === 'matrix') {
        const it = POS_FAMILIES[fIdx];
        const allWords = [it.n, it.v, it.adj, it.adv].filter(Boolean).join('. ');
        inner = `
          <div class="v43-card">
            <div class="v43-row v43-space" style="margin-bottom:8px">
              <div>
                <span class="v43-pill">Gốc ${fIdx + 1}/${POS_FAMILIES.length}: ${esc(it.root)}</span>
                <strong style="margin-left:8px;font-size:14px">${esc(it.vi)}</strong>
              </div>
              <div class="v43-row">
                <button type="button" class="v43-btn" id="v43-pf-hear">🔊 Nghe cả họ</button>
                <button type="button" class="v43-btn" id="v43-pf-reveal">👁 Gợi ý</button>
                <button type="button" class="v43-btn" id="v43-pf-prev">←</button>
                <button type="button" class="v43-btn v43-btn-pri" id="v43-pf-next">Gốc tiếp →</button>
              </div>
            </div>
            <div class="v43-grid">
              <div><label class="v43-sub"><strong>Noun (n)</strong></label><input class="v43-in" id="v43-pf-n" ${it.n ? '' : 'disabled placeholder="(không phổ biến)"'} placeholder="Gõ danh từ..." autocomplete="off" /></div>
              <div><label class="v43-sub"><strong>Verb (v)</strong></label><input class="v43-in" id="v43-pf-v" ${it.v ? '' : 'disabled placeholder="(không phổ biến)"'} placeholder="Gõ động từ..." autocomplete="off" /></div>
              <div><label class="v43-sub"><strong>Adjective (adj)</strong></label><input class="v43-in" id="v43-pf-adj" ${it.adj ? '' : 'disabled placeholder="(không phổ biến)"'} placeholder="Gõ tính từ..." autocomplete="off" /></div>
              <div><label class="v43-sub"><strong>Adverb (adv)</strong></label><input class="v43-in" id="v43-pf-adv" ${it.adv ? '' : 'disabled placeholder="(không phổ biến)"'} placeholder="Gõ trạng từ..." autocomplete="off" /></div>
            </div>
            <div class="v43-row v43-space" style="margin-top:10px">
              <span class="v43-sub">💡 ${esc(it.tip)}</span>
              <button type="button" class="v43-btn v43-btn-ok" id="v43-pf-chk">✓ Chấm 4 từ loại (+15 XP)</button>
            </div>
            <div id="v43-pf-fb" class="v43-fb" style="display:none"></div>
          </div>
        `;
        box.innerHTML = headerHtml(doneFam, doneSlot) + inner;
        wireTabs();
        box.querySelector('#v43-pf-hear').onclick = () => speak(allWords, 'en-GB', 0.88);
        box.querySelector('#v43-pf-prev').onclick = () => { fIdx = (fIdx - 1 + POS_FAMILIES.length) % POS_FAMILIES.length; render(); };
        box.querySelector('#v43-pf-next').onclick = () => { fIdx = (fIdx + 1) % POS_FAMILIES.length; render(); };
        box.querySelector('#v43-pf-reveal').onclick = () => {
          if (it.n) box.querySelector('#v43-pf-n').value = it.n;
          if (it.v) box.querySelector('#v43-pf-v').value = it.v;
          if (it.adj) box.querySelector('#v43-pf-adj').value = it.adj;
          if (it.adv) box.querySelector('#v43-pf-adv').value = it.adv;
        };
        box.querySelector('#v43-pf-chk').onclick = () => {
          const fields = [['n', it.n], ['v', it.v], ['adj', it.adj], ['adv', it.adv]].filter(([, val]) => !!val);
          let ok = 0;
          fields.forEach(([k, expected]) => {
            const inp = box.querySelector('#v43-pf-' + k);
            const hit = norm(inp.value) === norm(expected);
            inp.classList.remove('ok', 'bad');
            inp.classList.add(hit ? 'ok' : 'bad');
            if (hit) ok++;
          });
          const fb = box.querySelector('#v43-pf-fb');
          fb.style.display = 'block';
          if (ok === fields.length) {
            const fresh = markDone('v43_' + it.id);
            fb.className = 'v43-fb ok';
            fb.innerHTML = `🎉 <strong>Chuẩn xác ${ok}/${fields.length}!</strong>${fresh ? ' (+15 XP đã cộng)' : ''} — Đáp án: <strong>${esc(allWords)}</strong>`;
            speak(allWords, 'en-GB', 0.9);
          } else {
            fb.className = 'v43-fb bad';
            fb.innerHTML = `❌ Đúng ${ok}/${fields.length}. Đáp án chuẩn: <strong>N:</strong> ${esc(it.n || '—')} · <strong>V:</strong> ${esc(it.v || '—')} · <strong>Adj:</strong> ${esc(it.adj || '—')} · <strong>Adv:</strong> ${esc(it.adv || '—')}`;
          }
        };
      } else {
        const it = POS_SLOTS[sIdx];
        inner = `
          <div class="v43-card">
            <div class="v43-row v43-space" style="margin-bottom:8px">
              <span class="v43-pill">Câu ${sIdx + 1}/${POS_SLOTS.length} · Vị trí: ${esc(it.slot)}</span>
              <div class="v43-row">
                <button type="button" class="v43-btn" id="v43-ps-prev">←</button>
                <button type="button" class="v43-btn v43-btn-pri" id="v43-ps-next">Câu tiếp →</button>
              </div>
            </div>
            <div style="font-family:Fraunces,Georgia,serif;font-size:16px;font-weight:700;margin:8px 0 12px">${esc(it.s)}</div>
            <div class="v43-grid">
              ${it.opts.map((o, i) => `<button type="button" class="v43-btn" data-psopt="${i}" style="justify-content:center;padding:10px">${esc(o)}</button>`).join('')}
            </div>
            <div id="v43-ps-fb" class="v43-fb" style="display:none"></div>
          </div>
        `;
        box.innerHTML = headerHtml(doneFam, doneSlot) + inner;
        wireTabs();
        box.querySelector('#v43-ps-prev').onclick = () => { sIdx = (sIdx - 1 + POS_SLOTS.length) % POS_SLOTS.length; render(); };
        box.querySelector('#v43-ps-next').onclick = () => { sIdx = (sIdx + 1) % POS_SLOTS.length; render(); };
        box.querySelectorAll('[data-psopt]').forEach(btn => {
          btn.onclick = () => {
            const pick = Number(btn.dataset.psopt);
            const fb = box.querySelector('#v43-ps-fb');
            fb.style.display = 'block';
            const cleanWord = it.opts[it.ans].split(' ')[0];
            if (pick === it.ans) {
              const fresh = markDone('v43_' + it.id);
              fb.className = 'v43-fb ok';
              fb.innerHTML = `✅ <strong>Chính xác!</strong>${fresh ? ' (+15 XP)' : ''} — ${esc(it.exp)}`;
              speak(it.s.replace('___', cleanWord), 'en-GB', 0.92);
            } else {
              fb.className = 'v43-fb bad';
              fb.innerHTML = `❌ Chưa đúng! Đáp án chuẩn là <strong>${esc(it.opts[it.ans])}</strong>. ${esc(it.exp)}`;
            }
          };
        });
      }
    }

    function headerHtml(doneFam, doneSlot) {
      return `
        <div class="v43-head">
          <div>
            <span class="v43-pill">NÂNG CẤP TỪ LOẠI v43 · WORD-FORM &amp; POS SLOT</span>
            <h3 class="v43-title">🔤 Xưởng Luyện Từ Loại Chuyên Sâu (Gõ 4 Dạng N–V–Adj–Adv &amp; Phản Xạ Vị Trí)</h3>
            <p class="v43-sub">Khắc phục triệt để lỗi dùng sai từ loại trong Writing &amp; Reading Gap-Fill.</p>
          </div>
          <div class="v43-tabs" style="margin:0">
            <button type="button" class="v43-tab ${mode === 'matrix' ? 'active' : ''}" data-pmode="matrix">⌨️ Gõ Họ Từ (${doneFam}/${POS_FAMILIES.length})</button>
            <button type="button" class="v43-tab ${mode === 'slot' ? 'active' : ''}" data-pmode="slot">🎯 Vị Trí Từ Loại (${doneSlot}/${POS_SLOTS.length})</button>
          </div>
        </div>`;
    }
    function wireTabs() {
      box.querySelectorAll('[data-pmode]').forEach(b => b.onclick = () => { mode = b.dataset.pmode; render(); });
    }
    render();
  }

  // =========================================================================
  // MODULE 1 (LISTENING v43): DISTRACTOR & SELF-CORRECTION RADAR (6 ITEMS)
  // =========================================================================
  const LISTEN_TRAPS = [
    { id: 'lt1', part: 'Part 1 · Đổi giá', q: 'Phí tham gia hội thảo dành cho sinh viên là bao nhiêu bảng (£)?', ans: ['18', '18 pounds', 'eighteen'], trapWord: 'thirty pounds', realWord: 'eighteen pounds', audio: 'The standard workshop ticket is thirty pounds, oh sorry, since you are a full-time student, you get the discount rate of eighteen pounds.', exp: 'Bẫy đổi ý sau từ khóa "oh sorry" → bỏ 30, chốt 18.' },
    { id: 'lt2', part: 'Part 1 · Đổi ngày', q: 'Buổi hướng dẫn thư viện được chuyển sang thứ mấy?', ans: ['thursday'], trapWord: 'Tuesday morning', realWord: 'Thursday afternoon', audio: 'Originally the library orientation was scheduled for Tuesday morning, but the hall is under repair, so we moved it to Thursday afternoon.', exp: 'Từ khóa bẫy "Originally ... but ... moved it to" → chốt Thursday.' },
    { id: 'lt3', part: 'Part 2 · Địa điểm', q: 'Cổng vào bãi giữ xe đạp mới nằm cạnh khu vực nào?', ans: ['cafeteria', 'the cafeteria'], trapWord: 'main gate', realWord: 'cafeteria', audio: 'Cyclists used to park near the main gate, however, from this semester the new covered bike racks are located right beside the cafeteria.', exp: 'Bẫy quá khứ "used to ... however" → chốt cafeteria.' },
    { id: 'lt4', part: 'Part 3 · Nghiên cứu', q: 'Hai sinh viên quyết định tập trung khảo sát đối tượng nào?', ans: ['commuters', 'daily commuters'], trapWord: 'retired residents', realWord: 'daily commuters', audio: 'I thought about interviewing retired residents first, yet our tutor advised that daily commuters would give far richer transport data. Let us go with commuters then.', exp: 'Chú ý động từ chốt quyết định cuối: "Let us go with commuters" (nhớ có -s!).' },
    { id: 'lt5', part: 'Part 4 · Bài giảng', q: 'Vật liệu nào giúp giảm nhiệt mái nhà đô thị hiệu quả nhất?', ans: ['reflective paint', 'white paint'], trapWord: 'dark gravel', realWord: 'reflective paint', audio: 'Older buildings relied on dark gravel roofs that trapped solar heat; by contrast, coating rooftops with reflective paint can cut indoor cooling demand by twenty percent.', exp: 'Cụm đối lập "by contrast" dẫn thẳng vào đáp án: reflective paint.' },
    { id: 'lt6', part: 'Part 4 · Số liệu', q: 'Thời lượng ngủ ngắn buổi trưa tối ưu được nhắc tới là bao nhiêu phút?', ans: ['20', 'twenty', '20 minutes'], trapWord: 'ninety minutes', realWord: 'twenty minutes', audio: 'While a ninety-minute nap may cause grogginess, sleep scientists emphasize that a brief twenty-minute rest restores focus without disturbing night sleep.', exp: 'Bẫy mệnh đề nhượng bộ "While 90-minute..." → đáp án thật ở mệnh đề chính: 20.' }
  ];

  function mountListeningV43() {
    const host = document.getElementById('tab-listening');
    if (!host || document.getElementById('v43-listen-studio')) return;
    const box = document.createElement('div');
    box.id = 'v43-listen-studio';
    box.className = 'v43-box';
    host.appendChild(box);

    let idx = 0, accent = 'en-GB', rate = 0.92;
    function render() {
      const it = LISTEN_TRAPS[idx];
      const prog = loadProg();
      const doneCnt = LISTEN_TRAPS.filter(x => prog['v43_' + x.id]).length;
      box.innerHTML = `
        <div class="v43-head">
          <div>
            <span class="v43-pill">NÂNG CẤP LISTENING v43 · RADAR BẪY ĐỔI Ý (${doneCnt}/${LISTEN_TRAPS.length})</span>
            <h3 class="v43-title">🎧 Luyện Bắt Bẫy Tự Sửa (Distractor Radar · Part 1–4)</h3>
            <p class="v43-sub">Nghe kỹ các tín hiệu bẻ lái (<em>actually, sorry, used to, however, while</em>) và gõ đáp án ngắn chuẩn phòng thi máy tính.</p>
          </div>
          <div class="v43-row">
            <select class="v43-sel" id="v43-l-acc" style="width:auto"><option value="en-GB" ${accent==='en-GB'?'selected':''}>UK</option><option value="en-AU" ${accent==='en-AU'?'selected':''}>AU</option><option value="en-US" ${accent==='en-US'?'selected':''}>US</option></select>
            <select class="v43-sel" id="v43-l-rate" style="width:auto"><option value="0.8" ${rate===0.8?'selected':''}>0.8x</option><option value="0.92" ${rate===0.92?'selected':''}>0.92x</option><option value="1.05" ${rate===1.05?'selected':''}>1.05x</option></select>
          </div>
        </div>
        <div class="v43-card">
          <div class="v43-row v43-space" style="margin-bottom:8px">
            <span class="v43-pill">${esc(it.part)} · Câu ${idx + 1}/${LISTEN_TRAPS.length}</span>
            <div class="v43-row">
              <button type="button" class="v43-btn v43-btn-pri" id="v43-l-play">▶ Nghe băng</button>
              <button type="button" class="v43-btn" id="v43-l-prev">←</button>
              <button type="button" class="v43-btn" id="v43-l-next">Câu tiếp →</button>
            </div>
          </div>
          <div style="font-weight:700;font-size:14px;margin-bottom:8px">${esc(it.q)}</div>
          <div class="v43-row">
            <input class="v43-in" id="v43-l-in" placeholder="Gõ đáp án (chú ý số nhiều -s)..." style="flex:1;min-width:180px" autocomplete="off" />
            <button type="button" class="v43-btn v43-btn-ok" id="v43-l-chk">✓ Chấm &amp; Soi bẫy</button>
          </div>
          <div id="v43-l-fb" class="v43-fb" style="display:none"></div>
        </div>
      `;
      box.querySelector('#v43-l-acc').onchange = (e) => { accent = e.target.value; };
      box.querySelector('#v43-l-rate').onchange = (e) => { rate = Number(e.target.value); };
      box.querySelector('#v43-l-play').onclick = () => speak(it.audio, accent, rate);
      box.querySelector('#v43-l-prev').onclick = () => { idx = (idx - 1 + LISTEN_TRAPS.length) % LISTEN_TRAPS.length; render(); };
      box.querySelector('#v43-l-next').onclick = () => { idx = (idx + 1) % LISTEN_TRAPS.length; render(); };
      const check = () => {
        const val = norm(box.querySelector('#v43-l-in').value);
        const hit = it.ans.some(a => norm(a) === val);
        const fb = box.querySelector('#v43-l-fb');
        fb.style.display = 'block';
        let highlighted = esc(it.audio)
          .replace(esc(it.trapWord), `<span class="v43-hl-trap">${esc(it.trapWord)}</span>`)
          .replace(esc(it.realWord), `<span class="v43-hl-ans">${esc(it.realWord)}</span>`);
        if (hit) {
          const fresh = markDone('v43_' + it.id);
          fb.className = 'v43-fb ok';
          fb.innerHTML = `✅ <strong>Chuẩn xác!${fresh ? ' (+15 XP)' : ''}</strong> — ${esc(it.exp)}<div style="margin-top:6px;font-style:italic">${highlighted}</div>`;
        } else {
          fb.className = 'v43-fb bad';
          fb.innerHTML = `❌ Chưa khớp! Đáp án đúng: <strong>${esc(it.ans[0])}</strong>. ${esc(it.exp)}<div style="margin-top:6px;font-style:italic">${highlighted}</div>`;
        }
      };
      box.querySelector('#v43-l-chk').onclick = check;
      box.querySelector('#v43-l-in').onkeydown = (e) => { if (e.key === 'Enter') check(); };
    }
    render();
  }

  // =========================================================================
  // MODULE 2 (READING v43): T/F/NG TRAP BUSTER + PARAPHRASE TYPING (6 ITEMS)
  // =========================================================================
  const READ_TRAPS = [
    { id: 'rt1', trap: 'Bẫy từ cực đoan (only / solely)', text: 'Although electric cars cut tailpipe emissions dramatically, reducing urban pollution also requires expanding public rail and cycling lanes.', stmt: 'Switching to electric cars is the only way to reduce urban air pollution.', ans: 'FALSE', para: 'also requires expanding public rail', exp: 'Đề dùng từ cực đoan "the only way", trái ngược với "also requires..." trong bài → FALSE.' },
    { id: 'rt2', trap: 'Bẫy so sánh không có trong bài', text: 'Vertical farms recycle up to 95 percent of irrigation water and allow leafy greens to be harvested year-round inside city warehouses.', stmt: 'Vertical farms produce better-tasting vegetables than traditional farms.', ans: 'NOT GIVEN', para: 'recycle up to 95 percent', exp: 'Bài chỉ nói tiết kiệm nước và thu hoạch quanh năm, KHÔNG so sánh hương vị ngon hơn → NOT GIVEN.' },
    { id: 'rt3', trap: 'Paraphrase khớp ý 100%', text: 'Lifelong bilingual adults tend to display early symptoms of cognitive decline roughly four years later than monolingual peers.', stmt: 'Speaking two languages regularly can delay age-related memory decline.', ans: 'TRUE', para: 'display early symptoms of cognitive decline', exp: '"Lifelong bilingual" = speaking two languages regularly; "four years later" = delay → TRUE.' },
    { id: 'rt4', trap: 'Bẫy đảo nguyên nhân – kết quả', text: 'Prolonged sleep deprivation impairs working memory and makes students far more prone to careless exam errors.', stmt: 'Making careless exam errors is the main cause of chronic sleep deprivation.', ans: 'FALSE', para: 'impairs working memory', exp: 'Bài nói thiếu ngủ GÂY RA lỗi sai, đề đảo ngược thành lỗi sai gây thiếu ngủ → FALSE.' },
    { id: 'rt5', trap: 'Bẫy suy diễn ngoài bài', text: 'Several Nordic cities now fund coastal mangrove and wetland restoration to absorb storm surges naturally.', stmt: 'All European countries have agreed to replace concrete seawalls by 2035.', ans: 'NOT GIVEN', para: 'several nordic cities', exp: 'Bài chỉ nhắc "several Nordic cities", không hề đề cập toàn bộ châu Âu hay mốc 2035 → NOT GIVEN.' },
    { id: 'rt6', trap: 'Paraphrase phủ định', text: 'Algorithms optimized exclusively for clicks rarely expose readers to unfamiliar or dissenting viewpoints.', stmt: 'Click-driven algorithms seldom show users opinions that challenge their existing beliefs.', ans: 'TRUE', para: 'rarely expose readers', exp: '"rarely" = seldom; "dissenting viewpoints" = opinions that challenge existing beliefs → TRUE.' }
  ];

  function mountReadingV43() {
    const host = document.getElementById('tab-reading');
    if (!host || document.getElementById('v43-read-studio')) return;
    const box = document.createElement('div');
    box.id = 'v43-read-studio';
    box.className = 'v43-box';
    host.appendChild(box);

    let idx = 0;
    function render() {
      const it = READ_TRAPS[idx];
      const prog = loadProg();
      const doneCnt = READ_TRAPS.filter(x => prog['v43_' + x.id]).length;
      box.innerHTML = `
        <div class="v43-head">
          <div>
            <span class="v43-pill">NÂNG CẤP READING v43 · T/F/NG TRAP BUSTER (${doneCnt}/${READ_TRAPS.length})</span>
            <h3 class="v43-title">📖 Xưởng Bẻ Khóa Bẫy T/F/NG + Gõ Khóa Paraphrase</h3>
            <p class="v43-sub">Nhận diện đúng 6 loại bẫy kinh điển (từ cực đoan, đảo nhân–quả, suy diễn ngoài bài) rồi gõ lại cụm bằng chứng để nhớ lâu.</p>
          </div>
          <div class="v43-row">
            <button type="button" class="v43-btn" id="v43-r-prev">←</button>
            <button type="button" class="v43-btn v43-btn-pri" id="v43-r-next">Câu tiếp →</button>
          </div>
        </div>
        <div class="v43-card">
          <span class="v43-pill">${esc(it.trap)} · Câu ${idx + 1}/${READ_TRAPS.length}</span>
          <p style="font-family:Fraunces,Georgia,serif;font-size:15px;line-height:1.7;margin:8px 0;padding:10px;border-radius:10px;background:var(--surface-card,#fff)">${esc(it.text)}</p>
          <div style="font-weight:700;font-size:13.5px;margin-bottom:8px">Nhận định: "${esc(it.stmt)}"</div>
          <div class="v43-row" style="margin-bottom:10px">
            ${['TRUE', 'FALSE', 'NOT GIVEN'].map(o => `<button type="button" class="v43-btn" data-ropt="${o}">${o}</button>`).join('')}
          </div>
          <div class="v43-row">
            <input class="v43-in" id="v43-r-para" placeholder="⌨️ Gõ lại cụm bằng chứng: '${esc(it.para)}'" style="flex:1;min-width:200px" />
            <button type="button" class="v43-btn v43-btn-gold" id="v43-r-parachk">Khóa Paraphrase</button>
          </div>
          <div id="v43-r-fb" class="v43-fb" style="display:none"></div>
        </div>
      `;
      box.querySelector('#v43-r-prev').onclick = () => { idx = (idx - 1 + READ_TRAPS.length) % READ_TRAPS.length; render(); };
      box.querySelector('#v43-r-next').onclick = () => { idx = (idx + 1) % READ_TRAPS.length; render(); };
      box.querySelectorAll('[data-ropt]').forEach(btn => {
        btn.onclick = () => {
          const fb = box.querySelector('#v43-r-fb');
          fb.style.display = 'block';
          if (btn.dataset.ropt === it.ans) {
            const fresh = markDone('v43_' + it.id);
            fb.className = 'v43-fb ok';
            fb.innerHTML = `✅ <strong>Chuẩn xác (${it.ans})!${fresh ? ' (+15 XP)' : ''}</strong> — ${esc(it.exp)}`;
          } else {
            fb.className = 'v43-fb bad';
            fb.innerHTML = `❌ Chưa đúng! Đáp án là <strong>${it.ans}</strong>. ${esc(it.exp)}`;
          }
        };
      });
      box.querySelector('#v43-r-parachk').onclick = () => {
        const val = norm(box.querySelector('#v43-r-para').value);
        const fb = box.querySelector('#v43-r-fb');
        fb.style.display = 'block';
        if (val === norm(it.para)) {
          fb.className = 'v43-fb ok';
          fb.innerHTML = `🎉 Đã khóa cụm bằng chứng <strong>"${esc(it.para)}"</strong> vào trí nhớ!`;
          speak(it.para, 'en-GB', 0.9);
        } else {
          fb.className = 'v43-fb bad';
          fb.innerHTML = `❌ Gõ khớp cụm: <strong>${esc(it.para)}</strong>`;
        }
      };
    }
    render();
  }

  // =========================================================================
  // MODULE 3 (WRITING v43): SENTENCE UPGRADE LAB (5.5 -> 8.0 REWRITE STUDIO)
  // =========================================================================
  const WRITE_REWRITES = [
    { id: 'wr1', skill: 'Nominalization + Hedging', base: 'Many kids use phones too much, so their sleep is very bad.', hint: 'Dùng "Excessive smartphone use" + "is likely to" + "detrimental to".', b75: 'Excessive smartphone use among children often leads to poor sleep quality.', b85: 'Excessive evening screen exposure is likely to exert a detrimental impact on adolescents’ sleep architecture.' },
    { id: 'wr2', skill: 'Concession (Although / While)', base: 'AI is very good for learning, but human teachers are still important.', hint: 'Mở bằng "While / Although" (bỏ "but") + dùng "irreplaceable".', b75: 'Although artificial intelligence personalizes learning effectively, human teachers remain essential.', b85: 'While artificial intelligence can personalize instruction at scale, human educators remain irreplaceable for fostering empathy and critical inquiry.' },
    { id: 'wr3', skill: 'Task 1 Trend + Comparison', base: 'Solar power went up a lot from 2010 to 2025, and coal went down.', hint: 'Dùng "experienced a dramatic surge" + "whereas" + "witnessed a steady decline".', b75: 'Solar power increased sharply between 2010 and 2025, whereas coal usage declined steadily.', b85: 'Between 2010 and 2025, electricity generated from solar sources experienced a dramatic surge, whereas reliance on coal witnessed a steady decline.' },
    { id: 'wr4', skill: 'Inversion (Not only... but also)', base: 'Public transport reduces traffic jams and also makes the air cleaner.', hint: 'Mở bằng "Not only does public transport..." + "alleviate congestion".', b75: 'Public transport not only eases traffic congestion but also improves urban air quality.', b85: 'Not only does reliable public transit alleviate peak-hour congestion, but it also curbs harmful urban carbon emissions.' },
    { id: 'wr5', skill: 'Problem & Solution (Imperative)', base: 'The government must give more money to schools to solve inequality.', hint: 'Dùng "It is imperative that" + "allocate substantial funding" + "narrow the gap".', b75: 'Governments should allocate more funding to public schools to reduce social inequality.', b85: 'It is imperative that policymakers allocate substantial funding to under-resourced schools in order to narrow the socioeconomic attainment gap.' }
  ];

  function mountWritingV43() {
    const host = document.getElementById('tab-writing');
    if (!host || document.getElementById('v43-write-studio')) return;
    const box = document.createElement('div');
    box.id = 'v43-write-studio';
    box.className = 'v43-box';
    host.appendChild(box);

    let idx = 0;
    function render() {
      const it = WRITE_REWRITES[idx];
      const prog = loadProg();
      const doneCnt = WRITE_REWRITES.filter(x => prog['v43_' + x.id]).length;
      box.innerHTML = `
        <div class="v43-head">
          <div>
            <span class="v43-pill">NÂNG CẤP WRITING v43 · REWRITE 5.5 → 8.5 (${doneCnt}/${WRITE_REWRITES.length})</span>
            <h3 class="v43-title">✍️ Xưởng Viết Lại Câu Band 5.5 Lên Band 8.0+ (Chấm Tín Hiệu Học Thuật)</h3>
            <p class="v43-sub">Tự viết lại câu sơ cấp bằng cấu trúc phức &amp; collocation, nhận phản hồi tự động và đối chiếu ngay 2 bản mẫu Band 7.5 &amp; 8.5.</p>
          </div>
          <div class="v43-row">
            <button type="button" class="v43-btn" id="v43-w-prev">←</button>
            <button type="button" class="v43-btn v43-btn-pri" id="v43-w-next">Câu tiếp →</button>
          </div>
        </div>
        <div class="v43-card">
          <span class="v43-pill">${esc(it.skill)} · Bài ${idx + 1}/${WRITE_REWRITES.length}</span>
          <div style="margin:8px 0;padding:9px 11px;border-radius:9px;background:rgba(220,38,38,.08);font-size:13.5px"><strong>Câu gốc (Band 5.5):</strong> "${esc(it.base)}"</div>
          <div class="v43-sub" style="margin-bottom:8px">💡 Gợi ý nâng cấp: ${esc(it.hint)}</div>
          <textarea class="v43-ta" id="v43-w-in" rows="3" placeholder="Viết lại câu trên theo văn phong học thuật Band 7.5–8.5..."></textarea>
          <div class="v43-row v43-space" style="margin-top:8px">
            <button type="button" class="v43-btn" id="v43-w-hear">🔊 Nghe mẫu Band 8.5</button>
            <button type="button" class="v43-btn v43-btn-ok" id="v43-w-chk">✓ Chấm &amp; So sánh mẫu (+15 XP)</button>
          </div>
          <div id="v43-w-fb" class="v43-fb" style="display:none"></div>
        </div>
      `;
      box.querySelector('#v43-w-prev').onclick = () => { idx = (idx - 1 + WRITE_REWRITES.length) % WRITE_REWRITES.length; render(); };
      box.querySelector('#v43-w-next').onclick = () => { idx = (idx + 1) % WRITE_REWRITES.length; render(); };
      box.querySelector('#v43-w-hear').onclick = () => speak(it.b85, 'en-GB', 0.9);
      box.querySelector('#v43-w-chk').onclick = () => {
        const val = box.querySelector('#v43-w-in').value.trim();
        const fb = box.querySelector('#v43-w-fb');
        fb.style.display = 'block';
        if (val.split(/\s+/).length < 8) {
          fb.className = 'v43-fb bad';
          fb.textContent = '⚠️ Em viết đủ ít nhất 8 từ tiếng Anh để hệ thống chấm tín hiệu học thuật nhé!';
          return;
        }
        const low = val.toLowerCase();
        const hasComplex = /\b(although|while|whereas|not only|it is imperative|likely to|detrimental|allocate|alleviate|dramatic|excessive|irreplaceable|consequently)\b/i.test(low);
        const hasWeak = /\b(very good|very bad|a lot|kids|too much|went up|went down)\b/i.test(low);
        const fresh = hasComplex && !hasWeak ? markDone('v43_' + it.id) : false;
        fb.className = hasComplex && !hasWeak ? 'v43-fb ok' : 'v43-fb';
        fb.innerHTML = `
          <div><strong>Đánh giá nhanh:</strong> ${hasComplex ? '✅ Có cấu trúc/từ vựng học thuật' : '⚠️ Nên thêm từ nối/cấu trúc phức (While, Whereas, Not only...)'} · ${hasWeak ? '❌ Còn dính từ văn nói (very good/bad, kids, a lot...)' : '✅ Văn phong học thuật sạch'}${fresh ? ' · +15 XP!' : ''}</div>
          <div style="margin-top:6px"><strong>Mẫu Band 7.5:</strong> <em>${esc(it.b75)}</em></div>
          <div style="margin-top:4px"><strong>Mẫu Band 8.5:</strong> <em>${esc(it.b85)}</em></div>
        `;
      };
    }
    render();
  }

  // =========================================================================
  // MODULE 4 (SPEAKING v43): PART 1-3 FLUENCY & COLLOCATION BUILDER (6 ITEMS)
  // =========================================================================
  const SPEAK_DRILLS = [
    { id: 'sp1', part: 'Part 1', q: 'Do you think you spend too much time on your phone?', chips: ['to be honest', 'gravitate toward', 'cut down on screen time', 'wind down before bed'], model: 'To be honest, I probably check my phone more than I should, especially when I try to wind down before bed. Lately, I have been trying to cut down on screen time by switching to paper books.' },
    { id: 'sp2', part: 'Part 1', q: 'What kind of public transport is most popular in your hometown?', chips: ['rely heavily on', 'during rush hour', 'a practical alternative', 'alleviate congestion'], model: 'Most residents still rely heavily on motorbikes, though electric buses are becoming a practical alternative. Expanding reliable routes would definitely help alleviate congestion during rush hour.' },
    { id: 'sp3', part: 'Part 2', q: 'Describe an app or website that helps you learn something new.', chips: ['spaced repetition', 'game-changer', 'retain vocabulary effortlessly', 'stay consistent'], model: 'One web app that has been a real game-changer for my IELTS preparation uses spaced repetition. Practicing twenty focused minutes daily helps me stay consistent and retain vocabulary effortlessly.' },
    { id: 'sp4', part: 'Part 3', q: 'Why do some people prefer working remotely rather than in an office?', chips: ['work-life balance', 'eliminate long commutes', 'on the flip side', 'informal mentorship'], model: 'The main draw is better work-life balance because remote roles eliminate long commutes. On the flip side, younger staff sometimes miss out on informal mentorship in physical offices.' },
    { id: 'sp5', part: 'Part 3', q: 'Should governments fund public parks more than shopping malls?', chips: ['play a pivotal role in', 'mental well-being', 'accessible to everyone', 'in the long run'], model: 'Absolutely, because green spaces play a pivotal role in mental well-being and remain accessible to everyone regardless of income. In the long run, healthier citizens also reduce hospital costs.' },
    { id: 'sp6', part: 'Part 3', q: 'How might AI change the way children study over the next decade?', chips: ['personalize learning', 'at their own pace', 'critical thinking', 'double-edged sword'], model: 'AI is a double-edged sword: it can personalize learning so students progress at their own pace, yet schools must still prioritize human guidance to nurture critical thinking.' }
  ];

  function mountSpeakingV43() {
    const host = document.getElementById('tab-speaking');
    if (!host || document.getElementById('v43-speak-studio')) return;
    const box = document.createElement('div');
    box.id = 'v43-speak-studio';
    box.className = 'v43-box';
    host.appendChild(box);

    let idx = 0;
    function render() {
      const it = SPEAK_DRILLS[idx];
      const prog = loadProg();
      const doneCnt = SPEAK_DRILLS.filter(x => prog['v43_' + x.id]).length;
      box.innerHTML = `
        <div class="v43-head">
          <div>
            <span class="v43-pill">NÂNG CẤP SPEAKING v43 · COLLOCATION &amp; FLUENCY (${doneCnt}/${SPEAK_DRILLS.length})</span>
            <h3 class="v43-title">🎤 Lò Luyện Nói Kèm Cụm Ăn Điểm Band 7.5–8.5 (Part 1–3)</h3>
            <p class="v43-sub">Bấm từng cụm từ gợi ý để nghe phát âm &amp; chèn vào bài nói, sau đó tự chấm tỷ lệ dùng collocation + từ đệm (um/uh).</p>
          </div>
          <div class="v43-row">
            <button type="button" class="v43-btn" id="v43-s-prev">←</button>
            <button type="button" class="v43-btn v43-btn-pri" id="v43-s-next">Câu tiếp →</button>
          </div>
        </div>
        <div class="v43-card">
          <div class="v43-row v43-space" style="margin-bottom:6px">
            <span class="v43-pill">${esc(it.part)} · Câu ${idx + 1}/${SPEAK_DRILLS.length}</span>
            <div class="v43-row">
              <button type="button" class="v43-btn" id="v43-s-hearq">🔊 Nghe câu hỏi</button>
              <button type="button" class="v43-btn v43-btn-gold" id="v43-s-hearm">🔊 Nghe mẫu 8.0</button>
            </div>
          </div>
          <div style="font-family:Fraunces,Georgia,serif;font-size:15.5px;font-weight:700;margin-bottom:8px">${esc(it.q)}</div>
          <div class="v43-row" style="margin-bottom:8px">
            <span class="v43-sub">Bấm để nghe &amp; chèn cụm:</span>
            ${it.chips.map(c => `<button type="button" class="v43-chip" data-schip="${esc(c)}">+ ${esc(c)}</button>`).join('')}
          </div>
          <textarea class="v43-ta" id="v43-s-in" rows="3" placeholder="Gõ nhanh câu trả lời Speaking của em (cố gắng lồng ít nhất 2 cụm gợi ý ở trên)..."></textarea>
          <div class="v43-row v43-space" style="margin-top:8px">
            <button type="button" class="v43-btn" id="v43-s-mic">🎙 Nói trực tiếp (Mic)</button>
            <button type="button" class="v43-btn v43-btn-ok" id="v43-s-chk">✓ Chấm Speaking (+15 XP)</button>
          </div>
          <div id="v43-s-fb" class="v43-fb" style="display:none"></div>
        </div>
      `;
      box.querySelector('#v43-s-prev').onclick = () => { idx = (idx - 1 + SPEAK_DRILLS.length) % SPEAK_DRILLS.length; render(); };
      box.querySelector('#v43-s-next').onclick = () => { idx = (idx + 1) % SPEAK_DRILLS.length; render(); };
      box.querySelector('#v43-s-hearq').onclick = () => speak(it.q, 'en-GB', 0.92);
      box.querySelector('#v43-s-hearm').onclick = () => speak(it.model, 'en-GB', 0.9);
      const ta = box.querySelector('#v43-s-in');
      box.querySelectorAll('[data-schip]').forEach(c => {
        c.onclick = () => {
          const phrase = c.dataset.schip;
          speak(phrase, 'en-GB', 0.9);
          ta.value = (ta.value.trim() ? ta.value.trim() + ' ' : '') + phrase;
          ta.focus();
        };
      });
      box.querySelector('#v43-s-mic').onclick = () => {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        const fb = box.querySelector('#v43-s-fb');
        if (!SR) { fb.style.display = 'block'; fb.className = 'v43-fb'; fb.textContent = 'Trình duyệt hiện tại không bật micro tự động — em cứ gõ tay vào ô trên rồi bấm Chấm nhé!'; return; }
        const sr = new SR();
        sr.lang = 'en-GB';
        fb.style.display = 'block'; fb.className = 'v43-fb'; fb.textContent = '🎙 Đang nghe em nói...';
        sr.onresult = (ev) => {
          const t = ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : '';
          ta.value = (ta.value.trim() ? ta.value.trim() + ' ' : '') + t;
          fb.textContent = '✅ Đã ghi nhận giọng nói! Bấm "✓ Chấm Speaking" để xem nhận xét.';
        };
        sr.onerror = () => { fb.textContent = '⚠️ Không nhận được micro — kiểm tra quyền micro trình duyệt.'; };
        sr.start();
      };
      box.querySelector('#v43-s-chk').onclick = () => {
        const txt = ta.value.trim();
        const fb = box.querySelector('#v43-s-fb');
        fb.style.display = 'block';
        const wc = txt ? txt.split(/\s+/).length : 0;
        if (wc < 10) { fb.className = 'v43-fb bad'; fb.textContent = '⚠️ Câu trả lời hơi ngắn (<10 từ). Em mở rộng thêm Lý do + Ví dụ nhé!'; return; }
        const low = txt.toLowerCase();
        const used = it.chips.filter(c => low.includes(c.toLowerCase()));
        const fillers = (low.match(/\b(um|uh|er|like|you know)\b/g) || []).length;
        const fresh = used.length >= 2 ? markDone('v43_' + it.id) : false;
        fb.className = used.length >= 2 ? 'v43-fb ok' : 'v43-fb';
        fb.innerHTML = `
          <div><strong>Kết quả:</strong> ${wc} từ · Dùng <strong>${used.length}/${it.chips.length}</strong> cụm ăn điểm (${used.join(', ') || 'chưa dùng cụm nào'}) · <strong>${fillers}</strong> từ đệm.${fresh ? ' (+15 XP!)' : ''}</div>
          <div style="margin-top:6px"><strong>Gợi ý Band 8.0:</strong> <em>"${esc(it.model)}"</em></div>
        `;
      };
    }
    render();
  }

  function bootV43() {
    mountPosStudio();
    mountListeningV43();
    mountReadingV43();
    mountWritingV43();
    mountSpeakingV43();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootV43);
  else bootV43();
})();
