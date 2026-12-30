/* ==========================================================================
   Lucas Band 8.0 — Upgrade v57:
   1. Windows Desktop Pro Controls & Navigation Engine:
      - Unified Keyboard Navigation across Flashcard, Deep Typing, Table, Sub-views & Tabs
      - Alt+1..9 instant tab switch · Shift+←/→ switch sub-views · ←/→ prev/next card/word
      - Draggable Floating Buttons (FABs) with saved positions & click-vs-drag protection
      - Header Windows Shortcut & Quick-Nav Popover + Live Key HUD
      - Mouse-wheel horizontal scrolling for subbars
   2. IELTS Ngọc Bách × AIO English 4-Skill Selector & Mastery Studio:
      - Writing: Chọn 6 Dạng Bài Ngọc Bách + Khung 4 Đoạn + Mẫu 8.5 + Drill Chọn Cụm Từ
      - Speaking: Phương Pháp GỘP ĐỀ Ngọc Bách (4 Cốt Truyện -> 25+ Đề Thật) + Part 3 A-R-E-C
      - Reading: Bảng Từ Khóa Paraphrase Ngọc Bách (12 cặp) + Phòng Luyện Chọn Đáp Án & Bắt Bẫy
      - Listening: Phòng Luyện Chọn Đáp Án Part 2 & 3 (Bẫy Đổi Ý) + 12 Từ Tín Hiệu Chuyển Ý
   ========================================================================== */
