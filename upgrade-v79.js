/* ==========================================================================
   Lucas Band 8.0 — Upgrade v79 JS (28-Session Teacher-Style Syllabus)
   - 7 cohesive, interleaved sessions per Band × 4 Bands = 28 full lessons
   - Each session weaves 5 steps around 1 topic:
       (1) Từ vựng cốt lõi  (2) Ngữ pháp áp dụng  (3) Nghe/Đọc ngắn
       (4) Viết áp dụng thực tế  (5) Nói phản xạ Shadowing
   - 2 flexible daily modes: "⚡ Bận 10 phút" (3 core steps) | "📚 Đầy đủ 30 phút" (5 steps)
   - "⏪ Ôn nhanh buổi hôm qua", step checkboxes, completion badge, localStorage persistence
   - Synced live with #v76-band-bar. Theme-safe (all 7 themes) & v74 audio-safe.
   ========================================================================== */
(() => {
  'use strict';

  const LS_BAND = 'lucas_v76_band';
  const LS_STATE = 'lucas_v79_syllabus_state';
  const VALID_BANDS = ['0-3.5', '4.0-5.0', '5.5-6.5', '7.0-8.0'];
  const BAND_LABELS = {
    '0-3.5': '🌱 0–3.5 Mất gốc',
    '4.0-5.0': '🧱 4.0–5.0 Nền tảng',
    '5.5-6.5': '🚀 5.5–6.5 Tăng tốc',
    '7.0-8.0': '🏆 7.0–8.0+ Chuyên sâu'
  };

  function getBand() {
    try {
      const b = localStorage.getItem(LS_BAND);
      return VALID_BANDS.includes(b) ? b : '0-3.5';
    } catch { return '0-3.5'; }
  }

  let state = (() => {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_STATE) || '{}');
      return {
        mode: raw.mode === 'quick' ? 'quick' : 'full',
        dayByBand: raw.dayByBand && typeof raw.dayByBand === 'object' ? raw.dayByBand : {},
        stepsDone: raw.stepsDone && typeof raw.stepsDone === 'object' ? raw.stepsDone : {},
        lessonsDone: raw.lessonsDone && typeof raw.lessonsDone === 'object' ? raw.lessonsDone : {}
      };
    } catch {
      return { mode: 'full', dayByBand: {}, stepsDone: {}, lessonsDone: {} };
    }
  })();

  function saveState() {
    try { localStorage.setItem(LS_STATE, JSON.stringify(state)); } catch {}
  }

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
     28 COHESIVE INTERLEAVED SESSIONS (7 × 4 BANDS)
     ======================================================================== */
  const SYLLABUS = {
    '0-3.5': [
      {
        theme: 'Buổi 1 · Thói quen sáng',
        vocab: [
          { w: 'wake up early', ipa: '/weɪk ʌp ˈɜː.li/', vi: 'thức dậy sớm' },
          { w: 'drink warm water', ipa: '/drɪŋk wɔːm ˈwɔː.tər/', vi: 'uống nước ấm' }
        ],
        gramRule: 'Hiện tại đơn nói thói quen: I/You/We/They + V giữ nguyên. He/She/It + V thêm -s.',
        gramEx: 'I wake up early and drink warm water every morning.',
        listenTxt: 'Every morning I wake up early at six and drink warm water before breakfast.',
        listenQ: 'Người nói dậy lúc mấy giờ?',
        listenOpts: ['6 giờ', '7 giờ', '8 giờ'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu kể thói quen sáng của bạn (dùng "wake up early" hoặc "drink warm water"):',
        writeModel: 'I usually wake up early and drink warm water before going to work.',
        speakQ: 'What do you do every morning?',
        speakModel: 'Every morning, I wake up early and drink warm water to feel fresh.'
      },
      {
        theme: 'Buổi 2 · Gia đình thân yêu',
        vocab: [
          { w: 'spend time with family', ipa: '/spend taɪm wɪð ˈfæm.əl.i/', vi: 'dành thời gian bên gia đình' },
          { w: 'cook a quick meal', ipa: '/kʊk ə kwɪk miːl/', vi: 'nấu một bữa ăn nhanh' }
        ],
        gramRule: 'Dùng "love / like + V-ing" để nói việc mình thích làm cùng gia đình.',
        gramEx: 'I love spending time with my family on Sunday evenings.',
        listenTxt: 'On weekends, my sister and I cook a quick meal and spend time with our parents.',
        listenQ: 'Họ nấu ăn cùng nhau vào lúc nào?',
        listenOpts: ['Thứ Hai', 'Cuối tuần', 'Thứ Tư'],
        listenOk: 1,
        writePrompt: 'Viết 1 câu về việc bạn thích làm cùng gia đình:',
        writeModel: 'I love spending time with my family and cooking a quick meal together.',
        speakQ: 'How often do you see your family?',
        speakModel: 'I spend time with my family every weekend over a home-cooked dinner.'
      },
      {
        theme: 'Buổi 3 · Học tập mỗi ngày',
        vocab: [
          { w: 'take simple notes', ipa: '/teɪk ˈsɪm.pəl nəʊts/', vi: 'ghi chú ngắn gọn' },
          { w: 'ask for help', ipa: '/ɑːsk fɔː help/', vi: 'nhờ người khác giúp' }
        ],
        gramRule: 'Dùng "should + V nguyên mẫu" để khuyên bản thân hoặc bạn bè nên làm gì.',
        gramEx: 'You should take simple notes and ask for help when stuck.',
        listenTxt: 'When I learn new words, I take simple notes in a blue book and ask my teacher for help.',
        listenQ: 'Người nói ghi từ mới vào đâu?',
        listenOpts: ['Sổ xanh', 'Điện thoại', 'Bảng đen'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu lời khuyên học tiếng Anh (dùng "take simple notes" hoặc "ask for help"):',
        writeModel: 'Beginners should take simple notes and ask for help whenever they feel confused.',
        speakQ: 'How do you learn new English words?',
        speakModel: 'I take simple notes every day and ask for help if a word feels hard.'
      },
      {
        theme: 'Buổi 4 · Sức khỏe & Giấc ngủ',
        vocab: [
          { w: 'get enough sleep', ipa: '/ɡet ɪˈnʌf sliːp/', vi: 'ngủ đủ giấc' },
          { w: 'go for a walk', ipa: '/ɡəʊ fɔːr ə wɔːk/', vi: 'đi dạo thư giãn' }
        ],
        gramRule: 'Dùng "because" nêu lý do, không thêm "so" ở vế còn lại.',
        gramEx: 'I go for a walk every evening because it helps me get enough sleep.',
        listenTxt: 'Doctors say students need to get enough sleep every night to focus well in class.',
        listenQ: 'Vì sao học sinh cần ngủ đủ giấc?',
        listenOpts: ['Để chạy nhanh', 'Để tập trung tốt trên lớp', 'Để xem TV'],
        listenOk: 1,
        writePrompt: 'Viết 1 câu lý do bạn nên ngủ đủ giấc hoặc đi dạo:',
        writeModel: 'I always try to get enough sleep because I want to feel energetic in class.',
        speakQ: 'What do you do to stay healthy?',
        speakModel: 'I go for a walk after dinner and make sure to get enough sleep.'
      },
      {
        theme: 'Buổi 5 · Đi lại hằng ngày',
        vocab: [
          { w: 'miss the morning bus', ipa: '/mɪs ðə ˈmɔː.nɪŋ bʌs/', vi: 'lỡ xe buýt sáng' },
          { w: 'turn off the lights', ipa: '/tɜːn ɒf ðə laɪts/', vi: 'tắt đèn' }
        ],
        gramRule: 'Quá khứ đơn nói việc đã xong hôm qua: wake → woke, miss → missed.',
        gramEx: 'Yesterday I woke up late and missed the morning bus.',
        listenTxt: 'Last Tuesday I forgot to turn off the lights and almost missed the morning bus.',
        listenQ: 'Chuyện xảy ra vào thứ mấy?',
        listenOpts: ['Thứ Ba', 'Thứ Năm', 'Chủ Nhật'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu kể việc xảy ra sáng hôm qua (dùng quá khứ đơn):',
        writeModel: 'Yesterday I missed the morning bus because I left home ten minutes late.',
        speakQ: 'How do you go to school or work?',
        speakModel: 'I usually take the bus, and I leave early so I do not miss the morning bus.'
      },
      {
        theme: 'Buổi 6 · Tiền tiêu vặt & Mua sắm',
        vocab: [
          { w: 'save some pocket money', ipa: '/seɪv sʌm ˈpɒk.ɪt ˈmʌn.i/', vi: 'tiết kiệm tiền tiêu vặt' },
          { w: 'pay by card', ipa: '/peɪ baɪ kɑːd/', vi: 'thanh toán bằng thẻ' }
        ],
        gramRule: 'Dùng "to + V" để chỉ mục đích ("để làm gì").',
        gramEx: 'I save some pocket money every week to buy good books.',
        listenTxt: 'Most small cafés accept cards now, so I often pay by card and save cash for the market.',
        listenQ: 'Người nói thường trả bằng gì ở quán cà phê?',
        listenOpts: ['Tiền xu', 'Thẻ (card)', 'Vàng'],
        listenOk: 1,
        writePrompt: 'Viết 1 câu nói bạn tiết kiệm tiền để làm gì:',
        writeModel: 'I save some pocket money every month to buy useful English books.',
        speakQ: 'Do you prefer cash or card?',
        speakModel: 'I prefer to pay by card because it is fast and easy to track spending.'
      },
      {
        theme: 'Buổi 7 · Thư giãn cuối tuần',
        vocab: [
          { w: 'listen to soft music', ipa: '/ˈlɪs.ən tuː sɒft ˈmjuː.zɪk/', vi: 'nghe nhạc nhẹ' },
          { w: 'clean up my room', ipa: '/kliːn ʌp maɪ ruːm/', vi: 'dọn phòng gọn gàng' }
        ],
        gramRule: 'Luôn dùng giới từ "TO" sau "listen": listen TO music.',
        gramEx: 'I listen to soft music while I clean up my room.',
        listenTxt: 'On Sunday afternoons, I clean up my room and listen to soft music for thirty minutes.',
        listenQ: 'Người nói nghe nhạc trong bao lâu?',
        listenOpts: ['10 phút', '30 phút', '2 tiếng'],
        listenOk: 1,
        writePrompt: 'Viết 1 câu chốt tuần kể cách bạn thư giãn Chủ nhật:',
        writeModel: 'Every Sunday, I clean up my room and listen to soft music to feel calm.',
        speakQ: 'What do you like doing on Sundays?',
        speakModel: 'I like to clean up my room first and then listen to soft music with tea.'
      }
    ],
    '4.0-5.0': [
      {
        theme: 'Buổi 1 · Thói quen & Kỷ luật',
        vocab: [
          { w: 'build a daily habit', ipa: '/bɪld ə ˈdeɪ.li ˈhæb.ɪt/', vi: 'xây thói quen hằng ngày' },
          { w: 'stick to a schedule', ipa: '/stɪk tuː ə ˈʃed.juːl/', vi: 'bám sát lịch trình' }
        ],
        gramRule: 'Cấu trúc "It takes + thời gian + to V": cần bao lâu để làm gì.',
        gramEx: 'It takes patience to build a daily habit of reading.',
        listenTxt: 'Many learners quit early, yet sticking to a simple schedule makes progress far easier.',
        listenQ: 'Điều gì giúp tiến bộ dễ hơn?',
        listenOpts: ['Bám sát lịch đơn giản', 'Học 10 tiếng 1 ngày', 'Bỏ qua từ mới'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu dùng "build a daily habit" hoặc "stick to a schedule":',
        writeModel: 'It is much easier to learn English when you build a daily habit and stick to a schedule.',
        speakQ: 'Do you have a daily study routine?',
        speakModel: 'Yes, I stick to a simple schedule so I can build a daily habit smoothly.'
      },
      {
        theme: 'Buổi 2 · Công việc & Thu nhập',
        vocab: [
          { w: 'earn a steady income', ipa: '/ɜːn ə ˈsted.i ˈɪŋ.kʌm/', vi: 'kiếm thu nhập ổn định' },
          { w: 'work part-time', ipa: '/wɜːk ˌpɑːtˈtaɪm/', vi: 'làm bán thời gian' }
        ],
        gramRule: 'So sánh hơn: adj ngắn + -er / more + adj dài + than.',
        gramEx: 'Practical skills are more useful than luck for earning a steady income.',
        listenTxt: 'Some freshmen work part-time in cafés to cover books and earn a small steady income.',
        listenQ: 'Sinh viên năm nhất làm thêm để làm gì?',
        listenOpts: ['Mua xe hơi', 'Trang trải sách & có thu nhập', 'Đi du lịch xa'],
        listenOk: 1,
        writePrompt: 'Viết 1 câu so sánh về việc làm thêm sinh viên:',
        writeModel: 'Working part-time helps students gain confidence while earning a steady income.',
        speakQ: 'Should students work part-time?',
        speakModel: 'I think working part-time is helpful because they learn responsibility and earn a steady income.'
      },
      {
        theme: 'Buổi 3 · Công nghệ & Kết nối',
        vocab: [
          { w: 'keep in touch online', ipa: '/kiːp ɪn tʌtʃ ˌɒnˈlaɪn/', vi: 'giữ liên lạc qua mạng' },
          { w: 'focus without distractions', ipa: '/ˈfəʊ.kəs wɪˈðaʊt dɪˈstræk.ʃənz/', vi: 'tập trung không phân tâm' }
        ],
        gramRule: 'Dùng "while" nối hai hành động song song hoặc đối lập nhẹ.',
        gramEx: 'Apps let us keep in touch online, while silent mode helps us focus without distractions.',
        listenTxt: 'Turning off alerts lets me focus without distractions during my evening reading hour.',
        listenQ: 'Tắt thông báo giúp người nói làm gì?',
        listenOpts: ['Ngủ nhanh', 'Tập trung không phân tâm', 'Chơi game'],
        listenOk: 1,
        writePrompt: 'Viết 1 câu về cách dùng điện thoại thông minh:',
        writeModel: 'I use video apps to keep in touch online, yet I mute them to focus without distractions.',
        speakQ: 'How often do you use your phone?',
        speakModel: 'I use it to keep in touch online, and turn on silent mode when I need to focus.'
      },
      {
        theme: 'Buổi 4 · Du lịch thông minh',
        vocab: [
          { w: 'book tickets in advance', ipa: '/bʊk ˈtɪk.ɪts ɪn ədˈvɑːns/', vi: 'đặt vé trước' },
          { w: 'pack light', ipa: '/pæk laɪt/', vi: 'mang hành lý gọn nhẹ' }
        ],
        gramRule: 'Dùng "so that + S + can" để nêu mục đích rõ ràng.',
        gramEx: 'I book tickets in advance so that I can save money.',
        listenTxt: 'Smart travelers book tickets in advance and pack light for short weekend train trips.',
        listenQ: 'Người đi du lịch thông minh mang hành lý thế nào?',
        listenOpts: ['Rất nặng', 'Gọn nhẹ', 'Không mang gì'],
        listenOk: 1,
        writePrompt: 'Viết 1 câu lời khuyên du lịch dùng "book tickets in advance" hoặc "pack light":',
        writeModel: 'Always book tickets in advance and pack light so that you can enjoy the trip comfortably.',
        speakQ: 'How do you prepare for a trip?',
        speakModel: 'I usually book tickets in advance to get lower prices and try to pack light.'
      },
      {
        theme: 'Buổi 5 · Môi trường xanh',
        vocab: [
          { w: 'recycle plastic bottles', ipa: '/ˌriːˈsaɪ.kəl ˈplæs.tɪk ˈbɒt.əlz/', vi: 'tái chế chai nhựa' },
          { w: 'sort household waste', ipa: '/sɔːt ˈhaʊs.həʊld weɪst/', vi: 'phân loại rác tại nhà' }
        ],
        gramRule: 'Câu bị động đơn giản: S + can be + V3/ed (có thể được làm gì).',
        gramEx: 'Plastic bottles can be recycled easily if families sort household waste.',
        listenTxt: 'Our street encourages every family to sort household waste and recycle plastic bottles every Friday.',
        listenQ: 'Khu phố thu gom chai nhựa vào thứ mấy?',
        listenOpts: ['Thứ Hai', 'Thứ Sáu', 'Chủ Nhật'],
        listenOk: 1,
        writePrompt: 'Viết 1 câu về cách nhà bạn bảo vệ môi trường:',
        writeModel: 'At home, we sort household waste carefully and recycle plastic bottles every week.',
        speakQ: 'What can people do to help the environment?',
        speakModel: 'Simple actions like sorting household waste and recycling plastic bottles make a big difference.'
      },
      {
        theme: 'Buổi 6 · Thời gian & Sức khỏe',
        vocab: [
          { w: 'manage time wisely', ipa: '/ˈmæn.ɪdʒ taɪm ˈwaɪz.li/', vi: 'quản lý thời gian khôn ngoan' },
          { w: 'cut back on sugar', ipa: '/kʌt bæk ɒn ˈʃʊɡ.ər/', vi: 'giảm bớt đồ ngọt' }
        ],
        gramRule: 'Trạng từ đứng sau động từ để miêu tả cách làm: manage time wisely.',
        gramEx: 'Busy learners manage time wisely with a short daily checklist.',
        listenTxt: 'Cutting back on sugar and walking briskly after lunch keep daytime energy steady.',
        listenQ: 'Điều gì giữ năng lượng ổn định ban ngày?',
        listenOpts: ['Giảm đường & đi bộ nhanh', 'Uống nước ngọt', 'Ngủ ngày nhiều'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu kết hợp "manage time wisely" hoặc "cut back on sugar":',
        writeModel: 'If you manage time wisely and cut back on sugar, you will feel much healthier every day.',
        speakQ: 'Is it hard to manage your time?',
        speakModel: 'Sometimes, yet a clear checklist helps me manage time wisely without stress.'
      },
      {
        theme: 'Buổi 7 · Giao thông & Bạn bè',
        vocab: [
          { w: 'avoid heavy traffic', ipa: '/əˈvɔɪd ˈhev.i ˈtræf.ɪk/', vi: 'tránh kẹt xe nặng' },
          { w: 'make new friends easily', ipa: '/meɪk njuː frendz ˈiː.zə.li/', vi: 'kết bạn mới dễ dàng' }
        ],
        gramRule: 'Tránh dịch thô: nói "heavy traffic" (không "big traffic") và "make friends" (không "find friends").',
        gramEx: 'Taking the metro helps me avoid heavy traffic and arrive on time.',
        listenTxt: 'Joining a local cycling club lets shy newcomers avoid heavy traffic and make new friends easily.',
        listenQ: 'Câu lạc bộ đạp xe giúp người mới điều gì?',
        listenOpts: ['Kết bạn dễ hơn', 'Học lái ô tô', 'Mua nhà rẻ'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu chốt tuần dùng "avoid heavy traffic" hoặc "make new friends easily":',
        writeModel: 'Joining weekend sports clubs helps people stay active and make new friends easily.',
        speakQ: 'How do you make new friends?',
        speakModel: 'I join small hobby clubs because shared interests help me make new friends easily.'
      }
    ],
    '5.5-6.5': [
      {
        theme: 'Buổi 1 · Giáo dục hiện đại',
        vocab: [
          { w: 'develop critical thinking', ipa: '/dɪˈvel.əp ˈkrɪt.ɪ.kəl ˈθɪŋ.kɪŋ/', vi: 'phát triển tư duy phản biện' },
          { w: 'blend online learning', ipa: '/blend ˈɒn.laɪn ˈlɜː.nɪŋ/', vi: 'kết hợp học trực tuyến' }
        ],
        gramRule: 'Dùng "Although + S + V, S + V" (tuyệt đối không thêm "but" ở vế sau!).',
        gramEx: 'Although online tools save time, classroom debates develop critical thinking best.',
        listenTxt: 'Modern colleges blend online learning with live seminars so students develop critical thinking early.',
        listenQ: 'Trường đại học kết hợp học online với gì?',
        listenOpts: ['Seminar trực tiếp', 'Bài tập chép phạt', 'Thi vấn đáp mỗi ngày'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu phức với "Although" về giáo dục online:',
        writeModel: 'Although self-study apps are convenient, live discussions help learners develop critical thinking.',
        speakQ: 'Is online learning better than classrooms?',
        speakModel: 'From my perspective, blending online learning with classroom talks works best for critical thinking.'
      },
      {
        theme: 'Buổi 2 · AI & Công nghệ số',
        vocab: [
          { w: 'adopt AI assistants', ipa: '/əˈdɒpt ˌeɪˈaɪ əˈsɪs.tənts/', vi: 'áp dụng trợ lý AI' },
          { w: 'fact-check viral posts', ipa: '/ˈfækt.tʃek ˈvaɪə.rəl pəʊsts/', vi: 'kiểm chứng tin lan truyền' }
        ],
        gramRule: 'Mệnh đề quan hệ rút gọn ý lặp: "which + V" bổ nghĩa cho cả sự vật/công cụ.',
        gramEx: 'Tools which verify sources help users fact-check viral posts swiftly.',
        listenTxt: 'Many teams adopt AI assistants for summaries, yet humans must still fact-check viral posts carefully.',
        listenQ: 'Con người vẫn cần làm gì dù đã có trợ lý AI?',
        listenOpts: ['Kiểm chứng kỹ nguồn tin', 'Tắt hết máy tính', 'Xóa tài khoản'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu có "which" về trợ lý AI hoặc kiểm chứng thông tin:',
        writeModel: 'Schools should teach students how to fact-check viral posts, which prevents harmful rumors.',
        speakQ: 'Do you trust news on social media?',
        speakModel: 'Having said that, I always take viral posts with a pinch of salt and fact-check them first.'
      },
      {
        theme: 'Buổi 3 · Sức khỏe tinh thần',
        vocab: [
          { w: 'prevent digital burnout', ipa: '/prɪˈvent ˈdɪdʒ.ɪ.təl ˈbɜːn.aʊt/', vi: 'ngăn kiệt sức số' },
          { w: 'prioritize quality sleep', ipa: '/praɪˈɒr.ɪ.taɪz ˈkwɒl.ə.ti sliːp/', vi: 'ưu tiên giấc ngủ chất lượng' }
        ],
        gramRule: 'Dùng V-ing làm chủ ngữ (số ít → động từ đi với "helps / improves").',
        gramEx: 'Prioritizing quality sleep helps young workers prevent digital burnout.',
        listenTxt: 'Screen-free evenings and regular bedtimes help employees prevent digital burnout effectively.',
        listenQ: 'Buổi tối không màn hình giúp ngăn điều gì?',
        listenOpts: ['Kiệt sức số', 'Tăng cân', 'Học chậm'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu dùng V-ing đầu câu về sức khỏe tinh thần:',
        writeModel: 'Prioritizing quality sleep directly prevents digital burnout and boosts daytime focus.',
        speakQ: 'How do you avoid stress after work?',
        speakModel: 'I keep evenings screen-free to prevent digital burnout and prioritize quality sleep.'
      },
      {
        theme: 'Buổi 4 · Kinh tế xanh',
        vocab: [
          { w: 'shift toward solar', ipa: '/ʃɪft təˈwɔːd ˈsəʊ.lər/', vi: 'chuyển sang điện mặt trời' },
          { w: 'cut down on emissions', ipa: '/kʌt daʊn ɒn ɪˈmɪʃ.ənz/', vi: 'cắt giảm khí thải' }
        ],
        gramRule: 'Dùng "By + V-ing" đầu câu để chỉ phương pháp giải quyết.',
        gramEx: 'By shifting toward solar roofs, factories cut down on emissions substantially.',
        listenTxt: 'Cities that expand cycling lanes and shift toward solar cut down on emissions faster.',
        listenQ: 'Hai giải pháp được nêu để giảm khí thải là gì?',
        listenOpts: ['Làn xe đạp & điện mặt trời', 'Đóng đường & cấm đi bộ', 'Xây thêm bãi đỗ xe'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu giải pháp bắt đầu bằng "By + V-ing":',
        writeModel: 'By shifting toward solar power, local businesses can cut down on emissions and lower bills.',
        speakQ: 'What can cities do about air pollution?',
        speakModel: 'When it comes to pollution, expanding bike lanes and shifting toward solar really help.'
      },
      {
        theme: 'Buổi 5 · Sự nghiệp & Kỹ năng',
        vocab: [
          { w: 'gain valuable experience', ipa: '/ɡeɪn ˈvæl.jə.bəl ɪkˈspɪə.ri.əns/', vi: 'tích lũy kinh nghiệm quý' },
          { w: 'upskill continuously', ipa: '/ˌʌpˈskɪl kənˈtɪn.ju.əs.li/', vi: 'nâng cấp kỹ năng liên tục' }
        ],
        gramRule: 'Mệnh đề quan hệ chỉ người: "who + V".',
        gramEx: 'Graduates who upskill continuously adapt faster in modern industries.',
        listenTxt: 'Internships let students gain valuable experience and learn how to upskill continuously.',
        listenQ: 'Thực tập giúp sinh viên có được gì?',
        listenOpts: ['Kinh nghiệm quý giá', 'Bằng thạc sĩ ngay', 'Xe công ty'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu có "who" về người đi làm trẻ:',
        writeModel: 'Young workers who upskill continuously often gain valuable experience and stronger pay.',
        speakQ: 'Why do people change jobs nowadays?',
        speakModel: 'Many switch roles to gain valuable experience and upskill continuously in fast-moving fields.'
      },
      {
        theme: 'Buổi 6 · Xã hội & Cộng đồng',
        vocab: [
          { w: 'bridge generational gaps', ipa: '/brɪdʒ ˌdʒen.əˈreɪ.ʃən.əl ɡæps/', vi: 'thu hẹp khoảng cách thế hệ' },
          { w: 'raise public awareness', ipa: '/reɪz ˈpʌb.lɪk əˈweə.nəs/', vi: 'nâng cao nhận thức cộng đồng' }
        ],
        gramRule: 'Dùng "not only... but also..." (đứng giữa câu không cần đảo ngữ).',
        gramEx: 'Community workshops not only raise public awareness but also bridge generational gaps.',
        listenTxt: 'Shared digital classes bridge generational gaps while raising public awareness about online safety.',
        listenQ: 'Lớp học số chung giúp ích gì cho gia đình?',
        listenOpts: ['Thu hẹp khoảng cách thế hệ', 'Tăng giá nhà', 'Giảm giờ ngủ'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu dùng "not only... but also..." về cộng đồng:',
        writeModel: 'Local libraries not only raise public awareness but also bridge generational gaps warmly.',
        speakQ: 'Do older and younger generations understand each other?',
        speakModel: 'Sometimes not, yet shared hobbies kill two birds with one stone and bridge generational gaps.'
      },
      {
        theme: 'Buổi 7 · Thành phố & Đời sống',
        vocab: [
          { w: 'upgrade public facilities', ipa: '/ʌpˈɡreɪd ˈpʌb.lɪk fəˈsɪl.ə.tiz/', vi: 'nâng cấp tiện ích công' },
          { w: 'support local vendors', ipa: '/səˈpɔːt ˈləʊ.kəl ˈven.dəz/', vi: 'ủng hộ tiểu thương địa phương' }
        ],
        gramRule: 'Dùng "While" đầu câu để so sánh/cân bằng hai vế Band 6.5–7.0.',
        gramEx: 'While supermarkets are convenient, weekend markets support local vendors directly.',
        listenTxt: 'City councils should upgrade public facilities and design plazas that support local vendors.',
        listenQ: 'Hội đồng thành phố nên nâng cấp gì?',
        listenOpts: ['Tiện ích công cộng', 'Biển quảng cáo lớn', 'Đường cao tốc riêng'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu chốt tuần bắt đầu bằng "While":',
        writeModel: 'While malls attract crowds, upgrading public facilities helps cities support local vendors.',
        speakQ: 'Do you prefer big malls or local markets?',
        speakModel: 'Off the top of my head, I prefer local markets because they support local vendors.'
      }
    ],
    '7.0-8.0': [
      {
        theme: 'Buổi 1 · AI & Đạo đức thuật toán',
        vocab: [
          { w: 'safeguard algorithmic fairness', ipa: '/ˈseɪf.ɡɑːd ˌæl.ɡəˈrɪð.mɪk ˈfeə.nəs/', vi: 'bảo vệ công bằng thuật toán' },
          { w: 'pose ethical dilemmas', ipa: '/pəʊz ˈeθ.ɪ.kəl dɪˈlem.əz/', vi: 'đặt ra lưỡng nan đạo đức' }
        ],
        gramRule: 'Dùng "Despite + N/V-ing" (tuyệt đối không đi trực tiếp với S + V).',
        gramEx: 'Despite impressive efficiency, automated hiring poses ethical dilemmas.',
        listenTxt: 'Independent audits are essential to safeguard algorithmic fairness whenever AI systems pose ethical dilemmas.',
        listenQ: 'Cần cơ chế gì để đảm bảo thuật toán công bằng?',
        listenOpts: ['Kiểm toán độc lập', 'Cấm hoàn toàn máy tính', 'Giấu mã nguồn'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu Band 8.0 bắt đầu bằng "Despite":',
        writeModel: 'Despite rapid productivity gains, policymakers must safeguard algorithmic fairness rigorously.',
        speakQ: 'Should AI be regulated strictly?',
        speakModel: 'It is fair to say that AI is a double-edged sword, so audits must safeguard algorithmic fairness.'
      },
      {
        theme: 'Buổi 2 · Chính sách khử Carbon',
        vocab: [
          { w: 'accelerate decarbonization efforts', ipa: '/əkˈsel.ə.reɪt diːˌkɑː.bən.aɪˈzeɪ.ʃən ˈef.əts/', vi: 'đẩy nhanh khử carbon' },
          { w: 'mitigate adverse impacts', ipa: '/ˈmɪt.ɪ.ɡeɪt ˈæd.vɜːs ˈɪm.pækts/', vi: 'giảm thiểu tác động bất lợi' }
        ],
        gramRule: 'Đảo ngữ "Not only does + S + V, but it also + V" nhấn mạnh hai lợi ích lớn.',
        gramEx: 'Not only does clean energy accelerate decarbonization efforts, but it also mitigates adverse impacts.',
        listenTxt: 'Targeted carbon pricing accelerates decarbonization efforts while mitigating adverse impacts on coastal towns.',
        listenQ: 'Định giá carbon nhằm thúc đẩy điều gì?',
        listenOpts: ['Đẩy nhanh khử carbon', 'Tăng nhập khẩu than', 'Cắt điện đô thị'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu có đảo ngữ "Not only does..." về năng lượng sạch:',
        writeModel: 'Not only does solar investment accelerate decarbonization efforts, but it also spurs green jobs.',
        speakQ: 'Who should lead climate action?',
        speakModel: 'By and large, governments must act first to accelerate decarbonization efforts fairly.'
      },
      {
        theme: 'Buổi 3 · Sức khỏe tinh thần xã hội',
        vocab: [
          { w: 'destigmatize psychological care', ipa: '/diːˈstɪɡ.mə.taɪz ˌsaɪ.kəˈlɒdʒ.ɪ.kəl keər/', vi: 'xóa định kiến trị liệu tâm lý' },
          { w: 'alleviate chronic pressure', ipa: '/əˈliː.vi.eɪt ˈkrɒn.ɪk ˈpreʃ.ər/', vi: 'giảm áp lực kéo dài' }
        ],
        gramRule: 'Mệnh đề phân từ hiện tại: "V-ing ..., S + V" tăng tính học thuật gọn súc tích.',
        gramEx: 'Destigmatizing psychological care, workplaces alleviate chronic pressure among staff.',
        listenTxt: 'Employers who destigmatize psychological care measurably alleviate chronic pressure and curb turnover.',
        listenQ: 'Lợi ích phụ cho doanh nghiệp là gì?',
        listenOpts: ['Giảm tỷ lệ nghỉ việc', 'Tăng giờ làm đêm', 'Cắt bảo hiểm'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu học thuật dùng "destigmatize psychological care" hoặc "alleviate chronic pressure":',
        writeModel: 'Public health campaigns should destigmatize psychological care to alleviate chronic urban pressure.',
        speakQ: 'How should workplaces protect mental health?',
        speakModel: 'First and foremost, leaders need to destigmatize psychological care openly.'
      },
      {
        theme: 'Buổi 4 · Giáo dục bình đẳng',
        vocab: [
          { w: 'democratize lifelong education', ipa: '/dɪˈmɒk.rə.taɪz ˈlaɪf.lɒŋ ˌedʒ.ʊˈkeɪ.ʃən/', vi: 'phổ cập học suốt đời' },
          { w: 'cultivate intellectual curiosity', ipa: '/ˈkʌl.tɪ.veɪt ˌɪn.təlˈek.tʃu.əl ˌkjʊə.riˈɒs.ə.ti/', vi: 'nuôi dưỡng tò mò tri thức' }
        ],
        gramRule: 'Cấu trúc "far from + V-ing, S + V" bác bỏ quan niệm cũ sắc nét.',
        gramEx: 'Far from replacing mentors, open platforms democratize lifelong education globally.',
        listenTxt: 'Great schools cultivate intellectual curiosity rather than rewarding mere memorization.',
        listenQ: 'Trường học tốt chú trọng nuôi dưỡng điều gì?',
        listenOpts: ['Sự tò mò khám phá tri thức', 'Học vẹt nhanh', 'Chép lại sách'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu dùng "cultivate intellectual curiosity":',
        writeModel: 'Inquiry-based seminars cultivate intellectual curiosity far more effectively than rote tests.',
        speakQ: 'What makes a teacher truly memorable?',
        speakModel: 'An inspiring teacher cultivates intellectual curiosity and gives students lasting confidence.'
      },
      {
        theme: 'Buổi 5 · Tự động hóa & Nhân lực',
        vocab: [
          { w: 'buffer automation shocks', ipa: '/ˈbʌf.ər ˌɔː.təˈmeɪ.ʃən ʃɒks/', vi: 'giảm chấn cú sốc tự động hóa' },
          { w: 'exacerbate talent shortages', ipa: '/ɪɡˈzæs.ə.beɪt ˈtæl.ənt ˈʃɔː.tɪ.dʒɪz/', vi: 'làm nặng thêm thiếu hụt nhân tài' }
        ],
        gramRule: 'Dùng "whereas" đặt giữa câu đối chiếu hai xu hướng rõ ràng.',
        gramEx: 'Retraining buffers automation shocks, whereas underinvestment exacerbates talent shortages.',
        listenTxt: 'Paid reskilling stipends buffer automation shocks without widening regional wage gaps.',
        listenQ: 'Trợ cấp đào tạo lại nhằm mục tiêu gì?',
        listenOpts: ['Giảm sốc mất việc do tự động hóa', 'Tăng thuế nhập khẩu', 'Giảm lương tối thiểu'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu có "whereas" về tự động hóa và đào tạo lại:',
        writeModel: 'Proactive retraining buffers automation shocks, whereas policy neglect exacerbates inequality.',
        speakQ: 'Will automation erase most jobs?',
        speakModel: 'Admittedly, some roles fade; yet retraining helps societies buffer automation shocks effectively.'
      },
      {
        theme: 'Buổi 6 · Đô thị & Truyền thông',
        vocab: [
          { w: 'reclaim pedestrian spaces', ipa: '/rɪˈkleɪm pəˈdes.tri.ən ˈspeɪ.sɪz/', vi: 'thu hồi không gian đi bộ' },
          { w: 'counteract echo chambers', ipa: '/ˌkaʊn.tərˈækt ˈek.əʊ ˈtʃeɪm.bəz/', vi: 'phá vỡ buồng vang thông tin' }
        ],
        gramRule: 'Dùng "To the extent that" để lập luận cân bằng sắc sảo Band 8.0+.',
        gramEx: 'Cities thrive to the extent that planners reclaim pedestrian spaces cleanly.',
        listenTxt: 'Balanced journalism helps readers counteract online echo chambers and restore civic trust.',
        listenQ: 'Báo chí cân bằng giúp độc giả thoát khỏi điều gì?',
        listenOpts: ['Buồng vang thông tin một chiều', 'Thuế giao thông', 'Bản tin thời tiết'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu dùng "reclaim pedestrian spaces" hoặc "counteract echo chambers":',
        writeModel: 'Diversifying daily news habits enables citizens to counteract online echo chambers effectively.',
        speakQ: 'How should modern cities evolve?',
        speakModel: 'Forward-thinking mayors reclaim pedestrian spaces to make cities genuinely livable.'
      },
      {
        theme: 'Buổi 7 · Kinh tế tuần hoàn & Minh bạch',
        vocab: [
          { w: 'incentivize circular production', ipa: '/ɪnˈsen.tɪ.vaɪz ˈsɜː.kjə.lər prəˈdʌk.ʃən/', vi: 'thúc đẩy sản xuất tuần hoàn' },
          { w: 'yield tangible dividends', ipa: '/jiːld ˈtæn.dʒə.bəl ˈdɪv.ɪ.dendz/', vi: 'tạo thành quả thiết thực rõ rệt' }
        ],
        gramRule: 'Dùng "Ultimately," chốt kết bài Task 2 cực kỳ chắc nịch.',
        gramEx: 'Ultimately, policies that incentivize circular production yield tangible dividends.',
        listenTxt: 'Transparent incentives for circular production consistently yield tangible economic and climate dividends.',
        listenQ: 'Chính sách tuần hoàn mang lại kết quả gì?',
        listenOpts: ['Thành quả kinh tế & khí hậu rõ rệt', 'Tăng rác bao bì', 'Giảm đổi mới'],
        listenOk: 0,
        writePrompt: 'Viết 1 câu kết bài chốt lộ trình 7 buổi với "Ultimately,"',
        writeModel: 'Ultimately, long-term green policies yield tangible dividends for future generations.',
        speakQ: 'How optimistic are you about green growth?',
        speakModel: 'By and large, I am optimistic because incentives for circular production yield tangible dividends.'
      }
    ]
  };

  function mountSyllabus() {
    const tab = document.getElementById('tab-dashboard');
    if (!tab || document.getElementById('v79-syllabus-card')) return;
    const card = document.createElement('div');
    card.id = 'v79-syllabus-card';

    let showPrev = false;

    const render = () => {
      const b = getBand();
      const days = SYLLABUS[b] || SYLLABUS['0-3.5'];
      const dayIdx = Math.min(days.length - 1, Math.max(0, Number(state.dayByBand[b] || 0)));
      const d = days[dayIdx];
      const prev = dayIdx > 0 ? days[dayIdx - 1] : null;
      const doneCount = days.filter((_, i) => state.lessonsDone[`${b}_${i}`]).length;
      const pct = Math.round((doneCount / days.length) * 100);
      const isQuick = state.mode === 'quick';
      const lessonKey = `${b}_${dayIdx}`;
      const isLessonDone = !!state.lessonsDone[lessonKey];
      const sDone = (n) => !!state.stepsDone[`${lessonKey}_${n}`];

      card.innerHTML = `
        <div class="v79-top-row">
          <div>
            <span class="v51-j-badge">🎓 v79 · GIÁO ÁN 28 BUỔI KIỂU THẦY CÔ · ${esc(BAND_LABELS[b].toUpperCase())}</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin:4px 0 0">${esc(d.theme)}</h3>
          </div>
          <div class="v79-mode-switch">
            <button type="button" class="v79-mode-btn ${isQuick ? 'active' : ''}" data-v79-mode="quick">⚡ Bận 10p</button>
            <button type="button" class="v79-mode-btn ${!isQuick ? 'active' : ''}" data-v79-mode="full">📚 Đầy đủ 30p</button>
          </div>
        </div>

        <div class="v79-prog-wrap">
          <div class="v79-prog-meta">
            <span>Tiến độ chặng ${esc(b)}: <b>${doneCount}/${days.length} buổi</b> (${pct}%)</span>
            <span>${doneCount === 7 ? '🏆 Hoàn thành chặng!' : '🔥 Kiên trì từng buổi nhỏ'}</span>
          </div>
          <div class="v79-prog-track"><div class="v79-prog-fill" style="width:${pct}%"></div></div>
        </div>

        <div class="v79-day-strip">
          ${days.map((dy, i) => `
            <button type="button" class="v79-day-pill ${i === dayIdx ? 'active' : ''} ${state.lessonsDone[`${b}_${i}`] ? 'done' : ''}" data-v79-day="${i}">
              ${state.lessonsDone[`${b}_${i}`] ? '✅' : '📘'} Buổi ${i + 1}
            </button>
          `).join('')}
        </div>

        ${prev ? `
          <div style="margin-top:9px">
            <button type="button" class="v76-btn warn ${showPrev ? 'active' : ''}" id="v79-prev-tgl">⏪ ${showPrev ? 'Ẩn ôn buổi trước' : `Ôn nhanh ${esc(prev.theme)}`}</button>
            ${showPrev ? `
              <div class="v79-prev-box">
                <div><strong>Từ khóa buổi hôm qua:</strong> ${prev.vocab.map((v) => `<b>${esc(v.w)}</b> (${esc(v.vi)})`).join(' · ')}</div>
                <div style="margin-top:3px"><strong>Nhắc ngữ pháp:</strong> ${esc(prev.gramRule)}</div>
                <button type="button" class="v76-btn" id="v79-prev-say" style="margin-top:6px;min-height:26px">🔊 Nghe câu mẫu buổi trước</button>
              </div>
            ` : ''}
          </div>
        ` : ''}

        <div class="v79-steps ${isQuick ? '' : 'full-cols'}">
          <!-- STEP 1: VOCAB -->
          <div class="v79-step ${sDone(1) ? 'step-done' : ''}">
            <div class="v79-step-head">
              <span class="v79-step-title">1️⃣ Từ vựng cốt lõi</span>
              <label class="v79-chk"><input type="checkbox" data-v79-st="1" ${sDone(1) ? 'checked' : ''} /> Xong</label>
            </div>
            ${d.vocab.map((v) => `
              <div class="v79-vocab-mini">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                  <strong>${esc(v.w)}</strong>
                  <div class="v76-btns">
                    <button type="button" class="v76-btn pri" data-v79-uk="${esc(v.w)}" style="padding:2px 6px;min-height:24px">UK</button>
                    <button type="button" class="v76-btn" data-v79-us="${esc(v.w)}" style="padding:2px 6px;min-height:24px">US</button>
                  </div>
                </div>
                <div style="font-size:11px;color:var(--text-secondary)">${esc(v.ipa)}</div>
                <div>🇻🇳 ${esc(v.vi)}</div>
              </div>
            `).join('')}
          </div>

          <!-- STEP 2: GRAMMAR -->
          <div class="v79-step ${sDone(2) ? 'step-done' : ''}">
            <div class="v79-step-head">
              <span class="v79-step-title">2️⃣ Ngữ pháp áp dụng</span>
              <label class="v79-chk"><input type="checkbox" data-v79-st="2" ${sDone(2) ? 'checked' : ''} /> Xong</label>
            </div>
            <div style="font-size:12.5px;line-height:1.5">${esc(d.gramRule)}</div>
            <div class="v79-vocab-mini">
              <em>“${esc(d.gramEx)}”</em>
              <button type="button" class="v76-btn" data-v79-uk="${esc(d.gramEx)}" style="padding:2px 6px;min-height:24px;margin-left:5px">🔊</button>
            </div>
          </div>

          ${!isQuick ? `
          <!-- STEP 3: LISTEN/READ -->
          <div class="v79-step ${sDone(3) ? 'step-done' : ''}">
            <div class="v79-step-head">
              <span class="v79-step-title">3️⃣ Nghe / Đọc ngắn</span>
              <label class="v79-chk"><input type="checkbox" data-v79-st="3" ${sDone(3) ? 'checked' : ''} /> Xong</label>
            </div>
            <div class="v76-btns">
              <button type="button" class="v76-btn pri" data-v79-uk="${esc(d.listenTxt)}" style="min-height:28px">🔊 UK</button>
              <button type="button" class="v76-btn" data-v79-sl="${esc(d.listenTxt)}" style="min-height:28px">🐢 Chậm</button>
            </div>
            <div style="font-size:12.5px;font-weight:700">${esc(d.listenQ)}</div>
            <div class="v76-btns">
              ${d.listenOpts.map((op, oi) => `<button type="button" class="v76-btn" data-v79-lopt="${oi}">${esc(op)}</button>`).join('')}
            </div>
            <div id="v79-l-fb"></div>
          </div>

          <!-- STEP 4: WRITING -->
          <div class="v79-step ${sDone(4) ? 'step-done' : ''}">
            <div class="v79-step-head">
              <span class="v79-step-title">4️⃣ Viết áp dụng thực tế</span>
              <label class="v79-chk"><input type="checkbox" data-v79-st="4" ${sDone(4) ? 'checked' : ''} /> Xong</label>
            </div>
            <div style="font-size:12.5px">${esc(d.writePrompt)}</div>
            <textarea class="v79-textarea" id="v79-w-in" placeholder="Gõ 1 câu của bạn vào đây..."></textarea>
            <div class="v76-btns">
              <button type="button" class="v76-btn pri" id="v79-w-chk">Kiểm tra &amp; Xem mẫu</button>
              <button type="button" class="v76-btn" data-v79-uk="${esc(d.writeModel)}">🔊 Mẫu</button>
            </div>
            <div id="v79-w-fb"></div>
          </div>
          ` : ''}

          <!-- STEP 5: SPEAKING -->
          <div class="v79-step v79-step-wide ${sDone(5) ? 'step-done' : ''}">
            <div class="v79-step-head">
              <span class="v79-step-title">${isQuick ? '3️⃣' : '5️⃣'} Nói phản xạ Shadowing (chốt buổi)</span>
              <label class="v79-chk"><input type="checkbox" data-v79-st="5" ${sDone(5) ? 'checked' : ''} /> Xong</label>
            </div>
            <div style="font-size:13px;font-weight:700">Câu hỏi: ${esc(d.speakQ)}</div>
            <div class="v79-vocab-mini">
              <em>“${esc(d.speakModel)}”</em>
              <div class="v76-btns" style="margin-top:6px">
                <button type="button" class="v76-btn pri" data-v79-uk="${esc(d.speakModel)}">🔊 UK</button>
                <button type="button" class="v76-btn" data-v79-sl="${esc(d.speakModel)}">🐢 Chậm 0.72×</button>
              </div>
            </div>
          </div>
        </div>

        <div class="v79-footer">
          <button type="button" class="v76-btn pri" id="v79-finish-day">
            ${isLessonDone ? '✅ Đã hoàn thành buổi này' : '✓ Hoàn thành buổi học này'}
          </button>
          ${dayIdx < days.length - 1 ? `<button type="button" class="v76-btn" id="v79-next-day">Sang Buổi ${dayIdx + 2} →</button>` : `<span style="font-size:12px;font-weight:800;color:var(--accent)">🎉 Bạn đã tới buổi cuối của chặng!</span>`}
        </div>
      `;

      // Wire events
      card.querySelectorAll('[data-v79-mode]').forEach((btn) => {
        btn.onclick = () => { state.mode = btn.dataset.v79Mode; saveState(); render(); };
      });
      card.querySelectorAll('[data-v79-day]').forEach((btn) => {
        btn.onclick = () => { state.dayByBand[b] = Number(btn.dataset.v79Day); showPrev = false; saveState(); render(); };
      });
      card.querySelectorAll('[data-v79-uk]').forEach((btn) => { btn.onclick = () => say(btn.dataset.v79Uk, 'en-GB', 0.92); });
      card.querySelectorAll('[data-v79-us]').forEach((btn) => { btn.onclick = () => say(btn.dataset.v79Us, 'en-US', 0.92); });
      card.querySelectorAll('[data-v79-sl]').forEach((btn) => { btn.onclick = () => say(btn.dataset.v79Sl, 'en-GB', 0.72); });
      card.querySelectorAll('[data-v79-st]').forEach((cb) => {
        cb.onchange = () => {
          state.stepsDone[`${lessonKey}_${cb.dataset.v79St}`] = cb.checked;
          saveState();
          render();
        };
      });
      const prevTgl = card.querySelector('#v79-prev-tgl');
      if (prevTgl) prevTgl.onclick = () => { showPrev = !showPrev; render(); };
      const prevSay = card.querySelector('#v79-prev-say');
      if (prevSay && prev) prevSay.onclick = () => say(prev.gramEx, 'en-GB', 0.9);

      card.querySelectorAll('[data-v79-lopt]').forEach((btn) => {
        btn.onclick = () => {
          const ok = Number(btn.dataset.v79Lopt) === d.listenOk;
          card.querySelector('#v79-l-fb').innerHTML = `<div class="v76-fb ${ok ? 'ok' : 'bad'}">${ok ? '✅ Chính xác!' : `❌ Đáp án đúng: <b>${esc(d.listenOpts[d.listenOk])}</b>.`}</div>`;
        };
      });

      const wChk = card.querySelector('#v79-w-chk');
      if (wChk) {
        wChk.onclick = () => {
          const txt = (card.querySelector('#v79-w-in').value || '').toLowerCase();
          const hit = d.vocab.find((v) => txt.includes(v.w.toLowerCase().split(' ')[0]));
          card.querySelector('#v79-w-fb').innerHTML = `<div class="v76-fb ${hit ? 'ok' : 'bad'}">${hit ? `✅ Tuyệt vời! Bạn đã áp dụng từ khóa <b>${esc(hit.w)}</b>.` : '💡 Gợi ý: thử lồng thêm từ khóa của buổi vào câu nhé!'}<div style="margin-top:3px"><strong>Câu mẫu:</strong> <em>“${esc(d.writeModel)}”</em></div></div>`;
        };
      }

      const fin = card.querySelector('#v79-finish-day');
      if (fin) fin.onclick = () => { state.lessonsDone[lessonKey] = !state.lessonsDone[lessonKey]; saveState(); render(); };
      const nxt = card.querySelector('#v79-next-day');
      if (nxt) nxt.onclick = () => { state.dayByBand[b] = dayIdx + 1; showPrev = false; saveState(); render(); };
    };

    render();
    document.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest && e.target.closest('[data-v76-band]');
      if (btn) setTimeout(render, 50);
    });
    tab.insertBefore(card, tab.firstChild);
  }

  function boot() {
    setTimeout(mountSyllabus, 1100);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
