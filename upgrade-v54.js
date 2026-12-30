/* ==========================================================================
   Lucas Band 8.0 — Upgrade v54:
   AIO English Separated Sub-View Architecture for ALL 4 IELTS Skills:
   - Listening: Bài Nghe | Bẫy Tự Sửa Lời | Chép Chính Tả (Dictation HD)
   - Reading:   Bài Đọc  | Giải Mã T/F/NG | Đọc Lướt Scanning 60s
   - Writing:   Phòng Viết | Khung Band 8.0 | Nâng Cấp Câu 5.5 -> 8.0
   - Speaking:  Luyện Nói | Idioms Bản Xứ | Thi Giả Lập Part 2 (1p -> 2p)
   ========================================================================== */
(() => {
  'use strict';

  const esc = (s) => String(s || '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));

  const say = (text, accent = 'en-GB', rate = 0.9) => {
    if (typeof window.v52SpeakHD === 'function') window.v52SpeakHD(text, accent, rate);
    else if (typeof window.speakText === 'function') window.speakText(text, accent, rate);
  };

  /* Helper: Wrap a skill tab with a clean AIO Segmented Sub-View Switcher */
  function attachSubViewBar(tabEl, barId, views) {
    if (!tabEl || document.getElementById(barId)) return;

    // Collect existing original children (excluding our dedicated panels)
    const dedicatedIds = new Set(views.map((v) => v.elId).filter(Boolean));
    const originalNodes = Array.from(tabEl.children).filter((ch) => !dedicatedIds.has(ch.id));

    const bar = document.createElement('div');
    bar.id = barId;
    bar.className = 'v54-subbar';
    bar.setAttribute('role', 'tablist');
    tabEl.insertBefore(bar, tabEl.firstChild);

    let activeId = views[0].id;

    const applyView = (nextId) => {
      activeId = nextId;
      bar.querySelectorAll('.v54-subtab').forEach((b) => {
        const on = b.dataset.v54v === activeId;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });

      const isMain = activeId === views[0].id;
      originalNodes.forEach((n) => {
        if (isMain) n.removeAttribute('data-v54-hidden');
        else n.setAttribute('data-v54-hidden', '1');
      });

      views.slice(1).forEach((v) => {
        const el = document.getElementById(v.elId);
        if (!el) return;
        if (v.id === activeId) el.removeAttribute('data-v54-hidden');
        else el.setAttribute('data-v54-hidden', '1');
      });
    };

    bar.innerHTML = views.map((v, i) => `
      <button type="button" role="tab" class="v54-subtab ${i === 0 ? 'active' : ''}" data-v54v="${v.id}" aria-selected="${i === 0 ? 'true' : 'false'}">
        ${esc(v.label)}
      </button>
    `).join('');

    bar.querySelectorAll('.v54-subtab').forEach((b) => {
      b.onclick = () => {
        const next = b.dataset.v54v;
        if (document.startViewTransition) document.startViewTransition(() => applyView(next));
        else applyView(next);
      };
    });

    applyView(views[0].id);
  }

  /* ========================================================================
     1. LISTENING: Dedicated Dictation HD Lab + Separated Sub-Views
     ======================================================================== */
  function setupListening() {
    const tab = document.getElementById('tab-listening');
    if (!tab) return;

    if (!document.getElementById('v54-listen-dictation')) {
      const items = [
        { en: 'The library will close at six thirty on Friday evening.', vi: 'Thư viện sẽ đóng cửa lúc 6 giờ 30 tối thứ Sáu.' },
        { en: 'Please bring your student card to confirm your booking.', vi: 'Vui lòng mang theo thẻ sinh viên để xác nhận đặt chỗ.' },
        { en: 'Renewable energy investment has doubled over the past decade.', vi: 'Đầu tư vào năng lượng tái tạo đã tăng gấp đôi trong thập kỷ qua.' },
        { en: 'Participants are advised to arrive fifteen minutes before the briefing.', vi: 'Người tham gia được khuyên đến trước buổi phổ biến 15 phút.' },
        { en: 'Urban planners prioritize public transit to reduce carbon emissions.', vi: 'Các nhà quy hoạch đô thị ưu tiên giao thông công cộng để giảm khí thải carbon.' }
      ];
      let idx = 0;
      const box = document.createElement('section');
      box.id = 'v54-listen-dictation';
      box.className = 'v54-panel';
      tab.appendChild(box);

      const render = (checked = false, userVal = '') => {
        const cur = items[idx];
        const norm = (s) => s.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
        const ok = checked && norm(userVal) === norm(cur.en);
        box.innerHTML = `
          <div class="v52-studio-hdr">
            <div>
              <span class="v51-j-badge">✍️ CHÉP CHÍNH TẢ IELTS (DICTATION HD)</span>
              <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin-top:5px">Nghe giọng HD → Gõ lại chính xác từng từ (Câu ${idx + 1}/${items.length})</h3>
            </div>
            <div style="display:flex;gap:6px">
              <button type="button" class="v52-vbtn pri" id="v54-d-play">🔊 Nghe chuẩn</button>
              <button type="button" class="v52-vbtn" id="v54-d-slow">🐢 Chậm 0.72x</button>
            </div>
          </div>
          <div style="font-size:13px;font-weight:600;margin-bottom:10px">🇻🇳 Nghĩa câu: ${esc(cur.vi)}</div>
          <input id="v54-d-inp" class="v54-input" value="${esc(userVal)}" placeholder="Nghe xong và gõ lại câu tiếng Anh tại đây..." autocomplete="off" />
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;margin-top:10px">
            <div style="display:flex;gap:6px">
              <button type="button" class="v52-vbtn pri" id="v54-d-check">✓ Kiểm tra</button>
              <button type="button" class="v52-vbtn" id="v54-d-ans">👁️ Xem đáp án</button>
            </div>
            <button type="button" class="v52-vbtn" id="v54-d-next">Câu tiếp →</button>
          </div>
          <div id="v54-d-fb" style="margin-top:10px;font-size:12.5px">
            ${checked ? (ok
              ? `<div style="color:#15803D;font-weight:700">✅ Chính xác 100%! "${esc(cur.en)}"</div>`
              : `<div style="color:#B91C1C;font-weight:700">❌ Chưa khớp hoàn toàn. Đáp án chuẩn: <span style="color:var(--accent)">${esc(cur.en)}</span></div>`) : ''}
          </div>
        `;
        box.querySelector('#v54-d-play').onclick = () => say(cur.en, 'en-GB', 0.92);
        box.querySelector('#v54-d-slow').onclick = () => say(cur.en, 'en-GB', 0.72);
        box.querySelector('#v54-d-check').onclick = () => render(true, box.querySelector('#v54-d-inp').value);
        box.querySelector('#v54-d-ans').onclick = () => {
          box.querySelector('#v54-d-fb').innerHTML = `<div style="color:var(--accent);font-weight:700">📖 Đáp án: ${esc(cur.en)}</div>`;
        };
        box.querySelector('#v54-d-next').onclick = () => { idx = (idx + 1) % items.length; render(false, ''); say(items[idx].en, 'en-GB', 0.92); };
      };
      render();
    }

    attachSubViewBar(tab, 'v54-bar-listening', [
      { id: 'main', label: '🎧 Bài Nghe IELTS' },
      { id: 'traps', label: '🎯 Bẫy Tự Sửa Lời', elId: 'v52-listen-traps' },
      { id: 'dictation', label: '✍️ Chép Chính Tả HD', elId: 'v54-listen-dictation' }
    ]);
  }

  /* ========================================================================
     2. READING: Dedicated Scanning 60s Lab + Separated Sub-Views
     ======================================================================== */
  function setupReading() {
    const tab = document.getElementById('tab-reading');
    if (!tab) return;

    if (!document.getElementById('v54-read-scan')) {
      const drills = [
        {
          title: 'Vertical Farming in Megacities',
          text: 'Vertical farms use up to 95 percent less water than conventional open-field agriculture. However, their high electricity consumption for artificial LED lighting remains the primary barrier to lowering retail prices for urban consumers.',
          q: 'Theo đoạn văn, rào cản CHÍNH khiến giá bán lẻ của nông trại thẳng đứng còn cao là gì?',
          opts: ['Lượng nước tiêu thụ quá lớn', 'Lượng điện tiêu thụ cao cho đèn LED nhân tạo', 'Thiếu diện tích đất ở thành phố'],
          ans: 1,
          explain: 'Từ khóa paraphrase: "primary barrier to lowering retail prices" = "high electricity consumption for artificial LED lighting".'
        },
        {
          title: 'Sleep & Memory Consolidation',
          text: 'Neuroscientists discovered that deep slow-wave sleep plays a decisive role in transferring fragile short-term memories from the hippocampus to permanent storage in the neocortex.',
          q: 'Giai đoạn ngủ sâu sóng chậm (deep slow-wave sleep) giúp làm gì?',
          opts: ['Xóa bỏ hoàn toàn trí nhớ ngắn hạn', 'Chuyển ký ức ngắn hạn sang lưu trữ dài hạn ở vỏ não mới', 'Tăng tốc độ đọc chữ ban ngày'],
          ans: 1,
          explain: 'Đọc lướt tìm "slow-wave sleep" → "transferring fragile short-term memories ... to permanent storage in the neocortex".'
        }
      ];
      let dIdx = 0;
      const box = document.createElement('section');
      box.id = 'v54-read-scan';
      box.className = 'v54-panel';
      tab.appendChild(box);

      const render = (picked = null) => {
        const d = drills[dIdx];
        box.innerHTML = `
          <div class="v52-studio-hdr">
            <div>
              <span class="v51-j-badge">⚡ LUYỆN SCANNING 60 GIÂY CHUẨN IELTS READING</span>
              <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin-top:5px">${esc(d.title)}</h3>
            </div>
            <div style="display:flex;gap:6px">
              <button type="button" class="v52-vbtn" id="v54-sc-say">🔊 Nghe đoạn</button>
              <button type="button" class="v52-vbtn pri" id="v54-sc-next">Bài tiếp →</button>
            </div>
          </div>
          <p style="font-family:'Fraunces',Georgia,serif;font-size:15px;line-height:1.7;padding:12px 14px;border-radius:14px;background:var(--surface-muted);border:1px solid var(--border-subtle)">${esc(d.text)}</p>
          <div style="font-size:13px;font-weight:700;margin:12px 0 8px">❓ ${esc(d.q)}</div>
          <div style="display:flex;flex-direction:column;gap:7px">
            ${d.opts.map((o, i) => `
              <button type="button" class="v52-vbtn" data-opt="${i}" style="justify-content:flex-start;padding:9px 12px;text-align:left;${picked === i ? (i === d.ans ? 'border-color:#15803D;background:rgba(21,128,61,0.12);color:#15803D' : 'border-color:#B91C1C;background:rgba(185,28,28,0.1);color:#B91C1C') : ''}">
                ${String.fromCharCode(65 + i)}. ${esc(o)}
              </button>
            `).join('')}
          </div>
          ${picked !== null ? `<div style="margin-top:10px;font-size:12.5px;color:var(--accent);font-weight:600">💡 ${esc(d.explain)}</div>` : ''}
        `;
        box.querySelector('#v54-sc-say').onclick = () => say(d.text, 'en-GB', 0.9);
        box.querySelector('#v54-sc-next').onclick = () => { dIdx = (dIdx + 1) % drills.length; render(null); };
        box.querySelectorAll('[data-opt]').forEach((b) => {
          b.onclick = () => render(Number(b.dataset.opt));
        });
      };
      render();
    }

    attachSubViewBar(tab, 'v54-bar-reading', [
      { id: 'main', label: '📖 Đọc Hiểu & Highlight' },
      { id: 'tfng', label: '🔍 Giải Mã T/F/NG', elId: 'v52-read-paraphrase' },
      { id: 'scan', label: '⚡ Luyện Scanning', elId: 'v54-read-scan' }
    ]);
  }

  /* ========================================================================
     3. WRITING: Band 5.5 -> 8.0 Sentence Upgrade Lab + Separated Sub-Views
     ======================================================================== */
  function setupWriting() {
    const tab = document.getElementById('tab-writing');
    if (!tab) return;

    if (!document.getElementById('v54-write-upgrade')) {
      const pairs = [
        {
          topic: 'Education & AI',
          low: 'AI is very good for students because it helps them learn faster and get better grades.',
          high: 'Artificial intelligence offers substantial pedagogical benefits by personalizing instruction and accelerating academic progress.',
          vi: 'Trí tuệ nhân tạo mang lại lợi ích sư phạm đáng kể bằng cách cá nhân hóa giảng dạy và đẩy nhanh tiến bộ học thuật.',
          note: 'Nâng "very good" → "substantial pedagogical benefits"; "helps learn faster" → "accelerating academic progress".'
        },
        {
          topic: 'Environment',
          low: 'The government should make strict laws to stop factories from making the air dirty.',
          high: 'Authorities ought to enforce stringent environmental regulations to curb industrial air pollution.',
          vi: 'Chính quyền nên thực thi các quy định môi trường nghiêm ngặt nhằm kiềm chế ô nhiễm không khí công nghiệp.',
          note: 'Nâng "make strict laws" → "enforce stringent regulations"; "stop ... dirty" → "curb industrial air pollution".'
        },
        {
          topic: 'Urban Life',
          low: 'Many people move to big cities so houses become very expensive and roads are crowded.',
          high: 'Rapid rural-to-urban migration has exacerbated housing unaffordability and severe traffic congestion.',
          vi: 'Làn sóng di cư nhanh từ nông thôn ra thành thị đã làm trầm trọng thêm tình trạng nhà ở đắt đỏ và ùn tắc giao thông.',
          note: 'Dùng Danh từ hóa (Nominalization) rút gọn 2 mệnh đề rời rạc thành 1 câu học thuật Band 8.5.'
        }
      ];
      const box = document.createElement('section');
      box.id = 'v54-write-upgrade';
      box.className = 'v54-panel';
      box.innerHTML = `
        <div class="v52-studio-hdr">
          <div>
            <span class="v51-j-badge">🔄 NÂNG CẤP CÂU TỪ BAND 5.5 LÊN BAND 8.0+</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin-top:5px">So sánh trực diện cách viết phổ thông vs. Giám khảo Band 8.0</h3>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:12px">
          ${pairs.map((p, i) => `
            <div class="v52-mini-card">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <span class="v51-keycap">${esc(p.topic)}</span>
                <button type="button" class="v52-vbtn pri" data-up-say="${i}">🔊 Nghe câu Band 8.0</button>
              </div>
              <div class="v54-upgrade-pair">
                <div class="v54-band-box low">
                  <div style="font-size:10.5px;font-weight:800;color:#B91C1C;margin-bottom:3px">❌ BAND 5.5 (Phổ thông)</div>
                  <div>${esc(p.low)}</div>
                </div>
                <div class="v54-band-box high">
                  <div style="font-size:10.5px;font-weight:800;color:#0E5A54;margin-bottom:3px">✅ BAND 8.0+ (Học thuật)</div>
                  <div style="font-weight:700">${esc(p.high)}</div>
                </div>
              </div>
              <div style="font-size:12px;margin-top:7px">🇻🇳 ${esc(p.vi)}</div>
              <div style="font-size:11.5px;color:var(--accent);font-weight:600;margin-top:4px">💡 ${esc(p.note)}</div>
            </div>
          `).join('')}
        </div>
      `;
      tab.appendChild(box);
      box.querySelectorAll('[data-up-say]').forEach((b) => {
        b.onclick = () => say(pairs[Number(b.dataset.upSay)].high, 'en-GB', 0.9);
      });
    }

    attachSubViewBar(tab, 'v54-bar-writing', [
      { id: 'main', label: '✍️ Phòng Viết & Chấm AI' },
      { id: 'blueprint', label: '📊 Task 1 & Khung PEEL', elId: 'v52-write-blueprint' },
      { id: 'upgrade', label: '🔄 Nâng Cấp 5.5 → 8.0', elId: 'v54-write-upgrade' }
    ]);
  }

  /* ========================================================================
     4. SPEAKING: Part 2 Cue Card Simulator (1m -> 2m) + Separated Sub-Views
     ======================================================================== */
  function setupSpeaking() {
    const tab = document.getElementById('tab-speaking');
    if (!tab) return;

    if (!document.getElementById('v54-speak-part2')) {
      const cues = [
        {
          title: 'Describe a skill you learned that helped you in daily life',
          bullets: ['What the skill is', 'When and how you learned it', 'How you use it regularly', 'And explain why it has been valuable to you'],
          sample: 'Off the top of my head, one practical skill that genuinely transformed my daily routine is touch-typing in English. I picked it up two years ago to prepare for the computer-delivered IELTS exam, and what struck me most was how effortlessly my ideas flowed once I stopped looking at the keyboard.'
        },
        {
          title: 'Describe a quiet place in your city where you like to study or relax',
          bullets: ['Where it is located', 'How often you go there', 'What you usually do there', 'And explain why you find it peaceful'],
          sample: 'A tranquil spot I frequently visit is a small botanical café tucked away near the riverside. Unlike bustling downtown malls, its warm lighting and greenery create an atmosphere that is deeply conducive to focused reading.'
        }
      ];
      let cIdx = 0;
      let timerId = null;
      let secLeft = 60;
      let phase = 'prep';

      const box = document.createElement('section');
      box.id = 'v54-speak-part2';
      box.className = 'v54-panel';
      tab.appendChild(box);

      const render = () => {
        const c = cues[cIdx];
        const mm = String(Math.floor(secLeft / 60)).padStart(2, '0');
        const ss = String(secLeft % 60).padStart(2, '0');
        box.innerHTML = `
          <div class="v52-studio-hdr">
            <div>
              <span class="v51-j-badge">⏱️ PHÒNG THI GIẢ LẬP SPEAKING PART 2</span>
              <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin-top:5px">${esc(c.title)}</h3>
            </div>
            <span class="v51-keycap" style="font-size:14px;padding:6px 12px">${phase === 'prep' ? '📝 Chuẩn bị' : '🎙️ Nói'} · ${mm}:${ss}</span>
          </div>
          <ul style="margin:0 0 12px 18px;font-size:13px;line-height:1.65;color:var(--text-primary)">
            ${c.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}
          </ul>
          <div style="display:flex;flex-wrap:wrap;gap:7px;margin-bottom:12px">
            <button type="button" class="v52-vbtn pri" id="v54-p2-prep">📝 Bắt đầu 1 phút chuẩn bị</button>
            <button type="button" class="v52-vbtn" id="v54-p2-talk">🎙️ Bắt đầu 2 phút nói</button>
            <button type="button" class="v52-vbtn" id="v54-p2-sample">🔊 Nghe bài mẫu Band 8.0</button>
            <button type="button" class="v52-vbtn" id="v54-p2-next">Đổi đề →</button>
          </div>
          <div style="padding:11px 13px;border-radius:14px;background:var(--surface-muted);border:1px solid var(--border-subtle);font-size:12.5px;line-height:1.55">
            <strong>🌟 Mở bài mẫu Band 8.0:</strong> “${esc(c.sample)}”
          </div>
        `;
        const startTimer = (nextPhase, totalSec) => {
          if (timerId) clearInterval(timerId);
          phase = nextPhase;
          secLeft = totalSec;
          render();
          timerId = setInterval(() => {
            secLeft--;
            if (secLeft <= 0) {
              clearInterval(timerId);
              timerId = null;
              say(phase === 'prep' ? 'Your preparation time is up. Please begin speaking now.' : 'Thank you. Your two minutes are complete.', 'en-GB', 0.95);
            }
            render();
          }, 1000);
        };
        box.querySelector('#v54-p2-prep').onclick = () => startTimer('prep', 60);
        box.querySelector('#v54-p2-talk').onclick = () => startTimer('talk', 120);
        box.querySelector('#v54-p2-sample').onclick = () => say(c.sample, 'en-GB', 0.92);
        box.querySelector('#v54-p2-next').onclick = () => {
          if (timerId) { clearInterval(timerId); timerId = null; }
          cIdx = (cIdx + 1) % cues.length;
          phase = 'prep';
          secLeft = 60;
          render();
        };
      };
      render();
    }

    attachSubViewBar(tab, 'v54-bar-speaking', [
      { id: 'main', label: '🎙️ Luyện Nói Part 1–3' },
      { id: 'idioms', label: '💬 Idioms Bản Xứ', elId: 'v52-speak-natural' },
      { id: 'part2', label: '⏱️ Giả Lập Part 2', elId: 'v54-speak-part2' }
    ]);
  }

  function boot() {
    // Wait a tick so v52 panels are already appended before we group them into clean sub-views
    setTimeout(() => {
      setupListening();
      setupReading();
      setupWriting();
      setupSpeaking();
    }, 120);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
