/* ==========================================================================
   Lucas Band 8.0 — Upgrade v78 (100-Item Quality Vocab Pack + 16 Exam Drills)
   1. +40 Collocations & Phrasal Verbs 2026–2027 (10 per Band × 4 Bands)
   2. +20 Paraphrase & Synonym Upgrade Ladders (Band 5.0 → 6.5 → 8.0)
   3. +16 Confused Pairs & Word Families (n / v / adj / adv)
   4. +24 Native Speaking Idioms & Smooth Connectors (6 per Band × 4 Bands)
   5. +16 Band-synced Exam Drills (Listening / Reading / Writing / Speaking)
   Syncs automatically with #v76-band-bar. Theme-safe (all 7 themes) & v74 audio-safe.
   ========================================================================== */
(() => {
  'use strict';

  const LS_BAND = 'lucas_v76_band';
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

  /* ========================================================================
     1. +40 COLLOCATIONS & PHRASAL VERBS 2026–2027 (10 PER BAND)
     ======================================================================== */
  const V78_COLLOCS = [
    // --- 0–3.5 (10) ---
    { g: '0-3.5', b: '3.0', t: 'Daily Life', w: 'turn off the lights', ipa: '/tɜːn ɒf ðə laɪts/', vi: 'tắt đèn khi không dùng', ex: 'Please turn off the lights before you leave the classroom.', exVi: 'Vui lòng tắt đèn trước khi rời khỏi lớp học.', tip: 'Phrasal verb cơ bản: turn ON (bật) ↔ turn OFF (tắt).' },
    { g: '0-3.5', b: '3.0', t: 'Daily Life', w: 'catch a cold', ipa: '/kætʃ ə kəʊld/', vi: 'bị cảm lạnh do trời trở gió', ex: 'Wear a warm jacket so you do not catch a cold.', exVi: 'Mặc áo khoác ấm để không bị cảm lạnh nhé.', tip: 'Luôn dùng "CATCH a cold", không dùng "get cold sickness".' },
    { g: '0-3.5', b: '3.0', t: 'Study', w: 'hand in homework', ipa: '/hænd ɪn ˈhəʊm.wɜːk/', vi: 'nộp bài tập về nhà cho giáo viên', ex: 'All students must hand in homework every Friday morning.', exVi: 'Tất cả học sinh phải nộp bài tập vào mỗi sáng thứ Sáu.', tip: 'Phrasal verb cực phổ biến ở trường học.' },
    { g: '0-3.5', b: '3.5', t: 'Daily Life', w: 'run out of time', ipa: '/rʌn aʊt əv taɪm/', vi: 'bị hết sạch thời gian làm bài', ex: 'Write a quick outline so you do not run out of time.', exVi: 'Hãy lập dàn ý nhanh để không bị hết giờ.', tip: 'Cụm tủ cho cả phòng thi Listening/Reading/Writing.' },
    { g: '0-3.5', b: '3.5', t: 'Home', w: 'do the laundry', ipa: '/duː ðə ˈlɔːn.dri/', vi: 'giặt giũ quần áo gia đình', ex: 'I usually do the laundry on Saturday afternoons.', exVi: 'Tôi thường giặt quần áo vào các buổi chiều thứ Bảy.', tip: 'Nhớ dùng "DO the laundry", không dùng "make".' },
    { g: '0-3.5', b: '3.5', t: 'Social', w: 'get along with', ipa: '/ɡet əˈlɒŋ wɪð/', vi: 'hòa thuận, thân thiết với ai đó', ex: 'I get along with all my friendly neighbors upstairs.', exVi: 'Tôi hòa thuận với tất cả hàng xóm thân thiện tầng trên.', tip: 'Cụm số 1 Speaking Part 1 khi nói về bạn bè/gia đình.' },
    { g: '0-3.5', b: '3.5', t: 'Travel', w: 'check in early', ipa: '/tʃek ɪn ˈɜː.li/', vi: 'làm thủ tục lên máy bay/nhận phòng sớm', ex: 'Families should check in early during busy holiday flights.', exVi: 'Các gia đình nên làm thủ tục sớm dịp lễ đông khách.', tip: 'Trái nghĩa: check OUT (trả phòng).' },
    { g: '0-3.5', b: '3.0', t: 'Health', w: 'take medicine', ipa: '/teɪk ˈmed.ɪ.sən/', vi: 'uống thuốc theo đơn bác sĩ', ex: 'Remember to take medicine with a glass of warm water.', exVi: 'Nhớ uống thuốc với một ly nước ấm.', tip: 'Tiếng Anh luôn nói "TAKE medicine", KHÔNG nói "drink medicine"!' },
    { g: '0-3.5', b: '3.5', t: 'Shopping', w: 'pay by card', ipa: '/peɪ baɪ kɑːd/', vi: 'thanh toán bằng thẻ ngân hàng', ex: 'Most small cafés in Hanoi now let customers pay by card.', exVi: 'Hầu hết quán cà phê nhỏ ở Hà Nội nay đều cho quẹt thẻ.', tip: 'Đối lập: pay IN cash (trả tiền mặt).' },
    { g: '0-3.5', b: '3.5', t: 'Study', w: 'look up a word', ipa: '/lʊk ʌp ə wɜːd/', vi: 'tra cứu nghĩa một từ mới', ex: 'Do not look up every single word while reading a story.', exVi: 'Đừng tra mọi từ đơn lẻ khi đang đọc một câu chuyện.', tip: 'Phrasal verb chuẩn khi kể cách học tiếng Anh.' },

    // --- 4.0–5.0 (10) ---
    { g: '4.0-5.0', b: '4.5', t: 'Work', w: 'work part-time', ipa: '/wɜːk ˌpɑːtˈtaɪm/', vi: 'làm việc bán thời gian theo ca', ex: 'Many university freshmen work part-time to gain confidence.', exVi: 'Nhiều sinh viên năm nhất làm thêm để tăng sự tự tin.', tip: 'Đối lập: work full-time (toàn thời gian).' },
    { g: '4.0-5.0', b: '4.5', t: 'Tech', w: 'back up files', ipa: '/bæk ʌp faɪlz/', vi: 'sao lưu tệp tin đề phòng mất dữ liệu', ex: 'Students should back up important essay files on cloud storage.', exVi: 'Học sinh nên sao lưu bài luận quan trọng lên đám mây.', tip: 'Phrasal verb cực thực tế chủ đề Technology.' },
    { g: '4.0-5.0', b: '5.0', t: 'Health', w: 'cut back on sugar', ipa: '/kʌt bæk ɒn ˈʃʊɡ.ər/', vi: 'giảm bớt lượng đường nạp vào mỗi ngày', ex: 'Cutting back on sugar quickly improves daytime energy levels.', exVi: 'Giảm đường giúp cải thiện nhanh mức năng lượng ban ngày.', tip: 'Cụm tự nhiên ngang nghĩa "cut down on".' },
    { g: '4.0-5.0', b: '4.5', t: 'Study', w: 'keep up with', ipa: '/kiːp ʌp wɪð/', vi: 'theo kịp tiến độ bài học hoặc xu hướng', ex: 'Daily ten-minute practice helps you keep up with the class.', exVi: 'Luyện 10 phút mỗi ngày giúp bạn theo kịp lớp học.', tip: 'Dùng tốt cho cả Study, Tech và News.' },
    { g: '4.0-5.0', b: '5.0', t: 'Environment', w: 'sort household waste', ipa: '/sɔːt ˈhaʊs.həʊld weɪst/', vi: 'phân loại rác thải sinh hoạt tại nguồn', ex: 'Families can sort household waste into paper, glass, and plastic.', exVi: 'Các gia đình có thể phân loại rác thành giấy, thủy tinh và nhựa.', tip: 'Ý tưởng cụ thể ăn điểm Task 2 Environment.' },
    { g: '4.0-5.0', b: '5.0', t: 'Society', w: 'volunteer locally', ipa: '/ˌvɒl.ənˈtɪər ˈləʊ.kəl.i/', vi: 'tham gia tình nguyện ngay tại địa phương', ex: 'Teens who volunteer locally often build strong teamwork skills.', exVi: 'Thanh thiếu niên làm tình nguyện thường rèn tốt kỹ năng nhóm.', tip: 'Chủ đề quen thuộc Speaking Part 2 & Writing.' },
    { g: '4.0-5.0', b: '5.0', t: 'Travel', w: 'explore hidden alleys', ipa: '/ɪkˈsplɔː ˈhɪd.ən ˈæl.iz/', vi: 'khám phá những con hẻm nhỏ thú vị', ex: 'On foot, tourists love to explore hidden alleys in the Old Quarter.', exVi: 'Khi đi bộ, du khách thích khám phá các con hẻm Phố Cổ.', tip: 'Cụm miêu tả rất thật cho Speaking Part 2 Travel.' },
    { g: '4.0-5.0', b: '4.5', t: 'Money', w: 'put aside savings', ipa: '/pʊt əˈsaɪd ˈseɪ.vɪŋz/', vi: 'để dành riêng một khoản tiền tiết kiệm', ex: 'Young workers should put aside savings from every paycheck.', exVi: 'Người trẻ đi làm nên trích để dành từ mỗi kỳ lương.', tip: 'Phrasal verb tự nhiên thay cho "save money".' },
    { g: '4.0-5.0', b: '5.0', t: 'Daily Life', w: 'wind down slowly', ipa: '/waɪnd daʊn ˈsləʊ.li/', vi: 'thư giãn thả lỏng dần trước giờ ngủ', ex: 'Warm herbal tea helps me wind down slowly after late shifts.', exVi: 'Trà thảo mộc ấm giúp tôi thả lỏng dần sau ca làm muộn.', tip: 'Dùng thay cho "relax slowly" → nghe rất Tây!' },
    { g: '4.0-5.0', b: '5.0', t: 'City', w: 'take the metro', ipa: '/teɪk ðə ˈmet.rəʊ/', vi: 'di chuyển bằng tàu điện đô thị', ex: 'Thousands of office staff take the metro to skip rainy traffic.', exVi: 'Hàng nghìn nhân viên đi tàu điện để tránh kẹt xe trời mưa.', tip: 'Cụm phương tiện giao thông chuẩn: take the bus/train/metro.' },

    // --- 5.5–6.5 (10) ---
    { g: '5.5-6.5', b: '6.0', t: 'AI & Digital', w: 'adopt AI assistants', ipa: '/əˈdɒpt ˌeɪˈaɪ əˈsɪs.tənts/', vi: 'áp dụng trợ lý trí tuệ nhân tạo vào việc học/làm', ex: 'Small clinics adopt AI assistants to summarize patient records faster.', exVi: 'Phòng khám nhỏ dùng trợ lý AI để tóm tắt bệnh án nhanh hơn.', tip: 'Từ khóa chủ đề nóng 2026–2027 (AI in Daily Life).' },
    { g: '5.5-6.5', b: '6.5', t: 'Mental Health', w: 'prevent digital burnout', ipa: '/prɪˈvent ˈdɪdʒ.ɪ.təl ˈbɜːn.aʊt/', vi: 'ngăn ngừa tình trạng kiệt sức do màn hình số', ex: 'Screen-free evenings help young employees prevent digital burnout.', exVi: 'Buổi tối không màn hình giúp nhân viên trẻ tránh kiệt sức số.', tip: 'Cụm cực bắt trend 2026–2027 chủ đề Work & Health.' },
    { g: '5.5-6.5', b: '6.0', t: 'Green Economy', w: 'shift toward solar', ipa: '/ʃɪft təˈwɔːd ˈsəʊ.lər/', vi: 'chuyển dịch dần sang dùng điện mặt trời', ex: 'Industrial parks increasingly shift toward solar rooftop systems.', exVi: 'Các khu công nghiệp ngày càng chuyển sang điện mặt trời áp mái.', tip: 'Động từ "shift toward" mượt hơn "change to".' },
    { g: '5.5-6.5', b: '6.5', t: 'Education', w: 'blend online learning', ipa: '/blend ˈɒn.laɪn ˈlɜː.nɪŋ/', vi: 'kết hợp hài hòa giữa học trực tuyến và trực tiếp', ex: 'Colleges blend online learning with hands-on laboratory sessions.', exVi: 'Đại học kết hợp học online với các buổi thực hành phòng lab.', tip: 'Liên kết đẹp với thuật ngữ "blended learning".' },
    { g: '5.5-6.5', b: '6.5', t: 'Work', w: 'upskill continuously', ipa: '/ˌʌpˈskɪl kənˈtɪn.ju.əs.li/', vi: 'liên tục nâng cấp kỹ năng nghề nghiệp mới', ex: 'Employees who upskill continuously adapt smoothly to new software.', exVi: 'Nhân viên nâng cấp kỹ năng liên tục thích nghi rất mượt với phần mềm mới.', tip: 'Động từ hiện đại chuẩn IELTS 2026–2027 chủ đề Careers.' },
    { g: '5.5-6.5', b: '6.0', t: 'Urban', w: 'expand cycling lanes', ipa: '/ɪkˈspænd ˈsaɪ.klɪŋ leɪnz/', vi: 'mở rộng các làn đường dành riêng cho xe đạp', ex: 'Forward-thinking mayors expand cycling lanes to ease morning smog.', exVi: 'Chính quyền tiến bộ mở rộng làn xe đạp để giảm khói bụi sáng.', tip: 'Giải pháp cụ thể rất ăn điểm ở Task 2 Cities.' },
    { g: '5.5-6.5', b: '6.5', t: 'Society', w: 'bridge generational gaps', ipa: '/brɪdʒ ˌdʒen.əˈreɪ.ʃən.əl ɡæps/', vi: 'thu hẹp khoảng cách giữa các thế hệ', ex: 'Shared tech workshops bridge generational gaps inside local families.', exVi: 'Buổi học công nghệ chung thu hẹp khoảng cách thế hệ trong gia đình.', tip: 'Collocation chuẩn Band 6.5–7.0 thay cho "stop arguing".' },
    { g: '5.5-6.5', b: '6.5', t: 'Media', w: 'fact-check viral posts', ipa: '/ˈfækt.tʃek ˈvaɪə.rəl pəʊsts/', vi: 'kiểm chứng độ thật của bài đăng lan truyền nhanh', ex: 'Schools teach teens to fact-check viral posts before sharing them.', exVi: 'Trường học dạy trẻ kiểm chứng tin lan truyền trước khi chia sẻ.', tip: 'Cụm cực đắt giá cho đề Social Media & Misinformation.' },
    { g: '5.5-6.5', b: '6.0', t: 'Health', w: 'prioritize quality sleep', ipa: '/praɪˈɒr.ɪ.taɪz ˈkwɒl.ə.ti sliːp/', vi: 'ưu tiên giấc ngủ sâu chất lượng mỗi đêm', ex: 'Athletes prioritize quality sleep to recover muscles effectively.', exVi: 'Vận động viên ưu tiên giấc ngủ chất lượng để hồi phục cơ bắp.', tip: 'Động từ "prioritize" nâng điểm Lexical Resource rõ rệt.' },
    { g: '5.5-6.5', b: '6.5', t: 'Economy', w: 'support local vendors', ipa: '/səˈpɔːt ˈləʊ.kəl ˈven.dəz/', vi: 'ủng hộ các hộ kinh doanh và tiểu thương địa phương', ex: 'Weekend markets support local vendors and strengthen community ties.', exVi: 'Chợ cuối tuần ủng hộ tiểu thương địa phương và gắn kết cộng đồng.', tip: 'Ý tưởng sáng giá cho đề Global Chains vs Local Shops.' },

    // --- 7.0–8.0 (10) ---
    { g: '7.0-8.0', b: '8.0', t: 'AI & Ethics', w: 'safeguard algorithmic fairness', ipa: '/ˈseɪf.ɡɑːd ˌæl.ɡəˈrɪð.mɪk ˈfeə.nəs/', vi: 'bảo vệ tính công bằng của thuật toán trí tuệ nhân tạo', ex: 'Independent audits safeguard algorithmic fairness in automated hiring.', exVi: 'Kiểm toán độc lập bảo đảm thuật toán tuyển dụng tự động công bằng.', tip: 'Cụm Band 8.0+ tiên phong chủ đề AI Governance 2027.' },
    { g: '7.0-8.0', b: '7.5', t: 'Green Economy', w: 'accelerate decarbonization efforts', ipa: '/əkˈsel.ə.reɪt diːˌkɑː.bən.aɪˈzeɪ.ʃən ˈef.əts/', vi: 'đẩy nhanh nỗ lực khử carbon trong sản xuất', ex: 'Carbon pricing helps nations accelerate decarbonization efforts fairly.', exVi: 'Định giá carbon giúp các quốc gia đẩy nhanh tiến độ khử carbon.', tip: 'Từ vựng C1–C2 cực sắc cho Task 2 Climate Policy.' },
    { g: '7.0-8.0', b: '8.0', t: 'Mental Health', w: 'destigmatize psychological care', ipa: '/diːˈstɪɡ.mə.taɪz ˌsaɪ.kəˈlɒdʒ.ɪ.kəl keər/', vi: 'xóa bỏ định kiến đối với việc chăm sóc sức khỏe tâm lý', ex: 'Public campaigns destigmatize psychological care for overworked adults.', exVi: 'Chiến dịch cộng đồng xóa bỏ định kiến với việc trị liệu tâm lý.', tip: 'Ghi điểm tuyệt đối chủ đề Mental Health & Society.' },
    { g: '7.0-8.0', b: '7.5', t: 'Education', w: 'democratize lifelong education', ipa: '/dɪˈmɒk.rə.taɪz ˈlaɪf.lɒŋ ˌedʒ.ʊˈkeɪ.ʃən/', vi: 'phổ cập bình đẳng cơ hội học tập suốt đời', ex: 'Open-access libraries help democratize lifelong education globally.', exVi: 'Thư viện mở giúp bình đẳng hóa cơ hội học tập suốt đời toàn cầu.', tip: 'Động từ C2 "democratize" = đưa tới tất cả mọi người.' },
    { g: '7.0-8.0', b: '7.5', t: 'Work', w: 'buffer automation shocks', ipa: '/ˈbʌf.ər ˌɔː.təˈmeɪ.ʃən ʃɒks/', vi: 'giảm chấn cú sốc mất việc do tự động hóa', ex: 'Paid retraining stipends buffer automation shocks for factory workers.', exVi: 'Trợ cấp đào tạo lại giảm chấn tác động tự động hóa cho công nhân.', tip: 'Collocation chuẩn học thuật kinh tế Band 8.0.' },
    { g: '7.0-8.0', b: '8.0', t: 'Urban', w: 'reclaim pedestrian spaces', ipa: '/rɪˈkleɪm pəˈdes.tri.ən ˈspeɪ.sɪz/', vi: 'lấy lại không gian xanh thoáng cho người đi bộ', ex: 'European capitals reclaim pedestrian spaces from congested inner roads.', exVi: 'Thủ đô châu Âu thu hồi không gian đi bộ từ các tuyến đường kẹt xe.', tip: 'Động từ sắc nét "reclaim" cực hợp đề Urban Planning.' },
    { g: '7.0-8.0', b: '7.5', t: 'Government', w: 'strengthen institutional transparency', ipa: '/ˈstreŋ.θən ˌɪn.stɪˈtjuː.ʃən.əl trænsˈpær.ən.si/', vi: 'củng cố tính minh bạch của các cơ quan công quyền', ex: 'Open budget portals strengthen institutional transparency and public trust.', exVi: 'Cổng công khai ngân sách tăng minh bạch cơ quan và niềm tin dân.', tip: 'Cụm tủ Band 8.0 cho đề Governance & Funding.' },
    { g: '7.0-8.0', b: '7.5', t: 'Environment', w: 'bolster coastal resilience', ipa: '/ˈbəʊl.stər ˈkəʊ.stəl rɪˈzɪl.jəns/', vi: 'gia tăng khả năng chống chịu thiên tai vùng ven biển', ex: 'Restored wetlands bolster coastal resilience against stronger storms.', exVi: 'Đất ngập mặn phục hồi tăng sức chống chịu bão cho vùng ven biển.', tip: 'Thay cho "make coasts safer" → chuẩn học thuật C1.' },
    { g: '7.0-8.0', b: '8.0', t: 'Media', w: 'counteract echo chambers', ipa: '/ˌkaʊn.tərˈækt ˈek.əʊ ˈtʃeɪm.bəz/', vi: 'phá vỡ hiệu ứng buồng vang thông tin một chiều', ex: 'Balanced news curation helps readers counteract online echo chambers.', exVi: 'Tổng hợp tin cân bằng giúp người đọc thoát buồng vang mạng xã hội.', tip: 'Từ khóa C1–C2 cực hot 2026–2027 về Social Algorithms.' },
    { g: '7.0-8.0', b: '8.0', t: 'Economy', w: 'incentivize circular production', ipa: '/ɪnˈsen.tɪ.vaɪz ˈsɜː.kjə.lər prəˈdʌk.ʃən/', vi: 'khuyến khích mô hình sản xuất kinh tế tuần hoàn', ex: 'Tax rebates incentivize circular production and zero-waste packaging.', exVi: 'Ưu đãi thuế thúc đẩy sản xuất tuần hoàn và bao bì không rác thải.', tip: 'Thuật ngữ tủ Band 8.0–8.5 chủ đề Sustainability.' }
  ];

  /* ========================================================================
     2. +20 PARAPHRASE & SYNONYM UPGRADE LADDERS (5 PER BAND)
     ======================================================================== */
  const V78_PARAPHRASE = {
    '0-3.5': [
      { b5: 'very good', b65: 'helpful / useful', b8: 'highly beneficial', ex: 'Morning walking is highly beneficial for your heart.' },
      { b5: 'very bad', b65: 'harmful', b8: 'detrimental', ex: 'Lack of sleep is detrimental to concentration.' },
      { b5: 'make better', b65: 'improve', b8: 'enhance', ex: 'Good lighting can enhance reading comfort.' },
      { b5: 'get more', b65: 'increase', b8: 'boost', ex: 'Regular praise helps boost student confidence.' },
      { b5: 'a lot of', b65: 'plenty of', b8: 'a substantial amount of', ex: 'Research requires a substantial amount of patience.' }
    ],
    '4.0-5.0': [
      { b5: 'solve a problem', b65: 'deal with an issue', b8: 'address a pressing challenge', ex: 'Cities must address the pressing challenge of congestion.' },
      { b5: 'give money for', b65: 'fund / pay for', b8: 'allocate resources to', ex: 'Governments allocate resources to public libraries.' },
      { b5: 'important thing', b65: 'key factor', b8: 'pivotal determinant', ex: 'Sleep quality is a pivotal determinant of mood.' },
      { b5: 'stop people doing', b65: 'prevent people from', b8: 'deter individuals from', ex: 'Clear fines deter drivers from speeding.' },
      { b5: 'need to do', b65: 'should prioritize', b8: 'it is imperative to', ex: 'It is imperative to safeguard clean water.' }
    ],
    '5.5-6.5': [
      { b5: 'old people', b65: 'older adults', b8: 'the elderly population', ex: 'Accessible parks support the elderly population.' },
      { b5: 'young people', b65: 'teenagers / youths', b8: 'younger generations', ex: 'Digital literacy empowers younger generations.' },
      { b5: 'big change', b65: 'major shift', b8: 'profound transformation', ex: 'Remote tools drove a profound transformation in offices.' },
      { b5: 'work together', b65: 'cooperate', b8: 'collaborate closely', ex: 'Teachers and parents should collaborate closely.' },
      { b5: 'hard to do', b65: 'challenging', b8: 'particularly daunting', ex: 'Starting a new language can feel particularly daunting.' }
    ],
    '7.0-8.0': [
      { b5: 'show clearly', b65: 'demonstrate', b8: 'illustrate vividly', ex: 'Case studies illustrate vividly how transit cuts smog.' },
      { b5: 'make worse', b65: 'worsen', b8: 'exacerbate', ex: 'Urban heat islands exacerbate summer electricity bills.' },
      { b5: 'cause to happen', b65: 'lead to', b8: 'trigger / precipitate', ex: 'Sudden droughts can precipitate sharp food inflation.' },
      { b5: 'completely sure', b65: 'strongly believe', b8: 'am firmly convinced', ex: 'I am firmly convinced that early reading pays off.' },
      { b5: 'last forever', b65: 'last a long time', b8: 'remain enduring', ex: 'Strong habits remain enduring across changing jobs.' }
    ]
  };

  /* ========================================================================
     3. +16 CONFUSED PAIRS & WORD FAMILIES (4 PER BAND)
     ======================================================================== */
  const V78_PAIRS = {
    '0-3.5': [
      { head: 'borrow ↔ lend', tip: 'borrow = mượn vào (I borrow your pen). lend = cho mượn ra (You lend me your pen).' },
      { head: 'say ↔ tell', tip: 'say + lời nói (say hello). tell + người (tell me a story).' },
      { head: 'make ↔ do', tip: 'make = tạo ra (make a cake, make a bed). do = thực hiện việc (do homework, do laundry).' },
      { head: 'fun ↔ funny', tip: 'fun = vui vẻ thú vị (a fun trip). funny = buồn cười gây cười (a funny joke).' }
    ],
    '4.0-5.0': [
      { head: 'affect (v) ↔ effect (n)', tip: 'affect là động từ (ảnh hưởng tới). effect thường là danh từ (tác động).' },
      { head: 'advice (n) ↔ advise (v)', tip: 'advice không đếm được (give some advice). advise là động từ (advise you to sleep).' },
      { head: 'rise ↔ raise', tip: 'rise = tự tăng lên (prices rise). raise + tân ngữ = nâng lên (raise awareness).' },
      { head: 'remember ↔ remind', tip: 'remember = tự nhớ. remind someone = nhắc ai đó đừng quên.' }
    ],
    '5.5-6.5': [
      { head: 'economic ↔ economical', tip: 'economic = thuộc kinh tế (economic growth). economical = tiết kiệm chi phí (an economical car).' },
      { head: 'historic ↔ historical', tip: 'historic = trọng đại làm nên lịch sử. historical = thuộc về quá khứ/lịch sử.' },
      { head: 'decide → decision → decisive', tip: 'Word Family: V (decide) → N (decision) → Adj (decisive: quyết đoán).' },
      { head: 'succeed → success → successful', tip: 'Word Family: V (succeed IN) → N (success) → Adj (successful) → Adv (successfully).' }
    ],
    '7.0-8.0': [
      { head: 'continual ↔ continuous', tip: 'continual = lặp lại ngắt quãng. continuous = liên tục không dứt.' },
      { head: 'imply ↔ infer', tip: 'imply = người nói ngụ ý. infer = người nghe suy ra.' },
      { head: 'sustain → sustainability → sustainable', tip: 'Word Family C1: V (sustain) → N (sustainability) → Adj (sustainable).' },
      { head: 'innovate → innovation → innovative', tip: 'Word Family C1: V (innovate) → N (innovation) → Adj (innovative).' }
    ]
  };

  /* ========================================================================
     4. +24 NATIVE SPEAKING IDIOMS & SMOOTH CONNECTORS (6 PER BAND)
     ======================================================================== */
  const V78_SPEAK = {
    '0-3.5': [
      { p: 'To be honest,', vi: 'Thành thật mà nói thì...', ex: 'To be honest, I prefer tea over coffee.' },
      { p: 'In my free time,', vi: 'Vào thời gian rảnh của tôi...', ex: 'In my free time, I draw simple cartoons.' },
      { p: 'For example,', vi: 'Ví dụ cụ thể là...', ex: 'For example, I walk to the market every Sunday.' },
      { p: 'Actually,', vi: 'Thực ra thì...', ex: 'Actually, I started learning English two months ago.' },
      { p: 'I really like...', vi: 'Tôi thực sự thích...', ex: 'I really like listening to calm guitar songs.' },
      { p: 'That makes me happy.', vi: 'Điều đó khiến tôi thấy vui.', ex: 'Cooking with my mom makes me happy.' }
    ],
    '4.0-5.0': [
      { p: 'What I like most is...', vi: 'Điều tôi thích nhất là...', ex: 'What I like most is the quiet morning breeze.' },
      { p: 'It depends on...', vi: 'Điều đó còn tùy thuộc vào...', ex: 'It depends on how busy my weekday schedule is.' },
      { p: 'On top of that,', vi: 'Thêm vào đó nữa là...', ex: 'On top of that, riding a bike saves fuel money.' },
      { p: 'As a result,', vi: 'Kết quả là...', ex: 'As a result, I sleep much deeper at night.' },
      { p: 'I used to..., but now...', vi: 'Tôi từng..., nhưng giờ...', ex: 'I used to hate running, but now I enjoy short jogs.' },
      { p: 'a piece of cake', vi: 'dễ như ăn bánh (rất dễ)', ex: 'With daily practice, basic spelling becomes a piece of cake.' }
    ],
    '5.5-6.5': [
      { p: 'From my perspective,', vi: 'Từ góc nhìn cá nhân tôi...', ex: 'From my perspective, practical skills deserve equal focus.' },
      { p: 'Having said that,', vi: 'Nói vậy nhưng mà...', ex: 'Having said that, face-to-face talks still feel warmer.' },
      { p: 'off the top of my head', vi: 'nghĩ ngay lập tức trong đầu', ex: 'Off the top of my head, my favorite film is a documentary.' },
      { p: 'take it with a pinch of salt', vi: 'nghe có chọn lọc, đừng tin 100%', ex: 'I take viral health rumors with a pinch of salt.' },
      { p: 'kill two birds with one stone', vi: 'một mũi tên trúng hai đích', ex: 'Listening to podcasts while jogging kills two birds with one stone.' },
      { p: 'when it comes to...', vi: 'khi nói đến chuyện...', ex: 'When it comes to saving money, cooking at home wins.' }
    ],
    '7.0-8.0': [
      { p: 'It is fair to say that...', vi: 'Công bằng mà nói thì...', ex: 'It is fair to say that AI reshapes entry-level careers.' },
      { p: 'That rings a bell.', vi: 'Nghe rất quen tai đấy.', ex: 'That neighborhood bakery definitely rings a bell.' },
      { p: 'a double-edged sword', vi: 'con dao hai lưỡi (vừa lợi vừa hại)', ex: 'Constant connectivity is genuinely a double-edged sword.' },
      { p: 'speak volumes about', vi: 'nói lên rất nhiều điều về', ex: 'How we treat public parks speaks volumes about civic pride.' },
      { p: 'by and large', vi: 'nhìn chung, xét về tổng thể', ex: 'By and large, digital banking simplifies daily errands.' },
      { p: 'not my cup of tea', vi: 'không phải gu / sở thích của tôi', ex: 'Crowded nightclubs are simply not my cup of tea.' }
    ]
  };

  /* ========================================================================
     5. +16 EXAM-STYLE DRILLS (4 SKILLS × 4 BANDS)
     ======================================================================== */
  const D_LISTEN = {
    '0-3.5': { title: 'Note Completion · Giờ mở cửa phòng tập', script: 'City Gym opens at 6 a.m. on weekdays and 8 a.m. on Sundays. A student pass costs 15 dollars per month.', q: 'Giá vé tháng cho học sinh là bao nhiêu đô? (chỉ gõ số)', ans: ['15'], exp: 'Người nói nêu rõ "15 dollars per month".' },
    '4.0-5.0': { title: 'Form Completion + Trap · Địa chỉ giao sách', script: 'Please send the package to 24 Green Street. Sorry, I moved last Monday, so the new address is 42 Green Street.', q: 'Số nhà MỚI để giao hàng là bao nhiêu?', ans: ['42'], exp: 'Bẫy tự sửa lời kinh điển: "24" là cũ, số mới sau "Sorry, I moved" là 42.' },
    '5.5-6.5': { title: 'Note Completion · Lợi ích tình nguyện', script: 'Most students sign up expecting extra credits, yet nearly all report that public speaking confidence is the biggest benefit they take away.', q: 'Lợi ích LỚN NHẤT theo lời người nói là sự tự tin ở kỹ năng nào? (2 từ)', ans: ['public speaking'], exp: 'Từ nối "yet" đảo ý nhấn mạnh: "public speaking confidence".' },
    '7.0-8.0': { title: 'Academic Gap-Fill · Quy hoạch công viên', script: 'Rather than constructing monumental concrete plazas, urban ecologists advocate pocket forests that cool adjacent apartment blocks naturally.', q: 'Nhà sinh thái đô thị ủng hộ mô hình rừng gì? (2 từ)', ans: ['pocket forests'], exp: 'Cấu trúc tương phản "Rather than A, advocate B" → pocket forests.' }
  };

  const D_READ = {
    '0-3.5': { title: 'TFNG · Câu lạc bộ vẽ', pre: 'Linh joins the art club every Saturday morning. ', ev: 'She loves painting quiet beaches with soft blue watercolor.', post: ' Next month her class will display ten paintings at school.', q: 'Linh enjoys painting quiet beaches.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ok: 'TRUE', exp: 'Khớp trực tiếp câu tô vàng: "loves painting quiet beaches".' },
    '4.0-5.0': { title: 'TFNG · Đạp xe đi làm', pre: 'Many office workers in Amsterdam commute by bicycle year-round. ', ev: 'Dedicated bike lanes keep riders separated from fast cars and heavy trucks.', post: ' As a result, morning commutes feel safer and cleaner.', q: 'Cyclists in Amsterdam must share the same lane with heavy trucks.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ok: 'FALSE', exp: 'Câu tô vàng khẳng định làn xe đạp được tách biệt ("separated from fast cars and heavy trucks").' },
    '5.5-6.5': { title: 'TFNG + Paraphrase · Ngủ trưa ngắn', pre: 'Several technology firms have added quiet nap rooms for staff. ', ev: 'Brief twenty-minute rests restore alertness without triggering the grogginess linked to longer daytime sleep.', post: ' Employees report fewer afternoon errors.', q: 'Short naps of twenty minutes tend to make workers feel groggy afterward.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ok: 'FALSE', exp: '"without triggering the grogginess" = KHÔNG gây cảm giác uể oải.' },
    '7.0-8.0': { title: 'Academic TFNG · Kinh tế chia sẻ', pre: 'Proponents claim tool-sharing libraries slash household waste. ', ev: 'However, widespread adoption hinges on proximity, as residents rarely travel across town merely to borrow an occasional drill.', post: ' Neighbourhood hubs therefore outperform central depots.', q: 'Distance from residents is a key factor affecting whether tool-sharing succeeds.', opts: ['TRUE', 'FALSE', 'NOT GIVEN'], ok: 'TRUE', exp: '"hinges on proximity" = phụ thuộc chặt chẽ vào khoảng cách gần.' }
  };

  const D_WRITE = {
    '0-3.5': { bad: 'Yesterday I go to the park and see many happy people.', good: 'Yesterday, I went to the park and saw many happy people.', why: 'Có "Yesterday" → đổi toàn bộ động từ sang quá khứ đơn (go → went, see → saw).' },
    '4.0-5.0': { bad: 'Internet is very good because it helps students find many informations fast.', good: 'The Internet is highly useful because it helps students find reliable information quickly.', why: 'Thêm "The"; "information" không đếm được (bỏ -s); thay "very good / fast" bằng "highly useful / quickly".' },
    '5.5-6.5': { bad: 'Although cars make much pollution, but people still buy them every year.', good: 'Although private cars generate substantial pollution, consumers continue purchasing them annually.', why: 'Bỏ "but" sau "Although"; nâng cấp từ vựng Band 7.0+ ("generate substantial pollution", "annually").' },
    '7.0-8.0': { bad: 'Cities should make more parks to make people less stressed and happier.', good: 'Municipalities should reclaim urban land for pocket parks to alleviate chronic stress and enhance civic well-being.', why: 'Thay cấu trúc lặp "make... make..." bằng collocation C1–C2 ("reclaim urban land", "alleviate chronic stress").' }
  };

  const D_SPEAK = {
    '0-3.5': { part: 'Part 1', q: 'Do you like waking up early?', frame: 'Yes, I really like waking up early because the air is fresh and I can drink warm water.' },
    '4.0-5.0': { part: 'Part 1', q: 'How do you usually save money?', frame: 'It depends on the month, but I usually put aside small savings by cooking home-cooked meals.' },
    '5.5-6.5': { part: 'Part 2', q: 'Describe a useful app you use daily.', frame: 'Off the top of my head, my favorite app helps me track daily habits and kills two birds with one stone by saving time.' },
    '7.0-8.0': { part: 'Part 3', q: 'Is artificial intelligence positive for education?', frame: 'It is fair to say that AI is a double-edged sword: it personalizes learning, yet we must safeguard fairness and critical thinking.' }
  };

  /* ========================================================================
     6. INJECT 100 ITEMS INTO BASE_VOCAB (DEDUPED)
     ======================================================================== */
  function injectV78Vocab() {
    const pool = (typeof BASE_VOCAB !== 'undefined' && Array.isArray(BASE_VOCAB))
      ? BASE_VOCAB
      : (Array.isArray(window.BASE_VOCAB) ? window.BASE_VOCAB : null);
    if (!pool) return;
    window.BASE_VOCAB = pool;
    const seen = new Set(pool.map((x) => norm(x.word)));
    V78_COLLOCS.forEach((it, idx) => {
      const k = norm(it.w);
      if (seen.has(k)) return;
      seen.add(k);
      pool.push({
        id: `v78c_${idx + 1}`,
        word: it.w, ipa: it.ipa, pos: 'colloc', band: it.b, topic: it.t,
        reg: it.g === '7.0-8.0' ? 'academic' : 'spoken',
        type: 'Collocation', meaning: it.vi, col: it.w,
        ex: it.ex, exVi: it.exVi, syn: '', tip: it.tip
      });
    });
    window.__vocabFilterCache = null;
  }

  /* ========================================================================
     7. RENDER BAND-SYNCED CARDS ACROSS VOCAB & 4 SKILLS
     ======================================================================== */
  const renderers = [];

  function mountVocabExpansion() {
    const tab = document.getElementById('tab-vocab');
    if (!tab || document.getElementById('v78-vocab-pack')) return;
    const card = document.createElement('div');
    card.id = 'v78-vocab-pack';
    card.className = 'v76-card';

    const render = () => {
      const b = getBand();
      const colList = V78_COLLOCS.filter((x) => x.g === b);
      const paraList = V78_PARAPHRASE[b] || [];
      const pairList = V78_PAIRS[b] || [];
      const spList = V78_SPEAK[b] || [];

      card.innerHTML = `
        <div class="v76-head">
          <div>
            <span class="v51-j-badge">🚀 v78 · KHO VỐN TỪ 100 MỤC CHẤT LƯỢNG CAO · ${esc(BAND_LABELS[b].toUpperCase())}</span>
            <h3 class="v76-title">Đủ 4 dạng vốn từ ăn điểm cho chặng ${esc(b)}: Collocation 2026–2027 · Paraphrase · Cặp dễ nhầm · Idioms bản xứ</h3>
          </div>
        </div>

        <div style="font-weight:800;font-size:13px;margin:6px 0 4px">1. Collocation &amp; Phrasal Verb chủ đề 2026–2027 (${colList.length} cụm)</div>
        <div class="v76-grid cols-2">
          ${colList.map((it) => `
            <div class="v76-item">
              <div class="v76-item-top">
                <div>
                  <div class="v76-en">${esc(it.w)}</div>
                  <div class="v76-ipa">${esc(it.ipa)} · Band ${esc(it.b)} · ${esc(it.t)}</div>
                </div>
                <div class="v76-btns">
                  <button type="button" class="v76-btn pri" data-v78-uk="${esc(it.w)}">UK</button>
                  <button type="button" class="v76-btn" data-v78-us="${esc(it.w)}">US</button>
                </div>
              </div>
              <div style="font-size:13px">🇻🇳 <strong>${esc(it.vi)}</strong></div>
              <div style="font-size:12.5px"><em>“${esc(it.ex)}”</em> <button type="button" class="v76-btn" data-v78-ex="${esc(it.ex)}" style="padding:1px 6px;min-height:24px">🔊</button></div>
              <div style="font-size:12px;color:var(--text-secondary)">↳ ${esc(it.exVi)}</div>
              <div style="font-size:11.5px;color:var(--accent);font-weight:700">💡 ${esc(it.tip)}</div>
            </div>
          `).join('')}
        </div>

        <div style="font-weight:800;font-size:13px;margin:14px 0 4px">2. Bảng nâng cấp Paraphrase Band 5.0 → 6.5 → 8.0</div>
        <div class="v76-grid cols-2">
          ${paraList.map((p) => `
            <div class="v76-item">
              <div style="font-size:12.5px;line-height:1.5">
                <span style="opacity:.75">${esc(p.b5)}</span> → <b>${esc(p.b65)}</b> → <strong style="color:var(--accent)">${esc(p.b8)}</strong>
              </div>
              <div style="font-size:12px"><em>“${esc(p.ex)}”</em> <button type="button" class="v76-btn" data-v78-ex="${esc(p.ex)}" style="padding:1px 6px;min-height:24px">🔊</button></div>
            </div>
          `).join('')}
        </div>

        <div style="font-weight:800;font-size:13px;margin:14px 0 4px">3. Cặp từ dễ nhầm &amp; Word Family (n / v / adj / adv)</div>
        <div class="v76-grid cols-2">
          ${pairList.map((pr) => `
            <div class="v76-item">
              <div style="font-weight:800;color:var(--accent);font-size:13.5px">${esc(pr.head)}</div>
              <div style="font-size:12.5px;line-height:1.45">${esc(pr.tip)}</div>
            </div>
          `).join('')}
        </div>

        <div style="font-weight:800;font-size:13px;margin:14px 0 4px">4. Cụm nói tự nhiên như người bản xứ &amp; câu nối mượt</div>
        <div class="v76-grid cols-2">
          ${spList.map((s) => `
            <div class="v76-item">
              <div class="v76-item-top">
                <div class="v76-en" style="color:var(--accent)">${esc(s.p)}</div>
                <button type="button" class="v76-btn pri" data-v78-ex="${esc(s.ex)}" style="padding:2px 8px;min-height:26px">UK</button>
              </div>
              <div style="font-size:12.5px">🇻🇳 <strong>${esc(s.vi)}</strong></div>
              <div style="font-size:12px"><em>“${esc(s.ex)}”</em></div>
            </div>
          `).join('')}
        </div>
      `;

      card.querySelectorAll('[data-v78-uk]').forEach((btn) => { btn.onclick = () => say(btn.dataset.v78Uk, 'en-GB', 0.92); });
      card.querySelectorAll('[data-v78-us]').forEach((btn) => { btn.onclick = () => say(btn.dataset.v78Us, 'en-US', 0.92); });
      card.querySelectorAll('[data-v78-ex]').forEach((btn) => { btn.onclick = () => say(btn.dataset.v78Ex, 'en-GB', 0.88); });
    };

    renderers.push(render);
    render();
    const after = document.getElementById('v76-band-vocab');
    if (after && after.nextSibling) tab.insertBefore(card, after.nextSibling);
    else tab.appendChild(card);
  }

  function mountExamDrills() {
    // Listening
    const lt = document.getElementById('tab-listening');
    if (lt && !document.getElementById('v78-listen-lab')) {
      const card = document.createElement('div');
      card.id = 'v78-listen-lab';
      card.className = 'v76-card';
      const rL = () => {
        const b = getBand();
        const t = D_LISTEN[b];
        card.innerHTML = `
          <div class="v76-head">
            <div><span class="v51-j-badge">🎧 v78 · BÀI LUYỆN NGHE MỚI · ${esc(BAND_LABELS[b].toUpperCase())}</span><h3 class="v76-title">${esc(t.title)}</h3></div>
            <div class="v76-btns">
              <button type="button" class="v76-btn pri" id="v78-l-uk">🔊 UK</button>
              <button type="button" class="v76-btn" id="v78-l-sl">🐢 Chậm</button>
            </div>
          </div>
          <div style="font-size:13px;font-weight:700;margin-bottom:6px">${esc(t.q)}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <input type="text" class="v76-input" id="v78-l-in" placeholder="Gõ đáp án nghe được..." style="flex:1;min-width:180px" />
            <button type="button" class="v76-btn pri" id="v78-l-chk">Kiểm tra</button>
          </div>
          <div id="v78-l-fb"></div>
        `;
        card.querySelector('#v78-l-uk').onclick = () => say(t.script, 'en-GB', 0.92);
        card.querySelector('#v78-l-sl').onclick = () => say(t.script, 'en-GB', 0.74);
        const chk = () => {
          const ok = t.ans.some((a) => norm(a) === norm(card.querySelector('#v78-l-in').value));
          card.querySelector('#v78-l-fb').innerHTML = `<div class="v76-fb ${ok ? 'ok' : 'bad'}">${ok ? '✅ Chuẩn xác!' : `❌ Đáp án đúng: <b>${esc(t.ans[0])}</b>.`} ${esc(t.exp)}</div>`;
        };
        card.querySelector('#v78-l-chk').onclick = chk;
        card.querySelector('#v78-l-in').onkeydown = (e) => { if (e.key === 'Enter') chk(); };
      };
      renderers.push(rL); rL(); lt.appendChild(card);
    }

    // Reading
    const rt = document.getElementById('tab-reading');
    if (rt && !document.getElementById('v78-read-lab')) {
      const card = document.createElement('div');
      card.id = 'v78-read-lab';
      card.className = 'v76-card';
      const rR = () => {
        const b = getBand();
        const t = D_READ[b];
        card.innerHTML = `
          <div class="v76-head"><div><span class="v51-j-badge">📖 v78 · BÀI ĐỌC TFNG MỚI · ${esc(BAND_LABELS[b].toUpperCase())}</span><h3 class="v76-title">${esc(t.title)}</h3></div></div>
          <div class="v76-passage" id="v78-r-pas">${esc(t.pre)}${esc(t.ev)}${esc(t.post)}</div>
          <div style="font-size:13px;font-weight:700;margin:8px 0 6px">${esc(t.q)}</div>
          <div class="v76-btns">${t.opts.map((o) => `<button type="button" class="v76-btn" data-v78-ro="${esc(o)}">${esc(o)}</button>`).join('')}</div>
          <div id="v78-r-fb"></div>
        `;
        card.querySelectorAll('[data-v78-ro]').forEach((btn) => {
          btn.onclick = () => {
            const ok = btn.dataset.v78Ro === t.ok;
            card.querySelector('#v78-r-pas').innerHTML = `${esc(t.pre)}<mark class="v76-ev-hl">${esc(t.ev)}</mark>${esc(t.post)}`;
            card.querySelector('#v78-r-fb').innerHTML = `<div class="v76-fb ${ok ? 'ok' : 'bad'}">${ok ? '✅ Chính xác!' : `❌ Đáp án: <b>${t.ok}</b>.`} ${esc(t.exp)}</div>`;
          };
        });
      };
      renderers.push(rR); rR(); rt.appendChild(card);
    }

    // Writing
    const wt = document.getElementById('tab-writing');
    if (wt && !document.getElementById('v78-write-lab')) {
      const card = document.createElement('div');
      card.id = 'v78-write-lab';
      card.className = 'v76-card';
      const rW = () => {
        const b = getBand();
        const t = D_WRITE[b];
        card.innerHTML = `
          <div class="v76-head"><div><span class="v51-j-badge">✍️ v78 · THỬ THÁCH NÂNG CẤP CÂU · ${esc(BAND_LABELS[b].toUpperCase())}</span><h3 class="v76-title">Nhìn câu lỗi → bấm xem bản nâng cấp chuẩn &amp; lý do tiếng Việt</h3></div></div>
          <div class="v76-item"><strong style="color:#b91c1c">Câu cần sửa:</strong> <em>“${esc(t.bad)}”</em></div>
          <div class="v76-btns" style="margin-top:8px">
            <button type="button" class="v76-btn pri" id="v78-w-rev">Xem bản nâng cấp</button>
            <button type="button" class="v76-btn" id="v78-w-say">🔊 Nghe bản chuẩn</button>
          </div>
          <div id="v78-w-out"></div>
        `;
        card.querySelector('#v78-w-say').onclick = () => say(t.good, 'en-GB', 0.9);
        card.querySelector('#v78-w-rev').onclick = () => {
          card.querySelector('#v78-w-out').innerHTML = `<div class="v76-explain-panel"><strong style="color:#15803d">Bản chuẩn:</strong> “${esc(t.good)}”<div style="margin-top:3px">💡 ${esc(t.why)}</div></div>`;
        };
      };
      renderers.push(rW); rW(); wt.appendChild(card);
    }

    // Speaking
    const st = document.getElementById('tab-speaking');
    if (st && !document.getElementById('v78-speak-lab')) {
      const card = document.createElement('div');
      card.id = 'v78-speak-lab';
      card.className = 'v76-card';
      const rS = () => {
        const b = getBand();
        const t = D_SPEAK[b];
        card.innerHTML = `
          <div class="v76-head">
            <div><span class="v51-j-badge">🎙️ v78 · ĐỀ SPEAKING ${esc(t.part)} · ${esc(BAND_LABELS[b].toUpperCase())}</span><h3 class="v76-title">${esc(t.q)}</h3></div>
            <div class="v76-btns">
              <button type="button" class="v76-btn pri" id="v78-s-uk">🔊 UK</button>
              <button type="button" class="v76-btn" id="v78-s-sl">🐢 Chậm</button>
            </div>
          </div>
          <div class="v76-item"><strong>Khung trả lời gợi ý:</strong> <em>“${esc(t.frame)}”</em></div>
        `;
        card.querySelector('#v78-s-uk').onclick = () => say(t.frame, 'en-GB', 0.92);
        card.querySelector('#v78-s-sl').onclick = () => say(t.frame, 'en-GB', 0.72);
      };
      renderers.push(rS); rS(); st.appendChild(card);
    }
  }

  function wireBandSync() {
    document.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest && e.target.closest('[data-v76-band]');
      if (!btn) return;
      setTimeout(() => renderers.forEach((fn) => { try { fn(); } catch {} }), 40);
    });
  }

  function boot() {
    injectV78Vocab();
    wireBandSync();
    setTimeout(() => {
      mountVocabExpansion();
      mountExamDrills();
    }, 1050);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
