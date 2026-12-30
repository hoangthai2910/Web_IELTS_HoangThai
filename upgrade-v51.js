/* ==========================================================================
   Lucas Band 8.0 — Upgrade v51: AIO English Interactive Upgrade
   1. Header 1-Tap PWA Install Pill (synced with early <head> capture for Samsung/Android)
   2. Instant Tap/Select Mini-Dictionary Popover (tra từ mọi nơi + nghe + lưu)
   3. AIO Calm Pomodoro Focus Timer Pill (25:00 study rhythm)
   4. AIO "Today's Journey" 3-Step Calm Strip on Dashboard
   ========================================================================== */
(() => {
  'use strict';

  const LS_CUSTOM_V51 = 'lucas_v51_saved_words';

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function speakWord(word) {
    if (!word) return;
    if (typeof window.speakText === 'function') {
      window.speakText(word, 'en-GB', 0.92);
      return;
    }
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(word);
        u.lang = 'en-GB';
        u.rate = 0.92;
        window.speechSynthesis.speak(u);
      }
    } catch {}
  }

  function notify(msg, type = 'info') {
    if (typeof window.showToast === 'function') window.showToast(msg, type);
  }

  /* 1. HEADER 1-TAP PWA INSTALL PILL */
  function mountInstallPill() {
    if (document.getElementById('v51-install-pill')) return;
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    if (isStandalone) return;

    const pill = document.createElement('button');
    pill.id = 'v51-install-pill';
    pill.type = 'button';
    pill.title = 'Cài Lucas Band 8.0 thành App 1 chạm ra màn hình chính';
    pill.innerHTML = '<span>📲</span><span>Cài App</span>';

    const themeBtn = document.getElementById('v49-theme-btn') || document.getElementById('themeToggleBtn');
    if (themeBtn && themeBtn.parentNode) {
      themeBtn.parentNode.insertBefore(pill, themeBtn);
    }

    const syncPill = () => {
      if (window.__lbDeferredPrompt) pill.classList.add('show');
      else pill.classList.remove('show');
    };
    syncPill();
    window.addEventListener('lb-pwa-ready', syncPill);
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      window.__lbDeferredPrompt = e;
      syncPill();
    });
    window.addEventListener('appinstalled', () => {
      window.__lbDeferredPrompt = null;
      syncPill();
    });

    pill.onclick = async () => {
      const evt = window.__lbDeferredPrompt;
      if (!evt) {
        const modal = document.getElementById('installAppModal');
        if (modal) modal.classList.remove('hidden');
        return;
      }
      evt.prompt();
      const choice = await evt.userChoice.catch(() => ({ outcome: 'dismissed' }));
      if (choice && choice.outcome === 'accepted') {
        pill.classList.remove('show');
        notify('🎉 Đang cài Lucas Band 8.0 ra màn hình chính!', 'success');
      }
      window.__lbDeferredPrompt = null;
    };
  }

  /* 2. AIO CALM POMODORO FOCUS TIMER PILL */
  function mountPomodoroPill() {
    if (document.getElementById('v51-pomo-pill')) return;
    const pill = document.createElement('button');
    pill.id = 'v51-pomo-pill';
    pill.type = 'button';
    pill.title = 'Đồng hồ tập trung 25 phút kiểu AIO (Bấm để Chạy/Dừng · Nhấn đúp để Đặt lại)';

    let totalSec = 25 * 60;
    let leftSec = totalSec;
    let timerId = null;

    const fmt = (s) => {
      const m = String(Math.floor(s / 60)).padStart(2, '0');
      const sec = String(s % 60).padStart(2, '0');
      return `${m}:${sec}`;
    };

    const render = () => {
      pill.innerHTML = `<span>${timerId ? '⏸' : '⏱'}</span><span>${fmt(leftSec)}</span>`;
      pill.classList.toggle('running', !!timerId);
    };

    pill.onclick = () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
        render();
        return;
      }
      timerId = setInterval(() => {
        leftSec--;
        if (leftSec <= 0) {
          clearInterval(timerId);
          timerId = null;
          leftSec = totalSec;
          notify('🎉 Tuyệt vời! Em vừa hoàn thành 1 phiên tập trung 25 phút chuẩn AIO!', 'success');
          speakWord('Great job! Focus session complete.');
        }
        render();
      }, 1000);
      render();
      notify('⏱ Đã bật đồng hồ tập trung 25 phút — học sâu không phân tâm nhé!', 'info');
    };

    pill.ondblclick = (e) => {
      e.preventDefault();
      if (timerId) { clearInterval(timerId); timerId = null; }
      leftSec = totalSec;
      render();
      notify('🔄 Đã đặt lại đồng hồ tập trung về 25:00.', 'info');
    };

    render();
    const anchor = document.getElementById('v49-theme-btn') || document.getElementById('themeToggleBtn');
    if (anchor && anchor.parentNode) {
      anchor.parentNode.insertBefore(pill, anchor);
    }
  }

  /* 3. AIO "TODAY'S JOURNEY" 3-STEP CALM STRIP ON DASHBOARD */
  function mountTodayJourney() {
    const dash = document.getElementById('tab-dashboard') || document.getElementById('section-dashboard') || document.querySelector('[data-section="dashboard"]');
    if (!dash || document.getElementById('v51-aio-journey')) return;

    const box = document.createElement('section');
    box.id = 'v51-aio-journey';
    box.setAttribute('aria-label', 'Hành trình hôm nay kiểu AIO English');
    box.innerHTML = `
      <div class="v51-j-top">
        <div>
          <span class="v51-j-badge">🌿 Today's Journey · AIO English Mode</span>
          <h2 class="v51-j-title">Hành trình học sâu hôm nay</h2>
          <p class="v51-j-sub">Nền giấy ấm êm mắt · Bôi đen hoặc chạm đúp bất kỳ từ tiếng Anh nào để tra từ &amp; nghe phát âm tức thì.</p>
        </div>
        <button type="button" id="v51-j-start" class="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold shadow-sm">
          🚀 Bắt đầu ôn ngay
        </button>
      </div>
      <div class="v51-j-grid">
        <button type="button" class="v51-j-step" data-v51-go="vocab">
          <div>
            <div style="font-size:10.5px;font-family:'JetBrains Mono',monospace;color:var(--accent);font-weight:700">BƯỚC 1 · TỪ VỰNG</div>
            <div style="font-size:13px;font-weight:700;margin-top:2px">Ôn SM-2 &amp; Gõ câu sâu</div>
          </div>
          <span class="v51-keycap">6.751+</span>
        </button>
        <button type="button" class="v51-j-step" data-v51-go="reading">
          <div>
            <div style="font-size:10.5px;font-family:'JetBrains Mono',monospace;color:var(--terra,#C76B2A);font-weight:700">BƯỚC 2 · ĐỌC HIỂU</div>
            <div style="font-size:13px;font-weight:700;margin-top:2px">Đọc Reading &amp; Chạm tra từ</div>
          </div>
          <span class="v51-keycap">Reading</span>
        </button>
        <button type="button" class="v51-j-step" data-v51-go="writing">
          <div>
            <div style="font-size:10.5px;font-family:'JetBrains Mono',monospace;color:var(--accent);font-weight:700">BƯỚC 3 · VIẾT &amp; NÓI</div>
            <div style="font-size:13px;font-weight:700;margin-top:2px">Viết câu &amp; Chấm 4 tiêu chí</div>
          </div>
          <span class="v51-keycap">Band 8.0</span>
        </button>
      </div>
    `;

    dash.insertBefore(box, dash.firstChild);

    const goTab = (tabName) => {
      const btn = document.querySelector(`[data-tab="${tabName}"]`);
      if (!btn) return;
      if (document.startViewTransition) {
        document.startViewTransition(() => btn.click());
      } else {
        btn.click();
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    box.querySelector('#v51-j-start').onclick = () => goTab('vocab');
    box.querySelectorAll('.v51-j-step').forEach((b) => {
      b.onclick = () => goTab(b.dataset.v51Go);
    });
  }

  /* 4. AIO INSTANT TAP/SELECT MINI-DICTIONARY POPOVER */
  function mountInstantWordLookup() {
    if (document.getElementById('v51-word-pop')) return;

    const pop = document.createElement('div');
    pop.id = 'v51-word-pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Tra từ nhanh kiểu AIO');
    document.body.appendChild(pop);

    const findLocalWord = (w) => {
      const key = w.toLowerCase();
      const lists = [
        window.VOCAB_DATA,
        window.VOCAB,
        window.EXTENDED_VOCAB,
        window.CORE_VOCAB
      ].filter(Array.isArray);
      for (const arr of lists) {
        const hit = arr.find((item) => item && item.word && String(item.word).toLowerCase() === key);
        if (hit) return hit;
      }
      return null;
    };

    const saveQuickWord = (word, meaning, ipa) => {
      try {
        const prev = JSON.parse(localStorage.getItem(LS_CUSTOM_V51) || '[]');
        if (!prev.some((x) => x.word.toLowerCase() === word.toLowerCase())) {
          prev.unshift({ word, meaning, ipa, at: Date.now() });
          localStorage.setItem(LS_CUSTOM_V51, JSON.stringify(prev.slice(0, 300)));
        }
        notify(`⭐ Đã lưu "${word}" vào Sổ từ nhanh AIO!`, 'success');
      } catch {}
    };

    const openForSelection = async (word, rect) => {
      const clean = word.replace(/^[^a-zA-Z]+|[^a-zA-Z'-]+$/g, '');
      if (!clean || clean.length < 2 || clean.length > 28 || /\s/.test(clean)) return;

      const local = findLocalWord(clean);
      let ipa = local?.ipa || '';
      let pos = local?.pos || local?.type || '';
      let meaning = local?.meaning || local?.vi || '';

      const renderPop = (loading = false) => {
        pop.innerHTML = `
          <div class="v51-wp-head">
            <div>
              <div class="v51-wp-word">${esc(clean)} ${pos ? `<span style="font-size:11px;font-family:'JetBrains Mono',monospace;opacity:.7">(${esc(pos)})</span>` : ''}</div>
              ${ipa ? `<div class="v51-wp-ipa">${esc(ipa)}</div>` : ''}
            </div>
            <button type="button" id="v51-wp-x" aria-label="Đóng" style="border:none;background:transparent;cursor:pointer;color:var(--text-secondary);font-size:14px">✕</button>
          </div>
          <div class="v51-wp-meaning">
            ${loading ? '⏳ Đang tra từ điển Cambridge/Oxford...' : (meaning ? esc(meaning) : 'Chưa có trong kho offline — bấm Nghe để luyện phát âm hoặc lưu lại tra thêm nhé.')}
          </div>
          <div class="v51-wp-actions">
            <button type="button" class="v51-wp-btn pri" id="v51-wp-speak">🔊 Nghe chuẩn</button>
            <button type="button" class="v51-wp-btn" id="v51-wp-save">⭐ Lưu sổ từ</button>
          </div>
        `;
        pop.querySelector('#v51-wp-x').onclick = () => pop.classList.remove('open');
        pop.querySelector('#v51-wp-speak').onclick = () => speakWord(clean);
        pop.querySelector('#v51-wp-save').onclick = () => saveQuickWord(clean, meaning, ipa);
      };

      // Position near selection without going off-screen
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const left = Math.max(12, Math.min(vw - 332, rect.left + rect.width / 2 - 160));
      const top = rect.top > 180 ? rect.top - 154 : Math.min(vh - 170, rect.bottom + 10);
      pop.style.left = `${left}px`;
      pop.style.top = `${Math.max(12, top)}px`;
      renderPop(!meaning);
      pop.classList.add('open');

      if (!meaning) {
        try {
          const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean.toLowerCase())}`);
          if (res.ok) {
            const data = await res.json();
            const entry = data && data[0];
            if (entry) {
              ipa = entry.phonetic || (entry.phonetics && entry.phonetics.find((p) => p.text)?.text) || '';
              const m0 = entry.meanings && entry.meanings[0];
              pos = m0?.partOfSpeech || '';
              meaning = m0?.definitions?.[0]?.definition || '';
            }
          }
        } catch {}
        renderPop(false);
      }
    };

    const handleTrigger = (e) => {
      if (pop.contains(e.target)) return;
      const tag = (e.target && e.target.tagName) || '';
      if (/^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(tag)) return;
      const sel = window.getSelection();
      const text = sel ? sel.toString().trim() : '';
      if (!text || text.length < 2 || text.length > 28 || /\s/.test(text)) return;
      if (!/^[a-zA-Z'-]+$/.test(text)) return;
      try {
        const range = sel.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        if (rect && rect.width > 0) openForSelection(text, rect);
      } catch {}
    };

    document.addEventListener('dblclick', handleTrigger);
    document.addEventListener('mouseup', (e) => {
      if (!pop.contains(e.target) && pop.classList.contains('open')) {
        const sel = window.getSelection();
        if (!sel || !sel.toString().trim()) pop.classList.remove('open');
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && pop.classList.contains('open')) pop.classList.remove('open');
    });
  }

  function boot() {
    mountInstallPill();
    mountPomodoroPill();
    mountTodayJourney();
    mountInstantWordLookup();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