(() => {
  'use strict';

  const LS_FAB_POS = 'lucas_v57_fab_pos';

  const esc = (s) => String(s || '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));

  const say = (text, accent = 'en-GB', rate = 0.9, onDone = null) => {
    if (typeof window.v52SpeakHD === 'function') window.v52SpeakHD(text, accent, rate, onDone);
    else if (typeof window.speakText === 'function') window.speakText(text, accent, rate, onDone);
  };

  /* Live visual key HUD on Windows */
  let hudTimer = null;
  function showKeyHud(label) {
    let hud = document.getElementById('v57-key-hud');
    if (!hud) {
      hud = document.createElement('div');
      hud.id = 'v57-key-hud';
      document.body.appendChild(hud);
    }
    hud.textContent = label;
    hud.classList.add('show');
    clearTimeout(hudTimer);
    hudTimer = setTimeout(() => hud.classList.remove('show'), 1150);
  }

  /* ========================================================================
     1. WINDOWS DESKTOP PRO KEYBOARD & NAVIGATION ENGINE
     ======================================================================== */
  const TAB_HOTKEYS = [
    { key: '1', tab: 'dashboard', label: 'Tổng quan' },
    { key: '2', tab: 'vocab', label: 'Từ vựng' },
    { key: '3', tab: 'foundation', label: 'Nền tảng 0→4.5' },
    { key: '4', tab: 'listening', label: 'Listening' },
    { key: '5', tab: 'reading', label: 'Reading' },
    { key: '6', tab: 'writing', label: 'Writing' },
    { key: '7', tab: 'speaking', label: 'Speaking' },
    { key: '8', tab: 'grammar', label: 'Ngữ pháp' },
    { key: '9', tab: 'mocktest', label: 'Mock Test' }
  ];

  function getActiveTabEl() {
    return Array.from(document.querySelectorAll('section.tab-panel')).find(
      (sec) => !sec.classList.contains('hidden') && sec.offsetParent !== null
    ) || null;
  }

  function isAnyBlockingModalOpen() {
    const modals = document.querySelectorAll('[id$="Modal"], #cmdPaletteModal, #v57-win-pop');
    for (const m of modals) {
      if (m.tagName === 'DIALOG') {
        if (m.hasAttribute('open')) return true;
        continue;
      }
      if (m.id === 'v57-win-pop') {
        if (m.classList.contains('open')) return true;
        continue;
      }
      if (!m.classList.contains('hidden') && m.offsetParent !== null) return true;
    }
    return false;
  }

  function clickVisible(id) {
    const el = document.getElementById(id);
    if (el && el.offsetParent !== null && !el.disabled) {
      el.click();
      return true;
    }
    return false;
  }

  function cycleActiveSubBar(dir) {
    const activeTab = getActiveTabEl();
    if (!activeTab) return false;
    const bar = activeTab.querySelector('.v54-subbar');
    if (!bar) return false;
    const btns = Array.from(bar.querySelectorAll('.v54-subtab'));
    if (btns.length < 2) return false;
    const cur = btns.findIndex((b) => b.classList.contains('active'));
    const next = (cur + dir + btns.length) % btns.length;
    btns[next].click();
    btns[next].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    showKeyHud(`📑 ${btns[next].textContent.trim()}`);
    return true;
  }

  function switchMainTab(tabName, label) {
    const btn = document.querySelector(`#desktopNav [data-tab="${tabName}"]`) || document.querySelector(`[data-tab="${tabName}"]`);
    if (btn) {
      btn.click();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showKeyHud(`🧭 ${label || tabName}`);
    }
  }

  function initWindowsKeyboardEngine() {
    document.addEventListener('keydown', (e) => {
      const target = e.target;
      const tag = target && target.tagName ? target.tagName.toUpperCase() : '';
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (target && target.isContentEditable);

      // Escape: close all overlays/popups/dialogs cleanly
      if (e.key === 'Escape') {
        const winPop = document.getElementById('v57-win-pop');
        if (winPop && winPop.classList.contains('open')) {
          winPop.classList.remove('open');
          document.getElementById('v57-win-pill')?.classList.remove('active');
        }
        const tapPop = document.getElementById('v56-tap-pop');
        if (tapPop) tapPop.classList.remove('open');
        const v51Pop = document.getElementById('v51-word-pop');
        if (v51Pop) v51Pop.classList.remove('open');
        const dlg = document.getElementById('v39WordModal');
        if (dlg && dlg.hasAttribute('open') && typeof dlg.close === 'function') dlg.close();
        if (isTyping && target && typeof target.blur === 'function') target.blur();
        return;
      }

      // Alt + 1..9: instant switch main tabs (works everywhere on Windows)
      if (e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
        const hit = TAB_HOTKEYS.find((h) => h.key === e.key);
        if (hit) {
          e.preventDefault();
          switchMainTab(hit.tab, hit.label);
          return;
        }
      }

      // Alt + Left/Right or Shift + Left/Right (when not typing): switch sub-views in current skill tab
      if ((e.altKey || (e.shiftKey && !isTyping)) && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        if (cycleActiveSubBar(e.key === 'ArrowRight' ? 1 : -1)) {
          e.preventDefault();
          return;
        }
      }

      if (isTyping || e.ctrlKey || e.metaKey || e.altKey || isAnyBlockingModalOpen()) return;

      // ? key toggles Windows shortcut helper
      if (e.key === '?') {
        e.preventDefault();
        const pill = document.getElementById('v57-win-pill');
        if (pill) pill.click();
        return;
      }

      // Context-aware ArrowLeft / ArrowRight navigation (Deep Typing, Table, Quiz, Sub-views)
      // Note: Flashcard itself is handled by fixed index.html listener; we handle all other views cleanly
      const activeTab = getActiveTabEl();
      if (!activeTab) return;

      if (activeTab.id === 'tab-vocab') {
        const deepView = document.getElementById('vocab-deep-view');
        const tableView = document.getElementById('vocab-table-view');
        const quizView = document.getElementById('vocab-quiz-view');

        if (deepView && !deepView.classList.contains('hidden') && deepView.offsetParent !== null) {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            if (clickVisible('deepNextWordBtn')) showKeyHud('→ Từ gõ tiếp theo');
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            if (clickVisible('deepPrevWordBtn')) showKeyHud('← Từ gõ trước đó');
          } else if (e.key === 'r' || e.key === 'R') {
            e.preventDefault();
            if (clickVisible('deepSpeakUkBtn')) showKeyHud('🔊 Nghe UK');
          }
          return;
        }
        if (tableView && !tableView.classList.contains('hidden') && tableView.offsetParent !== null) {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            if (clickVisible('tableNextBtn')) showKeyHud('→ Trang từ tiếp');
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            if (clickVisible('tablePrevBtn')) showKeyHud('← Trang từ trước');
          }
          return;
        }
        if (quizView && !quizView.classList.contains('hidden') && quizView.offsetParent !== null) {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            if (clickVisible('quizNextBtn')) showKeyHud('→ Câu trắc nghiệm tiếp');
          }
          return;
        }
      } else {
        // Inside Listening, Reading, Writing, Speaking, Foundation: Left/Right switches sub-views smoothly!
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          if (cycleActiveSubBar(e.key === 'ArrowRight' ? 1 : -1)) {
            e.preventDefault();
          }
        }
      }
    });

    // Enable mouse-wheel horizontal scrolling on .v54-subbar for Windows mice
    document.addEventListener('wheel', (e) => {
      const bar = e.target && e.target.closest ? e.target.closest('.v54-subbar') : null;
      if (!bar || bar.scrollWidth <= bar.clientWidth + 4) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        bar.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    }, { passive: false });
  }

  /* ========================================================================
     2. DRAGGABLE FLOATING BUTTONS (FABS) FOR WINDOWS DESKTOP
     ======================================================================== */
  function loadFabPositions() {
    try { return JSON.parse(localStorage.getItem(LS_FAB_POS) || '{}') || {}; }
    catch { return {}; }
  }
  function saveFabPositions(map) {
    try { localStorage.setItem(LS_FAB_POS, JSON.stringify(map)); } catch {}
  }

  function makeDraggableFab(el) {
    if (!el || el.dataset.v57DragBound) return;
    el.dataset.v57DragBound = '1';
    el.classList.add('v57-draggable-fab');
    if (!el.title || !el.title.includes('Kéo')) {
      el.title = `${el.title ? el.title + ' · ' : ''}Kéo thả để di chuyển nút (Nhấn đúp để đặt lại)`;
    }

    const id = el.id || 'fab';
    const applySaved = () => {
      const saved = loadFabPositions()[id];
      if (!saved) return;
      const w = el.offsetWidth || 120;
      const h = el.offsetHeight || 44;
      const x = Math.max(8, Math.min(window.innerWidth - w - 8, saved.x));
      const y = Math.max(64, Math.min(window.innerHeight - h - 12, saved.y));
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.right = 'auto';
      el.style.bottom = 'auto';
    };
    applySaved();
    window.addEventListener('resize', applySaved);

    let dragging = false;
    let moved = false;
    let startX = 0, startY = 0, origX = 0, origY = 0;

    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      dragging = true;
      moved = false;
      const rect = el.getBoundingClientRect();
      startX = e.clientX;
      startY = e.clientY;
      origX = rect.left;
      origY = rect.top;
      el.setPointerCapture?.(e.pointerId);
    });

    el.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 6) {
        moved = true;
        el.classList.add('v57-dragging');
      }
      if (!moved) return;
      const w = el.offsetWidth || 120;
      const h = el.offsetHeight || 44;
      const nx = Math.max(8, Math.min(window.innerWidth - w - 8, origX + dx));
      const ny = Math.max(64, Math.min(window.innerHeight - h - 12, origY + dy));
      el.style.left = `${nx}px`;
      el.style.top = `${ny}px`;
      el.style.right = 'auto';
      el.style.bottom = 'auto';
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove('v57-dragging');
      if (moved) {
        const rect = el.getBoundingClientRect();
        const map = loadFabPositions();
        map[id] = { x: Math.round(rect.left), y: Math.round(rect.top) };
        saveFabPositions(map);
        showKeyHud('📌 Đã lưu vị trí nút nổi');
      }
      try { el.releasePointerCapture?.(e.pointerId); } catch {}
    };
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);

    // Block accidental click immediately after dragging
    el.addEventListener('click', (e) => {
      if (moved) {
        e.preventDefault();
        e.stopImmediatePropagation();
        moved = false;
      }
    }, true);

    el.addEventListener('dblclick', (e) => {
      e.preventDefault();
      const map = loadFabPositions();
      delete map[id];
      saveFabPositions(map);
      el.style.left = '';
      el.style.top = '';
      el.style.right = '';
      el.style.bottom = '';
      showKeyHud('🔄 Đã đặt lại vị trí nút nổi');
    });
  }

  function initDraggableFabs() {
    const ids = ['aiTutorFab', 'lb31-live-fab', 'lb42-fab'];
    const attach = () => ids.forEach((id) => makeDraggableFab(document.getElementById(id)));
    attach();
    setTimeout(attach, 900);
    setTimeout(attach, 2200);
  }

  /* ========================================================================
     3. HEADER WINDOWS SHORTCUT & QUICK-NAV POPOVER
     ======================================================================== */
  function mountWindowsControlPopover() {
    if (document.getElementById('v57-win-pill')) return;

    const pill = document.createElement('button');
    pill.id = 'v57-win-pill';
    pill.type = 'button';
    pill.title = 'Điều khiển & Phím tắt Windows (nhấn ? để mở nhanh)';
    pill.innerHTML = '<span>⌨️</span><span class="hidden md:inline">Phím Windows</span>';

    const anchor = document.getElementById('v56-tap-pill') || document.getElementById('v51-pomo-pill') || document.getElementById('themeToggleBtn');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(pill, anchor);

    const pop = document.createElement('div');
    pop.id = 'v57-win-pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Bảng điều khiển & Phím tắt Windows');
    pop.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
        <div>
          <div style="font-size:10.5px;font-family:'JetBrains Mono',monospace;font-weight:800;color:var(--accent)">WINDOWS PRO CONTROLS</div>
          <h4 style="font-family:'Fraunces',Georgia,serif;font-size:15.5px;font-weight:800;margin:2px 0 0">Phím tắt &amp; Di chuyển mượt trên Windows</h4>
        </div>
        <button type="button" id="v57-win-close" class="v52-vbtn" style="padding:4px 8px">✕</button>
      </div>
      <div style="font-size:11.5px;color:var(--text-secondary);line-height:1.45">
        Đã sửa triệt để lỗi bàn phím không di chuyển được! Em có thể dùng phím cứng HOẶC bấm nút bên dưới:
      </div>
      <div class="v57-kbd-grid">
        <div class="v57-kbd-row"><span>Lật thẻ Flashcard</span><span class="v57-kbd">Space</span></div>
        <div class="v57-kbd-row"><span>Thẻ / Từ / Mục trước-sau</span><span class="v57-kbd">← / →</span></div>
        <div class="v57-kbd-row"><span>Nghe từ / Nghe câu</span><span class="v57-kbd">R / E</span></div>
        <div class="v57-kbd-row"><span>Chấm độ nhớ SM-2</span><span class="v57-kbd">1 – 4</span></div>
        <div class="v57-kbd-row"><span>Đổi phân khu kỹ năng</span><span class="v57-kbd">Alt + ←/→</span></div>
        <div class="v57-kbd-row"><span>Mở bảng lệnh nhanh</span><span class="v57-kbd">Ctrl + K</span></div>
        <div class="v57-kbd-row"><span>Tra từ điển nhanh</span><span class="v57-kbd">Ctrl + /</span></div>
        <div class="v57-kbd-row"><span>Đóng mọi hộp thoại</span><span class="v57-kbd">Esc</span></div>
      </div>
      <div style="margin-top:10px;font-size:11px;font-weight:800;color:var(--text-secondary)">🧭 CHUYỂN NHANH TAB (ALT + 1 → 9)</div>
      <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
        ${TAB_HOTKEYS.map((h) => `<button type="button" class="v52-vbtn" data-v57-go="${h.tab}" style="padding:4px 8px;font-size:11px"><span style="opacity:.7">Alt+${h.key}</span> ${esc(h.label)}</button>`).join('')}
      </div>
      <div style="margin-top:10px;padding-top:9px;border-top:1px dashed var(--border-subtle);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <span style="font-size:11px;color:var(--text-secondary)">🖱️ Mẹo: Kéo thả các nút nổi (Thầy AI...) để dời chỗ</span>
        <button type="button" id="v57-reset-fabs" class="v52-vbtn" style="padding:4px 9px;font-size:11px">🔄 Đặt lại nút nổi</button>
      </div>
    `;
    document.body.appendChild(pop);

    const close = () => {
      pop.classList.remove('open');
      pill.classList.remove('active');
    };
    pill.onclick = (e) => {
      e.stopPropagation();
      const willOpen = !pop.classList.contains('open');
      pop.classList.toggle('open', willOpen);
      pill.classList.toggle('active', willOpen);
    };
    pop.querySelector('#v57-win-close').onclick = close;
    pop.querySelectorAll('[data-v57-go]').forEach((b) => {
      b.onclick = () => {
        const hit = TAB_HOTKEYS.find((x) => x.tab === b.dataset.v57Go);
        switchMainTab(b.dataset.v57Go, hit?.label);
        close();
      };
    });
    pop.querySelector('#v57-reset-fabs').onclick = () => {
      saveFabPositions({});
      ['aiTutorFab', 'lb31-live-fab', 'lb42-fab'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) { el.style.left = ''; el.style.top = ''; el.style.right = ''; el.style.bottom = ''; }
      });
      showKeyHud('🔄 Đã đưa các nút nổi về vị trí mặc định');
    };
    document.addEventListener('click', (e) => {
      if (pop.classList.contains('open') && !pop.contains(e.target) && !pill.contains(e.target)) close();
    });
  }

  /* ========================================================================
     HELPER: REGISTER CLEAN SUB-TAB INTO ANY v54 SUBBAR
     ======================================================================== */
  function registerV57SubTab(barId, viewId, label, panelEl) {
    const bar = document.getElementById(barId);
    if (!bar || !panelEl || bar.querySelector(`[data-v54v="${viewId}"]`)) return;
    panelEl.setAttribute('data-v54-hidden', '1');

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    btn.className = 'v54-subtab';
    btn.dataset.v54v = viewId;
    btn.setAttribute('aria-selected', 'false');
    btn.textContent = label;
    bar.appendChild(btn);

    btn.onclick = () => {
      const tab = bar.parentElement;
      const run = () => {
        bar.querySelectorAll('.v54-subtab').forEach((b) => {
          const on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        Array.from(tab.children).forEach((ch) => {
          if (ch === bar) return;
          if (ch === panelEl) ch.removeAttribute('data-v54-hidden');
          else ch.setAttribute('data-v54-hidden', '1');
        });
      };
      if (document.startViewTransition) document.startViewTransition(run);
      else run();
    };

    bar.querySelectorAll('.v54-subtab').forEach((other) => {
      if (other === btn) return;
      other.addEventListener('click', () => panelEl.setAttribute('data-v54-hidden', '1'));
    });
  }

  /* ========================================================================
     4A. WRITING: CHỌN 6 DẠNG BÀI IELTS NGỌC BÁCH + DRILL CHỌN CỤM TỪ 8.0+
     ======================================================================== */
  const NB_WRITING_TYPES = [
    {
      id: 'opinion',
      short: '1. Task 2 Opinion',
      title: 'Opinion Essay (Agree or Disagree) — Công thức 4 đoạn Ngọc Bách',
      blueprint: [
        '<strong>Introduction (2 câu):</strong> Paraphrase đề bài + Nêu rõ lập trường (<em>I completely agree / partly agree that...</em>).',
        '<strong>Body 1 (4–5 câu · PEEL):</strong> Luận điểm 1 (Point) → Giải thích nhân quả (Explain) → Ví dụ thực tế (Example) → Chốt ý (Link).',
        '<strong>Body 2 (4–5 câu · PEEL):</strong> Luận điểm 2 mạnh hơn (hoặc nhượng bộ ngắn rồi phản bác).',
        '<strong>Conclusion (2 câu):</strong> Khẳng định lại quan điểm bằng từ đồng nghĩa + Đưa 1 khuyến nghị/dự báo ngắn.'
      ],
      phrases: [
        { en: 'I firmly contend that...', vi: 'Tôi kiên quyết cho rằng...' },
        { en: 'From a pragmatic standpoint,', vi: 'Xét trên góc độ thực tiễn,' },
        { en: 'This is primarily attributable to...', vi: 'Điều này chủ yếu bắt nguồn từ...' },
        { en: 'In light of the aforementioned reasons,', vi: 'Từ những lý do đã nêu trên,' }
      ],
      sample: 'While <span class="v57-hl">public funding for the arts</span> enriches cultural identity, I firmly contend that governments must prioritize <span class="v57-hl">essential public services</span> such as healthcare and education. When hospitals are understaffed, allocating scarce tax revenue to luxury galleries <span class="v57-hl">exacerbates social inequality</span> and undermines basic living standards.',
      sampleVi: 'Dù ngân sách công cho nghệ thuật làm giàu bản sắc văn hóa, tôi kiên quyết cho rằng chính phủ phải ưu tiên các dịch vụ công thiết yếu như y tế và giáo dục. Khi bệnh viện thiếu nhân lực, việc phân bổ tiền thuế khan hiếm cho phòng tranh xa xỉ sẽ làm trầm trọng thêm bất bình đẳng xã hội.'
    },
    {
      id: 'discussion',
      short: '2. Task 2 Discussion',
      title: 'Discussion Essay (Discuss Both Views & Give Opinion)',
      blueprint: [
        '<strong>Introduction:</strong> Nêu 2 luồng ý kiến trái chiều + Khẳng định em nghiêng về bên nào ngay từ mở bài.',
        '<strong>Body 1 (Quan điểm đối lập):</strong> <em>On the one hand, proponents of X argue that...</em> (viết khách quan, không dùng "I").',
        '<strong>Body 2 (Quan điểm em ủng hộ):</strong> <em>On the other hand, I am convinced that...</em> (viết sâu & thuyết phục hơn Body 1).',
        '<strong>Conclusion:</strong> Tóm tắt cả 2 vế bằng mệnh đề nhượng bộ <em>Although..., I believe...</em>.'
      ],
      phrases: [
        { en: 'Proponents of this view maintain that...', vi: 'Những người ủng hộ quan điểm này cho rằng...' },
        { en: 'Conversely, I am more inclined to believe that...', vi: 'Ngược lại, tôi nghiêng về niềm tin rằng...' },
        { en: 'A compelling argument in favor of... is...', vi: 'Một lập luận thuyết phục ủng hộ... là...' },
        { en: 'Weighing both perspectives,', vi: 'Cân nhắc cả hai góc nhìn,' }
      ],
      sample: 'On the one hand, proponents of <span class="v57-hl">remote working arrangements</span> highlight substantial savings in commuting time and overhead costs. Conversely, I am convinced that <span class="v57-hl">in-person collaboration</span> remains indispensable for mentoring junior staff and sustaining a cohesive corporate culture.',
      sampleVi: 'Một mặt, người ủng hộ làm việc từ xa nhấn mạnh việc tiết kiệm đáng kể thời gian đi lại và chi phí vận hành. Ngược lại, tôi tin rằng hợp tác trực tiếp vẫn không thể thiếu để kèm cặp nhân sự trẻ và duy trì văn hóa doanh nghiệp gắn kết.'
    },
    {
      id: 'outweigh',
      short: '3. Task 2 Outweigh',
      title: 'Advantages Outweigh Disadvantages — Công thức Cân Bàn Ngọc Bách',
      blueprint: [
        '<strong>Bí quyết Ngọc Bách:</strong> Phải nói rõ bên nào NẶNG HƠN (outweigh) ở cả Mở bài, Câu chủ đề Body 2 và Kết bài.',
        '<strong>Body 1 (Bên nhẹ hơn):</strong> Nêu 1–2 mặt hạn chế nhưng dùng từ giảm nhẹ (<em>admittedly, certain drawbacks, minor hurdles</em>).',
        '<strong>Body 2 (Bên nặng hơn):</strong> Nêu 2 lợi ích mang tính dài hạn & quy mô lớn (<em>far-reaching benefits, markedly outweigh</em>).',
        '<strong>Conclusion:</strong> <em>Despite the aforementioned drawbacks, the advantages clearly prevail.</em>'
      ],
      phrases: [
        { en: 'The benefits markedly outweigh the drawbacks.', vi: 'Lợi ích vượt trội rõ rệt so với bất lợi.' },
        { en: 'Admittedly, this trend is not without risks.', vi: 'Phải thừa nhận xu hướng này không phải không có rủi ro.' },
        { en: 'Nevertheless, its long-term merits are far more substantial.', vi: 'Tuy nhiên, giá trị lâu dài của nó lớn hơn nhiều.' }
      ],
      sample: 'Admittedly, <span class="v57-hl">automated checkout systems</span> may displace some entry-level retail positions in the short term. Nevertheless, the gains in <span class="v57-hl">operational efficiency</span> and consumer convenience markedly outweigh these transitional drawbacks, provided workers receive timely reskilling.',
      sampleVi: 'Phải thừa nhận hệ thống thanh toán tự động có thể thay thế một số vị trí bán lẻ cơ bản trong ngắn hạn. Tuy nhiên, lợi ích về hiệu suất vận hành và sự tiện lợi cho khách hàng vượt trội rõ rệt, miễn là người lao động được đào tạo lại kịp thời.'
    },
    {
      id: 'problem',
      short: '4. Problem & Solution',
      title: 'Causes / Problems & Solutions — Khớp Nối 1-1 Ngọc Bách',
      blueprint: [
        '<strong>Quy tắc vàng Ngọc Bách:</strong> Mỗi nguyên nhân ở Body 1 PHẢI có 1 giải pháp tương ứng trực tiếp ở Body 2 (tránh viết giải pháp chung chung!).',
        '<strong>Body 1 (Nguyên nhân/Hệ quả):</strong> Nguyên nhân A (chính sách/hạ tầng) + Nguyên nhân B (nhận thức/thói quen).',
        '<strong>Body 2 (Giải pháp):</strong> Giải pháp A cho Chính phủ (luật/thuế/ngân sách) + Giải pháp B cho Cá nhân/Doanh nghiệp.',
        '<strong>Conclusion:</strong> Nhấn mạnh cần sự phối hợp đồng bộ (<em>a concerted effort</em>).'
      ],
      phrases: [
        { en: 'The root cause of this phenomenon lies in...', vi: 'Nguyên nhân gốc rễ của hiện tượng này nằm ở...' },
        { en: 'To tackle this issue effectively,', vi: 'Để giải quyết vấn đề này hiệu quả,' },
        { en: 'A concerted effort between authorities and citizens', vi: 'Nỗ lực phối hợp giữa chính quyền và người dân' }
      ],
      sample: 'The root cause of <span class="v57-hl">escalating urban air pollution</span> lies in unchecked reliance on fossil-fuel vehicles. To address this directly, municipal authorities should <span class="v57-hl">subsidize electric public transit</span> while enforcing <span class="v57-hl">low-emission zones</span> across congested downtown districts.',
      sampleVi: 'Nguyên nhân gốc rễ của ô nhiễm không khí đô thị gia tăng nằm ở sự phụ thuộc không kiểm soát vào xe chạy nhiên liệu hóa thạch. Để xử lý trực tiếp, chính quyền nên trợ giá giao thông công cộng chạy điện đồng thời áp dụng vùng phát thải thấp ở trung tâm.'
    },
    {
      id: 't1dynamic',
      short: '5. Task 1 Dynamic',
      title: 'Task 1 Dynamic Charts (Line / Bar / Table theo thời gian)',
      blueprint: [
        '<strong>Intro (1 câu):</strong> Paraphrase tiêu đề (<em>illustrates / compares the proportion of ... over a 20-year period</em>).',
        '<strong>Overview (2 câu — QUAN TRỌNG NHẤT):</strong> Câu 1: Xu hướng chung (tăng/giảm) · Câu 2: Đối tượng cao nhất / thấp nhất hoặc thay đổi mạnh nhất (TUYỆT ĐỐI KHÔNG GHI SỐ LIỆU!).',
        '<strong>Body 1 & Body 2:</strong> Nhóm theo xu hướng (nhóm tăng vào Body 1, nhóm giảm vào Body 2) + so sánh gấp mấy lần (<em>nearly twofold, half as much</em>).'
      ],
      phrases: [
        { en: 'witnessed a pronounced upward trajectory', vi: 'chứng kiến quỹ đạo tăng trưởng rõ rệt' },
        { en: 'remained relatively stable before plateauing', vi: 'duy trì tương đối ổn định trước khi đi ngang' },
        { en: 'surpassed its counterparts by a wide margin', vi: 'vượt qua các đối thủ với khoảng cách lớn' }
      ],
      sample: 'Overall, renewable energy consumption <span class="v57-hl">followed a steady upward trajectory</span> in all three countries between 2005 and 2025. Notably, Denmark <span class="v57-hl">consistently maintained the highest share</span>, whereas coal usage declined sharply across the board.',
      sampleVi: 'Nhìn chung, mức tiêu thụ năng lượng tái tạo tăng đều đặn ở cả ba quốc gia từ 2005 đến 2025. Đáng chú ý, Đan Mạch luôn giữ tỷ trọng cao nhất, trong khi tiêu thụ than đá giảm mạnh trên diện rộng.'
    },
    {
      id: 't1map',
      short: '6. Task 1 Map & Process',
      title: 'Task 1 Map (Bản đồ) & Process (Quy trình) — Chuẩn Bị Động 8.0',
      blueprint: [
        '<strong>Map (Bản đồ):</strong> Chia theo khu vực (Phía Bắc/Nam hoặc Trung tâm/Ngoại ô). Dùng thuần thục 6 động từ vàng: <em>demolished, converted into, expanded, relocated, constructed, remained unchanged</em>.',
        '<strong>Process (Quy trình):</strong> 90% dùng <strong>Hiện tại đơn Bị động (is/are + V3)</strong> + từ nối giai đoạn (<em>Initially, Subsequently, Once cleaned, Prior to being..., Culminating in</em>).',
        '<strong>Overview:</strong> Map nêu mức độ đô thị hóa/hiện đại hóa; Process nêu tổng số bước + điểm đầu & điểm cuối.'
      ],
      phrases: [
        { en: 'underwent a dramatic transformation', vi: 'trải qua sự chuyển đổi ngoạn mục' },
        { en: 'was demolished to make way for...', vi: 'bị phá bỏ để nhường chỗ cho...' },
        { en: 'is fed into a sorting machine before being...', vi: 'được đưa vào máy phân loại trước khi được...' }
      ],
      sample: 'Overall, the coastal town <span class="v57-hl">underwent extensive modernization</span> between 1995 and 2025, with farmland <span class="v57-hl">giving way to commercial amenities</span>. Specifically, the old fish market in the south-west <span class="v57-hl">was converted into</span> a waterfront promenade.',
      sampleVi: 'Nhìn chung, thị trấn ven biển đã trải qua quá trình hiện đại hóa sâu rộng từ 1995 đến 2025, khi đất nông nghiệp nhường chỗ cho tiện ích thương mại. Cụ thể, chợ cá cũ ở phía Tây Nam đã được chuyển đổi thành lối đi dạo ven biển.'
    }
  ];

  const NB_WRITE_DRILLS = [
    {
      q: 'Muốn thay câu Band 5.5 "Traffic jams make air pollution much worse" lên Band 8.0 theo phong cách Ngọc Bách, chọn cụm nào?',
      opts: [
        'Traffic jams do air pollution very bad',
        'Severe traffic congestion markedly exacerbates urban air pollution',
        'Cars make the sky dirty more and more'
      ],
      ans: 1,
      explain: 'Cụm "severe traffic congestion + markedly exacerbates + urban air pollution" chuẩn Collocation học thuật C1/C2, tránh hoàn toàn từ đơn giản "make ... worse".'
    },
    {
      q: 'Trong Task 1 Overview, câu nào ĐẠT chuẩn Ngọc Bách (không dính lỗi đưa số liệu vào Overview)?',
      opts: [
        'Overall, sales rose from 12% in 2010 to 48% in 2020 and reached 55% in 2025.',
        'Overall, digital book sales experienced a pronounced upward trend, whereas print sales declined steadily.',
        'Overall, the chart is about books in five years.'
      ],
      ans: 1,
      explain: 'Overview chỉ tóm tắt XU HƯỚNG & ĐẶC ĐIỂM NỔI BẬT, KHÔNG nhồi số liệu cụ thể (12%, 48%) — số liệu dành cho Body 1 & Body 2.'
    },
    {
      q: 'Trong Task 1 Map, cụm nào diễn tả chính xác "nhà máy cũ bị phá bỏ để xây công viên"?',
      opts: [
        'The old factory was demolished to make way for a public park.',
        'The old factory broke down to become a park.',
        'People threw away the old factory for park.'
      ],
      ans: 0,
      explain: '"be demolished to make way for + N" là cấu trúc Bị động tủ ăn trọn điểm Lexical Resource & GRA trong IELTS Task 1 Map.'
    }
  ];

  function mountNgocBachWritingStudio() {
    const tab = document.getElementById('tab-writing');
    if (!tab || document.getElementById('v57-nb-writing-studio')) return;

    const panel = document.createElement('section');
    panel.id = 'v57-nb-writing-studio';
    panel.className = 'v57-studio';

    let selId = NB_WRITING_TYPES[0].id;
    let drillIdx = 0;
    let drillPick = null;

    const render = () => {
      const cur = NB_WRITING_TYPES.find((x) => x.id === selId) || NB_WRITING_TYPES[0];
      const dr = NB_WRITE_DRILLS[drillIdx];
      panel.innerHTML = `
        <div class="v52-studio-hdr">
          <div>
            <span class="v51-j-badge">🏆 IELTS NGỌC BÁCH × AIO · BỘ CHỌN KỸ NĂNG WRITING BAND 8.0+</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17.5px;font-weight:800;margin-top:5px">Chọn đúng dạng bài → Nắm khung 4 đoạn &amp; Cụm từ ăn điểm tức thì</h3>
          </div>
        </div>

        <div class="v57-selector-bar">
          ${NB_WRITING_TYPES.map((t) => `<button type="button" class="v57-chip-btn ${t.id === selId ? 'active' : ''}" data-nbwt="${t.id}">${esc(t.short)}</button>`).join('')}
        </div>

        <div class="v57-split">
          <div class="v57-card">
            <div style="font-weight:800;color:var(--accent);font-size:14px">📐 ${esc(cur.title)}</div>
            <ul class="v57-formula-list">${cur.blueprint.map((b) => `<li>${b}</li>`).join('')}</ul>
            <div style="font-size:11.5px;font-weight:800;color:var(--text-secondary);margin-top:4px">🔑 CỤM TỪ TỦ NGỌC BÁCH (Bấm loa nghe HD):</div>
            <div style="display:flex;flex-direction:column;gap:5px">
              ${cur.phrases.map((p, i) => `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:6px 9px;border-radius:10px;background:var(--surface-card);border:1px solid var(--border-subtle)">
                  <div style="font-size:12px"><strong style="color:var(--accent)">${esc(p.en)}</strong> — ${esc(p.vi)}</div>
                  <button type="button" class="v52-vbtn" data-nbwp="${i}" style="padding:3px 7px">🔊</button>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="v57-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
              <span class="v51-keycap">Đoạn mẫu Band 8.5</span>
              <button type="button" class="v52-vbtn pri" id="v57-nbw-say">🔊 Nghe đoạn mẫu HD</button>
            </div>
            <div style="font-family:'Fraunces',Georgia,serif;font-size:14.5px;line-height:1.72">${cur.sample}</div>
            <div style="font-size:12px;color:var(--text-secondary);padding-top:8px;border-top:1px dashed var(--border-subtle)">🇻🇳 ${esc(cur.sampleVi)}</div>

            <div style="margin-top:8px;padding-top:10px;border-top:1px solid var(--border-subtle)">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px">
                <strong style="font-size:12.5px;color:var(--terra,#C76B2A)">⚡ Thực hành Chọn Cụm Từ (${drillIdx + 1}/${NB_WRITE_DRILLS.length})</strong>
                <button type="button" class="v52-vbtn" id="v57-nbw-next">Câu tiếp →</button>
              </div>
              <div style="font-size:12.5px;font-weight:700;margin-bottom:7px">${esc(dr.q)}</div>
              <div style="display:flex;flex-direction:column;gap:6px">
                ${dr.opts.map((o, i) => `
                  <button type="button" class="v57-opt-btn ${drillPick === i ? (i === dr.ans ? 'ok' : 'err') : ''}" data-nbwd="${i}">
                    ${String.fromCharCode(65 + i)}. ${esc(o)}
                  </button>
                `).join('')}
              </div>
              ${drillPick !== null ? `<div style="margin-top:8px;font-size:12px;font-weight:600;color:${drillPick === dr.ans ? '#15803D' : '#B91C1C'}">💡 ${esc(dr.explain)}</div>` : ''}
            </div>
          </div>
        </div>
      `;

      panel.querySelectorAll('[data-nbwt]').forEach((b) => {
        b.onclick = () => { selId = b.dataset.nbwt; render(); };
      });
      panel.querySelectorAll('[data-nbwp]').forEach((b) => {
        b.onclick = () => say(cur.phrases[Number(b.dataset.nbwp)].en, 'en-GB', 0.9);
      });
      panel.querySelector('#v57-nbw-say').onclick = () => say(cur.sample.replace(/<[^>]+>/g, ''), 'en-GB', 0.9);
      panel.querySelectorAll('[data-nbwd]').forEach((b) => {
        b.onclick = () => { drillPick = Number(b.dataset.nbwd); render(); };
      });
      panel.querySelector('#v57-nbw-next').onclick = () => {
        drillIdx = (drillIdx + 1) % NB_WRITE_DRILLS.length;
        drillPick = null;
        render();
      };
    };

    render();
    tab.appendChild(panel);
    registerV57SubTab('v54-bar-writing', 'nb-writing-studio', '🏆 Chọn Dạng Ngọc Bách', panel);
  }

  /* ========================================================================
     4B. SPEAKING: PHƯƠNG PHÁP GỘP ĐỀ NGỌC BÁCH (4 CỐT TRUYỆN -> 25+ ĐỀ THẬT)
     ======================================================================== */
  const NB_SPEAKING_CLUSTERS = [
    {
      id: 'person',
      short: '👤 1. Người truyền cảm hứng',
      title: 'Cốt truyện gốc #1: Thầy/Cô hoặc Anh/Chị Mentor — Gộp 7 đề Part 2 thật',
      covers: ['Describe a person who inspired you', 'Describe an intelligent person', 'Describe a helpful neighbour/teacher', 'Describe someone who works hard', 'Describe a person you admire', 'Describe a good leader', 'Describe someone who taught you a skill'],
      steps: [
        '<strong>15s Mở đầu (Who):</strong> Giới thiệu ngắn gọn tên, nghề nghiệp & cách em quen (<em>I’d like to talk about Mr. Minh, my former university mentor...</em>).',
        '<strong>45s Mô tả tính cách (Traits):</strong> Dùng 2–3 tính từ Band 8.0 (<em>approachable, remarkably patient, intellectually curious</em>).',
        '<strong>45s Kỷ niệm cụ thể (Story):</strong> Kể 1 lần người đó giúp em vượt khó (thi cử / dự án).',
        '<strong>15s Cảm xúc & Bài học (Impact):</strong> Chốt lại ảnh hưởng lâu dài tới tư duy hiện tại.'
      ],
      sample: 'I’d love to talk about Mr. Minh, a former mentor who has left a <span class="v57-hl">lasting impression on me</span>. What sets him apart is his rare blend of <span class="v57-hl">sharp analytical thinking</span> and genuine warmth. Back when I was struggling with academic writing, he patiently walked me through how to structure clear arguments rather than memorizing templates. Thanks to his guidance, I gained <span class="v57-hl">unshakeable self-confidence</span> and still apply his disciplined mindset every day.',
      vi: 'Tôi muốn kể về thầy Minh, người cố vấn cũ đã để lại ấn tượng sâu đậm trong tôi. Điều khiến thầy khác biệt là sự kết hợp hiếm có giữa tư duy phân tích sắc bén và sự ấm áp chân thành. Hồi tôi chật vật với bài viết học thuật, thầy kiên nhẫn hướng dẫn tôi cách xây lập luận rõ ràng thay vì học vẹt khuôn mẫu. Nhờ thầy, tôi có được sự tự tin vững vàng và vẫn áp dụng tư duy kỷ luật đó mỗi ngày.'
    },
    {
      id: 'place',
      short: '🏞️ 2. Nơi yên bình / Thư viện',
      title: 'Cốt truyện gốc #2: Thư viện Ven Hồ Yên Tĩnh — Gộp 6 đề Part 2 thật',
      covers: ['Describe a quiet place you like', 'Describe a place where you study/read', 'Describe a building you admire', 'Describe a place you often visit', 'Describe a peaceful spot in your city', 'Describe a place to relax'],
      steps: [
        '<strong>15s Vị trí (Where):</strong> Nằm cách trung tâm ồn ào 15 phút, nhìn ra mặt hồ rợp cây xanh.',
        '<strong>45s Không gian & Cảm giác (Atmosphere):</strong> Ánh sáng tự nhiên, mùi sách gỗ, bầu không khí <em>tranquil & conducive to deep focus</em>.',
        '<strong>45s Hoạt động (What you do):</strong> Ngồi bên cửa sổ đọc báo IELTS, ghi chú từ vựng & nhâm nhi trà nóng.',
        '<strong>15s Lý do yêu thích (Why):</strong> Là "trạm sạc tinh thần" giúp thoát khỏi nhịp sống hối hả (<em>hustle and bustle</em>).'
      ],
      sample: 'My go-to sanctuary is a sunlit lakeside library tucked away from the <span class="v57-hl">hustle and bustle</span> of downtown. With floor-to-ceiling windows overlooking willow trees, the space feels <span class="v57-hl">remarkably tranquil</span> and immediately puts my mind at ease. Whenever I feel overwhelmed by deadlines, I spend two hours there taking notes and reading without digital distractions. It truly serves as a <span class="v57-hl">mental recharge station</span> that restores my clarity.',
      vi: 'Chốn trú ẩn quen thuộc của tôi là một thư viện ngập nắng ven hồ nằm tách biệt khỏi sự ồn ào phố thị. Với cửa kính cao chạm trần nhìn ra hàng liễu, không gian vô cùng yên bình và lập tức giúp đầu óc thư thái. Mỗi khi quá tải vì hạn chót, tôi ngồi đó 2 tiếng ghi chú và đọc sách không bị phân tâm bởi điện thoại. Nơi đây thực sự là trạm sạc tinh thần giúp tôi lấy lại sự minh mẫn.'
    },
    {
      id: 'event',
      short: '🎯 3. Sự kiện / Học kỹ năng mới',
      title: 'Cốt truyện gốc #3: Chuyến Thuyết Trình Tiếng Anh Đầu Tiên — Gộp 6 đề Part 2 thật',
      covers: ['Describe a challenging experience', 'Describe a time you learned a new skill', 'Describe a proud achievement', 'Describe a time you spoke in public', 'Describe a goal you achieved', 'Describe a memorable day'],
      steps: [
        '<strong>15s Bối cảnh (When):</strong> Cuối năm ngoái, khi em đăng ký thuyết trình 5 phút hoàn toàn bằng tiếng Anh.',
        '<strong>45s Thử thách (Challenge):</strong> Ban đầu cực kỳ hồi hộp (<em>butterflies in my stomach</em>), sợ quên từ và nói vấp.',
        '<strong>45s Cách vượt qua (Action):</strong> Luyện Shadowing mỗi sáng 20 phút, ghi âm tự sửa trọng âm.',
        '<strong>15s Kết quả (Outcome):</strong> Nhận tràng pháo tay và nhận ra sự tự tin đến từ sự chuẩn bị kỹ.'
      ],
      sample: 'A milestone I’m genuinely proud of was delivering my first five-minute English presentation last year. Initially, I had <span class="v57-hl">butterflies in my stomach</span> and feared going blank in front of thirty peers. To overcome that anxiety, I <span class="v57-hl">rehearsed relentlessly</span> every morning and recorded myself to polish my intonation. When the audience applauded at the end, I felt an overwhelming <span class="v57-hl">sense of accomplishment</span> that reshaped how I view challenges.',
      vi: 'Một cột mốc tôi thật sự tự hào là bài thuyết trình tiếng Anh 5 phút đầu tiên vào năm ngoái. Ban đầu tôi hồi hộp đến thắt ruột và sợ đứng hình trước 30 bạn. Để vượt qua nỗi lo đó, tôi tập luyện không ngừng mỗi sáng và tự ghi âm sửa ngữ điệu. Khi cả hội trường vỗ tay cuối bài, tôi cảm nhận niềm tự hào vỡ òa thay đổi hoàn toàn cách tôi nhìn nhận thử thách.'
    },
    {
      id: 'object',
      short: '📱 4. Ứng dụng / Công nghệ hữu ích',
      title: 'Cốt truyện gốc #4: Ứng Dụng Học Tập Thông Minh — Gộp 6 đề Part 2 thật',
      covers: ['Describe a useful app/website', 'Describe a piece of technology you rely on', 'Describe something that saves you time', 'Describe an invention that changed life', 'Describe a tool you use daily', 'Describe something you recommend'],
      steps: [
        '<strong>15s Giới thiệu (What):</strong> Một ứng dụng học tiếng Anh tích hợp thẻ lặp lại ngắt quãng (SM-2) & chấm phát âm.',
        '<strong>45s Tính năng nổi bật (Features):</strong> Nhắc ôn đúng lúc sắp quên, gõ câu sâu & tra nghĩa 1 chạm.',
        '<strong>45s Lợi ích thực tế (Benefits):</strong> Biến 15 phút chờ xe buýt thành giờ học hiệu quả, tiết kiệm hàng chục giờ.',
        '<strong>15s Đánh giá (Verdict):</strong> Công cụ không thể thiếu giúp duy trì kỷ luật học mỗi ngày.'
      ],
      sample: 'One digital tool I can barely live without is a <span class="v57-hl">spaced-repetition study app</span> I use daily on both my phone and laptop. Rather than cramming passively, it schedules reviews right before I forget a phrase, which <span class="v57-hl">dramatically boosts retention</span>. Better still, it turns idle fifteen-minute commutes into productive study sprints. Overall, it has been a <span class="v57-hl">genuine game-changer</span> for building consistent language habits.',
      vi: 'Một công cụ số tôi gần như không thể thiếu là ứng dụng học lặp lại ngắt quãng tôi dùng hàng ngày trên cả điện thoại lẫn máy tính. Thay vì học nhồi thụ động, app hẹn ôn ngay trước lúc sắp quên nên tăng khả năng ghi nhớ vượt bậc. Tuyệt hơn nữa, nó biến 15 phút chờ xe thành phiên học hiệu quả. Nhìn chung, đây thực sự là bước ngoặt giúp tôi duy trì thói quen học ngôn ngữ đều đặn.'
    }
  ];

  const NB_PART3_AREC = [
    { q: 'Why do some people struggle to learn a foreign language as adults?', a: 'Honestly, it comes down to time constraints and fear of making mistakes. Adults juggle demanding jobs, so they rarely get consistent exposure, whereas children absorb sounds effortlessly without worrying about sounding imperfect.' },
    { q: 'Do you think traditional libraries will disappear in the digital age?', a: 'Not entirely, though their role is definitely evolving. While e-books offer unmatched convenience, physical libraries still provide a distraction-free sanctuary and community workshops that screens simply cannot replicate.' }
  ];

  function mountNgocBachSpeakingStudio() {
    const tab = document.getElementById('tab-speaking');
    if (!tab || document.getElementById('v57-nb-speaking-studio')) return;

    const panel = document.createElement('section');
    panel.id = 'v57-nb-speaking-studio';
    panel.className = 'v57-studio';
    let selId = NB_SPEAKING_CLUSTERS[0].id;

    const render = () => {
      const cur = NB_SPEAKING_CLUSTERS.find((x) => x.id === selId) || NB_SPEAKING_CLUSTERS[0];
      panel.innerHTML = `
        <div class="v52-studio-hdr">
          <div>
            <span class="v51-j-badge">🏆 PHƯƠNG PHÁP GỘP ĐỀ SPEAKING IELTS NGỌC BÁCH (4 CỐT TRUYỆN → 25+ ĐỀ THẬT)</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17.5px;font-weight:800;margin-top:5px">Học sâu 4 câu chuyện chuẩn Band 8.0+ thay vì học tủ rời rạc 50 đề!</h3>
          </div>
        </div>

        <div class="v57-selector-bar">
          ${NB_SPEAKING_CLUSTERS.map((c) => `<button type="button" class="v57-chip-btn ${c.id === selId ? 'active' : ''}" data-nbsp="${c.id}">${esc(c.short)}</button>`).join('')}
        </div>

        <div class="v57-split">
          <div class="v57-card">
            <div style="font-weight:800;color:var(--accent);font-size:14px">🧩 ${esc(cur.title)}</div>
            <div style="display:flex;flex-wrap:wrap;gap:5px">
              ${cur.covers.map((t) => `<span class="v57-topic-pill">✓ ${esc(t)}</span>`).join('')}
            </div>
            <div style="font-size:11.5px;font-weight:800;color:var(--text-secondary);margin-top:4px">⏱️ KHUNG NÓI 2 PHÚT KHÔNG BỊ BÍ Ý:</div>
            <ul class="v57-formula-list">${cur.steps.map((s) => `<li>${s}</li>`).join('')}</ul>
          </div>

          <div class="v57-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
              <span class="v51-keycap">Bài nói mẫu Band 8.0+</span>
              <div style="display:flex;gap:5px">
                <button type="button" class="v52-vbtn pri" id="v57-nbs-say">🔊 Nghe chuẩn</button>
                <button type="button" class="v52-vbtn" id="v57-nbs-slow">🐢 Shadow 0.78x</button>
              </div>
            </div>
            <div style="font-family:'Fraunces',Georgia,serif;font-size:14.5px;line-height:1.72">“${cur.sample}”</div>
            <div style="font-size:12px;color:var(--text-secondary);padding-top:8px;border-top:1px dashed var(--border-subtle)">🇻🇳 ${esc(cur.vi)}</div>

            <div style="margin-top:6px;padding-top:9px;border-top:1px solid var(--border-subtle)">
              <div style="font-size:12px;font-weight:800;color:var(--terra,#C76B2A);margin-bottom:6px">🎙️ PART 3 CÔNG THỨC A-R-E-C (Trả lời → Lý do → Ví dụ → Đối chiếu):</div>
              <div style="display:flex;flex-direction:column;gap:7px">
                ${NB_PART3_AREC.map((p, i) => `
                  <div style="padding:8px 10px;border-radius:12px;background:var(--surface-card);border:1px solid var(--border-subtle);font-size:12px;line-height:1.5">
                    <div style="display:flex;justify-content:space-between;gap:6px;align-items:flex-start">
                      <strong style="color:var(--accent)">❓ ${esc(p.q)}</strong>
                      <button type="button" class="v52-vbtn" data-nbp3="${i}" style="padding:2px 7px">🔊</button>
                    </div>
                    <div style="margin-top:4px">${esc(p.a)}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;

      panel.querySelectorAll('[data-nbsp]').forEach((b) => {
        b.onclick = () => { selId = b.dataset.nbsp; render(); };
      });
      const plain = cur.sample.replace(/<[^>]+>/g, '');
      panel.querySelector('#v57-nbs-say').onclick = () => say(plain, 'en-GB', 0.92);
      panel.querySelector('#v57-nbs-slow').onclick = () => say(plain, 'en-GB', 0.78);
      panel.querySelectorAll('[data-nbp3]').forEach((b) => {
        b.onclick = () => say(NB_PART3_AREC[Number(b.dataset.nbp3)].a, 'en-GB', 0.92);
      });
    };

    render();
    tab.appendChild(panel);
    registerV57SubTab('v54-bar-speaking', 'nb-speaking-studio', '🏆 Gộp Đề Ngọc Bách', panel);
  }

  /* ========================================================================
     4C. READING: BẢNG TỪ KHÓA PARAPHRASE NGỌC BÁCH + CHỌN ĐÁP ÁN & BẮT BẪY
     ======================================================================== */
  const NB_READING_KEYWORDS = [
    { q: 'main reason / primary cause', p: 'the foremost driver / key factor', vi: 'nguyên nhân chính' },
    { q: 'stop / prevent', p: 'curb / halt / deter', vi: 'ngăn chặn, kiềm chế' },
    { q: 'expensive / costly', p: 'prohibitive / financially demanding', vi: 'đắt đỏ, tốn kém' },
    { q: 'unpredictable / uncertain', p: 'volatile / erratic / fluctuating', vi: 'khó đoán, biến động' },
    { q: 'ancient / very old', p: 'centuries-old / archaic / prehistoric', vi: 'cổ đại, lâu đời' },
    { q: 'not enough / lack of', p: 'scarcity / shortage / insufficient', vi: 'thiếu hụt, khan hiếm' },
    { q: 'change completely', p: 'revolutionize / overhaul / transform', vi: 'thay đổi hoàn toàn' },
    { q: 'similar to', p: 'akin to / mirror / parallel', vi: 'tương tự với' },
    { q: 'disagree with / oppose', p: 'challenge / dispute / cast doubt on', vi: 'phản đối, nghi ngờ' },
    { q: 'only / exclusively', p: 'solely / confined strictly to', vi: 'chỉ duy nhất (hay là bẫy T/F/NG!)' }
  ];

  const NB_READING_DRILLS = [
    {
      type: 'True / False / Not Given',
      passage: 'Although electric buses cost significantly more to purchase upfront than diesel models, their lower maintenance and fuel expenses enable most cities to recover the price difference within five years.',
      q: 'Electric buses are cheaper to buy initially than diesel buses.',
      opts: ['TRUE (Đúng với bài)', 'FALSE (Trái ngược hoàn toàn với bài)', 'NOT GIVEN (Bài không nhắc tới)'],
      ans: 1,
      explain: 'Đáp án FALSE! Bài viết nói rõ "cost significantly more to purchase upfront" (đắt hơn nhiều lúc mua ban đầu) — trái ngược hoàn toàn với "cheaper to buy initially".'
    },
    {
      type: 'True / False / Not Given (Bẫy So Sánh)',
      passage: 'Honeybees communicate the distance and direction of nectar sources through an intricate waggle dance performed inside the hive.',
      q: 'Honeybees perform the waggle dance more accurately than bumblebees.',
      opts: ['TRUE (Đúng với bài)', 'FALSE (Trái ngược với bài)', 'NOT GIVEN (Không có so sánh trong bài)'],
      ans: 2,
      explain: 'Đáp án NOT GIVEN! Đoạn văn chỉ mô tả honeybees, KHÔNG HỀ nhắc đến bumblebees hay so sánh độ chính xác giữa hai loài.'
    },
    {
      type: 'Matching Headings (Tìm Ý Chính)',
      passage: 'In medieval Europe, spices such as pepper and cloves were prized not merely for flavouring meat, but as symbols of aristocratic wealth and even as currency to settle debts and rent.',
      q: 'Chọn tiêu đề (Heading) khớp Ý CHÍNH toàn đoạn nhất:',
      opts: [
        'i. How medieval cooks preserved meat in winter',
        'ii. The diverse economic and social value of spices in medieval Europe',
        'iii. Why cloves were more expensive than pepper'
      ],
      ans: 1,
      explain: 'Đáp án ii! Phương án i chỉ là 1 chi tiết phụ (bẫy từ khóa "meat"), phương án iii là thông tin suy diễn không có trong bài.'
    },
    {
      type: 'Multiple Choice (Bắt Bẫy Quan Điểm)',
      passage: 'Many commentators assumed remote work would automatically erode team productivity; however, a two-year Stanford study found output rose by 13 percent when employees worked from home four days a week.',
      q: 'Kết quả nghiên cứu của Stanford cho thấy điều gì?',
      opts: [
        'Làm việc từ xa làm giảm năng suất của nhân viên.',
        'Năng suất tăng 13% khi nhân viên làm việc tại nhà 4 ngày/tuần.',
        'Nhân viên thích đi làm ở văn phòng cả tuần hơn.'
      ],
      ans: 1,
      explain: 'Đáp án B! Phương án A là bẫy "assumed" (giả định cũ bị bác bỏ sau từ khóa chuyển hướng "however").'
    }
  ];

  function mountNgocBachReadingStudio() {
    const tab = document.getElementById('tab-reading');
    if (!tab || document.getElementById('v57-nb-reading-studio')) return;

    const panel = document.createElement('section');
    panel.id = 'v57-nb-reading-studio';
    panel.className = 'v57-studio';

    let dIdx = 0;
    let picked = null;

    const render = () => {
      const d = NB_READING_DRILLS[dIdx];
      panel.innerHTML = `
        <div class="v52-studio-hdr">
          <div>
            <span class="v51-j-badge">🏆 KỸ NĂNG CHỌN READING NGỌC BÁCH × AIO (KEYWORD TABLE &amp; BẮT BẪY)</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17.5px;font-weight:800;margin-top:5px">Luyện chọn đúng đáp án T/F/NG · Matching Headings · MCQ + Bảng Paraphrase tủ</h3>
          </div>
        </div>

        <div class="v57-split">
          <div class="v57-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
              <span class="v51-keycap">${esc(d.type)} · Câu ${dIdx + 1}/${NB_READING_DRILLS.length}</span>
              <div style="display:flex;gap:5px">
                <button type="button" class="v52-vbtn" id="v57-nbr-say">🔊 Nghe đoạn</button>
                <button type="button" class="v52-vbtn pri" id="v57-nbr-next">Câu tiếp →</button>
              </div>
            </div>
            <p style="font-family:'Fraunces',Georgia,serif;font-size:14.5px;line-height:1.7;margin:4px 0;padding:10px 12px;border-radius:12px;background:var(--surface-card);border:1px solid var(--border-subtle)">${esc(d.passage)}</p>
            <div style="font-size:13px;font-weight:800;color:var(--accent)">❓ ${esc(d.q)}</div>
            <div style="display:flex;flex-direction:column;gap:6px">
              ${d.opts.map((o, i) => `
                <button type="button" class="v57-opt-btn ${picked === i ? (i === d.ans ? 'ok' : 'err') : ''}" data-nbro="${i}">
                  ${esc(o)}
                </button>
              `).join('')}
            </div>
            ${picked !== null ? `<div style="margin-top:6px;font-size:12.5px;font-weight:700;color:${picked === d.ans ? '#15803D' : '#B91C1C'}">💡 ${esc(d.explain)}</div>` : ''}
          </div>

          <div class="v57-card" style="overflow-x:auto">
            <div style="font-weight:800;color:var(--accent);font-size:13.5px">🔑 BẢNG TỪ KHÓA PARAPHRASE KINH ĐIỂN (NGỌC BÁCH KEYWORD TABLE)</div>
            <table class="v57-kw-table">
              <thead>
                <tr><th>Từ trong Câu hỏi</th><th>Paraphrase trong Bài đọc</th><th>Nghĩa Việt</th></tr>
              </thead>
              <tbody>
                ${NB_READING_KEYWORDS.map((k) => `
                  <tr>
                    <td><strong>${esc(k.q)}</strong></td>
                    <td style="color:var(--accent);font-weight:700">${esc(k.p)}</td>
                    <td>${esc(k.vi)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;

      panel.querySelector('#v57-nbr-say').onclick = () => say(d.passage, 'en-GB', 0.9);
      panel.querySelector('#v57-nbr-next').onclick = () => { dIdx = (dIdx + 1) % NB_READING_DRILLS.length; picked = null; render(); };
      panel.querySelectorAll('[data-nbro]').forEach((b) => {
        b.onclick = () => { picked = Number(b.dataset.nbro); render(); };
      });
    };

    render();
    tab.appendChild(panel);
    registerV57SubTab('v54-bar-reading', 'nb-reading-studio', '🏆 Kỹ Năng Chọn Reading', panel);
  }

  /* ========================================================================
     4D. LISTENING: CHỌN ĐÁP ÁN PART 2 & 3 (BẪY ĐỔI Ý) + 12 TỪ TÍN HIỆU
     ======================================================================== */
  const NB_LISTEN_DRILLS = [
    {
      badge: 'Part 2 · Bẫy Đổi Địa Điểm',
      audio: 'We originally planned to hold the photography workshop in the Main Hall, and some posters still mention the Art Room. However, because the projector broke down this morning, we have moved everyone to the Garden Pavilion.',
      q: 'Buổi workshop nhiếp ảnh CUỐI CÙNG được tổ chức ở đâu?',
      opts: ['Main Hall', 'Art Room', 'Garden Pavilion'],
      ans: 2,
      transcript: 'We <span class="v57-trap">originally planned Main Hall</span>... some posters still mention <span class="v57-trap">Art Room</span>. <strong>However</strong>, ... we have moved everyone to the <span class="v57-hl">Garden Pavilion</span>.',
      explain: 'Cẩn thận bẫy "originally planned" và "still mention"! Từ khóa đổi hướng "However" chốt đáp án thật là Garden Pavilion.'
    },
    {
      badge: 'Part 3 · Bẫy Đồng Ý Một Nửa',
      audio: 'Student A: Should we include twenty survey charts in our presentation? Student B: That sounds impressive, though we only have ten minutes. What if we focus on three key graphs and explain them deeply? Student A: Fair point, let us do that.',
      q: 'Hai sinh viên CUỐI CÙNG thống nhất làm gì cho bài thuyết trình?',
      opts: ['Đưa đủ 20 biểu đồ khảo sát vào slide', 'Tập trung phân tích sâu 3 biểu đồ chính', 'Xin giảng viên thêm 10 phút'],
      ans: 1,
      transcript: 'Include <span class="v57-trap">twenty survey charts</span>? That sounds impressive, <strong>though</strong> we only have ten minutes. Focus on <span class="v57-hl">three key graphs</span>... <strong>Fair point, let us do that.</strong>',
      explain: 'Bẫy cực quen của Part 3: người nghe khen xã giao ("sounds impressive") rồi dùng "though" để bác bỏ, sau đó chốt bằng "Fair point, let us do that".'
    },
    {
      badge: 'Part 4 · Bẫy Chuyển Ý Học Thuật',
      audio: 'Early historians believed the ancient canal failed due to lack of funding. Yet recent sediment analysis reveals that prolonged droughts actually forced farmers to abandon the network.',
      q: 'Theo phân tích gần đây, nguyên nhân THỰC SỰ khiến kênh đào cổ bị bỏ hoang là gì?',
      opts: ['Thiếu kinh phí bảo trì', 'Hạn hán kéo dài', 'Chiến tranh phá hủy'],
      ans: 1,
      explain: 'Cụm "Early historians believed..." là quan điểm cũ (bẫy!). Từ tín hiệu "Yet recent analysis reveals..." dẫn ra đáp án thật: prolonged droughts (hạn hán kéo dài).',
      transcript: '<span class="v57-trap">Early historians believed ... lack of funding</span>. <strong>Yet recent sediment analysis reveals</strong> that <span class="v57-hl">prolonged droughts</span> actually forced farmers to abandon the network.'
    }
  ];

  const NB_SIGNPOSTS = [
    { en: 'However / Yet / On second thoughts', vi: 'Tuy nhiên / Nghĩ lại thì → SẮP ĐỔI ĐÁP ÁN!' },
    { en: 'To begin with / Turning now to...', vi: 'Bắt đầu với / Chuyển sang phần... → Đổi mục câu hỏi' },
    { en: 'That sounds great, except...', vi: 'Nghe hay đấy, ngoại trừ... → Bẫy khen rồi bác bỏ' },
    { en: 'Not only... but crucially...', vi: 'Không chỉ... mà quan trọng hơn → Nhấn mạnh đáp án' },
    { en: 'In contrast / Unlike earlier models', vi: 'Trái ngược với / Khác mẫu cũ → Dấu hiệu so sánh' },
    { en: 'The main drawback, though, is...', vi: 'Tuy nhiên nhược điểm chính là... → Điểm chốt MCQ' }
  ];

  function mountNgocBachListeningStudio() {
    const tab = document.getElementById('tab-listening');
    if (!tab || document.getElementById('v57-nb-listening-studio')) return;

    const panel = document.createElement('section');
    panel.id = 'v57-nb-listening-studio';
    panel.className = 'v57-studio';

    let lIdx = 0;
    let picked = null;

    const render = () => {
      const d = NB_LISTEN_DRILLS[lIdx];
      panel.innerHTML = `
        <div class="v52-studio-hdr">
          <div>
            <span class="v51-j-badge">🏆 KỸ NĂNG CHỌN LISTENING NGỌC BÁCH × AIO (LOẠI TRỪ BẪY PART 2–4)</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17.5px;font-weight:800;margin-top:5px">Nghe giọng HD → Loại trừ Distractor → Nhận diện từ tín hiệu chuyển ý</h3>
          </div>
        </div>

        <div class="v57-split">
          <div class="v57-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
              <span class="v51-keycap">${esc(d.badge)} · Bài ${lIdx + 1}/${NB_LISTEN_DRILLS.length}</span>
              <div style="display:flex;gap:5px">
                <button type="button" class="v52-vbtn pri" id="v57-nbl-play">🔊 Nghe 1.0x</button>
                <button type="button" class="v52-vbtn" id="v57-nbl-slow">🐢 Chậm 0.75x</button>
                <button type="button" class="v52-vbtn" id="v57-nbl-next">Bài tiếp →</button>
              </div>
            </div>
            <div style="font-size:13px;font-weight:800;color:var(--accent);margin-top:4px">❓ ${esc(d.q)}</div>
            <div style="display:flex;flex-direction:column;gap:6px">
              ${d.opts.map((o, i) => `
                <button type="button" class="v57-opt-btn ${picked === i ? (i === d.ans ? 'ok' : 'err') : ''}" data-nblo="${i}">
                  ${String.fromCharCode(65 + i)}. ${esc(o)}
                </button>
              `).join('')}
            </div>
            ${picked !== null ? `
              <div style="margin-top:6px;padding:10px 12px;border-radius:12px;background:var(--surface-card);border:1px solid var(--border-subtle);font-size:12.5px;line-height:1.55">
                <div style="font-weight:800;color:${picked === d.ans ? '#15803D' : '#B91C1C'};margin-bottom:5px">💡 ${esc(d.explain)}</div>
                <div style="font-size:12px;color:var(--text-secondary)"><strong>Transcript giải mã bẫy:</strong> ${d.transcript}</div>
              </div>
            ` : ''}
          </div>

          <div class="v57-card">
            <div style="font-weight:800;color:var(--accent);font-size:13.5px">🚦 TỪ TÍN HIỆU CHUYỂN Ý (SIGNPOSTING WORDS) — KHÔNG BAO GIỜ LẠC BÀI</div>
            <div style="display:flex;flex-direction:column;gap:6px">
              ${NB_SIGNPOSTS.map((s, i) => `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:8px 10px;border-radius:11px;background:var(--surface-card);border:1px solid var(--border-subtle)">
                  <div style="font-size:12px"><strong style="color:var(--accent)">${esc(s.en)}</strong><br/><span style="color:var(--text-secondary)">${esc(s.vi)}</span></div>
                  <button type="button" class="v52-vbtn" data-nbspost="${i}" style="padding:3px 7px">🔊</button>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;

      panel.querySelector('#v57-nbl-play').onclick = () => say(d.audio, 'en-GB', 0.94);
      panel.querySelector('#v57-nbl-slow').onclick = () => say(d.audio, 'en-GB', 0.75);
      panel.querySelector('#v57-nbl-next').onclick = () => { lIdx = (lIdx + 1) % NB_LISTEN_DRILLS.length; picked = null; render(); };
      panel.querySelectorAll('[data-nblo]').forEach((b) => {
        b.onclick = () => { picked = Number(b.dataset.nblo); render(); };
      });
      panel.querySelectorAll('[data-nbspost]').forEach((b) => {
        b.onclick = () => say(NB_SIGNPOSTS[Number(b.dataset.nbspost)].en.replace(/\//g, ', '), 'en-GB', 0.88);
      });
    };

    render();
    tab.appendChild(panel);
    registerV57SubTab('v54-bar-listening', 'nb-listening-studio', '🏆 Kỹ Năng Chọn Listening', panel);
  }

  function boot() {
    initWindowsKeyboardEngine();
    initDraggableFabs();
    mountWindowsControlPopover();
    // Wait for v54 & v55 subbars to be mounted cleanly
    setTimeout(() => {
      mountNgocBachWritingStudio();
      mountNgocBachSpeakingStudio();
      mountNgocBachReadingStudio();
      mountNgocBachListeningStudio();
    }, 380);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
