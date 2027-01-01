/* ==========================================================================
   Lucas Band 8.0 — Upgrade v69 (IELTS Ngọc Bách 2027 Signature Edition):
   1. Interactive Paraphrase Practice Lab (How to Paraphrase in IELTS)
   2. 2-Minute Essay Plan + Parallel EN/VI Translation (2026–2027 Real Exam Topics)
   3. +30 Curated IELTS Ngọc Bách Band 6.0–8.5 Topic Vocabulary & Collocations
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
     1. +30 IELTS NGỌC BÁCH BAND 6.0–8.5 TOPIC VOCABULARY & COLLOCATIONS
     ======================================================================== */
  const V69_NB_VOCAB = [
    // Society & Welfare
    { word: 'social cohesion', ipa: '/ˈsəʊ.ʃəl kəʊˈhiː.ʒən/', pos: 'colloc', band: '7.5', topic: 'Society & Culture', reg: 'academic', meaning: 'sự gắn kết bền chặt trong cộng đồng xã hội', col: 'strengthen local social cohesion', ex: 'Neighborhood festivals and community gardens strengthen social cohesion.', exVi: 'Các lễ hội khu phố và vườn cộng đồng giúp tăng cường sự gắn kết xã hội.', syn: 'community unity', tip: 'Cụm tủ IELTS Ngọc Bách chủ đề Society & Urban Life.' },
    { word: 'social mobility', ipa: '/ˈsəʊ.ʃəl məʊˈbɪl.ə.ti/', pos: 'colloc', band: '7.5', topic: 'Education', reg: 'academic', meaning: 'sự dịch chuyển / thăng tiến tầng lớp xã hội', col: 'promote upward social mobility', ex: 'Affordable higher education promotes upward social mobility for rural youth.', exVi: 'Giáo dục đại học giá hợp lý thúc đẩy sự thăng tiến xã hội cho thanh niên nông thôn.', syn: 'economic advancement', tip: 'Dùng cực sáng ở đề Education & Income Inequality.' },
    { word: 'public welfare', ipa: '/ˈpʌb.lɪk ˈwel.feər/', pos: 'colloc', band: '7.0', topic: 'Government & Policy', reg: 'academic', meaning: 'phúc lợi công cộng dành cho người dân', col: 'prioritize essential public welfare', ex: 'Governments should prioritize public welfare over prestige megaprojects.', exVi: 'Chính phủ nên ưu tiên phúc lợi công cộng hơn các siêu dự án phô trương.', syn: 'social well-being', tip: 'Collocation xương sống cho mọi đề Government Spending.' },
    { word: 'ageing population', ipa: '/ˈeɪ.dʒɪŋ ˌpɒp.jəˈleɪ.ʃən/', pos: 'colloc', band: '7.0', topic: 'Aging & Healthcare (2026)', reg: 'academic', meaning: 'dân số già hóa nhanh', col: 'cope with an ageing population', ex: 'An ageing population places mounting pressure on national healthcare budgets.', exVi: 'Dân số già hóa đặt áp lực ngày càng lớn lên ngân sách y tế quốc gia.', syn: 'demographic ageing', tip: 'Đề thi thật ra liên tục giai đoạn 2026–2027.' },
    { word: 'income inequality', ipa: '/ˈɪŋ.kʌm ˌɪn.ɪˈkwɒl.ə.ti/', pos: 'colloc', band: '7.0', topic: 'Work & Economy', reg: 'academic', meaning: 'bất bình đẳng thu nhập giàu nghèo', col: 'narrow widening income inequality', ex: 'Progressive taxation and vocational training help narrow income inequality.', exVi: 'Thuế lũy tiến và đào tạo nghề giúp thu hẹp bất bình đẳng thu nhập.', syn: 'wealth gap', tip: 'Thay thế chuẩn học thuật cho "rich and poor gap".' },

    // Health & Lifestyle
    { word: 'preventive healthcare', ipa: '/prɪˈven.tɪv ˈhelθ.keər/', pos: 'colloc', band: '7.5', topic: 'Health', reg: 'academic', meaning: 'y tế dự phòng (phòng bệnh hơn chữa bệnh)', col: 'invest heavily in preventive healthcare', ex: 'Investing in preventive healthcare cuts long-term hospital overcrowding.', exVi: 'Đầu tư vào y tế dự phòng giúp giảm tình trạng quá tải bệnh viện về lâu dài.', syn: 'disease prevention', tip: 'Cụm ăn điểm Band 8.0 cho đề Health & Government Budget.' },
    { word: 'sedentary lifestyle', ipa: '/ˈsed.ən.tər.i ˈlaɪf.staɪl/', pos: 'colloc', band: '7.0', topic: 'Health', reg: 'academic', meaning: 'lối sống ít vận động, ngồi nhiều', col: 'adopt an unhealthy sedentary lifestyle', ex: 'Desk-bound jobs and long commutes encourage a sedentary lifestyle.', exVi: 'Công việc bàn giấy và đi làm xa thúc đẩy lối sống ít vận động.', syn: 'inactive routine', tip: 'Collocation tủ số 1 chủ đề Health & Obesity.' },
    { word: 'nutritional deficiency', ipa: '/njuːˈtrɪʃ.ən.əl dɪˈfɪʃ.ən.si/', pos: 'colloc', band: '7.5', topic: 'Health', reg: 'academic', meaning: 'sự thiếu hụt chất dinh dưỡng thiết yếu', col: 'prevent childhood nutritional deficiencies', ex: 'Relying on ultra-processed meals often leads to nutritional deficiencies.', exVi: 'Phụ thuộc vào đồ ăn siêu chế biến thường dẫn tới thiếu hụt dinh dưỡng.', syn: 'malnutrition', tip: 'Nâng cấp từ "lack of nutrients" lên Band 8.0.' },
    { word: 'psychological resilience', ipa: '/ˌsaɪ.kəˈlɒdʒ.ɪ.kəl rɪˈzɪl.jəns/', pos: 'colloc', band: '8.0', topic: 'Mental Health & Sleep (2026)', reg: 'academic', meaning: 'sức bật tinh thần, khả năng vững vàng trước biến cố', col: 'build lasting psychological resilience', ex: 'Overcoming small setbacks early helps teenagers build psychological resilience.', exVi: 'Vượt qua những vấp ngã nhỏ từ sớm giúp thanh thiếu niên rèn sức bật tinh thần.', syn: 'mental toughness', tip: 'Cụm C2 cực hay cho đề Mental Health & Parenting.' },
    { word: 'health-conscious', ipa: '/ˈhelθˌkɒn.ʃəs/', pos: 'adj', band: '6.5', topic: 'Health', reg: 'core', meaning: 'có ý thức cao trong việc giữ gìn sức khỏe', col: 'become increasingly health-conscious', ex: 'Younger consumers are becoming far more health-conscious about sugar intake.', exVi: 'Người tiêu dùng trẻ ngày càng có ý thức giữ sức khỏe hơn về lượng đường nạp vào.', syn: 'wellness-minded', tip: 'Tính từ ghép dùng mượt ở cả Speaking và Writing.' },

    // Work & Economy
    { word: 'occupational burnout', ipa: '/ˌɒk.jəˈpeɪ.ʃən.əl ˈbɜːn.aʊt/', pos: 'colloc', band: '7.5', topic: 'Future of Work (2026)', reg: 'academic', meaning: 'tình trạng kiệt sức nghề nghiệp kéo dài', col: 'prevent severe occupational burnout', ex: 'Unrealistic deadlines and constant emails trigger occupational burnout.', exVi: 'Hạn chót phi thực tế và email liên tục gây ra kiệt sức nghề nghiệp.', syn: 'workplace exhaustion', tip: 'Collocation chuẩn 2026–2027 cho đề Work-Life Balance.' },
    { word: 'employee retention', ipa: '/ɪmˈplɔɪ.iː rɪˈten.ʃən/', pos: 'colloc', band: '7.5', topic: 'Work & Economy', reg: 'academic', meaning: 'khả năng giữ chân nhân viên giỏi gắn bó lâu dài', col: 'improve long-term employee retention', ex: 'Supportive leadership and fair bonuses dramatically boost employee retention.', exVi: 'Lãnh đạo biết lắng nghe và thưởng công bằng giúp tăng mạnh khả năng giữ chân nhân sự.', syn: 'staff loyalty', tip: 'Thay thế Band 8.0 cho "keep workers in the company".' },
    { word: 'workplace autonomy', ipa: '/ˈwɜːk.pleɪs ɔːˈtɒn.ə.mi/', pos: 'colloc', band: '7.5', topic: 'Future of Work (2026)', reg: 'academic', meaning: 'quyền tự chủ trong cách tổ chức công việc', col: 'grant greater workplace autonomy', ex: 'Granting workplace autonomy sparks creativity and lowers staff turnover.', exVi: 'Trao quyền tự chủ công việc khơi dậy sáng tạo và giảm tỷ lệ nghỉ việc.', syn: 'job independence', tip: 'Cụm cực đắt giá cho đề Remote Work & Management.' },
    { word: 'career progression', ipa: '/kəˈrɪər prəˈɡreʃ.ən/', pos: 'colloc', band: '7.0', topic: 'Work & Economy', reg: 'academic', meaning: 'lộ trình thăng tiến trong sự nghiệp', col: 'clear opportunities for career progression', ex: 'Many graduates value clear career progression as much as starting pay.', exVi: 'Nhiều sinh viên mới ra trường coi trọng lộ trình thăng tiến ngang với lương khởi điểm.', syn: 'career advancement', tip: 'Dùng tốt ở cả Speaking Part 1–3 và Writing Task 2.' },
    { word: 'economic productivity', ipa: '/ˌiː.kəˈnɒm.ɪk ˌprɒd.ʌkˈtɪv.ə.ti/', pos: 'colloc', band: '7.0', topic: 'Work & Economy', reg: 'academic', meaning: 'năng suất lao động và hiệu quả kinh tế', col: 'enhance national economic productivity', ex: 'Upgrading high-speed rail networks enhances regional economic productivity.', exVi: 'Nâng cấp mạng lưới đường sắt cao tốc nâng cao năng suất kinh tế vùng.', syn: 'output efficiency', tip: 'Collocation chuẩn cho đề Infrastructure & Education.' },

    // Environment & Technology
    { word: 'stringent regulations', ipa: '/ˈstrɪn.dʒənt ˌreɡ.jəˈleɪ.ʃənz/', pos: 'colloc', band: '7.5', topic: 'Environment', reg: 'academic', meaning: 'các quy định pháp luật nghiêm ngặt chặt chẽ', col: 'enforce stringent environmental regulations', ex: 'Authorities must enforce stringent regulations on industrial wastewater.', exVi: 'Cơ quan chức năng phải thực thi các quy định nghiêm ngặt về nước thải công nghiệp.', syn: 'strict laws', tip: 'Cụm tủ IELTS Ngọc Bách thay cho "strict rules"!' },
    { word: 'depletion of natural resources', ipa: '/dɪˈpliː.ʃən əv ˈnætʃ.rəl rɪˈzɔː.sɪz/', pos: 'colloc', band: '8.0', topic: 'Environment', reg: 'academic', meaning: 'sự cạn kiệt các nguồn tài nguyên thiên nhiên', col: 'slow the depletion of natural resources', ex: 'Circular manufacturing slows the rapid depletion of natural resources.', exVi: 'Sản xuất tuần hoàn làm chậm tốc độ cạn kiệt tài nguyên thiên nhiên.', syn: 'resource exhaustion', tip: 'Cụm Band 8.0 chuẩn cho đề Environment & Overconsumption.' },
    { word: 'technological advancements', ipa: '/ˌtek.nəˈlɒdʒ.ɪ.kəl ədˈvɑːns.mənts/', pos: 'colloc', band: '7.0', topic: 'Technology', reg: 'academic', meaning: 'những bước tiến vượt bậc về công nghệ', col: 'rapid modern technological advancements', ex: 'Recent technological advancements have transformed medical diagnostics.', exVi: 'Những tiến bộ công nghệ gần đây đã làm thay đổi hẳn chẩn đoán y khoa.', syn: 'tech breakthroughs', tip: 'Thay thế cực mượt cho "new technology" ở mở bài Task 2.' },
    { word: 'resource allocation', ipa: '/rɪˈzɔːs ˌæl.əˈkeɪ.ʃən/', pos: 'colloc', band: '7.5', topic: 'Government & Policy', reg: 'academic', meaning: 'việc phân bổ ngân sách và nguồn lực hợp lý', col: 'ensure transparent resource allocation', ex: 'Transparent resource allocation ensures rural schools receive modern labs.', exVi: 'Phân bổ nguồn lực minh bạch đảm bảo trường vùng sâu có phòng thí nghiệm hiện đại.', syn: 'budget distribution', tip: 'Cụm tủ Ngọc Bách cho mọi đề Government Budget.' },
    { word: 'peer pressure', ipa: '/ˈpɪər ˌpreʃ.ər/', pos: 'colloc', band: '6.5', topic: 'Education', reg: 'core', meaning: 'áp lực đồng trang lứa từ bạn bè cùng tuổi', col: 'resist negative teenage peer pressure', ex: 'Open family conversations help teenagers resist harmful peer pressure.', exVi: 'Trò chuyện cởi mở trong gia đình giúp thanh thiếu niên chống lại áp lực đồng trang lứa xấu.', syn: 'social pressure from peers', tip: 'Đề thi thật IDP cuối 2026 — đầu 2027 rất hay ra lại!' },

    // Speaking Band 8-9 Natural Phrasal Verbs & Expressions (Ngọc Bách style)
    { word: 'catchy melody', ipa: '/ˈkætʃ.i ˈmel.ə.di/', pos: 'colloc', band: '6.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'giai điệu bắt tai, nghe một lần là nhớ', col: 'a super catchy upbeat melody', ex: 'That song became a hit instantly thanks to its catchy melody.', exVi: 'Bài hát đó lập tức thành hit nhờ giai điệu cực kỳ bắt tai.', syn: 'memorable tune', tip: 'Cụm tủ Ngọc Bách cho đề Speaking Part 2 "Describe a song"!' },
    { word: 'relate to', ipa: '/rɪˈleɪt tuː/', pos: 'phrasal', band: '6.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'cảm thấy đồng cảm, thấy giống câu chuyện của mình', col: 'easily relate to the lyrics', ex: 'Many young listeners relate to the song because it talks about starting over.', exVi: 'Nhiều khán giả trẻ đồng cảm với bài hát vì nó nói về việc bắt đầu lại.', syn: 'identify with', tip: 'Động từ Speaking siêu tự nhiên cho chủ đề Music, Movies & Books.' },
    { word: 'appreciate', ipa: '/əˈpriː.ʃi.eɪt/', pos: 'v', band: '6.0-6.5', topic: 'Native Speaking', reg: 'core', meaning: 'trân trọng, biết ơn sâu sắc giá trị của điều gì', col: 'truly appreciate their selfless support', ex: 'I deeply appreciate the patient guidance my parents gave me during exams.', exVi: 'Tôi vô cùng trân trọng sự dẫn dắt kiên nhẫn bố mẹ dành cho tôi mùa thi.', syn: 'value, be grateful for', tip: 'Nâng cấp tự nhiên cho "thank / like" trong Speaking Part 2.' },
    { word: 'pump up', ipa: '/pʌmp ʌp/', pos: 'phrasal', band: '6.5', topic: 'Native Speaking', reg: 'spoken', meaning: 'khuấy động tinh thần, tiếp thêm năng lượng hứng khởi', col: 'pump up my energy before running', ex: 'I play energetic rock tracks to pump myself up before a morning workout.', exVi: 'Tôi bật nhạc rock sôi động để tiếp năng lượng trước buổi tập sáng.', syn: 'energize, hype up', tip: 'Phrasal verb bản xứ cực hay cho đề Music & Sports.' },
    { word: 'straight after school', ipa: '/streɪt ˈɑːf.tər skuːl/', pos: 'phrase', band: '6.0-6.5', topic: 'Education', reg: 'core', meaning: 'ngay sau khi tốt nghiệp phổ thông', col: 'enter the workforce straight after school', ex: 'Some teenagers prefer learning a trade straight after school instead of university.', exVi: 'Một số bạn trẻ thích học nghề ngay sau cấp ba thay vì vào đại học.', syn: 'immediately after graduation', tip: 'Cụm từ khóa của đề thi thật Writing "University or a job straight after school".' },
    { word: 'fresh water scarcity', ipa: '/freʃ ˈwɔː.tər ˈskeə.sə.ti/', pos: 'colloc', band: '7.5', topic: 'Environment', reg: 'academic', meaning: 'tình trạng khan hiếm nguồn nước ngọt sạch', col: 'tackle growing fresh water scarcity', ex: 'Drip irrigation helps farmers tackle fresh water scarcity in dry provinces.', exVi: 'Tưới nhỏ giọt giúp nông dân giải quyết tình trạng khan hiếm nước ngọt ở tỉnh khô hạn.', syn: 'clean water shortage', tip: 'Đề thi thật BC cuối 2026 — học cụm này ăn trọn điểm Task 2!' },
    { word: 'remain competitive', ipa: '/rɪˈmeɪn kəmˈpet.ə.tɪv/', pos: 'colloc', band: '7.0', topic: 'Work & Economy', reg: 'academic', meaning: 'duy trì năng lực cạnh tranh trên thị trường', col: 'upgrade skills to remain competitive', ex: 'Workers must continuously reskill to remain competitive in an AI-driven market.', exVi: 'Người lao động phải liên tục cập nhật kỹ năng để giữ sức cạnh tranh thời AI.', syn: 'stay ahead in the market', tip: 'Collocation chuẩn Band 7.5+ cho Speaking Part 3 & Writing.' },
    { word: 'fundamental responsibility', ipa: '/ˌfʌn.dəˈmen.təl rɪˌspɒn.səˈbɪl.ə.ti/', pos: 'colloc', band: '7.5', topic: 'Government & Policy', reg: 'academic', meaning: 'trách nhiệm cốt lõi, nền tảng không thể thoái thác', col: 'bear a fundamental responsibility for', ex: 'Governments bear a fundamental responsibility for ensuring clean drinking water.', exVi: 'Chính phủ mang trách nhiệm cốt lõi trong việc đảm bảo nước uống sạch.', syn: 'core duty', tip: 'Cụm mở đoạn Body Task 2 cực mạnh chuẩn Ngọc Bách.' },
    { word: 'unsustainable consumption', ipa: '/ˌʌn.səˈsteɪ.nə.bəl kənˈsʌmp.ʃən/', pos: 'colloc', band: '8.0', topic: 'Environment', reg: 'academic', meaning: 'thói quen tiêu dùng thiếu bền vững gây hại môi trường', col: 'curb unsustainable consumption patterns', ex: 'Fast fashion fuels unsustainable consumption patterns and massive textile waste.', exVi: 'Thời trang nhanh thúc đẩy thói quen tiêu dùng thiếu bền vững và rác thải dệt may khổng lồ.', syn: 'wasteful consumerism', tip: 'Cụm Band 8.0+ cực đắt cho đề Environment & Shopping.' },
    { word: 'social integration', ipa: '/ˈsəʊ.ʃəl ˌɪn.tɪˈɡreɪ.ʃən/', pos: 'colloc', band: '7.5', topic: 'Society & Culture', reg: 'academic', meaning: 'sự hòa nhập cộng đồng xã hội', col: 'support smooth social integration', ex: 'Free local language courses accelerate social integration for new immigrants.', exVi: 'Các khóa học ngôn ngữ miễn phí giúp người nhập cư mới hòa nhập xã hội nhanh hơn.', syn: 'community inclusion', tip: 'Từ vựng học thuật ăn điểm chủ đề Immigration & Languages.' },

    // --- +30 CỤM TỪ VỰNG CHẤT LƯỢNG CAO TRẢI ĐỀU CÁC BAND (0-3.5 → 8.0+) ---
    // Band 0-3.5 (5)
    { word: 'get up early', ipa: '/ɡet ʌp ˈɜː.li/', pos: 'phrase', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'thức dậy sớm vào buổi sáng', col: 'get up early on weekdays', ex: 'I try to get up early every morning to review English for ten minutes.', exVi: 'Tôi cố thức dậy sớm mỗi sáng để ôn tiếng Anh mười phút.', syn: 'wake up early', tip: 'Cụm xương sống cho Speaking Part 1 chủ đề Daily Routine.' },
    { word: 'take a break', ipa: '/teɪk ə breɪk/', pos: 'phrase', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'nghỉ giải lao một lát cho đỡ mệt', col: 'take a short five-minute break', ex: 'Remember to take a short break after every twenty-five minutes of study.', exVi: 'Hãy nhớ nghỉ giải lao ngắn sau mỗi hai mươi lăm phút học tập.', syn: 'rest briefly', tip: 'Dùng "TAKE a break", không nói "do a break"!' },
    { word: 'go for a walk', ipa: '/ɡəʊ fɔːr ə wɔːk/', pos: 'phrase', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'đi dạo bộ thư giãn', col: 'go for an evening walk', ex: 'My parents love going for a walk around the lake after dinner.', exVi: 'Bố mẹ tôi thích đi dạo quanh hồ sau bữa tối.', syn: 'stroll outdoors', tip: 'Tự nhiên hơn hẳn so với nói "I walk" đơn lẻ.' },
    { word: 'save money', ipa: '/seɪv ˈmʌn.i/', pos: 'phrase', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'tiết kiệm tiền bạc', col: 'save money for future travel', ex: 'Cooking meals at home helps university students save money every month.', exVi: 'Tự nấu ăn ở nhà giúp sinh viên đại học tiết kiệm tiền mỗi tháng.', syn: 'cut expenses', tip: 'Cụm cơ bản cực hay ghép với "for + mục đích" (save money for a laptop).' },
    { word: 'make friends', ipa: '/meɪk frendz/', pos: 'phrase', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'kết bạn làm quen với người mới', col: 'easily make new friends', ex: 'Joining a sports club is a great way to make friends in a new city.', exVi: 'Tham gia câu lạc bộ thể thao là cách tuyệt vời để kết bạn ở thành phố mới.', syn: 'build friendships', tip: 'Luôn dùng động từ "MAKE friends", không dùng "do friends".' },

    // Band 3.5-4.5 (5)
    { word: 'pay attention to', ipa: '/peɪ əˈten.ʃən tuː/', pos: 'phrase', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'chú ý tập trung kỹ vào điều gì', col: 'pay close attention to pronunciation', ex: 'Learners should pay close attention to word stress when shadowing.', exVi: 'Người học nên chú ý kỹ đến trọng âm từ khi luyện nhại theo băng.', syn: 'focus closely on', tip: 'Ghép cực đẹp: "pay CLOSE attention TO + N/V-ing".' },
    { word: 'take part in', ipa: '/teɪk pɑːt ɪn/', pos: 'phrase', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'tham gia vào (hoạt động, cuộc thi, sự kiện)', col: 'actively take part in workshops', ex: 'Hundreds of volunteers took part in cleaning the coastal beach last Sunday.', exVi: 'Hàng trăm tình nguyện viên đã tham gia dọn sạch bãi biển Chủ nhật tuần trước.', syn: 'participate in, join', tip: 'Paraphrase chuẩn cho "join" trong cả Speaking và Writing.' },
    { word: 'keep fit', ipa: '/kiːp fɪt/', pos: 'phrase', band: '3.5-4.5', topic: 'Health', reg: 'spoken', meaning: 'giữ dáng, duy trì thể lực khỏe khoắn', col: 'swim twice a week to keep fit', ex: 'Cycling to the office is a simple way to keep fit without paying gym fees.', exVi: 'Đạp xe đi làm là cách đơn giản giữ thể lực mà không tốn tiền tập gym.', syn: 'stay in shape', tip: 'Cụm bản xứ siêu gọn cho chủ đề Sports & Health.' },
    { word: 'spend quality time', ipa: '/spend ˈkwɒl.ə.ti taɪm/', pos: 'colloc', band: '3.5-4.5', topic: 'Society & Culture', reg: 'spoken', meaning: 'dành thời gian chất lượng trọn vẹn bên nhau', col: 'spend quality time with family', ex: 'Putting phones away during dinner lets families spend quality time together.', exVi: 'Cất điện thoại khi ăn tối giúp gia đình có khoảng thời gian chất lượng bên nhau.', syn: 'bond meaningfully', tip: 'Nâng cấp từ "spend time" lên Band 6.5 ngay lập tức!' },
    { word: 'get stuck in traffic', ipa: '/ɡet stʌk ɪn ˈtræf.ɪk/', pos: 'phrase', band: '3.5-4.5', topic: 'Urbanization', reg: 'spoken', meaning: 'bị kẹt cứng trong dòng xe cộ', col: 'hate getting stuck in traffic', ex: 'Leaving twenty minutes earlier helps me avoid getting stuck in rush-hour traffic.', exVi: 'Đi sớm hơn hai mươi phút giúp tôi tránh bị kẹt cứng giờ cao điểm.', syn: 'be caught in congestion', tip: 'Cụm Speaking tự nhiên nhất khi nói về giao thông đô thị.' },

    // Band 5.0-5.5 (5)
    { word: 'heavy workload', ipa: '/ˈhev.i ˈwɜːk.ləʊd/', pos: 'colloc', band: '5.0-5.5', topic: 'Work & Economy', reg: 'core', meaning: 'khối lượng công việc/học tập nặng nề', col: 'struggle with a heavy workload', ex: 'High school students often face a heavy workload before national exams.', exVi: 'Học sinh cấp ba thường đối mặt khối lượng bài vở nặng trước kỳ thi quốc gia.', syn: 'demanding schedule', tip: 'Collocation tủ thay cho "too much work" trong Speaking & Writing.' },
    { word: 'cost of living', ipa: '/kɒst əv ˈlɪv.ɪŋ/', pos: 'colloc', band: '5.0-5.5', topic: 'Work & Economy', reg: 'core', meaning: 'chi phí sinh hoạt hằng ngày', col: 'cope with the rising cost of living', ex: 'The high cost of living pushes many young families toward suburban towns.', exVi: 'Chi phí sinh hoạt cao đẩy nhiều gia đình trẻ chuyển ra các thị trấn ngoại ô.', syn: 'living expenses', tip: 'Cụm bắt buộc thuộc cho chủ đề Cities & Economy.' },
    { word: 'sense of belonging', ipa: '/sens əv bɪˈlɒŋ.ɪŋ/', pos: 'colloc', band: '5.0-5.5', topic: 'Society & Culture', reg: 'core', meaning: 'cảm giác thuộc về, gắn bó với tập thể', col: 'foster a warm sense of belonging', ex: 'Community sports clubs give newcomers a genuine sense of belonging.', exVi: 'Câu lạc bộ thể thao cộng đồng mang lại cho người mới đến cảm giác gắn bó thực sự.', syn: 'feeling of inclusion', tip: 'Cụm cực đắt điểm cho chủ đề Hometown, Friends & Society.' },
    { word: 'raise awareness', ipa: '/reɪz əˈweə.nəs/', pos: 'colloc', band: '5.0-5.5', topic: 'Environment', reg: 'academic', meaning: 'nâng cao nhận thức cộng đồng', col: 'launch campaigns to raise awareness', ex: 'Short documentaries can quickly raise public awareness about marine pollution.', exVi: 'Phim tài liệu ngắn có thể nhanh chóng nâng cao nhận thức cộng đồng về ô nhiễm biển.', syn: 'educate the public', tip: 'Luôn đi với giới từ "about" hoặc "of" (raise awareness ABOUT...).' },
    { word: 'hands-on experience', ipa: '/ˌhændzˈɒn ɪkˈspɪə.ri.əns/', pos: 'colloc', band: '5.0-5.5', topic: 'Education', reg: 'core', meaning: 'kinh nghiệm thực hành trực tiếp thực tế', col: 'gain valuable hands-on experience', ex: 'Science labs give students hands-on experience beyond textbook theory.', exVi: 'Phòng thí nghiệm cho học sinh trải nghiệm thực hành vượt xa lý thuyết sách vở.', syn: 'practical experience', tip: 'Cụm Band 7.0+ cực hợp đề University vs Vocational Training.' },

    // Band 6.0-6.5 (5)
    { word: 'bridge the gap', ipa: '/brɪdʒ ðə ɡæp/', pos: 'colloc', band: '6.0-6.5', topic: 'Society & Culture', reg: 'core', meaning: 'thu hẹp khoảng cách (giàu nghèo, thế hệ, vùng miền)', col: 'bridge the digital generation gap', ex: 'Shared family hobbies help bridge the generation gap between grandparents and teens.', exVi: 'Sở thích chung của gia đình giúp thu hẹp khoảng cách thế hệ giữa ông bà và cháu.', syn: 'narrow the divide', tip: 'Collocation siêu linh hoạt dùng cho Education, Tech & Family.' },
    { word: 'take decisive action', ipa: '/teɪk dɪˈsaɪ.sɪv ˈæk.ʃən/', pos: 'colloc', band: '6.0-6.5', topic: 'Government & Policy', reg: 'academic', meaning: 'hành động dứt khoát, quyết liệt kịp thời', col: 'take decisive action on climate', ex: 'City leaders must take decisive action to modernize aging drainage systems.', exVi: 'Lãnh đạo thành phố phải hành động quyết liệt để hiện đại hóa hệ thống thoát nước cũ.', syn: 'act firmly', tip: 'Thay thế Band 7.5+ cho "do something quickly" trong kết bài Task 2.' },
    { word: 'strike a balance', ipa: '/straɪk ə ˈbæl.əns/', pos: 'colloc', band: '6.0-6.5', topic: 'Work & Economy', reg: 'core', meaning: 'đạt được điểm cân bằng hài hòa giữa 2 phía', col: 'strike a balance between work and rest', ex: 'Modern cities must strike a balance between economic growth and green space.', exVi: 'Các thành phố hiện đại phải cân bằng giữa tăng trưởng kinh tế và không gian xanh.', syn: 'find equilibrium', tip: 'Cụm tủ vàng cho mọi đề Discuss Both Views!' },
    { word: 'curb carbon emissions', ipa: '/kɜːb ˈkɑː.bən ɪˈmɪʃ.ənz/', pos: 'colloc', band: '6.0-6.5', topic: 'Environment', reg: 'academic', meaning: 'kiềm chế, cắt giảm lượng khí thải carbon', col: 'policies to curb carbon emissions', ex: 'Electrifying public buses is a proven way to curb urban carbon emissions.', exVi: 'Điện hóa xe buýt công cộng là cách đã được chứng minh để giảm khí thải carbon đô thị.', syn: 'slash greenhouse gases', tip: 'Động từ "curb" = kiềm chế vấn đề xấu, ăn điểm Lexical Resource mạnh!' },
    { word: 'lifelong learning', ipa: '/ˌlaɪf.lɒŋ ˈlɜː.nɪŋ/', pos: 'colloc', band: '6.0-6.5', topic: 'Education', reg: 'academic', meaning: 'tinh thần học tập suốt đời không ngừng nghỉ', col: 'embrace the habit of lifelong learning', ex: 'Rapid shifts in software make lifelong learning essential for every career.', exVi: 'Thay đổi nhanh của phần mềm khiến việc học suốt đời trở nên thiết yếu với mọi nghề.', syn: 'continuous education', tip: 'Từ khóa cực sáng cho đề Education & Future of Work.' },

    // Band 7.0 (5)
    { word: 'stem the tide', ipa: '/stem ðə taɪd/', pos: 'idiom', band: '7.0', topic: 'Environment', reg: 'academic', meaning: 'chặn đứng làn sóng xu hướng tiêu cực đang dâng cao', col: 'stem the tide of plastic waste', ex: 'Strict packaging bans are needed to stem the tide of single-use plastics.', exVi: 'Cần lệnh cấm bao bì nghiêm ngặt để chặn đứng làn sóng rác nhựa dùng một lần.', syn: 'halt the spread of', tip: 'Cụm hình ảnh C1 rất sang trong Writing Task 2.' },
    { word: 'bear the brunt of', ipa: '/beər ðə brʌnt əv/', pos: 'colloc', band: '7.0', topic: 'Society & Culture', reg: 'academic', meaning: 'gánh chịu hậu quả nặng nề nhất của việc gì', col: 'low-income families bear the brunt of inflation', ex: 'Coastal fishing villages often bear the brunt of intensifying tropical storms.', exVi: 'Các làng chài ven biển thường gánh chịu hậu quả nặng nề nhất từ bão nhiệt đới mạnh lên.', syn: 'suffer the worst impact of', tip: 'Collocation Band 8.0 cực hay cho chủ đề Climate & Economy.' },
    { word: 'pave the way for', ipa: '/peɪv ðə weɪ fɔːr/', pos: 'colloc', band: '7.0', topic: 'Technology', reg: 'academic', meaning: 'mở đường, đặt nền móng cho bước tiến tiếp theo', col: 'pave the way for cleaner transit', ex: 'Breakthroughs in battery recycling pave the way for affordable electric vehicles.', exVi: 'Đột phá tái chế pin mở đường cho xe điện giá hợp lý hơn.', syn: 'lay the groundwork for', tip: 'Dùng cực mượt để nối nguyên nhân → tác động tích cực lâu dài.' },
    { word: 'reap the rewards', ipa: '/riːp ðə rɪˈwɔːdz/', pos: 'colloc', band: '7.0', topic: 'Education', reg: 'core', meaning: 'gặt hái thành quả xứng đáng về sau', col: 'reap the long-term rewards of discipline', ex: 'Nations that fund early literacy reap the rewards for decades afterward.', exVi: 'Những quốc gia đầu tư đọc viết sớm sẽ gặt hái thành quả suốt nhiều thập kỷ sau.', syn: 'enjoy the benefits', tip: 'Thay thế Band 8.0 cho "get good results"!' },
    { word: 'mounting pressure', ipa: '/ˈmaʊn.tɪŋ ˈpreʃ.ər/', pos: 'colloc', band: '7.0', topic: 'Urbanization', reg: 'academic', meaning: 'áp lực ngày càng chồng chất gia tăng', col: 'face mounting financial pressure', ex: 'Rapid population growth puts mounting pressure on urban hospitals and schools.', exVi: 'Tăng dân số nhanh đặt áp lực ngày càng lớn lên bệnh viện và trường học đô thị.', syn: 'growing strain', tip: 'Tính từ "mounting" ghép cực chuẩn với pressure / concern / evidence.' },

    // Band 7.5-8.0+ (5)
    { word: 'a catalyst for change', ipa: '/ə ˈkæt.əl.ɪst fɔːr tʃeɪndʒ/', pos: 'colloc', band: '7.5', topic: 'Society & Culture', reg: 'academic', meaning: 'chất xúc tác tạo ra sự chuyển biến mạnh mẽ', col: 'serve as a catalyst for positive change', ex: 'Youth-led climate initiatives often serve as a catalyst for municipal policy change.', exVi: 'Các sáng kiến khí hậu do giới trẻ dẫn dắt thường làm chất xúc tác đổi mới chính sách đô thị.', syn: 'spark for reform', tip: 'Cụm C1/C2 giúp câu luận điểm cực sắc bén.' },
    { word: 'strike a chord with', ipa: '/straɪk ə kɔːd wɪð/', pos: 'idiom', band: '7.5', topic: 'Native Speaking', reg: 'core', meaning: 'chạm đúng cảm xúc, tạo sự đồng cảm sâu sắc', col: 'deeply strike a chord with audiences', ex: 'That nostalgic folk song immediately struck a chord with listeners of all ages.', exVi: 'Ca khúc dân ca hoài niệm đó lập tức chạm tới trái tim khán giả mọi lứa tuổi.', syn: 'resonate strongly with', tip: 'Idiom Band 8.0+ tuyệt đẹp cho Speaking Part 2 (Music, Film, Book)!' },
    { word: 'at the expense of', ipa: '/æt ði ɪkˈspens əv/', pos: 'phrase', band: '7.5', topic: 'Work & Economy', reg: 'academic', meaning: 'phải trả giá bằng, đánh đổi bằng sự hy sinh của', col: 'pursue profit at the expense of nature', ex: 'Unchecked industrial expansion should never come at the expense of clean air.', exVi: 'Mở rộng công nghiệp thiếu kiểm soát không bao giờ được đánh đổi bằng bầu không khí sạch.', syn: 'to the detriment of', tip: 'Cụm phản biện chuẩn giám khảo Band 8.0 trong Task 2!' },
    { word: 'a double-edged blessing', ipa: '/ə ˌdʌb.əl edʒd ˈbles.ɪŋ/', pos: 'colloc', band: '8.0', topic: 'Technology', reg: 'academic', meaning: 'một bước tiến mang lại cả lợi ích lẫn rủi ro song hành', col: 'prove to be a double-edged blessing', ex: 'Instant global connectivity has proven to be a double-edged blessing for modern workers.', exVi: 'Kết nối toàn cầu tức thì đã chứng tỏ là bước tiến hai mặt với người đi làm hiện đại.', syn: 'mixed blessing', tip: 'Cụm mở bài Discuss Both Views chuẩn Band 8.5.' },
    { word: 'stand the test of time', ipa: '/stænd ðə test əv taɪm/', pos: 'idiom', band: '8.0', topic: 'Society & Culture', reg: 'core', meaning: 'trường tồn bền vững qua thử thách thời gian', col: 'classic books that stand the test of time', ex: 'Handcrafted wooden architecture and timeless literature easily stand the test of time.', exVi: 'Kiến trúc gỗ thủ công và văn học kinh điển dễ dàng trường tồn qua thử thách thời gian.', syn: 'endure for generations', tip: 'Idiom C2 dùng cực mượt ở cả Speaking Part 2 & Writing Task 2!' }
  ];

  function injectV69Vocab() {
    if (typeof BASE_VOCAB === 'undefined' || !Array.isArray(BASE_VOCAB)) return;
    const map = new Map();
    for (let i = 0; i < BASE_VOCAB.length; i++) {
      const x = BASE_VOCAB[i];
      if (x && x.word) map.set(String(x.word).toLowerCase().trim(), x);
    }
    V69_NB_VOCAB.forEach((it, idx) => {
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
        id: `v69_${idx + 1}`,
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
     2. XƯỞNG THỰC HÀNH PARAPHRASE CHUẨN IELTS NGỌC BÁCH (4 KỸ NĂNG)
     ======================================================================== */
  const PARAPHRASE_DRILLS = [
    {
      skill: 'Task 2 · Đổi Từ đồng nghĩa + Từ loại',
      orig: 'Many young people prefer working immediately after high school instead of going to university.',
      q: 'Chọn câu Paraphrase chuẩn Band 8.0 (không đổi nghĩa gốc):',
      opts: [
        'A growing number of school leavers opt to enter the workforce straight after school rather than pursuing higher education.',
        'All teenagers hate university because jobs give them quick money every day.',
        'Many young people go to high school and then stop studying forever.'
      ],
      ans: 0,
      why: 'Paraphrase chuẩn Ngọc Bách: young people → school leavers · prefer working → opt to enter the workforce · going to university → pursuing higher education.'
    },
    {
      skill: 'Task 1 · Paraphrase mở bài biểu đồ',
      orig: 'The chart shows how much electricity was produced from four energy sources between 2000 and 2020.',
      q: 'Chọn câu mở bài Task 1 chuẩn giám khảo:',
      opts: [
        'The chart talks about electricity in 2000 and 2020 with four sources.',
        'The graph illustrates the proportion of electrical power generated by four distinct energy sources over a twenty-year period.',
        'Four energy sources made all electricity in the world from 2000 to 2020.'
      ],
      ans: 1,
      why: 'shows → illustrates · how much → the proportion of · produced → generated · 2000–2020 → over a twenty-year period.'
    },
    {
      skill: 'Task 2 · Đổi Chủ động → Bị động & Chủ ngữ giả',
      orig: 'Governments should make strict laws to stop factories from polluting rivers.',
      q: 'Chọn câu Paraphrase nâng lên Band 8.0:',
      opts: [
        'It is imperative that stringent regulations be enforced to prevent industrial wastewater from contaminating waterways.',
        'Factories should close down so rivers become clean immediately.',
        'Governments like strict laws for rivers and factories.'
      ],
      ans: 0,
      why: 'Dùng chủ ngữ giả "It is imperative that..." + "stringent regulations be enforced" + "contaminating waterways" giúp tăng cả GRA lẫn LR!'
    },
    {
      skill: 'Reading & Listening · Paraphrase đồng nghĩa',
      orig: 'Residents are becoming increasingly worried about the lack of clean drinking water.',
      q: 'Cụm nào Paraphrase chính xác nhất câu trên trong bài đọc Cambridge?',
      opts: [
        'Citizens are excited to drink more bottled water.',
        'Local communities face mounting concern regarding fresh water scarcity.',
        'Water prices dropped sharply for city households.'
      ],
      ans: 1,
      why: 'increasingly worried → mounting concern · lack of clean drinking water → fresh water scarcity.'
    },
    {
      skill: 'Speaking Part 3 · Paraphrase câu hỏi giám khảo',
      orig: 'Do you think technology makes people less active?',
      q: 'Cách Paraphrase câu mở đầu tự nhiên chuẩn Band 7.5+:',
      opts: [
        'Yes, technology makes people less active very much.',
        'To a large extent, yes — modern digital conveniences have undeniably encouraged a more sedentary lifestyle.',
        'No, people buy smartphones to run faster.'
      ],
      ans: 1,
      why: 'Tránh lặp nguyên câu hỏi của giám khảo! Đổi "less active" → "a more sedentary lifestyle" ăn trọn điểm Lexical Resource.'
    },
    {
      skill: 'Task 1 Process · Paraphrase quy trình',
      orig: 'First, workers collect used plastic bottles and wash them in hot water.',
      q: 'Chọn câu mô tả bước 1 Process chuẩn Band 8.0:',
      opts: [
        'In the initial stage, discarded plastic bottles are gathered and thoroughly cleansed in heated water.',
        'Workers take old bottles and clean them very fast.',
        'Plastic bottles wash themselves in hot water first.'
      ],
      ans: 0,
      why: 'Trong Task 1 Process bắt buộc dùng Bị động ("are gathered and thoroughly cleansed") + từ nối trình tự ("In the initial stage").'
    }
  ];

  /* ========================================================================
     3. DÀN Ý 2 PHÚT + BÀI MẪU SONG NGỮ ĐỀ THI THẬT 2026–2027 (NGỌC BÁCH)
     ======================================================================== */
  const NB_ESSAY_PLANS = [
    {
      topic: 'Đề thi thật IDP · Đại học hay Đi làm ngay sau cấp 3?',
      prompt: 'Some people believe students should go straight to university after school, while others think working for a year first is better. Discuss both views.',
      plan: [
        'Mở bài: Paraphrase đề + nêu quan điểm cân bằng (mỗi lựa chọn hợp từng hoàn cảnh, nhưng trải nghiệm thực tế trước mang lại nhiều lợi ích dài hạn).',
        'Body 1 (Vào ĐH ngay): Giữ đà học thuật liên tục + tốt nghiệp sớm để bắt đầu career progression nhanh hơn.',
        'Body 2 (Đi làm 1 năm trước): Tích lũy kinh nghiệm thực tế, rèn psychological resilience & xác định đúng ngành tránh bỏ học giữa chừng.'
      ],
      en: 'While entering university straight after school preserves academic momentum, taking a gap year to work equips young adults with practical maturity and clearer career goals.',
      vi: 'Trong khi vào đại học ngay sau cấp 3 giúp giữ đà học thuật, dành một năm đi làm trang bị cho người trẻ sự trưởng thành thực tế và mục tiêu nghề nghiệp rõ ràng hơn.',
      vocab: ['straight after school', 'academic momentum', 'career progression', 'psychological resilience']
    },
    {
      topic: 'Đề thi thật IDP · Áp lực đồng trang lứa (Peer Pressure)',
      prompt: 'Peer pressure has more negative effects than positive effects on young people. To what extent do you agree or disagree?',
      plan: [
        'Mở bài: Paraphrase + thừa nhận peer pressure có mặt tích cực (tạo động lực học), nhưng mặt tiêu cực vẫn đáng lo ngại hơn nếu thiếu định hướng.',
        'Body 1 (Tích cực): Bạn bè chăm học thúc đẩy thói quen tốt, tinh thần cạnh tranh lành mạnh.',
        'Body 2 (Tiêu cực): Chạy theo tiêu dùng thiếu bền vững (unsustainable consumption), tự ti ngoại hình & lo âu mạng xã hội.'
      ],
      en: 'Although positive peer groups can inspire healthy academic ambition, unchecked peer pressure frequently drives unsustainable consumption and chronic anxiety among teenagers.',
      vi: 'Dù nhóm bạn tích cực có thể truyền cảm hứng phấn đấu học tập lành mạnh, áp lực đồng trang lứa thiếu kiểm soát thường đẩy thanh thiếu niên tới tiêu dùng phung phí và lo âu kéo dài.',
      vocab: ['peer pressure', 'unsustainable consumption', 'chronic anxiety', 'self-esteem']
    },
    {
      topic: 'Đề thi thật BC · Khan hiếm nước ngọt (Fresh Water Scarcity)',
      prompt: 'Fresh water has always been a limited resource in some parts of the world. Today, however, growing worldwide demand has made this a global problem. Causes & Solutions?',
      plan: [
        'Mở bài: Paraphrase + khẳng định nguyên nhân chính do dân số tăng + sản xuất lãng phí, cần phối hợp chính phủ & công nghệ.',
        'Body 1 (Causes): Đô thị hóa nhanh, nông nghiệp tưới tiêu lạc hậu & ô nhiễm công nghiệp.',
        'Body 2 (Solutions): Siết chặt stringent regulations chống xả thải + đầu tư tưới nhỏ giọt & phân bổ ngân sách (resource allocation) cho nhà máy lọc nước.'
      ],
      en: 'Curbing global fresh water scarcity requires stringent regulations against industrial dumping alongside smart resource allocation for modern irrigation technology.',
      vi: 'Kiềm chế tình trạng khan hiếm nước ngọt toàn cầu đòi hỏi quy định nghiêm ngặt chống xả thải công nghiệp song hành với phân bổ nguồn lực thông minh cho công nghệ tưới tiêu hiện đại.',
      vocab: ['fresh water scarcity', 'stringent regulations', 'resource allocation', 'mitigate']
    },
    {
      topic: 'Đề thi thật 2026–2027 · AI & Tự động hóa việc làm',
      prompt: 'Automation and artificial intelligence will replace many human jobs in the near future. Is this a positive or negative development?',
      plan: [
        'Mở bài: Paraphrase + nêu góc nhìn đa chiều (double-edged sword): tăng năng suất nhưng đòi hỏi đào tạo lại lực lượng lao động.',
        'Body 1 (Mặt tích cực): Xóa bỏ việc lặp lại nhàm chán, nâng economic productivity & giảm sai sót y tế/kỹ thuật.',
        'Body 2 (Rủi ro & giải pháp): Gia tăng income inequality nếu người lao động không reskill → cần đầu tư đào tạo nghề (vocational training).'
      ],
      en: 'Technological advancements undoubtedly enhance economic productivity; nevertheless, governments bear a fundamental responsibility to fund retraining so workers remain competitive.',
      vi: 'Tiến bộ công nghệ chắc chắn nâng cao năng suất kinh tế; tuy nhiên chính phủ có trách nhiệm cốt lõi tài trợ đào tạo lại để người lao động duy trì sức cạnh tranh.',
      vocab: ['technological advancements', 'economic productivity', 'fundamental responsibility', 'remain competitive']
    },
    {
      topic: 'Task 1 Process “chết chóc” · Công thức 4 bước chuẩn Ngọc Bách',
      prompt: 'The diagram illustrates how used glass bottles are collected, cleaned, melted, and recycled into new containers.',
      plan: [
        'Overview (Bắt buộc): Nêu tổng số bước + điểm đầu (thu gom chai cũ) → điểm cuối (đóng gói chai mới giao siêu thị).',
        'Body 1 (Giai đoạn làm sạch): Dùng Bị động Hiện tại đơn ("are collected → sorted by color → washed thoroughly").',
        'Body 2 (Giai đoạn nung & đúc): Dùng từ nối trình tự ("Subsequently → Once melted → Finally, the process culminates in...").'
      ],
      en: 'Overall, the circular recycling process comprises six distinct stages, beginning with the collection of discarded bottles and culminating in the distribution of newly molded glass containers.',
      vi: 'Nhìn chung, quy trình tái chế tuần hoàn gồm sáu giai đoạn rõ rệt, bắt đầu từ việc thu gom chai bỏ đi và khép lại ở bước phân phối các chai thủy tinh mới đúc.',
      vocab: ['comprises six distinct stages', 'culminating in', 'discarded bottles', 'circular process']
    }
  ];

  function mountNgocBachParaphraseLab() {
    const tab = document.getElementById('tab-vocab');
    if (!tab || document.getElementById('v69-paraphrase-lab')) return;
    const card = document.createElement('div');
    card.id = 'v69-paraphrase-lab';
    card.className = 'v65-skill-card';
    let idx = 0;
    let picked = null;

    const render = () => {
      const cur = PARAPHRASE_DRILLS[idx];
      card.innerHTML = `
        <div class="v65-skill-head">
          <div>
            <span class="v51-j-badge">🔁 XƯỞNG PARAPHRASE CHUẨN IELTS NGỌC BÁCH · ${esc(cur.skill)}</span>
            <h3 class="v65-skill-title">Luyện viết lại câu ăn điểm Band 8.0 (${idx + 1}/${PARAPHRASE_DRILLS.length})</h3>
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            <button type="button" class="v52-vbtn pri" id="v69-p-say">🔊 Nghe câu 8.0</button>
            <button type="button" class="v52-vbtn" id="v69-p-next">Câu tiếp →</button>
          </div>
        </div>
        <div class="v65-box"><strong>Câu gốc đề bài:</strong> “${esc(cur.orig)}”</div>
        <div style="font-size:13.5px;font-weight:800;margin:9px 0 7px">✍️ ${esc(cur.q)}</div>
        <div style="display:flex;flex-direction:column;gap:6px">
          ${cur.opts.map((o, i) => `
            <button type="button" class="v57-opt-btn ${picked === i ? (i === cur.ans ? 'ok' : 'err') : ''}" data-p69="${i}" style="text-align:left">
              ${String.fromCharCode(65 + i)}. ${esc(o)}
            </button>
          `).join('')}
        </div>
        ${picked !== null ? `<div class="v65-box" style="margin-top:9px">💡 <strong>Bí kíp Ngọc Bách:</strong> ${esc(cur.why)}</div>` : ''}
      `;
      card.querySelector('#v69-p-say').onclick = () => say(cur.opts[cur.ans], 'en-GB', 0.92);
      card.querySelector('#v69-p-next').onclick = () => { idx = (idx + 1) % PARAPHRASE_DRILLS.length; picked = null; render(); };
      card.querySelectorAll('[data-p69]').forEach((b) => {
        b.onclick = () => { picked = Number(b.dataset.p69); render(); };
      });
    };
    render();
    tab.appendChild(card);
  }

  function mountNgocBachEssayPlanner() {
    const tab = document.getElementById('tab-writing');
    if (!tab || document.getElementById('v69-nb-planner')) return;
    const card = document.createElement('div');
    card.id = 'v69-nb-planner';
    card.className = 'v65-skill-card';
    let idx = 0;

    const render = () => {
      const cur = NB_ESSAY_PLANS[idx];
      card.innerHTML = `
        <div class="v65-skill-head">
          <div>
            <span class="v51-j-badge">🧠 DÀN Ý 2 PHÚT &amp; SONG NGỮ ĐỀ THI THẬT 2026–2027 (NGỌC BÁCH)</span>
            <h3 class="v65-skill-title">${esc(cur.topic)} (${idx + 1}/${NB_ESSAY_PLANS.length})</h3>
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            <button type="button" class="v52-vbtn pri" id="v69-nb-say">🔊 Nghe câu chốt 8.0</button>
            <button type="button" class="v52-vbtn" id="v69-nb-next">Đề tiếp →</button>
          </div>
        </div>
        <div class="v65-box"><strong>📋 Đề thi thật:</strong> ${esc(cur.prompt)}</div>
        <div class="v65-box" style="margin-top:8px">
          <div style="font-weight:800;margin-bottom:4px">⚡ Essay Plan 2 phút (không bao giờ bí ý):</div>
          ${cur.plan.map((p) => `<div style="margin-top:3px">• ${esc(p)}</div>`).join('')}
        </div>
        <div class="v65-compare-grid" style="margin-top:8px">
          <div class="v65-b7-box">
            <div style="font-size:11.5px;font-weight:800;color:#15803d;margin-bottom:4px">🇬🇧 Câu luận điểm mẫu Band 8.0</div>
            <div style="font-weight:700">“${esc(cur.en)}”</div>
          </div>
          <div class="v65-box">
            <div style="font-size:11.5px;font-weight:800;color:var(--accent);margin-bottom:4px">🇻🇳 Bản dịch song song</div>
            <div>${esc(cur.vi)}</div>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:9px;align-items:center">
          <span style="font-size:12px;font-weight:800">🔑 Từ vựng ăn điểm:</span>
          ${cur.vocab.map((v) => `<button type="button" class="v65-pill" data-v69-say="${esc(v)}" style="cursor:pointer">🔊 ${esc(v)}</button>`).join('')}
        </div>
      `;
      card.querySelector('#v69-nb-say').onclick = () => say(cur.en, 'en-GB', 0.92);
      card.querySelector('#v69-nb-next').onclick = () => { idx = (idx + 1) % NB_ESSAY_PLANS.length; render(); };
      card.querySelectorAll('[data-v69-say]').forEach((b) => {
        b.onclick = () => say(b.dataset.v69Say, 'en-GB', 0.9);
      });
    };
    render();
    tab.appendChild(card);
  }

  function boot() {
    injectV69Vocab();
    setTimeout(() => {
      mountNgocBachParaphraseLab();
      mountNgocBachEssayPlanner();
    }, 550);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
