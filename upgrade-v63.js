/* ==========================================================================
   Lucas Band 8.0 — Upgrade v63:
   1. AIO English Flagship Deep Typing Live Telemetry (WPM · Accuracy · Word Progress · Daily Count)
   2. +70 High-Yield IELTS Vocabulary & Collocations across ALL 7 Bands (10 per Band)
      - Pure Vietnamese meaning, strictly distinct collocation, IELTS sentence + pure Vietnamese translation
   ========================================================================== */
(() => {
  'use strict';

  const LS_DAILY_TYPED = 'lucas_v63_daily_typed';

  function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getDailyTypedCount() {
    try {
      const obj = JSON.parse(localStorage.getItem(LS_DAILY_TYPED) || '{}');
      return obj[getTodayKey()] || 0;
    } catch { return 0; }
  }

  function incDailyTypedCount() {
    try {
      const k = getTodayKey();
      const obj = JSON.parse(localStorage.getItem(LS_DAILY_TYPED) || '{}');
      obj[k] = (obj[k] || 0) + 1;
      localStorage.setItem(LS_DAILY_TYPED, JSON.stringify(obj));
      return obj[k];
    } catch { return 0; }
  }

  /* ========================================================================
     1. AIO LIVE TELEMETRY BAR INSIDE DEEP TYPING (WPM · ACC · PROGRESS · DAILY)
     ======================================================================== */
  function mountAioDeepTelemetry() {
    const deepView = document.getElementById('vocab-deep-view');
    const inp = document.getElementById('deepTypingInput');
    const liveEl = document.getElementById('deepLiveDiff');
    const resBox = document.getElementById('deepResultBox');
    const stepper = document.getElementById('v41DeepStepperRow');
    if (!deepView || !inp || !liveEl || document.getElementById('v63-deep-stats')) return;

    const bar = document.createElement('div');
    bar.id = 'v63-deep-stats';
    bar.innerHTML = `
      <div class="v63-stat-row">
        <div class="v63-stat-pills">
          <span class="v63-stat-pill" id="v63-wpm">⚡ 0 WPM</span>
          <span class="v63-stat-pill" id="v63-acc">🎯 100%</span>
          <span class="v63-stat-pill" id="v63-wprog">📝 0 / 0 từ</span>
        </div>
        <span class="v63-stat-pill" id="v63-daily">🔥 Hôm nay: ${getDailyTypedCount()} câu</span>
      </div>
      <div class="v63-word-prog-track"><div class="v63-word-prog-fill" id="v63-pfill"></div></div>
    `;

    if (stepper && stepper.parentNode) stepper.parentNode.insertBefore(bar, stepper);
    else deepView.insertBefore(bar, deepView.firstChild);

    let startTs = 0;
    let lastTarget = '';
    let countedForTarget = '';

    const updateTelemetry = () => {
      const target = String(window.__activeDeepTarget || '').trim();
      if (target !== lastTarget) {
        lastTarget = target;
        startTs = 0;
      }
      const typed = inp.value.trim();
      const tWords = target ? target.split(/\s+/).filter(Boolean) : [];
      const chips = Array.from(liveEl.querySelectorAll('span'));
      const okCount = chips.filter((sp) => sp.textContent && sp.textContent.includes('✓')).length;
      const errCount = chips.filter((sp) => sp.className && sp.className.includes('line-through')).length;

      if (typed.length > 0 && !startTs) startTs = Date.now();
      if (!typed.length) startTs = 0;

      let wpm = 0;
      if (startTs && typed.length >= 2) {
        const mins = Math.max(0.03, (Date.now() - startTs) / 60000);
        wpm = Math.min(180, Math.round((typed.length / 5) / mins));
      }
      const totalChecked = okCount + errCount;
      const acc = totalChecked ? Math.round((okCount / totalChecked) * 100) : 100;
      const pct = tWords.length ? Math.min(100, Math.round((okCount / tWords.length) * 100)) : 0;

      const wpmEl = document.getElementById('v63-wpm');
      const accEl = document.getElementById('v63-acc');
      const wpEl = document.getElementById('v63-wprog');
      const pfEl = document.getElementById('v63-pfill');
      if (wpmEl) wpmEl.textContent = `⚡ ${wpm} WPM`;
      if (accEl) accEl.textContent = `🎯 ${acc}%`;
      if (wpEl) wpEl.textContent = `📝 ${okCount} / ${tWords.length} từ`;
      if (pfEl) pfEl.style.width = `${pct}%`;
    };

    inp.addEventListener('input', updateTelemetry);
    const liveObs = new MutationObserver(updateTelemetry);
    liveObs.observe(liveEl, { childList: true, subtree: true });

    if (resBox) {
      let lastNoteSig = '';
      const renderPostAnswerNote = () => {
        const isShown = !resBox.classList.contains('hidden');
        const w = window.__activeDeepWord;
        const sig = isShown && w ? `${w.word}|${w.exVi || ''}` : 'hidden';
        if (sig === lastNoteSig) return;
        lastNoteSig = sig;

        let note = document.getElementById('v64-deep-post-note');
        if (!isShown || !w) {
          if (note) note.style.display = 'none';
          return;
        }
        if (!note && resBox.parentNode) {
          note = document.createElement('div');
          note.id = 'v64-deep-post-note';
          note.style.cssText = 'margin-top:10px;padding:11px 14px;border-radius:12px;background:rgba(14,90,84,0.07);border:1px solid rgba(14,90,84,0.22);font-size:12.5px;line-height:1.58;text-align:left;';
          resBox.parentNode.insertBefore(note, resBox.nextSibling);
        }
        if (!note) return;
        note.style.display = 'block';
        const escHtml = (s) => String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
        const parts = [];
        if (w.meaning) parts.push(`<div>🇻🇳 <strong>Từ gốc:</strong> <b>${escHtml(w.word)}</b> ${w.ipa ? `(${escHtml(w.ipa)})` : ''} — ${escHtml(w.meaning)}</div>`);
        if (w.col) parts.push(`<div>🧩 <strong>Cụm từ ăn điểm:</strong> ${escHtml(w.col)}</div>`);
        if (w.exVi) parts.push(`<div>📖 <strong>Nghĩa cả câu:</strong> ${escHtml(w.exVi)}</div>`);
        if (w.syn) parts.push(`<div>🔁 <strong>Từ đồng nghĩa:</strong> ${escHtml(w.syn)}</div>`);
        if (w.tip) parts.push(`<div>💡 <strong>Mẹo nhớ nhanh:</strong> ${escHtml(w.tip)}</div>`);
        note.innerHTML = parts.join('');
      };

      const resObs = new MutationObserver(() => {
        const target = String(window.__activeDeepTarget || '').trim();
        const isShown = !resBox.classList.contains('hidden');
        const txt = resBox.textContent || '';
        if (isShown && /100%/.test(txt) && target && countedForTarget !== target) {
          countedForTarget = target;
          const n = incDailyTypedCount();
          const dEl = document.getElementById('v63-daily');
          if (dEl) dEl.textContent = `🔥 Hôm nay: ${n} câu`;
        }
        renderPostAnswerNote();
      });
      resObs.observe(resBox, { attributes: true, attributeFilter: ['class'], childList: true });
    }
    updateTelemetry();
  }

  /* ========================================================================
     2. +100 HIGH-YIELD IELTS VOCABULARY & COLLOCATIONS ACROSS ALL 7 BANDS
     ======================================================================== */
  const V63_VOCAB_PACK = [
    // --- BAND 0-3.5 (25) ---
    { word: 'weather', ipa: '/ˈweð.ər/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'thời tiết hằng ngày', col: 'check the local weather forecast', ex: 'We checked the weather forecast before planning our picnic.', exVi: 'Chúng tôi xem dự báo thời tiết trước khi lên kế hoạch đi dã ngoại.', syn: 'climate, conditions', tip: 'Chủ đề mở đầu rất phổ biến ở Speaking Part 1.' },
    { word: 'borrow', ipa: '/ˈbɒr.əʊ/', pos: 'v', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'mượn (sách, tiền, đồ vật)', col: 'borrow books from the library', ex: 'Students can borrow up to five books from the campus library.', exVi: 'Sinh viên có thể mượn tối đa năm cuốn sách từ thư viện trường.', syn: 'take on loan', tip: 'Phân biệt: "borrow FROM" (mượn từ ai) vs "lend TO" (cho ai mượn).' },
    { word: 'discount', ipa: '/ˈdɪs.kaʊnt/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'giảm giá, chiết khấu', col: 'get a student ticket discount', ex: 'Museum visitors under eighteen receive a twenty percent discount.', exVi: 'Khách tham quan bảo tàng dưới 18 tuổi được giảm giá hai mươi phần trăm.', syn: 'price reduction', tip: 'Xuất hiện liên tục trong Listening Part 1 (mua vé/đăng ký thành viên).' },
    { word: 'healthy', ipa: '/ˈhel.θi/', pos: 'adj', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'khỏe mạnh, lành mạnh', col: 'maintain a healthy daily routine', ex: 'Eating fresh vegetables and sleeping early keeps my body healthy.', exVi: 'Ăn rau tươi và ngủ sớm giúp cơ thể tôi luôn khỏe mạnh.', syn: 'fit, nutritious, well', tip: 'Nâng cấp dần lên "nutritious" (đồ ăn) và "wholesome" ở Band cao hơn.' },
    { word: 'journal', ipa: '/ˈdʒɜː.nəl/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'nhật ký ghi chép / tạp chí chuyên ngành', col: 'keep a daily study journal', ex: 'Writing a short English journal every night builds writing fluency.', exVi: 'Viết nhật ký tiếng Anh ngắn mỗi tối giúp tăng độ trôi chảy khi viết.', syn: 'diary, notebook', tip: 'Từ rất tốt cho Speaking Part 1–2 về thói quen học tập.' },
    { word: 'museum', ipa: '/mjuːˈziː.əm/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'bảo tàng lịch sử / nghệ thuật', col: 'visit the national history museum', ex: 'The city history museum offers free entry on Sunday mornings.', exVi: 'Bảo tàng lịch sử thành phố miễn phí vé vào cửa sáng Chủ nhật.', syn: 'gallery, exhibition hall', tip: 'Hay ra ở Listening Part 2 (bản đồ tham quan bảo tàng).' },
    { word: 'parking', ipa: '/ˈpɑː.kɪŋ/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'bãi đỗ xe, chỗ đậu xe', col: 'free underground car parking', ex: 'Finding street parking near the train station is difficult at noon.', exVi: 'Tìm chỗ đậu xe ven đường gần ga tàu rất khó vào buổi trưa.', syn: 'car park', tip: 'Từ khóa bản đồ Listening Part 2 quen thuộc.' },
    { word: 'recipe', ipa: '/ˈres.ɪ.pi/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'công thức nấu ăn', col: 'follow a simple family recipe', ex: 'My grandmother taught me her traditional soup recipe last summer.', exVi: 'Bà tôi đã dạy tôi công thức nấu súp truyền thống vào mùa hè năm ngoái.', syn: 'cooking instructions', tip: 'Đọc 3 âm tiết /ˈres.ɪ.pi/, tránh nhầm với "receipt" (hóa đơn).' },
    { word: 'refund', ipa: '/ˈriː.fʌnd/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'khoản tiền hoàn lại', col: 'request a full ticket refund', ex: 'Customers can request a full refund within fourteen days of purchase.', exVi: 'Khách hàng có thể yêu cầu hoàn tiền đầy đủ trong vòng 14 ngày mua hàng.', syn: 'reimbursement', tip: 'Từ tủ Listening Part 1 chủ đề hủy vé / đổi hàng.' },
    { word: 'suitcase', ipa: '/ˈsuːt.keɪs/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'va-li đựng quần áo đi du lịch', col: 'carry a lightweight cabin suitcase', ex: 'She packed warm sweaters into a small suitcase for the trip.', exVi: 'Cô ấy xếp áo len ấm vào một chiếc va-li nhỏ cho chuyến đi.', syn: 'travel bag', tip: 'Đếm được (a suitcase / two suitcases), khác với "luggage" không đếm được.' },
    { word: 'breakfast', ipa: '/ˈbrek.fəst/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'bữa ăn sáng', col: 'have a quick breakfast at home', ex: 'I usually eat eggs and toast for breakfast before leaving for work.', exVi: 'Tôi thường ăn trứng và bánh mì nướng cho bữa sáng trước khi đi làm.', syn: 'morning meal', tip: 'Không dùng mạo từ "a/the" trong cụm "have breakfast".' },
    { word: 'neighbor', ipa: '/ˈneɪ.bər/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'hàng xóm, người sống cạnh nhà', col: 'friendly next-door neighbors', ex: 'Our neighbor kindly watered our plants while we traveled abroad.', exVi: 'Hàng xóm đã tốt bụng tưới cây giúp chúng tôi khi nhà đi du lịch nước ngoài.', syn: 'resident next door', tip: 'Anh-Anh viết "neighbour", Anh-Mỹ viết "neighbor" — cả hai đều đúng.' },
    { word: 'schedule', ipa: '/ˈʃed.juːl/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'lịch trình, thời gian biểu', col: 'stick to a busy daily schedule', ex: 'Having a clear study schedule stops me from wasting evenings.', exVi: 'Có lịch học rõ ràng giúp tôi không lãng phí các buổi tối.', syn: 'timetable, plan', tip: 'Cụm hay: "on schedule" (đúng tiến độ) / "ahead of schedule" (sớm hơn dự kiến).' },
    { word: 'comfortable', ipa: '/ˈkʌm.fə.tə.bəl/', pos: 'adj', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'thoải mái, dễ chịu', col: 'wear comfortable walking shoes', ex: 'This quiet corner desk feels very comfortable for reading.', exVi: 'Chiếc bàn góc yên tĩnh này mang lại cảm giác rất thoải mái để đọc sách.', syn: 'cozy, relaxing', tip: 'Đọc gọn 3 âm tiết /ˈkʌmf.tə.bəl/, KHÔNG đọc "com-for-ta-ble"!' },
    { word: 'expensive', ipa: '/ɪkˈspen.sɪv/', pos: 'adj', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'đắt đỏ, tốn nhiều tiền', col: 'too expensive for college students', ex: 'Renting an apartment in the city center has become very expensive.', exVi: 'Thuê căn hộ ở trung tâm thành phố đã trở nên rất đắt đỏ.', syn: 'costly, pricey', tip: 'Trái nghĩa là "cheap" hoặc lịch sự hơn là "affordable" (vừa túi tiền).' },
    { word: 'homework', ipa: '/ˈhəʊm.wɜːk/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'bài tập về nhà', col: 'finish my math homework early', ex: 'Children should finish their homework before playing video games.', exVi: 'Trẻ em nên làm xong bài tập về nhà trước khi chơi trò chơi điện tử.', syn: 'school assignment', tip: 'Danh từ KHÔNG đếm được — tuyệt đối không viết "homeworks" hay "a homework"!' },
    { word: 'language', ipa: '/ˈlæŋ.ɡwɪdʒ/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'ngôn ngữ', col: 'learn a second foreign language', ex: 'Learning a new language opens doors to better career opportunities.', exVi: 'Học một ngôn ngữ mới mở ra cánh cửa tới những cơ hội nghề nghiệp tốt hơn.', syn: 'tongue, speech', tip: 'Chú ý âm /ɡwɪdʒ/ ở cuối, dùng nhiều trong Speaking Part 1.' },
    { word: 'medicine', ipa: '/ˈmed.ɪ.sən/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'thuốc uống / ngành y học', col: 'take prescribed cough medicine', ex: 'The doctor advised me to take this medicine after dinner.', exVi: 'Bác sĩ khuyên tôi uống loại thuốc này sau bữa tối.', syn: 'remedy, medication', tip: 'Dùng động từ "TAKE medicine" (uống thuốc), không dùng "drink medicine".' },
    { word: 'passenger', ipa: '/ˈpæs.ən.dʒər/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'hành khách đi tàu xe / máy bay', col: 'hundreds of morning train passengers', ex: 'Every passenger must wear a seatbelt during takeoff and landing.', exVi: 'Mọi hành khách phải thắt dây an toàn khi máy bay cất và hạ cánh.', syn: 'traveler, commuter', tip: 'Xuất hiện thường xuyên ở Listening Part 1 & 2 (sân bay, nhà ga).' },
    { word: 'quiet', ipa: '/ˈkwaɪ.ət/', pos: 'adj', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'yên tĩnh, ít tiếng ồn', col: 'live in a quiet suburban street', ex: 'I prefer studying in a quiet library rather than a noisy cafe.', exVi: 'Tôi thích học trong thư viện yên tĩnh hơn là quán cà phê ồn ào.', syn: 'peaceful, calm', tip: 'Tránh viết nhầm với "quite" (khá là) — "quiet" có chữ e trước t.' },
    { word: 'remember', ipa: '/rɪˈmem.bər/', pos: 'v', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'nhớ lại, ghi nhớ', col: 'clearly remember my first teacher', ex: 'I still remember the day I rode a bicycle without help.', exVi: 'Tôi vẫn nhớ ngày đầu tiên mình tự đi xe đạp mà không cần ai giữ.', syn: 'recall, keep in mind', tip: 'Remember TO V (nhớ phải làm) khác Remember V-ing (nhớ đã từng làm).' },
    { word: 'shopping', ipa: '/ˈʃɒp.ɪŋ/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'việc mua sắm', col: 'do weekly grocery shopping', ex: 'My parents do their weekly food shopping at the local market.', exVi: 'Bố mẹ tôi đi mua sắm thực phẩm hằng tuần tại khu chợ địa phương.', syn: 'buying goods', tip: 'Đi mua sắm chơi: "go shopping"; đi mua nhu yếu phẩm: "do the shopping".' },
    { word: 'ticket', ipa: '/ˈtɪk.ɪt/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'vé (tàu, xe, xem phim, máy bay)', col: 'book a return train ticket online', ex: 'Booking flight tickets two months ahead saves a lot of money.', exVi: 'Đặt vé máy bay trước hai tháng giúp tiết kiệm rất nhiều tiền.', syn: 'pass, voucher', tip: 'Cụm hay: "one-way ticket" (vé một chiều) vs "return ticket" (vé khứ hồi).' },
    { word: 'umbrella', ipa: '/ʌmˈbrel.ə/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'cái ô / cây dù che mưa nắng', col: 'carry a folding umbrella', ex: 'Always carry a small umbrella during the rainy season in Vietnam.', exVi: 'Hãy luôn mang theo một chiếc ô nhỏ vào mùa mưa ở Việt Nam.', syn: 'parasol', tip: 'Dùng mạo từ "AN umbrella" vì âm đầu là nguyên âm /ʌ/.' },
    { word: 'weekend', ipa: '/ˌwiːkˈend/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'ngày cuối tuần (thứ Bảy, Chủ nhật)', col: 'relax with family at the weekend', ex: 'We often drive to the countryside for fresh air on weekends.', exVi: 'Chúng tôi thường lái xe về vùng quê hít thở không khí trong lành dịp cuối tuần.', syn: 'Saturday and Sunday', tip: 'Anh-Anh dùng "at the weekend", Anh-Mỹ dùng "on the weekend".' },

    // --- BAND 3.5-4.5 (25) ---
    { word: 'achieve', ipa: '/əˈtʃiːv/', pos: 'v', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'đạt được (mục tiêu, điểm số)', col: 'achieve a high band score', ex: 'Consistent daily practice helps learners achieve their target IELTS band.', exVi: 'Luyện tập đều đặn mỗi ngày giúp người học đạt band IELTS mục tiêu.', syn: 'accomplish, attain, reach', tip: 'Danh từ là "achievement" — dùng rất hay ở Speaking Part 2.' },
    { word: 'annual', ipa: '/ˈæn.ju.əl/', pos: 'adj', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'hằng năm, thường niên', col: 'an annual cultural music festival', ex: 'Thousands of tourists attend the town’s annual lantern festival.', exVi: 'Hàng nghìn du khách tham dự lễ hội đèn lồng thường niên của thị trấn.', syn: 'yearly', tip: 'Paraphrase chuẩn của "every year" trong Reading & Listening.' },
    { word: 'attract', ipa: '/əˈtrækt/', pos: 'v', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'thu hút (khách du lịch, đầu tư)', col: 'attract international tourists', ex: 'Historic temples and coastal food markets attract millions of visitors.', exVi: 'Những ngôi đền cổ và chợ ẩm thực ven biển thu hút hàng triệu du khách.', syn: 'draw, appeal to', tip: 'Danh từ: "tourist attraction" (điểm thu hút khách du lịch).' },
    { word: 'challenge', ipa: '/ˈtʃæl.ɪndʒ/', pos: 'n', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'thử thách, khó khăn cần vượt qua', col: 'overcome a major personal challenge', ex: 'Speaking fluently under time pressure is a common challenge for candidates.', exVi: 'Nói trôi chảy dưới áp lực thời gian là thử thách phổ biến với thí sinh.', syn: 'difficulty, obstacle', tip: 'Ghép đẹp: "face / tackle / overcome a challenge".' },
    { word: 'compare', ipa: '/kəmˈpeər/', pos: 'v', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'so sánh giữa hai đối tượng', col: 'compare annual spending figures', ex: 'The bar chart compares household electricity use across four cities.', exVi: 'Biểu đồ cột so sánh mức dùng điện hộ gia đình giữa bốn thành phố.', syn: 'contrast, evaluate', tip: 'Động từ mở bài chuẩn số 1 cho IELTS Writing Task 1.' },
    { word: 'environment', ipa: '/ɪnˈvaɪ.rən.mənt/', pos: 'n', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'môi trường tự nhiên / môi trường sống', col: 'protect the natural environment', ex: 'Recycling paper and glass helps protect our natural environment.', exVi: 'Tái chế giấy và thủy tinh giúp bảo vệ môi trường tự nhiên của chúng ta.', syn: 'ecosystem, surroundings', tip: 'Chú ý chính tả chữ n ở giữa: en-vi-ron-ment!' },
    { word: 'improve', ipa: '/ɪmˈpruːv/', pos: 'v', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'cải thiện, nâng cao chất lượng', col: 'improve public transport reliability', ex: 'Shadowing native recordings every morning quickly improves pronunciation.', exVi: 'Nhại theo băng bản xứ mỗi sáng giúp cải thiện phát âm rất nhanh.', syn: 'enhance, upgrade, boost', tip: 'Danh từ "improvement" dùng tốt cho Task 1 & 2.' },
    { word: 'manage', ipa: '/ˈmæn.ɪdʒ/', pos: 'v', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'quản lý / xoay xở thành công', col: 'manage study time effectively', ex: 'A simple daily checklist helps students manage their exam preparation.', exVi: 'Danh sách việc hằng ngày đơn giản giúp học sinh quản lý lịch ôn thi tốt hơn.', syn: 'handle, organize, cope with', tip: 'Cụm "manage to + V" = xoay xở làm được việc khó.' },
    { word: 'popular', ipa: '/ˈpɒp.jə.lər/', pos: 'adj', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'phổ biến, được nhiều người ưa chuộng', col: 'grow increasingly popular among youth', ex: 'Podcasts have become hugely popular among daily train commuters.', exVi: 'Podcast đã trở nên cực kỳ phổ biến với người đi tàu hằng ngày.', syn: 'well-liked, widespread', tip: 'Đi với giới từ "with" hoặc "among" (popular WITH young people).' },
    { word: 'provide', ipa: '/prəˈvaɪd/', pos: 'v', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'cung cấp, mang lại', col: 'provide free community workshops', ex: 'Public libraries provide quiet desks and free internet for everyone.', exVi: 'Thư viện công cung cấp bàn học yên tĩnh và mạng miễn phí cho mọi người.', syn: 'supply, offer, deliver', tip: 'Cấu trúc: provide SB WITH STH / provide STH FOR SB.' },
    { word: 'advice', ipa: '/ədˈvaɪs/', pos: 'n', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'lời khuyên hữu ích', col: 'follow practical career advice', ex: 'My mentor gave me useful advice before my first job interview.', exVi: 'Người hướng dẫn đã cho tôi lời khuyên hữu ích trước buổi phỏng vấn đầu tiên.', syn: 'guidance, suggestion', tip: 'KHÔNG đếm được! Muốn nói 1 lời khuyên phải dùng "a piece of advice".' },
    { word: 'balance', ipa: '/ˈbæl.əns/', pos: 'n', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'sự cân bằng hài hòa', col: 'strike a healthy work-life balance', ex: 'Young professionals often struggle to keep a good work-life balance.', exVi: 'Người đi làm trẻ thường chật vật giữ cân bằng tốt giữa công việc và cuộc sống.', syn: 'harmony, stability', tip: 'Cụm ghi điểm Writing & Speaking: "strike a balance between A and B".' },
    { word: 'communicate', ipa: '/kəˈmjuː.nɪ.keɪt/', pos: 'v', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'giao tiếp, trao đổi thông tin', col: 'communicate clearly with colleagues', ex: 'Video calls allow remote teams to communicate smoothly across time zones.', exVi: 'Gọi video cho phép nhóm làm việc từ xa giao tiếp trôi chảy giữa các múi giờ.', syn: 'interact, connect', tip: 'Đi với giới từ "with" (communicate WITH someone).' },
    { word: 'concentrate', ipa: '/ˈkɒn.sən.treɪt/', pos: 'v', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'tập trung chú ý cao độ', col: 'concentrate fully on reading', ex: 'Turning off phone notifications helps me concentrate on difficult tasks.', exVi: 'Tắt thông báo điện thoại giúp tôi tập trung vào các việc khó.', syn: 'focus, pay attention', tip: 'Luôn đi với giới từ "ON" (concentrate ON something).' },
    { word: 'convenient', ipa: '/kənˈviː.ni.ənt/', pos: 'adj', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'tiện lợi, thuận tiện', col: 'a convenient online payment system', ex: 'Living near a metro station is very convenient for daily travel.', exVi: 'Sống gần ga tàu điện ngầm rất tiện lợi cho việc đi lại hằng ngày.', syn: 'handy, practical', tip: 'KHÔNG nói "I am convenient"! Hãy nói "It is convenient for me".' },
    { word: 'culture', ipa: '/ˈkʌl.tʃər/', pos: 'n', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'văn hóa, phong tục tập quán', col: 'explore local food and culture', ex: 'Traveling abroad helps students appreciate different traditions and cultures.', exVi: 'Du lịch nước ngoài giúp học sinh trân trọng các truyền thống và nền văn hóa khác nhau.', syn: 'heritage, tradition', tip: 'Tính từ là "cultural" (cultural exchange = giao lưu văn hóa).' },
    { word: 'decision', ipa: '/dɪˈsɪʒ.ən/', pos: 'n', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'quyết định quan trọng', col: 'make a sensible career decision', ex: 'Choosing a university major is an important decision for teenagers.', exVi: 'Chọn chuyên ngành đại học là một quyết định quan trọng với thanh thiếu niên.', syn: 'choice, judgment', tip: 'Luôn dùng động từ "MAKE a decision", không dùng "do a decision".' },
    { word: 'develop', ipa: '/dɪˈvel.əp/', pos: 'v', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'phát triển, rèn luyện kỹ năng', col: 'develop strong teamwork skills', ex: 'Playing group sports helps children develop confidence and teamwork.', exVi: 'Chơi thể thao đồng đội giúp trẻ em phát triển sự tự tin và tinh thần nhóm.', syn: 'build, grow, strengthen', tip: 'Gia đình từ hay dùng: develop (v) → development (n) → developing (adj).' },
    { word: 'experience', ipa: '/ɪkˈspɪə.ri.əns/', pos: 'n', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'kinh nghiệm làm việc / trải nghiệm đáng nhớ', col: 'gain valuable hands-on experience', ex: 'Internships allow graduates to gain practical experience before applying.', exVi: 'Thực tập cho phép sinh viên mới ra trường tích lũy kinh nghiệm thực tế trước khi nộp đơn.', syn: 'practice, background', tip: 'Nghĩa "kinh nghiệm" không đếm được; nghĩa "1 trải nghiệm" đếm được (a great experience).' },
    { word: 'habit', ipa: '/ˈhæb.ɪt/', pos: 'n', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'thói quen lặp đi lặp lại', col: 'build a daily reading habit', ex: 'Reading twenty pages before bed is a relaxing evening habit.', exVi: 'Đọc hai mươi trang sách trước khi ngủ là thói quen buổi tối rất thư giãn.', syn: 'routine, custom', tip: 'Ghép hay: "form a good habit" (tạo thói quen tốt) / "break a bad habit" (bỏ thói quen xấu).' },
    { word: 'opinion', ipa: '/əˈpɪn.jən/', pos: 'n', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'ý kiến, quan điểm cá nhân', col: 'express a balanced personal opinion', ex: 'In my opinion, public parks are essential for every modern neighborhood.', exVi: 'Theo quan điểm của tôi, công viên công cộng rất cần thiết cho mọi khu phố hiện đại.', syn: 'viewpoint, perspective', tip: 'Dùng "In my opinion," (có dấu phẩy), KHÔNG viết "According to my opinion".' },
    { word: 'opportunity', ipa: '/ˌɒp.əˈtʃuː.nə.ti/', pos: 'n', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'cơ hội tốt để làm gì', col: 'seize a golden career opportunity', ex: 'Studying online gives rural students equal opportunities to learn English.', exVi: 'Học trực tuyến mang lại cho học sinh nông thôn cơ hội bình đẳng để học tiếng Anh.', syn: 'chance, opening', tip: 'Ghép chuẩn: "have / get / seize an opportunity to + V".' },
    { word: 'prepare', ipa: '/prɪˈpeər/', pos: 'v', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'chuẩn bị kỹ càng', col: 'prepare thoroughly for the exam', ex: 'Taking weekly mock tests helps candidates prepare calmly for exam day.', exVi: 'Làm đề thi thử mỗi tuần giúp thí sinh chuẩn bị bình tĩnh cho ngày thi.', syn: 'get ready, plan', tip: 'Chuẩn bị cho việc gì dùng giới từ "FOR" (prepare FOR the IELTS test).' },
    { word: 'reduce', ipa: '/rɪˈdʒuːs/', pos: 'v', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'cắt giảm, làm giảm xuống', col: 'reduce single-use plastic waste', ex: 'Using reusable cloth bags helps reduce plastic waste in supermarkets.', exVi: 'Dùng túi vải tái sử dụng giúp giảm rác thải nhựa ở siêu thị.', syn: 'cut down, lower, decrease', tip: 'Động từ dùng được ở cả Task 1 (số liệu giảm) và Task 2 (giảm ô nhiễm/chi phí).' },
    { word: 'support', ipa: '/səˈpɔːt/', pos: 'v', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'ủng hộ, hỗ trợ (tinh thần / tài chính)', col: 'support small local businesses', ex: 'Local communities should support independent farmers and neighborhood shops.', exVi: 'Cộng đồng địa phương nên ủng hộ nông dân độc lập và các cửa hàng quanh khu phố.', syn: 'assist, back, encourage', tip: 'Vừa là động từ vừa là danh từ không đếm được (financial support).' },

    // --- BAND 5.0-5.5 (10) ---
    { word: 'approach', ipa: '/əˈprəʊtʃ/', pos: 'n', band: '5.0-5.5', topic: 'Education', reg: 'academic', meaning: 'cách tiếp cận, phương pháp xử lý', col: 'adopt a balanced teaching approach', ex: 'A hands-on approach makes science lessons far more engaging.', exVi: 'Cách tiếp cận thực hành giúp tiết học khoa học hấp dẫn hơn nhiều.', syn: 'method, strategy', tip: 'Đi với giới từ "to" (an approach TO learning).' },
    { word: 'benefit', ipa: '/ˈben.ɪ.fɪt/', pos: 'n', band: '5.0-5.5', topic: 'Society & Culture', reg: 'core', meaning: 'lợi ích thiết thực', col: 'reap long-term health benefits', ex: 'Cycling to work offers clear financial and physical benefits.', exVi: 'Đạp xe đi làm mang lại lợi ích rõ ràng về cả tài chính lẫn thể chất.', syn: 'advantage, merit, gain', tip: 'Động từ: "benefit FROM + N/V-ing" (hưởng lợi từ).' },
    { word: 'capacity', ipa: '/kəˈpæs.ə.ti/', pos: 'n', band: '5.0-5.5', topic: 'Urbanization', reg: 'academic', meaning: 'sức chứa, công suất, năng lực', col: 'expand renewable energy capacity', ex: 'The new metro line doubled the city’s daily passenger capacity.', exVi: 'Tuyến tàu điện ngầm mới đã tăng gấp đôi sức chở hành khách mỗi ngày.', syn: 'volume, capability', tip: 'Từ học thuật AWL rất hay gặp trong Reading & Task 1.' },
    { word: 'decade', ipa: '/ˈdek.eɪd/', pos: 'n', band: '5.0-5.5', topic: 'Writing Task 1', reg: 'academic', meaning: 'thập kỷ (10 năm)', col: 'over the past two decades', ex: 'Smartphone ownership surged dramatically over the past decade.', exVi: 'Tỷ lệ sở hữu điện thoại thông minh đã tăng vọt trong thập kỷ qua.', syn: 'ten-year period', tip: 'Paraphrase cực đẹp cho "ten years" trong Writing Task 1.' },
    { word: 'diverse', ipa: '/daɪˈvɜːs/', pos: 'adj', band: '5.0-5.5', topic: 'Society & Culture', reg: 'academic', meaning: 'đa dạng, phong phú nhiều loại', col: 'a culturally diverse workforce', ex: 'Diverse teams often generate more innovative business ideas.', exVi: 'Các nhóm đa dạng thường tạo ra nhiều ý tưởng kinh doanh sáng tạo hơn.', syn: 'varied, multifaceted', tip: 'Danh từ "diversity" — rất hay dùng chủ đề Culture & Nature.' },
    { word: 'factor', ipa: '/ˈfæk.tər/', pos: 'n', band: '5.0-5.5', topic: 'Writing Task 2', reg: 'academic', meaning: 'nhân tố, yếu tố góp phần', col: 'a decisive contributing factor', ex: 'Cost and convenience are key factors influencing commuters’ choices.', exVi: 'Chi phí và sự tiện lợi là những yếu tố chính ảnh hưởng lựa chọn đi lại.', syn: 'element, driver, cause', tip: 'Cụm tủ mở đoạn Causes: "Several key factors account for...".' },
    { word: 'global', ipa: '/ˈɡləʊ.bəl/', pos: 'adj', band: '5.0-5.5', topic: 'Globalization & Travel', reg: 'core', meaning: 'toàn cầu, trên phạm vi thế giới', col: 'tackle global climate challenges', ex: 'Climate change is a global issue requiring coordinated action.', exVi: 'Biến đổi khí hậu là vấn đề toàn cầu đòi hỏi hành động phối hợp.', syn: 'worldwide, international', tip: 'Thay cho "in the whole world" cho câu gọn và học thuật hơn.' },
    { word: 'maintain', ipa: '/meɪnˈteɪn/', pos: 'v', band: '5.0-5.5', topic: 'Health', reg: 'academic', meaning: 'duy trì ổn định lâu dài', col: 'maintain a healthy work-life balance', ex: 'Setting clear evening boundaries helps workers maintain mental health.', exVi: 'Đặt ranh giới rõ ràng buổi tối giúp nhân viên duy trì sức khỏe tinh thần.', syn: 'sustain, keep up, preserve', tip: 'Động từ AWL dùng được cho hầu hết mọi chủ đề IELTS.' },
    { word: 'resource', ipa: '/rɪˈzɔːs/', pos: 'n', band: '5.0-5.5', topic: 'Environment', reg: 'academic', meaning: 'nguồn tài nguyên / nguồn lực', col: 'conserve finite natural resources', ex: 'Schools in remote areas often lack basic digital learning resources.', exVi: 'Trường học vùng sâu thường thiếu các nguồn học liệu số cơ bản.', syn: 'asset, supply, reserve', tip: 'Cụm tủ Ngọc Bách: "allocate budgetary resources".' },
    { word: 'trend', ipa: '/trend/', pos: 'n', band: '5.0-5.5', topic: 'Writing Task 1', reg: 'academic', meaning: 'xu hướng chung đang diễn ra', col: 'follow a clear upward trend', ex: 'The graph reveals a steady upward trend in electric bike sales.', exVi: 'Biểu đồ cho thấy xu hướng tăng đều trong doanh số xe đạp điện.', syn: 'pattern, tendency, trajectory', tip: 'Từ bắt buộc dùng trong Overview của Writing Task 1.' },

    // --- BAND 6.0-6.5 (10) ---
    { word: 'accountable', ipa: '/əˈkaʊn.tə.bəl/', pos: 'adj', band: '6.0-6.5', topic: 'Government & Policy', reg: 'academic', meaning: 'chịu trách nhiệm giải trình', col: 'hold big polluters accountable', ex: 'Strict environmental laws hold corporations accountable for chemical leaks.', exVi: 'Luật môi trường nghiêm khắc buộc doanh nghiệp chịu trách nhiệm về rò rỉ hóa chất.', syn: 'responsible, answerable', tip: 'Cụm tủ Task 2: "hold + sb + accountable for...".' },
    { word: 'chronic', ipa: '/ˈkrɒn.ɪk/', pos: 'adj', band: '6.0-6.5', topic: 'Mental Health & Sleep (2026)', reg: 'academic', meaning: 'mãn tính, kéo dài dai dẳng', col: 'suffer from chronic sleep deprivation', ex: 'Chronic stress weakens immunity and reduces workplace focus.', exVi: 'Căng thẳng kéo dài làm suy yếu miễn dịch và giảm tập trung công việc.', syn: 'persistent, long-term', tip: 'Rất hay ghép với: chronic stress / chronic illness / chronic congestion.' },
    { word: 'congestion', ipa: '/kənˈdʒes.tʃən/', pos: 'n', band: '6.0-6.5', topic: 'Smart Cities & Transit (2026)', reg: 'academic', meaning: 'tình trạng ùn tắc giao thông nghiêm trọng', col: 'ease peak-hour traffic congestion', ex: 'Congestion pricing in London noticeably reduced central city traffic.', exVi: 'Thu phí chống ùn tắc ở London đã giảm rõ rệt xe cộ khu trung tâm.', syn: 'gridlock, traffic jam', tip: 'Thay cho "traffic jam" để ăn điểm Lexical Resource.' },
    { word: 'demographic', ipa: '/ˌdem.əˈɡræf.ɪk/', pos: 'adj', band: '6.0-6.5', topic: 'Aging & Healthcare (2026)', reg: 'academic', meaning: 'thuộc về nhân khẩu học / cơ cấu dân số', col: 'a major demographic shift', ex: 'Japan is experiencing a rapid demographic shift toward an older population.', exVi: 'Nhật Bản đang trải qua sự chuyển dịch nhân khẩu học nhanh sang dân số già.', syn: 'population-related', tip: 'Từ khóa đắt giá cho chủ đề Aging Population & Task 1.' },
    { word: 'emissions', ipa: '/ɪˈmɪʃ.ənz/', pos: 'n', band: '6.0-6.5', topic: 'Climate & Green Tech (2026)', reg: 'academic', meaning: 'khí thải (carbon, nhà kính)', col: 'slash greenhouse gas emissions', ex: 'Switching to electric freight trains cuts national carbon emissions.', exVi: 'Chuyển sang tàu chở hàng chạy điện cắt giảm khí thải carbon quốc gia.', syn: 'exhaust, discharge', tip: 'Thường dùng số nhiều "carbon emissions".' },
    { word: 'ethics', ipa: '/ˈeθ.ɪks/', pos: 'n', band: '6.0-6.5', topic: 'AI & Digital Ethics (2026)', reg: 'academic', meaning: 'đạo đức nghề nghiệp / chuẩn mực đạo đức', col: 'raise serious ethical concerns', ex: 'Autonomous weapons raise urgent questions about technology ethics.', exVi: 'Vũ khí tự hành đặt ra những câu hỏi cấp bách về đạo đức công nghệ.', syn: 'morals, principles', tip: 'Tính từ "ethical" (ethical dilemma / ethical oversight).' },
    { word: 'literacy', ipa: '/ˈlɪt.ər.ə.si/', pos: 'n', band: '6.0-6.5', topic: 'Education & EdTech (2026)', reg: 'academic', meaning: 'trình độ hiểu biết, năng lực đọc viết / công nghệ', col: 'strengthen digital media literacy', ex: 'Financial literacy should be taught in every high school curriculum.', exVi: 'Hiểu biết tài chính nên được dạy trong mọi chương trình trung học.', syn: 'competence, proficiency', tip: 'Cụm cực hot 2026: "digital literacy / financial literacy / media literacy".' },
    { word: 'obesity', ipa: '/əʊˈbiː.sə.ti/', pos: 'n', band: '6.0-6.5', topic: 'Health', reg: 'academic', meaning: 'bệnh béo phì', col: 'curb childhood obesity rates', ex: 'Sugary drinks and sedentary habits fuel rising childhood obesity.', exVi: 'Đồ uống có đường và thói quen ít vận động thúc đẩy béo phì ở trẻ em.', syn: 'extreme overweight', tip: 'Chủ đề tủ IELTS Writing Task 2 về Health & Sugar Tax.' },
    { word: 'subsidize', ipa: '/ˈsʌb.sɪ.daɪz/', pos: 'v', band: '6.0-6.5', topic: 'Government & Policy', reg: 'academic', meaning: 'trợ giá, hỗ trợ tài chính từ nhà nước', col: 'subsidize clean public transit', ex: 'Governments can subsidize train fares to encourage greener commuting.', exVi: 'Chính phủ có thể trợ giá vé tàu để khuyến khích đi lại xanh hơn.', syn: 'fund, sponsor, back financially', tip: 'Danh từ: "government subsidies" (khoản trợ cấp chính phủ).' },
    { word: 'vocational', ipa: '/vəʊˈkeɪ.ʃən.əl/', pos: 'adj', band: '6.0-6.5', topic: 'Education', reg: 'academic', meaning: 'thuộc về đào tạo nghề thực hành', col: 'pursue vocational trade training', ex: 'Vocational colleges prepare skilled technicians for high-demand industries.', exVi: 'Trường cao đẳng nghề đào tạo kỹ thuật viên lành nghề cho ngành khát nhân lực.', syn: 'occupational, trade-based', tip: 'Từ khóa bắt buộc cho đề University vs Vocational Training.' },

    // --- BAND 7.0 (10) ---
    { word: 'autonomous', ipa: '/ɔːˈtɒn.ə.məs/', pos: 'adj', band: '7.0', topic: 'Education & EdTech (2026)', reg: 'academic', meaning: 'tự chủ, độc lập tự điều hành', col: 'become an autonomous learner', ex: 'Spaced-repetition apps help students become more autonomous learners.', exVi: 'Ứng dụng lặp lại ngắt quãng giúp học sinh trở thành người học tự chủ hơn.', syn: 'independent, self-directed', tip: 'Dùng tốt cho cả giáo dục (autonomous learning) và xe tự lái.' },
    { word: 'deterrent', ipa: '/dɪˈter.ənt/', pos: 'n', band: '7.0', topic: 'Crime & Law', reg: 'academic', meaning: 'biện pháp răn đe ngăn phạm tội', col: 'act as an effective deterrent', ex: 'Heavy speeding fines act as a strong deterrent against reckless driving.', exVi: 'Mức phạt quá tốc độ nặng đóng vai trò răn đe mạnh với lái xe ẩu.', syn: 'disincentive, preventive measure', tip: 'Cụm tủ Ngọc Bách chủ đề Crime: "serve as a strong deterrent".' },
    { word: 'equilibrium', ipa: '/ˌiː.kwɪˈlɪb.ri.əm/', pos: 'n', band: '7.0', topic: 'Environment', reg: 'academic', meaning: 'trạng thái cân bằng ổn định', col: 'maintain ecological equilibrium', ex: 'Protecting apex predators helps maintain natural ecological equilibrium.', exVi: 'Bảo vệ động vật đầu chuỗi thức ăn giúp duy trì cân bằng sinh thái tự nhiên.', syn: 'balance, stability', tip: 'Nâng cấp từ "balance" (work-life equilibrium / ecological equilibrium).' },
    { word: 'fragmented', ipa: '/ˈfræɡ.men.tɪd/', pos: 'adj', band: '7.0', topic: 'Mental Health & Sleep (2026)', reg: 'academic', meaning: 'bị phân mảnh, đứt quãng không liền mạch', col: 'suffer from fragmented attention spans', ex: 'Constant phone alerts leave workers with fragmented focus all day.', exVi: 'Thông báo điện thoại liên tục khiến sự tập trung của nhân viên bị phân mảnh cả ngày.', syn: 'broken, disjointed', tip: 'Tính từ cực sắc cho chủ đề Social Media & Deep Reading.' },
    { word: 'impetus', ipa: '/ˈɪm.pɪ.təs/', pos: 'n', band: '7.0', topic: 'Work & Economy', reg: 'academic', meaning: 'động lực thúc đẩy mạnh mẽ', col: 'provide fresh economic impetus', ex: 'Green infrastructure projects gave new impetus to local manufacturing.', exVi: 'Các dự án hạ tầng xanh tạo động lực mới cho ngành sản xuất địa phương.', syn: 'momentum, boost, drive', tip: 'Cụm C1: "give / provide impetus to...".' },
    { word: 'lucrative', ipa: '/ˈluː.krə.tɪv/', pos: 'adj', band: '7.0', topic: 'Work & Economy', reg: 'academic', meaning: 'sinh lời cao, béo bở về tài chính', col: 'pursue a lucrative tech career', ex: 'Renewable energy engineering has become a lucrative career path.', exVi: 'Kỹ thuật năng lượng tái tạo đã trở thành con đường sự nghiệp thu nhập cao.', syn: 'profitable, well-paid', tip: 'Thay học thuật cho "high-paying / makes lots of money".' },
    { word: 'nurture', ipa: '/ˈnɜː.tʃər/', pos: 'v', band: '7.0', topic: 'Education', reg: 'academic', meaning: 'nuôi dưỡng, bồi đắp (tài năng, sáng tạo)', col: 'nurture young artistic talent', ex: 'Supportive teachers nurture curiosity rather than punishing mistakes.', exVi: 'Giáo viên tận tâm nuôi dưỡng trí tò mò thay vì trừng phạt lỗi sai.', syn: 'foster, cultivate, encourage', tip: 'Cặp nổi tiếng: "nature versus nurture" (bẩm sinh hay nuôi dưỡng).' },
    { word: 'rehabilitate', ipa: '/ˌriː.həˈbɪl.ɪ.teɪt/', pos: 'v', band: '7.0', topic: 'Crime & Law', reg: 'academic', meaning: 'cải tạo, phục hồi tái hòa nhập xã hội', col: 'rehabilitate non-violent offenders', ex: 'Education programs inside prisons help rehabilitate young offenders.', exVi: 'Chương trình giáo dục trong trại giam giúp cải tạo người phạm tội trẻ.', syn: 'reintegrate, reform', tip: 'Từ khóa bắt buộc cho đề Crime: Punishment vs Rehabilitation.' },
    { word: 'stagnation', ipa: '/stæɡˈneɪ.ʃən/', pos: 'n', band: '7.0', topic: 'Global Economy & Fintech (2026)', reg: 'academic', meaning: 'sự trì trệ, dậm chân tại chỗ', col: 'avoid prolonged economic stagnation', ex: 'Investing in research prevents long-term industrial stagnation.', exVi: 'Đầu tư vào nghiên cứu giúp ngăn chặn sự trì trệ công nghiệp dài hạn.', syn: 'standstill, slowdown', tip: 'Dùng mạnh ở chủ đề Economy & Task 1.' },
    { word: 'trajectory', ipa: '/trəˈdʒek.tər.i/', pos: 'n', band: '7.0', topic: 'Writing Task 1', reg: 'academic', meaning: 'quỹ đạo phát triển, đường đi xu hướng', col: 'follow a steep upward trajectory', ex: 'Solar electricity output followed a steep upward trajectory after 2018.', exVi: 'Sản lượng điện mặt trời đi theo quỹ đạo tăng dốc từ sau năm 2018.', syn: 'path, course, trend', tip: 'Thay thế đẳng cấp 8.0 cho "trend" trong Task 1 Overview.' },

    // --- BAND 7.5 (10) ---
    { word: 'altruistic', ipa: '/ˌæl.truˈɪs.tɪk/', pos: 'adj', band: '7.5', topic: 'Science & Psychology', reg: 'academic', meaning: 'vị tha, vì lợi ích người khác không vụ lợi', col: 'driven by altruistic motives', ex: 'Community blood donors are motivated by genuinely altruistic values.', exVi: 'Người hiến máu cộng đồng được thúc đẩy bởi những giá trị vị tha chân thành.', syn: 'selfless, philanthropic', tip: 'Chủ đề trực tiếp của Cambridge IELTS 19 Test 4 (The Unselfish Gene).' },
    { word: 'commensurate', ipa: '/kəˈmen.ʃər.ət/', pos: 'adj', band: '7.5', topic: 'Work & Economy', reg: 'academic', meaning: 'tương xứng về mức độ hoặc giá trị', col: 'receive pay commensurate with effort', ex: 'Teachers deserve salaries commensurate with their vital social contribution.', exVi: 'Giáo viên xứng đáng mức lương tương xứng với đóng góp thiết yếu cho xã hội.', syn: 'proportionate, matching', tip: 'Luôn đi với giới từ "with" (commensurate WITH).' },
    { word: 'culminate', ipa: '/ˈkʌl.mɪ.neɪt/', pos: 'v', band: '7.5', topic: 'Writing Task 1', reg: 'academic', meaning: 'lên tới đỉnh điểm / kết thúc ở bước cuối', col: 'culminate in the finished product', ex: 'The recycling process culminates in weaving clean fibers into fabric.', exVi: 'Quy trình tái chế khép lại ở bước dệt sợi sạch thành vải.', syn: 'end in, conclude with', tip: 'Động từ tủ Band 8.0 cho câu Overview của Task 1 Process!' },
    { word: 'detriment', ipa: '/ˈdet.rɪ.mənt/', pos: 'n', band: '7.5', topic: 'Society & Culture', reg: 'academic', meaning: 'sự phương hại, thiệt hại gây ra cho', col: 'to the detriment of family life', ex: 'Relentless overtime often succeeds to the detriment of family relationships.', exVi: 'Làm thêm giờ triền miên thường đánh đổi bằng sự phương hại đến tình cảm gia đình.', syn: 'harm, disadvantage', tip: 'Cụm C1 cực sang: "to the detriment of + N".' },
    { word: 'ephemeral', ipa: '/ɪˈfem.ər.əl/', pos: 'adj', band: '7.5', topic: 'Media & Culture', reg: 'academic', meaning: 'phù du, ngắn ngủi sớm nở tối tàn', col: 'ephemeral social media trends', ex: 'Viral internet fame is notoriously ephemeral compared to lasting craftsmanship.', exVi: 'Danh tiếng mạng lan truyền nổi tiếng ngắn ngủi so với tay nghề bền vững.', syn: 'fleeting, short-lived', tip: 'Tính từ C2 cực hợp chủ đề Fame, Fast Fashion & Social Media.' },
    { word: 'indiscriminate', ipa: '/ˌɪn.dɪˈskrɪm.ɪ.nət/', pos: 'adj', band: '7.5', topic: 'Environment', reg: 'academic', meaning: 'bừa bãi, không phân biệt hay cân nhắc', col: 'indiscriminate logging of rainforests', ex: 'Indiscriminate pesticide use harms pollinators such as honeybees.', exVi: 'Sử dụng thuốc trừ sâu bừa bãi gây hại cho loài thụ phấn như ong mật.', syn: 'unselective, reckless', tip: 'Ghi điểm cao trong chủ đề Environment & Advertising.' },
    { word: 'pervasive', ipa: '/pəˈveɪ.sɪv/', pos: 'adj', band: '7.5', topic: 'Technology', reg: 'academic', meaning: 'lan tỏa khắp nơi, bao trùm mọi ngóc ngách', col: 'the pervasive influence of algorithms', ex: 'Recommendation algorithms exert a pervasive influence on consumer taste.', exVi: 'Thuật toán gợi ý tạo ra ảnh hưởng bao trùm lên thị hiếu người tiêu dùng.', syn: 'widespread, ubiquitous', tip: 'Cụm C1: "exert a pervasive influence on...".' },
    { word: 'precipitate', ipa: '/prɪˈsɪp.ɪ.teɪt/', pos: 'v', band: '7.5', topic: 'Global Economy & Fintech (2026)', reg: 'academic', meaning: 'đẩy nhanh bất ngờ, châm ngòi (khủng hoảng)', col: 'precipitate a severe housing crisis', ex: 'Sudden interest-rate spikes can precipitate a sharp property downturn.', exVi: 'Lãi suất tăng đột ngột có thể châm ngòi cho sự suy giảm mạnh của bất động sản.', syn: 'trigger, spark, hasten', tip: 'Động từ C2 rất ấn tượng trong Writing Task 2 về Economy.' },
    { word: 'repercussion', ipa: '/ˌriː.pəˈkʌʃ.ən/', pos: 'n', band: '7.5', topic: 'Environment', reg: 'academic', meaning: 'hệ lụy nặng nề về sau', col: 'unintended ecological repercussions', ex: 'Deforestation triggers severe climatic repercussions far beyond national borders.', exVi: 'Phá rừng gây ra những hệ lụy khí hậu nghiêm trọng vượt xa biên giới quốc gia.', syn: 'consequence, fallout', tip: 'Thường dùng ở số nhiều "repercussions".' },
    { word: 'underpin', ipa: '/ˌʌn.dəˈpɪn/', pos: 'v', band: '7.5', topic: 'Education', reg: 'academic', meaning: 'làm nền tảng cốt lõi nâng đỡ cho', col: 'underpin long-term economic prosperity', ex: 'Universal primary education underpins a nation’s long-term prosperity.', exVi: 'Giáo dục tiểu học phổ cập là nền tảng nâng đỡ sự thịnh vượng lâu dài của quốc gia.', syn: 'support, form the basis of', tip: 'Động từ C1/C2 giúp câu luận điểm cực kỳ chắc chắn.' },

    // --- BAND 8.0+ (10) ---
    { word: 'inextricably linked', ipa: '/ˌɪn.ɪkˈstrɪk.ə.bli lɪŋkt/', pos: 'colloc', band: '8.0', topic: 'Environment', reg: 'academic', meaning: 'gắn bó chặt chẽ không thể tách rời', col: 'be inextricably linked to public health', ex: 'Environmental quality is inextricably linked to human public health.', exVi: 'Chất lượng môi trường gắn bó chặt chẽ không thể tách rời với sức khỏe cộng đồng.', syn: 'closely intertwined', tip: 'Cụm C2 tuyệt đẹp để nối 2 luận điểm trong Task 2.' },
    { word: 'watershed moment', ipa: '/ˈwɔː.tə.ʃed ˈməʊ.mənt/', pos: 'colloc', band: '8.0', topic: 'Technology', reg: 'core', meaning: 'thời khắc bước ngoặt lịch sử', col: 'mark a decisive watershed moment', ex: 'Affordable battery storage marked a watershed moment for clean power.', exVi: 'Pin lưu trữ giá hợp lý đánh dấu thời khắc bước ngoặt cho năng lượng sạch.', syn: 'historic turning point', tip: 'Dùng hay ở cả Writing Task 2 lẫn Speaking Part 2–3.' },
    { word: 'concerted effort', ipa: '/kənˈsɜː.tɪd ˈef.ət/', pos: 'colloc', band: '8.0', topic: 'Government & Policy', reg: 'academic', meaning: 'nỗ lực phối hợp đồng bộ từ nhiều phía', col: 'require a concerted international effort', ex: 'Curbing ocean plastic demands a concerted effort from governments and citizens.', exVi: 'Kiềm chế rác nhựa đại dương đòi hỏi nỗ lực phối hợp từ chính phủ và người dân.', syn: 'joint endeavor', tip: 'Cụm chốt Kết bài chuẩn IELTS Ngọc Bách Band 8.5.' },
    { word: 'tipping point', ipa: '/ˈtɪp.ɪŋ pɔɪnt/', pos: 'colloc', band: '8.0', topic: 'Climate & Green Tech (2026)', reg: 'academic', meaning: 'điểm tới hạn không thể quay đầu', col: 'approach a dangerous climate tipping point', ex: 'Climatologists warn that polar ecosystems are nearing a critical tipping point.', exVi: 'Các nhà khí hậu học cảnh báo hệ sinh thái vùng cực đang tiến gần điểm tới hạn.', syn: 'critical threshold', tip: 'Từ khóa thực chiến trong Cambridge IELTS 19 & báo The Economist.' },
    { word: 'level playing field', ipa: '/ˌlev.əl ˈpleɪ.ɪŋ fiːld/', pos: 'idiom', band: '8.0', topic: 'Education', reg: 'core', meaning: 'sân chơi công bằng bình đẳng cơ hội', col: 'create a level playing field for all', ex: 'Need-based scholarships help create a level playing field for rural youth.', exVi: 'Học bổng theo hoàn cảnh giúp tạo sân chơi công bằng cho thanh niên nông thôn.', syn: 'fair competition', tip: 'Idiom bán học thuật dùng mượt ở cả Task 2 & Speaking Part 3.' },
    { word: 'status quo', ipa: '/ˌsteɪ.təs ˈkwəʊ/', pos: 'n', band: '8.0', topic: 'Society & Culture', reg: 'academic', meaning: 'hiện trạng sẵn có hiện tại', col: 'challenge the outdated status quo', ex: 'Bold urban reforms are required to challenge the car-centric status quo.', exVi: 'Cần cải cách đô thị táo bạo để phá vỡ hiện trạng phụ thuộc ô tô.', syn: 'existing state of affairs', tip: 'Cụm Latinh C2: "maintain / challenge the status quo".' },
    { word: 'ostensibly', ipa: '/ɒsˈten.sə.bli/', pos: 'adv', band: '8.0', topic: 'Media & Misinformation (2026)', reg: 'academic', meaning: 'trên danh nghĩa, bề ngoài có vẻ như', col: 'ostensibly designed to save time', ex: 'Features ostensibly built for convenience often harvest excessive user data.', exVi: 'Những tính năng bề ngoài tạo ra để tiện lợi thường thu thập quá mức dữ liệu người dùng.', syn: 'seemingly, supposedly', tip: 'Trạng từ C2 cực sắc để phản biện bề nổi.' },
    { word: 'salient', ipa: '/ˈseɪ.li.ənt/', pos: 'adj', band: '8.0', topic: 'Writing Task 1', reg: 'academic', meaning: 'nổi bật nhất, đáng chú ý nhất', col: 'highlight the most salient features', ex: 'The most salient feature of the chart is the sharp divergence after 2015.', exVi: 'Đặc điểm nổi bật nhất của biểu đồ là sự phân hóa mạnh sau năm 2015.', syn: 'prominent, striking, notable', tip: 'Dùng ở câu Overview Task 1 thay cho "most noticeable" → Band 8.5.' },
    { word: 'synergy', ipa: '/ˈsɪn.ə.dʒi/', pos: 'n', band: '8.0', topic: 'Future of Work (2026)', reg: 'academic', meaning: 'sức mạnh cộng hưởng khi kết hợp hài hòa', col: 'foster creative team synergy', ex: 'Hybrid offices aim to combine personal focus with collaborative synergy.', exVi: 'Văn phòng kết hợp hướng tới dung hòa tập trung cá nhân và sức mạnh cộng hưởng nhóm.', syn: 'combined strength', tip: 'Từ học thuật hiện đại rất hợp đề Business & Teamwork.' },
    { word: 'imperative', ipa: '/ɪmˈper.ə.tɪv/', pos: 'adj', band: '8.0', topic: 'Government & Policy', reg: 'academic', meaning: 'cấp bách, tối quan trọng bắt buộc làm', col: 'it is imperative that authorities act', ex: 'It is imperative that coastal cities fortify flood defenses without delay.', exVi: 'Điều cấp bách là các thành phố ven biển phải củng cố đê chống lũ ngay lập tức.', syn: 'urgent, vital, essential', tip: 'Kết hợp với thức giả định "It is imperative that + S + V(bare)".' }
  ];

  function injectV63Vocab() {
    if (typeof BASE_VOCAB === 'undefined' || !Array.isArray(BASE_VOCAB)) return;
    const map = new Map();
    for (let i = 0; i < BASE_VOCAB.length; i++) {
      const x = BASE_VOCAB[i];
      if (x && x.word) map.set(String(x.word).toLowerCase().trim(), x);
    }
    V63_VOCAB_PACK.forEach((it, idx) => {
      const k = it.word.toLowerCase().trim();
      const hit = map.get(k);
      if (hit) {
        if (!hit.col && it.col) hit.col = it.col;
        if (!hit.exVi && it.exVi) hit.exVi = it.exVi;
        if (!hit.tip && it.tip) hit.tip = it.tip;
        if (!hit.ipa && it.ipa) hit.ipa = it.ipa;
        return;
      }
      const rec = {
        id: `v63_${idx + 1}`,
        word: it.word, ipa: it.ipa, pos: it.pos, band: it.band, topic: it.topic, reg: it.reg,
        type: it.word.includes(' ') ? 'Collocation' : 'Word',
        meaning: it.meaning, col: it.col, ex: it.ex, exVi: it.exVi, syn: it.syn, tip: it.tip
      };
      BASE_VOCAB.push(rec);
      map.set(k, rec);
    });
    window.__vocabFilterCache = null;
  }

  function boot() {
    injectV63Vocab();
    mountAioDeepTelemetry();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
