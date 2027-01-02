/* ==========================================================================
   Lucas Band 8.0 — Upgrade v72 (Approved Modern Studio + Ngọc Bách 60+ Vault):
   1. +60 Curated IELTS Ngọc Bách Collocations & Phrase Clusters (10 Core Topics)
      - Injected into BASE_VOCAB (works in Flashcards, Deep Typing, Band Isolation)
      - Interactive 10-Topic Browser Card inside #tab-vocab with 🔊 UK / US Studio audio
   2. Modern Bento Dashboard Progress Ring & 15-Min Daily 3-Step Focus Checklist
   3. Computer-Delivered Listening Form Completion + Trap Radar
   4. Reading Split-Screen Evidence Locator (TFNG)
   5. Writing Live 4-Criteria Analyzer (Real-time Words / Links / C1 Vocab / Band)
   6. Speaking Part 2 Cue Card Exam Timer (1m Prep / 2m Talk)
   ========================================================================== */
(() => {
  'use strict';

  const LS_DAILY_STEPS = 'lucas_v72_daily_steps';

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
     1. +60 IELTS NGỌC BÁCH COLLOCATIONS & PHRASE CLUSTERS (10 CORE TOPICS)
     ======================================================================== */
  const NB_TOPICS = [
    'Tất cả',
    'Business & Work',
    'Education',
    'Environment',
    'Health',
    'Technology',
    'Society & Family',
    'Crime & Law',
    'Government',
    'Media & Art',
    'Travel & Speaking'
  ];

  const V72_NGOCBACH_VAULT = [
    // --- 1. Business & Work (6) ---
    { topic: 'Business & Work', band: '7.0', word: 'take something into consideration', ipa: '/teɪk ˈsʌm.θɪŋ ˈɪn.tuː kənˌsɪd.əˈreɪ.ʃən/', meaning: 'cân nhắc kỹ điều gì trước khi quyết định', ex: 'No business will succeed if it fails to take the needs of customers into consideration.', exVi: 'Không doanh nghiệp nào thành công nếu bỏ qua việc cân nhắc nhu cầu khách hàng.', tip: 'Thay cho "think about" — cụm tủ cực chuẩn Ngọc Bách.' },
    { topic: 'Business & Work', band: '7.5', word: 'break into a market', ipa: '/breɪk ˈɪn.tuː ə ˈmɑː.kɪt/', meaning: 'thâm nhập vào một thị trường cạnh tranh khó khăn', ex: 'It is difficult for small startups to break into the market for sportswear.', exVi: 'Các công ty khởi nghiệp nhỏ rất khó thâm nhập vào thị trường đồ thể thao.', tip: 'Collocation ăn điểm Band 8.0 chủ đề Business & Economy.' },
    { topic: 'Business & Work', band: '7.0', word: 'reach a consensus', ipa: '/riːtʃ ə kənˈsen.səs/', meaning: 'đạt được sự đồng thuận chung', ex: 'The directors finally reached a consensus on the new flexible work policy.', exVi: 'Các giám đốc cuối cùng đã đạt được sự đồng thuận về chính sách làm việc linh hoạt mới.', tip: 'Dùng thay cho "agree with each other" trong Writing Task 2.' },
    { topic: 'Business & Work', band: '7.0', word: 'make the most of something', ipa: '/meɪk ðə məʊst əv ˈsʌm.θɪŋ/', meaning: 'tận dụng tối đa giá trị / cơ hội sẵn có', ex: 'Interns should make the most of their mentorship to build practical skills.', exVi: 'Thực tập sinh nên tận dụng tối đa sự hướng dẫn để rèn kỹ năng thực tế.', tip: 'Dùng cực mượt ở cả Speaking Part 1–3 lẫn Writing Task 2.' },
    { topic: 'Business & Work', band: '7.0', word: 'go out of business', ipa: '/ɡəʊ aʊt əv ˈbɪz.nɪs/', meaning: 'đóng cửa, phá sản ngừng kinh doanh', ex: 'Many local bookstores went out of business after online shopping surged.', exVi: 'Nhiều hiệu sách địa phương đã đóng cửa sau khi mua sắm trực tuyến bùng nổ.', tip: 'Trái nghĩa: "launch / run a profitable business".' },
    { topic: 'Business & Work', band: '7.5', word: 'keep someone’s word', ipa: '/kiːp ˈsʌm.wʌnz wɜːd/', meaning: 'giữ đúng lời hứa, làm đúng cam kết', ex: 'Trust grows rapidly when leaders consistently keep their word to employees.', exVi: 'Niềm tin tăng nhanh khi người lãnh đạo luôn giữ lời hứa với nhân viên.', tip: 'Cụm bản xứ cực tự nhiên cho chủ đề Relationships & Leadership.' },

    // --- 2. Education (6) ---
    { topic: 'Education', band: '7.0', word: 'distance learning', ipa: '/ˈdɪs.təns ˈlɜː.nɪŋ/', meaning: 'học tập từ xa qua nền tảng trực tuyến', ex: 'Distance learning allows working adults to pursue degrees without relocating.', exVi: 'Học từ xa cho phép người đi làm theo đuổi bằng cấp mà không phải chuyển nơi ở.', tip: 'Từ khóa chủ đề Education & Technology trong Writing Task 2.' },
    { topic: 'Education', band: '7.5', word: 'tailor the curriculum', ipa: '/ˈteɪ.lər ðə kəˈrɪk.jə.ləm/', meaning: 'điều chỉnh chương trình học phù hợp từng đối tượng', ex: 'Modern schools tailor the curriculum to match each learner’s pace.', exVi: 'Trường học hiện đại điều chỉnh chương trình học khớp với tốc độ từng học sinh.', tip: 'Động từ "tailor" = may đo/tùy chỉnh riêng, ăn điểm LR rất cao.' },
    { topic: 'Education', band: '7.0', word: 'tertiary education', ipa: '/ˈtɜː.ʃər.i ˌedʒ.ʊˈkeɪ.ʃən/', meaning: 'giáo dục bậc đại học và sau đại học', ex: 'Free tertiary education reduces debt burdens for low-income families.', exVi: 'Miễn học phí đại học giảm gánh nặng nợ nần cho các gia đình thu nhập thấp.', tip: 'Paraphrase đẳng cấp cho "university / college education".' },
    { topic: 'Education', band: '7.5', word: 'burn the midnight oil', ipa: '/bɜːn ðə ˈmɪd.naɪt ɔɪl/', meaning: 'thức khuya học tập / làm việc miệt mài', ex: 'Spaced review stops students from burning the midnight oil before exams.', exVi: 'Ôn tập ngắt quãng giúp học sinh không phải thức thâu đêm trước kỳ thi.', tip: 'Dùng rất hay trong Speaking Part 1–2 (không dùng quá nhiều trong Writing).' },
    { topic: 'Education', band: '7.0', word: 'acquire practical skills', ipa: '/əˈkwaɪər ˈpræk.tɪ.kəl skɪlz/', meaning: 'tiếp thu, tích lũy các kỹ năng thực tiễn', ex: 'Vocational programs help teenagers acquire practical skills quickly.', exVi: 'Chương trình học nghề giúp thanh thiếu niên tiếp thu kỹ năng thực tế rất nhanh.', tip: 'Thay "learn useful skills" bằng "acquire practical skills" → Band 7.5.' },
    { topic: 'Education', band: '7.5', word: 'well-rounded education', ipa: '/ˌwelˈraʊn.dɪd ˌedʒ.ʊˈkeɪ.ʃən/', meaning: 'nền giáo dục phát triển toàn diện (trí tuệ + đạo đức + thể chất)', ex: 'Arts and sports are essential for delivering a well-rounded education.', exVi: 'Nghệ thuật và thể thao rất thiết yếu để mang lại nền giáo dục toàn diện.', tip: 'Cụm tủ Ngọc Bách cho đề Art / Music / PE in Schools.' },

    // --- 3. Environment (6) ---
    { topic: 'Environment', band: '7.5', word: 'renewable energy sources', ipa: '/rɪˈnjuː.ə.bəl ˈen.ə.dʒi sɔː.sɪz/', meaning: 'các nguồn năng lượng tái tạo (mặt trời, gió)', ex: 'Transitioning to renewable energy sources slashes long-term fossil fuel reliance.', exVi: 'Chuyển sang năng lượng tái tạo cắt giảm mạnh sự phụ thuộc nhiên liệu hóa thạch.', tip: 'Cụm xương sống cho mọi đề Environment & Task 1 năng lượng.' },
    { topic: 'Environment', band: '7.5', word: 'eco-friendly alternatives', ipa: '/ˌiː.kəʊˈfrend.li ɔːlˈtɜː.nə.tɪvz/', meaning: 'các giải pháp thay thế thân thiện môi trường', ex: 'Bamboo straws and cloth bags are practical eco-friendly alternatives to plastic.', exVi: 'Ống hút tre và túi vải là những giải pháp thân thiện môi trường thay cho nhựa.', tip: 'Collocation chuẩn thay cho "green things".' },
    { topic: 'Environment', band: '8.0', word: 'irreversible environmental damage', ipa: '/ˌɪr.ɪˈvɜː.sə.bəl ɪnˌvaɪ.rənˈmen.təl ˈdæm.ɪdʒ/', meaning: 'tổn hại môi trường không thể đảo ngược', ex: 'Unchecked deforestation causes irreversible environmental damage to rainforests.', exVi: 'Phá rừng mất kiểm soát gây tổn hại không thể đảo ngược cho rừng nhiệt đới.', tip: 'Cụm Band 8.0+ cực mạnh cho đoạn Body hậu quả.' },
    { topic: 'Environment', band: '7.5', word: 'reduce one’s carbon footprint', ipa: '/rɪˈdjuːs wʌnz ˈkɑː.bən ˈfʊt.prɪnt/', meaning: 'giảm dấu chân carbon (lượng khí thải cá nhân)', ex: 'Taking public trains is an easy way to reduce your daily carbon footprint.', exVi: 'Đi tàu công cộng là cách dễ dàng giảm lượng khí thải carbon hằng ngày.', tip: 'Dùng mượt ở cả Speaking Part 1–3 lẫn Writing Task 2.' },
    { topic: 'Environment', band: '7.5', word: 'endangered wildlife habitats', ipa: '/ɪnˈdeɪn.dʒəd ˈwaɪld.laɪf ˈhæb.ɪ.tæts/', meaning: 'môi trường sống của động vật hoang dã có nguy cơ tuyệt chủng', ex: 'National parks safeguard endangered wildlife habitats from urban sprawl.', exVi: 'Vườn quốc gia bảo vệ môi trường sống của động vật nguy cấp khỏi đô thị hóa.', tip: 'Từ khóa tủ cho đề Animal Conservation & Biodiversity.' },
    { topic: 'Environment', band: '8.0', word: 'tackle global warming', ipa: '/ˈtæk.əl ˈɡləʊ.bəl ˈwɔː.mɪŋ/', meaning: 'giải quyết triệt để hiện tượng nóng lên toàn cầu', ex: 'International cooperation is vital to tackle global warming effectively.', exVi: 'Hợp tác quốc tế là tối quan trọng để giải quyết hiệu quả nóng lên toàn cầu.', tip: 'Dùng động từ mạnh "tackle / combat" thay cho "stop".' },

    // --- 4. Health (6) ---
    { topic: 'Health', band: '7.0', word: 'balanced nutritious diet', ipa: '/ˈbæl.ənst njuːˈtrɪʃ.əs ˈdaɪ.ət/', meaning: 'chế độ ăn cân bằng giàu dinh dưỡng', ex: 'A balanced nutritious diet boosts immunity and sustains daytime energy.', exVi: 'Chế độ ăn cân bằng dinh dưỡng tăng miễn dịch và giữ năng lượng suốt ngày.', tip: 'Thay thế Band 7.5 cho "healthy food"!' },
    { topic: 'Health', band: '7.5', word: 'mental well-being', ipa: '/ˈmen.təl ˌwelˈbiː.ɪŋ/', meaning: 'sức khỏe tinh thần và sự an yên nội tâm', ex: 'Outdoor exercise and quality sleep dramatically improve mental well-being.', exVi: 'Tập thể dục ngoài trời và ngủ ngon cải thiện vượt bậc sức khỏe tinh thần.', tip: 'Cụm cực hot trong IELTS 2026–2027.' },
    { topic: 'Health', band: '7.0', word: 'health-promoting habits', ipa: '/helθ prəˈməʊ.tɪŋ ˈhæb.ɪts/', meaning: 'những thói quen tăng cường sức khỏe', ex: 'Schools should teach health-promoting habits from primary grades.', exVi: 'Trường học nên dạy thói quen tăng cường sức khỏe ngay từ bậc tiểu học.', tip: 'Collocation học thuật chuẩn Task 2 Health Education.' },
    { topic: 'Health', band: '7.5', word: 'curb sugary drink consumption', ipa: '/kɜːb ˈʃʊɡ.ər.i drɪŋk kənˈsʌmp.ʃən/', meaning: 'kiềm chế lượng tiêu thụ đồ uống có đường', ex: 'Higher taxes help curb sugary drink consumption among teenagers.', exVi: 'Thuế cao hơn giúp kiềm chế việc uống nước ngọt có đường ở thanh thiếu niên.', tip: 'Từ vựng tủ cho đề Sugar Tax & Childhood Obesity.' },
    { topic: 'Health', band: '7.0', word: 'take regular physical exercise', ipa: '/teɪk ˈreɡ.jə.lər ˈfɪz.ɪ.kəl ˈek.sə.saɪz/', meaning: 'tập thể dục thể chất đều đặn', ex: 'Adults who take regular physical exercise sleep far more deeply.', exVi: 'Người lớn tập thể dục đều đặn thường ngủ sâu giấc hơn nhiều.', tip: 'Luôn dùng động từ "TAKE exercise" (hoặc "do exercise").' },
    { topic: 'Health', band: '7.5', word: 'prolong life expectancy', ipa: '/prəˈlɒŋ laɪf ɪkˈspek.tən.si/', meaning: 'kéo dài tuổi thọ trung bình của con người', ex: 'Modern vaccines and cleaner water dramatically prolong life expectancy.', exVi: 'Vắc-xin hiện đại và nước sạch kéo dài đáng kể tuổi thọ trung bình.', tip: 'Cụm chuẩn Band 8.0 cho đề Aging Population & Healthcare.' },

    // --- 5. Technology (6) ---
    { topic: 'Technology', band: '7.5', word: 'cutting-edge technology', ipa: '/ˌkʌt.ɪŋˈedʒ tekˈnɒl.ə.dʒi/', meaning: 'công nghệ tiên tiến, hiện đại bậc nhất', ex: 'Hospitals rely on cutting-edge technology for early disease detection.', exVi: 'Bệnh viện dựa vào công nghệ tiên tiến nhất để phát hiện bệnh từ sớm.', tip: 'Thay thế Band 8.0 cho "very modern technology".' },
    { topic: 'Technology', band: '7.0', word: 'digital divide', ipa: '/ˈdɪdʒ.ɪ.təl dɪˈvaɪd/', meaning: 'khoảng cách tiếp cận công nghệ số giữa các nhóm xã hội', ex: 'Affordable broadband narrows the digital divide between cities and villages.', exVi: 'Internet giá hợp lý thu hẹp khoảng cách số giữa thành thị và nông thôn.', tip: 'Cụm cực đắt giá cho đề Internet Access & Education.' },
    { topic: 'Technology', band: '7.5', word: 'user-friendly interface', ipa: '/ˌjuː.zərˈfrend.li ˈɪn.tə.feɪs/', meaning: 'giao diện thân thiện, dễ sử dụng cho mọi người', ex: 'A user-friendly interface helps older citizens use banking apps confidently.', exVi: 'Giao diện thân thiện giúp người lớn tuổi dùng ứng dụng ngân hàng tự tin.', tip: 'Dùng hay ở cả Speaking Part 2 (Describe an app) và Writing.' },
    { topic: 'Technology', band: '7.5', word: 'data privacy breaches', ipa: '/ˈdeɪ.tə ˈprɪv.ə.si briːtʃɪz/', meaning: 'những vụ rò rỉ / xâm phạm dữ liệu riêng tư', ex: 'Strict cybersecurity laws deter corporate data privacy breaches.', exVi: 'Luật an ninh mạng nghiêm khắc răn đe các vụ rò rỉ dữ liệu doanh nghiệp.', tip: 'Chủ đề trọng tâm 2026–2027 về AI & Cybersecurity.' },
    { topic: 'Technology', band: '7.0', word: 'streamline daily tasks', ipa: '/ˈstriːm.laɪn ˈdeɪ.li tɑːsks/', meaning: 'tinh gọn, làm mượt các công việc hằng ngày', ex: 'Automation tools streamline daily administrative tasks for busy teams.', exVi: 'Công cụ tự động hóa tinh gọn các việc hành chính hằng ngày cho đội nhóm bận rộn.', tip: 'Động từ C1 "streamline" thay thế cực sang cho "make easier/faster".' },
    { topic: 'Technology', band: '7.5', word: 'over-reliance on screens', ipa: '/ˌəʊ.vər rɪˈlaɪ.əns ɒn skriːnz/', meaning: 'sự phụ thuộc quá mức vào màn hình thiết bị điện tử', ex: 'Over-reliance on screens weakens children’s outdoor social skills.', exVi: 'Phụ thuộc quá mức vào màn hình làm yếu kỹ năng giao tiếp ngoài trời của trẻ.', tip: 'Collocation chuẩn Ngọc Bách thay cho "use phones too much".' },

    // --- 6. Society & Family (6) ---
    { topic: 'Society & Family', band: '7.0', word: 'close-knit family', ipa: '/ˌkləʊsˈnɪt ˈfæm.əl.i/', meaning: 'gia đình gắn bó khăng khít, yêu thương nhau', ex: 'Growing up in a close-knit family gives children strong emotional security.', exVi: 'Lớn lên trong gia đình gắn bó mang lại cho trẻ sự vững vàng về cảm xúc.', tip: 'Cụm tủ Speaking Part 1–2 về Family & Childhood.' },
    { topic: 'Society & Family', band: '7.0', word: 'generation gap', ipa: '/ˌdʒen.əˈreɪ.ʃən ɡæp/', meaning: 'khoảng cách suy nghĩ giữa các thế hệ', ex: 'Patient listening helps narrow the generation gap between parents and teens.', exVi: 'Lắng nghe kiên nhẫn giúp thu hẹp khoảng cách thế hệ giữa bố mẹ và con cái.', tip: 'Kết hợp đẹp: "bridge / narrow / widen the generation gap".' },
    { topic: 'Society & Family', band: '7.5', word: 'preserve cultural heritage', ipa: '/prɪˈzɜːv ˈkʌl.tʃər.əl ˈher.ɪ.tɪdʒ/', meaning: 'bảo tồn di sản văn hóa truyền thống dân tộc', ex: 'Community museums preserve local cultural heritage for younger generations.', exVi: 'Bảo tàng cộng đồng bảo tồn di sản văn hóa địa phương cho thế hệ trẻ.', tip: 'Cụm tủ Band 8.0 cho đề Culture, Tradition & Globalization.' },
    { topic: 'Society & Family', band: '7.5', word: 'uphold traditional values', ipa: '/ʌpˈhəʊld trəˈdɪʃ.ən.əl ˈvæl.juːz/', meaning: 'gìn giữ và phát huy các giá trị truyền thống', ex: 'Holiday gatherings help families uphold traditional values of respect.', exVi: 'Những buổi sum họp ngày lễ giúp gia đình gìn giữ giá trị kính trọng truyền thống.', tip: 'Động từ mạnh "uphold" ghi điểm mạnh ở tiêu chí Lexical Resource.' },
    { topic: 'Society & Family', band: '7.0', word: 'dual-income households', ipa: '/ˌdjuː.əlˈɪŋ.kʌm ˈhaʊs.həʊldz/', meaning: 'hộ gia đình có cả vợ và chồng cùng đi làm kiếm tiền', ex: 'Dual-income households increasingly rely on affordable daycare services.', exVi: 'Các gia đình hai nguồn thu nhập ngày càng cần dịch vụ giữ trẻ giá hợp lý.', tip: 'Cụm học thuật chuẩn cho đề Family Roles & Childcare.' },
    { topic: 'Society & Family', band: '7.5', word: 'foster mutual respect', ipa: '/ˈfɒs.tər ˈmjuː.tʃu.əl rɪˈspekt/', meaning: 'nuôi dưỡng sự tôn trọng lẫn nhau hai chiều', ex: 'Open dialogue fosters mutual respect across culturally diverse teams.', exVi: 'Đối thoại cởi mở nuôi dưỡng sự tôn trọng lẫn nhau trong tập thể đa văn hóa.', tip: 'Dùng tốt cho cả Education, Work & Society.' },

    // --- 7. Crime & Law (6) ---
    { topic: 'Crime & Law', band: '7.5', word: 'impose hefty fines', ipa: '/ɪmˈpəʊz ˈhef.ti faɪnz/', meaning: 'áp đặt mức phạt tiền nặng tay', ex: 'Cities impose hefty fines on drivers who block dedicated bus lanes.', exVi: 'Thành phố áp phạt tiền nặng những tài xế lấn làn xe buýt ưu tiên.', tip: 'Collocation chuẩn Ngọc Bách: impose fines / penalties / bans.' },
    { topic: 'Crime & Law', band: '7.5', word: 'law-abiding citizens', ipa: '/ˈlɔː.əˌbaɪ.dɪŋ ˈsɪt.ɪ.zənz/', meaning: 'những công dân gương mẫu tuân thủ pháp luật', ex: 'Transparent policing protects the safety of law-abiding citizens.', exVi: 'Lực lượng cảnh sát minh bạch bảo vệ an toàn cho công dân tuân thủ pháp luật.', tip: 'Thay thế Band 8.0 cho "good people who follow laws".' },
    { topic: 'Crime & Law', band: '8.0', word: 'reintegrate into society', ipa: '/ˌriːˈɪn.tɪ.ɡreɪt ˈɪn.tuː səˈsaɪ.ə.ti/', meaning: 'tái hòa nhập lại vào cộng đồng xã hội', ex: 'Job training helps former prisoners reintegrate smoothly into society.', exVi: 'Đào tạo nghề giúp người mãn hạn tù tái hòa nhập thuận lợi vào xã hội.', tip: 'Từ khóa bắt buộc cho đề Crime: Punishment vs Rehabilitation.' },
    { topic: 'Crime & Law', band: '7.5', word: 'juvenile delinquency', ipa: '/ˈdʒuː.və.naɪl dɪˈlɪŋ.kwən.si/', meaning: 'tình trạng phạm pháp ở lứa tuổi vị thành niên', ex: 'After-school sports programs noticeably reduce juvenile delinquency rates.', exVi: 'Chương trình thể thao sau giờ học giảm rõ rệt tỷ lệ phạm pháp vị thành niên.', tip: 'Nâng cấp từ "young people doing crimes" lên Band 8.0+.' },
    { topic: 'Crime & Law', band: '7.5', word: 'act as a strong deterrent', ipa: '/ækt æz ə strɒŋ dɪˈter.ənt/', meaning: 'đóng vai trò răn đe mạnh mẽ ngăn phạm tội', ex: 'Visible CCTV cameras act as a strong deterrent against street theft.', exVi: 'Camera an ninh dễ thấy đóng vai trò răn đe mạnh với nạn trộm cắp đường phố.', tip: 'Cụm tủ Band 8.0 cho mọi đề Law & Order.' },
    { topic: 'Crime & Law', band: '7.5', word: 'address the root causes', ipa: '/əˈdres ðə ruːt ˈkɔː.zɪz/', meaning: 'giải quyết tận gốc rễ nguyên nhân vấn đề', ex: 'Lasting peace requires policies that address the root causes of poverty.', exVi: 'Bình yên bền vững đòi hỏi chính sách giải quyết tận gốc rễ nghèo đói.', tip: 'Dùng cực hay cho cả Crime, Poverty & Environment.' },

    // --- 8. Government (6) ---
    { topic: 'Government', band: '7.5', word: 'allocate budgetary resources', ipa: '/ˈæl.ə.keɪt ˈbʌdʒ.ɪ.tər.i rɪˈzɔː.sɪz/', meaning: 'phân bổ nguồn lực ngân sách nhà nước', ex: 'Governments must allocate budgetary resources wisely between health and transit.', exVi: 'Chính phủ phải phân bổ ngân sách khôn ngoan giữa y tế và giao thông.', tip: 'Collocation số 1 chủ đề Government Spending (Ngọc Bách).' },
    { topic: 'Government', band: '7.5', word: 'subsidize public transport', ipa: '/ˈsʌb.sɪ.daɪz ˈpʌb.lɪk ˈtræn.spɔːt/', meaning: 'trợ giá vé phương tiện giao thông công cộng', ex: 'Municipalities subsidize public transport to reduce peak-hour traffic jams.', exVi: 'Chính quyền đô thị trợ giá giao thông công cộng để giảm kẹt xe giờ cao điểm.', tip: 'Câu giải pháp “vạn năng” cho mọi đề Traffic & Pollution.' },
    { topic: 'Government', band: '7.5', word: 'implement stricter legislation', ipa: '/ˈɪm.plɪ.ment ˈstrɪk.tər ˌledʒ.ɪˈsleɪ.ʃən/', meaning: 'triển khai thực thi bộ luật nghiêm ngặt hơn', ex: 'Parliaments must implement stricter legislation on online financial scams.', exVi: 'Quốc hội cần thực thi luật chặt chẽ hơn với lừa đảo tài chính trực tuyến.', tip: 'Thay cho "make stronger laws" → Band 8.0.' },
    { topic: 'Government', band: '7.5', word: 'public-private partnership', ipa: '/ˌpʌb.lɪkˈpraɪ.vət ˈpɑːt.nə.ʃɪp/', meaning: 'mô hình hợp tác công – tư (nhà nước + doanh nghiệp)', ex: 'Public-private partnerships accelerate clean metro and hospital construction.', exVi: 'Hợp tác công – tư đẩy nhanh tiến độ xây dựng tàu điện và bệnh viện sạch.', tip: 'Từ khóa C1 cực sáng cho đề Infrastructure & Funding.' },
    { topic: 'Government', band: '7.5', word: 'long-term sustainability', ipa: '/ˌlɒŋˈtɜːm səˌsteɪ.nəˈbɪl.ə.ti/', meaning: 'tính bền vững lâu dài về kinh tế/môi trường', ex: 'Urban planning must prioritize long-term sustainability over quick profit.', exVi: 'Quy hoạch đô thị phải ưu tiên tính bền vững lâu dài hơn lợi nhuận nhanh.', tip: 'Dùng chốt kết bài Writing Task 2 cực kỳ thuyết phục.' },
    { topic: 'Government', band: '7.5', word: 'levy heavy taxes on', ipa: '/ˈlev.i ˈhev.i ˈtæk.sɪz ɒn/', meaning: 'đánh thuế nặng vào mặt hàng gây hại', ex: 'Some nations levy heavy taxes on tobacco to lower healthcare expenses.', exVi: 'Một số nước đánh thuế nặng thuốc lá để giảm chi phí y tế công.', tip: 'Động từ học thuật "levy taxes ON" thay cho "put tax on".' },

    // --- 9. Media & Art (6) ---
    { topic: 'Media & Art', band: '7.0', word: 'aesthetic qualities', ipa: '/esˈθet.ɪk ˈkwɒl.ə.tiz/', meaning: 'những giá trị / phẩm chất thẩm mỹ nghệ thuật', ex: 'Visitors admire the timeless aesthetic qualities of classical wooden temples.', exVi: 'Du khách ngưỡng mộ giá trị thẩm mỹ trường tồn của những ngôi đền gỗ cổ.', tip: 'Cụm tủ Ngọc Bách chủ đề Art, Architecture & Design.' },
    { topic: 'Media & Art', band: '7.0', word: 'meaningful lyrics', ipa: '/ˈmiː.nɪŋ.fəl ˈlɪr.ɪks/', meaning: 'lời bài hát sâu sắc giàu ý nghĩa', ex: 'My favorite acoustic songs pair soft guitars with meaningful lyrics.', exVi: 'Những bài nhạc mộc tôi thích kết hợp tiếng guitar dịu và ca từ giàu ý nghĩa.', tip: 'Cụm chuẩn Band 8.0 Speaking Part 2 chủ đề Music.' },
    { topic: 'Media & Art', band: '7.0', word: 'become a hit instantly', ipa: '/bɪˈkʌm ə hɪt ˈɪn.stənt.li/', meaning: 'trở thành bản hit nổi tiếng ngay lập tức', ex: 'The upbeat festival anthem became a hit instantly on streaming charts.', exVi: 'Ca khúc lễ hội sôi động nhanh chóng thành hit ngay trên bảng xếp hạng nhạc.', tip: 'Cụm Speaking tự nhiên Ngọc Bách cho chủ đề Songs & Movies.' },
    { topic: 'Media & Art', band: '7.5', word: 'sensationalized headlines', ipa: '/senˈseɪ.ʃən.əl.aɪzd ˈhed.laɪnz/', meaning: 'những tiêu đề giật gân câu view quá đà', ex: 'Sensationalized headlines distort complex scientific studies for quick clicks.', exVi: 'Tiêu đề giật gân bóp méo các nghiên cứu khoa học phức tạp để câu lượt bấm.', tip: 'Từ khóa tủ 2026–2027 cho đề Media & Misinformation.' },
    { topic: 'Media & Art', band: '7.5', word: 'broaden cultural horizons', ipa: '/ˈbrɔː.dən ˈkʌl.tʃər.əl həˈraɪ.zənz/', meaning: 'mở mang tầm nhìn và hiểu biết văn hóa đa dạng', ex: 'Foreign films and literature help readers broaden cultural horizons.', exVi: 'Phim ảnh và văn học nước ngoài giúp người đọc mở rộng hiểu biết văn hóa.', tip: 'Dùng mượt cho cả Art, Reading & Travel.' },
    { topic: 'Media & Art', band: '7.5', word: 'portrayal of history', ipa: '/pɔːˈtreɪ.əl əv ˈhɪs.tər.i/', meaning: 'cách khắc họa, tái hiện lịch sử (trong phim/sách)', ex: 'Accurate portrayal of history helps viewers respect past sacrifices.', exVi: 'Tái hiện lịch sử chính xác giúp khán giả trân trọng những hy sinh quá khứ.', tip: 'Danh từ học thuật Band 8.0 thay cho "showing history".' },

    // --- 10. Travel & Speaking (6) ---
    { topic: 'Travel & Speaking', band: '7.0', word: 'off the beaten track', ipa: '/ɒf ðə ˈbiː.tən træk/', meaning: 'nơi hoang sơ ít khách du lịch lui tới', ex: 'We love exploring quiet coastal villages completely off the beaten track.', exVi: 'Chúng tôi thích khám phá những làng chài yên bình ít người biết tới.', tip: 'Idiom Speaking Part 2 cực sáng điểm cho đề Travel!' },
    { topic: 'Travel & Speaking', band: '7.0', word: 'breathtaking scenery', ipa: '/ˈbreθˌteɪ.kɪŋ ˈsiː.nər.i/', meaning: 'phong cảnh hùng vĩ đẹp đến nín thở', ex: 'Northern mountain passes offer breathtaking scenery at sunrise.', exVi: 'Những cung đèo miền núi phía Bắc mở ra phong cảnh đẹp đến nín thở lúc bình minh.', tip: 'Thay thế Band 8.0 cho "very beautiful view".' },
    { topic: 'Travel & Speaking', band: '7.0', word: 'local hospitality', ipa: '/ˈləʊ.kəl ˌhɒs.pɪˈtæl.ə.ti/', meaning: 'lòng hiếu khách ấm áp của người dân bản địa', ex: 'Warm local hospitality made our weekend homestay unforgettable.', exVi: 'Sự hiếu khách nồng hậu của người dân khiến chuyến nghỉ homestay thật khó quên.', tip: 'Collocation ăn điểm Speaking Part 2 (Describe a trip).' },
    { topic: 'Travel & Speaking', band: '7.0', word: 'immerse oneself in', ipa: '/ɪˈmɜːs wʌnˈself ɪn/', meaning: 'đắm mình hoàn toàn vào (văn hóa, ngôn ngữ)', ex: 'Living abroad lets learners immerse themselves in authentic daily English.', exVi: 'Sống ở nước ngoài giúp người học đắm mình vào tiếng Anh giao tiếp thực tế.', tip: 'Cụm chuẩn Band 8.0 cho cả Travel & Language Learning.' },
    { topic: 'Travel & Speaking', band: '7.0', word: 'recharge my batteries', ipa: '/ˌriːˈtʃɑːdʒ maɪ ˈbæt.ər.iz/', meaning: 'nạp lại năng lượng tinh thần sau chuỗi ngày mệt mỏi', ex: 'A quiet Sunday reading by the river helps me recharge my batteries.', exVi: 'Chủ nhật yên tĩnh đọc sách bên sông giúp tôi nạp lại đầy năng lượng.', tip: 'Idiom bản xứ cực tự nhiên cho Speaking Part 1 (Weekends/Hobbies).' },
    { topic: 'Travel & Speaking', band: '7.0', word: 'get to (+ verb)', ipa: '/ɡet tuː/', meaning: 'có dịp may mắn được trải nghiệm làm gì', ex: 'During our school trip, we got to meet traditional silk weavers.', exVi: 'Trong chuyến đi của trường, chúng tôi có dịp gặp các nghệ nhân dệt lụa truyền thống.', tip: 'Phrasal verb tự nhiên của Ngọc Bách — nghe rất Tây trong Part 2!' },

    // --- BỔ SUNG +30 CỤM TỪ VỰNG & COLLOCATION CAO CẤP (3 CỤM / CHỦ ĐỀ) ---
    { topic: 'Business & Work', band: '7.5', word: 'climb the career ladder', ipa: '/klaɪm ðə kəˈrɪər ˈlæd.ər/', meaning: 'thăng tiến từng nấc trên con đường sự nghiệp', ex: 'Consistent upskilling helps ambitious graduates climb the career ladder faster.', exVi: 'Nâng cấp kỹ năng đều đặn giúp sinh viên cầu tiến thăng tiến nhanh hơn.', tip: 'Collocation chuẩn cho đề Jobs & Work-Life Balance.' },
    { topic: 'Business & Work', band: '7.5', word: 'a lucrative opportunity', ipa: '/ə ˈluː.krə.tɪv ˌɒp.əˈtʃuː.nə.ti/', meaning: 'một cơ hội sinh lời cao / thu nhập hấp dẫn', ex: 'Green energy engineering offers a lucrative opportunity for young graduates.', exVi: 'Kỹ thuật năng lượng xanh mở ra cơ hội thu nhập hấp dẫn cho người trẻ.', tip: 'Thay cho "a chance to earn a lot of money".' },
    { topic: 'Business & Work', band: '7.5', word: 'foster workplace innovation', ipa: '/ˈfɒs.tər ˈwɜːk.pleɪs ˌɪn.əˈveɪ.ʃən/', meaning: 'thúc đẩy sự đổi mới sáng tạo nơi công sở', ex: 'Diverse engineering teams often foster workplace innovation more effectively.', exVi: 'Đội ngũ kỹ sư đa dạng thường thúc đẩy sáng tạo công sở hiệu quả hơn.', tip: 'Dùng mạnh ở Writing Task 2 về Teamwork & Diversity.' },

    { topic: 'Education', band: '7.5', word: 'rote learning', ipa: '/rəʊt ˈlɜː.nɪŋ/', meaning: 'lối học vẹt, ghi nhớ máy móc không hiểu sâu', ex: 'Excessive rote learning undermines students’ creative problem-solving skills.', exVi: 'Học vẹt quá mức làm suy yếu khả năng giải quyết vấn đề sáng tạo của học sinh.', tip: 'Từ khóa tủ IELTS Ngọc Bách chủ đề Education Reform!' },
    { topic: 'Education', band: '7.5', word: 'broaden one’s knowledge base', ipa: '/ˈbrɔː.dən wʌnz ˈnɒl.ɪdʒ beɪs/', meaning: 'mở rộng nền tảng kiến thức đa lĩnh vực', ex: 'Reading widely helps teenagers broaden their knowledge base before college.', exVi: 'Đọc rộng giúp thanh thiếu niên mở rộng nền tảng kiến thức trước đại học.', tip: 'Cụm C1 thay cho "learn more things".' },
    { topic: 'Education', band: '7.5', word: 'drop out of school', ipa: '/drɒp aʊt əv skuːl/', meaning: 'bỏ học giữa chừng trước khi tốt nghiệp', ex: 'Need-based scholarships prevent talented youths from dropping out of school.', exVi: 'Học bổng theo hoàn cảnh giúp học sinh giỏi không phải bỏ học giữa chừng.', tip: 'Cụm chuẩn cho đề Tuition Fees & Access to Education.' },

    { topic: 'Environment', band: '8.0', word: 'deplete natural reserves', ipa: '/dɪˈpliːt ˈnætʃ.rəl rɪˈzɜːvz/', meaning: 'làm cạn kiệt nguồn dự trữ tài nguyên thiên nhiên', ex: 'Industrial mining continues to deplete finite natural reserves worldwide.', exVi: 'Khai khoáng công nghiệp tiếp tục làm cạn kiệt tài nguyên hữu hạn toàn cầu.', tip: 'Cụm Band 8.0 sắc bén cho mọi đề Environment.' },
    { topic: 'Environment', band: '7.5', word: 'adopt green initiatives', ipa: '/əˈdɒpt ɡriːn ɪˈnɪʃ.ə.tɪvz/', meaning: 'áp dụng các sáng kiến sống xanh bền vững', ex: 'Major retailers are adopting green initiatives to cut packaging waste.', exVi: 'Các nhà bán lẻ lớn đang áp dụng sáng kiến xanh để giảm rác bao bì.', tip: 'Collocation chuẩn cho đoạn Solution Task 2.' },
    { topic: 'Environment', band: '7.5', word: 'protect biodiversity hotspots', ipa: '/prəˈtekt ˌbaɪ.əʊ.daɪˈvɜː.sə.ti ˈhɒt.spɒts/', meaning: 'bảo vệ các vùng trọng điểm đa dạng sinh học', ex: 'Strict logging bans are essential to protect biodiversity hotspots.', exVi: 'Lệnh cấm chặt gỗ nghiêm ngặt rất thiết yếu để bảo vệ điểm nóng sinh học.', tip: 'Cụm học thuật C1 dùng đẹp trong Writing & Reading.' },

    { topic: 'Health', band: '7.5', word: 'combat childhood obesity', ipa: '/ˈkɒm.bæt ˈtʃaɪld.hʊd əʊˈbiː.sə.ti/', meaning: 'đẩy lùi, phòng chống tình trạng béo phì ở trẻ em', ex: 'Daily physical education helps schools combat childhood obesity effectively.', exVi: 'Tiết thể dục hằng ngày giúp nhà trường phòng chống béo phì trẻ em hiệu quả.', tip: 'Dùng động từ mạnh "combat" thay cho "fight / reduce".' },
    { topic: 'Health', band: '7.5', word: 'relieve chronic stress', ipa: '/rɪˈliːv ˈkrɒn.ɪk stres/', meaning: 'giải tỏa căng thẳng mãn tính kéo dài', ex: 'Short evening walks in quiet parks noticeably relieve chronic stress.', exVi: 'Đi bộ nhẹ buổi tối trong công viên yên tĩnh giảm rõ rệt căng thẳng kéo dài.', tip: 'Kết hợp đẹp: relieve stress / anxiety / pressure.' },
    { topic: 'Health', band: '7.5', word: 'access affordable healthcare', ipa: '/ˈæk.ses əˈfɔː.də.bəl ˈhelθ.keər/', meaning: 'tiếp cận dịch vụ chăm sóc y tế giá phải chăng', ex: 'Rural citizens deserve to access affordable healthcare without long travel.', exVi: 'Người dân nông thôn xứng đáng tiếp cận y tế giá hợp lý mà không phải đi xa.', tip: 'Lưu ý: "access" động từ KHÔNG có giới từ "to"!' },

    { topic: 'Technology', band: '7.5', word: 'harness artificial intelligence', ipa: '/ˈhɑː.nəs ˌɑː.tɪˈfɪʃ.əl ɪnˈtel.ɪ.dʒəns/', meaning: 'khai thác, tận dụng sức mạnh trí tuệ nhân tạo', ex: 'Researchers harness artificial intelligence to speed up clean battery design.', exVi: 'Nhà nghiên cứu tận dụng AI để tăng tốc thiết kế pin năng lượng sạch.', tip: 'Động từ C1 "harness" (khai thác đúng cách) ăn trọn điểm LR.' },
    { topic: 'Technology', band: '7.5', word: 'blur the boundary between', ipa: '/blɜːr ðə ˈbaʊn.dər.i bɪˈtwiːn/', meaning: 'làm mờ đi ranh giới giữa hai lĩnh vực', ex: 'Constant work chats blur the boundary between office hours and rest.', exVi: 'Tin nhắn công việc liên tục làm mờ ranh giới giữa giờ làm và nghỉ ngơi.', tip: 'Cụm cực đắt giá cho đề Remote Work & Social Media!' },
    { topic: 'Technology', band: '7.5', word: 'stay well-informed', ipa: '/steɪ ˌwel.ɪnˈfɔːmd/', meaning: 'luôn cập nhật thông tin đầy đủ chính xác', ex: 'Credible podcasts help busy commuters stay well-informed effortlessly.', exVi: 'Podcast uy tín giúp người đi làm bận rộn cập nhật tin tức dễ dàng.', tip: 'Dùng mượt ở cả Speaking Part 1–3 lẫn Writing Task 2.' },

    { topic: 'Society & Family', band: '7.5', word: 'lend a helping hand', ipa: '/lend ə ˈhelp.ɪŋ hænd/', meaning: 'chung tay giúp đỡ một tay khi người khác cần', ex: 'Warm neighbors always lend a helping hand during sudden family emergencies.', exVi: 'Hàng xóm tốt bụng luôn sẵn lòng giúp đỡ khi gia đình gặp việc khẩn cấp.', tip: 'Idiom tự nhiên cực sáng điểm Speaking Part 2 (Neighbors/Friends).' },
    { topic: 'Society & Family', band: '7.5', word: 'shape moral character', ipa: '/ʃeɪp ˈmɒr.əl ˈkær.ɪk.tər/', meaning: 'hình thành nhân cách và đạo đức tốt đẹp', ex: 'Consistent parental guidance helps shape strong moral character in children.', exVi: 'Sự dẫn dắt đều đặn của cha mẹ giúp hình thành nhân cách vững vàng cho trẻ.', tip: 'Cụm tủ Ngọc Bách cho đề Parenting & Education.' },
    { topic: 'Society & Family', band: '7.5', word: 'narrow the wealth gap', ipa: '/ˈnær.əʊ ðə welθ ɡæp/', meaning: 'thu hẹp khoảng cách giàu nghèo trong xã hội', ex: 'Equal access to coding and trade skills helps narrow the wealth gap.', exVi: 'Cơ hội học lập trình và nghề bình đẳng giúp thu hẹp khoảng cách giàu nghèo.', tip: 'Cặp chuẩn: widen ↔ narrow the wealth gap.' },

    { topic: 'Crime & Law', band: '7.5', word: 'commit minor offenses', ipa: '/kəˈmɪt ˈmaɪ.nər əˈfen.sɪz/', meaning: 'phạm những lỗi vi phạm nhỏ ít nghiêm trọng', ex: 'Community service suits teenagers who commit minor offenses.', exVi: 'Lao động công ích phù hợp với thanh thiếu niên phạm các lỗi nhỏ.', tip: 'Luôn dùng động từ "COMMIT a crime / an offense".' },
    { topic: 'Crime & Law', band: '7.5', word: 'enforce traffic regulations', ipa: '/ɪnˈfɔːs ˈtræf.ɪk ˌreɡ.jəˈleɪ.ʃənz/', meaning: 'thực thi nghiêm ngặt các quy định giao thông', ex: 'Automated cameras help police enforce traffic regulations fairly.', exVi: 'Camera tự động giúp cảnh sát thực thi luật giao thông công bằng hơn.', tip: 'Động từ C1 "enforce" = đảm bảo luật được áp dụng thực tế.' },
    { topic: 'Crime & Law', band: '7.5', word: 'reduce reoffending rates', ipa: '/rɪˈdjuːs ˌriː.əˈfen.dɪŋ reɪts/', meaning: 'giảm tỷ lệ tái phạm tội sau khi ra tù', ex: 'Vocational prison classes noticeably reduce reoffending rates nationwide.', exVi: 'Lớp dạy nghề trong trại giam giảm rõ rệt tỷ lệ tái phạm tội trên toàn quốc.', tip: 'Cụm Band 8.0 chuẩn giám khảo cho đề Rehabilitation vs Punishment.' },

    { topic: 'Government', band: '7.5', word: 'promote economic stability', ipa: '/prəˈməʊt ˌiː.kəˈnɒm.ɪk stəˈbɪl.ə.ti/', meaning: 'thúc đẩy sự ổn định kinh tế bền vững', ex: 'Predictable tax policies promote long-term economic stability.', exVi: 'Chính sách thuế ổn định thúc đẩy sự vững vàng kinh tế dài hạn.', tip: 'Collocation chuẩn cho mọi đề Government & Economy.' },
    { topic: 'Government', band: '7.5', word: 'invest in public infrastructure', ipa: '/ɪnˈvest ɪn ˈpʌb.lɪk ˈɪn.frə.strʌk.tʃər/', meaning: 'đầu tư vào cơ sở hạ tầng công cộng thiết yếu', ex: 'Cities must invest in public infrastructure to support growing populations.', exVi: 'Thành phố phải đầu tư hạ tầng công cộng để đáp ứng dân số tăng nhanh.', tip: 'Dùng thay "build more roads and bridges" → Band 7.5+.' },
    { topic: 'Government', band: '7.5', word: 'ensure equal opportunities', ipa: '/ɪnˈʃʊər ˈiː.kwəl ˌɒp.əˈtʃuː.nə.tiz/', meaning: 'đảm bảo cơ hội bình đẳng công bằng cho mọi người', ex: 'Free primary schooling helps ensure equal opportunities regardless of wealth.', exVi: 'Giáo dục tiểu học miễn phí giúp đảm bảo cơ hội bình đẳng bất kể giàu nghèo.', tip: 'Cụm kết bài Task 2 chuẩn Band 8.0.' },

    { topic: 'Media & Art', band: '7.5', word: 'spark public debate', ipa: '/spɑːk ˈpʌb.lɪk dɪˈbeɪt/', meaning: 'khơi dậy cuộc tranh luận sôi nổi trong công chúng', ex: 'Controversial documentaries often spark public debate about food safety.', exVi: 'Phim tài liệu gây tranh cãi thường khơi dậy tranh luận về an toàn thực phẩm.', tip: 'Động từ sắc nét "spark" = châm ngòi/khơi dậy.' },
    { topic: 'Media & Art', band: '7.5', word: 'preserve artistic traditions', ipa: '/prɪˈzɜːv ɑːˈtɪs.tɪk trəˈdɪʃ.ənz/', meaning: 'gìn giữ các truyền thống nghệ thuật dân tộc', ex: 'Local grants encourage youth to preserve traditional artistic crafts.', exVi: 'Quỹ tài trợ địa phương khuyến khích giới trẻ gìn giữ nghề nghệ thuật truyền thống.', tip: 'Rất hợp cho đề Arts & Government Funding.' },
    { topic: 'Media & Art', band: '7.5', word: 'fact-check online sources', ipa: '/ˈfækt.tʃek ˈɒn.laɪn ˈsɔː.sɪz/', meaning: 'kiểm chứng độ xác thực của nguồn tin trên mạng', ex: 'Students must learn to fact-check online sources before sharing news.', exVi: 'Học sinh phải học cách kiểm chứng nguồn tin mạng trước khi chia sẻ.', tip: 'Cụm cực thời sự cho đề Media Literacy 2026–2027.' },

    { topic: 'Travel & Speaking', band: '7.0', word: 'step out of my comfort zone', ipa: '/step aʊt əv maɪ ˈkʌm.fət zəʊn/', meaning: 'bước ra khỏi vùng an toàn để thử thách bản thân', ex: 'Speaking English with strangers helped me step out of my comfort zone.', exVi: 'Nói tiếng Anh với người lạ giúp tôi bước ra khỏi vùng an toàn của mình.', tip: 'Idiom Speaking Part 2 siêu ăn điểm (đề Challenge / Growth).' },
    { topic: 'Travel & Speaking', band: '7.0', word: 'make lifelong memories', ipa: '/meɪk ˈlaɪf.lɒŋ ˈmem.ər.iz/', meaning: 'tạo nên những kỷ niệm đẹp đáng nhớ suốt đời', ex: 'Traveling with close friends always helps us make lifelong memories.', exVi: 'Du lịch cùng bạn thân luôn giúp chúng tôi tạo nên những kỷ niệm trọn đời.', tip: 'Câu chốt ấm áp tự nhiên cho Speaking Part 2 (Describe a trip).' },
    { topic: 'Travel & Speaking', band: '7.0', word: 'a home away from home', ipa: '/ə həʊm əˈweɪ frɒm həʊm/', meaning: 'một nơi ấm áp thân quen như ngôi nhà thứ hai', ex: 'That cozy riverside cafe has become a home away from home for me.', exVi: 'Quán cà phê ấm cúng bên sông đó đã trở thành ngôi nhà thứ hai của tôi.', tip: 'Idiom C1 cực đẹp cho đề Favorite Place / Cafe / Hometown!' }
  ];

  function injectV72Vocab() {
    if (typeof BASE_VOCAB === 'undefined' || !Array.isArray(BASE_VOCAB)) return;
    const map = new Map();
    for (let i = 0; i < BASE_VOCAB.length; i++) {
      const x = BASE_VOCAB[i];
      if (x && x.word) map.set(String(x.word).toLowerCase().trim(), x);
    }
    V72_NGOCBACH_VAULT.forEach((it, idx) => {
      const k = it.word.toLowerCase().trim();
      if (map.has(k)) return;
      const rec = {
        id: `v72nb_${idx + 1}`,
        word: it.word, ipa: it.ipa, pos: 'colloc', band: it.band, topic: it.topic, reg: 'academic',
        type: 'Collocation', meaning: it.meaning, col: it.word, ex: it.ex, exVi: it.exVi, syn: '', tip: it.tip
      };
      BASE_VOCAB.push(rec);
      map.set(k, rec);
    });
    window.__vocabFilterCache = null;
  }

  /* ========================================================================
     2. INTERACTIVE NGỌC BÁCH 10-TOPIC PHRASE VAULT CARD (#tab-vocab)
     ======================================================================== */
  function mountNgocBachVaultCard() {
    const tab = document.getElementById('tab-vocab');
    if (!tab || document.getElementById('v72-nb-vault')) return;
    const card = document.createElement('div');
    card.id = 'v72-nb-vault';
    card.className = 'v72-card';
    let curTopic = 'Tất cả';
    let showCount = 6;

    const render = () => {
      const list = curTopic === 'Tất cả'
        ? V72_NGOCBACH_VAULT
        : V72_NGOCBACH_VAULT.filter((x) => x.topic === curTopic);
      const shown = list.slice(0, showCount);

      card.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px">
          <div>
            <span class="v51-j-badge">📚 KHO CỤM TỪ IELTS NGỌC BÁCH · 10 CHỦ ĐỀ · ${V72_NGOCBACH_VAULT.length} CỤM BAND 7.0–8.0+</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin:4px 0 0">Học theo cụm Collocation ăn điểm — bấm loa nghe giọng Studio UK/US</h3>
          </div>
          <span class="v65-pill">Hiển thị ${shown.length}/${list.length} cụm</span>
        </div>

        <div class="v72-topic-strip">
          ${NB_TOPICS.map((t) => `
            <button type="button" class="v72-topic-pill ${t === curTopic ? 'active' : ''}" data-v72-tp="${esc(t)}">${esc(t)}</button>
          `).join('')}
        </div>

        <div class="v72-vault-grid">
          ${shown.map((it) => `
            <div class="v72-phrase-item">
              <div class="v72-phrase-head">
                <div>
                  <div class="v72-phrase-en">${esc(it.word)}</div>
                  <div style="font-size:11.5px;color:var(--text-secondary)">${esc(it.ipa)} · <b>Band ${esc(it.band)}</b> · ${esc(it.topic)}</div>
                </div>
                <div style="display:flex;gap:4px;flex-shrink:0">
                  <button type="button" class="v52-vbtn pri" data-v72-uk="${esc(it.word)}" style="padding:3px 7px;font-size:11px">UK</button>
                  <button type="button" class="v52-vbtn" data-v72-us="${esc(it.word)}" style="padding:3px 7px;font-size:11px">US</button>
                </div>
              </div>
              <div style="font-size:13px">🇻🇳 <strong>${esc(it.meaning)}</strong></div>
              <div style="font-size:12.5px;line-height:1.5">
                <em>“${esc(it.ex)}”</em>
                <button type="button" class="v52-vbtn" data-v72-ex="${esc(it.ex)}" style="padding:1px 6px;font-size:10.5px;margin-left:4px">🔊 Câu</button>
              </div>
              <div style="font-size:12px;color:var(--text-secondary)">↳ ${esc(it.exVi)}</div>
              <div style="font-size:11.5px;color:var(--accent);font-weight:700">💡 ${esc(it.tip)}</div>
            </div>
          `).join('')}
        </div>

        ${list.length > showCount ? `
          <div style="margin-top:10px;text-align:center">
            <button type="button" class="v52-vbtn pri" id="v72-vault-more">Xem thêm cụm từ (${list.length - showCount} cụm nữa) ↓</button>
          </div>
        ` : ''}
      `;

      card.querySelectorAll('[data-v72-tp]').forEach((b) => {
        b.onclick = () => { curTopic = b.dataset.v72Tp; showCount = 6; render(); };
      });
      card.querySelectorAll('[data-v72-uk]').forEach((b) => {
        b.onclick = () => say(b.dataset.v72Uk, 'en-GB', 0.92);
      });
      card.querySelectorAll('[data-v72-us]').forEach((b) => {
        b.onclick = () => say(b.dataset.v72Us, 'en-US', 0.92);
      });
      card.querySelectorAll('[data-v72-ex]').forEach((b) => {
        b.onclick = () => say(b.dataset.v72Ex, 'en-GB', 0.9);
      });
      const moreBtn = card.querySelector('#v72-vault-more');
      if (moreBtn) moreBtn.onclick = () => { showCount += 12; render(); };
    };

    render();
    tab.appendChild(card);
  }

  /* ========================================================================
     3. MODERN BENTO DASHBOARD & 15-MIN DAILY 3-STEP CHECKLIST (#tab-dashboard)
     ======================================================================== */
  function mountModernDashboardCard() {
    const dash = document.getElementById('tab-dashboard');
    if (!dash || document.getElementById('v72-bento-dash')) return;
    const savedKey = new Date().toISOString().slice(0, 10);
    let doneMap = {};
    try {
      const raw = JSON.parse(localStorage.getItem(LS_DAILY_STEPS) || '{}');
      if (raw.date === savedKey && raw.done) doneMap = raw.done;
    } catch {}
    const saveDone = () => {
      try { localStorage.setItem(LS_DAILY_STEPS, JSON.stringify({ date: savedKey, done: doneMap })); } catch {}
    };

    const card = document.createElement('div');
    card.id = 'v72-bento-dash';
    card.className = 'v72-card';

    const steps = [
      { id: 's1', txt: '1. ⌨️ Gõ sâu 5 cụm từ + Ôn lại mốc 5 phút', min: '5p' },
      { id: 's2', txt: '2. 🎧 Nghe điền từ Part 1–4 & Soi bẫy Reading', min: '5p' },
      { id: 's3', txt: '3. 🎙️ Nói 1 Cue Card + Chấm nhanh Writing', min: '5p' }
    ];

    const render = () => {
      card.innerHTML = `
        <div class="v72-bento-grid">
          <div class="v72-subbox">
            <span class="v51-j-badge">📊 LỘ TRÌNH BAND THÔNG MINH · BENTO V72</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:16.5px;font-weight:800;margin:6px 0 10px">Cân bằng 4 kỹ năng hướng mục tiêu Band 8.0</h3>
            <div class="v72-hero-stats">
              <div class="v72-ring-wrap">
                <svg width="86" height="86" viewBox="0 0 92 92">
                  <circle cx="46" cy="46" r="38" fill="none" stroke="rgba(14,90,84,0.14)" stroke-width="9" />
                  <circle cx="46" cy="46" r="38" fill="none" stroke="var(--accent, #0e5a54)" stroke-width="9"
                    stroke-dasharray="238.7" stroke-dashoffset="62" stroke-linecap="round" transform="rotate(-90 46 46)" />
                </svg>
                <div class="v72-ring-label"><span>6.5</span><small>Mục tiêu 8.0</small></div>
              </div>
              <div class="v72-skill-bars">
                <div class="v72-sbar-row"><span>🎧 Listening</span><div class="v72-sbar-track"><div class="v72-sbar-fill" style="width:74%"></div></div><span>7.0</span></div>
                <div class="v72-sbar-row"><span>📖 Reading</span><div class="v72-sbar-track"><div class="v72-sbar-fill" style="width:68%"></div></div><span>6.5</span></div>
                <div class="v72-sbar-row"><span>✍️ Writing</span><div class="v72-sbar-track"><div class="v72-sbar-fill" style="width:58%"></div></div><span>6.0</span></div>
                <div class="v72-sbar-row"><span>🎙️ Speaking</span><div class="v72-sbar-track"><div class="v72-sbar-fill" style="width:64%"></div></div><span>6.5</span></div>
              </div>
            </div>
          </div>

          <div class="v72-subbox">
            <span class="v51-j-badge">⚡ 15 PHÚT / NGÀY (CHỐNG QUÁ TẢI)</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:16.5px;font-weight:800;margin:6px 0 4px">3 bước học gọn hôm nay</h3>
            ${steps.map((st) => `
              <div class="v72-step-item ${doneMap[st.id] ? 'done' : ''}" data-v72-st="${st.id}">
                <span>${doneMap[st.id] ? '✅ ' : ''}${esc(st.txt)}</span>
                <span class="v65-pill">${st.min}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      card.querySelectorAll('[data-v72-st]').forEach((el) => {
        el.onclick = () => {
          const id = el.dataset.v72St;
          doneMap[id] = !doneMap[id];
          saveDone();
          render();
        };
      });
    };
    render();
    dash.insertBefore(card, dash.firstChild);
  }

  /* ========================================================================
     4. LISTENING FORM COMPLETION + TRAP RADAR (#tab-listening)
     ======================================================================== */
  function mountListeningFormLab() {
    const tab = document.getElementById('tab-listening');
    if (!tab || document.getElementById('v72-listen-form')) return;
    const card = document.createElement('div');
    card.id = 'v72-listen-form';
    card.className = 'v72-card';

    const script = 'Good morning, Greenfield Sports Centre. Our weekend swimming pass normally costs 45 pounds, oh sorry, with your student card it is reduced to 32 pounds. Classes take place in the North building, right opposite the main library.';
    card.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px">
        <div>
          <span class="v51-j-badge">🎧 LISTENING THI MÁY TÍNH · FORM COMPLETION + RADAR BẪY</span>
          <h3 style="font-family:'Fraunces',Georgia,serif;font-size:16.5px;font-weight:800;margin:4px 0 0">Điền từ trực tiếp như phòng thi IELTS thật (Part 1)</h3>
        </div>
        <div style="display:flex;gap:5px;flex-wrap:wrap">
          <button type="button" class="v52-vbtn pri" id="v72-l-play">🔊 Nghe băng UK</button>
          <button type="button" class="v52-vbtn" id="v72-l-slow">🐢 Chậm 0.8x</button>
        </div>
      </div>
      <div style="margin-top:10px;display:grid;gap:9px;font-size:13.5px">
        <div>1. Student weekend pass fee: £ <input class="v72-blank-inp" id="v72-lb1" placeholder="nhập số..." /></div>
        <div>2. Swimming classes location: <input class="v72-blank-inp" id="v72-lb2" placeholder="nhập 1 từ..." /> building</div>
      </div>
      <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="v52-vbtn pri" id="v72-l-chk">✓ Chấm bài &amp; Soi bẫy</button>
        <button type="button" class="v52-vbtn" id="v72-l-demo">💡 Điền thử đáp án chuẩn</button>
      </div>
      <div id="v72-l-fb" style="margin-top:8px;font-size:13px;font-weight:700"></div>
    `;
    card.querySelector('#v72-l-play').onclick = () => say(script, 'en-GB', 0.94);
    card.querySelector('#v72-l-slow').onclick = () => say(script, 'en-GB', 0.8);
    card.querySelector('#v72-l-demo').onclick = () => {
      card.querySelector('#v72-lb1').value = '32';
      card.querySelector('#v72-lb2').value = 'North';
    };
    card.querySelector('#v72-l-chk').onclick = () => {
      const a1 = card.querySelector('#v72-lb1').value.trim();
      const a2 = card.querySelector('#v72-lb2').value.trim().toLowerCase();
      card.querySelector('#v72-l-fb').innerHTML = (a1 === '32' && a2 === 'north')
        ? '<span style="color:#15803d">🎉 Chuẩn 2/2! Bạn đã né bẫy giá cũ £45 và bắt đúng vị trí “North”!</span>'
        : '<span style="color:#b91c1c">⚠️ Kiểm tra lại nhé: Câu 1 là <b>32</b> (bẫy £45 giá thường), Câu 2 là <b>North</b>!</span>';
    };
    tab.appendChild(card);
  }

  /* ========================================================================
     5. READING SPLIT-SCREEN EVIDENCE LOCATOR (#tab-reading)
     ======================================================================== */
  function mountReadingLocator() {
    const tab = document.getElementById('tab-reading');
    if (!tab || document.getElementById('v72-read-locator')) return;
    const card = document.createElement('div');
    card.id = 'v72-read-locator';
    card.className = 'v72-card';
    card.innerHTML = `
      <span class="v51-j-badge">📖 READING SPLIT-SCREEN · SOI DẪN CHỨNG 1 CHẠM</span>
      <div class="v72-bento-grid">
        <div class="v72-subbox">
          <div style="font-size:13.5px;line-height:1.7">
            Urban vertical farms grow crops in stacked indoor layers using LED lighting and recycled mist.
            <span id="v72-proof-span">Because water circulates inside a closed loop, vertical facilities use up to 95 percent less water than conventional open-field agriculture.</span>
            However, high electricity bills restrict most commercial farms to leafy greens and herbs.
          </div>
          <button type="button" class="v52-vbtn" id="v72-loc-btn" style="margin-top:8px">🔍 Soi dẫn chứng ngay trong bài</button>
        </div>
        <div class="v72-subbox">
          <div style="font-weight:800;font-size:13.5px;margin-bottom:6px">“Vertical farms consume substantially less water than traditional outdoor farming.”</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="v57-opt-btn" data-v72-r="TRUE" style="flex:1">TRUE</button>
            <button type="button" class="v57-opt-btn" data-v72-r="FALSE" style="flex:1">FALSE</button>
            <button type="button" class="v57-opt-btn" data-v72-r="NOT GIVEN" style="flex:1">NOT GIVEN</button>
          </div>
          <div id="v72-r-fb" style="margin-top:8px;font-size:12.5px;font-weight:700"></div>
        </div>
      </div>
    `;
    const proof = card.querySelector('#v72-proof-span');
    card.querySelector('#v72-loc-btn').onclick = () => proof.classList.add('v72-proof-hl');
    card.querySelectorAll('[data-v72-r]').forEach((b) => {
      b.onclick = () => {
        card.querySelectorAll('[data-v72-r]').forEach((x) => x.classList.remove('ok', 'err'));
        const ok = b.dataset.v72R === 'TRUE';
        b.classList.add(ok ? 'ok' : 'err');
        proof.classList.add('v72-proof-hl');
        card.querySelector('#v72-r-fb').innerHTML = ok
          ? '<span style="color:#15803d">✅ Chính xác TRUE! “use up to 95% less water” = “consume substantially less water”.</span>'
          : '<span style="color:#b91c1c">❌ Đáp án đúng là TRUE — xem câu dẫn chứng đã tô vàng bên trái nhé!</span>';
      };
    });
    tab.appendChild(card);
  }

  /* ========================================================================
     6. WRITING LIVE 4-CRITERIA ANALYZER (#tab-writing)
     ======================================================================== */
  function mountWritingLiveEstimator() {
    const tab = document.getElementById('tab-writing');
    if (!tab || document.getElementById('v72-write-est')) return;
    const card = document.createElement('div');
    card.id = 'v72-write-est';
    card.className = 'v72-card';
    card.innerHTML = `
      <span class="v51-j-badge">✍️ WRITING LIVE 4-CRITERIA ANALYZER</span>
      <h3 style="font-family:'Fraunces',Georgia,serif;font-size:16.5px;font-weight:800;margin:4px 0 0">Chấm nhanh số từ · Từ nối · Cụm Band 7+ theo thời gian thực</h3>
      <textarea class="v72-textarea" id="v72-w-area">While smartphones undeniably boost daily convenience, excessive screen time frequently leads to fragmented attention spans. Consequently, authorities and schools should encourage healthier digital habits so young people can maintain strong focus in the long run.</textarea>
      <div class="v72-crit-grid">
        <div class="v72-crit-box"><b id="v72-w-cnt">0</b><span>Số từ</span></div>
        <div class="v72-crit-box"><b id="v72-w-lnk">0</b><span>Từ nối học thuật</span></div>
        <div class="v72-crit-box"><b id="v72-w-voc">0</b><span>Từ/cụm Band 7+</span></div>
        <div class="v72-crit-box"><b id="v72-w-bnd">6.0</b><span>Ước lượng Band</span></div>
      </div>
      <div id="v72-w-tip" style="margin-top:8px;font-size:12.5px;font-weight:700;color:var(--accent)"></div>
    `;
    const area = card.querySelector('#v72-w-area');
    const LINKS = ['while', 'however', 'consequently', 'furthermore', 'moreover', 'although', 'whereas', 'therefore', 'nevertheless', 'additionally', 'hence'];
    const C1_SET = ['undeniably', 'excessive', 'fragmented', 'authorities', 'maintain', 'long run', 'mitigate', 'exacerbate', 'indispensable', 'conducive', 'beneficial', 'sustainable', 'productivity', 'stringent', 'consensus', 'curriculum'];
    const calc = () => {
      const txt = area.value.trim();
      const words = txt ? txt.split(/\s+/).filter(Boolean).length : 0;
      const low = txt.toLowerCase();
      const links = LINKS.filter((k) => new RegExp('\\b' + k + '\\b').test(low)).length;
      const voc = C1_SET.filter((k) => low.includes(k)).length;
      const est = Math.min(8.5, (5.0 + Math.min(1.2, words / 40) + Math.min(1.0, links * 0.45) + Math.min(1.3, voc * 0.3))).toFixed(1);
      card.querySelector('#v72-w-cnt').textContent = words;
      card.querySelector('#v72-w-lnk').textContent = links;
      card.querySelector('#v72-w-voc').textContent = voc;
      card.querySelector('#v72-w-bnd').textContent = est;
      card.querySelector('#v72-w-tip').textContent = links >= 2
        ? '✅ Tuyệt vời! Từ nối & collocation rõ ràng. Thêm 1 ví dụ cụ thể (For instance...) để tiến gần Band 8.0!'
        : '💡 Mẹo tăng Band nhanh: thêm ít nhất 2 từ nối (While / However / Consequently) để nâng điểm Coherence!';
    };
    area.addEventListener('input', calc);
    calc();
    tab.appendChild(card);
  }

  /* ========================================================================
     7. SPEAKING PART 2 CUE CARD TIMER (#tab-speaking)
     ======================================================================== */
  function mountSpeakingCueTimer() {
    const tab = document.getElementById('tab-speaking');
    if (!tab || document.getElementById('v72-speak-cue')) return;
    const card = document.createElement('div');
    card.id = 'v72-speak-cue';
    card.className = 'v72-card';
    card.innerHTML = `
      <span class="v51-j-badge">🎙️ SPEAKING PART 2 · PHÒNG THI CUE CARD BẤM GIỜ THẬT</span>
      <div class="v72-bento-grid">
        <div class="v72-subbox">
          <div style="font-weight:800;font-size:15px">Describe a useful habit you recently started</div>
          <div style="font-size:13px;margin-top:6px;line-height:1.6">
            • What the habit is<br />
            • When and why you started it<br />
            • How it helps your daily life<br />
            • And explain whether you will keep doing it.
          </div>
          <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;align-items:center">
            <button type="button" class="v52-vbtn pri" id="v72-sp-1m">⏱ Chuẩn bị 1p</button>
            <button type="button" class="v52-vbtn" id="v72-sp-2m">🎙️ Nói thật 2p</button>
            <span id="v72-sp-clk" style="font-family:'JetBrains Mono',monospace;font-weight:800;font-size:16px;color:var(--accent)">01:00</span>
          </div>
        </div>
        <div class="v72-subbox" style="font-size:13px;line-height:1.65">
          <strong>Mở câu:</strong> “<span class="v72-proof-hl">To be honest</span>, one habit that transformed my mornings is…”<br />
          <strong>Nối ý:</strong> “<span class="v72-proof-hl">On top of that</span>, it helps me <span class="v72-proof-hl">recharge my batteries</span>.”<br />
          <strong>Chốt:</strong> “<span class="v72-proof-hl">All in all</span>, sticking to it has really <span class="v72-proof-hl">paid off</span>.”
        </div>
      </div>
    `;
    let spInt = null;
    const startTimer = (sec) => {
      clearInterval(spInt);
      let left = sec;
      const paint = () => {
        const m = String(Math.floor(left / 60)).padStart(2, '0');
        const s = String(left % 60).padStart(2, '0');
        card.querySelector('#v72-sp-clk').textContent = `${m}:${s}`;
      };
      paint();
      spInt = setInterval(() => {
        left -= 1;
        if (left <= 0) { clearInterval(spInt); left = 0; }
        paint();
      }, 1000);
    };
    card.querySelector('#v72-sp-1m').onclick = () => startTimer(60);
    card.querySelector('#v72-sp-2m').onclick = () => startTimer(120);
    tab.appendChild(card);
  }

  function boot() {
    injectV72Vocab();
    setTimeout(() => {
      mountNgocBachVaultCard();
      mountModernDashboardCard();
      mountListeningFormLab();
      mountReadingLocator();
      mountWritingLiveEstimator();
      mountSpeakingCueTimer();
    }, 600);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
