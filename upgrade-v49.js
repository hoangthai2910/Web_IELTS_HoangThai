/* Lucas Band 8.0 — Upgrade v49: Interactive Designer Theme Studio (4 Curated Themes + Airy Layout Toggle) */
(() => {
  'use strict';

  const LS_THEME = 'lucas_v49_theme';
  const LS_AIRY = 'lucas_v49_airy';

  const THEMES = [
    { id: 'ivory',    name: 'Scholar Ivory',    sub: 'Giấy ngà · Ngọc bích', dark: false, bg: 'linear-gradient(135deg,#F5F2EB 45%,#0D5659 45%)' },
    { id: 'midnight', name: 'Midnight Emerald', sub: 'Đêm trầm · Vàng kim',  dark: true,  bg: 'linear-gradient(135deg,#081014 45%,#2DD4BF 45%)' },
    { id: 'nordic',   name: 'Nordic Paper',     sub: 'Tối giản kiểu Notion', dark: false, bg: 'linear-gradient(135deg,#F4F6FA 45%,#1D4E6E 45%)' },
    { id: 'sunset',   name: 'Warm Sunset',      sub: 'Êm mắt · Ban đêm',     dark: false, bg: 'linear-gradient(135deg,#F3EAD6 45%,#9A4A18 45%)' }
  ];

  function applyTheme(id, save = true) {
    const t = THEMES.find(x => x.id === id) || THEMES[0];
    document.documentElement.setAttribute('data-lucas-theme', t.id);
    if (t.dark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    if (save) {
      try {
        localStorage.setItem(LS_THEME, t.id);
        // Keep base theme key synced
        localStorage.setItem('theme', t.dark ? 'dark' : 'light');
      } catch {}
    }
    const pop = document.getElementById('v49-theme-pop');
    if (pop) {
      pop.querySelectorAll('.v49-swatch').forEach(b => {
        b.classList.toggle('active', b.dataset.v49t === t.id);
      });
    }
  }

  function applyAiry(on, save = true) {
    document.documentElement.classList.toggle('v49-airy', !!on);
    if (save) { try { localStorage.setItem(LS_AIRY, on ? '1' : '0'); } catch {} }
  }

  function mountThemeStudio() {
    if (document.getElementById('v49-theme-btn')) return;

    // Place trigger button right next to themeToggleBtn in header
    const oldThemeBtn = document.getElementById('themeToggleBtn');
    const btn = document.createElement('button');
    btn.id = 'v49-theme-btn';
    btn.type = 'button';
    btn.title = 'Chọn 4 giao diện siêu đẹp (Scholar Ivory, Midnight Emerald, Nordic Paper, Warm Sunset)';
    btn.innerHTML = '<span>🎨</span><span class="hidden sm:inline">Giao diện</span>';

    if (oldThemeBtn && oldThemeBtn.parentNode) {
      oldThemeBtn.parentNode.insertBefore(btn, oldThemeBtn);
    } else {
      const hdr = document.querySelector('header');
      if (hdr) hdr.appendChild(btn);
    }

    const pop = document.createElement('div');
    pop.id = 'v49-theme-pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Tùy chỉnh giao diện Lucas Band 8.0');

    let curTheme = localStorage.getItem(LS_THEME) || (document.documentElement.classList.contains('dark') ? 'midnight' : 'ivory');
    let curAiry = localStorage.getItem(LS_AIRY) === '1';

    pop.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
        <strong style="font-family:Fraunces,Georgia,serif;font-size:14px">🎨 Studio Giao Diện 2026</strong>
        <button type="button" id="v49-pop-close" style="border:none;background:transparent;cursor:pointer;font-size:14px;color:var(--text-secondary)">✕</button>
      </div>
      <div style="font-size:11.5px;color:var(--text-secondary)">Chọn bảng màu hài hòa nhất cho mắt của em:</div>
      <div class="v49-swatch-grid">
        ${THEMES.map(t => `
          <button type="button" class="v49-swatch ${t.id === curTheme ? 'active' : ''}" data-v49t="${t.id}">
            <span class="v49-dot" style="background:${t.bg}"></span>
            <span style="min-width:0">
              <span style="display:block;line-height:1.2">${t.name}</span>
              <span style="display:block;font-size:10px;font-weight:500;opacity:.72">${t.sub}</span>
            </span>
          </button>
        `).join('')}
      </div>
      <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:12px;background:var(--surface-muted);font-size:11.5px;font-weight:700;cursor:pointer">
        <span>✨ Chế độ Thoáng rộng (Airy)</span>
        <input type="checkbox" id="v49-airy-chk" ${curAiry ? 'checked' : ''} style="accent-color:#0D5659;width:15px;height:15px" />
      </label>
    `;
    document.body.appendChild(pop);

    btn.onclick = (e) => {
      e.stopPropagation();
      pop.classList.toggle('open');
    };
    pop.querySelector('#v49-pop-close').onclick = () => pop.classList.remove('open');
    pop.querySelectorAll('.v49-swatch').forEach(b => {
      b.onclick = () => applyTheme(b.dataset.v49t, true);
    });
    pop.querySelector('#v49-airy-chk').onchange = (e) => applyAiry(e.target.checked, true);

    document.addEventListener('click', (e) => {
      if (pop.classList.contains('open') && !pop.contains(e.target) && e.target !== btn && !btn.contains(e.target)) {
        pop.classList.remove('open');
      }
    });

    // Keep synced if user clicks original moon/sun toggle
    if (oldThemeBtn) {
      oldThemeBtn.addEventListener('click', () => {
        setTimeout(() => {
          const isDark = document.documentElement.classList.contains('dark');
          applyTheme(isDark ? 'midnight' : 'ivory', true);
        }, 40);
      });
    }

    applyTheme(curTheme, false);
    applyAiry(curAiry, false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountThemeStudio);
  else mountThemeStudio();
})();
