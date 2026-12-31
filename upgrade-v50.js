/* ==========================================================================
   Lucas Band 8.0 — Upgrade v50: Interactive Luxury UI Studio & Spotlight Engine
   - Expands Theme Studio to 6 Curated Palettes (+ Botanical Sage & Oxford Royal)
   - Adds 4-Step Reading Size Switcher (Nhỏ / Chuẩn / Lớn / Siêu rõ)
   - Adds Editorial Paper Grain Toggle
   - Lightweight rAF Spotlight Hover Glow on Bento Cards (Desktop Pointer)
   - Fallback Scroll Progress for browsers without animation-timeline: scroll()
   ========================================================================== */
(() => {
  'use strict';

  const LS_THEME = 'lucas_v49_theme';
  const LS_SCALE = 'lucas_v50_scale';
  const LS_GRAIN = 'lucas_v50_grain';

  const EXTRA_THEMES = [
    { id: 'sage',   name: 'Botanical Sage', sub: 'Xanh dịu · Chống mỏi', dark: false, bg: 'linear-gradient(135deg,#EEF2EB 45%,#1E6B52 45%)' },
    { id: 'royal',  name: 'Oxford Royal',   sub: 'Xanh đêm · Vàng sâm',  dark: true,  bg: 'linear-gradient(135deg,#0B1020 45%,#60A5FA 45%)' },
    { id: 'kindle', name: 'Kindle Paper',   sub: 'Giấy E-Ink · Êm mắt',  dark: false, bg: 'linear-gradient(135deg,#EFECE4 45%,#3A544B 45%)' }
  ];

  const SCALES = [
    { id: 'sm', label: 'Nhỏ' },
    { id: 'md', label: 'Chuẩn' },
    { id: 'lg', label: 'Lớn' },
    { id: 'xl', label: 'Rõ+' }
  ];

  function applyExtraTheme(id, save = true) {
    const extra = EXTRA_THEMES.find(t => t.id === id);
    if (!extra) return false;
    document.documentElement.setAttribute('data-lucas-theme', extra.id);
    document.documentElement.classList.toggle('dark', extra.dark);
    if (save) {
      try {
        localStorage.setItem(LS_THEME, extra.id);
        localStorage.setItem('theme', extra.dark ? 'dark' : 'light');
      } catch {}
    }
    const pop = document.getElementById('v49-theme-pop');
    if (pop) {
      pop.querySelectorAll('.v49-swatch').forEach(b => {
        b.classList.toggle('active', b.dataset.v49t === extra.id);
      });
    }
    return true;
  }

  function applyScale(scaleId, save = true) {
    const valid = SCALES.some(s => s.id === scaleId) ? scaleId : 'md';
    document.documentElement.setAttribute('data-v50-scale', valid);
    if (save) {
      try { localStorage.setItem(LS_SCALE, valid); } catch {}
    }
    document.querySelectorAll('.v50-seg-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.v50Scale === valid);
      b.setAttribute('aria-pressed', b.dataset.v50Scale === valid ? 'true' : 'false');
    });
  }

  function applyGrain(on, save = true) {
    document.documentElement.classList.toggle('v50-grain', !!on);
    if (save) {
      try { localStorage.setItem(LS_GRAIN, on ? '1' : '0'); } catch {}
    }
  }

  function enhanceThemeStudio() {
    const pop = document.getElementById('v49-theme-pop');
    if (!pop || pop.dataset.v50Enhanced) return;
    pop.dataset.v50Enhanced = '1';

    const grid = pop.querySelector('.v49-swatch-grid');
    if (grid) {
      EXTRA_THEMES.forEach(t => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'v49-swatch';
        btn.dataset.v49t = t.id;
        btn.innerHTML = `
          <span class="v49-dot" style="background:${t.bg}"></span>
          <span style="min-width:0">
            <span style="display:block;line-height:1.2">${t.name}</span>
            <span style="display:block;font-size:10px;font-weight:500;opacity:.72">${t.sub}</span>
          </span>
        `;
        btn.onclick = () => applyExtraTheme(t.id, true);
        grid.appendChild(btn);
      });
    }

    // Add Reading Comfort Scale + Paper Grain controls
    const curScale = localStorage.getItem(LS_SCALE) || 'md';
    const curGrain = localStorage.getItem(LS_GRAIN) !== '0'; // Default ON for editorial polish

    const controls = document.createElement('div');
    controls.style.cssText = 'display:flex;flex-direction:column;gap:8px;margin-top:2px';
    controls.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:11px;font-weight:700;color:var(--text-secondary)">
        <span>Aa Cỡ chữ đọc bài</span>
        <span style="font-size:10px;opacity:.8">Tối ưu Tablet &amp; Mobile</span>
      </div>
      <div class="v50-seg-group" role="group" aria-label="Cỡ chữ hiển thị">
        ${SCALES.map(s => `<button type="button" class="v50-seg-btn ${s.id === curScale ? 'active' : ''}" data-v50-scale="${s.id}" aria-pressed="${s.id === curScale}">${s.label}</button>`).join('')}
      </div>
      <label class="v50-toggle-row">
        <span>📄 Vân chấm giấy học thuật</span>
        <input type="checkbox" id="v50-grain-chk" ${curGrain ? 'checked' : ''} style="width:15px;height:15px" />
      </label>
    `;
    pop.appendChild(controls);

    controls.querySelectorAll('.v50-seg-btn').forEach(b => {
      b.onclick = () => applyScale(b.dataset.v50Scale, true);
    });
    controls.querySelector('#v50-grain-chk').onchange = (e) => applyGrain(e.target.checked, true);

    // Re-apply saved extra theme (since v49 falls back to ivory for unknown themes)
    const savedTheme = localStorage.getItem(LS_THEME);
    if (savedTheme && EXTRA_THEMES.some(t => t.id === savedTheme)) {
      applyExtraTheme(savedTheme, false);
    }
    applyScale(curScale, false);
    applyGrain(curGrain, false);
  }

  function initSpotlightHover() {
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    let lastCard = null;
    let px = 0, py = 0;

    document.addEventListener('pointermove', (e) => {
      const card = e.target && e.target.closest ? e.target.closest('.surface-card, .v46-box, .v47-box, .v48-launcher') : null;
      if (!card || card.classList.contains('aio-sidebar')) return;
      lastCard = card;
      px = e.clientX;
      py = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (!lastCard) return;
        const r = lastCard.getBoundingClientRect();
        lastCard.style.setProperty('--v50-mx', `${Math.round(px - r.left)}px`);
        lastCard.style.setProperty('--v50-my', `${Math.round(py - r.top)}px`);
      });
    }, { passive: true });
  }

  function initScrollProgressFallback() {
    if (window.CSS && CSS.supports && CSS.supports('animation-timeline', 'scroll()')) return;
    const bar = document.getElementById('topScrollBar');
    if (!bar) return;
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        bar.style.transform = `scaleX(${ratio})`;
      });
    }, { passive: true });
  }

  function boot() {
    // Apply saved preferences immediately before studio mounts
    const savedScale = localStorage.getItem(LS_SCALE) || 'md';
    const savedGrain = localStorage.getItem(LS_GRAIN) !== '0';
    applyScale(savedScale, false);
    applyGrain(savedGrain, false);

    // Wait briefly if v49 hasn't mounted #v49-theme-pop yet
    enhanceThemeStudio();
    setTimeout(enhanceThemeStudio, 120);
    initSpotlightHover();
    initScrollProgressFallback();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
