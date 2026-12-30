/* ==========================================================================
   Lucas Band 8.0 — Upgrade v58:
   1. Universal 3-Device Pro Mic Studio (Windows, Samsung Android, Honor Pad)
      - Dual Mode: AI Speech-to-Text Scorer + Real Audio Recorder w/ Live Waveform & Playback
      - Auto-fallback if SpeechRecognition fails or is unsupported
   2. Unified .v54-subbar Guardian (prevents any sub-tab overlap across v54/v55/v57/v58)
   3. IELTS Ngọc Bách Pro Toolkit:
      - Kho Ý Tưởng Song Ngữ Band 8.0+ (8 Chủ đề tủ · Pros/Cons/Causes/Solutions · Copy 1 chạm)
      - Bộ Ghép Câu Mô Tả Số Liệu Task 1 Ngọc Bách (2 cấu trúc Band 8.0 + Audio HD)
      - Bảng Tự Chấm 4 Tiêu Chí TA · CC · LR · GRA (12 mục chuẩn giám khảo)
      - Phòng Luyện Phản Xạ Collocation Ngọc Bách trong tab Từ vựng
   ========================================================================== */
(() => {
  'use strict';

  const esc = (s) => String(s || '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));

  const say = (text, accent = 'en-GB', rate = 0.9, onDone = null) => {
    if (typeof window.v52SpeakHD === 'function') window.v52SpeakHD(text, accent, rate, onDone);
    else if (typeof window.speakText === 'function') window.speakText(text, accent, rate, onDone);
  };

  const normWord = (w) => String(w || '').toLowerCase().replace(/[^a-z0-9'-]/g, '');

  /* ========================================================================
     1. UNIVERSAL 3-DEVICE PRO MIC STUDIO (WINDOWS · SAMSUNG · HONOR PAD)
     ======================================================================== */
  function createProMicStudio() {
    if (document.getElementById('v58-mic-hud')) return;

    const hud = document.createElement('div');
    hud.id = 'v58-mic-hud';
    hud.setAttribute('role', 'dialog');
    hud.setAttribute('aria-label', 'Phòng thu âm & Chấm phát âm Pro');
    document.body.appendChild(hud);

    let mode = 'record'; // 'record' (100% 3 devices w/ waveform & playback) | 'ai' (SpeechRecognition)
    let activeStream = null;
    let activeRecorder = null;
    let activeRec = null;
    let audioCtx = null;
    let rafId = 0;
    let chunks = [];
    let isBusy = false;
    let curTarget = '';
    let curContext = 'Luyện phát âm';
    let lastBlobUrl = '';
    let lastStatus = 'Bấm nút bên dưới để bắt đầu thu âm thật hoặc chấm phát âm AI.';
    let lastTranscript = '';

    const stopAllMic = () => {
      isBusy = false;
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      if (activeRec) {
        try { activeRec.abort(); } catch {}
        activeRec = null;
      }
      if (activeRecorder && activeRecorder.state !== 'inactive') {
        try { activeRecorder.stop(); } catch {}
      }
      activeRecorder = null;
      if (activeStream) {
        activeStream.getTracks().forEach((t) => { try { t.stop(); } catch {} });
        activeStream = null;
      }
      if (audioCtx) {
        try { audioCtx.close(); } catch {}
        audioCtx = null;
      }
    };

    const scoreMatch = (target, heard) => {
      const tWords = String(target || '').split(/\s+/).map(normWord).filter(Boolean);
      const hSet = new Set(String(heard || '').split(/\s+/).map(normWord).filter(Boolean));
      if (!tWords.length) return 100;
      const hits = tWords.filter((x) => hSet.has(x)).length;
      return Math.round((hits / tWords.length) * 100);
    };

    const render = () => {
      hud.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
          <div>
            <div style="font-size:10.5px;font-family:'JetBrains Mono',monospace;font-weight:800;color:var(--accent)">🎙️ PRO MIC STUDIO · WINDOWS / ANDROID / TABLET</div>
            <div style="font-family:'Fraunces',Georgia,serif;font-size:15px;font-weight:800;margin-top:2px">${esc(curContext)}</div>
          </div>
          <button type="button" id="v58-mic-close" class="v52-vbtn" style="padding:3px 8px">✕</button>
        </div>

        ${curTarget ? `
          <div style="padding:8px 10px;border-radius:11px;background:rgba(14,90,84,0.08);border:1px solid rgba(14,90,84,0.22);font-size:12.5px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <strong style="color:var(--accent)">🎯 Câu/từ cần đọc:</strong>
              <button type="button" id="v58-mic-listen" class="v52-vbtn" style="padding:2px 7px;font-size:11px">🔊 Nghe mẫu</button>
            </div>
            <div style="font-weight:700;margin-top:3px">${esc(curTarget)}</div>
          </div>
        ` : ''}

        <div class="v58-section-tabs">
          <button type="button" class="v58-stab ${mode === 'record' ? 'active' : ''}" data-v58-mm="record">🔴 Thu âm &amp; Nghe lại (3 máy)</button>
          <button type="button" class="v58-stab ${mode === 'ai' ? 'active' : ''}" data-v58-mm="ai">🧠 Chấm chữ AI</button>
        </div>

        <div class="v58-mic-meter" id="v58-mic-meter" aria-hidden="true">
          ${Array.from({ length: 14 }).map(() => '<span class="v58-mic-bar"></span>').join('')}
        </div>

        <div class="v58-mic-transcript" id="v58-mic-status">
          <div style="font-weight:700">${lastStatus}</div>
          ${lastTranscript ? `<div style="margin-top:4px;color:var(--accent);font-weight:700">📝 Máy nghe được: “${esc(lastTranscript)}”</div>` : ''}
        </div>

        ${lastBlobUrl ? `<audio controls src="${lastBlobUrl}" style="width:100%;height:36px"></audio>` : ''}

        <div style="display:flex;gap:7px">
          <button type="button" id="v58-mic-go" class="v52-vbtn pri" style="flex:1;justify-content:center;padding:9px 12px;font-size:12.5px">
            ${isBusy ? '⏹ Dừng thu âm' : (mode === 'record' ? '🔴 Bắt đầu thu âm thật' : '🎤 Bắt đầu nói (AI chấm)')}
          </button>
        </div>
      `;

      hud.querySelector('#v58-mic-close').onclick = () => {
        stopAllMic();
        hud.classList.remove('open');
      };
      const listenBtn = hud.querySelector('#v58-mic-listen');
      if (listenBtn) listenBtn.onclick = () => say(curTarget, 'en-GB', 0.88);
      hud.querySelectorAll('[data-v58-mm]').forEach((b) => {
        b.onclick = () => {
          stopAllMic();
          mode = b.dataset.v58Mm;
          lastStatus = mode === 'record'
            ? 'Chế độ Thu âm thật (có sóng âm & phát lại — chạy 100% trên Windows, Samsung, Honor Pad).'
            : 'Chế độ Chấm chữ AI (SpeechRecognition en-US — tự chuyển sang Thu âm thật nếu trình duyệt chặn).';
          render();
        };
      });
      hud.querySelector('#v58-mic-go').onclick = () => {
        if (isBusy) {
          stopAllMic();
          if (mode === 'ai') lastStatus = 'Đã dừng lắng nghe.';
          render();
          return;
        }
        if (mode === 'record') startRealRecorder();
        else startAiRecognition();
      };
    };

    async function startRealRecorder() {
      stopAllMic();
      if (typeof window.stopAllAudio === 'function') window.stopAllAudio();
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        lastStatus = '⚠️ Trình duyệt không hỗ trợ getUserMedia. Hãy mở bằng Chrome hoặc Edge trên HTTPS.';
        render();
        return;
      }
      isBusy = true;
      lastStatus = '⏳ Đang mở Micro thiết bị...';
      render();

      try {
        await new Promise((r) => setTimeout(r, 200));
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
        });
        activeStream = stream;

        // Live audio level visualizer
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          audioCtx = new AC();
          if (audioCtx.state === 'suspended') await audioCtx.resume().catch(() => {});
          const src = audioCtx.createMediaStreamSource(stream);
          const analyser = audioCtx.createAnalyser();
          analyser.fftSize = 64;
          src.connect(analyser);
          const data = new Uint8Array(analyser.frequencyBinCount);
          const tick = () => {
            if (!isBusy || !audioCtx) return;
            analyser.getByteFrequencyData(data);
            const bars = hud.querySelectorAll('.v58-mic-bar');
            bars.forEach((bar, i) => {
              const v = data[i % data.length] || 0;
              const h = Math.max(4, Math.min(28, Math.round((v / 255) * 28)));
              bar.style.height = `${h}px`;
            });
            rafId = requestAnimationFrame(tick);
          };
          tick();
        }

        chunks = [];
        const mimes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus', ''];
        const picked = (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported)
          ? (mimes.find((m) => !m || MediaRecorder.isTypeSupported(m)) || '')
          : '';
        const mr = picked ? new MediaRecorder(stream, { mimeType: picked }) : new MediaRecorder(stream);
        activeRecorder = mr;
        mr.ondataavailable = (ev) => {
          if (ev && ev.data && ev.data.size > 0) chunks.push(ev.data);
        };
        mr.onstop = () => {
          const mimeOut = picked || (chunks[0] && chunks[0].type) || 'audio/webm';
          const blob = new Blob(chunks, { type: mimeOut });
          if (lastBlobUrl && lastBlobUrl.startsWith('blob:')) {
            try { URL.revokeObjectURL(lastBlobUrl); } catch {}
          }
          if (blob.size > 200) {
            lastBlobUrl = URL.createObjectURL(blob);
            lastStatus = `✅ Thu âm thành công (${(blob.size / 1024).toFixed(1)} KB)! Bấm ▶️ bên dưới để nghe lại & so với giọng mẫu.`;
            if (typeof window.addXp === 'function') window.addXp(10, false);
          } else {
            lastStatus = '⚠️ Chưa thu được tiếng — nói to hơn hoặc kiểm tra Micro máy có đang tắt tiếng (Mute) không.';
          }
          isBusy = false;
          render();
        };
        mr.start(250);
        lastStatus = '🔴 ĐANG THU ÂM! Nói to & rõ — nhìn thanh sóng xanh nhảy lên rồi bấm "Dừng thu âm".';
        render();
      } catch (err) {
        stopAllMic();
        const nm = err && err.name ? err.name : '';
        if (nm === 'NotAllowedError' || nm === 'PermissionDeniedError') {
          lastStatus = '⚠️ Micro đang bị chặn quyền! Bấm biểu tượng 🔒 trên thanh địa chỉ → Cho phép Microphone rồi thử lại.';
        } else if (nm === 'NotFoundError') {
          lastStatus = '⚠️ Không tìm thấy thiết bị Microphone trên máy.';
        } else {
          lastStatus = `⚠️ Lỗi mở Micro (${nm || 'unknown'}). Hãy đóng ứng dụng khác đang dùng Mic rồi bấm lại.`;
        }
        render();
      }
    }

    function startAiRecognition() {
      stopAllMic();
      if (typeof window.stopAllAudio === 'function') window.stopAllAudio();
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        mode = 'record';
        lastStatus = 'ℹ️ Trình duyệt này không có Speech-to-Text — đã tự chuyển sang chế độ Thu âm thật + Nghe lại!';
        startRealRecorder();
        return;
      }

      isBusy = true;
      lastTranscript = '';
      lastStatus = '⏳ Đang bật AI lắng nghe (en-US)...';
      render();

      setTimeout(() => {
        if (!isBusy) return;
        try {
          const rec = new SR();
          activeRec = rec;
          rec.lang = 'en-US';
          rec.interimResults = true;
          rec.continuous = false;
          rec.maxAlternatives = 3;

          // Animate gentle pulse while AI listens
          let pulse = 0;
          const anim = () => {
            if (!isBusy || activeRec !== rec) return;
            pulse += 0.16;
            hud.querySelectorAll('.v58-mic-bar').forEach((bar, i) => {
              const h = Math.round(7 + Math.abs(Math.sin(pulse + i * 0.45)) * 14);
              bar.style.height = `${h}px`;
            });
            rafId = requestAnimationFrame(anim);
          };

          rec.onstart = () => {
            lastStatus = '🎤 AI ĐANG NGHE — Em hãy đọc to & rõ ngay bây giờ!';
            render();
            anim();
          };

          rec.onresult = (ev) => {
            const heard = Array.from(ev.results).map((r) => r[0]?.transcript || '').join(' ').trim();
            if (!heard) return;
            lastTranscript = heard;
            const isFinal = ev.results[ev.results.length - 1]?.isFinal;
            if (curTarget) {
              const pct = scoreMatch(curTarget, heard);
              lastStatus = pct >= 70
                ? `✅ Tuyệt vời! Khớp ${pct}% (+10 XP)`
                : (isFinal ? `🔄 Khớp ${pct}% — Bấm 🔊 nghe lại rồi đọc rõ từng từ nhé!` : `🎙️ Đang nhận diện (${pct}%)...`);
              if (pct >= 70 && isFinal && typeof window.addXp === 'function') window.addXp(10, false);
            } else {
              lastStatus = isFinal ? '✅ Đã nhận diện xong giọng nói!' : '🎙️ Đang nhận diện...';
            }
            const stEl = hud.querySelector('#v58-mic-status');
            if (stEl) {
              stEl.innerHTML = `<div style="font-weight:700">${lastStatus}</div><div style="margin-top:4px;color:var(--accent);font-weight:700">📝 Máy nghe được: “${esc(lastTranscript)}”</div>`;
            }
          };

          rec.onerror = (ev) => {
            const err = ev && ev.error ? ev.error : 'unknown';
            stopAllMic();
            if (err === 'service-not-allowed' || err === 'network' || err === 'audio-capture') {
              mode = 'record';
              lastStatus = `ℹ️ Dịch vụ nhận chữ Google tạm bận (${err}) — tự chuyển sang Thu âm thật + Nghe lại!`;
              startRealRecorder();
              return;
            }
            if (err === 'no-speech') {
              lastStatus = '⏱️ Chưa bắt được tiếng — thử nói to hơn hoặc chuyển sang tab "🔴 Thu âm & Nghe lại".';
            } else if (err === 'not-allowed') {
              lastStatus = '⚠️ Micro bị chặn quyền! Bấm biểu tượng 🔒 trên thanh địa chỉ → Cho phép Microphone.';
            } else {
              lastStatus = `⚠️ Lỗi AI Micro (${err}) — chuyển sang tab "🔴 Thu âm & Nghe lại" để thu chắc chắn 100%.`;
            }
            render();
          };

          rec.onend = () => {
            if (activeRec === rec) {
              activeRec = null;
              isBusy = false;
              if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
              render();
            }
          };

          rec.start();
        } catch {
          mode = 'record';
          startRealRecorder();
        }
      }, 220);
    }

    window.v58ProMic = {
      open(target = '', context = 'Luyện phát âm') {
        stopAllMic();
        curTarget = String(target || '').trim();
        curContext = context || 'Luyện phát âm';
        lastTranscript = '';
        lastStatus = 'Chọn "🔴 Thu âm & Nghe lại" (chắc chắn 100% cả 3 thiết bị) hoặc "🧠 Chấm chữ AI".';
        hud.classList.add('open');
        render();
      },
      toggle(target = '', context = 'Luyện phát âm') {
        if (hud.classList.contains('open') && curTarget === String(target || '').trim()) {
          stopAllMic();
          hud.classList.remove('open');
        } else {
          this.open(target, context);
        }
      }
    };

    // Add a convenient Mic Studio pill in Header for quick access on all 3 devices
    if (!document.getElementById('v58-mic-pill')) {
      const pill = document.createElement('button');
      pill.id = 'v58-mic-pill';
      pill.type = 'button';
      pill.className = 'v52-vbtn';
      pill.title = 'Mở Phòng Thu Âm & Kiểm Tra Micro (Windows / Android / Tablet)';
      pill.innerHTML = '<span>🎙️</span><span class="hidden lg:inline">Mic Pro</span>';
      pill.onclick = () => window.v58ProMic.toggle(window.__activeDeepTarget || '', 'Phòng Thu & Kiểm Tra Micro');
      const anchor = document.getElementById('v57-win-pill') || document.getElementById('v56-tap-pill') || document.getElementById('themeToggleBtn');
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(pill, anchor);
    }
  }

  /* ========================================================================
     2. UNIFIED .v54-subbar GUARDIAN (NO PANEL OVERLAP ACROSS v54/v55/v57/v58)
     ======================================================================== */
  function installSubBarGuardian() {
    document.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest ? e.target.closest('.v54-subbar .v54-subtab') : null;
      if (!btn) return;
      const bar = btn.closest('.v54-subbar');
      const tab = bar && bar.parentElement;
      if (!bar || !tab) return;

      // After original handlers run, ensure ONLY the active panel(s) remain visible
      setTimeout(() => {
        const viewId = btn.dataset.v54v;
        const knownDedicated = new Set([
          'v52-listen-traps', 'v54-listen-dictation', 'v55-listen-map', 'v57-nb-listening-studio',
          'v52-read-paraphrase', 'v54-read-scan', 'v55-read-6types', 'v57-nb-reading-studio',
          'v52-write-blueprint', 'v54-write-upgrade', 'v55-nb-writing', 'v57-nb-writing-studio', 'v58-nb-pro-writing',
          'v52-speak-natural', 'v54-speak-part2', 'v55-nb-speaking', 'v57-nb-speaking-studio'
        ]);
        const viewMap = {
          'traps': 'v52-listen-traps', 'dictation': 'v54-listen-dictation', 'listen-map': 'v55-listen-map', 'nb-listening-studio': 'v57-nb-listening-studio',
          'tfng': 'v52-read-paraphrase', 'scan': 'v54-read-scan', 'read-6types': 'v55-read-6types', 'nb-reading-studio': 'v57-nb-reading-studio',
          'blueprint': 'v52-write-blueprint', 'upgrade': 'v54-write-upgrade', 'nb-writing': 'v55-nb-writing', 'nb-writing-studio': 'v57-nb-writing-studio', 'nb-pro-writing': 'v58-nb-pro-writing',
          'idioms': 'v52-speak-natural', 'part2': 'v54-speak-part2', 'nb-speaking': 'v55-nb-speaking', 'nb-speaking-studio': 'v57-nb-speaking-studio'
        };
        const targetElId = viewMap[viewId];
        if (viewId === 'main') {
          Array.from(tab.children).forEach((ch) => {
            if (ch === bar) return;
            if (knownDedicated.has(ch.id)) ch.setAttribute('data-v54-hidden', '1');
            else ch.removeAttribute('data-v54-hidden');
          });
        } else if (targetElId) {
          Array.from(tab.children).forEach((ch) => {
            if (ch === bar) return;
            if (ch.id === targetElId) ch.removeAttribute('data-v54-hidden');
            else ch.setAttribute('data-v54-hidden', '1');
          });
        }
      }, 30);
    }, true);
  }

  /* ========================================================================
     3. IELTS NGỌC BÁCH PRO TOOLKIT IN WRITING (IDEA BANK + TASK 1 BUILDER + 4-CRITERIA CHECKLIST)
     ======================================================================== */
  const NB_IDEA_BANK = [
    {
      topic: 'Education',
      pros: { en: 'Higher education equips graduates with analytical reasoning and specialized credentials that accelerate career mobility.', vi: 'Giáo dục đại học trang bị cho sinh viên tư duy phân tích và bằng cấp chuyên môn giúp thăng tiến nghề nghiệp nhanh hơn.' },
      cons: { en: 'Rising tuition fees saddle young adults with crippling student debt before they even enter the workforce.', vi: 'Học phí tăng cao đặt gánh nặng nợ sinh viên lên người trẻ ngay cả trước khi họ đi làm.' },
      cause: { en: 'Overcrowded curricula prioritize rote memorization for standardized exams over hands-on problem solving.', vi: 'Chương trình học quá tải ưu tiên học vẹt thi cử thay vì giải quyết vấn đề thực tế.' },
      sol: { en: 'Governments should subsidize vocational apprenticeships alongside universities to align training with labour demand.', vi: 'Chính phủ nên trợ giá đào tạo nghề song song đại học để gắn đào tạo với nhu cầu thị trường lao động.' }
    },
    {
      topic: 'Environment',
      pros: { en: 'Transitioning to solar and wind power slashes greenhouse gas emissions while creating millions of green-tech jobs.', vi: 'Chuyển sang điện mặt trời và gió cắt giảm khí nhà kính đồng thời tạo hàng triệu việc làm công nghệ xanh.' },
      cons: { en: 'Unregulated industrial expansion depletes finite resources and inflicts irreversible damage on fragile ecosystems.', vi: 'Mở rộng công nghiệp thiếu kiểm soát làm cạn kiệt tài nguyên hữu hạn và gây hại không thể đảo ngược cho hệ sinh thái.' },
      cause: { en: 'Heavy reliance on fossil fuels and single-use plastics stems from short-term corporate profit motives.', vi: 'Sự phụ thuộc nặng vào nhiên liệu hóa thạch và nhựa dùng một lần bắt nguồn từ động cơ lợi nhuận ngắn hạn.' },
      sol: { en: 'Policymakers should levy carbon taxes on major polluters and reinvest the revenue into public green transit.', vi: 'Nhà hoạch định chính sách nên đánh thuế carbon lên bên gây ô nhiễm lớn và tái đầu tư vào giao thông công cộng xanh.' }
    },
    {
      topic: 'Technology & AI',
      pros: { en: 'Artificial intelligence automates repetitive administrative work, allowing professionals to focus on creative strategy.', vi: 'Trí tuệ nhân tạo tự động hóa việc hành chính lặp lại, giúp nhân sự tập trung vào chiến lược sáng tạo.' },
      cons: { en: 'Algorithmic feeds foster digital addiction and trap users inside polarized echo chambers.', vi: 'Thuật toán gợi ý nuôi dưỡng chứng nghiện màn hình và nhốt người dùng trong các buồng vang quan điểm cực đoan.' },
      cause: { en: 'Rapid technological adoption has outpaced privacy legislation and digital literacy education.', vi: 'Tốc độ ứng dụng công nghệ đã vượt xa luật bảo vệ quyền riêng tư và giáo dục kỹ năng số.' },
      sol: { en: 'Authorities must enact stringent data-protection laws while schools teach students to verify online information critically.', vi: 'Chính quyền phải ban hành luật bảo mật dữ liệu nghiêm ngặt, còn trường học dạy học sinh kiểm chứng thông tin mạng.' }
    },
    {
      topic: 'Health & Lifestyle',
      pros: { en: 'Preventive healthcare campaigns drastically lower long-term hospital expenditure and extend healthy lifespans.', vi: 'Các chiến dịch y tế dự phòng giảm mạnh chi phí bệnh viện dài hạn và kéo dài tuổi thọ khỏe mạnh.' },
      cons: { en: 'Sedentary office routines and ultra-processed diets have triggered a surge in obesity and cardiovascular disease.', vi: 'Thói quen ngồi văn phòng ít vận động và thực phẩm siêu chế biến đã làm bùng phát béo phì và bệnh tim mạch.' },
      cause: { en: 'Long working hours leave urban residents with neither the time nor energy to cook nutritious meals.', vi: 'Giờ làm việc kéo dài khiến cư dân đô thị không còn thời gian lẫn năng lượng nấu bữa ăn đủ chất.' },
      sol: { en: 'Cities should expand free public parks and tax sugary drinks to nudge citizens toward healthier daily habits.', vi: 'Thành phố nên mở rộng công viên miễn phí và đánh thuế đồ uống có đường để thúc đẩy thói quen sống khỏe.' }
    },
    {
      topic: 'Work & Economy',
      pros: { en: 'Hybrid work arrangements cut daily commuting stress and enable companies to recruit global talent.', vi: 'Mô hình làm việc kết hợp giảm căng thẳng đi lại mỗi ngày và giúp doanh nghiệp tuyển nhân tài toàn cầu.' },
      cons: { en: 'Excessive workplace overtime erodes mental well-being and accelerates employee burnout.', vi: 'Làm thêm giờ quá mức bào mòn sức khỏe tinh thần và đẩy nhanh tình trạng kiệt sức của nhân viên.' },
      cause: { en: 'Automation and global outsourcing have widened the gap between high-skilled and low-skilled wages.', vi: 'Tự động hóa và thuê ngoài toàn cầu đã nới rộng khoảng cách lương giữa lao động trình độ cao và thấp.' },
      sol: { en: 'Employers should invest in continuous reskilling programs to keep their existing workforce competitive.', vi: 'Doanh nghiệp nên đầu tư các chương trình đào tạo lại liên tục để giữ lực lượng lao động luôn cạnh tranh.' }
    },
    {
      topic: 'Urban & Transport',
      pros: { en: 'Well-integrated metro networks alleviate severe traffic gridlock and revitalize pedestrian-friendly downtown zones.', vi: 'Mạng lưới tàu điện ngầm đồng bộ giúp giảm ùn tắc nghiêm trọng và làm sống động khu trung tâm đi bộ.' },
      cons: { en: 'Unplanned rural-to-urban migration strains housing supply and drives up living costs beyond average incomes.', vi: 'Di cư tự phát từ nông thôn ra thành thị gây quá tải nhà ở và đẩy chi phí sống vượt xa thu nhập trung bình.' },
      cause: { en: 'Concentrating top universities and corporations solely in megacities forces millions to relocate.', vi: 'Việc tập trung mọi đại học và tập đoàn lớn chỉ ở siêu đô thị buộc hàng triệu người phải đổ về đó.' },
      sol: { en: 'Governments should develop satellite cities with tax incentives for businesses and affordable social housing.', vi: 'Chính phủ nên phát triển các đô thị vệ tinh kèm ưu đãi thuế cho doanh nghiệp và nhà ở xã hội giá hợp lý.' }
    }
  ];

  const T1_SUBJECTS = [
    { en: 'renewable energy consumption', vi: 'mức tiêu thụ năng lượng tái tạo' },
    { en: 'the proportion of university graduates', vi: 'tỷ lệ sinh viên tốt nghiệp đại học' },
    { en: 'public expenditure on healthcare', vi: 'chi tiêu công cho y tế' },
    { en: 'online retail revenue', vi: 'doanh thu bán lẻ trực tuyến' }
  ];
  const T1_TRENDS = [
    { v: 'surged', n: 'surge', vi: 'tăng vọt' },
    { v: 'rose', n: 'rise', vi: 'tăng lên' },
    { v: 'declined', n: 'decline', vi: 'giảm xuống' },
    { v: 'plummeted', n: 'plummet', vi: 'lao dốc mạnh' },
    { v: 'fluctuated', n: 'fluctuation', vi: 'biến động lên xuống' }
  ];
  const T1_DEGREES = [
    { adv: 'dramatically', adj: 'dramatic', vi: 'đáng kể / mạnh mẽ' },
    { adv: 'steadily', adj: 'steady', vi: 'đều đặn' },
    { adv: 'modestly', adj: 'modest', vi: 'khiêm tốn / nhẹ' },
    { adv: 'sharply', adj: 'sharp', vi: 'đột ngột / sắc nét' }
  ];
  const T1_PERIODS = [
    { en: 'between 2005 and 2025', vi: 'từ năm 2005 đến năm 2025' },
    { en: 'over the two-decade period', vi: 'trong suốt giai đoạn hai thập kỷ' },
    { en: 'from 18% to a peak of 64%', vi: 'từ 18% lên đỉnh 64%' }
  ];

  const NB_CHECKLIST = [
    { crit: 'TA/TR', text: 'Trả lời ĐÚNG & ĐỦ mọi vế câu hỏi đề bài (không viết lạc đề hoặc thiếu 1 vế).' },
    { crit: 'TA/TR', text: 'Task 1 có Overview 2 câu (không nhồi số liệu) · Task 2 có lập trường rõ xuyên suốt từ Mở đến Kết.' },
    { crit: 'TA/TR', text: 'Đủ độ dài chuẩn (Task 1 ≥ 150 từ · Task 2 ≥ 250 từ, lý tưởng 270–310 từ).' },
    { crit: 'CC', text: 'Bố cục 4 đoạn rõ ràng (Intro – Body 1 – Body 2 – Conclusion), mỗi đoạn 1 ý chính.' },
    { crit: 'CC', text: 'Dùng từ nối tự nhiên (Moreover, Conversely, Consequently) — không lạm dụng "Firstly, Secondly" máy móc.' },
    { crit: 'CC', text: 'Có phép quy chiếu (this trend, such measures, the former) giúp câu dính chặt nhau.' },
    { crit: 'LR', text: 'Dùng ít nhất 4–6 Collocation chủ đề chuẩn Ngọc Bách (alleviate congestion, enact legislation...).' },
    { crit: 'LR', text: 'Paraphrase từ khóa đề bài, không lặp đi lặp lại 1 từ đơn giản (good, bad, very, people).' },
    { crit: 'LR', text: 'Không dùng văn nói/viết tắt (don’t, can’t, lots of, stuff, kids).' },
    { crit: 'GRA', text: 'Kết hợp linh hoạt câu đơn + câu phức (Although, Whereas, Which, So that).' },
    { crit: 'GRA', text: 'Có ít nhất 1–2 cấu trúc ăn điểm Band 8.0 (Đảo ngữ, Cụm phân từ, Bị động hoặc Câu chẻ).' },
    { crit: 'GRA', text: 'Đã soát kỹ 3 lỗi mất điểm oan: chia động từ số ít/nhiều, mạo từ a/an/the và chính tả.' }
  ];

  function copyToWriteArea(text) {
    const area = document.getElementById('writeArea');
    if (area) {
      area.value = area.value.trim() ? `${area.value.trim()}\n\n${text}` : text;
      area.dispatchEvent(new Event('input', { bubbles: true }));
      if (typeof window.showToast === 'function') window.showToast('📋 Đã chép câu Band 8.0 vào khung Viết bài (Phòng Viết)!', 'success');
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
      if (typeof window.showToast === 'function') window.showToast('📋 Đã sao chép câu Band 8.0!', 'success');
    }
  }

  function mountNgocBachWritingPro() {
    const tab = document.getElementById('tab-writing');
    const bar = document.getElementById('v54-bar-writing');
    if (!tab || !bar || document.getElementById('v58-nb-pro-writing')) return;

    const panel = document.createElement('section');
    panel.id = 'v58-nb-pro-writing';
    panel.className = 'v57-studio';
    panel.setAttribute('data-v54-hidden', '1');

    let sub = 'ideas'; // 'ideas' | 't1builder' | 'checklist'
    let topicIdx = 0;
    let sIdx = 0, tIdx = 0, dIdx = 0, pIdx = 0;
    const checked = new Set();

    const render = () => {
      const curTopic = NB_IDEA_BANK[topicIdx];
      const subObj = T1_SUBJECTS[sIdx];
      const trObj = T1_TRENDS[tIdx];
      const degObj = T1_DEGREES[dIdx];
      const perObj = T1_PERIODS[pIdx];

      const sent1 = `${subObj.en.charAt(0).toUpperCase() + subObj.en.slice(1)} ${trObj.v} ${degObj.adv} ${perObj.en}.`;
      const sent2 = `There was a ${degObj.adj} ${trObj.n} in ${subObj.en} ${perObj.en}.`;
      const sentVi = `${subObj.vi.charAt(0).toUpperCase() + subObj.vi.slice(1)} đã ${trObj.vi} một cách ${degObj.vi} ${perObj.vi}.`;

      const scoreBand = (5.0 + (checked.size / NB_CHECKLIST.length) * 3.5).toFixed(1);

      panel.innerHTML = `
        <div class="v52-studio-hdr">
          <div>
            <span class="v51-j-badge">🏆 IELTS NGỌC BÁCH PRO · Ý TƯỞNG · GHÉP CÂU TASK 1 · TỰ CHẤM 4 TIÊU CHÍ</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17.5px;font-weight:800;margin-top:5px">Bộ công cụ tự học Writing hoàn chỉnh theo hệ thống IELTS Ngọc Bách</h3>
          </div>
        </div>

        <div class="v58-section-tabs">
          <button type="button" class="v58-stab ${sub === 'ideas' ? 'active' : ''}" data-v58-w="ideas">💡 Kho Ý Tưởng 6 Chủ Đề</button>
          <button type="button" class="v58-stab ${sub === 't1builder' ? 'active' : ''}" data-v58-w="t1builder">📊 Ghép Câu Task 1 (Band 8.0)</button>
          <button type="button" class="v58-stab ${sub === 'checklist' ? 'active' : ''}" data-v58-w="checklist">✅ Bảng Tự Chấm 4 Tiêu Chí</button>
        </div>

        ${sub === 'ideas' ? `
          <div class="v57-selector-bar">
            ${NB_IDEA_BANK.map((t, i) => `<button type="button" class="v57-chip-btn ${i === topicIdx ? 'active' : ''}" data-v58-tp="${i}">${esc(t.topic)}</button>`).join('')}
          </div>
          <div class="v58-idea-grid">
            ${[
              { k: 'pros', label: '✅ Ủng hộ / Lợi ích (Pros)' },
              { k: 'cons', label: '⚠️ Phản đối / Bất lợi (Cons)' },
              { k: 'cause', label: '🔎 Nguyên nhân gốc rễ (Causes)' },
              { k: 'sol', label: '🛠️ Giải pháp thực tế (Solutions)' }
            ].map((b) => `
              <div class="v58-idea-card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
                  <strong style="font-size:12.5px;color:var(--accent)">${b.label}</strong>
                  <div style="display:flex;gap:5px">
                    <button type="button" class="v52-vbtn" data-v58-isay="${b.k}" style="padding:3px 8px;font-size:11px">🔊 Nghe</button>
                    <button type="button" class="v52-vbtn pri" data-v58-icopy="${b.k}" style="padding:3px 8px;font-size:11px">📋 Chép vào bài</button>
                  </div>
                </div>
                <div style="font-family:'Fraunces',Georgia,serif;font-size:14px;line-height:1.6;font-weight:600">${esc(curTopic[b.k].en)}</div>
                <div style="font-size:12px;color:var(--text-secondary)">🇻🇳 ${esc(curTopic[b.k].vi)}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${sub === 't1builder' ? `
          <div class="v58-builder-row">
            <div>
              <div style="font-size:11px;font-weight:800;margin-bottom:4px;color:var(--text-secondary)">1. ĐỐI TƯỢNG (SUBJECT)</div>
              <select class="v58-select" id="v58-t1-s">${T1_SUBJECTS.map((x, i) => `<option value="${i}" ${i === sIdx ? 'selected' : ''}>${esc(x.en)}</option>`).join('')}</select>
            </div>
            <div>
              <div style="font-size:11px;font-weight:800;margin-bottom:4px;color:var(--text-secondary)">2. XU HƯỚNG (TREND)</div>
              <select class="v58-select" id="v58-t1-t">${T1_TRENDS.map((x, i) => `<option value="${i}" ${i === tIdx ? 'selected' : ''}>${esc(x.v)} / ${esc(x.n)} (${esc(x.vi)})</option>`).join('')}</select>
            </div>
            <div>
              <div style="font-size:11px;font-weight:800;margin-bottom:4px;color:var(--text-secondary)">3. MỨC ĐỘ (DEGREE)</div>
              <select class="v58-select" id="v58-t1-d">${T1_DEGREES.map((x, i) => `<option value="${i}" ${i === dIdx ? 'selected' : ''}>${esc(x.adv)} / ${esc(x.adj)} (${esc(x.vi)})</option>`).join('')}</select>
            </div>
            <div>
              <div style="font-size:11px;font-weight:800;margin-bottom:4px;color:var(--text-secondary)">4. GIAI ĐOẠN (PERIOD)</div>
              <select class="v58-select" id="v58-t1-p">${T1_PERIODS.map((x, i) => `<option value="${i}" ${i === pIdx ? 'selected' : ''}>${esc(x.en)}</option>`).join('')}</select>
            </div>
          </div>

          <div class="v58-idea-grid">
            <div class="v58-idea-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <span class="v51-keycap">Cấu trúc 1 · Verb + Adverb</span>
                <div style="display:flex;gap:5px">
                  <button type="button" class="v52-vbtn" id="v58-t1-say1">🔊 Nghe</button>
                  <button type="button" class="v52-vbtn pri" id="v58-t1-cp1">📋 Chép</button>
                </div>
              </div>
              <div style="font-family:'Fraunces',Georgia,serif;font-size:15px;font-weight:700;color:var(--accent)">${esc(sent1)}</div>
              <div style="font-size:12px;color:var(--text-secondary)">🇻🇳 ${esc(sentVi)}</div>
            </div>
            <div class="v58-idea-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <span class="v51-keycap">Cấu trúc 2 · There was a + Adj + Noun</span>
                <div style="display:flex;gap:5px">
                  <button type="button" class="v52-vbtn" id="v58-t1-say2">🔊 Nghe</button>
                  <button type="button" class="v52-vbtn pri" id="v58-t1-cp2">📋 Chép</button>
                </div>
              </div>
              <div style="font-family:'Fraunces',Georgia,serif;font-size:15px;font-weight:700;color:var(--accent)">${esc(sent2)}</div>
              <div style="font-size:12px;color:var(--text-secondary)">🇻🇳 ${esc(sentVi)}</div>
            </div>
          </div>
        ` : ''}

        ${sub === 'checklist' ? `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 14px;border-radius:14px;background:rgba(14,90,84,0.1);border:1px solid rgba(14,90,84,0.25)">
            <div style="font-size:13px;font-weight:800">🎯 Đã đạt: ${checked.size}/${NB_CHECKLIST.length} tiêu chí Ngọc Bách</div>
            <span class="v51-keycap" style="font-size:12.5px">Ước lượng Band: ${scoreBand}</span>
          </div>
          <div class="v58-check-grid">
            ${NB_CHECKLIST.map((c, i) => `
              <label class="v58-check-item ${checked.has(i) ? 'checked' : ''}">
                <input type="checkbox" data-v58-ck="${i}" ${checked.has(i) ? 'checked' : ''} />
                <span><strong style="color:var(--accent)">[${c.crit}]</strong> ${esc(c.text)}</span>
              </label>
            `).join('')}
          </div>
        ` : ''}
      `;

      panel.querySelectorAll('[data-v58-w]').forEach((b) => { b.onclick = () => { sub = b.dataset.v58W; render(); }; });
      panel.querySelectorAll('[data-v58-tp]').forEach((b) => { b.onclick = () => { topicIdx = Number(b.dataset.v58Tp); render(); }; });
      panel.querySelectorAll('[data-v58-isay]').forEach((b) => { b.onclick = () => say(curTopic[b.dataset.v58Isay].en, 'en-GB', 0.9); });
      panel.querySelectorAll('[data-v58-icopy]').forEach((b) => { b.onclick = () => copyToWriteArea(curTopic[b.dataset.v58Icopy].en); });

      const selS = panel.querySelector('#v58-t1-s');
      if (selS) {
        selS.onchange = () => { sIdx = Number(selS.value); render(); };
        panel.querySelector('#v58-t1-t').onchange = (e) => { tIdx = Number(e.target.value); render(); };
        panel.querySelector('#v58-t1-d').onchange = (e) => { dIdx = Number(e.target.value); render(); };
        panel.querySelector('#v58-t1-p').onchange = (e) => { pIdx = Number(e.target.value); render(); };
        panel.querySelector('#v58-t1-say1').onclick = () => say(sent1, 'en-GB', 0.9);
        panel.querySelector('#v58-t1-say2').onclick = () => say(sent2, 'en-GB', 0.9);
        panel.querySelector('#v58-t1-cp1').onclick = () => copyToWriteArea(sent1);
        panel.querySelector('#v58-t1-cp2').onclick = () => copyToWriteArea(sent2);
      }

      panel.querySelectorAll('[data-v58-ck]').forEach((inp) => {
        inp.onchange = () => {
          const id = Number(inp.dataset.v58Ck);
          if (inp.checked) checked.add(id);
          else checked.delete(id);
          render();
        };
      });
    };

    render();
    tab.appendChild(panel);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    btn.className = 'v54-subtab';
    btn.dataset.v54v = 'nb-pro-writing';
    btn.setAttribute('aria-selected', 'false');
    btn.textContent = '💡 Ý Tưởng & Tự Chấm NB';
    bar.appendChild(btn);
    btn.onclick = () => {
      bar.querySelectorAll('.v54-subtab').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    };
  }

  /* ========================================================================
     4. PHÒNG LUYỆN PHẢN XẠ COLLOCATION NGỌC BÁCH TRONG TAB TỪ VỰNG
     ======================================================================== */
  const NB_COLLOC_QUIZ = [
    { topic: 'Environment', vi: 'giảm thiểu tác động bất lợi của biến đổi khí hậu', opts: ['mitigate the adverse impacts of climate change', 'do less bad weather effects', 'make climate change smaller'], ans: 0, ex: 'Policymakers must act swiftly to mitigate the adverse impacts of climate change.' },
    { topic: 'Government', vi: 'đóng vai trò là biện pháp răn đe mạnh mẽ', opts: ['be a hard warning sign', 'serve as a strong deterrent', 'stop bad people quickly'], ans: 1, ex: 'Heavy fines serve as a strong deterrent against illegal dumping.' },
    { topic: 'Education', vi: 'thu hẹp khoảng cách thành tích học tập', opts: ['narrow the achievement gap', 'make grades closer together', 'shorten school difference'], ans: 0, ex: 'Targeted mentoring helps narrow the achievement gap for rural students.' },
    { topic: 'Health', vi: 'gây tổn hại nặng nề lên sức khỏe tinh thần', opts: ['bring big pain to mind', 'take a heavy toll on mental health', 'hurt the brain very much'], ans: 1, ex: 'Chronic sleep deprivation takes a heavy toll on mental health.' },
    { topic: 'Work', vi: 'làm trầm trọng thêm bất bình đẳng thu nhập', opts: ['make money difference worse', 'grow salary gap bad', 'exacerbate income inequality'], ans: 2, ex: 'Unchecked inflation can exacerbate income inequality across regions.' },
    { topic: 'Urban', vi: 'giảm bớt tình trạng ùn tắc giao thông nghiêm trọng', opts: ['alleviate severe traffic congestion', 'reduce many cars on road', 'calm down street traffic'], ans: 0, ex: 'Expanding metro lines is the fastest way to alleviate severe traffic congestion.' }
  ];

  function mountNgocBachCollocDrill() {
    const tab = document.getElementById('tab-vocab');
    if (!tab || document.getElementById('v58-nb-colloc-drill')) return;

    const box = document.createElement('section');
    box.id = 'v58-nb-colloc-drill';
    tab.appendChild(box);

    let idx = 0;
    let picked = null;
    let streak = 0;

    const render = () => {
      const q = NB_COLLOC_QUIZ[idx];
      const correctPhrase = q.opts[q.ans];
      box.innerHTML = `
        <div class="v52-studio-hdr">
          <div>
            <span class="v51-j-badge">⚡ LUYỆN PHẢN XẠ COLLOCATION NGỌC BÁCH BAND 8.0–8.5</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin-top:5px">Nhìn nghĩa tiếng Việt → Chọn đúng cụm tủ Band 8.0 (Câu ${idx + 1}/${NB_COLLOC_QUIZ.length})</h3>
          </div>
          <span class="v51-keycap">🔥 Chuỗi đúng: ${streak}</span>
        </div>

        <div style="padding:12px 14px;border-radius:14px;background:var(--surface-muted);border:1px solid var(--border-subtle);margin-bottom:10px">
          <span class="v51-keycap">${esc(q.topic)}</span>
          <div style="font-size:15px;font-weight:800;margin-top:6px">🇻🇳 “${esc(q.vi)}”</div>
        </div>

        <div style="display:flex;flex-direction:column;gap:7px">
          ${q.opts.map((o, i) => `
            <button type="button" class="v57-opt-btn ${picked === i ? (i === q.ans ? 'ok' : 'err') : ''}" data-v58-cq="${i}">
              ${String.fromCharCode(65 + i)}. ${esc(o)}
            </button>
          `).join('')}
        </div>

        ${picked !== null ? `
          <div style="margin-top:10px;padding:11px 13px;border-radius:14px;background:rgba(14,90,84,0.08);border:1px solid rgba(14,90,84,0.22);font-size:12.5px">
            <div style="font-weight:800;color:${picked === q.ans ? '#15803D' : '#B91C1C'}">
              ${picked === q.ans ? '✅ Quá chuẩn Band 8.0+!' : `❌ Đáp án chuẩn Ngọc Bách: "${esc(correctPhrase)}"`}
            </div>
            <div style="margin-top:5px;font-style:italic">💬 “${esc(q.ex)}”</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">
              <button type="button" class="v52-vbtn pri" id="v58-cq-say">🔊 Nghe câu mẫu HD</button>
              <button type="button" class="v52-vbtn" id="v58-cq-slow">🐢 Chậm 0.75x</button>
              <button type="button" class="v52-vbtn" id="v58-cq-next">Câu tiếp →</button>
            </div>
          </div>
        ` : ''}
      `;

      box.querySelectorAll('[data-v58-cq]').forEach((b) => {
        b.onclick = () => {
          if (picked !== null) return;
          picked = Number(b.dataset.v58Cq);
          if (picked === q.ans) {
            streak++;
            if (typeof window.addXp === 'function') window.addXp(5, false);
          } else {
            streak = 0;
          }
          say(correctPhrase, 'en-GB', 0.9);
          render();
        };
      });
      const sayBtn = box.querySelector('#v58-cq-say');
      if (sayBtn) sayBtn.onclick = () => say(q.ex, 'en-GB', 0.9);
      const slowBtn = box.querySelector('#v58-cq-slow');
      if (slowBtn) slowBtn.onclick = () => say(q.ex, 'en-GB', 0.75);
      const nextBtn = box.querySelector('#v58-cq-next');
      if (nextBtn) nextBtn.onclick = () => { idx = (idx + 1) % NB_COLLOC_QUIZ.length; picked = null; render(); };
    };

    render();
  }

  function boot() {
    createProMicStudio();
    installSubBarGuardian();
    mountNgocBachCollocDrill();
    setTimeout(mountNgocBachWritingPro, 460);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
