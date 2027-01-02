/* ==========================================================================
   Lucas Band 8.0 — Upgrade v76 (4-Band Isolated Curriculum + Smart Review
   + Exam-Style 4 Skills + Writing Error Clinic Diff + Speaking Band Ladder)
   Preserves all 7 themes (incl. Kindle Paper) & all v74 audio fixes.
   ========================================================================== */
(() => {
  'use strict';

  const LS_BAND = 'lucas_v76_band';
  const LS_HARD = 'lucas_v76_hard_words';

  const BANDS = [
    { id: '0-3.5', label: '🌱 0–3.5 Mất gốc', short: '0–3.5' },
    { id: '4.0-5.0', label: '🧱 4.0–5.0 Nền tảng', short: '4.0–5.0' },
    { id: '5.5-6.5', label: '🚀 5.5–6.5 Tăng tốc', short: '5.5–6.5' },
    { id: '7.0-8.0', label: '🏆 7.0–8.0+ Chuyên sâu', short: '7.0–8.0+' }
  ];

  let activeBand = (() => {
    try {
      const saved = localStorage.getItem(LS_BAND);
      return BANDS.some((b) => b.id === saved) ? saved : '0-3.5';
    } catch { return '0-3.5'; }
  })();

  let hardMap = (() => {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_HARD) || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch { return {}; }
  })();

  function saveHard() {
    try { localStorage.setItem(LS_HARD, JSON.stringify(hardMap)); } catch {}
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[–—]/g, '-')
      .replace(/[.,!?;:]+$/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function say(text, lang = 'en-GB', rate = 0.92) {
    if (!text) return;
    if (typeof window.v52SpeakHD === 'function') window.v52SpeakHD(text, lang, rate);
    else if (typeof window.speakText === 'function') window.speakText(text, lang, rate);
  }

  function currentBandMeta() {
    return BANDS.find((b) => b.id === activeBand) || BANDS[0];
  }

  /* ========================================================================
     1. +48 NEW BAND-ISOLATED PHRASES (12 × 4 BANDS — NO DUPLICATES)
     ======================================================================== */
  const V76_VOCAB = [
    // --- BAND 0–3.5 (12 phrases) ---
    { bandGroup: '0-3.5', band: '3.0', topic: 'Daily Life', word: 'wake up early', ipa: '/weɪk ʌp ˈɜː.li/', meaning: 'thức dậy sớm mỗi sáng', ex: 'I wake up early to drink warm water and stretch.', exVi: 'Tôi dậy sớm uống nước ấm và giãn cơ.', tip: 'Ghép với "at 6 a.m." hoặc "every morning".' },
    { bandGroup: '0-3.5', band: '3.0', topic: 'Daily Life', word: 'take a short break', ipa: '/teɪk ə ʃɔːt breɪk/', meaning: 'nghỉ giải lao một lát ngắn', ex: 'Let us take a short break after studying for thirty minutes.', exVi: 'Hãy nghỉ giải lao một lát sau khi học 30 phút.', tip: 'Dùng "TAKE a break", không dùng "do a break".' },
    { bandGroup: '0-3.5', band: '3.0', topic: 'Daily Life', word: 'go for a walk', ipa: '/ɡəʊ fɔːr ə wɔːk/', meaning: 'đi dạo thư giãn ngoài trời', ex: 'My parents go for a walk in the park every evening.', exVi: 'Bố mẹ tôi đi dạo công viên mỗi buổi tối.', tip: 'Cụm cực dễ ghi điểm Speaking Part 1.' },
    { bandGroup: '0-3.5', band: '3.0', topic: 'Study', word: 'take simple notes', ipa: '/teɪk ˈsɪm.pəl nəʊts/', meaning: 'ghi chép những ý đơn giản', ex: 'I take simple notes in a small blue notebook.', exVi: 'Tôi ghi chú ngắn gọn vào cuốn sổ xanh nhỏ.', tip: 'Dùng "TAKE notes", không dùng "write notes".' },
    { bandGroup: '0-3.5', band: '3.5', topic: 'Study', word: 'ask for help', ipa: '/ɑːsk fɔː help/', meaning: 'nhờ người khác giúp đỡ', ex: 'Do not be shy to ask for help when you feel stuck.', exVi: 'Đừng ngại nhờ giúp đỡ khi bạn thấy bí.', tip: 'Cấu trúc: ask someone FOR help.' },
    { bandGroup: '0-3.5', band: '3.0', topic: 'Home', word: 'clean up my room', ipa: '/kliːn ʌp maɪ ruːm/', meaning: 'dọn dẹp gọn gàng phòng của mình', ex: 'Every Sunday morning I clean up my room and wash clothes.', exVi: 'Mỗi sáng Chủ nhật tôi dọn phòng và giặt đồ.', tip: 'Cụm đời thường dùng rất tự nhiên khi nói về cuối tuần.' },
    { bandGroup: '0-3.5', band: '3.5', topic: 'Food', word: 'cook a quick meal', ipa: '/kʊk ə kwɪk miːl/', meaning: 'nấu một bữa ăn nhanh gọn', ex: 'I can cook a quick meal with eggs and fresh vegetables.', exVi: 'Tôi có thể nấu bữa nhanh với trứng và rau tươi.', tip: 'Dùng cho Speaking Part 1 chủ đề Cooking.' },
    { bandGroup: '0-3.5', band: '3.5', topic: 'Time', word: 'spend time with family', ipa: '/spend taɪm wɪð ˈfæm.əl.i/', meaning: 'dành thời gian bên gia đình', ex: 'On weekends I love to spend time with my family.', exVi: 'Cuối tuần tôi thích dành thời gian bên gia đình.', tip: 'Cụm nền tảng bắt buộc thuộc cho người mới.' },
    { bandGroup: '0-3.5', band: '3.5', topic: 'Travel', word: 'miss the morning bus', ipa: '/mɪs ðə ˈmɔː.nɪŋ bʌs/', meaning: 'bị lỡ chuyến xe buýt buổi sáng', ex: 'I woke up late and almost missed the morning bus.', exVi: 'Tôi dậy trễ và suýt lỡ chuyến xe buýt sáng.', tip: 'Động từ "miss" = bỏ lỡ (bus/train/flight).' },
    { bandGroup: '0-3.5', band: '3.5', topic: 'Health', word: 'get enough sleep', ipa: '/ɡet ɪˈnʌf sliːp/', meaning: 'ngủ đủ giấc mỗi đêm', ex: 'Students need to get enough sleep to focus well in class.', exVi: 'Học sinh cần ngủ đủ giấc để tập trung trên lớp.', tip: 'Tránh dịch thô "sleep enough time" — dùng cụm này!' },
    { bandGroup: '0-3.5', band: '3.5', topic: 'Shopping', word: 'save some pocket money', ipa: '/seɪv sʌm ˈpɒk.ɪt ˈmʌn.i/', meaning: 'tiết kiệm một ít tiền tiêu vặt', ex: 'I save some pocket money each week to buy new books.', exVi: 'Tôi tiết kiệm ít tiền tiêu vặt mỗi tuần để mua sách mới.', tip: 'Collocation chuẩn: save money / spend money ON.' },
    { bandGroup: '0-3.5', band: '3.5', topic: 'Hobbies', word: 'listen to soft music', ipa: '/ˈlɪs.ən tuː sɒft ˈmjuː.zɪk/', meaning: 'nghe nhạc nhẹ nhàng thư giãn', ex: 'I listen to soft music before going to bed at night.', exVi: 'Tôi nghe nhạc nhẹ trước khi đi ngủ vào ban đêm.', tip: 'Luôn có giới từ "TO" sau động từ listen!' },

    // --- BAND 4.0–5.0 (12 phrases) ---
    { bandGroup: '4.0-5.0', band: '4.5', topic: 'Study', word: 'build a daily habit', ipa: '/bɪld ə ˈdeɪ.li ˈhæb.ɪt/', meaning: 'xây dựng một thói quen hằng ngày', ex: 'It takes patience to build a daily habit of reading English.', exVi: 'Cần kiên nhẫn để xây thói quen đọc tiếng Anh mỗi ngày.', tip: 'Thay cho "make a habit everyday".' },
    { bandGroup: '4.0-5.0', band: '4.5', topic: 'Work', word: 'earn a steady income', ipa: '/ɜːn ə ˈsted.i ˈɪŋ.kʌm/', meaning: 'kiếm được nguồn thu nhập ổn định', ex: 'Good skills help young people earn a steady income earlier.', exVi: 'Kỹ năng tốt giúp người trẻ có thu nhập ổn định sớm hơn.', tip: 'Luôn dùng "EARN income/salary", không dùng "take money".' },
    { bandGroup: '4.0-5.0', band: '4.5', topic: 'Health', word: 'stay active outdoors', ipa: '/steɪ ˈæk.tɪv ˌaʊtˈdɔːz/', meaning: 'duy trì vận động năng nổ ngoài trời', ex: 'Cycling helps children stay active outdoors after school hours.', exVi: 'Đạp xe giúp trẻ năng động ngoài trời sau giờ học.', tip: 'Thay cho "play outside" để lên Band 5.0.' },
    { bandGroup: '4.0-5.0', band: '5.0', topic: 'Technology', word: 'keep in touch online', ipa: '/kiːp ɪn tʌtʃ ˌɒnˈlaɪn/', meaning: 'giữ liên lạc thường xuyên qua mạng', ex: 'Video calls make it easy to keep in touch online with relatives.', exVi: 'Gọi video giúp dễ giữ liên lạc với người thân ở xa.', tip: 'Cụm cực hay cho Speaking Part 1 chủ đề Phone/Apps.' },
    { bandGroup: '4.0-5.0', band: '5.0', topic: 'Travel', word: 'book tickets in advance', ipa: '/bʊk ˈtɪk.ɪts ɪn ədˈvɑːns/', meaning: 'đặt vé trước để tiết kiệm chi phí', ex: 'Smart travelers book tickets in advance to get lower prices.', exVi: 'Người đi du lịch thông minh đặt vé sớm để có giá rẻ hơn.', tip: 'Lưu ý cụm cố định: "IN advance" = trước thời điểm.' },
    { bandGroup: '4.0-5.0', band: '4.5', topic: 'Environment', word: 'recycle plastic bottles', ipa: '/ˌriːˈsaɪ.kəl ˈplæs.tɪk ˈbɒt.əlz/', meaning: 'tái chế các chai nhựa đã qua sử dụng', ex: 'Our neighborhood collects and recycles plastic bottles every Friday.', exVi: 'Khu phố tôi thu gom và tái chế chai nhựa mỗi thứ Sáu.', tip: 'Ý tưởng dễ dùng nhất cho đề Environment Band 5.0.' },
    { bandGroup: '4.0-5.0', band: '5.0', topic: 'Society', word: 'make new friends easily', ipa: '/meɪk njuː frendz ˈiː.zə.li/', meaning: 'kết thêm nhiều bạn mới dễ dàng', ex: 'Joining a sports club helps shy students make new friends easily.', exVi: 'Tham gia câu lạc bộ thể thao giúp học sinh nhút nhát kết bạn dễ hơn.', tip: 'Dùng "MAKE friends", không dùng "find friends".' },
    { bandGroup: '4.0-5.0', band: '5.0', topic: 'Education', word: 'focus without distractions', ipa: '/ˈfəʊ.kəs wɪˈðaʊt dɪˈstræk.ʃənz/', meaning: 'tập trung học mà không bị xao nhãng', ex: 'Turning off notifications lets me focus without distractions.', exVi: 'Tắt thông báo giúp tôi tập trung không bị phân tâm.', tip: 'Cụm chuẩn nối từ 4.5 lên 5.5!' },
    { bandGroup: '4.0-5.0', band: '5.0', topic: 'Daily Life', word: 'manage time wisely', ipa: '/ˈmæn.ɪdʒ taɪm ˈwaɪz.li/', meaning: 'quản lý thời gian một cách khôn ngoan', ex: 'A clear to-do list helps busy learners manage time wisely.', exVi: 'Danh sách việc rõ ràng giúp người học bận rộn quản lý thời gian tốt.', tip: 'Collocation ăn điểm cho cả Speaking & Writing.' },
    { bandGroup: '4.0-5.0', band: '4.5', topic: 'Shopping', word: 'compare prices carefully', ipa: '/kəmˈpeər ˈpraɪ.sɪz ˈkeə.fəl.i/', meaning: 'so sánh giá cả cẩn thận trước khi mua', ex: 'My mother always compares prices carefully before buying appliances.', exVi: 'Mẹ tôi luôn so sánh giá kỹ càng trước khi mua đồ điện.', tip: 'Từ vựng đời thường rất hay gặp ở Listening Part 1.' },
    { bandGroup: '4.0-5.0', band: '5.0', topic: 'City', word: 'avoid heavy traffic', ipa: '/əˈvɔɪd ˈhev.i ˈtræf.ɪk/', meaning: 'tránh khung giờ kẹt xe đông đúc', ex: 'Leaving twenty minutes early helps commuters avoid heavy traffic.', exVi: 'Đi sớm 20 phút giúp người đi làm tránh kẹt xe nặng.', tip: 'Dùng tính từ "HEAVY traffic", không dùng "big traffic".' },
    { bandGroup: '4.0-5.0', band: '5.0', topic: 'Culture', word: 'celebrate local festivals', ipa: '/ˈsel.ɪ.breɪt ˈləʊ.kəl ˈfes.tɪ.vəlz/', meaning: 'tổ chức và đón mừng lễ hội địa phương', ex: 'Families gather to celebrate local festivals with traditional food.', exVi: 'Các gia đình quây quần đón lễ hội địa phương với món truyền thống.', tip: 'Dùng "celebrate" thay cho "do/have a festival".' },

    // --- BAND 5.5–6.5 (12 phrases) ---
    { bandGroup: '5.5-6.5', band: '6.0', topic: 'Education', word: 'develop critical thinking', ipa: '/dɪˈvel.əp ˈkrɪt.ɪ.kəl ˈθɪŋ.kɪŋ/', meaning: 'phát triển tư duy phản biện sắc bén', ex: 'Open class debates help teenagers develop critical thinking early.', exVi: 'Tranh luận cởi mở trên lớp giúp thanh thiếu niên rèn tư duy phản biện sớm.', tip: 'Cụm xương sống Band 6.5 cho mọi đề Education.' },
    { bandGroup: '5.5-6.5', band: '6.0', topic: 'Technology', word: 'rely heavily on apps', ipa: '/rɪˈlaɪ ˈhev.ə.li ɒn æps/', meaning: 'phụ thuộc khá nhiều vào các ứng dụng', ex: 'Modern commuters rely heavily on navigation and banking apps.', exVi: 'Người đi làm hiện đại phụ thuộc nhiều vào ứng dụng bản đồ và ngân hàng.', tip: 'Cấu trúc ăn điểm: rely HEAVILY on + danh từ.' },
    { bandGroup: '5.5-6.5', band: '6.5', topic: 'Work', word: 'gain valuable experience', ipa: '/ɡeɪn ˈvæl.jə.bəl ɪkˈspɪə.ri.əns/', meaning: 'tích lũy được kinh nghiệm quý báu', ex: 'Part-time internships allow students to gain valuable experience.', exVi: 'Thực tập bán thời gian giúp sinh viên tích lũy kinh nghiệm quý giá.', tip: 'Lưu ý "experience" nghĩa kinh nghiệm không đếm được (không thêm -s).' },
    { bandGroup: '5.5-6.5', band: '6.0', topic: 'Health', word: 'prevent common illnesses', ipa: '/prɪˈvent ˈkɒm.ən ˈɪl.nə.sɪz/', meaning: 'phòng ngừa các căn bệnh thường gặp', ex: 'Clean drinking water and handwashing prevent many common illnesses.', exVi: 'Nước uống sạch và rửa tay phòng ngừa nhiều bệnh thông thường.', tip: 'Dùng mượt ở Task 2 Health & Government.' },
    { bandGroup: '5.5-6.5', band: '6.5', topic: 'Environment', word: 'cut down on emissions', ipa: '/kʌt daʊn ɒn ɪˈmɪʃ.ənz/', meaning: 'cắt giảm lượng khí thải ra môi trường', ex: 'Electric buses significantly cut down on urban carbon emissions.', exVi: 'Xe buýt điện cắt giảm đáng kể khí thải carbon đô thị.', tip: 'Phrasal verb tự nhiên nâng cấp từ "reduce smoke".' },
    { bandGroup: '5.5-6.5', band: '6.0', topic: 'Society', word: 'boost social interaction', ipa: '/buːst ˈsəʊ.ʃəl ˌɪn.təˈræk.ʃən/', meaning: 'tăng cường sự giao tiếp tương tác xã hội', ex: 'Public libraries and parks boost healthy social interaction.', exVi: 'Thư viện và công viên giúp tăng tương tác xã hội lành mạnh.', tip: 'Động từ mạnh "boost" ăn điểm hơn "increase".' },
    { bandGroup: '5.5-6.5', band: '6.5', topic: 'Media', word: 'raise public awareness', ipa: '/reɪz ˈpʌb.lɪk əˈweə.nəs/', meaning: 'nâng cao nhận thức của cộng đồng', ex: 'Short documentaries effectively raise public awareness about plastic waste.', exVi: 'Phim tài liệu ngắn nâng cao hiệu quả nhận thức về rác nhựa.', tip: 'Cụm giải pháp “vạn năng” cho Writing Task 2!' },
    { bandGroup: '5.5-6.5', band: '6.5', topic: 'Speaking', word: 'express opinions clearly', ipa: '/ɪkˈspres əˈpɪn.jənz ˈklɪə.li/', meaning: 'bày tỏ quan điểm cá nhân một cách rõ ràng', ex: 'Regular speaking drills help learners express opinions clearly under pressure.', exVi: 'Luyện nói đều đặn giúp người học nêu ý kiến rõ ràng dưới áp lực.', tip: 'Ghép đẹp: express opinions / views / feelings.' },
    { bandGroup: '5.5-6.5', band: '6.0', topic: 'City', word: 'upgrade public facilities', ipa: '/ʌpˈɡreɪd ˈpʌb.lɪk fəˈsɪl.ə.tiz/', meaning: 'nâng cấp các cơ sở tiện ích công cộng', ex: 'City councils should upgrade public facilities like clinics and libraries.', exVi: 'Hội đồng thành phố nên nâng cấp tiện ích công như trạm y tế và thư viện.', tip: 'Thay thế Band 6.5 cho "make public places better".' },
    { bandGroup: '5.5-6.5', band: '6.5', topic: 'Finance', word: 'cover living expenses', ipa: '/ˈkʌv.ər ˈlɪv.ɪŋ ɪkˈspen.sɪz/', meaning: 'trang trải các chi phí sinh hoạt hằng ngày', ex: 'Scholarships help rural students cover essential living expenses.', exVi: 'Học bổng giúp sinh viên vùng quê trang trải chi phí sinh hoạt thiết yếu.', tip: 'Dùng "COVER expenses", không dùng "pay living life".' },
    { bandGroup: '5.5-6.5', band: '6.0', topic: 'Travel', word: 'experience local culture', ipa: '/ɪkˈspɪə.ri.əns ˈləʊ.kəl ˈkʌl.tʃər/', meaning: 'trải nghiệm trực tiếp nét văn hóa bản địa', ex: 'Staying with host families lets visitors experience local culture firsthand.', exVi: 'Ở cùng nhà dân giúp du khách trải nghiệm văn hóa địa phương tận nơi.', tip: 'Thêm phó từ "firsthand" ở cuối để đẩy lên Band 7.0.' },
    { bandGroup: '5.5-6.5', band: '6.5', topic: 'Growth', word: 'overcome initial obstacles', ipa: '/ˌəʊ.vəˈkʌm ɪˈnɪʃ.əl ˈɒb.stə.kəlz/', meaning: 'vượt qua những trở ngại khó khăn ban đầu', ex: 'Daily feedback helps beginners overcome initial obstacles with confidence.', exVi: 'Góp ý hằng ngày giúp người mới vượt qua trở ngại ban đầu đầy tự tin.', tip: 'Collocation chuẩn: overcome challenges / obstacles / fears.' },

    // --- BAND 7.0–8.0+ (12 phrases) ---
    { bandGroup: '7.0-8.0', band: '7.5', topic: 'Economy', word: 'spur sustainable growth', ipa: '/spɜːr səˈsteɪ.nə.bəl ɡrəʊθ/', meaning: 'thúc đẩy tăng trưởng bền vững lâu dài', ex: 'Targeted green subsidies can spur sustainable growth across rural provinces.', exVi: 'Trợ cấp xanh đúng trọng tâm thúc đẩy tăng trưởng bền vững ở vùng quê.', tip: 'Động từ C1 "spur" cực sáng trong Writing Task 2.' },
    { bandGroup: '7.0-8.0', band: '8.0', topic: 'Education', word: 'cultivate intellectual curiosity', ipa: '/ˈkʌl.tɪ.veɪt ˌɪn.təlˈek.tʃu.əl ˌkjʊə.riˈɒs.ə.ti/', meaning: 'nuôi dưỡng trí tò mò khám phá tri thức', ex: 'Great teachers cultivate intellectual curiosity rather than rote memorization.', exVi: 'Giáo viên giỏi nuôi dưỡng sự ham tìm hiểu thay vì bắt học vẹt.', tip: 'Cụm tủ Band 8.0 Ngọc Bách cho đề Teaching Philosophy.' },
    { bandGroup: '7.0-8.0', band: '7.5', topic: 'Environment', word: 'mitigate adverse impacts', ipa: '/ˈmɪt.ɪ.ɡeɪt ˈæd.vɜːs ˈɪm.pækts/', meaning: 'giảm thiểu các tác động tiêu cực bất lợi', ex: 'Coastal mangroves effectively mitigate the adverse impacts of rising tides.', exVi: 'Rừng ngập mặn ven biển giảm thiểu hiệu quả tác hại của thủy triều dâng.', tip: 'Thay thế Band 8.0+ cho "reduce bad effects".' },
    { bandGroup: '7.0-8.0', band: '7.5', topic: 'Government', word: 'exercise fiscal discipline', ipa: '/ˈek.sə.saɪz ˈfɪs.kəl ˈdɪs.ə.plɪn/', meaning: 'thực thi kỷ luật quản lý ngân sách chặt chẽ', ex: 'Public agencies must exercise fiscal discipline to avoid wasteful spending.', exVi: 'Cơ quan công phải siết kỷ luật tài khóa để tránh chi tiêu lãng phí.', tip: 'Cụm C1–C2 cực chất cho đề Government Budget.' },
    { bandGroup: '7.0-8.0', band: '8.0', topic: 'Technology', word: 'pose ethical dilemmas', ipa: '/pəʊz ˈeθ.ɪ.kəl dɪˈlem.əz/', meaning: 'đặt ra những tình huống tiến thoái lưỡng nan về đạo đức', ex: 'Autonomous decision systems increasingly pose complex ethical dilemmas.', exVi: 'Hệ thống tự quyết ngày càng đặt ra nhiều bài toán đạo đức phức tạp.', tip: 'Từ khóa đắt giá nhất 2026–2027 cho đề AI & Biotech.' },
    { bandGroup: '7.0-8.0', band: '7.5', topic: 'Society', word: 'erode social cohesion', ipa: '/ɪˈrəʊd ˈsəʊ.ʃəl kəʊˈhiː.ʒən/', meaning: 'làm xói mòn sự gắn kết bền chặt trong xã hội', ex: 'Extreme online polarization can gradually erode local social cohesion.', exVi: 'Phân cực cực đoan trên mạng dần làm xói mòn sự gắn kết xã hội.', tip: 'Động từ ẩn dụ "erode" ghi điểm rất cao Lexical Resource.' },
    { bandGroup: '7.0-8.0', band: '8.0', topic: 'Work', word: 'exacerbate talent shortages', ipa: '/ɪɡˈzæs.ə.beɪt ˈtæl.ənt ˈʃɔː.tɪ.dʒɪz/', meaning: 'làm trầm trọng thêm tình trạng thiếu hụt nhân tài', ex: 'Low rural wages exacerbate chronic talent shortages in regional hospitals.', exVi: 'Lương vùng quê thấp làm nặng thêm tình trạng thiếu bác sĩ giỏi.', tip: 'Dùng "exacerbate" thay cho "make worse" → bật lên 8.0!' },
    { bandGroup: '7.0-8.0', band: '7.5', topic: 'Law', word: 'ensure equitable enforcement', ipa: '/ɪnˈʃʊər ˈek.wɪ.tə.bəl ɪnˈfɔːs.mənt/', meaning: 'đảm bảo việc thực thi pháp luật công bằng minh bạch', ex: 'Independent courts help ensure equitable enforcement of environmental rules.', exVi: 'Tòa án độc lập giúp bảo đảm luật môi trường được thực thi công bằng.', tip: 'Cụm C1 chuẩn văn phong chính sách & pháp luật.' },
    { bandGroup: '7.0-8.0', band: '8.0', topic: 'Health', word: 'alleviate chronic pressure', ipa: '/əˈliː.vi.eɪt ˈkrɒn.ɪk ˈpreʃ.ər/', meaning: 'xoa dịu, giảm bớt áp lực căng thẳng kéo dài', ex: 'Preventive clinics alleviate chronic pressure on overcrowded urban hospitals.', exVi: 'Phòng khám dự phòng giảm áp lực kéo dài cho bệnh viện tuyến trên.', tip: 'Collocation chuẩn: alleviate poverty / suffering / pressure.' },
    { bandGroup: '7.0-8.0', band: '7.5', topic: 'Media', word: 'scrutinize credible sources', ipa: '/ˈskruː.tɪ.naɪz ˈkred.ə.bəl ˈsɔː.sɪz/', meaning: 'kiểm chứng kỹ lưỡng độ tin cậy của nguồn tin', ex: 'Media literacy teaches teenagers to scrutinize credible sources online.', exVi: 'Giáo dục truyền thông dạy người trẻ kiểm chứng kỹ nguồn tin trên mạng.', tip: 'Cụm chuẩn Band 8.0 cho đề Fake News & Journalism.' },
    { bandGroup: '7.0-8.0', band: '8.0', topic: 'Speaking', word: 'strike a resonant chord', ipa: '/straɪk ə ˈrez.ən.ənt kɔːd/', meaning: 'chạm đúng cảm xúc sâu sắc của người nghe', ex: 'That documentary struck a resonant chord with millions of working parents.', exVi: 'Bộ phim tài liệu đó chạm đúng cảm xúc của hàng triệu phụ huynh đi làm.', tip: 'Idiom tinh tế ăn trọn điểm Speaking Part 2 (Film/Book/Song).' },
    { bandGroup: '7.0-8.0', band: '8.0', topic: 'Academic', word: 'yield tangible dividends', ipa: '/jiːld ˈtæn.dʒə.bəl ˈdɪv.ɪ.dendz/', meaning: 'mang lại những thành quả thiết thực nhìn thấy được', ex: 'Early childhood investment consistently yields tangible social dividends.', exVi: 'Đầu tư cho giáo dục mầm non luôn mang lại thành quả xã hội rõ rệt.', tip: 'Cụm chốt kết bài Task 2 đẳng cấp Band 8.0–8.5.' }
  ];

  function injectV76Vocab() {
    const pool = (typeof BASE_VOCAB !== 'undefined' && Array.isArray(BASE_VOCAB))
      ? BASE_VOCAB
      : (Array.isArray(window.BASE_VOCAB) ? window.BASE_VOCAB : null);
    if (!pool) return;
    window.BASE_VOCAB = pool;
    const seen = new Set(pool.map((x) => norm(x.word)));
    V76_VOCAB.forEach((it, idx) => {
      const k = norm(it.word);
      // Guarantee phrase clusters never duplicate existing single words or phrases
      if (!it.word.includes(' ') || seen.has(k)) return;
      seen.add(k);
      pool.push({
        id: `v76_${idx + 1}`,
        word: it.word,
        ipa: it.ipa,
        pos: 'colloc',
        band: it.band,
        topic: it.topic,
        reg: it.bandGroup === '7.0-8.0' ? 'academic' : 'spoken',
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
     2. LISTENING & READING EXAM TASKS (1 PER BAND)
     ======================================================================== */
  const LISTEN_TASKS = {
    '0-3.5': {
      title: 'Form Completion · Đăng ký thẻ thư viện',
      script: 'Hello, welcome to Central Library. My name is Anna Brown, spelled B-R-O-W-N. My phone number is 0782 415 609. I would like to borrow history books on Saturdays.',
      q: 'Điền họ (Surname) của người đăng ký:',
      ans: ['brown'],
      explain: 'Người nói đánh vần rõ ràng từng chữ cái B-R-O-W-N ngay sau "Anna Brown".'
    },
    '4.0-5.0': {
      title: 'Short Answer · Lịch trình chuyến đi dã ngoại',
      script: 'Attention students. The bus leaves the school gate at 7:45 a.m. Please bring lunch and a bottle of water. We expect to return by 4:30 p.m., not 5 o’clock as printed earlier.',
      q: 'Xe buýt dự kiến quay về trường lúc mấy giờ? (ví dụ: 4:30)',
      ans: ['4:30', '4:30 pm', '4:30 p.m.', '16:30'],
      explain: 'Bẫy đổi giờ kinh điển: tờ giấy cũ ghi 5 giờ nhưng loa thông báo sửa lại là 4:30 chiều.'
    },
    '5.5-6.5': {
      title: 'Multiple Choice + Trap Radar · Học trực tuyến',
      script: 'At first, I thought online courses would save me money. However, the real reason I stayed enrolled was the flexible evening schedule, which let me keep my daytime job.',
      q: 'Lý do THẬT SỰ khiến người nói tiếp tục khóa học trực tuyến là gì?',
      options: ['A. Học phí rẻ hơn', 'B. Lịch học buổi tối linh hoạt', 'C. Bạn bè rủ học chung'],
      correct: 'B',
      explain: 'Bẫy "At first... However": tiết kiệm tiền chỉ là suy nghĩ ban đầu; lý do thật là "flexible evening schedule".'
    },
    '7.0-8.0': {
      title: 'Academic Note Completion · Giao thông đô thị bền vững',
      script: 'Although expanding highways temporarily eases congestion, urban economists warn that it triggers induced demand. Consequently, municipal planners increasingly redirect funding toward rapid rail networks.',
      q: 'Các nhà quy hoạch ngày càng chuyển ngân sách sang hệ thống nào? (2 từ)',
      ans: ['rapid rail'],
      explain: 'Từ nối "Consequently" báo hiệu giải pháp chốt: "redirect funding toward rapid rail networks".'
    }
  };

  const READ_TASKS = {
    '0-3.5': {
      title: 'TRUE / FALSE · Thói quen đọc sách',
      passage: 'Minh reads twenty pages of an English story every night before sleep. ',
      evidence: 'He keeps a small notebook beside his bed to write down three useful words each evening.',
      after: ' On Sunday mornings, he reviews all the words from the week.',
      q: 'Minh writes down ten new words every evening. (TRUE / FALSE / NOT GIVEN)',
      options: ['TRUE', 'FALSE', 'NOT GIVEN'],
      correct: 'FALSE',
      explain: 'Đoạn tô vàng nói rõ Minh chỉ ghi "three useful words" (3 từ), không phải 10 từ.'
    },
    '4.0-5.0': {
      title: 'TRUE / FALSE · Học nhóm',
      passage: 'Studying in a small group can make difficult lessons easier to understand. ',
      evidence: 'When learners explain ideas in their own words, they remember the material much longer than when reading silently.',
      after: ' However, groups larger than five people often lose focus quickly.',
      q: 'Explaining ideas aloud helps learners retain information longer than silent reading.',
      options: ['TRUE', 'FALSE', 'NOT GIVEN'],
      correct: 'TRUE',
      explain: 'Khớp hoàn toàn ý trong câu tô vàng: "remember the material much longer than when reading silently".'
    },
    '5.5-6.5': {
      title: 'TFNG + Paraphrase · Năng lượng sạch',
      passage: 'Solar panel prices have fallen dramatically over the past decade due to manufacturing improvements. ',
      evidence: 'Despite this sharp drop in cost, rural households still hesitate to install panels because battery storage remains relatively expensive.',
      after: ' Local governments are now testing shared community batteries.',
      q: 'The main barrier preventing rural families from adopting solar power today is the cost of the solar panels themselves.',
      options: ['TRUE', 'FALSE', 'NOT GIVEN'],
      correct: 'FALSE',
      explain: 'Câu tô vàng chỉ ra rào cản thật là "battery storage remains relatively expensive" (pin lưu trữ đắt), không phải tấm pin.'
    },
    '7.0-8.0': {
      title: 'Academic TFNG · Đô thị xanh',
      passage: 'Critics argue that vertical forests in high-rise towers are purely aesthetic luxuries. ',
      evidence: 'Nevertheless, longitudinal monitoring shows these planted façades measurably lower indoor cooling demand during peak summer heatwaves.',
      after: ' Still, maintenance costs require transparent long-term planning.',
      q: 'Empirical tracking indicates that vertical greenery has a measurable effect on energy needed to cool buildings in summer.',
      options: ['TRUE', 'FALSE', 'NOT GIVEN'],
      correct: 'TRUE',
      explain: '"longitudinal monitoring" ≈ "Empirical tracking"; "measurably lower indoor cooling demand" ≈ "measurable effect on energy needed to cool buildings".'
    }
  };

  /* ========================================================================
     3. ULTRA-CLEAR GRAMMAR STUDIO (2 BITE-SIZED LESSONS PER BAND)
     ======================================================================== */
  const GRAMMAR_PACK = {
    '0-3.5': [
      {
        title: 'Bài 1: Hiện tại đơn — Nói chuyện hằng ngày',
        rule: 'Nói thói quen lặp lại mỗi ngày. Với He / She / It nhớ thêm -s / -es vào sau động từ.',
        ex: 'She walks to school every morning.',
        exVi: 'Cô ấy đi bộ đến trường mỗi sáng.',
        q: 'Chọn câu đúng:',
        opts: ['He play football every day.', 'He plays football every day.'],
        ok: 1,
        why: 'Chủ ngữ "He" (1 người) ở hiện tại đơn phải thêm "-s" → plays.'
      },
      {
        title: 'Bài 2: Quá khứ đơn — Chuyện đã xong rồi',
        rule: 'Hành động xảy ra hôm qua / tuần trước → động từ chuyển về quá khứ (V-ed hoặc V2).',
        ex: 'I watched a funny movie yesterday.',
        exVi: 'Hôm qua tôi đã xem một bộ phim vui.',
        q: 'Chọn câu đúng:',
        opts: ['They went to Da Nang last week.', 'They go to Da Nang last week.'],
        ok: 0,
        why: 'Có dấu hiệu "last week" (tuần trước) → dùng quá khứ "went".'
      }
    ],
    '4.0-5.0': [
      {
        title: 'Bài 1: Nối câu mượt bằng "because" và "so"',
        rule: 'Đừng viết câu quá ngắn cụt lủn. Nêu lý do dùng "because"; nêu kết quả dùng "so" (không dùng cả hai cùng 1 câu!).',
        ex: 'I slept early because I felt tired.',
        exVi: 'Tôi đi ngủ sớm vì tôi thấy mệt.',
        q: 'Chọn câu đúng ngữ pháp:',
        opts: ['Because it rained, so we stayed home.', 'Because it rained, we stayed home.'],
        ok: 1,
        why: 'Tiếng Anh KHÔNG dùng cả "Because" lẫn "so" chung một câu như tiếng Việt.'
      },
      {
        title: 'Bài 2: So sánh hơn dễ nhớ',
        rule: 'Tính từ ngắn (1 âm tiết) thêm "-er + than". Tính từ dài dùng "more + adj + than".',
        ex: 'Reading at home is more relaxing than studying in a noisy café.',
        exVi: 'Đọc sách ở nhà thư giãn hơn học trong quán cà phê ồn ào.',
        q: 'Chọn câu đúng:',
        opts: ['The subway is faster than the bus.', 'The subway is more fast than the bus.'],
        ok: 0,
        why: '"fast" là tính từ ngắn (1 âm tiết) → thêm "-er" thành "faster".'
      }
    ],
    '5.5-6.5': [
      {
        title: 'Bài 1: Mệnh đề tương phản "Although / While"',
        rule: 'Giúp câu lên ngay Band 6.5 nhờ diễn đạt 2 ý trái chiều trong cùng 1 câu phức gọn gàng.',
        ex: 'Although online learning is convenient, it requires strong self-discipline.',
        exVi: 'Dù học online tiện lợi, nó đòi hỏi tính tự kỷ luật cao.',
        q: 'Chọn câu đúng:',
        opts: ['Although it was expensive, but I bought it.', 'Although it was expensive, I bought it.'],
        ok: 1,
        why: 'Đã có "Although" thì KHÔNG thêm "but" ở vế sau.'
      },
      {
        title: 'Bài 2: Mệnh đề quan hệ rút gọn ý lặp',
        rule: 'Dùng "who" cho người, "which" cho vật để gộp 2 câu ngắn thành 1 câu học thuật mượt.',
        ex: 'Students who review notes daily usually feel calmer before exams.',
        exVi: 'Học sinh ôn ghi chép mỗi ngày thường bình tĩnh hơn trước kỳ thi.',
        q: 'Chọn đại từ đúng:',
        opts: ['The app which I use daily helps me speak better.', 'The app who I use daily helps me speak better.'],
        ok: 0,
        why: '"The app" là sự vật → dùng "which", không dùng "who".'
      }
    ],
    '7.0-8.0': [
      {
        title: 'Bài 1: Nhượng bộ học thuật "Despite + N/V-ing"',
        rule: 'Sau "Despite / In spite of" CHỈ đi với danh từ hoặc V-ing (không đi trực tiếp với S + V).',
        ex: 'Despite rising tuition fees, demand for university degrees remains strong.',
        exVi: 'Bất chấp học phí tăng, nhu cầu bằng đại học vẫn rất cao.',
        q: 'Chọn câu chuẩn Band 8.0:',
        opts: ['Despite the weather was harsh, we hiked on.', 'Despite the harsh weather, we hiked on.'],
        ok: 1,
        why: 'Sau "Despite" phải là cụm danh từ "the harsh weather", không phải mệnh đề S+V.'
      },
      {
        title: 'Bài 2: Đảo ngữ nhấn mạnh "Not only... but also..."',
        rule: 'Khi đưa "Not only" lên đầu câu, nhớ đảo trợ động từ (does/can/is) ra trước chủ ngữ.',
        ex: 'Not only does cycling save money, but it also improves mental well-being.',
        exVi: 'Đạp xe không chỉ tiết kiệm tiền mà còn cải thiện sức khỏe tinh thần.',
        q: 'Chọn câu chuẩn:',
        opts: ['Not only does it cut waste, but it also lowers costs.', 'Not only it cuts waste, but it also lowers costs.'],
        ok: 0,
        why: 'Đầu câu có "Not only" bắt buộc đảo trợ động từ "does" lên trước "it".'
      }
    ]
  };

  /* ========================================================================
     4. WRITING DEEP ERROR CLINIC (1 PER BAND · NON-OVERLAPPING TOP FIX)
     ======================================================================== */
  const WRITE_CLINIC = {
    '0-3.5': {
      title: 'Clinic 0–3.5 · Miêu tả thói quen học tiếng Anh',
      errHtml: `Every day I <span class="v76-err">wake early<span class="v76-err-fix">wake up early</span></span> and I <span class="v76-err">go to<span class="v76-err-fix">listen to</span></span> music English. Because I <span class="v76-err">want learn<span class="v76-err-fix">want to learn</span></span> fast, <span class="v76-err">so I<span class="v76-err-fix">I</span></span> study ten words.`,
      upgraded: [
        { t: 'Every morning, I ' },
        { t: 'get up early', old: 'wake early', why: 'Cụm đúng phải là "wake up early" hoặc tự nhiên hơn trong văn viết là "get up early".' },
        { t: ' and ' },
        { t: 'listen to English songs', old: 'go to music English', why: 'Động từ nghe nhạc là "listen to", tính từ "English" đứng trước "songs".' },
        { t: '. Because I ' },
        { t: 'want to improve quickly', old: 'want learn fast', why: 'Cấu trúc "want TO + V" và dùng trạng từ "quickly" thay cho "fast".' },
        { t: ', ' },
        { t: 'I review', old: 'so I study', why: 'Bỏ "so" khi đầu câu đã có "Because".' },
        { t: ' ten practical words.' }
      ]
    },
    '4.0-5.0': {
      title: 'Clinic 4.0–5.0 · Lợi ích của đọc sách giấy',
      errHtml: `In my opinion, reading books <span class="v76-err">are<span class="v76-err-fix">is</span></span> very good. It helps students <span class="v76-err">open mind<span class="v76-err-fix">broaden minds</span></span> and <span class="v76-err">make less stress<span class="v76-err-fix">reduce stress</span></span> after school.`,
      upgraded: [
        { t: 'In my view, reading books ' },
        { t: 'is highly beneficial', old: 'are very good', why: 'Danh động từ "reading" số ít → dùng "is"; "beneficial" sang hơn "very good".' },
        { t: '. It helps students ' },
        { t: 'broaden their horizons', old: 'open mind', why: 'Collocation chuẩn Band 7.0+ thay cho dịch thô "open mind".' },
        { t: ' and ' },
        { t: 'relieve daily stress', old: 'make less stress', why: 'Luôn dùng "relieve/reduce stress", không dùng "make less stress".' },
        { t: ' after school.' }
      ]
    },
    '5.5-6.5': {
      title: 'Clinic 5.5–6.5 · Làm việc từ xa (Remote Work)',
      errHtml: `Many companies let workers <span class="v76-err">work in home<span class="v76-err-fix">work from home</span></span>. This helps them <span class="v76-err">don't waste<span class="v76-err-fix">avoid wasting</span></span> time in <span class="v76-err">big traffic<span class="v76-err-fix">heavy traffic</span></span> and save much money.`,
      upgraded: [
        { t: 'Many companies now allow employees to ' },
        { t: 'work remotely', old: 'work in home', why: 'Giới từ đúng là "work FROM home", nâng cấp học thuật là "work remotely".' },
        { t: '. This enables them to ' },
        { t: 'avoid wasting', old: "don't waste", why: 'Sau "help/enable someone (to)" không dùng trợ động từ phủ định "don\'t".' },
        { t: ' hours in ' },
        { t: 'heavy congestion', old: 'big traffic', why: '"heavy congestion/traffic" là collocation chuẩn; không dùng "big traffic".' },
        { t: ' while lowering commuting costs.' }
      ]
    },
    '7.0-8.0': {
      title: 'Clinic 7.0–8.0+ · Đầu tư giao thông công cộng',
      errHtml: `Governments should <span class="v76-err">put money to<span class="v76-err-fix">invest in</span></span> buses and trains so citizens <span class="v76-err">reduce bad effects<span class="v76-err-fix">mitigate impacts</span></span> on nature <span class="v76-err">very fast<span class="v76-err-fix">substantially</span></span>.`,
      upgraded: [
        { t: 'Governments should ' },
        { t: 'allocate budgetary resources to', old: 'put money to', why: 'Collocation chuẩn Band 8.0+ Ngọc Bách thay cho "put money to".' },
        { t: ' electric transit so urban commuters can ' },
        { t: 'mitigate adverse environmental impacts', old: 'reduce bad effects on nature', why: 'Cụm C1–C2 sắc nét, tăng mạnh điểm Lexical Resource.' },
        { t: ' ' },
        { t: 'substantially over the long term', old: 'very fast', why: 'Trạng từ học thuật "substantially" thay cho văn nói "very fast".' },
        { t: '.' }
      ]
    }
  };

  /* ========================================================================
     5. SPEAKING BAND-LADDER SHADOWING (4.5 → 6.5 → 8.0+)
     ======================================================================== */
  const SPEAK_LADDERS = [
    {
      topic: 'Part 1 · Bạn thích làm gì lúc rảnh?',
      levels: [
        { b: '4.0-5.0', tag: 'Band 4.5', text: 'In my free time, I like to sleep and watch videos on my phone because I am very tired after work.', note: 'Câu đúng ngữ pháp cơ bản nhưng từ vựng đơn giản ("like, very tired").' },
        { b: '5.5-6.5', tag: 'Band 6.5', text: 'Whenever I have spare time, I usually unwind by watching short documentaries, which helps me relax and learn something new.', note: 'Đã nâng cấp "unwind", "spare time", mệnh đề quan hệ "which helps me".' },
        { b: '7.0-8.0', tag: 'Band 8.0+', text: 'To be honest, after a hectic week, I love to put my feet up with a warm cup of tea and recharge my batteries through quiet reading.', note: 'Dùng idiom bản xứ mượt mà ("put my feet up", "recharge my batteries") + nhịp tự nhiên.' }
      ]
    },
    {
      topic: 'Part 1 · Bạn có thích nấu ăn tại nhà không?',
      levels: [
        { b: '4.0-5.0', tag: 'Band 4.5', text: 'Yes, I like cooking because home food is cheap and good for my body.', note: 'Ý rõ ràng nhưng lặp tính từ đơn giản ("good, cheap").' },
        { b: '5.5-6.5', tag: 'Band 6.5', text: 'Yes, I enjoy preparing home-cooked meals since I can control the ingredients and cut down on unhealthy oil.', note: 'Nâng cấp collocation "home-cooked meals", "cut down on".' },
        { b: '7.0-8.0', tag: 'Band 8.0+', text: 'Definitely! Cooking with locally sourced ingredients has really started to grow on me, and nothing beats the mouth-watering aroma of dinner shared with family.', note: 'Kết hợp 3 cụm tủ Ngọc Bách ("locally sourced", "grow on me", "mouth-watering aroma").' }
      ]
    },
    {
      topic: 'Part 3 · Trẻ em có nên học kỹ năng sống ở trường không?',
      levels: [
        { b: '4.0-5.0', tag: 'Band 4.5', text: 'Yes, children should learn life skills because it is important when they grow up.', note: 'Ý hợp lý nhưng thiếu ví dụ và liên kết câu.' },
        { b: '5.5-6.5', tag: 'Band 6.5', text: 'Absolutely. Practical skills such as budgeting and cooking help teenagers become independent and deal with real challenges.', note: 'Có ví dụ cụ thể + cụm "practical skills", "deal with challenges".' },
        { b: '7.0-8.0', tag: 'Band 8.0+', text: 'Admittedly, academic exams matter; however, on balance, integrating practical life skills is vital for delivering a well-rounded education.', note: 'Câu 2 chiều Band 8.0 ("Admittedly... however, on balance") + "well-rounded education".' }
      ]
    }
  ];

  /* ========================================================================
     6. RENDER FUNCTIONS (RE-RENDER ON BAND SWITCH)
     ======================================================================== */
  const renderers = [];

  function setBand(bandId) {
    if (!BANDS.some((b) => b.id === bandId)) return;
    activeBand = bandId;
    try { localStorage.setItem(LS_BAND, bandId); } catch {}
    document.querySelectorAll('.v76-band-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.v76Band === activeBand);
    });
    renderers.forEach((fn) => {
      try { fn(); } catch {}
    });
  }

  function mountGlobalBandBar() {
    if (document.getElementById('v76-band-bar')) return;
    const host = document.querySelector('main') || document.body;
    const bar = document.createElement('div');
    bar.id = 'v76-band-bar';
    bar.innerHTML = `
      <div class="v76-bb-label">🎯 GIÁO TRÌNH TÁCH RIÊNG THEO BAND:</div>
      <div class="v76-bb-pills">
        ${BANDS.map((b) => `
          <button type="button" class="v76-band-pill ${b.id === activeBand ? 'active' : ''}" data-v76-band="${b.id}">${b.label}</button>
        `).join('')}
      </div>
    `;
    bar.querySelectorAll('[data-v76-band]').forEach((btn) => {
      btn.onclick = () => setBand(btn.dataset.v76Band);
    });
    host.insertBefore(bar, host.firstChild);
  }

  function mountBandVocabCard() {
    const tab = document.getElementById('tab-vocab');
    if (!tab || document.getElementById('v76-band-vocab')) return;
    const card = document.createElement('div');
    card.id = 'v76-band-vocab';
    card.className = 'v76-card';

    let reviewOpen = false;
    let reviewIdx = 0;

    const render = () => {
      const meta = currentBandMeta();
      const list = V76_VOCAB.filter((x) => x.bandGroup === activeBand);
      const hardKeys = Object.keys(hardMap).filter((k) => hardMap[k]?.count > 0);
      hardKeys.sort((a, b) => (hardMap[b].count || 0) - (hardMap[a].count || 0));

      let reviewHtml = '';
      if (reviewOpen && hardKeys.length > 0) {
        const curKey = hardKeys[reviewIdx % hardKeys.length];
        const cur = V76_VOCAB.find((x) => norm(x.word) === curKey) || hardMap[curKey];
        if (cur) {
          reviewHtml = `
            <div class="v76-item" style="margin-top:10px;border-color:#d97706">
              <div class="v76-item-top">
                <div>
                  <div style="font-size:11px;font-weight:800;color:#b45309">🔁 ÔN LẠI 5P · ƯU TIÊN TỪ HAY SAI (${(reviewIdx % hardKeys.length) + 1}/${hardKeys.length})</div>
                  <div style="font-size:14px;font-weight:800;margin-top:3px">🇻🇳 ${esc(cur.meaning)}</div>
                  <div style="font-size:12px;color:var(--text-secondary)">Gợi ý: ${cur.word.split(' ').length} từ · Band ${esc(cur.band || activeBand)}</div>
                </div>
                <div class="v76-btns">
                  <button type="button" class="v76-btn pri" id="v76-rv-uk">UK</button>
                  <button type="button" class="v76-btn" id="v76-rv-sl">Chậm</button>
                </div>
              </div>
              <input type="text" class="v76-input" id="v76-rv-in" placeholder="Gõ lại cụm tiếng Anh đúng..." autocomplete="off" />
              <div class="v76-btns">
                <button type="button" class="v76-btn pri" id="v76-rv-chk">Kiểm tra</button>
                <button type="button" class="v76-btn" id="v76-rv-skip">Đã nhớ rõ — Bỏ qua</button>
                <button type="button" class="v76-btn" id="v76-rv-close">Đóng</button>
              </div>
              <div id="v76-rv-fb"></div>
            </div>
          `;
        }
      }

      card.innerHTML = `
        <div class="v76-head">
          <div>
            <span class="v51-j-badge">✨ v76 · TỪ VỰNG &amp; CỤM TỪ RIÊNG BIỆT ${esc(meta.label.toUpperCase())}</span>
            <h3 class="v76-title">Chỉ hiển thị đúng ${list.length} cụm của chặng ${esc(meta.short)} — không bị lẫn từ Band khác</h3>
            <div class="v76-sub">Tất cả là cụm đa từ chuẩn IELTS, đã lọc trùng với từ đơn và hỗ trợ nghe giọng Studio UK/US.</div>
          </div>
          <span class="v65-pill">Band ${esc(meta.short)} · ${list.length} cụm</span>
        </div>

        <div class="v76-review-bar">
          <span>🔁 <strong>Ôn lại 5 phút thông minh:</strong> đang ưu tiên <b>${hardKeys.length}</b> cụm bạn đánh dấu hay sai.</span>
          <div class="v76-btns">
            ${hardKeys.length > 0 ? `<button type="button" class="v76-btn warn active" id="v76-open-rv">Ôn ngay (${hardKeys.length})</button>` : `<span style="font-size:11.5px;color:var(--text-secondary)">Bấm ☆ Hay sai ở thẻ bên dưới để thêm</span>`}
          </div>
        </div>

        ${reviewHtml}

        <div class="v76-grid cols-3">
          ${list.map((it) => {
            const k = norm(it.word);
            const marked = !!(hardMap[k] && hardMap[k].count > 0);
            return `
              <div class="v76-item">
                <div class="v76-item-top">
                  <div style="min-width:0">
                    <div class="v76-en">${esc(it.word)}</div>
                    <div class="v76-ipa">${esc(it.ipa)} · Band ${esc(it.band)}</div>
                  </div>
                  <button type="button" class="v76-btn warn ${marked ? 'active' : ''}" data-v76-hard="${esc(k)}" title="Đánh dấu cụm hay sai để ưu tiên ôn 5 phút">${marked ? '★ Hay sai' : '☆ Hay sai'}</button>
                </div>
                <div style="font-size:13px">🇻🇳 <strong>${esc(it.meaning)}</strong></div>
                <div style="font-size:12.5px;line-height:1.45"><em>“${esc(it.ex)}”</em></div>
                <div style="font-size:12px;color:var(--text-secondary)">↳ ${esc(it.exVi)}</div>
                <div style="font-size:11.5px;color:var(--accent);font-weight:700">💡 ${esc(it.tip)}</div>
                <div class="v76-btns" style="margin-top:auto;padding-top:4px">
                  <button type="button" class="v76-btn pri" data-v76-uk="${esc(it.word)}">UK</button>
                  <button type="button" class="v76-btn" data-v76-us="${esc(it.word)}">US</button>
                  <button type="button" class="v76-btn" data-v76-ex="${esc(it.ex)}">🔊 Câu</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;

      card.querySelectorAll('[data-v76-uk]').forEach((b) => { b.onclick = () => say(b.dataset.v76Uk, 'en-GB', 0.92); });
      card.querySelectorAll('[data-v76-us]').forEach((b) => { b.onclick = () => say(b.dataset.v76Us, 'en-US', 0.92); });
      card.querySelectorAll('[data-v76-ex]').forEach((b) => { b.onclick = () => say(b.dataset.v76Ex, 'en-GB', 0.88); });
      card.querySelectorAll('[data-v76-hard]').forEach((b) => {
        b.onclick = () => {
          const k = b.dataset.v76Hard;
          const found = V76_VOCAB.find((x) => norm(x.word) === k);
          if (hardMap[k] && hardMap[k].count > 0) delete hardMap[k];
          else if (found) hardMap[k] = { word: found.word, meaning: found.meaning, band: found.band, count: 1 };
          saveHard();
          render();
        };
      });

      const openBtn = card.querySelector('#v76-open-rv');
      if (openBtn) openBtn.onclick = () => { reviewOpen = true; reviewIdx = 0; render(); };

      if (reviewOpen && hardKeys.length > 0) {
        const curKey = hardKeys[reviewIdx % hardKeys.length];
        const cur = V76_VOCAB.find((x) => norm(x.word) === curKey) || hardMap[curKey];
        const ukBtn = card.querySelector('#v76-rv-uk');
        const slBtn = card.querySelector('#v76-rv-sl');
        const chkBtn = card.querySelector('#v76-rv-chk');
        const skipBtn = card.querySelector('#v76-rv-skip');
        const closeBtn = card.querySelector('#v76-rv-close');
        const inp = card.querySelector('#v76-rv-in');
        const fb = card.querySelector('#v76-rv-fb');

        if (ukBtn) ukBtn.onclick = () => say(cur.word, 'en-GB', 0.92);
        if (slBtn) slBtn.onclick = () => say(cur.word, 'en-GB', 0.72);
        if (closeBtn) closeBtn.onclick = () => { reviewOpen = false; render(); };
        if (skipBtn) skipBtn.onclick = () => {
          delete hardMap[curKey];
          saveHard();
          render();
        };
        if (chkBtn && inp && fb) {
          const doCheck = () => {
            if (norm(inp.value) === norm(cur.word)) {
              fb.innerHTML = `<div class="v76-fb ok">✅ Chính xác: <b>${esc(cur.word)}</b>! Đã giảm ưu tiên ôn.</div>`;
              delete hardMap[curKey];
              saveHard();
            } else {
              if (hardMap[curKey]) hardMap[curKey].count = (hardMap[curKey].count || 1) + 1;
              saveHard();
              fb.innerHTML = `<div class="v76-fb bad">❌ Chưa khớp. Đáp án đúng: <b>${esc(cur.word)}</b> — thử nghe lại và gõ nhé!</div>`;
            }
          };
          chkBtn.onclick = doCheck;
          inp.onkeydown = (e) => { if (e.key === 'Enter') doCheck(); };
        }
      }
    };

    renderers.push(render);
    render();
    tab.insertBefore(card, tab.firstChild);
  }

  function mountListeningLab() {
    const tab = document.getElementById('tab-listening');
    if (!tab || document.getElementById('v76-listen-lab')) return;
    const card = document.createElement('div');
    card.id = 'v76-listen-lab';
    card.className = 'v76-card';

    const render = () => {
      const meta = currentBandMeta();
      const t = LISTEN_TASKS[activeBand] || LISTEN_TASKS['0-3.5'];
      card.innerHTML = `
        <div class="v76-head">
          <div>
            <span class="v51-j-badge">🎧 v76 · LISTENING SÁT ĐỀ THI · ${esc(meta.label.toUpperCase())}</span>
            <h3 class="v76-title">${esc(t.title)}</h3>
          </div>
          <div class="v76-btns">
            <button type="button" class="v76-btn pri" id="v76-l-uk">🔊 Nghe UK</button>
            <button type="button" class="v76-btn" id="v76-l-sl">🐢 Nghe chậm</button>
          </div>
        </div>
        <div style="font-size:13.5px;font-weight:700;margin-bottom:8px">${esc(t.q)}</div>
        ${t.options ? `
          <div class="v76-btns">
            ${t.options.map((op) => `<button type="button" class="v76-btn" data-v76-lopt="${esc(op[0])}">${esc(op)}</button>`).join('')}
          </div>
        ` : `
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <input type="text" class="v76-input" id="v76-l-in" placeholder="Nhập đáp án bạn nghe được..." style="flex:1;min-width:190px" />
            <button type="button" class="v76-btn pri" id="v76-l-chk">Kiểm tra</button>
          </div>
        `}
        <div id="v76-l-fb"></div>
        <details style="margin-top:10px;font-size:12.5px">
          <summary style="cursor:pointer;font-weight:700;color:var(--accent)">📜 Xem Script sau khi làm</summary>
          <div style="margin-top:6px;line-height:1.6">${esc(t.script)}</div>
        </details>
      `;
      card.querySelector('#v76-l-uk').onclick = () => say(t.script, 'en-GB', 0.92);
      card.querySelector('#v76-l-sl').onclick = () => say(t.script, 'en-GB', 0.75);
      const fb = card.querySelector('#v76-l-fb');
      if (t.options) {
        card.querySelectorAll('[data-v76-lopt]').forEach((b) => {
          b.onclick = () => {
            const ok = b.dataset.v76Lopt === t.correct;
            fb.innerHTML = `<div class="v76-fb ${ok ? 'ok' : 'bad'}">${ok ? '✅ Chính xác!' : `❌ Chưa đúng (đáp án: <b>${t.correct}</b>).`} ${esc(t.explain)}</div>`;
          };
        });
      } else {
        const chk = () => {
          const val = norm(card.querySelector('#v76-l-in').value);
          const ok = t.ans.some((a) => norm(a) === val);
          fb.innerHTML = `<div class="v76-fb ${ok ? 'ok' : 'bad'}">${ok ? '✅ Chính xác!' : `❌ Đáp án đúng: <b>${esc(t.ans[0])}</b>.`} ${esc(t.explain)}</div>`;
        };
        card.querySelector('#v76-l-chk').onclick = chk;
        card.querySelector('#v76-l-in').onkeydown = (e) => { if (e.key === 'Enter') chk(); };
      }
    };
    renderers.push(render);
    render();
    tab.insertBefore(card, tab.firstChild);
  }

  function mountReadingLab() {
    const tab = document.getElementById('tab-reading');
    if (!tab || document.getElementById('v76-read-lab')) return;
    const card = document.createElement('div');
    card.id = 'v76-read-lab';
    card.className = 'v76-card';

    const render = () => {
      const meta = currentBandMeta();
      const t = READ_TASKS[activeBand] || READ_TASKS['0-3.5'];
      card.innerHTML = `
        <div class="v76-head">
          <div>
            <span class="v51-j-badge">📖 v76 · READING TFNG &amp; ĐỊNH VỊ BẰNG CHỨNG · ${esc(meta.label.toUpperCase())}</span>
            <h3 class="v76-title">${esc(t.title)}</h3>
          </div>
          <button type="button" class="v76-btn" id="v76-r-uk">🔊 Nghe đoạn văn</button>
        </div>
        <div class="v76-passage" id="v76-r-pas">${esc(t.passage)}${esc(t.evidence)}${esc(t.after)}</div>
        <div style="font-size:13.5px;font-weight:700;margin:10px 0 6px">${esc(t.q)}</div>
        <div class="v76-btns">
          ${t.options.map((op) => `<button type="button" class="v76-btn" data-v76-ropt="${esc(op)}">${esc(op)}</button>`).join('')}
        </div>
        <div id="v76-r-fb"></div>
      `;
      card.querySelector('#v76-r-uk').onclick = () => say(t.passage + t.evidence + t.after, 'en-GB', 0.9);
      card.querySelectorAll('[data-v76-ropt]').forEach((b) => {
        b.onclick = () => {
          const ok = b.dataset.v76Ropt === t.correct;
          card.querySelector('#v76-r-pas').innerHTML = `${esc(t.passage)}<mark class="v76-ev-hl">${esc(t.evidence)}</mark>${esc(t.after)}`;
          card.querySelector('#v76-r-fb').innerHTML = `<div class="v76-fb ${ok ? 'ok' : 'bad'}">${ok ? '✅ Chính xác!' : `❌ Đáp án đúng: <b>${t.correct}</b>.`} Đã tô vàng câu bằng chứng bên trên. ${esc(t.explain)}</div>`;
        };
      });
    };
    renderers.push(render);
    render();
    tab.insertBefore(card, tab.firstChild);
  }

  function mountGrammarLab() {
    const tab = document.getElementById('tab-grammar');
    if (!tab || document.getElementById('v76-grammar-lab')) return;
    const card = document.createElement('div');
    card.id = 'v76-grammar-lab';
    card.className = 'v76-card';

    const render = () => {
      const meta = currentBandMeta();
      const lessons = GRAMMAR_PACK[activeBand] || GRAMMAR_PACK['0-3.5'];
      card.innerHTML = `
        <div class="v76-head">
          <div>
            <span class="v51-j-badge">🧩 v76 · NGỮ PHÁP DỄ HIỂU · ${esc(meta.label.toUpperCase())}</span>
            <h3 class="v76-title">Giải thích ngắn gọn kiểu đời thường — làm đúng ngay câu ví dụ</h3>
          </div>
        </div>
        <div class="v76-grid cols-2">
          ${lessons.map((ls, i) => `
            <div class="v76-item">
              <div style="font-weight:800;font-size:14px;color:var(--accent)">${esc(ls.title)}</div>
              <div style="font-size:12.5px;line-height:1.5">${esc(ls.rule)}</div>
              <div style="font-size:12.5px;padding:7px 9px;border-radius:8px;background:var(--surface-card)">
                <em>“${esc(ls.ex)}”</em>
                <button type="button" class="v76-btn" data-v76-gex="${i}" style="padding:2px 6px;margin-left:6px;min-height:24px">🔊</button>
                <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px">↳ ${esc(ls.exVi)}</div>
              </div>
              <div style="font-size:12.5px;font-weight:700">${esc(ls.q)}</div>
              <div class="v76-btns">
                ${ls.opts.map((op, j) => `<button type="button" class="v76-btn" data-v76-gq="${i}" data-v76-ga="${j}">${esc(op)}</button>`).join('')}
              </div>
              <div id="v76-gfb-${i}"></div>
            </div>
          `).join('')}
        </div>
      `;
      card.querySelectorAll('[data-v76-gex]').forEach((b) => {
        b.onclick = () => say(lessons[Number(b.dataset.v76Gex)].ex, 'en-GB', 0.88);
      });
      card.querySelectorAll('[data-v76-gq]').forEach((b) => {
        b.onclick = () => {
          const i = Number(b.dataset.v76Gq);
          const a = Number(b.dataset.v76Ga);
          const ls = lessons[i];
          const ok = a === ls.ok;
          card.querySelector(`#v76-gfb-${i}`).innerHTML = `<div class="v76-fb ${ok ? 'ok' : 'bad'}">${ok ? '✅ Chuẩn rồi!' : '❌ Chưa chuẩn.'} ${esc(ls.why)}</div>`;
        };
      });
    };
    renderers.push(render);
    render();
    tab.insertBefore(card, tab.firstChild);
  }

  function mountWritingClinic() {
    const tab = document.getElementById('tab-writing');
    if (!tab || document.getElementById('v76-write-clinic')) return;
    const card = document.createElement('div');
    card.id = 'v76-write-clinic';
    card.className = 'v76-card';

    const render = () => {
      const meta = currentBandMeta();
      const c = WRITE_CLINIC[activeBand] || WRITE_CLINIC['0-3.5'];
      const upHtml = c.upgraded.map((seg, i) => seg.old
        ? `<span class="v76-up-tok" data-v76-up="${i}">${esc(seg.t)}</span>`
        : esc(seg.t)).join('');
      const fullUp = c.upgraded.map((s) => s.t).join('');

      card.innerHTML = `
        <div class="v76-head">
          <div>
            <span class="v51-j-badge">✍️ v76 · PHÒNG KHÁM LỖI WRITING · ${esc(meta.label.toUpperCase())}</span>
            <h3 class="v76-title">${esc(c.title)}</h3>
            <div class="v76-sub">Gạch chân lượn sóng chỉ lỗi cũ (gợi ý sửa ở trên gọn không che chữ). Bấm vào các cụm tô màu ở đoạn nâng cấp để xem lý do!</div>
          </div>
          <button type="button" class="v76-btn pri" id="v76-w-uk">🔊 Nghe bản chuẩn</button>
        </div>

        <div class="v76-grid cols-2">
          <div>
            <div style="font-size:12px;font-weight:800;margin-bottom:5px;color:#b91c1c">1. Bài có lỗi hay sai (đã gắn sửa nhỏ phía trên)</div>
            <div class="v76-err-box">${c.errHtml}</div>
          </div>
          <div>
            <div style="font-size:12px;font-weight:800;margin-bottom:5px;color:var(--accent)">2. Đoạn chuẩn nâng cấp (bấm cụm tô màu để xem giải thích)</div>
            <div class="v76-passage">${upHtml}</div>
            <div id="v76-w-exp"></div>
          </div>
        </div>
      `;
      card.querySelector('#v76-w-uk').onclick = () => say(fullUp, 'en-GB', 0.9);
      card.querySelectorAll('[data-v76-up]').forEach((el) => {
        el.onclick = () => {
          card.querySelectorAll('.v76-up-tok').forEach((x) => x.classList.remove('active'));
          el.classList.add('active');
          const seg = c.upgraded[Number(el.dataset.v76Up)];
          card.querySelector('#v76-w-exp').innerHTML = `
            <div class="v76-explain-panel">
              <div><strong style="color:#b91c1c">Lỗi cũ:</strong> ${esc(seg.old)} → <strong style="color:#15803d">Sửa mới:</strong> ${esc(seg.t)}</div>
              <div style="margin-top:3px">💡 ${esc(seg.why)}</div>
            </div>
          `;
        };
      });
    };
    renderers.push(render);
    render();
    tab.insertBefore(card, tab.firstChild);
  }

  function mountSpeakingLadder() {
    const tab = document.getElementById('tab-speaking');
    if (!tab || document.getElementById('v76-speak-ladder')) return;
    const card = document.createElement('div');
    card.id = 'v76-speak-ladder';
    card.className = 'v76-card';

    const render = () => {
      const meta = currentBandMeta();
      card.innerHTML = `
        <div class="v76-head">
          <div>
            <span class="v51-j-badge">🎙️ v76 · THANG ĐIỂM SPEAKING (4.5 → 6.5 → 8.0+)</span>
            <h3 class="v76-title">So sánh câu trả lời mẫu &amp; Shadowing — đang làm nổi bật chặng ${esc(meta.short)}</h3>
          </div>
        </div>
        ${SPEAK_LADDERS.map((sp, ti) => `
          <div style="margin-top:10px">
            <div style="font-weight:800;font-size:13.5px;margin-bottom:6px">${esc(sp.topic)}</div>
            <div class="v76-grid cols-3">
              ${sp.levels.map((lv, li) => {
                const isCur = lv.b === activeBand || (activeBand === '0-3.5' && li === 0);
                return `
                  <div class="v76-item v76-sp-card ${isCur ? 'current-band' : ''}">
                    <div class="v76-item-top">
                      <span class="v65-pill" style="font-size:10.5px">${esc(lv.tag)}${isCur ? ' · Đang học' : ''}</span>
                      <div class="v76-btns">
                        <button type="button" class="v76-btn pri" data-v76-spuk="${ti}-${li}" style="padding:2px 7px;min-height:26px">UK</button>
                        <button type="button" class="v76-btn" data-v76-spsl="${ti}-${li}" style="padding:2px 7px;min-height:26px">Chậm</button>
                      </div>
                    </div>
                    <div style="font-size:12.5px;line-height:1.5"><em>“${esc(lv.text)}”</em></div>
                    <div style="font-size:11.5px;color:var(--accent);font-weight:700">💡 ${esc(lv.note)}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      `;
      card.querySelectorAll('[data-v76-spuk]').forEach((b) => {
        b.onclick = () => {
          const [ti, li] = b.dataset.v76Spuk.split('-').map(Number);
          say(SPEAK_LADDERS[ti].levels[li].text, 'en-GB', 0.92);
        };
      });
      card.querySelectorAll('[data-v76-spsl]').forEach((b) => {
        b.onclick = () => {
          const [ti, li] = b.dataset.v76Spsl.split('-').map(Number);
          say(SPEAK_LADDERS[ti].levels[li].text, 'en-GB', 0.72);
        };
      });
    };
    renderers.push(render);
    render();
    tab.insertBefore(card, tab.firstChild);
  }

  function boot() {
    injectV76Vocab();
    setTimeout(() => {
      mountGlobalBandBar();
      mountBandVocabCard();
      mountListeningLab();
      mountReadingLab();
      mountGrammarLab();
      mountWritingClinic();
      mountSpeakingLadder();
    }, 900);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
