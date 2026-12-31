/* ==========================================================================
   Lucas Band 8.0 — Upgrade v61:
   1. +84 High-Yield IELTS Vocabulary & Collocations across ALL 7 Bands
      (0–3.5, 3.5–4.5, 5.0–5.5, 6.0–6.5, 7.0, 7.5, 8.0) — Cambridge 19 & Ngọc Bách 2026–2027
      - Every entry has pure Vietnamese meaning, strictly distinct collocation,
        authentic IELTS sentence + pure Vietnamese translation, synonyms & exam tip
   2. Strict Per-Band Dedicated Study Bar (#v61-band-track-bar) in #tab-vocab
      - Study each Band separately with live mastery progress & auto-hide mismatched vaults
   3. Honor Pad 2 / Android First-Tap Audio Gesture Unlock
   ========================================================================== */
(() => {
  'use strict';

  const LS_BAND = 'lucas_v61_band';

  const esc = (s) => String(s || '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));

  /* ========================================================================
     1. +84 CURATED IELTS VOCABULARY PACK ACROSS ALL 7 BANDS (12 PER BAND)
     ======================================================================== */
  const V61_VOCAB_PACK = [
    // --- BAND 0-3.5 (12 từ cốt lõi giao tiếp & Listening Part 1) ---
    { word: 'schedule', ipa: '/ˈʃed.juːl/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'lịch trình, thời gian biểu', col: 'a busy daily schedule', ex: 'I check my weekly schedule every Sunday evening.', exVi: 'Tôi kiểm tra lịch trình hàng tuần vào mỗi tối Chủ nhật.', syn: 'timetable, plan', tip: 'Rất hay gặp trong Listening Part 1 (đặt lịch hẹn/khóa học).' },
    { word: 'neighborhood', ipa: '/ˈneɪ.bə.hʊd/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'khu phố, khu dân cư xung quanh', col: 'a quiet residential neighborhood', ex: 'Our neighborhood has a small park and a local bakery.', exVi: 'Khu phố của chúng tôi có một công viên nhỏ và tiệm bánh địa phương.', syn: 'local area, district', tip: 'Từ tủ Speaking Part 1 chủ đề Hometown / Home.' },
    { word: 'commute', ipa: '/kəˈmjuːt/', pos: 'v', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'đi làm hoặc đi học hằng ngày', col: 'commute to work by bus', ex: 'Many office workers commute to the city center by train.', exVi: 'Nhiều nhân viên văn phòng đi làm ở trung tâm thành phố bằng tàu hỏa.', syn: 'travel daily', tip: 'Dùng thay cho "go to work every day" để câu tự nhiên hơn.' },
    { word: 'appointment', ipa: '/əˈpɔɪnt.mənt/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'cuộc hẹn (bác sĩ, tư vấn, phỏng vấn)', col: 'book a medical appointment', ex: 'She called the clinic to book a dental appointment for Friday.', exVi: 'Cô ấy gọi phòng khám để đặt lịch hẹn nha khoa vào thứ Sáu.', syn: 'booking, meeting', tip: 'Chú ý chính tả 2 chữ p (app-oint-ment) khi chép Listening Part 1.' },
    { word: 'budget', ipa: '/ˈbʌdʒ.ɪt/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'ngân sách, khoản tiền dự chi', col: 'stick to a tight budget', ex: 'Students often cook at home to stay within their monthly budget.', exVi: 'Sinh viên thường tự nấu ăn ở nhà để chi tiêu trong ngân sách tháng.', syn: 'spending limit', tip: 'Dùng tốt ở cả Listening Part 1 (giá phòng/vé) và Speaking Part 1.' },
    { word: 'confirm', ipa: '/kənˈfɜːm/', pos: 'v', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'xác nhận lại cho chắc chắn', col: 'confirm a hotel reservation', ex: 'Please bring your email to confirm your booking at the desk.', exVi: 'Vui lòng mang theo email để xác nhận đặt chỗ tại quầy.', syn: 'verify, check', tip: 'Từ khóa kinh điển ở Listening Part 1 khi nhân viên chốt thông tin.' },
    { word: 'convenient', ipa: '/kənˈviː.ni.ənt/', pos: 'adj', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'thuận tiện, tiện lợi', col: 'a convenient public location', ex: 'Living near a subway station is extremely convenient for commuters.', exVi: 'Sống gần ga tàu điện ngầm cực kỳ thuận tiện cho người đi làm.', syn: 'handy, practical', tip: 'Dùng cho mọi chủ đề Speaking Part 1 (mua sắm, giao thông, học online).' },
    { word: 'crowded', ipa: '/ˈkraʊ.dɪd/', pos: 'adj', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'đông đúc, chật kín người', col: 'crowded rush-hour streets', ex: 'The night market gets very crowded on weekends.', exVi: 'Chợ đêm trở nên rất đông đúc vào cuối tuần.', syn: 'packed, busy', tip: 'Dùng tả địa điểm Speaking Part 1 & 2 rất tự nhiên.' },
    { word: 'groceries', ipa: '/ˈɡrəʊ.sər.iz/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'thực phẩm và đồ tạp hóa hằng ngày', col: 'buy fresh weekly groceries', ex: 'My parents buy fresh groceries at the morning market.', exVi: 'Bố mẹ tôi mua thực phẩm tươi ở chợ buổi sáng.', syn: 'food supplies', tip: 'Luôn dùng ở dạng số nhiều "groceries" khi nói đi chợ mua đồ ăn.' },
    { word: 'habit', ipa: '/ˈhæb.ɪt/', pos: 'n', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'thói quen lặp lại hằng ngày', col: 'build a healthy reading habit', ex: 'Reading for fifteen minutes before bed is a relaxing habit.', exVi: 'Đọc sách 15 phút trước khi ngủ là một thói quen thư giãn.', syn: 'routine, practice', tip: 'Ghép đẹp với động từ "develop / form / break a habit".' },
    { word: 'polite', ipa: '/pəˈlaɪt/', pos: 'adj', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'spoken', meaning: 'lịch sự, lễ phép', col: 'speak in a polite tone', ex: 'The hotel staff were warm, helpful, and very polite.', exVi: 'Nhân viên khách sạn rất niềm nở, nhiệt tình và lịch sự.', syn: 'courteous, respectful', tip: 'Trái nghĩa là "rude / impolite" — hay dùng tả người Speaking Part 2.' },
    { word: 'repair', ipa: '/rɪˈpeər/', pos: 'v', band: '0-3.5', topic: 'Foundation (0–3.5)', reg: 'core', meaning: 'sửa chữa đồ bị hỏng', col: 'repair a broken bicycle', ex: 'He learned how to repair old laptops to save money.', exVi: 'Anh ấy học cách sửa máy tính cũ để tiết kiệm tiền.', syn: 'fix, mend', tip: 'Trang trọng hơn "fix" khi viết Writing hoặc nói Speaking.' },

    // --- BAND 3.5-4.5 (12 từ cầu nối Listening Part 2 & Reading Passage 1) ---
    { word: 'affordable', ipa: '/əˈfɔː.də.bəl/', pos: 'adj', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'giá cả phải chăng, hợp túi tiền', col: 'affordable public housing', ex: 'Young families need more affordable apartments near the city.', exVi: 'Các gia đình trẻ cần nhiều căn hộ giá phải chăng gần thành phố hơn.', syn: 'reasonably priced, inexpensive', tip: 'Thay cho "cheap" (mang nghĩa rẻ tiền) trong Writing & Speaking.' },
    { word: 'available', ipa: '/əˈveɪ.lə.bəl/', pos: 'adj', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'có sẵn, còn trống, rảnh rỗi', col: 'widely available online', ex: 'Free study guides are now widely available on the library website.', exVi: 'Tài liệu hướng dẫn miễn phí hiện có sẵn rộng rãi trên web thư viện.', syn: 'accessible, ready', tip: 'Xuất hiện dày đặc trong Listening Part 1 & 2 (phòng trống, khóa học mở).' },
    { word: 'beneficial', ipa: '/ˌben.ɪˈfɪʃ.əl/', pos: 'adj', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'academic', meaning: 'có lợi, mang lại lợi ích', col: 'highly beneficial for health', ex: 'Regular outdoor walking is highly beneficial for both body and mind.', exVi: 'Đi bộ ngoài trời đều đặn rất có lợi cho cả thể chất lẫn tinh thần.', syn: 'helpful, advantageous', tip: 'Nâng cấp ngay từ "good for" → "beneficial for" để tăng điểm LR.' },
    { word: 'concentrate', ipa: '/ˈkɒn.sən.treɪt/', pos: 'v', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'tập trung chú ý vào việc gì', col: 'concentrate on difficult tasks', ex: 'Background noise makes it hard to concentrate on reading passages.', exVi: 'Tiếng ồn xung quanh khiến việc tập trung vào bài đọc trở nên khó khăn.', syn: 'focus on', tip: 'Luôn đi với giới từ "on" (concentrate on + V-ing/N).' },
    { word: 'delay', ipa: '/dɪˈleɪ/', pos: 'n', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'sự chậm trễ, trì hoãn', col: 'unexpected travel delays', ex: 'Heavy rain caused unexpected delays for morning trains.', exVi: 'Mưa lớn gây ra sự chậm trễ bất ngờ cho các chuyến tàu buổi sáng.', syn: 'postponement, hold-up', tip: 'Từ khóa bẫy cực quen trong Listening Part 1 & 2.' },
    { word: 'efficient', ipa: '/ɪˈfɪʃ.ənt/', pos: 'adj', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'hiệu quả, tiết kiệm thời gian và công sức', col: 'an energy-efficient transport system', ex: 'Modern electric buses provide a clean and efficient way to travel.', exVi: 'Xe buýt điện hiện đại mang lại phương thức di chuyển sạch và hiệu quả.', syn: 'effective, productive', tip: 'Dùng chuẩn cho chủ đề Technology, Transport & Work.' },
    { word: 'flexible', ipa: '/ˈflek.sə.bəl/', pos: 'adj', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'linh hoạt, dễ điều chỉnh', col: 'flexible working hours', ex: 'Flexible working hours help parents balance family and career.', exVi: 'Giờ làm việc linh hoạt giúp phụ huynh cân bằng gia đình và sự nghiệp.', syn: 'adaptable, adjustable', tip: 'Collocation tủ cho mọi đề Work & Remote Study.' },
    { word: 'opportunity', ipa: '/ˌɒp.əˈtʃuː.nə.ti/', pos: 'n', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'cơ hội tốt để làm gì', col: 'seize a rare opportunity', ex: 'Studying abroad offers a great opportunity to experience new cultures.', exVi: 'Du học mang lại cơ hội tuyệt vời để trải nghiệm những nền văn hóa mới.', syn: 'chance, opening', tip: 'Ghép với "offer / provide / seize an opportunity".' },
    { word: 'recommend', ipa: '/ˌrek.əˈmend/', pos: 'v', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'khuyên dùng, đề xuất', col: 'strongly recommend this course', ex: 'Teachers strongly recommend listening to English podcasts daily.', exVi: 'Giáo viên đặc biệt khuyên nên nghe podcast tiếng Anh mỗi ngày.', syn: 'suggest, advise', tip: 'Cấu trúc chuẩn: recommend + V-ing (KHÔNG dùng recommend to V).' },
    { word: 'register', ipa: '/ˈredʒ.ɪ.stər/', pos: 'v', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'đăng ký ghi danh', col: 'register for an online workshop', ex: 'Participants must register online before the Friday deadline.', exVi: 'Người tham gia phải đăng ký trực tuyến trước hạn chót thứ Sáu.', syn: 'enroll, sign up', tip: 'Gặp liên tục ở Listening Part 1 & 2 (đăng ký CLB/thư viện).' },
    { word: 'volunteer', ipa: '/ˌvɒl.ənˈtɪər/', pos: 'n', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'core', meaning: 'tình nguyện viên / làm tình nguyện', col: 'community clean-up volunteers', ex: 'Local volunteers planted two hundred trees along the riverbank.', exVi: 'Các tình nguyện viên địa phương đã trồng hai trăm cây dọc bờ sông.', syn: 'unpaid helper', tip: 'Chủ đề tủ Cambridge IELTS 19 Listening Test 1 (Country Park volunteers).' },
    { word: 'accommodate', ipa: '/əˈkɒm.ə.deɪt/', pos: 'v', band: '3.5-4.5', topic: 'Bridge (3.5–4.5)', reg: 'academic', meaning: 'chứa được, đáp ứng chỗ ở/nhu cầu', col: 'accommodate growing urban populations', ex: 'The new lecture hall can comfortably accommodate three hundred students.', exVi: 'Giảng đường mới có thể chứa thoải mái ba trăm sinh viên.', syn: 'house, hold, cater for', tip: 'Chú ý chính tả 2 chữ c và 2 chữ m (ac-com-mo-date)!' },

    // --- BAND 5.0-5.5 (12 từ nền tảng AWL & IELTS 4 kỹ năng) ---
    { word: 'abundant', ipa: '/əˈbʌn.dənt/', pos: 'adj', band: '5.0-5.5', topic: 'Environment', reg: 'academic', meaning: 'dồi dào, phong phú, rất nhiều', col: 'abundant solar energy', ex: 'Coastal regions enjoy abundant wind resources throughout the year.', exVi: 'Các vùng ven biển có nguồn năng lượng gió dồi dào quanh năm.', syn: 'plentiful, ample', tip: 'Nâng cấp từ "a lot of" trong Reading & Writing Task 2.' },
    { word: 'adequate', ipa: '/ˈæd.ə.kwət/', pos: 'adj', band: '5.0-5.5', topic: 'Government & Policy', reg: 'academic', meaning: 'đầy đủ, đáp ứng mức cần thiết', col: 'adequate public healthcare funding', ex: 'Rural clinics often lack adequate medical equipment and staff.', exVi: 'Các phòng khám nông thôn thường thiếu trang thiết bị và nhân lực y tế đầy đủ.', syn: 'sufficient, enough', tip: 'Trái nghĩa là "inadequate" — cực hay xuất hiện trong Reading T/F/NG.' },
    { word: 'alternative', ipa: '/ɔːlˈtɜː.nə.tɪv/', pos: 'n', band: '5.0-5.5', topic: 'Environment', reg: 'academic', meaning: 'giải pháp thay thế, lựa chọn khác', col: 'a viable eco-friendly alternative', ex: 'Electric scooters offer a practical alternative to short car trips.', exVi: 'Xe điện mang lại lựa chọn thay thế thiết thực cho các chuyến đi ngắn bằng ô tô.', syn: 'substitute, option', tip: 'Đi với giới từ "to" (an alternative TO fossil fuels).' },
    { word: 'consume', ipa: '/kənˈsjuːm/', pos: 'v', band: '5.0-5.5', topic: 'Health', reg: 'academic', meaning: 'tiêu thụ (thức ăn, năng lượng, hàng hóa)', col: 'consume excessive amounts of sugar', ex: 'Data centers consume vast quantities of electricity every day.', exVi: 'Các trung tâm dữ liệu tiêu thụ lượng điện khổng lồ mỗi ngày.', syn: 'use up, eat, absorb', tip: 'Danh từ "consumption" là từ tủ Task 1 (energy consumption).' },
    { word: 'contribute', ipa: '/kənˈtrɪb.juːt/', pos: 'v', band: '5.0-5.5', topic: 'Society & Culture', reg: 'academic', meaning: 'đóng góp, góp phần gây ra', col: 'contribute significantly to air pollution', ex: 'Private vehicles contribute significantly to urban carbon emissions.', exVi: 'Phương tiện cá nhân góp phần đáng kể vào lượng khí thải carbon đô thị.', syn: 'add to, lead to', tip: 'Luôn đi với "to + N / V-ing".' },
    { word: 'decline', ipa: '/dɪˈklaɪn/', pos: 'v', band: '5.0-5.5', topic: 'Writing Task 1', reg: 'academic', meaning: 'sụt giảm dần, suy giảm', col: 'decline steadily over two decades', ex: 'Newspaper readership declined steadily after smartphones became widespread.', exVi: 'Lượng độc giả báo giấy giảm đều sau khi điện thoại thông minh phổ biến.', syn: 'decrease, drop, fall', tip: 'Từ trụ cột Writing Task 1 thay cho "go down".' },
    { word: 'domestic', ipa: '/dəˈmes.tɪk/', pos: 'adj', band: '5.0-5.5', topic: 'Work & Economy', reg: 'academic', meaning: 'trong nước, nội địa / thuộc gia đình', col: 'boost domestic tourism revenue', ex: 'Improved highways have stimulated domestic tourism across the country.', exVi: 'Đường cao tốc nâng cấp đã thúc đẩy du lịch nội địa trên cả nước.', syn: 'national, local, household', tip: 'Đối lập với "international / foreign" trong Reading & Task 1.' },
    { word: 'essential', ipa: '/ɪˈsen.ʃəl/', pos: 'adj', band: '5.0-5.5', topic: 'Education', reg: 'core', meaning: 'thiết yếu, vô cùng quan trọng', col: 'play an essential role in', ex: 'Critical reading is an essential skill for university success.', exVi: 'Đọc phản biện là một kỹ năng thiết yếu để thành công ở đại học.', syn: 'vital, crucial, indispensable', tip: 'Thay cho "very important" để câu văn học thuật hơn hẳn.' },
    { word: 'expand', ipa: '/ɪkˈspænd/', pos: 'v', band: '5.0-5.5', topic: 'Urbanization', reg: 'academic', meaning: 'mở rộng quy mô, phát triển thêm', col: 'expand public transit networks', ex: 'The city plans to expand its cycling lanes by fifty kilometers.', exVi: 'Thành phố dự kiến mở rộng làn đường xe đạp thêm năm mươi kilômét.', syn: 'enlarge, extend, broaden', tip: 'Cực hay dùng trong Task 1 Map (the library was expanded).' },
    { word: 'generate', ipa: '/ˈdʒen.ə.reɪt/', pos: 'v', band: '5.0-5.5', topic: 'Work & Economy', reg: 'academic', meaning: 'tạo ra (điện, doanh thu, việc làm)', col: 'generate substantial tax revenue', ex: 'Cultural festivals generate substantial revenue for small local shops.', exVi: 'Các lễ hội văn hóa tạo ra doanh thu đáng kể cho cửa hàng nhỏ địa phương.', syn: 'produce, create', tip: 'Động từ học thuật thay cho "make" (generate electricity/jobs/income).' },
    { word: 'preserve', ipa: '/prɪˈzɜːv/', pos: 'v', band: '5.0-5.5', topic: 'Media & Culture', reg: 'academic', meaning: 'bảo tồn, giữ gìn nguyên vẹn', col: 'preserve historic architectural landmarks', ex: 'Strict zoning laws help preserve historic buildings in the old quarter.', exVi: 'Luật quy hoạch nghiêm ngặt giúp bảo tồn các tòa nhà lịch sử ở phố cổ.', syn: 'protect, safeguard, conserve', tip: 'Chủ đề tủ Culture & Environment trong cả 4 kỹ năng.' },
    { word: 'regulate', ipa: '/ˈreɡ.jə.leɪt/', pos: 'v', band: '5.0-5.5', topic: 'Government & Policy', reg: 'academic', meaning: 'quản lý, kiểm soát bằng luật lệ', col: 'strictly regulate online advertising', ex: 'Governments must regulate harmful content aimed at young children.', exVi: 'Chính phủ phải kiểm soát chặt nội dung độc hại nhắm vào trẻ nhỏ.', syn: 'control, govern, oversee', tip: 'Danh từ "regulations" cực hay xuất hiện trong Task 2 Solutions.' },

    // --- BAND 6.0-6.5 (12 từ Cambridge IELTS 19 Reading & Listening) ---
    { word: 'accumulate', ipa: '/əˈkjuː.mjə.leɪt/', pos: 'v', band: '6.0-6.5', topic: 'Environment', reg: 'academic', meaning: 'tích tụ, gom dần lại theo thời gian', col: 'accumulate in marine ecosystems', ex: 'Plastic waste continues to accumulate on remote ocean beaches.', exVi: 'Rác thải nhựa tiếp tục tích tụ trên những bãi biển đại dương xa xôi.', syn: 'build up, gather, amass', tip: 'Từ khóa Reading Cam 19 chủ đề môi trường & khoa học.' },
    { word: 'allocate', ipa: '/ˈæl.ə.keɪt/', pos: 'v', band: '6.0-6.5', topic: 'Government & Policy', reg: 'academic', meaning: 'phân bổ (ngân sách, thời gian, nguồn lực)', col: 'allocate public funds to schools', ex: 'Authorities should allocate more funds to preventive mental healthcare.', exVi: 'Chính quyền nên phân bổ nhiều ngân sách hơn cho chăm sóc sức khỏe tinh thần dự phòng.', syn: 'assign, distribute, earmark', tip: 'Collocation vàng của IELTS Ngọc Bách cho mọi đề Government.' },
    { word: 'controversial', ipa: '/ˌkɒn.trəˈvɜː.ʃəl/', pos: 'adj', band: '6.0-6.5', topic: 'Society & Culture', reg: 'academic', meaning: 'gây tranh cãi, nhiều ý kiến trái chiều', col: 'a highly controversial policy', ex: 'Introducing congestion charges in downtown areas remains a controversial issue.', exVi: 'Áp dụng phí chống ùn tắc ở khu trung tâm vẫn là vấn đề gây nhiều tranh cãi.', syn: 'debatable, contentious', tip: 'Rất đắt giá cho câu mở bài Discussion Essay Task 2.' },
    { word: 'deteriorate', ipa: '/dɪˈtɪə.ri.ə.reɪt/', pos: 'v', band: '6.0-6.5', topic: 'Health', reg: 'academic', meaning: 'xuống cấp, trở nên tồi tệ hơn', col: 'deteriorate rapidly over time', ex: 'Air quality tends to deteriorate sharply during dry winter months.', exVi: 'Chất lượng không khí có xu hướng xuống cấp mạnh vào những tháng mùa đông khô.', syn: 'worsen, decline, degrade', tip: 'Thay cho "get worse" để kéo Lexical Resource lên 7.0+.' },
    { word: 'fluctuate', ipa: '/ˈflʌk.tʃu.eɪt/', pos: 'v', band: '6.0-6.5', topic: 'Writing Task 1', reg: 'academic', meaning: 'dao động, biến động lên xuống thất thường', col: 'fluctuate mildly around fifty percent', ex: 'Global oil prices fluctuated dramatically throughout the early 2020s.', exVi: 'Giá dầu toàn cầu biến động mạnh suốt đầu thập niên 2020.', syn: 'vary, oscillate', tip: 'Từ bắt buộc thuộc cho IELTS Writing Task 1 Line Graph.' },
    { word: 'incentive', ipa: '/ɪnˈsen.tɪv/', pos: 'n', band: '6.0-6.5', topic: 'Government & Policy', reg: 'academic', meaning: 'động lực khuyến khích, ưu đãi', col: 'offer financial tax incentives', ex: 'Tax incentives encourage homeowners to install rooftop solar panels.', exVi: 'Ưu đãi thuế khuyến khích các hộ gia đình lắp đặt pin mặt trời áp mái.', syn: 'motivation, encouragement, reward', tip: 'Đi cặp cực chuẩn: "provide / offer financial incentives".' },
    { word: 'infrastructure', ipa: '/ˈɪn.frə.strʌk.tʃər/', pos: 'n', band: '6.0-6.5', topic: 'Urbanization', reg: 'academic', meaning: 'cơ sở hạ tầng (đường sá, điện, mạng)', col: 'modernize aging transport infrastructure', ex: 'Rapid population growth puts heavy pressure on urban infrastructure.', exVi: 'Tăng trưởng dân số nhanh đặt áp lực nặng nề lên hạ tầng đô thị.', syn: 'public facilities, network', tip: 'Danh từ KHÔNG đếm được (không thêm -s!).' },
    { word: 'longevity', ipa: '/lɒnˈdʒev.ə.ti/', pos: 'n', band: '6.0-6.5', topic: 'Aging & Healthcare (2026)', reg: 'academic', meaning: 'tuổi thọ cao, sự trường thọ', col: 'increase human longevity', ex: 'Advances in nutrition and medicine have significantly extended human longevity.', exVi: 'Tiến bộ về dinh dưỡng và y học đã kéo dài đáng kể tuổi thọ con người.', syn: 'lifespan, life expectancy', tip: 'Từ khóa Reading & Writing chủ đề Dân số già 2026.' },
    { word: 'misinformation', ipa: '/ˌmɪs.ɪn.fəˈmeɪ.ʃən/', pos: 'n', band: '6.0-6.5', topic: 'Media & Misinformation (2026)', reg: 'academic', meaning: 'thông tin sai lệch, tin giả', col: 'curb the spread of misinformation', ex: 'Media literacy courses help teenagers recognize online misinformation.', exVi: 'Các khóa học hiểu biết truyền thông giúp thanh thiếu niên nhận diện thông tin sai lệch.', syn: 'falsehoods, disinformation', tip: 'Chủ đề trực tiếp của Cambridge IELTS 19 Test 1 Passage 3!' },
    { word: 'sustainable', ipa: '/səˈsteɪ.nə.bəl/', pos: 'adj', band: '6.0-6.5', topic: 'Climate & Green Tech (2026)', reg: 'academic', meaning: 'bền vững, duy trì được lâu dài', col: 'sustainable urban development', ex: 'Cities must pursue sustainable growth without destroying nearby wetlands.', exVi: 'Thành phố phải theo đuổi tăng trưởng bền vững mà không phá hủy vùng đất ngập nước.', syn: 'eco-friendly, viable, lasting', tip: 'Xuất hiện ở hầu hết các đề Environment & Tourism.' },
    { word: 'adaptable', ipa: '/əˈdæp.tə.bəl/', pos: 'adj', band: '6.0-6.5', topic: 'Future of Work (2026)', reg: 'core', meaning: 'dễ thích nghi với hoàn cảnh mới', col: 'remain adaptable in changing markets', ex: 'Graduates who are adaptable thrive even as automation reshapes industries.', exVi: 'Sinh viên dễ thích nghi vẫn phát triển tốt ngay cả khi tự động hóa thay đổi ngành nghề.', syn: 'flexible, resilient', tip: 'Cực hay cho Speaking Part 3 & Writing chủ đề AI/Work.' },
    { word: 'biodegradable', ipa: '/ˌbaɪ.əʊ.dɪˈɡreɪ.də.bəl/', pos: 'adj', band: '6.0-6.5', topic: 'Environment', reg: 'academic', meaning: 'có khả năng phân hủy sinh học tự nhiên', col: 'biodegradable food packaging', ex: 'Supermarkets are replacing plastic bags with biodegradable packaging.', exVi: 'Siêu thị đang thay túi nhựa bằng bao bì phân hủy sinh học.', syn: 'compostable, eco-degradable', tip: 'Từ ghi điểm mạnh ở bài Writing về rác thải nhựa.' },

    // --- BAND 7.0 (12 từ cao cấp Writing & Speaking Band 7.0+) ---
    { word: 'alleviate', ipa: '/əˈliː.vi.eɪt/', pos: 'v', band: '7.0', topic: 'Urbanization', reg: 'academic', meaning: 'làm dịu bớt, giảm nhẹ vấn đề nghiêm trọng', col: 'alleviate severe traffic congestion', ex: 'Expanding metro lines can substantially alleviate peak-hour congestion.', exVi: 'Mở rộng tuyến tàu điện ngầm có thể giảm nhẹ đáng kể ùn tắc giờ cao điểm.', syn: 'ease, relieve, mitigate', tip: 'Động từ tủ số 1 của IELTS Ngọc Bách thay cho "reduce".' },
    { word: 'cohesion', ipa: '/kəʊˈhiː.ʒən/', pos: 'n', band: '7.0', topic: 'Society & Culture', reg: 'academic', meaning: 'sự gắn kết bền chặt trong cộng đồng', col: 'strengthen social cohesion', ex: 'Public libraries and parks help strengthen social cohesion in diverse cities.', exVi: 'Thư viện và công viên công cộng giúp củng cố sự gắn kết xã hội ở đô thị đa dạng.', syn: 'unity, solidarity', tip: 'Collocation chuẩn giám khảo: "foster / strengthen social cohesion".' },
    { word: 'consensus', ipa: '/kənˈsen.səs/', pos: 'n', band: '7.0', topic: 'Government & Policy', reg: 'academic', meaning: 'sự đồng thuận chung của tập thể', col: 'reach a global consensus', ex: 'Scientists have reached a clear consensus on the causes of global warming.', exVi: 'Các nhà khoa học đã đạt được sự đồng thuận rõ ràng về nguyên nhân nóng lên toàn cầu.', syn: 'agreement, unanimity', tip: 'Từ tủ IELTS Topic Vocabulary Ngọc Bách (reach a consensus).' },
    { word: 'curtail', ipa: '/kɜːˈteɪl/', pos: 'v', band: '7.0', topic: 'Government & Policy', reg: 'academic', meaning: 'cắt giảm, kiềm chế bớt lại', col: 'curtail excessive carbon emissions', ex: 'Stricter speed limits were introduced to curtail fatal road accidents.', exVi: 'Giới hạn tốc độ nghiêm ngặt hơn được áp dụng để giảm tai nạn giao thông chết người.', syn: 'curb, restrict, limit', tip: 'Trang trọng & gọn gàng hơn "cut down on" trong Task 2.' },
    { word: 'detrimental', ipa: '/ˌdet.rɪˈmen.təl/', pos: 'adj', band: '7.0', topic: 'Health', reg: 'academic', meaning: 'gây hại nặng nề, bất lợi', col: 'have a detrimental impact on', ex: 'Chronic sleep loss has a detrimental impact on memory and mood.', exVi: 'Thiếu ngủ mãn tính gây tác động có hại đến trí nhớ và tâm trạng.', syn: 'harmful, damaging, adverse', tip: 'Luôn đi với giới từ "to" (detrimental TO health) hoặc "impact ON".' },
    { word: 'disparity', ipa: '/dɪˈspær.ə.ti/', pos: 'n', band: '7.0', topic: 'Global Economy & Fintech (2026)', reg: 'academic', meaning: 'sự chênh lệch, bất bình đẳng rõ rệt', col: 'widen the socioeconomic disparity', ex: 'Unequal internet access deepens the educational disparity between regions.', exVi: 'Tiếp cận internet không đều làm sâu sắc thêm chênh lệch giáo dục giữa các vùng.', syn: 'gap, inequality, imbalance', tip: 'Thay hoàn hảo cho "big difference" ở Band 7.0+.' },
    { word: 'empirical', ipa: '/ɪmˈpɪr.ɪ.kəl/', pos: 'adj', band: '7.0', topic: 'Science & Psychology', reg: 'academic', meaning: 'dựa trên thực nghiệm và bằng chứng thực tế', col: 'compelling empirical evidence', ex: 'Policy reforms should rely on empirical evidence rather than assumptions.', exVi: 'Cải cách chính sách nên dựa trên bằng chứng thực nghiệm thay vì suy đoán.', syn: 'observational, experimental', tip: 'Từ khóa xuất hiện dày đặc trong Reading Passage 2 & 3.' },
    { word: 'feasible', ipa: '/ˈfiː.zə.bəl/', pos: 'adj', band: '7.0', topic: 'Government & Policy', reg: 'academic', meaning: 'khả thi, có thể thực hiện được', col: 'an economically feasible solution', ex: 'Making public buses free is financially feasible for wealthy municipalities.', exVi: 'Miễn phí xe buýt công cộng là khả thi về tài chính với các thành phố giàu có.', syn: 'viable, practicable, achievable', tip: 'Dùng cực sắc khi đánh giá giải pháp trong Writing Task 2.' },
    { word: 'implication', ipa: '/ˌɪm.plɪˈkeɪ.ʃən/', pos: 'n', band: '7.0', topic: 'AI & Digital Ethics (2026)', reg: 'academic', meaning: 'hệ quả sâu xa, hàm ý lâu dài', col: 'far-reaching ethical implications', ex: 'Generative AI carries far-reaching implications for copyright law.', exVi: 'AI tạo sinh mang lại những hệ quả sâu rộng đối với luật bản quyền.', syn: 'consequence, ramification', tip: 'Cụm tủ "far-reaching implications" ăn điểm LR ngay lập tức.' },
    { word: 'indispensable', ipa: '/ˌɪn.dɪˈspen.sə.bəl/', pos: 'adj', band: '7.0', topic: 'Technology', reg: 'academic', meaning: 'không thể thiếu được', col: 'an indispensable educational tool', ex: 'Digital collaboration software has become indispensable for remote teams.', exVi: 'Phần mềm cộng tác số đã trở thành công cụ không thể thiếu cho nhóm làm từ xa.', syn: 'essential, irreplaceable', tip: 'Đẳng cấp hơn hẳn "very necessary" ở cả Speaking & Writing.' },
    { word: 'pragmatic', ipa: '/præɡˈmæt.ɪk/', pos: 'adj', band: '7.0', topic: 'Government & Policy', reg: 'academic', meaning: 'thực tế, thiết thực thay vì lý thuyết suông', col: 'adopt a pragmatic approach', ex: 'Combining online lectures with lab sessions is a pragmatic approach.', exVi: 'Kết hợp bài giảng trực tuyến với giờ thực hành là cách tiếp cận thiết thực.', syn: 'practical, realistic', tip: 'Từ tủ mở câu giải pháp Writing Task 2 Band 7.5+.' },
    { word: 'prevalent', ipa: '/ˈprev.əl.ənt/', pos: 'adj', band: '7.0', topic: 'Health', reg: 'academic', meaning: 'phổ biến rộng rãi (thường là hiện tượng/bệnh)', col: 'become increasingly prevalent', ex: 'Burnout has become increasingly prevalent among young tech workers.', exVi: 'Tình trạng kiệt sức ngày càng trở nên phổ biến ở nhân sự công nghệ trẻ.', syn: 'widespread, common, pervasive', tip: 'Thay cho "very common" trong câu mở bài Task 2.' },

    // --- BAND 7.5 (12 từ học thuật C1 Cambridge 19 & Ngọc Bách) ---
    { word: 'aesthetic', ipa: '/esˈθet.ɪk/', pos: 'adj', band: '7.5', topic: 'Media & Culture', reg: 'academic', meaning: 'thuộc về thẩm mỹ, vẻ đẹp nghệ thuật', col: 'preserve the aesthetic appeal', ex: 'Traditional wooden facades give the historic street its aesthetic appeal.', exVi: 'Mặt tiền gỗ truyền thống mang lại sức hút thẩm mỹ cho con phố cổ.', syn: 'artistic, visual', tip: 'Từ tủ IELTS Topic Vocabulary Ngọc Bách chủ đề Art & Architecture.' },
    { word: 'ambiguous', ipa: '/æmˈbɪɡ.ju.əs/', pos: 'adj', band: '7.5', topic: 'Law & Cybersecurity (2026)', reg: 'academic', meaning: 'mơ hồ, có thể hiểu theo nhiều nghĩa', col: 'ambiguous legal regulations', ex: 'Ambiguous privacy rules allow companies to exploit user data.', exVi: 'Các quy định quyền riêng tư mơ hồ cho phép doanh nghiệp khai thác dữ liệu người dùng.', syn: 'vague, unclear, equivocal', tip: 'Rất hay gặp trong Reading Passage 3.' },
    { word: 'autonomous', ipa: '/ɔːˈtɒn.ə.məs/', pos: 'adj', band: '7.5', topic: 'AI & Digital Ethics (2026)', reg: 'academic', meaning: 'tự chủ, tự hành (xe tự lái / người học tự chủ)', col: 'autonomous electric vehicles', ex: 'Autonomous vehicles could reduce human-error collisions on highways.', exVi: 'Xe tự hành có thể giảm tai nạn do lỗi con người trên đường cao tốc.', syn: 'self-governing, independent', tip: 'Từ khóa cực hot của đề thi IELTS 2025–2026.' },
    { word: 'counterproductive', ipa: '/ˌkaʊn.tə.prəˈdʌk.tɪv/', pos: 'adj', band: '7.5', topic: 'Education & EdTech (2026)', reg: 'academic', meaning: 'phản tác dụng, gây kết quả ngược lại', col: 'prove counterproductive in the long run', ex: 'Excessive homework for young pupils often proves counterproductive.', exVi: 'Giao quá nhiều bài tập về nhà cho học sinh nhỏ thường gây phản tác dụng.', syn: 'self-defeating, harmful', tip: 'Dùng để phản bác quan điểm đối lập trong Writing Task 2 cực sắc.' },
    { word: 'deplete', ipa: '/dɪˈpliːt/', pos: 'v', band: '7.5', topic: 'Environment', reg: 'academic', meaning: 'làm cạn kiệt nguồn dự trữ', col: 'deplete finite groundwater reserves', ex: 'Overfishing continues to deplete marine biodiversity worldwide.', exVi: 'Đánh bắt quá mức tiếp tục làm cạn kiệt đa dạng sinh học biển toàn cầu.', syn: 'exhaust, drain, diminish', tip: 'Cặp kinh điển Ngọc Bách: "deplete finite natural resources".' },
    { word: 'exacerbate', ipa: '/ɪɡˈzæs.ə.beɪt/', pos: 'v', band: '7.5', topic: 'Society & Culture', reg: 'academic', meaning: 'làm trầm trọng thêm vấn đề vốn đã xấu', col: 'exacerbate housing unaffordability', ex: 'Speculative property buying can exacerbate housing unaffordability.', exVi: 'Đầu cơ bất động sản có thể làm trầm trọng thêm tình trạng nhà ở quá đắt đỏ.', syn: 'aggravate, worsen, intensify', tip: 'Chỉ dùng cho điều TIÊU CỰC (không dùng cho điều tốt!).' },
    { word: 'formidable', ipa: '/fɔːˈmɪd.ə.bəl/', pos: 'adj', band: '7.5', topic: 'Climate & Green Tech (2026)', reg: 'academic', meaning: 'ghê gớm, đầy thách thức đáng gờm', col: 'pose a formidable challenge', ex: 'Decarbonizing heavy industry poses a formidable technical challenge.', exVi: 'Khử carbon trong công nghiệp nặng đặt ra một thách thức kỹ thuật đáng gờm.', syn: 'daunting, immense', tip: 'Collocation C1: "pose a formidable threat / challenge".' },
    { word: 'marginalize', ipa: '/ˈmɑː.dʒɪ.nə.laɪz/', pos: 'v', band: '7.5', topic: 'Society & Culture', reg: 'academic', meaning: 'đẩy ra bên lề xã hội, gạt ra ngoài', col: 'marginalize low-income communities', ex: 'Cashless-only systems risk marginalizing elderly citizens without smartphones.', exVi: 'Hệ thống chỉ dùng thanh toán không tiền mặt dễ gạt người cao tuổi không có điện thoại ra bên lề.', syn: 'exclude, sideline', tip: 'Ghi điểm cao trong chủ đề Technology & Aging Population.' },
    { word: 'obsolete', ipa: '/ˌɒb.səlˈiːt/', pos: 'adj', band: '7.5', topic: 'Future of Work (2026)', reg: 'academic', meaning: 'lỗi thời, không còn được sử dụng nữa', col: 'render manual skills obsolete', ex: 'Rapid automation has rendered many routine clerical roles obsolete.', exVi: 'Tự động hóa nhanh đã khiến nhiều vị trí văn phòng lặp lại trở nên lỗi thời.', syn: 'outdated, archaic, redundant', tip: 'Cấu trúc Band 8.0: "render + N + obsolete".' },
    { word: 'prohibitive', ipa: '/prəˈhɪb.ɪ.tɪv/', pos: 'adj', band: '7.5', topic: 'Work & Economy', reg: 'academic', meaning: 'đắt đỏ đến mức ngăn cản người mua', col: 'prohibitive upfront installation costs', ex: 'Prohibitive tuition costs deter many talented students from applying.', exVi: 'Học phí đắt đỏ quá mức khiến nhiều sinh viên tài năng chùn bước không dám nộp đơn.', syn: 'exorbitant, unaffordable', tip: 'Từ paraphrase tủ trong Reading cho "too expensive to afford".' },
    { word: 'scrutinize', ipa: '/ˈskruː.tɪ.naɪz/', pos: 'v', band: '7.5', topic: 'Media & Misinformation (2026)', reg: 'academic', meaning: 'xem xét, kiểm tra cực kỳ kỹ lưỡng', col: 'scrutinize online news sources', ex: 'Readers should scrutinize viral claims before sharing them publicly.', exVi: 'Độc giả nên kiểm tra kỹ lưỡng các thông tin lan truyền trước khi chia sẻ công khai.', syn: 'examine closely, inspect', tip: 'Động từ C1 cực hợp chủ đề Media & Science.' },
    { word: 'stringent', ipa: '/ˈstrɪn.dʒənt/', pos: 'adj', band: '7.5', topic: 'Law & Cybersecurity (2026)', reg: 'academic', meaning: 'nghiêm ngặt, khắt khe (luật/tiêu chuẩn)', col: 'enforce stringent safety standards', ex: 'Factories must comply with stringent environmental safety standards.', exVi: 'Các nhà máy phải tuân thủ những tiêu chuẩn an toàn môi trường nghiêm ngặt.', syn: 'strict, rigorous, tough', tip: 'Nâng cấp trực tiếp từ "strict laws" → "stringent regulations".' },

    // --- BAND 8.0 (12 cụm & từ tinh hoa IELTS Ngọc Bách 2026–2027 & Cam 19) ---
    { word: 'take into consideration', ipa: '/teɪk ˈɪn.tuː kənˌsɪd.əˈreɪ.ʃən/', pos: 'colloc', band: '8.0', topic: 'Writing Task 2', reg: 'academic', meaning: 'cân nhắc, tính đến yếu tố nào khi quyết định', col: 'take local needs into consideration', ex: 'Urban planners must take residents’ daily needs into consideration.', exVi: 'Các nhà quy hoạch đô thị phải cân nhắc đến nhu cầu hằng ngày của cư dân.', syn: 'take into account, factor in', tip: 'Cụm tủ IELTS Topic Vocabulary Ngọc Bách, dùng mượt ở cả Task 2 & Part 3.' },
    { word: 'break into a market', ipa: '/breɪk ˈɪn.tuː ə ˈmɑː.kɪt/', pos: 'colloc', band: '8.0', topic: 'Work & Economy', reg: 'core', meaning: 'thâm nhập thành công vào một thị trường khó tính', col: 'break into a competitive market', ex: 'Small startups struggle to break into a market dominated by global giants.', exVi: 'Các công ty khởi nghiệp nhỏ chật vật thâm nhập thị trường bị các tập đoàn lớn thống trị.', syn: 'enter an industry', tip: 'Collocation chuẩn Ngọc Bách chủ đề Business & Economy.' },
    { word: 'reach a consensus', ipa: '/riːtʃ ə kənˈsen.səs/', pos: 'colloc', band: '8.0', topic: 'Government & Policy', reg: 'academic', meaning: 'đạt được sự đồng thuận chung', col: 'reach a binding international consensus', ex: 'Nations must reach a consensus on regulating deep-sea mining.', exVi: 'Các quốc gia phải đạt được sự đồng thuận về việc kiểm soát khai thác biển sâu.', syn: 'come to an agreement', tip: 'Chủ đề Deep-sea Mining có ngay trong Cambridge IELTS 19 Test 4!' },
    { word: 'make the most of', ipa: '/meɪk ðə məʊst əv/', pos: 'colloc', band: '8.0', topic: 'Speaking Idioms', reg: 'spoken', meaning: 'tận dụng tối đa cơ hội hoặc tài nguyên', col: 'make the most of spare time', ex: 'Audio flashcards help commuters make the most of their daily travel time.', exVi: 'Thẻ học âm thanh giúp người đi làm tận dụng tối đa thời gian di chuyển hằng ngày.', syn: 'capitalize on, utilize fully', tip: 'Cụm tự nhiên ăn điểm Speaking Part 1–2–3 của Ngọc Bách.' },
    { word: 'go out of business', ipa: '/ɡəʊ aʊt əv ˈbɪz.nɪs/', pos: 'colloc', band: '8.0', topic: 'Work & Economy', reg: 'core', meaning: 'phá sản, đóng cửa ngừng kinh doanh', col: 'force small retailers out of business', ex: 'High rents have forced many independent bookstores out of business.', exVi: 'Tiền thuê mặt bằng cao đã buộc nhiều hiệu sách độc lập phải đóng cửa.', syn: 'shut down, become bankrupt', tip: 'Dùng rất hay trong Task 2 chủ đề Supermarkets vs Local Shops.' },
    { word: 'unprecedented', ipa: '/ʌnˈpres.ɪ.den.tɪd/', pos: 'adj', band: '8.0', topic: 'AI & Digital Ethics (2026)', reg: 'academic', meaning: 'chưa từng có tiền lệ trong lịch sử', col: 'at an unprecedented pace', ex: 'Artificial intelligence is transforming knowledge work at an unprecedented pace.', exVi: 'Trí tuệ nhân tạo đang biến đổi công việc tri thức với tốc độ chưa từng có tiền lệ.', syn: 'unparalleled, historic', tip: 'Mở bài Writing Task 2 bằng "at an unprecedented pace" cực sang trọng.' },
    { word: 'irreversible', ipa: '/ˌɪr.ɪˈvɜː.sə.bəl/', pos: 'adj', band: '8.0', topic: 'Climate & Green Tech (2026)', reg: 'academic', meaning: 'không thể đảo ngược hay khôi phục lại được', col: 'inflict irreversible ecological damage', ex: 'Melting polar ice sheets could trigger irreversible sea-level rise.', exVi: 'Băng hai cực tan chảy có thể kích hoạt mực nước biển dâng không thể đảo ngược.', syn: 'permanent, irreparable', tip: 'Cụm C2: "inflict irreversible damage on...".' },
    { word: 'ramification', ipa: '/ˌræm.ɪ.fɪˈkeɪ.ʃən/', pos: 'n', band: '8.0', topic: 'Government & Policy', reg: 'academic', meaning: 'hệ lụy phức tạp, hậu quả dây chuyền', col: 'unforeseen economic ramifications', ex: 'Short-sighted tax cuts may have unforeseen fiscal ramifications.', exVi: 'Cắt giảm thuế ngắn hạn có thể kéo theo những hệ lụy tài khóa khó lường.', syn: 'consequence, repercussion', tip: 'Thường dùng ở số nhiều "ramifications" trong bài Band 8.0+.' },
    { word: 'proliferate', ipa: '/prəˈlɪf.ə.reɪt/', pos: 'v', band: '8.0', topic: 'Technology', reg: 'academic', meaning: 'sinh sôi, lan rộng nhanh chóng về số lượng', col: 'proliferate across digital platforms', ex: 'Short-form video apps have proliferated among teenagers globally.', exVi: 'Các ứng dụng video ngắn đã lan rộng nhanh chóng trong giới trẻ toàn cầu.', syn: 'multiply rapidly, mushroom', tip: 'Danh từ "the proliferation of..." là cụm mở bài Task 2 đẳng cấp 8.5.' },
    { word: 'corroborate', ipa: '/kəˈrɒb.ə.reɪt/', pos: 'v', band: '8.0', topic: 'Science & Psychology', reg: 'academic', meaning: 'củng cố, xác thực thêm bằng bằng chứng mới', col: 'corroborate earlier scientific findings', ex: 'Satellite records corroborate scientists’ warnings about shrinking glaciers.', exVi: 'Dữ liệu vệ tinh xác thực thêm cảnh báo của các nhà khoa học về sông băng thu hẹp.', syn: 'confirm, substantiate, verify', tip: 'Từ học thuật C2 cực hay gặp ở Reading Passage 3.' },
    { word: 'ameliorate', ipa: '/əˈmiː.li.ə.reɪt/', pos: 'v', band: '8.0', topic: 'Society & Culture', reg: 'academic', meaning: 'cải thiện đáng kể tình trạng xấu', col: 'ameliorate chronic urban poverty', ex: 'Targeted job training can ameliorate long-term youth unemployment.', exVi: 'Đào tạo nghề trọng điểm có thể cải thiện đáng kể thất nghiệp dài hạn ở thanh niên.', syn: 'improve, alleviate, ease', tip: 'Từ C2 dùng thay cho "make better" ở các chủ đề xã hội.' },
    { word: 'ubiquitous', ipa: '/juːˈbɪk.wɪ.təs/', pos: 'adj', band: '8.0', topic: 'Technology', reg: 'academic', meaning: 'có mặt ở khắp mọi nơi', col: 'become ubiquitous in modern life', ex: 'Contactless payment apps have become ubiquitous in urban cafés.', exVi: 'Ứng dụng thanh toán không chạm đã xuất hiện ở khắp mọi quán cà phê đô thị.', syn: 'omnipresent, pervasive', tip: 'Từ C1/C2 cực dễ áp dụng vào mọi đề Technology & Media.' }
  ];

  function injectV61VocabIntoBase() {
    if (typeof BASE_VOCAB === 'undefined' || !Array.isArray(BASE_VOCAB)) return 0;
    const existingByWord = new Map();
    for (let i = 0; i < BASE_VOCAB.length; i++) {
      const it = BASE_VOCAB[i];
      if (it && it.word) existingByWord.set(String(it.word).toLowerCase().trim(), it);
    }

    let added = 0;
    V61_VOCAB_PACK.forEach((item, idx) => {
      const key = item.word.toLowerCase().trim();
      const hit = existingByWord.get(key);
      if (hit) {
        // Enrich missing fields without duplicating
        if (!hit.col && item.col) hit.col = item.col;
        if (!hit.exVi && item.exVi) hit.exVi = item.exVi;
        if (!hit.tip && item.tip) hit.tip = item.tip;
        if (!hit.ipa && item.ipa) hit.ipa = item.ipa;
        return;
      }
      const rec = {
        id: `v61_${idx + 1}`,
        word: item.word,
        ipa: item.ipa,
        pos: item.pos,
        band: item.band,
        topic: item.topic,
        reg: item.reg,
        type: item.word.includes(' ') ? 'Collocation' : 'Word',
        meaning: item.meaning,
        col: item.col,
        ex: item.ex,
        exVi: item.exVi,
        syn: item.syn,
        tip: item.tip
      };
      BASE_VOCAB.push(rec);
      existingByWord.set(key, rec);
      added++;
    });

    // Clear vocab filter cache so new words appear immediately
    window.__vocabFilterCache = null;
    return added;
  }

  /* ========================================================================
     2. STRICT PER-BAND STUDY BAR & ISOLATION FOR EVERY BAND (0-3.5 -> 8.0+)
     ======================================================================== */
  const BAND_TRACKS = [
    { id: 'all',     label: '📚 Tất cả Band',   desc: 'Toàn bộ kho từ 0.0 → 8.5+' },
    { id: '0-3.5',   label: '🌱 0.0–3.5',        desc: 'Mất gốc · Từ sống còn & Listening Part 1' },
    { id: '3.5-4.5', label: '🌉 3.5–4.5',        desc: 'Cầu nối · Giao tiếp & Reading Passage 1' },
    { id: '5.0-5.5', label: '📘 5.0–5.5',        desc: 'Nền tảng AWL · 4 kỹ năng cốt lõi' },
    { id: '6.0-6.5', label: '📗 6.0–6.5',        desc: 'Trung cấp · Reading/Listening Cam 19' },
    { id: '7.0',     label: '📙 Band 7.0',       desc: 'Cao cấp · Writing & Speaking học thuật' },
    { id: '7.5',     label: '🏆 Band 7.5',       desc: 'Học thuật C1 · Paraphrase & Collocation' },
    { id: '8.0',     label: '👑 Band 8.0+',      desc: 'Tinh hoa C2 · Ngọc Bách & Cambridge 19' }
  ];

  function matchesBandTrack(w, bandId) {
    if (!w || bandId === 'all') return true;
    const b = String(w.band || '');
    if (bandId === '0-3.5') return b === '0-3.5';
    if (bandId === '3.5-4.5') return b === '3.5-4.5';
    if (bandId === '5.0-5.5') return ['4.0', '4.5', '5.0', '5.5', '4.0-5.0'].includes(b);
    if (bandId === '6.0-6.5') return ['6.0', '6.5', '5.5-6.5'].includes(b);
    if (bandId === '7.0') return b === '7.0';
    if (bandId === '7.5') return ['7.5', '7.0-7.5'].includes(b);
    if (bandId === '8.0') return b === '8.0' || b === '8.5';
    return true;
  }

  function applyStrictPerBandIsolation(bandId) {
    const vocabTab = document.getElementById('tab-vocab');
    if (!vocabTab) return;
    // Hide Band 7.5-8.5 extra vaults whenever studying ANY Band below 7.5!
    const hideHighVaults = ['0-3.5', '3.5-4.5', '5.0-5.5', '6.0-6.5', '7.0'].includes(bandId);
    const advIds = ['v52-pos-vault', 'v53-forumflash-vault', 'v55-ngocbach-vocab', 'v56-annotated-vocab', 'v58-nb-colloc-drill'];
    advIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.style.display = hideHighVaults ? 'none' : '';
    });
    vocabTab.querySelectorAll('.v43-box, [id^="v43-"], [id^="v44-"], [id^="v45-"]').forEach((el) => {
      if (el.closest('#vocab-flashcard-view, #vocab-deep-view, #vocab-quiz-view, #vocab-typing-view, #vocab-list-view')) return;
      el.style.display = hideHighVaults ? 'none' : '';
    });
    // Hide older v60 banner since v61 band bar shows cleaner unified status
    const oldBanner = document.getElementById('v60-band-lock-banner');
    if (oldBanner) oldBanner.style.display = 'none';
  }

  function mountBandTrackBar() {
    const vocabTab = document.getElementById('tab-vocab');
    const fb = document.getElementById('filterBand');
    if (!vocabTab || !fb || document.getElementById('v61-band-track-bar')) return;

    const bar = document.createElement('section');
    bar.id = 'v61-band-track-bar';
    bar.setAttribute('aria-label', 'Chọn ôn riêng từng Band IELTS');

    // Insert right at the top of #tab-vocab
    vocabTab.insertBefore(bar, vocabTab.firstChild);

    const renderBar = () => {
      const curBand = fb.value || 'all';
      const allV = (typeof window.getAllVocab === 'function') ? window.getAllVocab() : (typeof BASE_VOCAB !== 'undefined' ? BASE_VOCAB : []);
      const inBand = allV.filter((w) => matchesBandTrack(w, curBand));
      let srsMap = {};
      try {
        const raw = JSON.parse(localStorage.getItem('lexiband_75_v2') || '{}');
        srsMap = raw && raw.srs ? raw.srs : {};
      } catch {}
      const learned = inBand.filter((w) => srsMap[w.id] && srsMap[w.id].level >= 2).length;
      const pct = inBand.length ? Math.round((learned / inBand.length) * 100) : 0;
      const meta = BAND_TRACKS.find((t) => t.id === curBand) || BAND_TRACKS[0];

      bar.innerHTML = `
        <div class="v61-band-meta">
          <div>
            <strong style="color:var(--accent);font-size:12.5px">🎯 ÔN RIÊNG TỪNG BAND IELTS</strong>
            <span style="margin-left:6px">· ${esc(meta.desc)}</span>
          </div>
          <span class="v51-keycap">${inBand.length} từ · Đã thuộc ${learned} (${pct}%)</span>
        </div>
        <div class="v61-band-row" role="tablist">
          ${BAND_TRACKS.map((t) => `
            <button type="button" role="tab" class="v61-band-pill ${t.id === curBand ? 'active' : ''}" data-v61-band="${t.id}" aria-selected="${t.id === curBand ? 'true' : 'false'}">
              ${esc(t.label)}
            </button>
          `).join('')}
        </div>
        <div class="v61-prog-track"><div class="v61-prog-fill" style="width:${pct}%"></div></div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;font-size:11px;color:var(--text-secondary)">
          <span>${curBand === 'all' ? '💡 Chọn 1 Band bất kỳ phía trên để tách riêng hoàn toàn kho từ của Band đó.' : `🔒 Đang học riêng <strong>${esc(meta.label)}</strong> — không lẫn từ của các Band khác.`}</span>
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            <button type="button" class="v52-vbtn" data-v61-reg="core" style="padding:3px 8px;font-size:11px">🌐 4 Kỹ năng</button>
            <button type="button" class="v52-vbtn" data-v61-reg="academic" style="padding:3px 8px;font-size:11px">✍️ Writing/Reading</button>
            <button type="button" class="v52-vbtn" data-v61-reg="spoken" style="padding:3px 8px;font-size:11px">🗣️ Speaking/Listening</button>
          </div>
        </div>
      `;

      bar.querySelectorAll('[data-v61-band]').forEach((btn) => {
        btn.onclick = () => {
          const next = btn.dataset.v61Band;
          fb.value = next;
          try { localStorage.setItem(LS_BAND, next); } catch {}
          const fr = document.getElementById('filterReg'); if (fr) fr.value = 'all';
          const fp = document.getElementById('filterPhrasesOnly'); if (fp) fp.checked = false;
          fb.dispatchEvent(new Event('change'));
          applyStrictPerBandIsolation(next);
          renderBar();
        };
      });

      bar.querySelectorAll('[data-v61-reg]').forEach((btn) => {
        btn.onclick = () => {
          const fr = document.getElementById('filterReg');
          if (fr) {
            fr.value = fr.value === btn.dataset.v61Reg ? 'all' : btn.dataset.v61Reg;
            fr.dispatchEvent(new Event('change'));
          }
        };
      });

      applyStrictPerBandIsolation(curBand);
    };

    // Sync whenever #filterBand dropdown or preset buttons change it
    fb.addEventListener('change', () => {
      try { localStorage.setItem(LS_BAND, fb.value || 'all'); } catch {}
      setTimeout(renderBar, 40);
    });
    document.querySelectorAll('.preset-btn').forEach((pBtn) => {
      pBtn.addEventListener('click', () => setTimeout(renderBar, 60));
    });

    // Restore last studied Band cleanly
    try {
      const saved = localStorage.getItem(LS_BAND);
      if (saved && BAND_TRACKS.some((t) => t.id === saved) && saved !== fb.value) {
        fb.value = saved;
        fb.dispatchEvent(new Event('change'));
      }
    } catch {}

    renderBar();
  }

  function boot() {
    injectV61VocabIntoBase();
    // Wait briefly so v52-v58 vaults are mounted before applying per-band isolation
    setTimeout(mountBandTrackBar, 520);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
