/* ==========================================================================
   Lucas Band 8.0 — Upgrade v65:
   1. +45 Native-Sounding IELTS Vocab & Band 0–5.0 Natural Connectors Pack
   2. Deep Typing Alive: Combo Streak, XP, Sparkle Celebration & Soft Chime
   3. 15-Minute Active Recall Loop (with "Vẫn nhớ — Bỏ qua" skip & snooze)
   4. 4-Skill Quality Boost Studios (Listening / Reading / Writing / Speaking)
   ========================================================================== */
(() => {
  'use strict';

  const LS_RECALL15 = 'lucas_v65_recall15_v1';
  const LS_XP_TODAY = 'lucas_v65_xp_today';
  const RECALL_DELAY_MS = 15 * 60 * 1000; // 15 minutes

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function say(text, lang = 'en-GB', rate = 0.92) {
    if (!text) return;
    if (typeof window.speakHD === 'function') window.speakHD(text, lang, rate);
    else if (typeof window.speakText === 'function') window.speakText(text, lang, rate);
  }

  function playGentleChime() {
    try {
      if (localStorage.getItem('lucas_v62_sfx_profile') === 'off') return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!window.__v65ChimeCtx) window.__v65ChimeCtx = new AC();
      const ctx = window.__v65ChimeCtx;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const now = ctx.currentTime;
      [587.33, 880].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.075);
        gain.gain.setValueAtTime(0.0001, now + i * 0.075);
        gain.gain.exponentialRampToValueAtTime(0.07, now + i * 0.075 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.075 + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.075);
        osc.stop(now + i * 0.075 + 0.24);
      });
    } catch {}
  }

  function burstSparkles(anchorEl) {
    try {
      let layer = document.getElementById('v65-sparkle-layer');
      if (!layer) {
        layer = document.createElement('div');
        layer.id = 'v65-sparkle-layer';
        layer.className = 'v65-sparkle-layer';
        document.body.appendChild(layer);
      }
      const rect = anchorEl ? anchorEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + Math.min(40, rect.height / 2);
      const colors = ['#10b981', '#f59e0b', '#0ea5e9', '#ec4899', '#8b5cf6', '#14b8a6'];
      for (let i = 0; i < 16; i++) {
        const dot = document.createElement('span');
        dot.className = 'v65-sparkle-dot';
        const angle = (Math.PI * 2 * i) / 16 + (Math.random() * 0.35 - 0.17);
        const dist = 42 + Math.random() * 68;
        dot.style.left = `${cx}px`;
        dot.style.top = `${cy}px`;
        dot.style.background = colors[i % colors.length];
        dot.style.setProperty('--dx', `${Math.round(Math.cos(angle) * dist)}px`);
        dot.style.setProperty('--dy', `${Math.round(Math.sin(angle) * dist - 22)}px`);
        layer.appendChild(dot);
        setTimeout(() => dot.remove(), 820);
      }
    } catch {}
  }

  /* ========================================================================
     1. +45 NATIVE-SOUNDING IELTS VOCAB & BAND 0–5.0 NATURAL CONNECTORS PACK
     ======================================================================== */
  const V65_NATIVE_VOCAB = [
    // --- NỐI CÂU BẢN XỨ ĂN ĐIỂM BAND 0-3.5 (10) ---
    { word: 'to be honest', ipa: '/tuː biː ˈɒn.ɪst/', pos: 'phrase', band: '0-3.5', topic: 'Native Connectors (0–5.0)', reg: 'spoken', meaning: 'thật lòng mà nói (mở câu cực tự nhiên)', col: 'to be honest with you', ex: 'To be honest, I prefer staying at home on rainy weekends.', exVi: 'Thật lòng mà nói, tôi thích ở nhà vào những ngày cuối tuần trời mưa hơn.', syn: 'honestly, frankly', tip: 'Dùng mở đầu Speaking Part 1 giúp câu trả lời nghe tự nhiên như người bản xứ.' },
    { word: 'actually', ipa: '/ˈæk.tʃu.ə.li/', pos: 'adv', band: '0-3.5', topic: 'Native Connectors (0–5.0)', reg: 'spoken', meaning: 'thật ra thì, thực tế là', col: 'actually I quite enjoy it', ex: 'Actually, I started learning English seriously two years ago.', exVi: 'Thật ra thì tôi bắt đầu học tiếng Anh nghiêm túc cách đây hai năm.', syn: 'in fact, really', tip: 'Tuyệt chiêu kéo dài câu trả lời Speaking Part 1 cực dễ dùng.' },
    { word: 'for instance', ipa: '/fɔːr ˈɪn.stəns/', pos: 'phrase', band: '0-3.5', topic: 'Native Connectors (0–5.0)', reg: 'core', meaning: 'ví dụ như là (thay cho for example)', col: 'for instance listening to podcasts', ex: 'I enjoy outdoor hobbies, for instance cycling in the local park.', exVi: 'Tôi thích các sở thích ngoài trời, ví dụ như đạp xe ở công viên gần nhà.', syn: 'for example, such as', tip: 'Dùng thay "for example" cho đỡ lặp từ ở cả Speaking và Writing.' },
    { word: 'as a result', ipa: '/æz ə rɪˈzʌlt/', pos: 'phrase', band: '0-3.5', topic: 'Native Connectors (0–5.0)', reg: 'core', meaning: 'kết quả là, vì vậy nên', col: 'as a result I feel healthier', ex: 'I sleep before eleven every night; as a result, I wake up refreshed.', exVi: 'Tôi ngủ trước 11 giờ mỗi tối; kết quả là sáng dậy rất tỉnh táo.', syn: 'therefore, consequently', tip: 'Nối nguyên nhân → kết quả cực ăn điểm tiêu chí Coherence.' },
    { word: 'it depends on', ipa: '/ɪt dɪˈpendz ɒn/', pos: 'phrase', band: '0-3.5', topic: 'Native Connectors (0–5.0)', reg: 'spoken', meaning: 'còn tùy thuộc vào...', col: 'it depends on my mood', ex: 'It depends on the weather, but I usually walk to work.', exVi: 'Còn tùy vào thời tiết, nhưng tôi thường đi bộ đi làm.', syn: 'it varies based on', tip: 'Câu mở đầu "cứu cánh" số 1 trong IELTS Speaking khi bạn chưa biết chọn Yes hay No!' },
    { word: 'in my free time', ipa: '/ɪn maɪ friː taɪm/', pos: 'phrase', band: '0-3.5', topic: 'Native Connectors (0–5.0)', reg: 'spoken', meaning: 'vào thời gian rảnh rỗi của tôi', col: 'relax in my free time', ex: 'In my free time, I love cooking simple Vietnamese dishes for my family.', exVi: 'Vào thời gian rảnh, tôi thích nấu những món Việt đơn giản cho gia đình.', syn: 'in my spare time', tip: 'Cụm tủ mở đầu chủ đề Hobbies & Daily Routine.' },
    { word: 'not really', ipa: '/nɒt ˈrɪə.li/', pos: 'phrase', band: '0-3.5', topic: 'Native Connectors (0–5.0)', reg: 'spoken', meaning: 'không hẳn đâu (từ chối mềm mỏng như bản xứ)', col: 'not really my cup of tea', ex: 'Not really, I rarely watch horror movies because they scare me.', exVi: 'Không hẳn đâu, tôi hiếm khi xem phim kinh dị vì chúng làm tôi sợ.', syn: 'not particularly', tip: 'Nghe lịch sự và tự nhiên hơn rất nhiều so với nói cộc lốc "No".' },
    { word: 'by the way', ipa: '/baɪ ðə weɪ/', pos: 'phrase', band: '0-3.5', topic: 'Native Connectors (0–5.0)', reg: 'spoken', meaning: 'nhân tiện thì, à mà này', col: 'by the way have you tried', ex: 'I love coffee; by the way, Vietnam has amazing iced milk coffee.', exVi: 'Tôi mê cà phê lắm; nhân tiện thì Việt Nam có món cà phê sữa đá tuyệt vời.', syn: 'incidentally', tip: 'Dùng để thêm 1 ý thú vị tự nhiên trong Speaking Part 1–2.' },
    { word: 'on top of that', ipa: '/ɒn tɒp əv ðæt/', pos: 'phrase', band: '0-3.5', topic: 'Native Connectors (0–5.0)', reg: 'spoken', meaning: 'thêm vào đó nữa là (nối thêm ý cực mượt)', col: 'on top of that it is cheap', ex: 'Walking is free, and on top of that, it clears my mind.', exVi: 'Đi bộ vừa miễn phí, và thêm vào đó nó còn giúp đầu óc tôi thư thái.', syn: 'besides, furthermore', tip: 'Thay cho "and also" nhàm chán — nâng điểm Fluency tức thì!' },
    { word: 'all in all', ipa: '/ɔːl ɪn ɔːl/', pos: 'phrase', band: '0-3.5', topic: 'Native Connectors (0–5.0)', reg: 'core', meaning: 'nhìn chung lại thì, tóm lại là', col: 'all in all it was great', ex: 'All in all, living in a small town feels peaceful and friendly.', exVi: 'Nhìn chung lại thì sống ở thị trấn nhỏ mang lại cảm giác yên bình và thân thiện.', syn: 'overall, to sum up', tip: 'Dùng chốt cuối câu trả lời Speaking Part 2 cực gọn đẹp.' },

    // --- NỐI CÂU & CỤM BẢN XỨ BAND 3.5-4.5 (15) ---
    { word: 'when it comes to', ipa: '/wen ɪt kʌmz tuː/', pos: 'phrase', band: '3.5-4.5', topic: 'Native Connectors (0–5.0)', reg: 'core', meaning: 'khi nói đến vấn đề...', col: 'when it comes to learning English', ex: 'When it comes to food, I always choose homemade soup over fast food.', exVi: 'Khi nói đến đồ ăn, tôi luôn chọn súp nhà nấu thay vì đồ ăn nhanh.', syn: 'regarding, as for', tip: 'Sau "when it comes to" luôn cộng Danh từ hoặc V-ing!' },
    { word: 'to be fair', ipa: '/tuː biː feər/', pos: 'phrase', band: '3.5-4.5', topic: 'Native Connectors (0–5.0)', reg: 'spoken', meaning: 'công bằng mà nói thì', col: 'to be fair both sides matter', ex: 'To be fair, smartphones save time even though they can be distracting.', exVi: 'Công bằng mà nói, điện thoại thông minh tiết kiệm thời gian dù đôi lúc gây xao nhãng.', syn: 'fairly speaking', tip: 'Cụm cực hay để thể hiện góc nhìn 2 chiều trong Speaking Part 3.' },
    { word: 'apart from that', ipa: '/əˈpɑːt frɒm ðæt/', pos: 'phrase', band: '3.5-4.5', topic: 'Native Connectors (0–5.0)', reg: 'core', meaning: 'ngoài điều đó ra thì', col: 'apart from that everything works well', ex: 'I jog every morning; apart from that, I swim twice a week.', exVi: 'Tôi chạy bộ mỗi sáng; ngoài ra tôi còn đi bơi hai lần mỗi tuần.', syn: 'besides that, in addition', tip: 'Nối ý cực mượt giúp bạn nói được 3–4 câu liên tiếp không bị bí.' },
    { word: 'generally speaking', ipa: '/ˈdʒen.rəl.i ˈspiː.kɪŋ/', pos: 'phrase', band: '3.5-4.5', topic: 'Native Connectors (0–5.0)', reg: 'core', meaning: 'nói chung là, nhìn tổng thể thì', col: 'generally speaking young people prefer', ex: 'Generally speaking, Vietnamese families enjoy having dinner together every evening.', exVi: 'Nói chung, các gia đình Việt Nam thích ăn tối quây quần cùng nhau mỗi buổi tối.', syn: 'overall, broadly', tip: 'Mở câu Speaking Part 3 chuẩn bản xứ để tránh nói quá tuyệt đối.' },
    { word: 'in particular', ipa: '/ɪn pəˈtɪk.jə.lər/', pos: 'phrase', band: '3.5-4.5', topic: 'Native Connectors (0–5.0)', reg: 'core', meaning: 'đặc biệt là, cụ thể là', col: 'enjoy sports in particular badminton', ex: 'I enjoy listening to acoustic music, in particular soft guitar melodies.', exVi: 'Tôi thích nghe nhạc mộc, đặc biệt là những giai điệu guitar nhẹ nhàng.', syn: 'especially, specifically', tip: 'Dùng sau câu chung chung để đi vào chi tiết ăn điểm.' },
    { word: 'to put it simply', ipa: '/tuː pʊt ɪt ˈsɪm.pli/', pos: 'phrase', band: '3.5-4.5', topic: 'Native Connectors (0–5.0)', reg: 'core', meaning: 'nói một cách đơn giản là', col: 'to put it simply practice matters', ex: 'To put it simply, reading every day builds vocabulary naturally.', exVi: 'Nói đơn giản là đọc mỗi ngày giúp tích lũy từ vựng rất tự nhiên.', syn: 'in simple terms', tip: 'Rất hữu ích khi muốn giải thích lại ý khó cho rõ ràng.' },
    { word: 'from my point of view', ipa: '/frɒm maɪ pɔɪnt əv vjuː/', pos: 'phrase', band: '3.5-4.5', topic: 'Native Connectors (0–5.0)', reg: 'core', meaning: 'theo góc nhìn của tôi thì', col: 'from my point of view it helps', ex: 'From my point of view, learning practical skills matters as much as grades.', exVi: 'Theo góc nhìn của tôi, học kỹ năng thực tế quan trọng không kém điểm số.', syn: 'in my view, personally', tip: 'Thay thế đẳng cấp hơn cho "I think" bị lặp quá nhiều.' },
    { word: 'as far as I know', ipa: '/æz fɑːr æz aɪ nəʊ/', pos: 'phrase', band: '3.5-4.5', topic: 'Native Connectors (0–5.0)', reg: 'spoken', meaning: 'theo như tôi được biết thì', col: 'as far as I know it opens early', ex: 'As far as I know, the city plans to plant more trees along main roads.', exVi: 'Theo như tôi biết, thành phố dự định trồng thêm cây xanh dọc các trục đường chính.', syn: 'to my knowledge', tip: 'Dùng khi trả lời câu hỏi xã hội mà bạn không chắc 100% số liệu.' },
    { word: 'what I mean is', ipa: '/wɒt aɪ miːn ɪz/', pos: 'phrase', band: '3.5-4.5', topic: 'Native Connectors (0–5.0)', reg: 'spoken', meaning: 'ý tôi muốn nói là...', col: 'what I mean is we need balance', ex: 'Technology is great; what I mean is we should use it wisely.', exVi: 'Công nghệ rất tuyệt; ý tôi muốn nói là chúng ta nên dùng nó khôn ngoan.', syn: 'in other words', tip: 'Giúp bạn tự sửa ý và giải thích sâu thêm khi đang nói.' },
    { word: 'grab a bite', ipa: '/ɡræb ə baɪt/', pos: 'idiom', band: '3.5-4.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'ăn nhanh một chút gì đó', col: 'grab a quick bite after class', ex: 'My friends and I often grab a bite at a street stall after school.', exVi: 'Tôi và bạn bè hay ăn nhanh một chút ở quán vỉa hè sau giờ học.', syn: 'have a quick snack', tip: 'Cụm cực tự nhiên thay cho "eat something quickly" trong Speaking Part 1.' },
    { word: 'hang out with', ipa: '/hæŋ aʊt wɪð/', pos: 'phrasal', band: '3.5-4.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'đi chơi, tụ tập thư giãn cùng ai', col: 'hang out with close friends', ex: 'On Saturday evenings, I usually hang out with my childhood friends.', exVi: 'Tối thứ Bảy tôi thường đi chơi tụ tập với nhóm bạn từ nhỏ.', syn: 'spend time with', tip: 'Phrasal verb bản xứ số 1 cho chủ đề Friends & Weekends.' },
    { word: 'chill out', ipa: '/tʃɪl aʊt/', pos: 'phrasal', band: '3.5-4.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'thư giãn, xả hơi cho thoải mái', col: 'chill out at a quiet cafe', ex: 'After a tiring week, I just want to chill out and listen to music.', exVi: 'Sau một tuần mệt mỏi, tôi chỉ muốn xả hơi và nghe nhạc.', syn: 'unwind, relax', tip: 'Dùng trong Speaking (không dùng trong Writing học thuật).' },
    { word: 'get along with', ipa: '/ɡet əˈlɒŋ wɪð/', pos: 'phrasal', band: '3.5-4.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'hòa hợp, thân thiết ăn ý với ai', col: 'get along well with coworkers', ex: 'I am lucky because I get along really well with my neighbors.', exVi: 'Tôi thấy may mắn vì rất hòa hợp với hàng xóm quanh nhà.', syn: 'have a good relationship with', tip: 'Cụm tủ Speaking Part 1–2 về Family, Neighbors & Colleagues.' },
    { word: 'keep in touch', ipa: '/kiːp ɪn tʌtʃ/', pos: 'phrase', band: '3.5-4.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'giữ liên lạc thường xuyên', col: 'keep in touch via video calls', ex: 'Messaging apps make it easy to keep in touch with relatives abroad.', exVi: 'Ứng dụng nhắn tin giúp việc giữ liên lạc với người thân ở nước ngoài rất dễ.', syn: 'stay connected', tip: 'Trái nghĩa là "lose touch with" (mất liên lạc với).' },
    { word: 'make up my mind', ipa: '/meɪk ʌp maɪ maɪnd/', pos: 'idiom', band: '3.5-4.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'đưa ra quyết định dứt khoát', col: 'finally make up my mind', ex: 'It took me weeks to make up my mind about my university major.', exVi: 'Tôi mất nhiều tuần mới quyết định dứt khoát được chuyên ngành đại học.', syn: 'decide', tip: 'Thay thế bản xứ cực hay cho "decide" trong Speaking.' },

    // --- CỤM BẢN XỨ & COLLOCATION ĂN ĐIỂM BAND 5.0-5.5 (10) ---
    { word: 'at the end of the day', ipa: '/æt ði end əv ðə deɪ/', pos: 'idiom', band: '5.0-5.5', topic: 'Native Connectors (0–5.0)', reg: 'spoken', meaning: 'sau cùng thì, xét cho cùng điều quan trọng nhất là', col: 'at the end of the day health comes first', ex: 'At the end of the day, happiness matters far more than luxury goods.', exVi: 'Xét cho cùng, hạnh phúc quan trọng hơn nhiều so với đồ xa xỉ.', syn: 'ultimately, in the end', tip: 'Câu chốt bản xứ cực tự nhiên cho Speaking Part 2 & 3.' },
    { word: 'believe it or not', ipa: '/bɪˈliːv ɪt ɔːr nɒt/', pos: 'phrase', band: '5.0-5.5', topic: 'Native Connectors (0–5.0)', reg: 'spoken', meaning: 'tin hay không thì tùy (tạo điểm nhấn bất ngờ)', col: 'believe it or not I woke up early', ex: 'Believe it or not, I used to be terrified of speaking in public.', exVi: 'Tin hay không thì tùy, trước đây tôi từng cực kỳ sợ nói trước đám đông.', syn: 'surprisingly enough', tip: 'Làm câu chuyện Speaking Part 2 sống động hẳn lên!' },
    { word: 'catch up with', ipa: '/kætʃ ʌp wɪð/', pos: 'phrasal', band: '5.0-5.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'gặp lại hàn huyên / bắt kịp tiến độ', col: 'catch up with old classmates', ex: 'We met at a coffee shop to catch up with each other after graduation.', exVi: 'Chúng tôi hẹn ở quán cà phê để hàn huyên sau khi tốt nghiệp.', syn: 'reconnect with', tip: 'Dùng rất tự nhiên khi kể về cuộc gặp bạn cũ.' },
    { word: 'lose track of time', ipa: '/luːz træk əv taɪm/', pos: 'idiom', band: '5.0-5.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'mải mê đến quên cả thời gian', col: 'completely lose track of time', ex: 'Whenever I read a gripping novel, I completely lose track of time.', exVi: 'Mỗi khi đọc một cuốn tiểu thuyết cuốn hút, tôi mải mê quên cả thời gian.', syn: 'forget the time', tip: 'Cụm tủ Band 7.0+ cho đề Hobbies, Reading & Favorite Activity.' },
    { word: 'on a daily basis', ipa: '/ɒn ə ˈdeɪ.li ˈbeɪ.sɪs/', pos: 'phrase', band: '5.0-5.5', topic: 'Native Speaking', reg: 'core', meaning: 'hằng ngày, đều đặn mỗi ngày', col: 'practice listening on a daily basis', ex: 'Listening to English news on a daily basis sharpened my ear quickly.', exVi: 'Nghe tin tức tiếng Anh đều đặn hằng ngày giúp tai tôi nhạy lên rất nhanh.', syn: 'every single day', tip: 'Nâng cấp từ "every day" dùng tốt cho cả Speaking lẫn Writing.' },
    { word: 'play a vital role', ipa: '/pleɪ ə ˈvaɪ.təl rəʊl/', pos: 'colloc', band: '5.0-5.5', topic: 'Writing Task 2', reg: 'academic', meaning: 'đóng vai trò sống còn, thiết yếu', col: 'play a vital role in society', ex: 'Dedicated teachers play a vital role in shaping children’s curiosity.', exVi: 'Giáo viên tận tâm đóng vai trò thiết yếu trong việc nuôi dưỡng trí tò mò của trẻ.', syn: 'be essential to', tip: 'Collocation xương sống giúp bạn viết câu luận điểm Writing Task 2 cực chắc.' },
    { word: 'worth a try', ipa: '/wɜːθ ə traɪ/', pos: 'phrase', band: '5.0-5.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'rất đáng để thử một lần', col: 'definitely worth a try', ex: 'Learning to cook your own meals is definitely worth a try.', exVi: 'Tự học nấu ăn cho bản thân chắc chắn rất đáng để thử.', syn: 'worth attempting', tip: 'Cụm kết câu Speaking tự nhiên, thân thiện.' },
    { word: 'in the long run', ipa: '/ɪn ðə lɒŋ rʌn/', pos: 'idiom', band: '5.0-5.5', topic: 'Writing Task 2', reg: 'core', meaning: 'về lâu dài, xét trong dài hạn', col: 'save money in the long run', ex: 'Investing in solar panels lowers electricity bills in the long run.', exVi: 'Đầu tư tấm pin mặt trời giúp giảm hóa đơn tiền điện về lâu dài.', syn: 'over the long term', tip: 'Dùng chuẩn ở cả Speaking Part 3 lẫn Writing Task 2.' },
    { word: 'take it for granted', ipa: '/teɪk ɪt fɔːr ˈɡrɑːn.tɪd/', pos: 'idiom', band: '5.0-5.5', topic: 'Native Speaking', reg: 'core', meaning: 'coi điều gì là hiển nhiên mà không trân trọng', col: 'never take good health for granted', ex: 'Many people take clean tap water for granted until a drought hits.', exVi: 'Nhiều người coi nước sạch là điều hiển nhiên cho đến khi hạn hán xảy ra.', syn: 'undervalue', tip: 'Cụm ăn điểm Lexical Resource cực mạnh trong Speaking & Writing.' },
    { word: 'broaden my horizons', ipa: '/ˈbrɔː.dən maɪ həˈraɪ.zənz/', pos: 'colloc', band: '5.0-5.5', topic: 'Globalization & Travel', reg: 'core', meaning: 'mở mang tầm mắt, mở rộng kiến thức', col: 'travel to broaden my horizons', ex: 'Meeting travelers from different countries really broadened my horizons.', exVi: 'Gặp gỡ du khách từ nhiều quốc gia thực sự giúp tôi mở mang tầm mắt.', syn: 'expand my perspective', tip: 'Collocation tủ cho chủ đề Travel, Reading & Studying Abroad.' },

    // --- CỤM BẢN XỨ & IDIOM CAO CẤP BAND 6.0-7.5 (10) ---
    { word: 'a breath of fresh air', ipa: '/ə breθ əv freʃ eər/', pos: 'idiom', band: '6.0-6.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'làn gió mới mẻ, dễ chịu khác hẳn thường ngày', col: 'feel like a breath of fresh air', ex: 'Spending a weekend in Da Lat felt like a breath of fresh air.', exVi: 'Dành cuối tuần ở Đà Lạt mang lại cảm giác như một làn gió mới mẻ dễ chịu.', syn: 'refreshing change', tip: 'Idiom tự nhiên cực sáng điểm Speaking Part 2 (tả nơi chốn/người).' },
    { word: 'second to none', ipa: '/ˌsek.ənd tuː nʌn/', pos: 'idiom', band: '6.0-6.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'đỉnh cao, không thua kém bất kỳ ai/nơi nào', col: 'hospitality that is second to none', ex: 'The street food in my hometown is genuinely second to none.', exVi: 'Ẩm thực đường phố ở quê tôi thực sự ngon số một không nơi nào sánh bằng.', syn: 'unmatched, top-notch', tip: 'Thay thế cực sang cho "the best" trong Speaking!' },
    { word: 'strike up a conversation', ipa: '/straɪk ʌp ə ˌkɒn.vəˈseɪ.ʃən/', pos: 'colloc', band: '6.0-6.5', topic: 'Native Speaking', reg: 'core', meaning: 'bắt chuyện làm quen tự nhiên với ai', col: 'easily strike up a conversation', ex: 'Friendly locals often strike up a conversation with visitors at markets.', exVi: 'Người dân địa phương thân thiện hay bắt chuyện làm quen với du khách ở chợ.', syn: 'start chatting', tip: 'Collocation Band 7.5+ cho chủ đề People & Communication.' },
    { word: 'go hand in hand', ipa: '/ɡəʊ hænd ɪn hænd/', pos: 'idiom', band: '6.0-6.5', topic: 'Writing Task 2', reg: 'core', meaning: 'song hành, luôn gắn liền đi đôi với nhau', col: 'go hand in hand with growth', ex: 'Regular exercise and balanced nutrition go hand in hand for longevity.', exVi: 'Tập thể dục đều đặn và dinh dưỡng cân bằng luôn đi đôi với nhau để sống thọ.', syn: 'be closely connected', tip: 'Dùng rất mượt ở cả Writing Task 2 và Speaking Part 3.' },
    { word: 'peace of mind', ipa: '/piːs əv maɪnd/', pos: 'colloc', band: '6.0-6.5', topic: 'Mental Health & Sleep (2026)', reg: 'core', meaning: 'sự bình yên trong tâm trí, an tâm', col: 'bring lasting peace of mind', ex: 'Having an emergency savings fund gives families genuine peace of mind.', exVi: 'Có quỹ tiết kiệm dự phòng mang lại cho các gia đình sự an tâm thực sự.', syn: 'mental calm, reassurance', tip: 'Collocation tự nhiên dùng cực hay ở chủ đề Finance & Health.' },
    { word: 'once in a blue moon', ipa: '/wʌns ɪn ə bluː muːn/', pos: 'idiom', band: '6.0-6.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'hiếm hoi lắm mới có một lần', col: 'eat fast food once in a blue moon', ex: 'I cook every day and only order pizza once in a blue moon.', exVi: 'Tôi tự nấu ăn mỗi ngày và hiếm hoi lắm mới gọi pizza một lần.', syn: 'very rarely', tip: 'Thay cho "very rarely" giúp Speaking Part 1 ghi điểm Idiomatic Language.' },
    { word: 'make ends meet', ipa: '/meɪk endz miːt/', pos: 'idiom', band: '7.0', topic: 'Work & Economy', reg: 'core', meaning: 'xoay xở đủ trang trải chi phí sinh hoạt', col: 'struggle to make ends meet', ex: 'Rising rent makes it harder for young graduates to make ends meet.', exVi: 'Tiền thuê nhà tăng khiến sinh viên mới ra trường chật vật xoay xở trang trải cuộc sống.', syn: 'cover basic expenses', tip: 'Cụm tủ IELTS chủ đề Living Costs & Economy.' },
    { word: 'well worth the effort', ipa: '/wel wɜːθ ði ˈef.ət/', pos: 'colloc', band: '7.0', topic: 'Education', reg: 'core', meaning: 'hoàn toàn xứng đáng với công sức bỏ ra', col: 'prove well worth the effort', ex: 'Mastering pronunciation takes patience, yet it is well worth the effort.', exVi: 'Làm chủ phát âm cần sự kiên nhẫn, nhưng hoàn toàn xứng đáng với công sức bỏ ra.', syn: 'highly rewarding', tip: 'Câu chốt tuyệt đẹp cho Speaking Part 2 về một thành tựu/kỹ năng.' },
    { word: 'over the moon', ipa: '/ˈəʊ.vər ðə muːn/', pos: 'idiom', band: '7.0', topic: 'Native Speaking', reg: 'spoken', meaning: 'vui sướng tột độ, hạnh phúc vỡ òa', col: 'was completely over the moon', ex: 'My sister was over the moon when she received her scholarship email.', exVi: 'Em gái tôi vui sướng vỡ òa khi nhận được thư báo trúng học bổng.', syn: 'thrilled, ecstatic', tip: 'Thay cho "very happy" trong Speaking Part 2.' },
    { word: 'hit the nail on the head', ipa: '/hɪt ðə neɪl ɒn ðə hed/', pos: 'idiom', band: '7.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'nói trúng phóc trọng tâm vấn đề', col: 'really hit the nail on the head', ex: 'My teacher hit the nail on the head when she spotted my weak verb endings.', exVi: 'Cô giáo đã nói trúng phóc vấn đề khi phát hiện lỗi âm cuối động từ của tôi.', syn: 'be spot on', tip: 'Idiom C1 rất hay dùng trong Speaking Part 2–3.' },

    // --- BỔ SUNG +42 TỪ CHẤT LƯỢNG CAO + MẸO NHỚ NHANH & NÓI BẢN XỨ (6 TỪ / BAND) ---
    // Band 0-3.5 (6)
    { word: 'no worries', ipa: '/nəʊ ˈwʌr.iz/', pos: 'phrase', band: '0-3.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'không có gì đâu, đừng lo nhé (rất bản xứ)', col: 'no worries at all', ex: 'Thanks for waiting for me! — No worries, I just arrived too.', exVi: 'Cảm ơn đã đợi mình nhé! — Không sao đâu, mình cũng vừa mới tới thôi.', syn: 'you are welcome, it is fine', tip: '🧠 Mẹo bản xứ: Người Úc/Anh/Mỹ dùng "No worries" nhiều gấp 10 lần "You’re welcome"!' },
    { word: 'sounds great', ipa: '/saʊndz ɡreɪt/', pos: 'phrase', band: '0-3.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'nghe tuyệt đấy, chốt luôn nhé', col: 'that sounds great to me', ex: 'Shall we study at the library after lunch? — That sounds great!', exVi: 'Sau bữa trưa mình ra thư viện học nhé? — Nghe tuyệt đấy!', syn: 'that is a great idea', tip: '🧠 Mẹo nhớ: "sound" = nghe có vẻ → "Sounds great/good!" phản hồi cực tự nhiên.' },
    { word: 'kind of', ipa: '/kaɪnd əv/', pos: 'phrase', band: '0-3.5', topic: 'Native Connectors (0–5.0)', reg: 'spoken', meaning: 'hơi hơi, kiểu như là (làm mềm câu nói)', col: 'feel kind of tired today', ex: 'I was kind of nervous before my first English speaking test.', exVi: 'Tôi hơi hồi hộp một chút trước bài thi nói tiếng Anh đầu tiên.', syn: 'a bit, somewhat', tip: '🧠 Nói như bản xứ: đọc lướt thành "kinda" (/ˈkaɪn.də/) khi nói chuyện tự nhiên.' },
    { word: 'a couple of', ipa: '/ə ˈkʌp.əl əv/', pos: 'phrase', band: '0-3.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'một vài (khoảng 2–3 cái/lần)', col: 'wait a couple of minutes', ex: 'I usually review flashcards for a couple of minutes on the bus.', exVi: 'Tôi thường ôn flashcard một vài phút khi ngồi trên xe buýt.', syn: 'two or three, a few', tip: '🧠 Mẹo nhớ: "couple" = cặp đôi (2) → dùng thay "two or three" nghe cực Tây!' },
    { word: 'pretty much', ipa: '/ˈprɪt.i mʌtʃ/', pos: 'phrase', band: '0-3.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'hầu như, gần như là hết rồi', col: 'pretty much every single day', ex: 'I drink black coffee pretty much every morning before work.', exVi: 'Tôi uống cà phê đen hầu như mỗi sáng trước khi đi làm.', syn: 'almost, nearly', tip: '🧠 Mẹo bản xứ: "pretty" đứng trước tính từ/trạng từ nghĩa là "khá là", không phải "xinh đẹp"!' },
    { word: 'make sense', ipa: '/meɪk sens/', pos: 'phrase', band: '0-3.5', topic: 'Native Speaking', reg: 'core', meaning: 'có lý, dễ hiểu, hợp lý', col: 'that makes complete sense', ex: 'Learning words inside short sentences makes much more sense to me.', exVi: 'Học từ trong các câu ngắn với tôi hợp lý và dễ hiểu hơn nhiều.', syn: 'be logical, be clear', tip: '🧠 Mẹo nhớ: "Does that make sense?" = Bạn thấy dễ hiểu chứ?' },

    // Band 3.5-4.5 (6)
    { word: 'be into', ipa: '/biː ˈɪn.tuː/', pos: 'phrasal', band: '3.5-4.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'rất thích, mê mẩn cái gì đó', col: 'be really into photography', ex: 'I am really into street photography because every corner tells a story.', exVi: 'Tôi cực kỳ mê nhiếp ảnh đường phố vì mỗi góc phố đều kể một câu chuyện.', syn: 'be keen on, love', tip: '🧠 Mẹo ăn điểm Speaking Part 1: Thay "I like..." bằng "I’m really into + V-ing/N"!' },
    { word: 'run out of', ipa: '/rʌn aʊt əv/', pos: 'phrasal', band: '3.5-4.5', topic: 'Native Speaking', reg: 'core', meaning: 'hết sạch, cạn kiệt (thời gian, tiền, pin)', col: 'run out of exam time', ex: 'Many students run out of time on Writing Task 2 without a clear outline.', exVi: 'Nhiều bạn bị hết giờ ở Writing Task 2 vì không lập dàn ý rõ ràng.', syn: 'use up, exhaust', tip: '🧠 Mẹo nhớ hình ảnh: "run out" = chạy ra ngoài hết sạch → cạn kiệt.' },
    { word: 'figure out', ipa: '/ˈfɪɡ.ər aʊt/', pos: 'phrasal', band: '3.5-4.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'tìm ra cách giải quyết, hiểu ra vấn đề', col: 'figure out the best solution', ex: 'It took me a week to figure out how to organize my study notes.', exVi: 'Tôi mất một tuần để tìm ra cách sắp xếp ghi chú học tập hiệu quả.', syn: 'work out, solve', tip: '🧠 Nói bản xứ: Thay "understand/solve" bằng "figure out" nghe tự nhiên ngay lập tức.' },
    { word: 'end up', ipa: '/end ʌp/', pos: 'phrasal', band: '3.5-4.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'rốt cuộc lại, cuối cùng đành phải', col: 'end up staying home instead', ex: 'We planned to hike, but it rained heavily so we ended up watching movies.', exVi: 'Chúng tôi định đi leo núi, nhưng mưa to nên rốt cuộc lại ở nhà xem phim.', syn: 'eventually become, finish by', tip: '🧠 Công thức chuẩn: end up + V-ing (cực hay dùng kể chuyện Speaking Part 2).' },
    { word: 'look forward to', ipa: '/lʊk ˈfɔː.wəd tuː/', pos: 'phrasal', band: '3.5-4.5', topic: 'Native Speaking', reg: 'core', meaning: 'háo hức mong chờ điều sắp tới', col: 'look forward to the weekend', ex: 'I always look forward to visiting my grandparents during Lunar New Year.', exVi: 'Tôi luôn háo hức mong chờ dịp về thăm ông bà mỗi mùa Tết.', syn: 'anticipate eagerly', tip: '⚠️ Bẫy ngữ pháp: Sau "look forward to" luôn là V-ing (looking forward to SEEING you)!' },
    { word: 'get used to', ipa: '/ɡet juːst tuː/', pos: 'phrase', band: '3.5-4.5', topic: 'Native Speaking', reg: 'core', meaning: 'dần quen với một thói quen/môi trường mới', col: 'gradually get used to waking early', ex: 'At first five-minute reviews felt strange, but I quickly got used to them.', exVi: 'Lúc đầu ôn lại sau 5 phút thấy lạ, nhưng tôi nhanh chóng quen với nó.', syn: 'adapt to, become accustomed to', tip: '🧠 Mẹo nhớ: get used to + V-ing/N (đang tập quen) ≠ used to + V (đã từng làm trong quá khứ).' },

    // Band 5.0-5.5 (6)
    { word: 'pros and cons', ipa: '/prəʊz ænd kɒnz/', pos: 'phrase', band: '5.0-5.5', topic: 'Writing Task 2', reg: 'core', meaning: 'ưu điểm và nhược điểm của một vấn đề', col: 'weigh the pros and cons carefully', ex: 'Every career choice has its own pros and cons that deserve careful thought.', exVi: 'Mọi lựa chọn nghề nghiệp đều có ưu và nhược điểm riêng đáng cân nhắc kỹ.', syn: 'advantages and disadvantages', tip: '🧠 Mẹo nói tự nhiên: Dùng cực mượt trong Speaking Part 3 (Writing nên dùng advantages/drawbacks).' },
    { word: 'down to earth', ipa: '/ˌdaʊn tuː ˈɜːθ/', pos: 'idiom', band: '5.0-5.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'thực tế, giản dị, dễ gần không kiêu căng', col: 'a genuinely down-to-earth person', ex: 'Despite being a famous chef, he remains remarkably humble and down to earth.', exVi: 'Dù là đầu bếp nổi tiếng, anh ấy vẫn cực kỳ khiêm tốn và giản dị gần gũi.', syn: 'practical, modest, approachable', tip: '🧠 Mẹo nhớ hình ảnh: Chân chạm đất ("down to earth") → sống thực tế, không trên mây!' },
    { word: 'pick up', ipa: '/pɪk ʌp/', pos: 'phrasal', band: '5.0-5.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'học lỏm / tiếp thu tự nhiên rất nhanh', col: 'pick up native phrases naturally', ex: 'Children pick up a second language effortlessly through cartoons and songs.', exVi: 'Trẻ em tiếp thu ngôn ngữ thứ hai rất nhẹ nhàng qua phim hoạt hình và bài hát.', syn: 'acquire naturally, learn quickly', tip: '🧠 Dùng cho chủ đề Learning Languages ở Speaking Part 1–3 ăn điểm cực mạnh!' },
    { word: 'cut down on', ipa: '/kʌt daʊn ɒn/', pos: 'phrasal', band: '5.0-5.5', topic: 'Health', reg: 'core', meaning: 'cắt giảm bớt (đường, thời gian dùng điện thoại)', col: 'cut down on sugary drinks', ex: 'I am trying to cut down on late-night scrolling to sleep more deeply.', exVi: 'Tôi đang cố cắt giảm việc lướt điện thoại khuya để ngủ sâu giấc hơn.', syn: 'reduce consumption of', tip: '🧠 Mẹo nhớ: "cut down" = chặt bớt xuống → cắt giảm thói quen xấu.' },
    { word: 'pay off', ipa: '/peɪ ɒf/', pos: 'phrasal', band: '5.0-5.5', topic: 'Education', reg: 'core', meaning: 'được đền đáp xứng đáng (công sức bỏ ra)', col: 'hard work eventually pays off', ex: 'Practicing listening for twenty minutes every morning really paid off on test day.', exVi: 'Luyện nghe 20 phút mỗi sáng đã thực sự được đền đáp xứng đáng vào ngày thi.', syn: 'bring rewards, succeed', tip: '🧠 Câu chốt Speaking Part 2 cực hay: "All my hard work finally paid off!"' },
    { word: 'out of the question', ipa: '/aʊt əv ðə ˈkwes.tʃən/', pos: 'idiom', band: '5.0-5.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'không thể nào xảy ra, hoàn toàn không bàn tới', col: 'quitting now is out of the question', ex: 'Buying a house in central London is out of the question for most fresh graduates.', exVi: 'Mua nhà ở trung tâm London là điều bất khả thi với đa số sinh viên mới ra trường.', syn: 'completely impossible', tip: '🧠 Mẹo nhớ: Ra khỏi câu hỏi ("out of the question") → miễn bàn, bất khả thi!' },

    // Band 6.0-6.5 (6)
    { word: 'food for thought', ipa: '/fuːd fɔːr θɔːt/', pos: 'idiom', band: '6.0-6.5', topic: 'Native Speaking', reg: 'core', meaning: 'điều đáng suy ngẫm, gợi mở nhiều suy nghĩ', col: 'provide plenty of food for thought', ex: 'That documentary about ocean plastics gave viewers serious food for thought.', exVi: 'Bộ phim tài liệu về rác nhựa đại dương mang lại cho người xem nhiều điều đáng suy ngẫm.', syn: 'something worth pondering', tip: '🧠 Mẹo nhớ hình ảnh: "Thức ăn cho suy nghĩ" → điều khiến mình phải ngẫm lâu.' },
    { word: 'burn the midnight oil', ipa: '/bɜːn ðə ˈmɪd.naɪt ɔɪl/', pos: 'idiom', band: '6.0-6.5', topic: 'Education', reg: 'spoken', meaning: 'thức khuya học tập / làm việc cật lực', col: 'burn the midnight oil before finals', ex: 'Instead of burning the midnight oil, spacing out short sessions works much better.', exVi: 'Thay vì thức thâu đêm ôn thi, chia nhỏ các phiên học đều đặn hiệu quả hơn nhiều.', syn: 'stay up late studying', tip: '🧠 Mẹo nhớ: Ngày xưa học khuya phải đốt đèn dầu lúc nửa đêm ("midnight oil").' },
    { word: 'hit the road', ipa: '/hɪt ðə rəʊd/', pos: 'idiom', band: '6.0-6.5', topic: 'Globalization & Travel', reg: 'spoken', meaning: 'lên đường khởi hành chuyến đi', col: 'hit the road at sunrise', ex: 'We packed snacks into the car and hit the road before traffic built up.', exVi: 'Chúng tôi xếp đồ ăn nhẹ lên xe và lên đường trước khi kẹt xe.', syn: 'set off, depart', tip: '🧠 Dùng khi kể chuyến du lịch Speaking Part 2 cực sống động!' },
    { word: 'double-edged sword', ipa: '/ˌdʌb.əl edʒd sɔːd/', pos: 'idiom', band: '6.0-6.5', topic: 'Technology', reg: 'core', meaning: 'con dao hai lưỡi (vừa có lợi vừa có hại)', col: 'prove to be a double-edged sword', ex: 'Artificial intelligence is a double-edged sword for modern creative industries.', exVi: 'Trí tuệ nhân tạo là con dao hai lưỡi đối với các ngành công nghiệp sáng tạo hiện đại.', syn: 'mixed blessing', tip: '🧠 Cụm tủ Band 7.0+ cho mọi đề Technology, Social Media & Tourism!' },
    { word: 'resilient', ipa: '/rɪˈzɪl.jənt/', pos: 'adj', band: '6.0-6.5', topic: 'Mental Health & Sleep (2026)', reg: 'academic', meaning: 'kiên cường, nhanh phục hồi sau khó khăn', col: 'build a resilient local economy', ex: 'Supportive families help children grow into emotionally resilient adults.', exVi: 'Gia đình yêu thương giúp trẻ lớn lên thành những người trưởng thành kiên cường.', syn: 'tough, adaptable, strong', tip: '🧠 Mẹo nhớ: Quả bóng cao su bật nảy lại ngay khi bị ép → resilient!' },
    { word: 'foster', ipa: '/ˈfɒs.tər/', pos: 'v', band: '6.0-6.5', topic: 'Education', reg: 'academic', meaning: 'thúc đẩy, nuôi dưỡng phát triển (sáng tạo, đoàn kết)', col: 'foster a strong sense of community', ex: 'Neighborhood parks foster social interaction among residents of all ages.', exVi: 'Công viên khu phố thúc đẩy sự gắn kết xã hội giữa cư dân mọi lứa tuổi.', syn: 'promote, cultivate, encourage', tip: '🧠 Động từ Band 7.5+ thay thế siêu mượt cho "encourage / help grow".' },

    // Band 7.0 (6)
    { word: 'ubiquitous', ipa: '/juːˈbɪk.wɪ.təs/', pos: 'adj', band: '7.0', topic: 'Technology', reg: 'academic', meaning: 'có mặt ở khắp mọi nơi, phổ biến toàn diện', col: 'ubiquitous contactless mobile payments', ex: 'QR code payments have become ubiquitous from supermarkets to street stalls.', exVi: 'Thanh toán mã QR đã trở nên phổ biến khắp nơi từ siêu thị tới quán vỉa hè.', syn: 'omnipresent, everywhere', tip: '🧠 Mẹo nhớ: "Ubi" (Latin = everywhere) → thấy ở mọi ngóc ngách.' },
    { word: 'mitigate', ipa: '/ˈmɪt.ɪ.ɡeɪt/', pos: 'v', band: '7.0', topic: 'Environment', reg: 'academic', meaning: 'giảm thiểu tác hại, làm dịu hậu quả nghiêm trọng', col: 'mitigate the impact of flooding', ex: 'Restoring coastal mangroves helps mitigate storm surges during typhoon season.', exVi: 'Phục hồi rừng ngập mặn ven biển giúp giảm thiểu triều cường mùa bão.', syn: 'alleviate, lessen, ease', tip: '🧠 Từ tủ Writing Task 2: luôn đi với vấn đề tiêu cực (mitigate risks / damage / impact).' },
    { word: 'pivotal', ipa: '/ˈpɪv.ə.təl/', pos: 'adj', band: '7.0', topic: 'Society & Culture', reg: 'academic', meaning: 'then chốt, đóng vai trò bản lề quyết định', col: 'play a pivotal role in reform', ex: 'Early childhood nutrition plays a pivotal role in lifelong cognitive development.', exVi: 'Dinh dưỡng đầu đời đóng vai trò then chốt với sự phát triển nhận thức suốt đời.', syn: 'crucial, central, decisive', tip: '🧠 Mẹo nhớ: "pivot" = trục xoay bản lề → thứ quyết định hướng xoay của cả vấn đề.' },
    { word: 'disparity', ipa: '/dɪˈspær.ə.ti/', pos: 'n', band: '7.0', topic: 'Work & Economy', reg: 'academic', meaning: 'sự chênh lệch, bất bình đẳng rõ rệt', col: 'narrow the urban-rural income disparity', ex: 'High-speed internet helps bridge the educational disparity between regions.', exVi: 'Internet tốc độ cao giúp thu hẹp sự chênh lệch giáo dục giữa các vùng miền.', syn: 'gap, inequality, imbalance', tip: '🧠 Cụm tủ Task 2: "widen / narrow / bridge the disparity between A and B".' },
    { word: 'tangible', ipa: '/ˈtæn.dʒə.bəl/', pos: 'adj', band: '7.0', topic: 'Government & Policy', reg: 'academic', meaning: 'hữu hình, rõ rệt có thể thấy và đo đếm được', col: 'deliver tangible improvements in air quality', ex: 'Expanding metro lines produced tangible reductions in rush-hour air pollution.', exVi: 'Mở rộng tuyến tàu điện ngầm tạo ra mức giảm rõ rệt về ô nhiễm giờ cao điểm.', syn: 'concrete, measurable, real', tip: '🧠 Mẹo nhớ: "tangible" = chạm tay vào được → kết quả rõ rệt, không nói suông.' },
    { word: 'catalyst', ipa: '/ˈkæt.əl.ɪst/', pos: 'n', band: '7.0', topic: 'Technology', reg: 'academic', meaning: 'chất xúc tác thúc đẩy thay đổi diễn ra nhanh hơn', col: 'act as a catalyst for innovation', ex: 'Remote work acted as a catalyst for rapid digital transformation in schools.', exVi: 'Làm việc từ xa đóng vai trò chất xúc tác cho chuyển đổi số nhanh trong trường học.', syn: 'spark, trigger, accelerator', tip: '🧠 Dùng cực sang cho cả Speaking Part 3 & Writing Task 2!' },

    // Band 7.5 (6)
    { word: 'exacerbate', ipa: '/ɪɡˈzæs.ə.beɪt/', pos: 'v', band: '7.5', topic: 'Urbanization', reg: 'academic', meaning: 'làm trầm trọng thêm một vấn đề vốn đã xấu', col: 'exacerbate existing housing shortages', ex: 'Unregulated short-term rentals can exacerbate housing affordability crises.', exVi: 'Cho thuê ngắn hạn thiếu kiểm soát có thể làm trầm trọng thêm khủng hoảng giá nhà.', syn: 'worsen, aggravate, intensify', tip: '🧠 Mẹo nhớ: Trái nghĩa trực tiếp với "mitigate" — nhớ theo cặp Mitigate ↔ Exacerbate!' },
    { word: 'pragmatic', ipa: '/præɡˈmæt.ɪk/', pos: 'adj', band: '7.5', topic: 'Government & Policy', reg: 'academic', meaning: 'thực dụng, thực tế dựa trên tính khả thi', col: 'adopt a pragmatic long-term policy', ex: 'Policymakers need a pragmatic approach that balances green goals with jobs.', exVi: 'Nhà hoạch định chính sách cần cách tiếp cận thực tế cân bằng mục tiêu xanh và việc làm.', syn: 'practical, realistic, sensible', tip: '🧠 Nâng cấp Band 8.0 cho từ "practical" trong Writing Task 2.' },
    { word: 'corroborate', ipa: '/kəˈrɒb.ə.reɪt/', pos: 'v', band: '7.5', topic: 'Science & Psychology', reg: 'academic', meaning: 'củng cố, xác thực thêm bằng bằng chứng độc lập', col: 'corroborate earlier clinical findings', ex: 'Satellite imagery corroborated scientists’ warnings about shrinking glaciers.', exVi: 'Ảnh vệ tinh đã củng cố thêm cảnh báo của các nhà khoa học về sông băng thu hẹp.', syn: 'confirm, verify, substantiate', tip: '🧠 Hay xuất hiện trong Cambridge Reading Passage 3 về nghiên cứu khoa học.' },
    { word: 'ambivalent', ipa: '/æmˈbɪv.ə.lənt/', pos: 'adj', band: '7.5', topic: 'Science & Psychology', reg: 'academic', meaning: 'mâu thuẫn nội tâm, vừa muốn vừa ngại', col: 'feel ambivalent about automation', ex: 'Many office workers feel ambivalent about AI tools replacing routine tasks.', exVi: 'Nhiều nhân viên văn phòng có cảm xúc lẫn lộn về việc AI thay thế việc lặp lại.', syn: 'conflicted, mixed feelings', tip: '🧠 Mẹo nhớ: "ambi" = cả hai phía (như ambidextrous = thuận 2 tay) → nửa thích nửa lo.' },
    { word: 'ramification', ipa: '/ˌræm.ɪ.fɪˈkeɪ.ʃən/', pos: 'n', band: '7.5', topic: 'Government & Policy', reg: 'academic', meaning: 'hệ lụy phức tạp kéo theo về sau', col: 'far-reaching economic ramifications', ex: 'Aging populations carry profound ramifications for national pension systems.', exVi: 'Già hóa dân số kéo theo những hệ lụy sâu rộng cho hệ thống lương hưu quốc gia.', syn: 'consequence, implication', tip: '🧠 Nâng cấp đẳng cấp C2 cho "consequence / result" trong Task 2.' },
    { word: 'conducive', ipa: '/kənˈdjuː.sɪv/', pos: 'adj', band: '7.5', topic: 'Education', reg: 'academic', meaning: 'tạo điều kiện thuận lợi cho việc gì diễn ra', col: 'create an environment conducive to focus', ex: 'Natural daylight and quiet zones are highly conducive to deep concentration.', exVi: 'Ánh sáng tự nhiên và khu vực yên tĩnh rất thuận lợi cho sự tập trung sâu.', syn: 'favorable to, helpful for', tip: '⚠️ Luôn đi với giới từ "TO": conducive TO + N/V-ing!' },

    // Band 8.0+ (6)
    { word: 'paradigm shift', ipa: '/ˈpær.ə.daɪm ʃɪft/', pos: 'colloc', band: '8.0', topic: 'Technology', reg: 'academic', meaning: 'bước chuyển đổi tư duy / mô hình mang tính cách mạng', col: 'trigger a fundamental paradigm shift', ex: 'Generative AI has triggered a paradigm shift in how software is built.', exVi: 'AI tạo sinh đã kích hoạt một bước chuyển đổi mô hình sâu sắc trong cách làm phần mềm.', syn: 'revolutionary change', tip: '🧠 Cụm C2 cực đắt giá cho chủ đề Tech, Work & Education.' },
    { word: 'panacea', ipa: '/ˌpæn.əˈsiː.ə/', pos: 'n', band: '8.0', topic: 'Government & Policy', reg: 'academic', meaning: 'thuốc chữa bách bệnh / giải pháp vạn năng', col: 'no single policy is a panacea', ex: 'While higher taxes help curb smoking, they are no panacea on their own.', exVi: 'Dù thuế cao giúp hạn chế hút thuốc, bản thân nó không phải giải pháp vạn năng.', syn: 'cure-all, magic bullet', tip: '🧠 Tuyệt chiêu phản biện Band 8.5: "X is helpful, yet it is no panacea for Y."' },
    { word: 'myopic', ipa: '/maɪˈɒp.ɪk/', pos: 'adj', band: '8.0', topic: 'Environment', reg: 'academic', meaning: 'thiển cận, chỉ nhìn lợi ích ngắn hạn trước mắt', col: 'a myopic focus on quarterly profit', ex: 'Clearing ancient forests for quick timber revenue is dangerously myopic.', exVi: 'Chặt phá rừng nguyên sinh để lấy doanh thu gỗ ngắn hạn là tầm nhìn cực kỳ thiển cận.', syn: 'short-sighted, narrow-minded', tip: '🧠 Mẹo nhớ: "myopia" trong y học là cận thị → chỉ thấy gần, không thấy xa!' },
    { word: 'symbiotic', ipa: '/ˌsɪm.baɪˈɒt.ɪk/', pos: 'adj', band: '8.0', topic: 'Society & Culture', reg: 'academic', meaning: 'cộng sinh, cùng có lợi hỗ trợ lẫn nhau', col: 'enjoy a mutually symbiotic relationship', ex: 'Healthy tourism and cultural heritage can share a symbiotic relationship.', exVi: 'Du lịch lành mạnh và di sản văn hóa có thể cùng tồn tại trong mối quan hệ cộng sinh.', syn: 'mutually beneficial', tip: '🧠 Nâng cấp Band 8.5 cho "help each other" trong Task 2.' },
    { word: 'unprecedented', ipa: '/ʌnˈpres.ɪ.den.tɪd/', pos: 'adj', band: '8.0', topic: 'Climate & Green Tech (2026)', reg: 'academic', meaning: 'chưa từng có tiền lệ trong lịch sử', col: 'at an unprecedented global scale', ex: 'Coastal cities face unprecedented heatwaves driven by warming oceans.', exVi: 'Các thành phố ven biển đối mặt những đợt nắng nóng chưa từng có tiền lệ.', syn: 'unparalleled, historic', tip: '🧠 Mẹo nhớ: "un" (không) + "precedent" (tiền lệ) → chưa từng có trước đây.' },
    { word: 'nuanced', ipa: '/ˈnjuː.ɑːnst/', pos: 'adj', band: '8.0', topic: 'Media & Misinformation (2026)', reg: 'academic', meaning: 'tinh tế, đa chiều không cực đoan một phía', col: 'take a nuanced view of the debate', ex: 'Balanced journalism encourages citizens to form nuanced views on complex issues.', exVi: 'Báo chí cân bằng khuyến khích người dân hình thành góc nhìn đa chiều trước vấn đề phức tạp.', syn: 'subtle, well-balanced', tip: '🧠 Từ khóa Band 8.5 cực hợp mở đoạn Discuss Both Views!' }
  ];

  function injectV65Vocab() {
    if (typeof BASE_VOCAB === 'undefined' || !Array.isArray(BASE_VOCAB)) return;
    const map = new Map();
    for (let i = 0; i < BASE_VOCAB.length; i++) {
      const x = BASE_VOCAB[i];
      if (x && x.word) map.set(String(x.word).toLowerCase().trim(), x);
    }
    V65_NATIVE_VOCAB.forEach((it, idx) => {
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
        id: `v65_${idx + 1}`,
        word: it.word, ipa: it.ipa, pos: it.pos, band: it.band, topic: it.topic, reg: it.reg,
        type: it.word.includes(' ') ? 'Collocation' : 'Word',
        meaning: it.meaning, col: it.col, ex: it.ex, exVi: it.exVi, syn: it.syn, tip: it.tip
      };
      BASE_VOCAB.push(rec);
      map.set(k, rec);
    });
    window.__vocabFilterCache = null;
  }

  /* ========================================================================
     2. 15-MINUTE ACTIVE RECALL QUEUE (WITH "VẪN NHỚ — BỎ QUA" SKIP)
     ======================================================================== */
  function readRecallQueue() {
    try {
      const arr = JSON.parse(localStorage.getItem(LS_RECALL15) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch { return []; }
  }

  function writeRecallQueue(arr) {
    try {
      localStorage.setItem(LS_RECALL15, JSON.stringify(arr.slice(-80)));
    } catch {}
    updateRecallBadges();
  }

  function enqueueRecall15(wordObj, customTarget) {
    if (!wordObj || !wordObj.word) return;
    const target = String(customTarget || wordObj.col || wordObj.word).trim();
    const key = `${String(wordObj.word).toLowerCase().trim()}__${target.toLowerCase()}`;
    const q = readRecallQueue().filter((x) => x.key !== key);
    q.push({
      key,
      word: wordObj.word,
      target,
      ipa: wordObj.ipa || '',
      meaning: wordObj.meaning || wordObj.vi || '',
      col: wordObj.col || '',
      ex: wordObj.ex || '',
      exVi: wordObj.exVi || '',
      band: wordObj.band || '',
      completedAt: Date.now(),
      dueAt: Date.now() + RECALL_DELAY_MS
    });
    writeRecallQueue(q);
  }

  function getDueRecalls() {
    const now = Date.now();
    return readRecallQueue().filter((x) => x.dueAt <= now);
  }

  function updateRecallBadges() {
    const all = readRecallQueue();
    const due = getDueRecalls();
    const pill = document.getElementById('v65-recall-pill');
    if (pill) {
      if (due.length > 0) {
        pill.classList.add('show');
        pill.innerHTML = `⏰ Ôn lại sau 5p (${due.length} từ)`;
      } else {
        pill.classList.remove('show');
      }
    }
    const chip = document.getElementById('v65-recall-chip');
    if (chip) {
      if (due.length > 0) {
        chip.textContent = `⏰ Đến giờ ôn 5p: ${due.length} từ`;
        chip.classList.add('combo-hot');
      } else if (all.length > 0) {
        const soonest = Math.min(...all.map((x) => x.dueAt));
        const minsLeft = Math.max(1, Math.ceil((soonest - Date.now()) / 60000));
        chip.textContent = `⏳ Hẹn ôn 5p: ${all.length} từ (~${minsLeft}p)`;
        chip.classList.remove('combo-hot');
      } else {
        chip.textContent = `⏳ Ôn 5p: bấm để xem`;
        chip.classList.remove('combo-hot');
      }
    }
  }

  function openRecallModal(forceEarly = false) {
    let modal = document.getElementById('v65-recall-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'v65-recall-modal';
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          if (window.__v65AdvanceTimer) { clearTimeout(window.__v65AdvanceTimer); window.__v65AdvanceTimer = null; }
          modal.classList.remove('show');
        }
      });
      document.body.appendChild(modal);
    }

    let reviewNow = false;
    const deferredInSession = new Set();

    const clearAdvance = () => {
      if (window.__v65AdvanceTimer) {
        clearTimeout(window.__v65AdvanceTimer);
        window.__v65AdvanceTimer = null;
      }
    };

    const normRecall = (s) => String(s || '')
      .toLowerCase()
      .replace(/[‘’`]/g, "'")
      .replace(/[-–—]/g, ' ')
      .replace(/[^a-z0-9\s']/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    const render = () => {
      clearAdvance();
      const all = readRecallQueue();
      const due = getDueRecalls().filter((x) => !deferredInSession.has(x.key));
      const earlyList = all.filter((x) => !deferredInSession.has(x.key));
      const activePool = due.length ? due : (reviewNow ? earlyList : []);

      if (!activePool.length) {
        if (!forceEarly) {
          modal.classList.remove('show');
          updateRecallBadges();
          return;
        }
        modal.innerHTML = `
          <div class="v65-recall-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
              <span class="v51-j-badge">⏰ HÀNG ĐỢI ÔN LẠI SAU 5 PHÚT</span>
              <button type="button" class="v52-vbtn" id="v65-rc-close">✕ Đóng</button>
            </div>
            ${all.length ? `
              <h3 style="font-family:'Fraunces',Georgia,serif;font-size:16.5px;font-weight:800;margin:10px 0 6px">
                Đang có ${all.length} từ/cụm chờ tới mốc 5 phút
              </h3>
              <div class="v65-box" style="max-height:190px;overflow:auto">
                ${all.slice(0, 8).map((x, i) => {
                  const m = Math.max(1, Math.ceil((x.dueAt - Date.now()) / 60000));
                  return `<div style="display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px dashed var(--border-subtle)">
                    <span><strong>#${i + 1}</strong> 🇻🇳 ${esc(x.meaning || x.exVi || 'Từ vừa học')} ${x.band ? `<span style="opacity:.7">(${esc(x.band)})</span>` : ''}</span>
                    <span style="white-space:nowrap;font-weight:800;color:var(--accent)">~${m}p nữa</span>
                  </div>`;
                }).join('')}
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">
                <button type="button" class="v52-vbtn pri" id="v65-rc-early">⚡ Ôn ngay bây giờ</button>
                <button type="button" class="v52-vbtn" id="v65-rc-clear">🗑️ Xóa danh sách chờ</button>
                <button type="button" class="v52-vbtn" id="v65-rc-close2">Để đủ 5 phút nhắc</button>
              </div>
            ` : `
              <h3 style="font-family:'Fraunces',Georgia,serif;font-size:16.5px;font-weight:800;margin:10px 0 6px">
                Chưa có từ nào trong hàng đợi ôn 5 phút
              </h3>
              <div class="v65-box">
                💡 Chỉ cần tự gõ đúng 100% một từ hoặc cụm trong <strong>Học sâu gõ câu</strong>, hệ thống sẽ tự động hẹn quay lại kiểm tra trí nhớ của bạn sau đúng <strong>5 phút</strong> (kèm nút bỏ qua nếu vẫn nhớ rõ)!
              </div>
            `}
          </div>
        `;
        const c1 = modal.querySelector('#v65-rc-close');
        const c2 = modal.querySelector('#v65-rc-close2');
        const earlyBtn = modal.querySelector('#v65-rc-early');
        const clearBtn = modal.querySelector('#v65-rc-clear');
        if (c1) c1.onclick = () => { clearAdvance(); modal.classList.remove('show'); };
        if (c2) c2.onclick = () => { clearAdvance(); modal.classList.remove('show'); };
        if (earlyBtn) earlyBtn.onclick = () => { deferredInSession.clear(); reviewNow = true; render(); };
        if (clearBtn) clearBtn.onclick = () => { writeRecallQueue([]); render(); };
        modal.classList.add('show');
        updateRecallBadges();
        return;
      }

      const item = activePool[0];
      let revealed = false;
      let typedDraft = '';

      const paint = (feedbackHtml = '') => {
        modal.innerHTML = `
          <div class="v65-recall-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="v51-j-badge">⏰ ÔN LẠI SAU 5 PHÚT · CÒN ${activePool.length} TỪ</span>
              <button type="button" class="v52-vbtn" id="v65-rc-close">✕ Đóng</button>
            </div>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin:8px 0 4px">
              Bạn còn nhớ từ / cụm vừa học 5 phút trước không?
            </h3>
            <div class="v65-box" style="margin-top:8px">
              <div>🇻🇳 <strong>Nghĩa:</strong> ${esc(item.meaning || item.exVi)}</div>
              ${item.ipa ? `<div style="margin-top:3px">🗣️ <strong>Phiên âm gợi ý:</strong> ${esc(item.ipa)}</div>` : ''}
              ${item.exVi ? `<div style="margin-top:3px;font-size:12.5px;color:var(--text-secondary)">📖 Câu mẫu: ${esc(item.exVi)}</div>` : ''}
              ${revealed ? `<div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-subtle)"><strong>✅ Đáp án:</strong> <span style="color:var(--accent);font-size:15px">${esc(item.target)}</span>${item.word && item.target.toLowerCase() !== item.word.toLowerCase() ? ` (từ gốc: <b>${esc(item.word)}</b>)` : ''}</div>` : ''}
            </div>

            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
              <button type="button" class="v52-vbtn pri" id="v65-rc-say">🔊 Nghe phát âm</button>
              <button type="button" class="v52-vbtn" id="v65-rc-slow">🐢 Nghe chậm</button>
              ${item.ex ? `<button type="button" class="v52-vbtn" id="v65-rc-ex">🎧 Nghe câu mẫu</button>` : ''}
              <button type="button" class="v52-vbtn" id="v65-rc-reveal">${revealed ? '🙈 Ẩn đáp án' : '👀 Xem đáp án'}</button>
            </div>

            <input type="text" id="v65-rc-inp" class="v65-recall-input" value="${esc(typedDraft)}" placeholder="Gõ lại từ/cụm tiếng Anh để kiểm tra (nhấn Enter)..." autocomplete="off" spellcheck="false" />
            <div id="v65-rc-fb" style="margin-top:7px;font-size:12.5px;font-weight:700">${feedbackHtml}</div>

            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px;padding-top:10px;border-top:1px dashed var(--border-subtle)">
              <button type="button" class="v52-vbtn pri" id="v65-rc-check">✓ Kiểm tra</button>
              <button type="button" class="v52-vbtn" id="v65-rc-skip" title="Đã nhớ chắc từ này, bỏ qua không hỏi lại">✅ Vẫn nhớ rõ — Bỏ qua</button>
              <button type="button" class="v52-vbtn" id="v65-rc-again">🔁 Chưa nhớ — Hẹn lại 5p</button>
              <button type="button" class="v52-vbtn" id="v65-rc-snooze">⏸ Để sau 2p</button>
            </div>
          </div>
        `;

        const inp = modal.querySelector('#v65-rc-inp');
        inp.addEventListener('input', () => { typedDraft = inp.value; });

        modal.querySelector('#v65-rc-close').onclick = () => { clearAdvance(); modal.classList.remove('show'); };
        modal.querySelector('#v65-rc-say').onclick = () => say(item.target, 'en-GB', 0.92);
        modal.querySelector('#v65-rc-slow').onclick = () => say(item.target, 'en-GB', 0.8);
        const exBtn = modal.querySelector('#v65-rc-ex');
        if (exBtn) exBtn.onclick = () => say(item.ex, 'en-GB', 0.9);
        modal.querySelector('#v65-rc-reveal').onclick = () => { typedDraft = inp.value; revealed = !revealed; paint(); };

        const removeCurrent = () => {
          clearAdvance();
          writeRecallQueue(readRecallQueue().filter((x) => x.key !== item.key));
          render();
        };

        modal.querySelector('#v65-rc-skip').onclick = () => {
          playGentleChime();
          removeCurrent();
        };

        modal.querySelector('#v65-rc-again').onclick = () => {
          clearAdvance();
          deferredInSession.add(item.key);
          const q = readRecallQueue().map((x) => x.key === item.key ? { ...x, dueAt: Date.now() + RECALL_DELAY_MS } : x);
          writeRecallQueue(q);
          render();
        };

        modal.querySelector('#v65-rc-snooze').onclick = () => {
          clearAdvance();
          deferredInSession.add(item.key);
          const q = readRecallQueue().map((x) => x.key === item.key ? { ...x, dueAt: Date.now() + 2 * 60 * 1000 } : x);
          writeRecallQueue(q);
          modal.classList.remove('show');
        };

        const checkNow = () => {
          clearAdvance();
          typedDraft = inp.value;
          const val = normRecall(inp.value);
          const ans1 = normRecall(item.target);
          const ans2 = normRecall(item.word);
          if (!val) return;
          if (val === ans1 || val === ans2) {
            playGentleChime();
            burstSparkles(inp);
            const fb = modal.querySelector('#v65-rc-fb');
            if (fb) fb.innerHTML = `<span style="color:#15803D">🎉 Chính xác 100%! Trí nhớ dài hạn đã được củng cố!</span>`;
            window.__v65AdvanceTimer = setTimeout(removeCurrent, 680);
          } else {
            revealed = true;
            paint(`<span style="color:#B91C1C">Chưa khớp rồi — xem đáp án phía trên rồi gõ lại hoặc bấm “Chưa nhớ — Hẹn lại 5p” nhé!</span>`);
          }
        };
        modal.querySelector('#v65-rc-check').onclick = checkNow;
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); checkNow(); } });
        setTimeout(() => inp.focus(), 50);
      };

      paint();
      modal.classList.add('show');
    };

    render();
  }

  function mountV65Recall15() {
    if (!document.getElementById('v65-recall-pill')) {
      const pill = document.createElement('button');
      pill.id = 'v65-recall-pill';
      pill.type = 'button';
      pill.onclick = () => openRecallModal(true);
      document.body.appendChild(pill);
    }
    updateRecallBadges();
    setInterval(updateRecallBadges, 10000);
  }

  /* ========================================================================
     3. DEEP TYPING ALIVE (COMBO STREAK · XP · SPARKLE · ENCOURAGEMENT)
     ======================================================================== */
  function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getTodayXp() {
    try {
      const obj = JSON.parse(localStorage.getItem(LS_XP_TODAY) || '{}');
      return obj[getTodayKey()] || 0;
    } catch { return 0; }
  }

  function addTodayXp(delta) {
    try {
      const k = getTodayKey();
      const obj = JSON.parse(localStorage.getItem(LS_XP_TODAY) || '{}');
      obj[k] = (obj[k] || 0) + delta;
      localStorage.setItem(LS_XP_TODAY, JSON.stringify(obj));
      return obj[k];
    } catch { return delta; }
  }

  const PRAISE_LINES = [
    '🔥 Chuẩn không cần chỉnh! Não đang ghi nhớ cực sâu!',
    '⚡ Quá mượt! Phản xạ gõ đang lên như người bản xứ!',
    '🎯 Đỉnh cao! Cụm này đã tự động hẹn ôn lại sau 5 phút!',
    '🚀 Giữ nhịp này nhé — mỗi câu chuẩn là thêm một bước gần Band 8.0!',
    '✨ Xuất sắc! Vừa nghe vừa gõ chuẩn 100%!'
  ];

  function mountV65DeepAlive() {
    const statsBar = document.getElementById('v63-deep-stats');
    const resBox = document.getElementById('deepResultBox');
    const inp = document.getElementById('deepTypingInput');
    if (!statsBar || !resBox || document.getElementById('v65-alive-row')) return;

    const aliveRow = document.createElement('div');
    aliveRow.id = 'v65-alive-row';
    aliveRow.className = 'v65-alive-row';
    aliveRow.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">
        <span class="v65-pill" id="v65-combo-pill">🔥 Combo x0</span>
        <span class="v65-pill" id="v65-xp-pill">⭐ ${getTodayXp()} XP hôm nay</span>
        <button type="button" class="v65-pill" id="v65-recall-chip" style="cursor:pointer">⏳ Ôn 5p</button>
      </div>
      <div class="v65-encourage" id="v65-encourage">💡 Gõ chuẩn 100% để tích Combo &amp; tự động hẹn ôn sau 5 phút!</div>
    `;
    statsBar.appendChild(aliveRow);

    const chip = document.getElementById('v65-recall-chip');
    if (chip) {
      chip.onclick = () => openRecallModal(true);
    }
    updateRecallBadges();

    let combo = 0;
    let lastAwardedTarget = '';

    const normStr = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9\s']/g, ' ').replace(/\s+/g, ' ').trim();

    const obs = new MutationObserver(() => {
      const isShown = !resBox.classList.contains('hidden');
      if (!isShown) return;
      const target = String(window.__activeDeepTarget || '').trim();
      const typed = inp ? String(inp.value || '').trim() : '';
      const txt = resBox.textContent || '';
      const actuallyMatched = typed.length > 0 && normStr(typed) === normStr(target);
      if (/100%/.test(txt) && target && actuallyMatched && lastAwardedTarget !== target) {
        lastAwardedTarget = target;
        combo += 1;
        const bonus = Math.min(25, combo * 5);
        const xpTotal = addTodayXp(10 + bonus);

        const cEl = document.getElementById('v65-combo-pill');
        const xEl = document.getElementById('v65-xp-pill');
        const eEl = document.getElementById('v65-encourage');
        if (cEl) {
          cEl.textContent = `🔥 Combo x${combo}`;
          cEl.classList.toggle('combo-hot', combo >= 2);
          cEl.classList.remove('pop');
          void cEl.offsetWidth;
          cEl.classList.add('pop');
        }
        if (xEl) {
          xEl.textContent = `⭐ ${xpTotal} XP hôm nay`;
          xEl.classList.remove('pop');
          void xEl.offsetWidth;
          xEl.classList.add('pop');
        }
        if (eEl) {
          eEl.textContent = combo >= 3
            ? `🔥🔥 CHÁY MÁY COMBO x${combo}! (+${10 + bonus} XP) · Đã hẹn ôn sau 5p!`
            : PRAISE_LINES[combo % PRAISE_LINES.length];
        }
        playGentleChime();
        burstSparkles(inp || resBox);

        // Auto-enqueue for 5-minute Active Recall!
        if (window.__activeDeepWord) {
          enqueueRecall15(window.__activeDeepWord, target);
        }
      } else if (/chưa chính xác|thử lại|sai/i.test(txt) && !/100%/.test(txt)) {
        combo = 0;
        const cEl = document.getElementById('v65-combo-pill');
        if (cEl) {
          cEl.textContent = '🔥 Combo x0';
          cEl.classList.remove('combo-hot');
        }
      }
    });
    obs.observe(resBox, { attributes: true, attributeFilter: ['class'], childList: true });
  }

  /* ========================================================================
     4. 4-SKILL QUALITY BOOST STUDIOS (LISTENING / READING / WRITING / SPEAKING)
     ======================================================================== */
  const LISTENING_TRAPS = [
    {
      part: 'Part 1 · Bẫy đổi giá tiền',
      script: 'The weekend museum pass normally costs forty-five pounds, oh wait, since you have a student ID card, it drops to thirty-two pounds.',
      q: 'Giá vé cuối cùng sinh viên phải trả là bao nhiêu?',
      opts: ['£45', '£32', '£23'],
      ans: 1,
      exp: 'Bẫy đổi ý cực kinh điển ở Part 1: nhắc £45 trước rồi dùng "oh wait... drops to £32" để chốt đáp án thật.'
    },
    {
      part: 'Part 1 · Bẫy đổi ngày hẹn',
      script: 'Let’s book your driving lesson for Tuesday morning. Actually, my instructor is away on Tuesday, so Thursday at ten works much better.',
      q: 'Buổi học lái xe được chốt vào ngày nào?',
      opts: ['Tuesday', 'Wednesday', 'Thursday'],
      ans: 2,
      exp: 'Từ tín hiệu đổi ý "Actually... so Thursday" luôn báo hiệu đáp án nằm ở vế sau.'
    },
    {
      part: 'Part 2 · Bẫy Paraphrase địa điểm',
      script: 'Originally the cafe was beside the main entrance, but we relocated it right behind the sculpture garden so visitors can enjoy a quieter view.',
      q: 'Hiện tại quán cà phê nằm ở đâu?',
      opts: ['Cạnh cổng chính', 'Ngay sau vườn tượng', 'Trên tầng hai'],
      ans: 1,
      exp: '"Originally" là vị trí CŨ (bẫy); "relocated it right behind..." mới là vị trí hiện tại.'
    },
    {
      part: 'Part 3 · Bẫy đồng thuận học thuật',
      script: 'I thought we should focus our presentation on solar cars, didn’t you? Well, everyone does that, so comparing wind turbines in coastal towns would be far more original. Good point, let’s go with that.',
      q: 'Hai sinh viên cuối cùng chọn chủ đề thuyết trình nào?',
      opts: ['Xe năng lượng mặt trời', 'Tua-bin gió ở thị trấn ven biển', 'Tàu điện ngầm đô thị'],
      ans: 1,
      exp: 'Ở Part 3, chỉ chọn phương án khi người kia xác nhận đồng ý ("Good point, let’s go with that").'
    },
    {
      part: 'Part 4 · Bẫy từ đồng nghĩa học thuật',
      script: 'Although many historians assumed the ancient bridge collapsed due to heavy flooding, recent soil tests reveal that poor stone maintenance was the primary culprit.',
      q: 'Theo nghiên cứu mới, nguyên nhân chính làm sập cây cầu cổ là gì?',
      opts: ['Lũ lụt lớn', 'Bảo trì đá kém', 'Động đất'],
      ans: 1,
      exp: '"Although... assumed" là quan điểm cũ (bẫy); "primary culprit" = main cause → bảo trì đá kém.'
    },
    {
      part: 'Part 1 · Bẫy đánh vần & số phòng',
      script: 'Your appointment is in room B-14 on the ground floor. Sorry, let me double-check the screen—they moved Dr. Green to room D-40 upstairs.',
      q: 'Cuộc hẹn cuối cùng diễn ra ở phòng nào?',
      opts: ['B-14', 'D-14', 'D-40'],
      ans: 2,
      exp: 'Bẫy kép cực hay ra ở Part 1: chữ B vs D và số 14 (fourteen) vs 40 (forty). Luôn nghe câu tự sửa "Sorry, let me double-check..."!'
    },
    {
      part: 'Part 2 · Bẫy hướng bản đồ (Map Labelling)',
      script: 'Walk straight past the fountain, turn left at the rose garden, and you will see the gift shop directly opposite the ticket booth.',
      q: 'Cửa hàng quà lưu niệm nằm ở vị trí nào?',
      opts: ['Ngay cạnh đài phun nước', 'Đối diện quầy bán vé', 'Bên trong vườn hồng'],
      ans: 1,
      exp: 'Nghe kỹ giới từ chốt vị trí cuối: "directly opposite the ticket booth" = đối diện quầy vé.'
    },
    {
      part: 'Part 3 · Bẫy phản hồi của Giảng viên (Tutor)',
      script: 'Your bibliography is impressively thorough, yet the introduction tries to cover too many countries. Narrowing it down to two Southeast Asian cities would sharpen your argument.',
      q: 'Giảng viên khuyên sinh viên sửa phần nào của bài luận?',
      opts: ['Bổ sung thêm tài liệu tham khảo', 'Thu hẹp phạm vi phần mở bài còn 2 thành phố', 'Viết lại toàn bộ phần kết luận'],
      ans: 1,
      exp: '"bibliography is impressively thorough" là lời khen (giữ nguyên); "yet the introduction..." mới là điểm cần sửa.'
    },
    {
      part: 'Part 4 · Bẫy phủ định ngầm (rarely / scarcely)',
      script: 'Early urban planners expected rooftop gardens to eliminate summer air-conditioning bills, yet in reality they scarcely reduce cooling costs in high-rise towers.',
      q: 'Vườn trên mái ảnh hưởng thế nào đến hóa đơn điều hòa ở tòa nhà cao tầng?',
      opts: ['Xóa bỏ hoàn toàn tiền điện', 'Hầu như không làm giảm chi phí làm mát', 'Làm tăng gấp đôi chi phí điện'],
      ans: 1,
      exp: 'Từ phủ định ngầm "scarcely" = hầu như không! Người học hay bị lừa nghe thấy chữ "reduce" rồi chọn nhầm.'
    },
    {
      part: 'Part 1 · Bẫy thời gian & giờ mở cửa',
      script: 'The swimming pool opens at six-thirty on weekdays, though on Sundays we do not unlock the doors until eight-fifteen.',
      q: 'Chủ nhật hồ bơi mở cửa lúc mấy giờ?',
      opts: ['6:30', '8:15', '8:50'],
      ans: 1,
      exp: 'Chú ý đối chiếu ngày hỏi: câu hỏi hỏi "Chủ nhật" → đáp án là 8:15 (eight-fifteen), không phải 6:30 ngày thường.'
    }
  ];

  const READING_DRILLS = [
    {
      tag: 'TFNG · Bẫy NOT GIVEN vs FALSE',
      passage: 'In 2022, Copenhagen expanded its dedicated cycling lanes by 18 kilometers. Surveys later showed a noticeable rise in winter commuters, though the city did not publish figures comparing accident rates with neighboring countries.',
      stmt: 'Copenhagen had fewer cycling accidents than neighboring countries in 2022.',
      opts: ['TRUE', 'FALSE', 'NOT GIVEN'],
      ans: 2,
      exp: 'NOT GIVEN: Bài nói rõ thành phố KHÔNG công bố số liệu so sánh tai nạn với các nước láng giềng — không thể kết luận ít hơn hay nhiều hơn.'
    },
    {
      tag: 'TFNG · Bẫy từ tuyệt đối (only / all)',
      passage: 'While early vertical farms primarily grew leafy greens such as lettuce and spinach, modern facilities have begun harvesting strawberries and dwarf tomatoes indoors.',
      stmt: 'Modern vertical farms grow only leafy greens indoors.',
      opts: ['TRUE', 'FALSE', 'NOT GIVEN'],
      ans: 1,
      exp: 'FALSE: Bài khẳng định cơ sở hiện đại đã trồng thêm dâu tây và cà chua ("strawberries and dwarf tomatoes"), trái ngược hoàn toàn với "only".'
    },
    {
      tag: 'Paraphrase Cambridge · Matching',
      passage: 'Urban planners emphasize that planting shade trees along pavements can lower summer street temperatures by up to four degrees Celsius.',
      stmt: 'Cụm nào trong bài đồng nghĩa với "reduce heat in city streets"?',
      opts: ['planting shade trees', 'lower summer street temperatures', 'urban planners emphasize'],
      ans: 1,
      exp: 'lower = reduce; summer street temperatures = heat in city streets. Nắm chắc Paraphrase giúp tăng 1.5 band Reading cực nhanh!'
    },
    {
      tag: 'TFNG · Suy luận đúng sự thật',
      passage: 'Because lithium batteries lose efficiency in freezing temperatures, electric bus operators in northern Sweden pre-heat vehicles inside insulated depots before dawn.',
      stmt: 'Cold weather reduces how well lithium batteries perform.',
      opts: ['TRUE', 'FALSE', 'NOT GIVEN'],
      ans: 0,
      exp: 'TRUE: "freezing temperatures" = cold weather; "lose efficiency" = reduces how well they perform.'
    },
    {
      tag: 'Matching Headings · Ý chính đoạn văn',
      passage: 'Rather than demolishing aging concrete warehouses, architects in Rotterdam have converted them into sunlit co-working hubs and public libraries, cutting construction carbon emissions by nearly half.',
      stmt: 'Tiêu đề phù hợp nhất cho đoạn văn trên là gì?',
      opts: ['The rising cost of modern steel', 'Environmental benefits of repurposing old buildings', 'Why public libraries are closing'],
      ans: 1,
      exp: 'Đoạn nói về chuyển đổi nhà kho cũ ("repurposing old buildings") giúp cắt giảm gần một nửa khí thải carbon ("environmental benefits").'
    },
    {
      tag: 'TFNG · Bẫy so sánh không có trong bài',
      passage: 'Sleep researchers found that teenagers who kept smartphones outside their bedrooms fell asleep an average of twenty-five minutes earlier than before.',
      stmt: 'Teenagers who removed phones slept better than adults in the same study.',
      opts: ['TRUE', 'FALSE', 'NOT GIVEN'],
      ans: 2,
      exp: 'NOT GIVEN: Bài chỉ so sánh thanh thiếu niên với chính họ trước đây ("than before"), hoàn toàn không nhắc đến người lớn ("adults").'
    },
    {
      tag: 'YNNG · Quan điểm tác giả (Yes / No / Not Given)',
      passage: 'Although automated essay graders save teachers hours of routine marking, they remain incapable of appreciating subtle humor or original cultural metaphors.',
      stmt: 'The writer believes automated graders can fully evaluate creative writing.',
      opts: ['YES', 'NO', 'NOT GIVEN'],
      ans: 1,
      exp: 'NO: Tác giả khẳng định máy chấm "incapable of appreciating subtle humor or original cultural metaphors" → trái ngược với "fully evaluate".'
    },
    {
      tag: 'Paraphrase · Từ vựng học thuật Passage 3',
      passage: 'Over-reliance on a single export crop left the island economy highly vulnerable to sudden shifts in international commodity prices.',
      stmt: 'Từ "vulnerable" trong đoạn trên gần nghĩa nhất với cụm nào?',
      opts: ['easily harmed or affected', 'completely independent', 'financially profitable'],
      ans: 0,
      exp: 'vulnerable to = dễ bị tổn thương/tác động bởi. Nắm kỹ từ này vì xuất hiện liên tục ở Reading Passage 2 & 3!'
    }
  ];

  const WRITING_UPGRADES = [
    {
      type: 'Task 2 · Mở rộng ý (Education)',
      b5: 'Online learning is very good because students can study at home and save money.',
      b7: 'Online education offers clear practical benefits, as learners can study flexibly from home while significantly cutting commuting costs.',
      why: 'Thay "very good" → "offers clear practical benefits", nối nguyên nhân bằng "as... while V-ing" tạo câu phức mượt Band 7.5+.'
    },
    {
      type: 'Task 2 · Phản biện 2 chiều (Technology)',
      b5: 'Smartphones are useful, but many people use them too much and cannot focus.',
      b7: 'While smartphones undeniably boost daily convenience, excessive screen time frequently leads to fragmented attention spans.',
      why: 'Cấu trúc nhượng bộ "While + mệnh đề 1, mệnh đề 2" + collocation "excessive screen time / fragmented attention spans" ăn trọn điểm GRA & LR.'
    },
    {
      type: 'Task 1 · Mô tả số liệu tăng mạnh',
      b5: 'Solar energy went up a lot from 2015 to 2023 in Germany.',
      b7: 'Solar electricity generation in Germany experienced a dramatic surge between 2015 and 2023.',
      why: 'Đổi "went up a lot" (Band 5.0) sang "experienced a dramatic surge" (Band 7.5+) giúp bài Task 1 học thuật chuẩn Cambridge.'
    },
    {
      type: 'Task 2 · Giải pháp (Environment)',
      b5: 'The government should make better buses so people do not use cars.',
      b7: 'Authorities ought to subsidize reliable public transit to encourage commuters to abandon private vehicles.',
      why: 'Dùng động từ mạnh "subsidize / encourage... to abandon" thay cho "make better / do not use".'
    },
    {
      type: 'Task 2 · Kết bài chuẩn Ngọc Bách',
      b5: 'In conclusion, both schools and parents should help children be healthy.',
      b7: 'In conclusion, curbing childhood obesity requires a concerted effort from both educational institutions and parents alike.',
      why: 'Cụm "requires a concerted effort from both A and B alike" là mẫu kết bài Band 8.0 dùng được cho hầu hết mọi đề Task 2!'
    },
    {
      type: 'Task 1 · Câu Overview chuẩn Band 8.0',
      b5: 'Overall, City A is highest and City B is lowest in the chart.',
      b7: 'Overall, the most salient feature of the chart is that City A consistently outperformed all other regions, whereas City B lagged far behind.',
      why: 'Cụm "the most salient feature... outperformed... whereas... lagged far behind" giúp điểm Task Achievement & LR vọt lên 7.5–8.0!'
    },
    {
      type: 'Task 2 · Nêu ví dụ thuyết phục (Health)',
      b5: 'For example, Japan has healthy food so people live long.',
      b7: 'A compelling illustration of this is Japan, where a diet rich in fresh seafood and vegetables underpins one of the world’s highest life expectancies.',
      why: 'Mở ví dụ bằng "A compelling illustration of this is..., where..." + động từ C1 "underpins" tạo câu phức đẳng cấp giám khảo.'
    },
    {
      type: 'Task 2 · Phản biện giải pháp (Work)',
      b5: 'Working from home is good, but it is not enough to fix stress.',
      b7: 'While remote work can alleviate commuting fatigue, it is by no means a panacea for chronic workplace burnout.',
      why: 'Cấu trúc "it is by no means a panacea for..." (không hề là thuốc chữa bách bệnh) ghi điểm tư duy phản biện cực mạnh!'
    }
  ];

  const SPEAKING_NATIVE_FLOW = [
    {
      q: 'Part 1: Do you like listening to music?',
      b4: 'Yes, I like music very much. I listen every day.',
      native: 'To be honest, I’m a huge fan of music. On top of that, listening to soft guitar tracks really helps me chill out after work. For instance, I usually put on an acoustic playlist while cooking dinner.',
      connectors: ['To be honest', 'On top of that', 'chill out', 'For instance'],
      vi: 'Thật lòng mà nói tôi rất mê âm nhạc. Thêm vào đó, nghe nhạc guitar nhẹ giúp tôi xả hơi sau giờ làm. Ví dụ như tôi hay bật danh sách nhạc mộc lúc nấu bữa tối.'
    },
    {
      q: 'Part 1: Do you prefer living in a big city or a small town?',
      b4: 'I like big city because it has many shops and jobs.',
      native: 'Well, it depends on the stage of life, really. Generally speaking, big cities offer far more career opportunities; however, at the end of the day, a quieter town gives me much better peace of mind.',
      connectors: ['it depends on', 'Generally speaking', 'however', 'at the end of the day', 'peace of mind'],
      vi: 'À còn tùy từng giai đoạn cuộc sống nữa. Nói chung thành phố lớn có nhiều cơ hội nghề nghiệp hơn; tuy nhiên xét cho cùng thị trấn yên tĩnh cho tôi sự an tâm hơn nhiều.'
    },
    {
      q: 'Part 1: What do you usually do in your free time?',
      b4: 'In my free time I watch TV and meet friends.',
      native: 'Actually, when it comes to my free time, I love hanging out with close friends at a local cafe. Apart from that, I try to read for twenty minutes before bed so I can broaden my horizons.',
      connectors: ['Actually', 'when it comes to', 'hanging out with', 'Apart from that', 'broaden my horizons'],
      vi: 'Thật ra khi nói đến thời gian rảnh, tôi thích tụ tập bạn thân ở quán cà phê gần nhà. Ngoài ra tôi cố đọc sách 20 phút trước khi ngủ để mở mang kiến thức.'
    },
    {
      q: 'Part 3: Why do many people struggle to exercise regularly?',
      b4: 'Because they are very busy with work and feel tired.',
      native: 'From my point of view, hectic work schedules are the main reason. To put it simply, people feel drained by evening; as a result, they often put off working out even though they know it’s worth the effort.',
      connectors: ['From my point of view', 'To put it simply', 'as a result', 'worth the effort'],
      vi: 'Theo góc nhìn của tôi, lịch làm việc bận rộn là lý do chính. Nói đơn giản là tới tối mọi người đã cạn năng lượng; kết quả là họ hay trì hoãn tập luyện dù biết rất xứng đáng.'
    },
    {
      q: 'Part 1: Do you often cook at home?',
      b4: 'Yes, I cook at home because restaurant food is expensive.',
      native: 'Pretty much every day, actually! Not only does cooking save me a fair bit of money, but it also lets me control fresh ingredients. Once in a blue moon I’ll grab a bite outside when I’m exhausted.',
      connectors: ['Pretty much', 'actually', 'Not only', 'Once in a blue moon', 'grab a bite'],
      vi: 'Thật ra hầu như ngày nào tôi cũng nấu! Tự nấu không chỉ tiết kiệm kha khá tiền mà còn giúp tôi kiểm soát nguyên liệu tươi. Hiếm lắm lúc nào quá mệt tôi mới ăn nhanh bên ngoài.'
    },
    {
      q: 'Part 2: Describe a skill you learned recently',
      b4: 'I learned English typing. It was hard at first, now it is good.',
      native: 'Believe it or not, I used to dread typing full English sentences. At first I kept making silly typos, yet sticking to five-minute reviews really paid off. All in all, it was well worth the effort.',
      connectors: ['Believe it or not', 'At first', 'paid off', 'All in all', 'well worth the effort'],
      vi: 'Tin hay không thì tùy, trước đây tôi từng rất ngại gõ cả câu tiếng Anh. Ban đầu tôi hay gõ sai lặt vặt, nhưng kiên trì ôn 5 phút đã thực sự được đền đáp. Tóm lại là hoàn toàn xứng đáng.'
    },
    {
      q: 'Part 3: Should children learn a foreign language early?',
      b4: 'Yes, young kids learn fast and it helps their future job.',
      native: 'Without a doubt, yes. Children pick up natural pronunciation effortlessly through songs and stories; on top of that, being bilingual opens huge doors for them in the long run.',
      connectors: ['Without a doubt', 'pick up', 'on top of that', 'in the long run'],
      vi: 'Chắc chắn rồi. Trẻ nhỏ tiếp thu phát âm tự nhiên cực nhẹ nhàng qua bài hát và truyện; thêm vào đó, biết hai ngôn ngữ mở ra cánh cửa lớn cho các em về lâu dài.'
    },
    {
      q: 'Part 1: Are you a morning person or a night owl?',
      b4: 'I like morning because it is quiet and fresh.',
      native: 'To be fair, I used to stay up late, but now I’m definitely a morning person. Waking up early feels like a breath of fresh air, and I can figure out my priorities before the city gets noisy.',
      connectors: ['To be fair', 'a breath of fresh air', 'figure out'],
      vi: 'Công bằng mà nói trước tôi hay thức khuya, nhưng giờ chắc chắn là người dậy sớm. Thức dậy sớm mang lại cảm giác như làn gió mới, và tôi sắp xếp xong việc ưu tiên trước khi phố xá ồn ào.'
    }
  ];

  function highlightConnectors(sentence, connectors) {
    let html = esc(sentence);
    (connectors || []).forEach((c) => {
      const safe = esc(c).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      html = html.replace(new RegExp(`(${safe})`, 'gi'), '<span class="v65-conn-mark">$1</span>');
    });
    return html;
  }

  function mountListeningPro() {
    const tab = document.getElementById('tab-listening');
    if (!tab || document.getElementById('v65-listening-pro')) return;
    const card = document.createElement('div');
    card.id = 'v65-listening-pro';
    card.className = 'v65-skill-card';
    let idx = 0;
    let picked = null;
    let showScript = false;

    const render = () => {
      const cur = LISTENING_TRAPS[idx];
      card.innerHTML = `
        <div class="v65-skill-head">
          <div>
            <span class="v51-j-badge">🎧 LISTENING PRO LAB · BẪY ĐỔI Ý &amp; PARAPHRASE (PART 1–4)</span>
            <h3 class="v65-skill-title">${esc(cur.part)} (${idx + 1}/${LISTENING_TRAPS.length})</h3>
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            <button type="button" class="v52-vbtn pri" id="v65-l-10">🔊 Nghe 1.0x</button>
            <button type="button" class="v52-vbtn" id="v65-l-08">🐢 Chậm 0.78x</button>
            <button type="button" class="v52-vbtn" id="v65-l-115">⚡ Thi thật 1.12x</button>
            <button type="button" class="v52-vbtn" id="v65-l-next">Câu tiếp →</button>
          </div>
        </div>
        <div style="font-size:13.5px;font-weight:800;margin-bottom:8px">❓ ${esc(cur.q)}</div>
        <div style="display:flex;flex-direction:column;gap:6px">
          ${cur.opts.map((o, i) => `
            <button type="button" class="v57-opt-btn ${picked === i ? (i === cur.ans ? 'ok' : 'err') : ''}" data-l65="${i}">
              ${String.fromCharCode(65 + i)}. ${esc(o)}
            </button>
          `).join('')}
        </div>
        ${picked !== null ? `<div class="v65-box" style="margin-top:9px">💡 <strong>Giải bẫy:</strong> ${esc(cur.exp)}</div>` : ''}
        <div style="margin-top:8px">
          <button type="button" class="v52-vbtn" id="v65-l-sc">${showScript ? '🙈 Ẩn Transcript' : '📜 Xem Transcript'}</button>
          ${showScript ? `<div class="v65-box" style="margin-top:7px;font-style:italic">“${esc(cur.script)}”</div>` : ''}
        </div>
      `;
      card.querySelector('#v65-l-10').onclick = () => say(cur.script, 'en-GB', 0.96);
      card.querySelector('#v65-l-08').onclick = () => say(cur.script, 'en-GB', 0.78);
      card.querySelector('#v65-l-115').onclick = () => say(cur.script, 'en-GB', 1.12);
      card.querySelector('#v65-l-sc').onclick = () => { showScript = !showScript; render(); };
      card.querySelector('#v65-l-next').onclick = () => { idx = (idx + 1) % LISTENING_TRAPS.length; picked = null; showScript = false; render(); };
      card.querySelectorAll('[data-l65]').forEach((b) => {
        b.onclick = () => {
          picked = Number(b.dataset.l65);
          if (picked === cur.ans) playGentleChime();
          render();
        };
      });
    };
    render();
    tab.appendChild(card);
  }

  function mountReadingPro() {
    const tab = document.getElementById('tab-reading');
    if (!tab || document.getElementById('v65-reading-pro')) return;
    const card = document.createElement('div');
    card.id = 'v65-reading-pro';
    card.className = 'v65-skill-card';
    let idx = 0;
    let picked = null;

    const render = () => {
      const cur = READING_DRILLS[idx];
      card.innerHTML = `
        <div class="v65-skill-head">
          <div>
            <span class="v51-j-badge">📖 READING PRO LAB · ${esc(cur.tag)}</span>
            <h3 class="v65-skill-title">Luyện bẫy True / False / Not Given &amp; Paraphrase (${idx + 1}/${READING_DRILLS.length})</h3>
          </div>
          <button type="button" class="v52-vbtn pri" id="v65-r-next">Đoạn tiếp →</button>
        </div>
        <div class="v65-box">“${esc(cur.passage)}”</div>
        <div style="font-size:13.5px;font-weight:800;margin:10px 0 8px">🔎 Nhận định: ${esc(cur.stmt)}</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          ${cur.opts.map((o, i) => `
            <button type="button" class="v57-opt-btn ${picked === i ? (i === cur.ans ? 'ok' : 'err') : ''}" data-r65="${i}" style="flex:1;min-width:110px">
              ${esc(o)}
            </button>
          `).join('')}
        </div>
        ${picked !== null ? `<div class="v65-box" style="margin-top:9px">💡 <strong>Phân tích chuẩn Cambridge:</strong> ${esc(cur.exp)}</div>` : ''}
      `;
      card.querySelector('#v65-r-next').onclick = () => { idx = (idx + 1) % READING_DRILLS.length; picked = null; render(); };
      card.querySelectorAll('[data-r65]').forEach((b) => {
        b.onclick = () => {
          picked = Number(b.dataset.r65);
          if (picked === cur.ans) playGentleChime();
          render();
        };
      });
    };
    render();
    tab.appendChild(card);
  }

  function mountWritingPro() {
    const tab = document.getElementById('tab-writing');
    if (!tab || document.getElementById('v65-writing-pro')) return;
    const card = document.createElement('div');
    card.id = 'v65-writing-pro';
    card.className = 'v65-skill-card';
    let idx = 0;

    const render = () => {
      const cur = WRITING_UPGRADES[idx];
      card.innerHTML = `
        <div class="v65-skill-head">
          <div>
            <span class="v51-j-badge">✍️ WRITING PRO LAB · NÂNG CÂU BAND 5.0 → 7.5+</span>
            <h3 class="v65-skill-title">${esc(cur.type)} (${idx + 1}/${WRITING_UPGRADES.length})</h3>
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            <button type="button" class="v52-vbtn pri" id="v65-w-say">🔊 Nghe câu 7.5+</button>
            <button type="button" class="v52-vbtn" id="v65-w-copy">📋 Copy mẫu 7.5+</button>
            <button type="button" class="v52-vbtn" id="v65-w-next">Mẫu tiếp →</button>
          </div>
        </div>
        <div class="v65-compare-grid">
          <div class="v65-b5-box">
            <div style="font-size:11.5px;font-weight:800;color:#b91c1c;margin-bottom:4px">❌ Câu phổ thông (Band 5.0)</div>
            <div>${esc(cur.b5)}</div>
          </div>
          <div class="v65-b7-box">
            <div style="font-size:11.5px;font-weight:800;color:#15803d;margin-bottom:4px">✅ Câu nâng cấp ăn điểm (Band 7.5+)</div>
            <div style="font-weight:700">${esc(cur.b7)}</div>
          </div>
        </div>
        <div class="v65-box" style="margin-top:9px">💡 <strong>Vì sao ăn điểm cao:</strong> ${esc(cur.why)}</div>
      `;
      card.querySelector('#v65-w-say').onclick = () => say(cur.b7, 'en-GB', 0.9);
      card.querySelector('#v65-w-copy').onclick = () => {
        navigator.clipboard?.writeText(cur.b7).catch(() => {});
        const btn = card.querySelector('#v65-w-copy');
        if (btn) { btn.textContent = '✅ Đã copy!'; setTimeout(() => { btn.textContent = '📋 Copy mẫu 7.5+'; }, 1200); }
      };
      card.querySelector('#v65-w-next').onclick = () => { idx = (idx + 1) % WRITING_UPGRADES.length; render(); };
    };
    render();
    tab.appendChild(card);
  }

  function mountSpeakingPro() {
    const tab = document.getElementById('tab-speaking');
    if (!tab || document.getElementById('v65-speaking-pro')) return;
    const card = document.createElement('div');
    card.id = 'v65-speaking-pro';
    card.className = 'v65-skill-card';
    let idx = 0;

    const render = () => {
      const cur = SPEAKING_NATIVE_FLOW[idx];
      card.innerHTML = `
        <div class="v65-skill-head">
          <div>
            <span class="v51-j-badge">🎙️ SPEAKING NATIVE FLOW · NỐI CÂU BẢN XỨ TỪ 0–5.0 → 6.5+</span>
            <h3 class="v65-skill-title">${esc(cur.q)} (${idx + 1}/${SPEAKING_NATIVE_FLOW.length})</h3>
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            <button type="button" class="v52-vbtn pri" id="v65-s-say">🔊 Nghe bản xứ</button>
            <button type="button" class="v52-vbtn" id="v65-s-slow">🐢 Shadowing 0.76x</button>
            <button type="button" class="v52-vbtn" id="v65-s-next">Câu tiếp →</button>
          </div>
        </div>
        <div class="v65-compare-grid">
          <div class="v65-b5-box">
            <div style="font-size:11.5px;font-weight:800;color:#b91c1c;margin-bottom:4px">🌱 Cách nói cụt (Band 4.0)</div>
            <div>“${esc(cur.b4)}”</div>
          </div>
          <div class="v65-b7-box">
            <div style="font-size:11.5px;font-weight:800;color:#15803d;margin-bottom:4px">🌟 Cách nối câu tự nhiên như bản xứ</div>
            <div>“${highlightConnectors(cur.native, cur.connectors)}”</div>
          </div>
        </div>
        <div class="v65-box" style="margin-top:9px">🇻🇳 <strong>Dịch tự nhiên:</strong> ${esc(cur.vi)}</div>
      `;
      card.querySelector('#v65-s-say').onclick = () => say(cur.native, 'en-GB', 0.92);
      card.querySelector('#v65-s-slow').onclick = () => say(cur.native, 'en-GB', 0.76);
      card.querySelector('#v65-s-next').onclick = () => { idx = (idx + 1) % SPEAKING_NATIVE_FLOW.length; render(); };
    };
    render();
    tab.appendChild(card);
  }

  function mountVocabMemoryTips() {
    const tab = document.getElementById('tab-vocab');
    if (!tab || document.getElementById('v66-memory-bar')) return;
    const wrap = document.createElement('div');
    wrap.id = 'v66-memory-bar';
    wrap.className = 'v65-skill-card';
    wrap.style.marginTop = '10px';
    wrap.style.padding = '12px 14px';

    let open = false;
    const NATIVE_TRICKS = [
      { title: 'Nối phụ âm cuối → nguyên âm đầu', ex: 'Check it out → Che-ki-tout · Pick it up → Pi-ki-tup', sayTxt: 'Check it out! Let us pick it up right now.' },
      { title: 'Đọc lướt tự nhiên như người bản xứ', ex: 'going to → gonna · want to → wanna · kind of → kinda', sayTxt: 'I am going to grab a bite because I am kind of hungry.' },
      { title: 'Mở câu mượt không bị "ừm à"', ex: 'To be honest... / Actually... / When it comes to...', sayTxt: 'To be honest, when it comes to weekends, I love chilling out with friends.' }
    ];

    const render = () => {
      wrap.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <div style="font-size:13.5px;font-weight:800">🧠 Bí kíp Nhớ Lâu (Ôn 5 phút) &amp; Nói Tự Nhiên Như Người Bản Xứ</div>
          <button type="button" class="v52-vbtn ${open ? 'pri' : ''}" id="v66-mem-toggle">${open ? '🙈 Thu gọn' : '💡 Xem 5 mẹo thuộc siêu nhanh'}</button>
        </div>
        ${open ? `
          <div class="v65-compare-grid" style="margin-top:10px">
            <div class="v65-box">
              <div style="font-weight:800;margin-bottom:5px">⚡ 5 bước nhớ từ vĩnh viễn (không học vẹt)</div>
              <div>1. <strong>Học theo cụm 3 từ</strong> (ví dụ: <em>make up my mind</em>) thay vì học lẻ từng từ.</div>
              <div>2. <strong>Nghe → Nhại to 2 lần → Gõ sâu</strong>: tai + miệng + tay cùng chạy nhớ gấp 3 lần.</div>
              <div>3. <strong>Nhắm mắt 3 giây hình dung cảnh thật</strong> gắn với chính mình (cơm sáng, bạn thân, đi làm).</div>
              <div>4. <strong>Quy tắc vàng 5 phút</strong>: gõ xong 1 cụm, đúng 5 phút sau bấm thẻ <em>⏰ Ôn lại sau 5p</em> để khóa vào trí nhớ dài hạn.</div>
              <div>5. <strong>Nhớ theo cặp trái nghĩa</strong> (ví dụ: <em>mitigate ↔ exacerbate</em>, <em>borrow ↔ lend</em>).</div>
            </div>
            <div class="v65-box">
              <div style="font-weight:800;margin-bottom:5px">🎙️ 3 mẹo nói nối câu nghe như người bản xứ</div>
              ${NATIVE_TRICKS.map((t, i) => `
                <div style="padding:5px 0;border-bottom:1px dashed var(--border-subtle)">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                    <strong>${esc(t.title)}</strong>
                    <button type="button" class="v52-vbtn" data-v66-say="${i}" style="padding:2px 8px;font-size:11.5px">🔊 Nghe</button>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary)">${esc(t.ex)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      `;
      wrap.querySelector('#v66-mem-toggle').onclick = () => { open = !open; render(); };
      wrap.querySelectorAll('[data-v66-say]').forEach((b) => {
        b.onclick = () => say(NATIVE_TRICKS[Number(b.dataset.v66Say)].sayTxt, 'en-GB', 0.9);
      });
    };

    render();
    const bandBar = document.getElementById('v61-band-track-bar');
    if (bandBar && bandBar.parentNode) bandBar.parentNode.insertBefore(wrap, bandBar.nextSibling);
    else tab.insertBefore(wrap, tab.firstChild);
  }

  function boot() {
    injectV65Vocab();
    mountV65Recall15();
    setTimeout(mountV65DeepAlive, 350);
    setTimeout(() => {
      mountVocabMemoryTips();
      mountListeningPro();
      mountReadingPro();
      mountWritingPro();
      mountSpeakingPro();
    }, 450);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
