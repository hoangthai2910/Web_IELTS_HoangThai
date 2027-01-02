/* ==========================================================================
   Lucas Band 8.0 — Upgrade v75 (IELTS Ngọc Bách Mega Expansion Pack):
   1. +56 Curated Collocations & High-Band Phrase Clusters (8 NEW Topics)
      - Food & Cooking · Sports & Fitness · Advertising & Shopping
      - Animals & Nature · Housing & Space · Language & Study
      - Work & Career · Speaking Band 8–9 Idioms
      - Injected into BASE_VOCAB (deduplicated, resets __vocabFilterCache)
      - Interactive browser card (#v75-nb-extra) in #tab-vocab with UK/US/Câu audio
   2. Writing Task 1 Trend & Comparison Formula Bank (#v75-nb-task1) in #tab-writing
      - Verbs / Nouns / Adj-Adv table + 3 classic Ngọc Bách sentence structures
   3. Speaking Part 1/2/3 High-Scoring Formulas (#v75-nb-spformulas) in #tab-speaking
      - 8 signature Ngọc Bách speaking formulas with Band 8+ examples & shadowing audio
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
     1. +56 IELTS NGỌC BÁCH EXTRA COLLOCATIONS & PHRASES (8 NEW TOPICS)
     ======================================================================== */
  const V75_TOPICS = [
    'Tất cả',
    'Food & Cooking',
    'Sports & Fitness',
    'Advertising & Shopping',
    'Animals & Nature',
    'Housing & Space',
    'Language & Study',
    'Work & Career',
    'Speaking Band 8–9 Idioms'
  ];

  const V75_NGOCBACH_EXTRA = [
    // --- 1. Food & Cooking (7) ---
    { topic: 'Food & Cooking', band: '7.0', word: 'sample a little from each dish', ipa: '/ˈsɑːm.pəl ə ˈlɪt.əl frəm iːtʃ dɪʃ/', meaning: 'nếm thử một chút ở mỗi món ăn', ex: 'At family feasts, guests love to sample a little from each dish on the table.', exVi: 'Trong các bữa tiệc gia đình, khách rất thích nếm thử một chút mỗi món trên bàn.', tip: 'Cụm tủ Speaking Part 1–2 Ngọc Bách khi kể về buffet hoặc món Tết.' },
    { topic: 'Food & Cooking', band: '7.0', word: 'home-cooked meals', ipa: '/ˌhəʊmˈkʊkt miːlz/', meaning: 'những bữa cơm tự nấu ấm cúng tại nhà', ex: 'Nothing beats freshly made home-cooked meals after a tiring workday.', exVi: 'Không gì bằng bữa cơm nhà mới nấu sau một ngày làm việc mệt mỏi.', tip: 'Dùng đối lập với "processed / convenience food".' },
    { topic: 'Food & Cooking', band: '7.5', word: 'have a sweet tooth', ipa: '/hæv ə swiːt tuːθ/', meaning: 'rất hảo ngọt, thích ăn bánh kẹo tráng miệng', ex: 'I definitely have a sweet tooth, especially for dark chocolate cake.', exVi: 'Tôi đúng là người hảo ngọt, đặc biệt mê bánh sô-cô-la đen.', tip: 'Idiom tự nhiên cực ăn điểm Speaking Part 1 chủ đề Food.' },
    { topic: 'Food & Cooking', band: '7.5', word: 'locally sourced ingredients', ipa: '/ˈləʊ.kəl.i sɔːst ɪnˈɡriː.di.ənts/', meaning: 'nguyên liệu tươi sạch lấy từ địa phương', ex: 'Farm-to-table cafés rely on locally sourced ingredients to preserve flavor.', exVi: 'Các quán ăn sạch dùng nguyên liệu địa phương để giữ trọn hương vị.', tip: 'Cụm C1 cực sáng cho cả Food & Environment (giảm khí thải vận chuyển).' },
    { topic: 'Food & Cooking', band: '7.5', word: 'cut down on processed food', ipa: '/kʌt daʊn ɒn ˈprəʊ.sest fuːd/', meaning: 'cắt giảm lượng thực phẩm chế biến sẵn', ex: 'Doctors advise teenagers to cut down on processed food and sugary drinks.', exVi: 'Bác sĩ khuyên thanh thiếu niên cắt giảm đồ ăn chế biến sẵn và nước ngọt.', tip: 'Phrasal verb chuẩn thay cho "eat less junk food".' },
    { topic: 'Food & Cooking', band: '7.0', word: 'mouth-watering aroma', ipa: '/ˈmaʊθˌwɔː.tər.ɪŋ əˈrəʊ.mə/', meaning: 'mùi thơm nức mũi, khiến thèm ăn', ex: 'A mouth-watering aroma of grilled herbs drifted from the night market.', exVi: 'Mùi thơm nức mũi của thảo mộc nướng lan tỏa từ khu chợ đêm.', tip: 'Từ vựng miêu tả cực sống động cho Speaking Part 2.' },
    { topic: 'Food & Cooking', band: '7.5', word: 'traditional culinary heritage', ipa: '/trəˈdɪʃ.ən.əl ˈkʌl.ɪ.nər.i ˈher.ɪ.tɪdʒ/', meaning: 'di sản ẩm thực truyền thống lâu đời', ex: 'Street vendors play a vital role in keeping traditional culinary heritage alive.', exVi: 'Hàng quán đường phố góp phần quan trọng giữ gìn di sản ẩm thực truyền thống.', tip: 'Paraphrase đẳng cấp cho "old local food culture".' },

    // --- 2. Sports & Fitness (7) ---
    { topic: 'Sports & Fitness', band: '7.0', word: 'stay in good shape', ipa: '/steɪ ɪn ɡʊd ʃeɪp/', meaning: 'giữ gìn vóc dáng và thể lực cân đối', ex: 'Swimming three times a week helps me stay in good shape year-round.', exVi: 'Bơi ba buổi một tuần giúp tôi giữ dáng khỏe mạnh quanh năm.', tip: 'Dùng thay cho "be healthy and thin" trong Speaking Part 1.' },
    { topic: 'Sports & Fitness', band: '7.0', word: 'build up stamina', ipa: '/bɪld ʌp ˈstæm.ɪ.nə/', meaning: 'rèn luyện tăng dần sức bền thể lực', ex: 'Consistent morning jogging gradually builds up your cardiovascular stamina.', exVi: 'Chạy bộ buổi sáng đều đặn giúp tăng dần sức bền tim mạch.', tip: 'Collocation chuẩn: "build up stamina / endurance / strength".' },
    { topic: 'Sports & Fitness', band: '7.5', word: 'a sedentary lifestyle', ipa: '/ə ˈsed.ən.tər.i ˈlaɪf.staɪl/', meaning: 'lối sống ít vận động, ngồi nhiều một chỗ', ex: 'Office workers must counteract a sedentary lifestyle with brisk daily walks.', exVi: 'Nhân viên văn phòng cần khắc phục lối sống ít vận động bằng việc đi bộ nhanh.', tip: 'Cụm xương sống Ngọc Bách cho mọi đề Health & Sport.' },
    { topic: 'Sports & Fitness', band: '7.5', word: 'foster team spirit', ipa: '/ˈfɒs.tər tiːm ˈspɪr.ɪt/', meaning: 'nuôi dưỡng tinh thần đồng đội gắn kết', ex: 'Competitive team sports foster team spirit and trust among classmates.', exVi: 'Thể thao đồng đội nuôi dưỡng tinh thần tập thể và sự tin tưởng giữa bạn học.', tip: 'Ý tưởng “vạn năng” cho đề Team Sports vs Individual Sports.' },
    { topic: 'Sports & Fitness', band: '7.0', word: 'push one’s physical limits', ipa: '/pʊʃ wʌnz ˈfɪz.ɪ.kəl ˈlɪm.ɪts/', meaning: 'vượt qua giới hạn thể chất của bản thân', ex: 'Marathon runners enjoy pushing their physical limits through months of training.', exVi: 'Người chạy marathon thích chinh phục giới hạn thể chất qua nhiều tháng tập luyện.', tip: 'Cụm hay cho Speaking Part 2 về môn thể thao hoặc thử thách.' },
    { topic: 'Sports & Fitness', band: '7.5', word: 'promote sportsmanship', ipa: '/prəˈməʊt ˈspɔːts.mən.ʃɪp/', meaning: 'đề cao tinh thần thể thao cao thượng', ex: 'Youth coaches should promote sportsmanship above winning at all costs.', exVi: 'Huấn luyện viên trẻ nên đề cao tinh thần thể thao hơn việc thắng bằng mọi giá.', tip: 'Từ vựng C1 cực sáng cho đề International Sporting Events.' },
    { topic: 'Sports & Fitness', band: '7.0', word: 'blow off steam', ipa: '/bləʊ ɒf stiːm/', meaning: 'xả bớt căng thẳng, bức bối trong người', ex: 'A quick badminton match lets students blow off steam after final exams.', exVi: 'Một trận cầu lông ngắn giúp học sinh xả hết căng thẳng sau kỳ thi.', tip: 'Idiom tự nhiên rất chuộng trong Speaking Part 1–2.' },

    // --- 3. Advertising & Shopping (7) ---
    { topic: 'Advertising & Shopping', band: '7.5', word: 'impulse buying', ipa: '/ˈɪm.pʌls ˈbaɪ.ɪŋ/', meaning: 'mua sắm bốc đồng không có kế hoạch trước', ex: 'Flash sales on mobile apps frequently trigger impulse buying among youths.', exVi: 'Chương trình giảm giá chớp nhoáng trên app thường kích thích mua sắm bốc đồng.', tip: 'Từ khóa tủ Writing Task 2 chủ đề Consumerism & Ads.' },
    { topic: 'Advertising & Shopping', band: '7.5', word: 'misleading advertisements', ipa: '/ˌmɪsˈliː.dɪŋ ədˈvɜː.tɪs.mənts/', meaning: 'những quảng cáo gây hiểu lầm, phóng đại sự thật', ex: 'Regulators should penalize brands that publish misleading advertisements.', exVi: 'Cơ quan quản lý nên phạt các nhãn hàng đăng quảng cáo gây hiểu lầm.', tip: 'Thay cho "fake ads" → chuẩn văn phong học thuật Band 7.5.' },
    { topic: 'Advertising & Shopping', band: '7.5', word: 'spread the reputation far and wide', ipa: '/spred ðə ˌrep.jʊˈteɪ.ʃən fɑːr ænd waɪd/', meaning: 'lan tỏa danh tiếng đi khắp muôn nơi', ex: 'Word-of-mouth reviews spread the bakery’s reputation far and wide.', exVi: 'Đánh giá truyền miệng giúp tiệm bánh nổi tiếng vang xa khắp nơi.', tip: 'Cụm tủ Band 8.0 của IELTS Ngọc Bách chủ đề Marketing & Travel!' },
    { topic: 'Advertising & Shopping', band: '7.0', word: 'window shopping', ipa: '/ˈwɪn.dəʊ ˈʃɒp.ɪŋ/', meaning: 'đi dạo ngắm đồ trưng bày chứ chưa mua', ex: 'On rainy weekends, my sister and I enjoy casual window shopping downtown.', exVi: 'Cuối tuần trời mưa, hai chị em tôi thích đi ngắm đồ dạo phố.', tip: 'Cụm giao tiếp tự nhiên chuẩn Speaking Part 1.' },
    { topic: 'Advertising & Shopping', band: '7.5', word: 'brand loyalty', ipa: '/brænd ˈlɔɪ.əl.ti/', meaning: 'lòng trung thành của khách hàng với thương hiệu', ex: 'Reliable customer support builds lasting brand loyalty more than slogans.', exVi: 'Dịch vụ chăm sóc khách hàng tốt tạo lòng trung thành bền hơn khẩu hiệu.', tip: 'Collocation chuẩn cho đề Business & Advertising.' },
    { topic: 'Advertising & Shopping', band: '7.0', word: 'value for money', ipa: '/ˈvæl.juː fɔː ˈmʌn.i/', meaning: 'đáng đồng tiền bát gạo, chất lượng xứng giá', ex: 'Smart shoppers compare warranties to get genuine value for money.', exVi: 'Người mua thông minh so sánh bảo hành để nhận được giá trị xứng đáng số tiền.', tip: 'Cụm kinh điển dùng tốt cả Speaking lẫn Writing.' },
    { topic: 'Advertising & Shopping', band: '7.5', word: 'opt for ... rather than ...', ipa: '/ɒpt fɔː ... ˈrɑː.ðər ðæn .../', meaning: 'chủ động lựa chọn A thay vì B', ex: 'Eco-conscious buyers opt for durable glass bottles rather than single-use plastic.', exVi: 'Người tiêu dùng xanh chọn chai thủy tinh bền thay vì nhựa dùng một lần.', tip: 'Cấu trúc Band 7.5+ Ngọc Bách thay cho "choose ... instead of ...".' },

    // --- 4. Animals & Nature (7) ---
    { topic: 'Animals & Nature', band: '7.5', word: 'on the verge of extinction', ipa: '/ɒn ðə vɜːdʒ əv ɪkˈstɪŋk.ʃən/', meaning: 'đứng trước bờ vực tuyệt chủng hoàn toàn', ex: 'Without strict patrols, rare rhinos will remain on the verge of extinction.', exVi: 'Nếu không tuần tra nghiêm ngặt, tê giác quý hiếm vẫn trên bờ tuyệt chủng.', tip: 'Cụm Band 8.0 chuẩn cho đề Wildlife Conservation.' },
    { topic: 'Animals & Nature', band: '7.5', word: 'illegal poaching', ipa: '/ɪˈliː.ɡəl ˈpəʊ.tʃɪŋ/', meaning: 'nạn săn bắt động vật hoang dã trái phép', ex: 'Community-led reserves have sharply curbed illegal poaching in the region.', exVi: 'Khu bảo tồn do cộng đồng quản lý đã giảm mạnh nạn săn trộm trái phép.', tip: 'Từ vựng chuyên biệt cực ăn điểm Writing & Reading.' },
    { topic: 'Animals & Nature', band: '7.5', word: 'natural habitat loss', ipa: '/ˈnætʃ.rəl ˈhæb.ɪ.tæt lɒs/', meaning: 'sự mất mát môi trường sống tự nhiên', ex: 'Rapid agricultural expansion is the main driver of natural habitat loss.', exVi: 'Mở rộng nông nghiệp ồ ạt là nguyên nhân chính làm mất môi trường sống tự nhiên.', tip: 'Ghép với động từ: trigger / accelerate / prevent.' },
    { topic: 'Animals & Nature', band: '7.5', word: 'captive breeding programs', ipa: '/ˈkæp.tɪv ˈbriː.dɪŋ ˈprəʊ.ɡræmz/', meaning: 'chương trình nhân giống bảo tồn trong điều kiện nuôi nhốt', ex: 'Responsible zoos run captive breeding programs to revive threatened species.', exVi: 'Vườn thú có trách nhiệm chạy chương trình nhân giống để hồi sinh loài nguy cấp.', tip: 'Luận điểm số 1 khi bảo vệ mặt tích cực của Zoos.' },
    { topic: 'Animals & Nature', band: '7.0', word: 'animal cruelty', ipa: '/ˈæn.ɪ.məl ˈkruː.əl.ti/', meaning: 'hành vi ngược đãi, bạo hành động vật', ex: 'Modern consumers refuse cosmetics tested through animal cruelty.', exVi: 'Người tiêu dùng hiện đại từ chối mỹ phẩm thử nghiệm gây hại động vật.', tip: 'Từ khóa tủ cho đề Animal Testing & Vegetarianism.' },
    { topic: 'Animals & Nature', band: '7.5', word: 'ecological balance', ipa: '/ˌiː.kəˈlɒdʒ.ɪ.kəl ˈbæl.əns/', meaning: 'sự cân bằng của hệ sinh thái tự nhiên', ex: 'Even small predators play a crucial role in maintaining ecological balance.', exVi: 'Ngay cả loài săn mồi nhỏ cũng giữ vai trò then chốt duy trì cân bằng sinh thái.', tip: 'Collocation chuẩn: maintain / disrupt / restore ecological balance.' },
    { topic: 'Animals & Nature', band: '7.0', word: 'connect with nature', ipa: '/kəˈnekt wɪð ˈneɪ.tʃər/', meaning: 'kết nối, gần gũi với thiên nhiên quanh mình', ex: 'Weekend hiking trips allow city dwellers to connect with nature deeply.', exVi: 'Các chuyến leo núi cuối tuần giúp người phố thị gần gũi thiên nhiên hơn.', tip: 'Cụm mượt mà cho Speaking Part 1–2 về Parks & Outdoors.' },

    // --- 5. Housing & Space (7) ---
    { topic: 'Housing & Space', band: '7.0', word: 'within walking distance', ipa: '/wɪˈðɪn ˈwɔː.kɪŋ ˈdɪs.təns/', meaning: 'nằm trong cự ly đi bộ rất gần', ex: 'Our apartment is within walking distance of a lively local market.', exVi: 'Căn hộ của chúng tôi cách khu chợ địa phương nhộn nhịp chỉ vài bước chân.', tip: 'Cụm tủ Speaking Part 1 mô tả Hometown / Accommodation.' },
    { topic: 'Housing & Space', band: '7.0', word: 'affordable housing', ipa: '/əˈfɔː.də.bəl ˈhaʊ.zɪŋ/', meaning: 'nhà ở giá phải chăng cho người thu nhập trung bình', ex: 'Growing cities urgently need affordable housing near transit hubs.', exVi: 'Các đô thị đang phát triển rất cần nhà ở giá hợp lý gần trạm giao thông.', tip: 'Từ khóa chuẩn Task 2 Urbanization & Government.' },
    { topic: 'Housing & Space', band: '7.5', word: 'high-rise apartment blocks', ipa: '/ˈhaɪ.raɪz əˈpɑːt.mənt blɒks/', meaning: 'những tòa chung cư cao tầng san sát', ex: 'High-rise apartment blocks optimize land use in densely populated capitals.', exVi: 'Chung cư cao tầng tối ưu diện tích đất ở các thủ đô đông dân.', tip: 'Paraphrase đẳng cấp cho "tall buildings for living".' },
    { topic: 'Housing & Space', band: '7.0', word: 'minimalist interior', ipa: '/ˈmɪn.ɪ.məl.ɪst ɪnˈtɪə.ri.ər/', meaning: 'không gian nội thất tối giản gọn gàng', ex: 'A minimalist interior makes small bedrooms feel brighter and calmer.', exVi: 'Nội thất tối giản khiến phòng ngủ nhỏ trông sáng và thư thái hơn.', tip: 'Rất hợp Speaking Part 2 (Describe a room / house).' },
    { topic: 'Housing & Space', band: '7.5', word: 'urban sprawl', ipa: '/ˈɜː.bən sprɔːl/', meaning: 'sự mở rộng đô thị tràn lan thiếu kiểm soát', ex: 'Unchecked urban sprawl swallows valuable farmland around major cities.', exVi: 'Đô thị hóa tràn lan nuốt mất đất nông nghiệp màu mỡ quanh thành phố lớn.', tip: 'Cụm Band 8.0 sắc bén cho đề Cities & Environment.' },
    { topic: 'Housing & Space', band: '7.0', word: 'sense of community', ipa: '/sens əv kəˈmjuː.nə.ti/', meaning: 'tình làng nghĩa xóm, sự gắn kết cộng đồng', ex: 'Shared courtyard gardens foster a warm sense of community among neighbors.', exVi: 'Khu vườn sân chung nuôi dưỡng sự gắn kết ấm áp giữa hàng xóm.', tip: 'Dùng ăn điểm cả Speaking Part 2 lẫn Writing Task 2.' },
    { topic: 'Housing & Space', band: '7.0', word: 'spacious and well-ventilated', ipa: '/ˈspeɪ.ʃəs ænd ˌwelˈven.tɪ.leɪ.tɪd/', meaning: 'rộng rãi và thông gió thoáng mát', ex: 'Natural cross-breezes keep the living room spacious and well-ventilated.', exVi: 'Gió trời lưu thông giữ cho phòng khách rộng rãi và thoáng mát.', tip: 'Cặp tính từ ăn điểm Speaking Part 1–2 mô tả nhà cửa.' },

    // --- 6. Language & Study (7) ---
    { topic: 'Language & Study', band: '7.5', word: 'command of a language', ipa: '/kəˈmɑːnd əv ə ˈlæŋ.ɡwɪdʒ/', meaning: 'trình độ sử dụng thành thạo một ngôn ngữ', ex: 'Daily shadowing steadily sharpens your spoken command of English.', exVi: 'Luyện nhại theo mỗi ngày giúp cải thiện rõ rệt khả năng nói tiếng Anh.', tip: 'Cụm học thuật: have a good / fluent command of English.' },
    { topic: 'Language & Study', band: '7.5', word: 'mother tongue', ipa: '/ˈmʌð.ər tʌŋ/', meaning: 'tiếng mẹ đẻ', ex: 'Thinking directly in English avoids slow translation from your mother tongue.', exVi: 'Tư duy trực tiếp bằng tiếng Anh giúp tránh dịch chậm từ tiếng mẹ đẻ.', tip: 'Paraphrase tự nhiên cho "native / first language".' },
    { topic: 'Language & Study', band: '7.0', word: 'pick up a language naturally', ipa: '/pɪk ʌp ə ˈlæŋ.ɡwɪdʒ ˈnætʃ.rəl.i/', meaning: 'học lỏm, tiếp thu ngôn ngữ một cách tự nhiên', ex: 'Children pick up a second language naturally through songs and stories.', exVi: 'Trẻ em tiếp thu ngoại ngữ rất tự nhiên qua bài hát và truyện kể.', tip: 'Phrasal verb cực tự nhiên cho Speaking & Writing Education.' },
    { topic: 'Language & Study', band: '7.5', word: 'bridge communication barriers', ipa: '/brɪdʒ kəˌmjuː.nɪˈkeɪ.ʃən ˈbær.i.əz/', meaning: 'xóa bỏ, thu hẹp rào cản giao tiếp', ex: 'Shared international vocabulary helps travelers bridge communication barriers.', exVi: 'Từ vựng quốc tế chung giúp du khách thu hẹp rào cản giao tiếp.', tip: 'Dùng thay cho "solve talking problems".' },
    { topic: 'Language & Study', band: '7.5', word: 'lifelong learning mindset', ipa: '/ˈlaɪf.lɒŋ ˈlɜː.nɪŋ ˈmaɪnd.set/', meaning: 'tư duy học tập suốt đời không ngừng nâng cấp', ex: 'Fast-changing industries reward professionals with a lifelong learning mindset.', exVi: 'Ngành nghề thay đổi nhanh luôn trọng dụng người có tư duy học suốt đời.', tip: 'Cụm sáng giá kết bài Task 2 chủ đề Work & Education.' },
    { topic: 'Language & Study', band: '7.5', word: 'draw lessons from the past', ipa: '/drɔː ˈles.ənz frəm ðə pɑːst/', meaning: 'rút ra bài học quý giá từ quá khứ', ex: 'Reviewing old errors helps learners draw valuable lessons from the past.', exVi: 'Xem lại lỗi cũ giúp người học rút ra bài học giá trị từ quá khứ.', tip: 'Cụm tủ Band 7.5–8.0 của IELTS Ngọc Bách chủ đề History & Study!' },
    { topic: 'Language & Study', band: '7.0', word: 'grasp a concept', ipa: '/ɡrɑːsp ə ˈkɒn.sept/', meaning: 'nắm vững, hiểu thấu một khái niệm', ex: 'Simple visual examples help beginners grasp tricky grammar concepts quickly.', exVi: 'Ví dụ trực quan đơn giản giúp người mới hiểu nhanh điểm ngữ pháp khó.', tip: 'Thay cho "understand an idea" → tự nhiên và sắc nét hơn.' },

    // --- 7. Work & Career (7) ---
    { topic: 'Work & Career', band: '7.0', word: 'strike a work-life balance', ipa: '/straɪk ə ˌwɜːk.laɪf ˈbæl.əns/', meaning: 'tìm được sự cân bằng giữa công việc và cuộc sống', ex: 'Remote flexibility helps parents strike a healthier work-life balance.', exVi: 'Làm việc linh hoạt giúp phụ huynh cân bằng tốt hơn giữa công việc và gia đình.', tip: 'Collocation số 1 chủ đề Work — luôn đi với động từ STRIKE / ACHIEVE.' },
    { topic: 'Work & Career', band: '7.5', word: 'job satisfaction', ipa: '/dʒɒb ˌsæt.ɪsˈfæk.ʃən/', meaning: 'sự hài lòng và niềm vui gắn bó với công việc', ex: 'Supportive managers often boost job satisfaction more than small bonuses.', exVi: 'Sếp tâm lý thường tăng sự hài lòng công việc hơn cả tiền thưởng nhỏ.', tip: 'Từ khóa bắt buộc cho đề High Salary vs Job Satisfaction.' },
    { topic: 'Work & Career', band: '7.0', word: 'meet tight deadlines', ipa: '/miːt taɪt ˈded.laɪnz/', meaning: 'hoàn thành kịp những hạn chót gấp gáp', ex: 'Clear daily checklists enable creative teams to meet tight deadlines calmly.', exVi: 'Danh sách việc rõ ràng giúp nhóm sáng tạo hoàn thành hạn gấp bình tĩnh.', tip: 'Collocation chuẩn: "meet / miss / extend a deadline".' },
    { topic: 'Work & Career', band: '7.5', word: 'high turnover rate', ipa: '/haɪ ˈtɜːn.əʊ.vər reɪt/', meaning: 'tỷ lệ nhân sự nghỉ việc và thay mới cao', ex: 'Poor training and burnout result in a costly high turnover rate.', exVi: 'Đào tạo kém và kiệt sức dẫn đến tỷ lệ nghỉ việc tốn kém.', tip: 'Thuật ngữ C1 rất ấn tượng cho đề Business & Employment.' },
    { topic: 'Work & Career', band: '7.5', word: 'hands-on experience', ipa: '/ˌhændzˈɒn ɪkˈspɪə.ri.əns/', meaning: 'kinh nghiệm thực tế bắt tay làm trực tiếp', ex: 'Employers prioritize graduates who bring genuine hands-on experience.', exVi: 'Nhà tuyển dụng ưu tiên sinh viên mới ra trường có kinh nghiệm thực chiến.', tip: 'Thay thế Band 7.5 cho "real practice experience".' },
    { topic: 'Work & Career', band: '7.5', word: 'switch career paths', ipa: '/swɪtʃ kəˈrɪər pɑːθs/', meaning: 'chuyển hướng sang một con đường sự nghiệp mới', ex: 'Online bootcamps empower adults to switch career paths in their thirties.', exVi: 'Khóa học trực tuyến giúp người trưởng thành đổi nghề ở tuổi ba mươi.', tip: 'Dùng mượt cho cả Speaking Part 3 & Writing Task 2.' },
    { topic: 'Work & Career', band: '7.0', word: 'turn to someone for help', ipa: '/tɜːn tuː ˈsʌm.wʌn fɔː help/', meaning: 'tìm đến ai đó để nhờ giúp đỡ, khuyên nhủ', ex: 'Whenever I face a difficult problem, I turn to my mentor for help.', exVi: 'Mỗi khi gặp vấn đề khó, tôi tìm đến người cố vấn để nhờ lời khuyên.', tip: 'Cụm tự nhiên Ngọc Bách dùng cực hay cho Friends / Family / Mentors.' },

    // --- 8. Speaking Band 8–9 Idioms (7) ---
    { topic: 'Speaking Band 8–9 Idioms', band: '8.0', word: 'put my feet up', ipa: '/pʊt maɪ fiːt ʌp/', meaning: 'gác chân nghỉ ngơi thư giãn hoàn toàn', ex: 'After finishing the week’s shifts, I love to put my feet up with hot tea.', exVi: 'Sau khi xong ca làm cả tuần, tôi thích gác chân nghỉ ngơi bên tách trà nóng.', tip: 'Idiom tủ Ngọc Bách cho Speaking Part 1 (Free time / Weekends)!' },
    { topic: 'Speaking Band 8–9 Idioms', band: '8.0', word: 'start to grow on me', ipa: '/stɑːt tuː ɡrəʊ ɒn miː/', meaning: 'bắt đầu khiến tôi dần thấy thích hơn', ex: 'I disliked jazz at first, yet its warm rhythm started to grow on me.', exVi: 'Ban đầu tôi không thích nhạc jazz, nhưng giai điệu ấm áp dần khiến tôi mê.', tip: 'Câu thần chú Speaking Band 8.0 khi nói về sở thích thay đổi!' },
    { topic: 'Speaking Band 8–9 Idioms', band: '8.0', word: 'once in a blue moon', ipa: '/wʌns ɪn ə bluː muːn/', meaning: 'hiếm khi lắm, rất lâu mới một lần', ex: 'I only eat fast food once in a blue moon when traveling late at night.', exVi: 'Tôi rất hiếm khi ăn đồ ăn nhanh, chỉ trừ lúc đi xa về khuya.', tip: 'Thay thế Band 8.0 tự nhiên cho "very rarely".' },
    { topic: 'Speaking Band 8–9 Idioms', band: '7.5', word: 'a fortnight', ipa: '/ə ˈfɔːt.naɪt/', meaning: 'khoảng thời gian hai tuần liên tiếp', ex: 'We spent a relaxing fortnight exploring coastal towns across central Vietnam.', exVi: 'Chúng tôi dành hai tuần thư giãn khám phá các phố biển miền Trung.', tip: 'Từ Anh-Anh cực sang, giám khảo IELTS cực thích nghe trong Part 2!' },
    { topic: 'Speaking Band 8–9 Idioms', band: '8.0', word: 'make ends meet', ipa: '/meɪk endz miːt/', meaning: 'xoay xở đủ tiền trang trải sinh hoạt hằng ngày', ex: 'Rising rent forces many young couples to work overtime to make ends meet.', exVi: 'Tiền thuê nhà tăng buộc nhiều đôi trẻ tăng ca để đủ trang trải cuộc sống.', tip: 'Idiom cực chuẩn cho đề Living Costs / Economy.' },
    { topic: 'Speaking Band 8–9 Idioms', band: '8.0', word: 'broaden one’s mind', ipa: '/ˈbrɔː.dən wʌnz maɪnd/', meaning: 'mở mang đầu óc và góc nhìn đa chiều', ex: 'Talking with elders from different regions genuinely broadens your mind.', exVi: 'Trò chuyện với người lớn tuổi ở nhiều vùng thực sự giúp mở mang góc nhìn.', tip: 'Cụm ngắn gọn, dễ nhớ, áp dụng được hầu hết đề Part 1–3.' },
    { topic: 'Speaking Band 8–9 Idioms', band: '8.0', word: 'hit the nail on the head', ipa: '/hɪt ðə neɪl ɒn ðə hed/', meaning: 'nói trúng phóc vấn đề cốt lõi', ex: 'My teacher hit the nail on the head when she flagged my speaking pace.', exVi: 'Cô giáo nói trúng phóc vấn đề khi chỉ ra tốc độ nói của tôi.', tip: 'Dùng đúng ngữ cảnh trong Part 2–3 để bật Lexical Resource lên 8.0+.' }
  ];

  function injectV75Vocab() {
    const pool = (typeof BASE_VOCAB !== 'undefined' && Array.isArray(BASE_VOCAB))
      ? BASE_VOCAB
      : (Array.isArray(window.BASE_VOCAB) ? window.BASE_VOCAB : null);
    if (!pool) return;
    window.BASE_VOCAB = pool;
    const seen = new Set(pool.map((x) => String(x.word || '').toLowerCase().trim()));
    V75_NGOCBACH_EXTRA.forEach((it, idx) => {
      const k = it.word.toLowerCase().trim();
      if (seen.has(k)) return;
      seen.add(k);
      pool.push({
        id: `v75nb_${idx + 1}`,
        word: it.word,
        ipa: it.ipa,
        pos: 'colloc',
        band: it.band,
        topic: it.topic,
        reg: it.topic.startsWith('Speaking') ? 'spoken' : 'academic',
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
     2. INTERACTIVE EXTRA TOPICS BROWSER (#tab-vocab)
     ======================================================================== */
  function mountExtraNgocBachCard() {
    const tab = document.getElementById('tab-vocab');
    if (!tab || document.getElementById('v75-nb-extra')) return;
    const card = document.createElement('div');
    card.id = 'v75-nb-extra';
    card.className = 'v72-card';

    let curTopic = 'Tất cả';
    let showCount = 8;

    const render = () => {
      const list = curTopic === 'Tất cả'
        ? V75_NGOCBACH_EXTRA
        : V75_NGOCBACH_EXTRA.filter((x) => x.topic === curTopic);
      const shown = list.slice(0, showCount);

      card.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px">
          <div>
            <span class="v51-j-badge">🔥 MỞ RỘNG MỚI v75 · IELTS NGỌC BÁCH +${V75_NGOCBACH_EXTRA.length} CỤM (8 CHỦ ĐỀ MỚI)</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin:4px 0 0">Chủ đề nâng cao: Ẩm thực · Thể thao · Quảng cáo · Động vật · Nhà ở · Ngôn ngữ · Nghề nghiệp · Idioms 8–9</h3>
          </div>
          <span class="v65-pill">Hiển thị ${shown.length}/${list.length} cụm</span>
        </div>

        <div class="v72-topic-strip">
          ${V75_TOPICS.map((t) => `
            <button type="button" class="v72-topic-pill ${t === curTopic ? 'active' : ''}" data-v75-tp="${esc(t)}">${esc(t)}</button>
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
                  <button type="button" class="v52-vbtn pri" data-v75-uk="${esc(it.word)}" style="padding:3px 7px;font-size:11px">UK</button>
                  <button type="button" class="v52-vbtn" data-v75-us="${esc(it.word)}" style="padding:3px 7px;font-size:11px">US</button>
                </div>
              </div>
              <div style="font-size:13px">🇻🇳 <strong>${esc(it.meaning)}</strong></div>
              <div style="font-size:12.5px;line-height:1.5">
                <em>“${esc(it.ex)}”</em>
                <button type="button" class="v52-vbtn" data-v75-ex="${esc(it.ex)}" style="padding:1px 6px;font-size:10.5px;margin-left:4px">🔊 Câu</button>
              </div>
              <div style="font-size:12px;color:var(--text-secondary)">↳ ${esc(it.exVi)}</div>
              <div style="font-size:11.5px;color:var(--accent);font-weight:700">💡 ${esc(it.tip)}</div>
            </div>
          `).join('')}
        </div>

        ${list.length > showCount ? `
          <div style="margin-top:10px;text-align:center">
            <button type="button" class="v52-vbtn pri" id="v75-vault-more">Xem thêm cụm từ (${list.length - showCount} cụm nữa) ↓</button>
          </div>
        ` : ''}
      `;

      card.querySelectorAll('[data-v75-tp]').forEach((b) => {
        b.onclick = () => { curTopic = b.dataset.v75Tp; showCount = 8; render(); };
      });
      card.querySelectorAll('[data-v75-uk]').forEach((b) => {
        b.onclick = () => say(b.dataset.v75Uk, 'en-GB', 0.92);
      });
      card.querySelectorAll('[data-v75-us]').forEach((b) => {
        b.onclick = () => say(b.dataset.v75Us, 'en-US', 0.92);
      });
      card.querySelectorAll('[data-v75-ex]').forEach((b) => {
        b.onclick = () => say(b.dataset.v75Ex, 'en-GB', 0.88);
      });
      const moreBtn = card.querySelector('#v75-vault-more');
      if (moreBtn) moreBtn.onclick = () => { showCount += 12; render(); };
    };

    render();
    const anchor = document.getElementById('v72-nb-vault');
    if (anchor && anchor.nextSibling) tab.insertBefore(card, anchor.nextSibling);
    else tab.appendChild(card);
  }

  /* ========================================================================
     3. WRITING TASK 1 TREND & COMPARISON FORMULA BANK (#tab-writing)
     ======================================================================== */
  const TASK1_TRENDS = [
    { label: '📈 Tăng mạnh', verb: 'soar / surge / rocket / climb sharply', noun: 'a sharp surge / a dramatic rise', adj: 'dramatic / steep / substantial', vi: 'Tăng vọt, tăng rất mạnh' },
    { label: '↗️ Tăng nhẹ', verb: 'edge up / rise slightly / grow modestly', noun: 'a modest increase / a slight upward trend', adj: 'slight / modest / gradual', vi: 'Tăng từ từ, tăng nhẹ' },
    { label: '📉 Giảm mạnh', verb: 'plummet / plunge / drop sharply', noun: 'a steep decline / a sharp fall', adj: 'sharp / pronounced / abrupt', vi: 'Giảm sâu, sụt giảm mạnh' },
    { label: '↘️ Giảm nhẹ', verb: 'dip slightly / ease / decline marginally', noun: 'a marginal drop / a slight downturn', adj: 'marginal / gentle / mild', vi: 'Giảm nhẹ, nhích xuống' },
    { label: '➡️ Ổn định', verb: 'level off / plateau / remain steady', noun: 'a period of stability', adj: 'steady / stable / unchanged', vi: 'Giữ nguyên, đi ngang' },
    { label: '〰️ Dao động', verb: 'fluctuate wildly / hover between A and B', noun: 'marked fluctuations', adj: 'erratic / notable', vi: 'Lên xuống thất thường' },
    { label: '🔝 Đạt đỉnh / Đáy', verb: 'peak at / reach a low of / bottom out at', noun: 'a peak of / a trough of', adj: 'all-time high / lowest point', vi: 'Lập đỉnh cao nhất / chạm đáy' }
  ];

  const TASK1_STRUCTURES = [
    {
      name: 'Công thức 1: S + V + Adv',
      ex: 'The percentage of solar power users rose dramatically from 12% to 48% between 2015 and 2025.',
      vi: 'Tỷ lệ người dùng điện mặt trời tăng mạnh từ 12% lên 48% giai đoạn 2015–2025.'
    },
    {
      name: 'Công thức 2: There was a + Adj + N + in S',
      ex: 'There was a sharp decline in printed newspaper sales over the ten-year period.',
      vi: 'Đã có một sự sụt giảm mạnh ở doanh số báo giấy trong suốt 10 năm.'
    },
    {
      name: 'Công thức 3: Time/Place + witnessed/experienced a + Adj + N',
      ex: 'Urban rail ridership witnessed a substantial surge, peaking at 2.4 million trips daily.',
      vi: 'Lượng khách đi tàu điện đô thị chứng kiến mức tăng lớn, đạt đỉnh 2,4 triệu lượt/ngày.'
    }
  ];

  function mountTask1FormulaCard() {
    const tab = document.getElementById('tab-writing');
    if (!tab || document.getElementById('v75-nb-task1')) return;
    const card = document.createElement('div');
    card.id = 'v75-nb-task1';
    card.className = 'v72-card';
    card.innerHTML = `
      <span class="v51-j-badge">📊 WRITING TASK 1 · CÔNG THỨC MIÊU TẢ XU HƯỚNG IELTS NGỌC BÁCH</span>
      <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin:4px 0 10px">Bảng đổi cụm xu hướng nhanh &amp; 3 mẫu câu “ăn điểm” Band 7.5–8.0</h3>

      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:12.5px;min-width:520px">
          <thead>
            <tr style="border-bottom:2px solid var(--border-subtle);text-align:left">
              <th style="padding:7px 8px">Xu hướng</th>
              <th style="padding:7px 8px">Động từ (Verb)</th>
              <th style="padding:7px 8px">Cụm danh từ (Noun)</th>
              <th style="padding:7px 8px">Nghĩa ngắn gọn</th>
            </tr>
          </thead>
          <tbody>
            ${TASK1_TRENDS.map((r) => `
              <tr style="border-bottom:1px solid var(--border-subtle)">
                <td style="padding:7px 8px;font-weight:700;white-space:nowrap">${esc(r.label)}</td>
                <td style="padding:7px 8px;color:var(--accent);font-weight:600">${esc(r.verb)}</td>
                <td style="padding:7px 8px">${esc(r.noun)}</td>
                <td style="padding:7px 8px;color:var(--text-secondary)">${esc(r.vi)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <div class="v72-vault-grid" style="margin-top:12px">
        ${TASK1_STRUCTURES.map((st, idx) => `
          <div class="v72-subbox" style="font-size:12.5px;line-height:1.55">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px">
              <strong style="color:var(--accent)">${esc(st.name)}</strong>
              <button type="button" class="v52-vbtn" data-v75-t1="${idx}" style="padding:2px 7px;font-size:11px">🔊 UK</button>
            </div>
            <div><em>“${esc(st.ex)}”</em></div>
            <div style="color:var(--text-secondary);margin-top:3px">↳ ${esc(st.vi)}</div>
          </div>
        `).join('')}
      </div>

      <div style="margin-top:10px;font-size:12px;color:var(--text-secondary);line-height:1.6">
        <strong>🔑 Từ nối so sánh số liệu ăn điểm:</strong>
        <code>accounted for</code> (chiếm tỉ trọng) · <code>stood at</code> (đứng ở mức) · <code>whereas / while</code> (trong khi đó) · <code>by contrast</code> (trái lại) · <code>compared to</code> (so với) · <code>outpaced</code> (vượt tốc độ).
      </div>
    `;

    card.querySelectorAll('[data-v75-t1]').forEach((b) => {
      b.onclick = () => {
        const it = TASK1_STRUCTURES[Number(b.dataset.v75T1)];
        if (it) say(it.ex, 'en-GB', 0.9);
      };
    });
    tab.appendChild(card);
  }

  /* ========================================================================
     4. SPEAKING PART 1/2/3 HIGH-SCORING FORMULAS (#tab-speaking)
     ======================================================================== */
  const SP_FORMULAS = [
    {
      tag: 'Ưu tiên / Sở thích',
      pattern: 'I tend to opt for A rather than B because...',
      ex: 'I tend to opt for quiet acoustic cafés rather than noisy malls because they help me recharge my batteries.',
      vi: 'Tôi có xu hướng chọn quán cà phê acoustic yên tĩnh thay vì trung tâm ồn ào vì giúp nạp lại năng lượng.'
    },
    {
      tag: 'So sánh Xưa ↔ Nay',
      pattern: 'Back then, ..., whereas nowadays...',
      ex: 'Back then, I only read printed novels, whereas nowadays I mix audiobooks with bedtime reading.',
      vi: 'Hồi đó tôi chỉ đọc tiểu thuyết giấy, còn hiện nay tôi kết hợp cả sách nói và đọc trước khi ngủ.'
    },
    {
      tag: 'Giả định Band 8.0',
      pattern: 'If I had a fortnight off, I would definitely...',
      ex: 'If I had a fortnight off, I would definitely travel off the beaten track and sample local dishes.',
      vi: 'Nếu có hai tuần nghỉ, tôi chắc chắn sẽ đi những nơi hoang sơ ít khách và nếm món địa phương.'
    },
    {
      tag: 'Thừa nhận 2 chiều',
      pattern: 'Admittedly, ...; however, on balance...',
      ex: 'Admittedly, distance learning lacks face-to-face warmth; however, on balance, it widens access to great teachers.',
      vi: 'Phải thừa nhận học từ xa thiếu sự ấm áp trực tiếp; tuy nhiên xét tổng thể, nó mở rộng cơ hội gặp thầy giỏi.'
    },
    {
      tag: 'Dần thích lên',
      pattern: 'At first I wasn’t keen on it, yet it started to grow on me.',
      ex: 'At first I wasn’t keen on morning jogging, yet its energy boost really started to grow on me.',
      vi: 'Ban đầu tôi không mê chạy sáng, nhưng nguồn năng lượng nó mang lại khiến tôi dần rất thích.'
    },
    {
      tag: 'Kể cảm xúc thật',
      pattern: 'What struck me most was how...',
      ex: 'What struck me most during the trip was how warm the local hospitality felt from day one.',
      vi: 'Điều khiến tôi ấn tượng nhất chuyến đi là sự hiếu khách nồng hậu của người dân ngay từ ngày đầu.'
    },
    {
      tag: 'Nhờ giúp đỡ / Bài học',
      pattern: 'Whenever I..., I turn to ... to draw lessons from...',
      ex: 'Whenever I hit a tough deadline, I turn to my mentor for help and draw clear lessons from her feedback.',
      vi: 'Mỗi khi gặp hạn gấp, tôi tìm đến người cố vấn và rút bài học rõ ràng từ góp ý của cô ấy.'
    },
    {
      tag: 'Chốt câu gọn gàng',
      pattern: 'All in all, it has genuinely paid off.',
      ex: 'All in all, sticking to a daily twenty-minute reading habit has genuinely paid off in my exams.',
      vi: 'Nói chung, duy trì thói quen đọc 20 phút mỗi ngày đã thực sự mang lại quả ngọt trong kỳ thi.'
    }
  ];

  function mountSpeakingFormulasCard() {
    const tab = document.getElementById('tab-speaking');
    if (!tab || document.getElementById('v75-nb-spformulas')) return;
    const card = document.createElement('div');
    card.id = 'v75-nb-spformulas';
    card.className = 'v72-card';
    card.innerHTML = `
      <span class="v51-j-badge">🗣️ SPEAKING PART 1–2–3 · 8 CÔNG THỨC PHẢN XẠ NGỌC BÁCH</span>
      <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin:4px 0 10px">Khung câu nói mượt như người bản xứ — bấm nghe UK hoặc Chậm để Shadowing</h3>
      <div class="v72-vault-grid">
        ${SP_FORMULAS.map((f, idx) => `
          <div class="v72-phrase-item">
            <div class="v72-phrase-head">
              <div>
                <span class="v65-pill" style="font-size:10.5px;padding:2px 7px">${esc(f.tag)}</span>
                <div style="font-weight:800;font-size:13.5px;margin-top:4px;color:var(--accent)">${esc(f.pattern)}</div>
              </div>
              <div style="display:flex;gap:4px;flex-shrink:0">
                <button type="button" class="v52-vbtn pri" data-v75-spuk="${idx}" style="padding:3px 7px;font-size:11px">UK</button>
                <button type="button" class="v52-vbtn" data-v75-spsl="${idx}" style="padding:3px 7px;font-size:11px">Chậm</button>
              </div>
            </div>
            <div style="font-size:12.5px;line-height:1.5"><em>“${esc(f.ex)}”</em></div>
            <div style="font-size:12px;color:var(--text-secondary)">↳ ${esc(f.vi)}</div>
          </div>
        `).join('')}
      </div>
    `;

    card.querySelectorAll('[data-v75-spuk]').forEach((b) => {
      b.onclick = () => {
        const it = SP_FORMULAS[Number(b.dataset.v75Spuk)];
        if (it) say(it.ex, 'en-GB', 0.92);
      };
    });
    card.querySelectorAll('[data-v75-spsl]').forEach((b) => {
      b.onclick = () => {
        const it = SP_FORMULAS[Number(b.dataset.v75Spsl)];
        if (it) say(it.ex, 'en-GB', 0.72);
      };
    });
    tab.appendChild(card);
  }

  function boot() {
    injectV75Vocab();
    setTimeout(() => {
      mountExtraNgocBachCard();
      mountTask1FormulaCard();
      mountSpeakingFormulasCard();
    }, 800);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
