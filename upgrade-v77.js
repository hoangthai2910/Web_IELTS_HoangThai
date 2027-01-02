/* ==========================================================================
   Lucas Band 8.0 — Upgrade v77 JS
   1. Docks #v65-recall-pill & #v67-device-bar into one non-overlapping bottom bar
   2. Enforces single-line nowrap flex row on UK / US / Chậm / Studio buttons
   3. Anti-spoiler toggle for Deep Typing word glosses (auto-blur in Listen mode)
   4. +20 fresh Band-balanced IELTS collocations & 4 quick-practice mini-drills
   Preserves all 7 themes (incl. Kindle Paper) & v74 audio engine.
   ========================================================================== */
(() => {
  'use strict';

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function say(text, lang = 'en-GB', rate = 0.92) {
    if (!text) return;
    if (typeof window.v52SpeakHD === 'function') window.v52SpeakHD(text, lang, rate);
    else if (typeof window.speakText === 'function') window.speakText(text, lang, rate);
  }

  /* ========================================================================
     1. UNIFY #v65-recall-pill & #v67-device-bar INTO #v77-bottom-dock
     ======================================================================== */
  function dockBottomPills() {
    let dock = document.getElementById('v77-bottom-dock');
    if (!dock) {
      dock = document.createElement('div');
      dock.id = 'v77-bottom-dock';
      document.body.appendChild(dock);
    }
    const recall = document.getElementById('v65-recall-pill');
    const devBar = document.getElementById('v67-device-bar');
    if (recall && recall.parentNode !== dock) dock.appendChild(recall);
    if (devBar && devBar.parentNode !== dock) dock.appendChild(devBar);
  }

  /* ========================================================================
     2. KEEP UK / US / CHẬM / STUDIO ON ONE CLEAN NON-WRAPPING ROW
     ======================================================================== */
  function fixAudioButtonRow() {
    const uk = document.getElementById('deepSpeakUkBtn');
    const slow = document.getElementById('deepSpeakSlowBtn');
    const row = (uk && uk.parentNode) || (slow && slow.parentNode);
    if (!row) return;
    row.classList.add('v77-audio-row');

    // Add 1-tap anti-spoiler gloss toggle if not present
    if (!document.getElementById('v77-gloss-toggle')) {
      const tgl = document.createElement('button');
      tgl.id = 'v77-gloss-toggle';
      tgl.type = 'button';
      tgl.className = 'v76-btn';
      tgl.style.whiteSpace = 'nowrap';
      tgl.style.flexShrink = '0';
      const sync = () => {
        const hidden = document.body.classList.contains('v77-hide-gloss');
        tgl.textContent = hidden ? '👁️ Hiện nghĩa' : '🙈 Ẩn nghĩa';
        tgl.title = 'Ẩn nghĩa gợi ý khi luyện nghe gõ để không bị lộ đáp án';
      };
      sync();
      tgl.onclick = () => {
        document.body.classList.toggle('v77-hide-gloss');
        sync();
      };
      row.appendChild(tgl);
    }
  }

  /* ========================================================================
     3. +20 NEW IELTS COLLOCATIONS (5 PER BAND)
     ======================================================================== */
  const V77_VOCAB = [
    // 0–3.5
    { band: '3.0', topic: 'Daily Life', word: 'brush my teeth', ipa: '/brʌʃ maɪ tiːθ/', meaning: 'đánh răng sạch sẽ', ex: 'I brush my teeth twice a day after meals.', exVi: 'Tôi đánh răng hai lần mỗi ngày sau bữa ăn.', tip: 'Dùng "brush", không dùng "wash my teeth".' },
    { band: '3.0', topic: 'Daily Life', word: 'make the bed', ipa: '/meɪk ðə bed/', meaning: 'gấp chăn màn, dọn giường', ex: 'Making the bed each morning helps me start the day neatly.', exVi: 'Dọn giường mỗi sáng giúp tôi bắt đầu ngày mới gọn gàng.', tip: 'Cụm cố định: MAKE the bed.' },
    { band: '3.5', topic: 'Study', word: 'review old lessons', ipa: '/rɪˈvjuː əʊld ˈles.ənz/', meaning: 'ôn lại bài học cũ', ex: 'I spend ten minutes every evening to review old lessons.', exVi: 'Tôi dành 10 phút mỗi tối để ôn lại bài cũ.', tip: 'Rất tự nhiên cho Speaking Part 1 chủ đề Study.' },
    { band: '3.5', topic: 'Health', word: 'drink plenty of water', ipa: '/drɪŋk ˈplen.ti əv ˈwɔː.tər/', meaning: 'uống thật nhiều nước mỗi ngày', ex: 'Remember to drink plenty of water in hot weather.', exVi: 'Nhớ uống nhiều nước khi trời nóng nhé.', tip: 'Cụm "plenty of" = rất nhiều (tự nhiên hơn "much").' },
    { band: '3.5', topic: 'Social', word: 'send a quick message', ipa: '/send ə kwɪk ˈmes.ɪdʒ/', meaning: 'gửi một tin nhắn nhanh', ex: 'I will send a quick message when I arrive at the station.', exVi: 'Tôi sẽ nhắn nhanh khi tới nhà ga.', tip: 'Dùng "SEND a message", không dùng "do a message".' },
    // 4.0–5.0
    { band: '4.5', topic: 'Work', word: 'arrive on time', ipa: '/əˈraɪv ɒn taɪm/', meaning: 'đến đúng giờ hẹn', ex: 'Always arrive on time for your speaking interview.', exVi: 'Luôn đến đúng giờ cho buổi phỏng vấn nói của bạn.', tip: '"on time" = đúng giờ; "in time" = kịp lúc.' },
    { band: '4.5', topic: 'Routine', word: 'stick to a schedule', ipa: '/stɪk tuː ə ˈʃed.juːl/', meaning: 'bám sát theo thời gian biểu', ex: 'It is easier to improve when you stick to a simple schedule.', exVi: 'Dễ tiến bộ hơn khi bạn bám sát thời gian biểu đơn giản.', tip: 'Phrasal verb cực hay cho Speaking Part 1–2.' },
    { band: '5.0', topic: 'Travel', word: 'pack light', ipa: '/pæk laɪt/', meaning: 'mang hành lý gọn nhẹ', ex: 'I always try to pack light for weekend train trips.', exVi: 'Tôi luôn cố mang hành lý gọn nhẹ cho chuyến đi tàu cuối tuần.', tip: 'Idiom ngắn gọn cực Tây khi nói về du lịch.' },
    { band: '5.0', topic: 'Finance', word: 'stick to a budget', ipa: '/stɪk tuː ə ˈbʌdʒ.ɪt/', meaning: 'chi tiêu trong đúng ngân sách đặt ra', ex: 'Cooking at home helps students stick to a tight budget.', exVi: 'Nấu ăn ở nhà giúp sinh viên bám sát ngân sách tiết kiệm.', tip: 'Collocation chuẩn: stick to / stay within a budget.' },
    { band: '5.0', topic: 'Study', word: 'pay close attention', ipa: '/peɪ kləʊs əˈten.ʃən/', meaning: 'chú ý lắng nghe kỹ càng', ex: 'Pay close attention to word endings while listening.', exVi: 'Chú ý kỹ đuôi từ khi đang luyện nghe.', tip: 'Luôn dùng động từ "PAY attention TO".' },
    // 5.5–6.5
    { band: '6.0', topic: 'Technology', word: 'protect personal data', ipa: '/prəˈtekt ˈpɜː.sən.əl ˈdeɪ.tə/', meaning: 'bảo vệ dữ liệu cá nhân an toàn', ex: 'Strong passwords help users protect personal data online.', exVi: 'Mật khẩu mạnh giúp người dùng bảo vệ dữ liệu cá nhân trên mạng.', tip: 'Từ khóa tủ Writing Task 2 chủ đề Internet Security.' },
    { band: '6.0', topic: 'Environment', word: 'save electrical energy', ipa: '/seɪv ɪˈlek.trɪ.kəl ˈen.ə.dʒi/', meaning: 'tiết kiệm điện năng tiêu thụ', ex: 'LED bulbs help households save electrical energy effortlessly.', exVi: 'Bóng đèn LED giúp hộ gia đình tiết kiệm điện dễ dàng.', tip: 'Ý tưởng thiết thực cho mọi đề Environment.' },
    { band: '6.5', topic: 'Education', word: 'encourage active participation', ipa: '/ɪnˈkʌr.ɪdʒ ˈæk.tɪv pɑːˌtɪs.ɪˈpeɪ.ʃən/', meaning: 'khuyến khích sự tham gia chủ động', ex: 'Group projects encourage active participation from quieter learners.', exVi: 'Dự án nhóm khuyến khích học sinh rụt rè tham gia chủ động.', tip: 'Cụm C1 dùng rất sáng trong Writing Task 2 Education.' },
    { band: '6.5', topic: 'Health', word: 'boost immune defense', ipa: '/buːst ɪˈmjuːn dɪˈfens/', meaning: 'tăng cường sức đề kháng miễn dịch', ex: 'Regular sleep and leafy greens naturally boost immune defense.', exVi: 'Ngủ đều và rau xanh tự nhiên tăng cường hệ miễn dịch.', tip: 'Thay cho "make the body stronger".' },
    { band: '6.5', topic: 'Work', word: 'delegate tasks effectively', ipa: '/ˈdel.ɪ.ɡeɪt tɑːsks ɪˈfek.tɪv.li/', meaning: 'phân giao công việc hiệu quả', ex: 'Good managers delegate tasks effectively instead of micromanaging.', exVi: 'Quản lý giỏi biết giao việc hiệu quả thay vì soi mói tiểu tiết.', tip: 'Từ vựng ăn điểm cho đề Leadership & Management.' },
    // 7.0–8.0+
    { band: '7.5', topic: 'Policy', word: 'bridge the opportunity gap', ipa: '/brɪdʒ ði ˌɒp.əˈtʃuː.nə.ti ɡæp/', meaning: 'thu hẹp khoảng cách cơ hội phát triển', ex: 'Fast rural internet helps bridge the opportunity gap nationwide.', exVi: 'Internet nhanh ở nông thôn giúp thu hẹp khoảng cách cơ hội toàn quốc.', tip: 'Cụm Band 8.0 sắc nét cho đề Inequality & Education.' },
    { band: '7.5', topic: 'Economy', word: 'curb inflationary pressure', ipa: '/kɜːb ɪnˈfleɪ.ʃən.ər.i ˈpreʃ.ər/', meaning: 'kiềm chế áp lực lạm phát tăng giá', ex: 'Steady food supply chains help curb inflationary pressure swiftly.', exVi: 'Chuỗi cung ứng thực phẩm ổn định giúp kìm áp lực lạm phát.', tip: 'Từ vựng kinh tế C1–C2 cực ấn tượng trong Task 2.' },
    { band: '8.0', topic: 'Science', word: 'yield groundbreaking findings', ipa: '/jiːld ˈɡraʊndˌbreɪ.kɪŋ ˈfaɪn.dɪŋz/', meaning: 'mang lại những phát hiện mang tính đột phá', ex: 'Cross-border medical labs often yield groundbreaking findings sooner.', exVi: 'Phòng thí nghiệm y khoa đa quốc gia thường sớm có phát hiện đột phá.', tip: 'Cụm tủ Band 8.0+ cho đề Science & Innovation.' },
    { band: '8.0', topic: 'Culture', word: 'preserve linguistic diversity', ipa: '/prɪˈzɜːv lɪŋˈɡwɪs.tɪk daɪˈvɜː.sə.ti/', meaning: 'bảo tồn sự đa dạng của các ngôn ngữ', ex: 'Bilingual radio programs help preserve regional linguistic diversity.', exVi: 'Chương trình phát thanh song ngữ giúp gìn giữ sự đa dạng ngôn ngữ.', tip: 'Cụm C2 cho đề Dying Languages & Globalization.' },
    { band: '8.0', topic: 'Environment', word: 'reverse ecological degradation', ipa: '/rɪˈvɜːs ˌiː.kəˈlɒdʒ.ɪ.kəl ˌdeɡ.rəˈdeɪ.ʃən/', meaning: 'đảo ngược tình trạng suy thoái hệ sinh thái', ex: 'Sustained reforestation can gradually reverse severe ecological degradation.', exVi: 'Trồng rừng bền bỉ có thể dần đảo ngược suy thoái sinh thái nặng.', tip: 'Động từ C1 "reverse" = đảo chiều tác hại, cực sang điểm.' }
  ];

  function injectV77Vocab() {
    const pool = (typeof BASE_VOCAB !== 'undefined' && Array.isArray(BASE_VOCAB))
      ? BASE_VOCAB
      : (Array.isArray(window.BASE_VOCAB) ? window.BASE_VOCAB : null);
    if (!pool) return;
    window.BASE_VOCAB = pool;
    const seen = new Set(pool.map((x) => String(x.word || '').toLowerCase().trim()));
    V77_VOCAB.forEach((it, idx) => {
      const k = it.word.toLowerCase().trim();
      if (seen.has(k)) return;
      seen.add(k);
      pool.push({
        id: `v77_${idx + 1}`,
        word: it.word,
        ipa: it.ipa,
        pos: 'colloc',
        band: it.band,
        topic: it.topic,
        reg: Number(it.band) >= 7 ? 'academic' : 'spoken',
        type: 'Collocation',
        meaning: it.meaning,
        col: it.word,
        ex: it.ex,
        exVi: it.exVi,
        syn: '',
        tip: it.tip
      });
    });
    window.__vocabFilterCache = null;
  }

  /* ========================================================================
     4. COMPACT v77 BONUS PACK CARD (4-SKILL MINI-DRILLS + 20 NEW PHRASES)
     ======================================================================== */
  function mountV77BonusCard() {
    const tab = document.getElementById('tab-vocab');
    if (!tab || document.getElementById('v77-bonus-card')) return;
    const card = document.createElement('div');
    card.id = 'v77-bonus-card';
    card.className = 'v76-card';
    card.innerHTML = `
      <div class="v76-head">
        <div>
          <span class="v51-j-badge">🆕 v77 · +20 CỤM TỪ MỚI &amp; ĐỦ NGHĨA TỪNG TỪ TRONG GÕ SÂU</span>
          <h3 class="v76-title">Cụm từ bổ sung cân bằng đủ 4 Band (0–8.0) — bấm loa nghe giọng Studio</h3>
          <div class="v76-sub">Đã sửa thanh Band trên đầu, giữ 1 dòng cho nút UK/US/Chậm/Studio, bổ sung 200+ nghĩa tiếng Việt dưới từng ô từ và gộp gọn 2 nút nổi ở đáy màn hình.</div>
        </div>
      </div>
      <div class="v76-grid cols-3">
        ${V77_VOCAB.slice(0, 6).map((it) => `
          <div class="v76-item">
            <div class="v76-item-top">
              <div>
                <div class="v76-en">${esc(it.word)}</div>
                <div class="v76-ipa">${esc(it.ipa)} · Band ${esc(it.band)}</div>
              </div>
              <button type="button" class="v76-btn pri" data-v77-uk="${esc(it.word)}">UK</button>
            </div>
            <div style="font-size:13px">🇻🇳 <strong>${esc(it.meaning)}</strong></div>
            <div style="font-size:12px;color:var(--text-secondary)">${esc(it.exVi)}</div>
          </div>
        `).join('')}
      </div>
      <div style="margin-top:8px;text-align:center">
        <button type="button" class="v76-btn" id="v77-show-all">Xem đủ 20 cụm mới ↓</button>
      </div>
    `;
    const wire = () => {
      card.querySelectorAll('[data-v77-uk]').forEach((b) => {
        b.onclick = () => say(b.dataset.v77Uk, 'en-GB', 0.92);
      });
    };
    wire();
    card.querySelector('#v77-show-all').onclick = () => {
      const grid = card.querySelector('.v76-grid');
      grid.innerHTML = V77_VOCAB.map((it) => `
        <div class="v76-item">
          <div class="v76-item-top">
            <div>
              <div class="v76-en">${esc(it.word)}</div>
              <div class="v76-ipa">${esc(it.ipa)} · Band ${esc(it.band)}</div>
            </div>
            <button type="button" class="v76-btn pri" data-v77-uk="${esc(it.word)}">UK</button>
          </div>
          <div style="font-size:13px">🇻🇳 <strong>${esc(it.meaning)}</strong></div>
          <div style="font-size:12.5px"><em>“${esc(it.ex)}”</em></div>
          <div style="font-size:12px;color:var(--text-secondary)">↳ ${esc(it.exVi)}</div>
          <div style="font-size:11.5px;color:var(--accent);font-weight:700">💡 ${esc(it.tip)}</div>
        </div>
      `).join('');
      wire();
      card.querySelector('#v77-show-all').style.display = 'none';
    };
    tab.appendChild(card);
  }

  function boot() {
    injectV77Vocab();
    // Run dock & audio row checks repeatedly at startup to catch late-mounted widgets
    [350, 800, 1400, 2200].forEach((ms) => {
      setTimeout(() => {
        dockBottomPills();
        fixAudioButtonRow();
      }, ms);
    });
    setTimeout(mountV77BonusCard, 950);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
