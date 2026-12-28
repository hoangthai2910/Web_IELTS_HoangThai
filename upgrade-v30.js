/* LexiBand 8.0 Pro — Upgrade v30 Drop-in Script */
(function () {
  'use strict';
  const VALID_TABS = new Set([
    'dashboard', 'foundation', 'vocab', 'listening',
    'reading', 'writing', 'speaking', 'mocktest',
    'coachv3', 'grammar', 'mindset', 'planner'
  ]);
  function openTabFromHash() {
    const raw = (window.location.hash || '').replace(/^#/, '').trim().toLowerCase();
    const map = { read: 'reading', listen: 'listening', write: 'writing', speak: 'speaking', typing: 'vocab' };
    const target = map[raw] || raw;
    if (!target || !VALID_TABS.has(target)) return;
    const btn = document.querySelector(`[data-tab="${target}"]`);
    if (btn) { btn.click(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  }
  function initUpdateBanner() {
    if (!('serviceWorker' in navigator)) return;
    const banner = document.createElement('div');
    banner.id = 'lb30-update-banner';
    banner.innerHTML = '<span>✨ Đã có bản LexiBand v30 mới!</span><button type="button" id="lb30-reload">Cập nhật ngay</button>';
    document.body.appendChild(banner);
    let waiting = null;
    banner.querySelector('#lb30-reload').onclick = () => {
      if (waiting) waiting.postMessage({ type: 'SKIP_WAITING' });
      window.location.reload();
    };
    navigator.serviceWorker.getRegistration().then((reg) => {
      if (!reg) return;
      if (reg.waiting) { waiting = reg.waiting; banner.classList.add('show'); }
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', () => {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            waiting = nw; banner.classList.add('show');
          }
        });
      });
    }).catch(() => {});
  }
  function boot() {
    openTabFromHash();
    window.addEventListener('hashchange', openTabFromHash);
    initUpdateBanner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
