/* ==========================================================================
   Lucas Band 8.0 — Upgrade v87 JS
   1. Unified Collapsible "🧰 Công cụ" Floating Drawer (fixes 4-FAB overlap!)
   2. +120 Brand-New 3-Layer Vocab Items (60 Band 3.5–5.5 + 60 Band 6.0–7.5)
      EVERY item has 3 DISTINCT English layers (w ≠ col ≠ ex)
      AND 3 SEPARATE Vietnamese meanings (vi / colVi / exVi)!
   3. 4-Skill Expansion Pack (all with full pure Vietnamese translations!)
   Theme-safe (all 7 themes incl. Kindle Paper) & v74 audio-safe.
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
     1. UNIFIED COLLAPSIBLE "🧰 CÔNG CỤ" DRAWER
     ======================================================================== */
  function mountToolsDrawer() {
    document.body.classList.add('v87-drawer-active');
    let fab = document.getElementById('v87-tools-fab');
    let drawer = document.getElementById('v87-tools-drawer');
    if (!fab) {
      fab = document.createElement('button');
      fab.id = 'v87-tools-fab';
      fab.type = 'button';
      fab.innerHTML = '🧰 Công cụ';
      document.body.appendChild(fab);
    }
    if (!drawer) {
      drawer = document.createElement('div');
      drawer.id = 'v87-tools-drawer';
      document.body.appendChild(drawer);
    }
    if (!fab.dataset.v87Bound) {
      fab.dataset.v87Bound = '1';
      fab.onclick = (e) => {
        e.stopPropagation();
        const open = drawer.classList.toggle('open');
        fab.innerHTML = open ? '✕ Đóng' : '🧰 Công cụ';
      };
      document.addEventListener('click', (e) => {
        if (!drawer.contains(e.target) && e.target !== fab) {
          drawer.classList.remove('open');
          fab.innerHTML = '🧰 Công cụ';
        }
      });
    }
    ['v65-recall-pill', 'aiTutorFab', 'lb31-live-fab', 'lb42-fab', 'v67-device-bar'].forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.parentNode !== drawer) drawer.appendChild(el);
    });
  }

  /* ========================================================================
     2. +120 CURATED 3-LAYER ITEMS (60 Band 3.5–5.5 + 60 Band 6.0–7.5)
     ======================================================================== */
  const V87_ITEMS = [
    // --- A. 60 FOUNDATION (Band 3.5–5.5) ---
    { w: 'friend', col: 'a close friend', ex: 'I have a close friend at school.', vi: 'bạn bè', colVi: 'một người bạn thân thiết', exVi: 'Tôi có một người bạn thân thiết ở trường.', ipa: '/frend/', pos: 'n', b: '3.5', t: 'Society', tip: 'Dùng "close friend" = bạn thân (hay hơn "good friend").' },
    { w: 'morning', col: 'early morning walk', ex: 'An early morning walk wakes up my mind.', vi: 'buổi sáng', colVi: 'chuyến đi bộ sáng sớm', exVi: 'Chuyến đi bộ sáng sớm giúp đầu óc tôi tỉnh táo.', ipa: '/ˈmɔː.nɪŋ/', pos: 'n', b: '3.5', t: 'Daily Life', tip: 'Đi với giới từ IN: in the morning.' },
    { w: 'sleep', col: 'get deep sleep', ex: 'Turning off screens helps you get deep sleep.', vi: 'giấc ngủ', colVi: 'có được giấc ngủ sâu', exVi: 'Tắt màn hình giúp bạn có giấc ngủ sâu.', ipa: '/sliːp/', pos: 'n', b: '3.5', t: 'Health', tip: 'Dùng "get enough/deep sleep".' },
    { w: 'meal', col: 'a warm meal', ex: 'Nothing feels better than a warm meal tonight.', vi: 'bữa ăn', colVi: 'một bữa ăn nóng hổi', exVi: 'Không gì tuyệt hơn một bữa ăn nóng tối nay.', ipa: '/miːl/', pos: 'n', b: '3.5', t: 'Food', tip: 'Phân biệt: food (đồ ăn) vs meal (bữa ăn).' },
    { w: 'room', col: 'a tidy room', ex: 'Studying in a tidy room improves my focus.', vi: 'căn phòng', colVi: 'một căn phòng gọn gàng', exVi: 'Học trong phòng gọn giúp tôi tập trung hơn.', ipa: '/ruːm/', pos: 'n', b: '3.5', t: 'Home', tip: 'Dùng "tidy / neat / spacious room".' },
    { w: 'bus', col: 'catch the bus', ex: 'I run fast to catch the morning bus.', vi: 'xe buýt', colVi: 'bắt kịp chuyến xe buýt', exVi: 'Tôi chạy nhanh để bắt kịp chuyến xe buýt sáng.', ipa: '/bʌs/', pos: 'n', b: '3.5', t: 'Travel', tip: 'Trái nghĩa: miss the bus (lỡ xe).' },
    { w: 'book', col: 'borrow a book', ex: 'Students can borrow a book for two weeks.', vi: 'quyển sách', colVi: 'mượn một quyển sách', exVi: 'Học sinh có thể mượn sách trong hai tuần.', ipa: '/bʊk/', pos: 'n', b: '3.5', t: 'Education', tip: 'borrow = mượn về · lend = cho mượn.' },
    { w: 'note', col: 'take short notes', ex: 'Good listeners take short notes during lectures.', vi: 'ghi chú', colVi: 'ghi chép những ý ngắn', exVi: 'Người nghe giỏi ghi ý ngắn trong giờ giảng.', ipa: '/nəʊt/', pos: 'n', b: '3.5', t: 'Study', tip: 'Luôn dùng động từ TAKE notes.' },
    { w: 'plan', col: 'make a plan', ex: 'Always make a clear plan before writing essays.', vi: 'kế hoạch', colVi: 'lập một kế hoạch', exVi: 'Luôn lập kế hoạch rõ trước khi viết bài luận.', ipa: '/plæn/', pos: 'n', b: '4.0', t: 'Study', tip: 'Luôn dùng MAKE a plan.' },
    { w: 'time', col: 'save valuable time', ex: 'Short checklists help busy teams save valuable time.', vi: 'thời gian', colVi: 'tiết kiệm thời gian quý báu', exVi: 'Danh sách ngắn giúp đội bận rộn tiết kiệm thời gian quý.', ipa: '/taɪm/', pos: 'n', b: '4.0', t: 'Work', tip: 'Cụm hay: save / waste / spend time.' },
    { w: 'job', col: 'a full-time job', ex: 'My older brother started a full-time job yesterday.', vi: 'công việc', colVi: 'một công việc toàn thời gian', exVi: 'Anh trai tôi bắt đầu việc toàn thời gian hôm qua.', ipa: '/dʒɒb/', pos: 'n', b: '4.0', t: 'Work', tip: 'Đối lập: a part-time job.' },
    { w: 'price', col: 'a fair price', ex: 'That local bakery sells bread at a fair price.', vi: 'giá cả', colVi: 'một mức giá hợp lý', exVi: 'Tiệm bánh địa phương bán bánh với giá hợp lý.', ipa: '/praɪs/', pos: 'n', b: '4.0', t: 'Shopping', tip: 'Giới từ đi với price: AT a fair price.' },
    { w: 'trip', col: 'a weekend trip', ex: 'We planned a weekend trip to the coast.', vi: 'chuyến đi', colVi: 'chuyến đi chơi cuối tuần', exVi: 'Chúng tôi lên kế hoạch đi biển cuối tuần.', ipa: '/trɪp/', pos: 'n', b: '4.0', t: 'Travel', tip: 'trip = chuyến đi ngắn · travel = việc đi lại chung.' },
    { w: 'park', col: 'a green park', ex: 'Children love running in a green park daily.', vi: 'công viên', colVi: 'một công viên xanh mát', exVi: 'Trẻ em thích chạy nhảy ở công viên xanh mỗi ngày.', ipa: '/pɑːk/', pos: 'n', b: '3.5', t: 'City', tip: 'Dùng thay "place with trees".' },
    { w: 'music', col: 'soft acoustic music', ex: 'Soft acoustic music helps me relax at night.', vi: 'âm nhạc', colVi: 'nhạc mộc nhẹ nhàng', exVi: 'Nhạc mộc nhẹ giúp tôi thư giãn ban đêm.', ipa: '/ˈmjuː.zɪk/', pos: 'n', b: '4.0', t: 'Hobbies', tip: 'listen TO music (không quên "to").' },
    { w: 'phone', col: 'check my phone', ex: 'I avoid checking my phone right after waking.', vi: 'điện thoại', colVi: 'xem kiểm tra điện thoại', exVi: 'Tôi tránh xem điện thoại ngay khi vừa dậy.', ipa: '/fəʊn/', pos: 'n', b: '3.5', t: 'Technology', tip: 'Cụm hiện đại: mute / silence / check my phone.' },
    { w: 'email', col: 'send a polite email', ex: 'Remember to send a polite email to confirm.', vi: 'thư điện tử', colVi: 'gửi một email lịch sự', exVi: 'Nhớ gửi email lịch sự để xác nhận nhé.', ipa: '/ˈiː.meɪl/', pos: 'n', b: '4.0', t: 'Work', tip: 'Luôn dùng SEND an email.' },
    { w: 'water', col: 'clean drinking water', ex: 'Everyone deserves access to clean drinking water.', vi: 'nước', colVi: 'nước sạch để uống', exVi: 'Ai cũng xứng đáng tiếp cận nước uống sạch.', ipa: '/ˈwɔː.tər/', pos: 'n', b: '4.0', t: 'Health', tip: 'Nước không đếm được (không thêm -s).' },
    { w: 'money', col: 'spend money wisely', ex: 'Young adults should learn to spend money wisely.', vi: 'tiền bạc', colVi: 'chi tiêu tiền khôn ngoan', exVi: 'Người trẻ nên học cách tiêu tiền khôn ngoan.', ipa: '/ˈmʌn.i/', pos: 'n', b: '4.0', t: 'Finance', tip: 'Trái nghĩa: waste money.' },
    { w: 'idea', col: 'share a clear idea', ex: 'Speak slowly when you share a clear idea.', vi: 'ý tưởng', colVi: 'chia sẻ ý tưởng rõ ràng', exVi: 'Nói chậm rãi khi bạn chia sẻ ý rõ ràng.', ipa: '/aɪˈdɪə/', pos: 'n', b: '4.0', t: 'Study', tip: 'Dùng "express / share / develop an idea".' },
    { w: 'skill', col: 'a useful skill', ex: 'Cooking rice is a useful skill for students.', vi: 'kỹ năng', colVi: 'một kỹ năng hữu ích', exVi: 'Nấu cơm là kỹ năng hữu ích cho sinh viên.', ipa: '/skɪl/', pos: 'n', b: '4.0', t: 'Daily Life', tip: 'Dùng "learn / build / practice a skill".' },
    { w: 'class', col: 'attend every class', ex: 'Students who attend every class pass more easily.', vi: 'lớp học', colVi: 'tham dự đầy đủ mọi buổi học', exVi: 'Học sinh đi học đủ dễ đỗ hơn nhiều.', ipa: '/klɑːs/', pos: 'n', b: '4.0', t: 'Education', tip: 'Động từ chuẩn: ATTEND a class.' },
    { w: 'test', col: 'pass the test', ex: 'She practiced daily to pass the final test.', vi: 'bài kiểm tra', colVi: 'thi đỗ bài kiểm tra', exVi: 'Cô ấy luyện mỗi ngày để đỗ bài thi cuối.', ipa: '/test/', pos: 'n', b: '3.5', t: 'Education', tip: 'Đối lập: fail the test.' },
    { w: 'help', col: 'offer a kind help', ex: 'Good neighbors always offer kind help during storms.', vi: 'sự giúp đỡ', colVi: 'chủ động giúp đỡ tử tế', exVi: 'Hàng xóm tốt luôn giúp đỡ khi có bão.', ipa: '/help/', pos: 'n', b: '3.5', t: 'Society', tip: 'Dùng "ask for help / lend a hand".' },
    { w: 'home', col: 'feel right at home', ex: 'Warm tea made guests feel right at home.', vi: 'ngôi nhà', colVi: 'cảm thấy thoải mái như ở nhà', exVi: 'Trà ấm khiến khách thấy tự nhiên như ở nhà.', ipa: '/həʊm/', pos: 'n', b: '4.5', t: 'Home', tip: 'Idiom tự nhiên cực hay cho Speaking!' },
    { w: 'walk', col: 'take a brisk walk', ex: 'After lunch I take a brisk walk outside.', vi: 'đi bộ', colVi: 'đi bộ nhanh sảng khoái', exVi: 'Sau bữa trưa tôi đi bộ nhanh ngoài trời.', ipa: '/wɔːk/', pos: 'v', b: '4.5', t: 'Health', tip: 'brisk walk = đi bộ rảo bước tốt cho tim.' },
    { w: 'read', col: 'read widely every day', ex: 'Students should read widely every day for ideas.', vi: 'đọc sách', colVi: 'đọc đa dạng mỗi ngày', exVi: 'Học sinh nên đọc rộng mỗi ngày để có ý.', ipa: '/riːd/', pos: 'v', b: '4.5', t: 'Education', tip: 'read widely = đọc nhiều thể loại.' },
    { w: 'listen', col: 'listen very carefully', ex: 'Always listen very carefully to number endings.', vi: 'lắng nghe', colVi: 'lắng nghe thật cẩn thận', exVi: 'Luôn nghe thật kỹ đuôi các con số.', ipa: '/ˈlɪs.ən/', pos: 'v', b: '4.0', t: 'Exam', tip: 'Không quên giới từ TO sau listen.' },
    { w: 'speak', col: 'speak with confidence', ex: 'Daily shadowing helps learners speak with confidence.', vi: 'nói', colVi: 'nói đầy tự tin', exVi: 'Shadowing mỗi ngày giúp người học nói tự tin.', ipa: '/spiːk/', pos: 'v', b: '4.5', t: 'Speaking', tip: 'Cụm chuẩn Band 5.5+: speak confidently.' },
    { w: 'write', col: 'write neat sentences', ex: 'Practice helps beginners write neat sentences quickly.', vi: 'viết', colVi: 'viết câu gọn gàng đẹp', exVi: 'Luyện tập giúp người mới viết câu gọn nhanh.', ipa: '/raɪt/', pos: 'v', b: '4.0', t: 'Writing', tip: 'Quá khứ: write → wrote → written.' },
    { w: 'save', col: 'save electricity daily', ex: 'Smart bulbs help offices save electricity daily.', vi: 'tiết kiệm', colVi: 'tiết kiệm điện hằng ngày', exVi: 'Bóng đèn thông minh giúp văn phòng tiết kiệm điện.', ipa: '/seɪv/', pos: 'v', b: '4.5', t: 'Environment', tip: 'Cụm chuẩn: save money / time / energy.' },
    { w: 'learn', col: 'learn from mistakes', ex: 'Wise learners always learn from their small mistakes.', vi: 'học hỏi', colVi: 'rút kinh nghiệm từ lỗi sai', exVi: 'Người học khôn ngoan luôn rút kinh nghiệm từ lỗi nhỏ.', ipa: '/lɜːn/', pos: 'v', b: '4.0', t: 'Growth', tip: 'Dùng giới từ FROM: learn FROM.' },
    { w: 'build', col: 'build healthy routines', ex: 'Morning sunlight helps people build healthy routines easily.', vi: 'xây dựng', colVi: 'xây dựng nếp sống lành mạnh', exVi: 'Ánh nắng sáng giúp mọi người dễ tạo nếp sống khỏe.', ipa: '/bɪld/', pos: 'v', b: '4.5', t: 'Health', tip: 'Thay cho "make routine".' },
    { w: 'spend', col: 'spend wisely online', ex: 'Compare reviews to spend wisely when shopping online.', vi: 'chi tiêu / dành', colVi: 'chi tiêu khôn ngoan khi mua mạng', exVi: 'Xem đánh giá để chi tiêu thông minh trên mạng.', ipa: '/spend/', pos: 'v', b: '4.5', t: 'Shopping', tip: 'Quá khứ: spend → spent.' },
    { w: 'check', col: 'check grammar twice', ex: 'Always check grammar twice before submitting essays.', vi: 'kiểm tra', colVi: 'rà lại ngữ pháp hai lần', exVi: 'Luôn kiểm tra lại ngữ pháp hai lần trước khi nộp.', ipa: '/tʃek/', pos: 'v', b: '4.0', t: 'Exam', tip: 'Mẹo cứu điểm GRA trong 3 phút cuối.' },
    { w: 'start', col: 'start right away', ex: 'Stop waiting and start practicing right away.', vi: 'bắt đầu', colVi: 'bắt tay làm ngay lập tức', exVi: 'Đừng chờ nữa, hãy bắt đầu luyện ngay lập tức.', ipa: '/stɑːt/', pos: 'v', b: '4.0', t: 'Growth', tip: 'right away = ngay lập tức.' },
    { w: 'finish', col: 'finish on schedule', ex: 'Clear outlines help writers finish on schedule.', vi: 'hoàn thành', colVi: 'hoàn thành đúng tiến độ', exVi: 'Dàn ý rõ giúp người viết hoàn thành đúng giờ.', ipa: '/ˈfɪn.ɪʃ/', pos: 'v', b: '4.5', t: 'Work', tip: 'on schedule = đúng lịch trình.' },
    { w: 'travel', col: 'travel by train', ex: 'Many families prefer to travel by train comfortably.', vi: 'du lịch / đi lại', colVi: 'đi lại bằng tàu hỏa', exVi: 'Nhiều gia đình thích đi tàu hỏa êm ái.', ipa: '/ˈtræv.əl/', pos: 'v', b: '4.0', t: 'Travel', tip: 'Phương tiện dùng giới từ BY.' },
    { w: 'cook', col: 'cook simple dishes', ex: 'Learning to cook simple dishes saves lots of cash.', vi: 'nấu ăn', colVi: 'nấu các món đơn giản', exVi: 'Học nấu món đơn giản tiết kiệm rất nhiều tiền.', ipa: '/kʊk/', pos: 'v', b: '3.5', t: 'Food', tip: 'dishes = các món ăn cụ thể.' },
    { w: 'clean', col: 'keep desks clean', ex: 'Students think better when they keep desks clean.', vi: 'sạch sẽ', colVi: 'giữ bàn học sạch gọn', exVi: 'Học sinh tư duy tốt hơn khi bàn học sạch.', ipa: '/kliːn/', pos: 'adj', b: '3.5', t: 'Home', tip: 'Cấu trúc: keep + N + adj.' },
    { w: 'happy', col: 'feel truly happy', ex: 'Helping friends makes me feel truly happy inside.', vi: 'vui vẻ', colVi: 'cảm thấy thực sự hạnh phúc', exVi: 'Giúp bạn bè khiến tôi thấy thực sự vui.', ipa: '/ˈhæp.i/', pos: 'adj', b: '3.5', t: 'Feelings', tip: 'Danh từ: happiness.' },
    { w: 'tired', col: 'feel less tired', ex: 'Short naps help workers feel less tired afternoon.', vi: 'mệt mỏi', colVi: 'cảm thấy đỡ mệt hơn', exVi: 'Ngủ trưa ngắn giúp người đi làm đỡ mệt.', ipa: '/ˈtaɪəd/', pos: 'adj', b: '3.5', t: 'Health', tip: 'tired = người thấy mệt · tiring = việc gây mệt.' },
    { w: 'ready', col: 'fully ready today', ex: 'Daily mock tests make students fully ready today.', vi: 'sẵn sàng', colVi: 'hoàn toàn sẵn sàng hôm nay', exVi: 'Thi thử mỗi ngày giúp học sinh sẵn sàng hoàn toàn.', ipa: '/ˈred.i/', pos: 'adj', b: '4.0', t: 'Exam', tip: 'ready FOR + danh từ / TO + V.' },
    { w: 'proud', col: 'proud of myself', ex: 'I felt really proud of myself after finishing.', vi: 'tự hào', colVi: 'tự hào về chính bản thân mình', exVi: 'Tôi thấy rất tự hào về bản thân khi hoàn thành.', ipa: '/praʊd/', pos: 'adj', b: '4.0', t: 'Feelings', tip: 'Luôn đi với giới từ OF: proud OF.' },
    { w: 'cheap', col: 'cheap and reliable', ex: 'Public buses are cheap and reliable in Tokyo.', vi: 'rẻ tiền', colVi: 'vừa rẻ vừa đáng tin cậy', exVi: 'Xe buýt công cộng vừa rẻ vừa đúng giờ ở Tokyo.', ipa: '/tʃiːp/', pos: 'adj', b: '4.0', t: 'City', tip: 'Nâng cấp Band 7.0: affordable.' },
    { w: 'early', col: 'arrive five minutes early', ex: 'I always arrive five minutes early for meetings.', vi: 'sớm', colVi: 'đến sớm hơn năm phút', exVi: 'Tôi luôn đến sớm năm phút cho mọi cuộc họp.', ipa: '/ˈɜː.li/', pos: 'adv', b: '4.0', t: 'Work', tip: 'Trái nghĩa: late.' },
    { w: 'calm', col: 'stay very calm', ex: 'Deep breathing helps you stay very calm speaking.', vi: 'bình tĩnh', colVi: 'giữ thật bình tĩnh', exVi: 'Thở sâu giúp bạn bình tĩnh khi nói.', ipa: '/kɑːm/', pos: 'adj', b: '4.5', t: 'Feelings', tip: 'Chữ "l" câm (/kɑːm/).' },
    { w: 'strong', col: 'build strong habits', ex: 'Consistent review helps you build strong habits fast.', vi: 'mạnh mẽ', colVi: 'xây dựng thói quen bền vững', exVi: 'Ôn đều giúp bạn tạo thói quen vững chắc nhanh.', ipa: '/strɒŋ/', pos: 'adj', b: '4.0', t: 'Growth', tip: 'Trái nghĩa: weak.' },
    { w: 'smart', col: 'make smart choices', ex: 'Clear budgets help young shoppers make smart choices.', vi: 'thông minh', colVi: 'đưa ra lựa chọn khôn ngoan', exVi: 'Ngân sách rõ giúp người trẻ chọn mua thông minh.', ipa: '/smɑːt/', pos: 'adj', b: '4.5', t: 'Shopping', tip: 'Cụm hay: smart choice / smart move.' },
    { w: 'warm', col: 'a warm welcome', ex: 'Our homestay host offered a warm welcome immediately.', vi: 'ấm áp', colVi: 'sự chào đón nồng hậu', exVi: 'Chủ nhà homestay chào đón chúng tôi nồng hậu.', ipa: '/wɔːm/', pos: 'adj', b: '4.5', t: 'Travel', tip: 'Cụm chuẩn Speaking Part 2 Travel.' },
    { w: 'honest', col: 'give honest feedback', ex: 'Good teachers give honest feedback to help learners.', vi: 'trung thực', colVi: 'đưa ra góp ý chân thành', exVi: 'Giáo viên giỏi góp ý chân thành để học sinh tiến bộ.', ipa: '/ˈɒn.ɪst/', pos: 'adj', b: '5.0', t: 'Education', tip: 'Chữ "h" câm (/ˈɒn.ɪst/).' },
    { w: 'active', col: 'keep kids active', ex: 'Evening football keeps local kids active and happy.', vi: 'năng động', colVi: 'giúp trẻ năng động vận động', exVi: 'Bóng đá tối giúp trẻ địa phương năng động vui vẻ.', ipa: '/ˈæk.tɪv/', pos: 'adj', b: '4.5', t: 'Sports', tip: 'Trái nghĩa: sedentary / inactive.' },
    { w: 'bright', col: 'a bright classroom', ex: 'Students feel happier inside a bright classroom daily.', vi: 'sáng sủa', colVi: 'một lớp học ngập ánh sáng', exVi: 'Học sinh vui hơn trong lớp học sáng sủa.', ipa: '/braɪt/', pos: 'adj', b: '4.0', t: 'Education', tip: 'Nghĩa bóng: bright future / bright idea.' },
    { w: 'clear', col: 'set clear rules', ex: 'Parents should set clear rules about bedtime screens.', vi: 'rõ ràng', colVi: 'đặt ra quy tắc rõ ràng', exVi: 'Bố mẹ nên đặt quy tắc rõ về dùng máy tối.', ipa: '/klɪər/', pos: 'adj', b: '4.5', t: 'Family', tip: 'Trạng từ: clearly.' },
    { w: 'local', col: 'buy local produce', ex: 'Sunday markets encourage people to buy local produce.', vi: 'địa phương', colVi: 'mua nông sản địa phương', exVi: 'Chợ Chủ nhật khuyến khích mua nông sản địa phương.', ipa: '/ˈləʊ.kəl/', pos: 'adj', b: '5.0', t: 'Food', tip: 'produce (n) = rau quả nông sản tươi.' },
    { w: 'healthy', col: 'a healthy diet', ex: 'Growing teenagers need a healthy diet every day.', vi: 'lành mạnh', colVi: 'một chế độ ăn lành mạnh', exVi: 'Thanh thiếu niên cần chế độ ăn lành mạnh.', ipa: '/ˈhel.θi/', pos: 'adj', b: '4.0', t: 'Health', tip: 'Nâng cấp Band 7.0: balanced nutritious diet.' },
    { w: 'often', col: 'practice quite often', ex: 'Students who practice quite often feel far calmer.', vi: 'thường xuyên', colVi: 'luyện tập khá thường xuyên', exVi: 'Học sinh luyện thường xuyên thấy bình tĩnh hơn.', ipa: '/ˈɒf.ən/', pos: 'adv', b: '3.5', t: 'Study', tip: 'Chữ "t" thường đọc câm.' },
    { w: 'always', col: 'always stay polite', ex: 'Successful staff always stay polite with angry guests.', vi: 'luôn luôn', colVi: 'luôn giữ thái độ lịch sự', exVi: 'Nhân viên giỏi luôn lịch sự với khách nóng giận.', ipa: '/ˈɔːl.weɪz/', pos: 'adv', b: '3.5', t: 'Work', tip: 'Đứng trước động từ thường.' },
    { w: 'fast', col: 'grow fairly fast', ex: 'Urban train lines help small towns grow fast.', vi: 'nhanh', colVi: 'phát triển khá nhanh chóng', exVi: 'Tuyến tàu giúp thị trấn nhỏ phát triển nhanh.', ipa: '/fɑːst/', pos: 'adv', b: '4.0', t: 'City', tip: 'Không thêm -ly (không có "fastly").' },
    { w: 'well', col: 'sleep very well', ex: 'People who exercise usually sleep very well nightly.', vi: 'tốt / ngon giấc', colVi: 'ngủ rất ngon giấc', exVi: 'Người tập thể dục thường ngủ rất ngon.', ipa: '/wel/', pos: 'adv', b: '3.5', t: 'Health', tip: 'Trạng từ của good là well.' },

    // --- B. 60 BAND 6.0–7.5 (TARGET DEC 2027) ---
    { w: 'impact', col: 'a lasting impact', ex: 'Inspiring mentors leave a lasting impact on students.', vi: 'tác động', colVi: 'một tác động sâu sắc lâu dài', exVi: 'Người thầy truyền cảm hứng để lại dấu ấn lâu dài.', ipa: '/ˈɪm.pækt/', pos: 'n', b: '6.5', t: 'Education', tip: 'Đi với giới từ ON: impact ON.' },
    { w: 'demand', col: 'meet rising demand', ex: 'Green power plants help meet rising energy demand.', vi: 'nhu cầu', colVi: 'đáp ứng nhu cầu đang tăng', exVi: 'Nhà máy điện xanh đáp ứng nhu cầu điện tăng.', ipa: '/dɪˈmɑːnd/', pos: 'n', b: '6.5', t: 'Economy', tip: 'Cụm chuẩn Task 1/2: rising/growing demand.' },
    { w: 'policy', col: 'adopt stricter policy', ex: 'Cities must adopt stricter policy against plastic waste.', vi: 'chính sách', colVi: 'áp dụng chính sách nghiêm hơn', exVi: 'Thành phố cần chính sách chặt hơn với rác nhựa.', ipa: '/ˈpɒl.ə.si/', pos: 'n', b: '6.5', t: 'Government', tip: 'Cụm hay: implement / enforce a policy.' },
    { w: 'access', col: 'equal digital access', ex: 'Affordable internet guarantees equal digital access for youths.', vi: 'quyền tiếp cận', colVi: 'tiếp cận công nghệ số bình đẳng', exVi: 'Internet giá rẻ bảo đảm tiếp cận số bình đẳng.', ipa: '/ˈæk.ses/', pos: 'n', b: '6.5', t: 'Technology', tip: 'Danh từ + TO; động từ KHÔNG có TO.' },
    { w: 'trend', col: 'a noticeable trend', ex: 'Remote work represents a noticeable trend since 2020.', vi: 'xu hướng', colVi: 'một xu hướng đáng chú ý', exVi: 'Làm từ xa là xu hướng rõ từ 2020.', ipa: '/trend/', pos: 'n', b: '6.5', t: 'Work', tip: 'Cụm tủ Task 1: upward / downward trend.' },
    { w: 'benefit', col: 'reap long-term benefits', ex: 'Early reading lets children reap long-term academic benefits.', vi: 'lợi ích', colVi: 'gặt hái lợi ích dài hạn', exVi: 'Đọc sớm giúp trẻ gặt hái lợi ích lâu dài.', ipa: '/ˈben.ɪ.fɪt/', pos: 'n', b: '7.0', t: 'Education', tip: 'Động từ C1: reap benefits.' },
    { w: 'burden', col: 'ease financial burden', ex: 'Scholarships significantly ease the financial burden on families.', vi: 'gánh nặng', colVi: 'giảm bớt gánh nặng tài chính', exVi: 'Học bổng giảm rõ gánh nặng tiền cho gia đình.', ipa: '/ˈbɜː.dən/', pos: 'n', b: '7.0', t: 'Economy', tip: 'Collocation chuẩn: ease / lighten the burden.' },
    { w: 'gap', col: 'narrow the gap', ex: 'Vocational training helps narrow the regional income gap.', vi: 'khoảng cách', colVi: 'thu hẹp khoảng cách chênh lệch', exVi: 'Đào tạo nghề thu hẹp khoảng cách thu nhập vùng.', ipa: '/ɡæp/', pos: 'n', b: '6.5', t: 'Society', tip: 'Cặp chuẩn: widen ↔ narrow the gap.' },
    { w: 'shift', col: 'a major shift', ex: 'Solar cars reflect a major shift in transport.', vi: 'sự chuyển dịch', colVi: 'một bước chuyển dịch lớn', exVi: 'Xe năng lượng sạch phản ánh chuyển dịch lớn.', ipa: '/ʃɪft/', pos: 'n', b: '6.5', t: 'Environment', tip: 'Thay cho "big change" → Band 7.0.' },
    { w: 'source', col: 'a credible source', ex: 'Always verify facts using a credible academic source.', vi: 'nguồn tin', colVi: 'một nguồn thông tin đáng tin', exVi: 'Luôn kiểm chứng sự thật từ nguồn học thuật uy tín.', ipa: '/sɔːs/', pos: 'n', b: '7.0', t: 'Media', tip: 'Dùng tốt cho đề Fake News & Reading.' },
    { w: 'skillset', col: 'a diverse skillset', ex: 'Employers value graduates bringing a diverse practical skillset.', vi: 'bộ kỹ năng', colVi: 'một bộ kỹ năng đa dạng', exVi: 'Nhà tuyển dụng trọng sinh viên có kỹ năng đa dạng.', ipa: '/ˈskɪl.set/', pos: 'n', b: '7.0', t: 'Work', tip: 'Từ hiện đại rất chuộng 2026–2027.' },
    { w: 'trust', col: 'restore public trust', ex: 'Open audits help governments restore public trust quickly.', vi: 'niềm tin', colVi: 'khôi phục niềm tin công chúng', exVi: 'Kiểm toán mở giúp khôi phục niềm tin dân.', ipa: '/trʌst/', pos: 'n', b: '7.0', t: 'Government', tip: 'Collocation chuẩn: build / erode / restore trust.' },
    { w: 'risk', col: 'pose serious risks', ex: 'Unregulated data mining can pose serious privacy risks.', vi: 'rủi ro', colVi: 'gây ra rủi ro nghiêm trọng', exVi: 'Khai thác dữ liệu thiếu luật gây rủi ro lớn.', ipa: '/rɪsk/', pos: 'n', b: '7.0', t: 'Technology', tip: 'Động từ chuẩn: POSE a risk/threat.' },
    { w: 'factor', col: 'a decisive factor', ex: 'Consistency is a decisive factor in exam mastery.', vi: 'yếu tố', colVi: 'một yếu tố mang tính quyết định', exVi: 'Sự đều đặn là yếu tố quyết định điểm thi.', ipa: '/ˈfæk.tər/', pos: 'n', b: '7.0', t: 'Growth', tip: 'Thay cho "important thing".' },
    { w: 'cost', col: 'slash operating costs', ex: 'Solar panels allow factories to slash operating costs.', vi: 'chi phí', colVi: 'cắt giảm mạnh chi phí vận hành', exVi: 'Pin mặt trời giảm mạnh chi phí nhà máy.', ipa: '/kɒst/', pos: 'n', b: '7.0', t: 'Business', tip: 'Động từ mạnh "slash" = cắt giảm mạnh.' },
    { w: 'waste', col: 'curb food waste', ex: 'Clear meal planning helps households curb food waste.', vi: 'lãng phí / rác', colVi: 'kiềm chế nạn lãng phí đồ ăn', exVi: 'Lên thực đơn rõ giúp giảm lãng phí đồ ăn.', ipa: '/weɪst/', pos: 'n', b: '7.0', t: 'Environment', tip: 'curb = kìm lại / hạn chế.' },
    { w: 'pace', col: 'at a steady pace', ex: 'Progress feels calm when studying at a steady pace.', vi: 'nhịp độ', colVi: 'theo một nhịp độ ổn định', exVi: 'Tiến bộ nhẹ nhàng khi học nhịp ổn định.', ipa: '/peɪs/', pos: 'n', b: '6.5', t: 'Study', tip: 'Cụm tự nhiên cho Speaking & Writing.' },
    { w: 'value', col: 'uphold core values', ex: 'Family dinners help children uphold core cultural values.', vi: 'giá trị', colVi: 'gìn giữ các giá trị cốt lõi', exVi: 'Bữa cơm giúp trẻ giữ giá trị văn hóa cốt lõi.', ipa: '/ˈvæl.juː/', pos: 'n', b: '7.0', t: 'Society', tip: 'uphold = bảo vệ / gìn giữ.' },
    { w: 'role', col: 'play a pivotal role', ex: 'Libraries play a pivotal role in lifelong learning.', vi: 'vai trò', colVi: 'đóng một vai trò then chốt', exVi: 'Thư viện đóng vai trò then chốt học suốt đời.', ipa: '/rəʊl/', pos: 'n', b: '7.5', t: 'Education', tip: 'Thay cho "play an important role" → Band 7.5.' },
    { w: 'proof', col: 'provide solid proof', ex: 'Long-term trials provide solid proof of vaccine safety.', vi: 'bằng chứng', colVi: 'cung cấp bằng chứng vững chắc', exVi: 'Thử nghiệm dài hạn cho bằng chứng vững chắc.', ipa: '/pruːf/', pos: 'n', b: '7.0', t: 'Science', tip: 'proof không đếm được.' },
    { w: 'boost', col: 'boost daily productivity', ex: 'Quiet morning blocks noticeably boost daily productivity.', vi: 'tăng cường', colVi: 'tăng mạnh năng suất hằng ngày', exVi: 'Khung sáng yên tĩnh tăng mạnh năng suất.', ipa: '/buːst/', pos: 'v', b: '6.5', t: 'Work', tip: 'Hay hơn "increase" trong Task 2.' },
    { w: 'tackle', col: 'tackle pressing issues', ex: 'Global treaties help nations tackle pressing climate issues.', vi: 'giải quyết triệt để', colVi: 'xử lý các vấn đề cấp bách', exVi: 'Hiệp ước quốc tế giúp xử lý vấn đề khí hậu.', ipa: '/ˈtæk.əl/', pos: 'v', b: '7.0', t: 'Environment', tip: 'Thay cho "solve big problems".' },
    { w: 'foster', col: 'foster creative teamwork', ex: 'Open workshops foster creative teamwork across diverse ages.', vi: 'nuôi dưỡng thúc đẩy', colVi: 'thúc đẩy làm việc nhóm sáng tạo', exVi: 'Workshop mở nuôi dưỡng làm nhóm sáng tạo.', ipa: '/ˈfɒs.tər/', pos: 'v', b: '7.0', t: 'Work', tip: 'Collocation chuẩn Band 7.5.' },
    { w: 'curb', col: 'curb traffic congestion', ex: 'Higher parking fees gradually curb urban traffic congestion.', vi: 'kiềm chế', colVi: 'kiềm chế tình trạng kẹt xe', exVi: 'Phí đỗ xe cao giảm dần kẹt xe đô thị.', ipa: '/kɜːb/', pos: 'v', b: '7.5', t: 'City', tip: 'Cụm tủ Ngọc Bách chủ đề Traffic.' },
    { w: 'deter', col: 'deter minor offenses', ex: 'Visible street patrols deter minor offenses effectively.', vi: 'răn đe', colVi: 'răn đe các vi phạm nhỏ', exVi: 'Tuần tra rõ giúp răn đe lỗi nhỏ.', ipa: '/dɪˈtɜːr/', pos: 'v', b: '7.5', t: 'Crime', tip: 'deter someone FROM doing something.' },
    { w: 'adapt', col: 'adapt quickly online', ex: 'Flexible teachers adapt quickly to online teaching tools.', vi: 'thích nghi', colVi: 'thích nghi nhanh môi trường mạng', exVi: 'Giáo viên linh hoạt thích nghi nhanh với công cụ số.', ipa: '/əˈdæpt/', pos: 'v', b: '6.5', t: 'Technology', tip: 'Đừng nhầm adapt (thích nghi) với adopt (áp dụng).' },
    { w: 'adopt', col: 'adopt green habits', ex: 'Responsible brands adopt green habits across packaging lines.', vi: 'áp dụng', colVi: 'áp dụng thói quen xanh', exVi: 'Nhãn hàng uy tín áp dụng bao bì xanh.', ipa: '/əˈdɒpt/', pos: 'v', b: '6.5', t: 'Environment', tip: 'adopt a policy / habit / technology.' },
    { w: 'expand', col: 'expand rural clinics', ex: 'Health budgets should expand rural clinics every year.', vi: 'mở rộng', colVi: 'mở rộng trạm y tế vùng quê', exVi: 'Ngân sách y tế nên mở rộng trạm vùng quê.', ipa: '/ɪkˈspænd/', pos: 'v', b: '6.5', t: 'Health', tip: 'Dùng tốt cả Task 1 Map & Task 2.' },
    { w: 'promote', col: 'promote cultural pride', ex: 'Annual festivals promote local cultural pride among youths.', vi: 'quảng bá thúc đẩy', colVi: 'lan tỏa niềm tự hào văn hóa', exVi: 'Lễ hội hằng năm tăng tự hào văn hóa trẻ.', ipa: '/prəˈməʊt/', pos: 'v', b: '6.5', t: 'Culture', tip: 'promote awareness / health / equality.' },
    { w: 'ensure', col: 'ensure fair grading', ex: 'Clear rubrics help examiners ensure fair grading always.', vi: 'đảm bảo', colVi: 'đảm bảo chấm điểm công bằng', exVi: 'Thang chấm rõ giúp đảm bảo công bằng.', ipa: '/ɪnˈʃʊər/', pos: 'v', b: '6.5', t: 'Education', tip: 'Không nhầm ensure với insure (mua bảo hiểm).' },
    { w: 'enhance', col: 'enhance reading fluency', ex: 'Audiobooks gently enhance reading fluency for learners.', vi: 'nâng cao', colVi: 'nâng cao độ trôi chảy khi đọc', exVi: 'Sách nói nâng dần độ trôi chảy khi đọc.', ipa: '/ɪnˈhɑːns/', pos: 'v', b: '7.0', t: 'Study', tip: 'Thay thế Band 7.5 cho "improve".' },
    { w: 'mitigate', col: 'mitigate flood risks', ex: 'Urban parks mitigate flash flood risks during storms.', vi: 'giảm thiểu', colVi: 'giảm thiểu nguy cơ ngập lụt', exVi: 'Công viên đô thị giảm nguy cơ ngập khi bão.', ipa: '/ˈmɪt.ɪ.ɡeɪt/', pos: 'v', b: '7.5', t: 'Environment', tip: 'Thay cho "reduce bad effects".' },
    { w: 'allocate', col: 'allocate public funds', ex: 'Councils must allocate public funds transparently every quarter.', vi: 'phân bổ', colVi: 'phân bổ quỹ công minh bạch', exVi: 'Hội đồng phải phân bổ ngân sách minh bạch.', ipa: '/ˈæl.ə.keɪt/', pos: 'v', b: '7.5', t: 'Government', tip: 'Cụm tủ Band 8.0 chủ đề Spending.' },
    { w: 'vital', col: 'a vital ingredient', ex: 'Trust is a vital ingredient in healthy teams.', vi: 'thiết yếu', colVi: 'một yếu tố không thể thiếu', exVi: 'Niềm tin là yếu tố thiết yếu trong nhóm.', ipa: '/ˈvaɪ.təl/', pos: 'adj', b: '6.5', t: 'Work', tip: 'Mạnh hơn "important".' },
    { w: 'crucial', col: 'a crucial milestone', ex: 'Passing mock tests marks a crucial exam milestone.', vi: 'then chốt', colVi: 'một cột mốc quan trọng then chốt', exVi: 'Đỗ thi thử là cột mốc thi quan trọng.', ipa: '/ˈkruː.ʃəl/', pos: 'adj', b: '7.0', t: 'Exam', tip: 'crucial FOR + N / TO + V.' },
    { w: 'global', col: 'a global challenge', ex: 'Climate warming remains a shared global challenge today.', vi: 'toàn cầu', colVi: 'một thách thức toàn cầu chung', exVi: 'Nóng lên toàn cầu vẫn là thách thức chung.', ipa: '/ˈɡləʊ.bəl/', pos: 'adj', b: '6.0', t: 'Environment', tip: 'Danh từ: globalization.' },
    { w: 'urban', col: 'dense urban areas', ex: 'Metro systems relieve dense urban areas of smog.', vi: 'đô thị', colVi: 'các khu vực đô thị đông đúc', exVi: 'Tàu điện giảm khói bụi vùng đô thị đông.', ipa: '/ˈɜː.bən/', pos: 'adj', b: '6.5', t: 'City', tip: 'Trái nghĩa: rural (nông thôn).' },
    { w: 'rural', col: 'remote rural villages', ex: 'Solar micro-grids power remote rural villages cleanly.', vi: 'nông thôn', colVi: 'những ngôi làng quê xa xôi', exVi: 'Điện mặt trời cấp điện sạch cho làng xa.', ipa: '/ˈrʊə.rəl/', pos: 'adj', b: '6.5', t: 'Society', tip: 'Đọc rõ /ˈrʊə.rəl/.' },
    { w: 'fair', col: 'fair working hours', ex: 'Unions campaign for fair working hours and safety.', vi: 'công bằng', colVi: 'giờ làm việc công bằng', exVi: 'Công đoàn kêu gọi giờ làm công bằng an toàn.', ipa: '/feər/', pos: 'adj', b: '6.0', t: 'Work', tip: 'Trái nghĩa: unfair / unjust.' },
    { w: 'stable', col: 'a stable economy', ex: 'Predictable policies foster a stable national economy.', vi: 'ổn định', colVi: 'một nền kinh tế ổn định', exVi: 'Chính sách rõ ràng tạo kinh tế ổn định.', ipa: '/ˈsteɪ.bəl/', pos: 'adj', b: '6.5', t: 'Economy', tip: 'Danh từ: stability.' },
    { w: 'diverse', col: 'diverse cultural backgrounds', ex: 'Teams with diverse cultural backgrounds spark bolder ideas.', vi: 'đa dạng', colVi: 'nền tảng văn hóa đa dạng', exVi: 'Nhóm đa văn hóa tạo nhiều ý táo bạo.', ipa: '/daɪˈvɜːs/', pos: 'adj', b: '7.0', t: 'Culture', tip: 'Danh từ: diversity.' },
    { w: 'remote', col: 'flexible remote work', ex: 'Young parents value flexible remote work greatly.', vi: 'từ xa', colVi: 'làm việc từ xa linh hoạt', exVi: 'Phụ huynh trẻ rất trân trọng làm từ xa linh hoạt.', ipa: '/rɪˈməʊt/', pos: 'adj', b: '6.5', t: 'Work', tip: 'Từ khóa hot 2026–2027.' },
    { w: 'sharp', col: 'a sharp decline', ex: 'Paper sales saw a sharp decline last decade.', vi: 'mạnh đột ngột', colVi: 'một sự sụt giảm mạnh đột ngột', exVi: 'Báo giấy sụt mạnh trong thập kỷ qua.', ipa: '/ʃɑːp/', pos: 'adj', b: '6.5', t: 'Task 1', tip: 'Từ vàng biểu đồ Task 1.' },
    { w: 'steady', col: 'a steady increase', ex: 'Bike usage showed a steady increase after 2021.', vi: 'đều đặn ổn định', colVi: 'một sự tăng đều ổn định', exVi: 'Dùng xe đạp tăng đều sau 2021.', ipa: '/ˈsted.i/', pos: 'adj', b: '6.5', t: 'Task 1', tip: 'Trạng từ: steadily.' },
    { w: 'gradual', col: 'a gradual shift', ex: 'Cities see a gradual shift toward electric buses.', vi: 'từ từ dần dần', colVi: 'sự chuyển dịch dần dần', exVi: 'Thành phố chuyển dần sang xe buýt điện.', ipa: '/ˈɡrædʒ.u.əl/', pos: 'adj', b: '7.0', t: 'Task 1', tip: 'Trạng từ: gradually.' },
    { w: 'modest', col: 'a modest rise', ex: 'Exports recorded a modest rise in early spring.', vi: 'nhẹ khiêm tốn', colVi: 'mức tăng nhẹ khiêm tốn', exVi: 'Xuất khẩu tăng nhẹ đầu xuân.', ipa: '/ˈmɒd.ɪst/', pos: 'adj', b: '7.0', t: 'Task 1', tip: 'Dùng cho mức tăng 2–5%.' },
    { w: 'rapid', col: 'rapid urban growth', ex: 'Rapid urban growth demands affordable public housing.', vi: 'nhanh chóng', colVi: 'sự tăng trưởng đô thị nhanh', exVi: 'Đô thị tăng nhanh đòi hỏi nhà ở giá hợp lý.', ipa: '/ˈræp.ɪd/', pos: 'adj', b: '6.5', t: 'City', tip: 'Học thuật hơn "fast".' },
    { w: 'strict', col: 'strict safety rules', ex: 'Factories enforce strict safety rules for every shift.', vi: 'nghiêm ngặt', colVi: 'quy tắc an toàn nghiêm ngặt', exVi: 'Nhà máy áp quy tắc an toàn chặt.', ipa: '/strɪkt/', pos: 'adj', b: '6.5', t: 'Law', tip: 'Collocation: strict law / penalty / rule.' },
    { w: 'clear', col: 'express clearly aloud', ex: 'Short pauses help speakers express clearly aloud.', vi: 'rõ ràng', colVi: 'diễn đạt rõ ràng thành tiếng', exVi: 'Ngắt ngắn giúp nói rõ ràng.', ipa: '/klɪər/', pos: 'adj', b: '6.0', t: 'Speaking', tip: 'Rèn độ rõ Pronunciation.' },
    { w: 'widely', col: 'widely accepted norm', ex: 'Digital banking is now a widely accepted norm.', vi: 'rộng rãi', colVi: 'chuẩn mực được chấp nhận rộng rãi', exVi: 'Ngân hàng số giờ được chấp nhận rộng rãi.', ipa: '/ˈwaɪd.li/', pos: 'adv', b: '7.0', t: 'Technology', tip: 'Cụm hay: widely used / accepted.' },
    { w: 'sharply', col: 'rose very sharply', ex: 'Renewable investments rose very sharply last year.', vi: 'mạnh mẽ đột ngột', colVi: 'tăng lên rất mạnh', exVi: 'Đầu tư năng lượng xanh tăng mạnh năm ngoái.', ipa: '/ˈʃɑːp.li/', pos: 'adv', b: '6.5', t: 'Task 1', tip: 'Ghép với rise / fall / drop.' },
    { w: 'notably', col: 'improved quite notably', ex: 'Listening scores improved quite notably after dictation.', vi: 'đáng kể rõ rệt', colVi: 'cải thiện rõ rệt đáng kể', exVi: 'Điểm Nghe tăng rõ sau chép chính tả.', ipa: '/ˈnəʊ.tə.bli/', pos: 'adv', b: '7.0', t: 'Study', tip: 'Thay cho "very much" → Band 7.5.' },
    { w: 'swiftly', col: 'respond very swiftly', ex: 'Support teams must respond very swiftly to complaints.', vi: 'nhanh chóng kịp thời', colVi: 'phản hồi thật nhanh chóng', exVi: 'Đội hỗ trợ cần phản hồi nhanh khiếu nại.', ipa: '/ˈswɪft.li/', pos: 'adv', b: '7.5', t: 'Work', tip: 'Học thuật hơn "quickly".' },
    { w: 'calmly', col: 'handle stress calmly', ex: 'Prepared candidates handle exam stress calmly.', vi: 'một cách bình tĩnh', colVi: 'xử lý căng thẳng bình tĩnh', exVi: 'Thí sinh chuẩn bị kỹ xử lý áp lực bình tĩnh.', ipa: '/ˈkɑːm.li/', pos: 'adv', b: '6.5', t: 'Exam', tip: 'Tâm lý thi vững = tăng 0.5 Band.' },
    { w: 'deeply', col: 'deeply rooted habit', ex: 'Morning tea is a deeply rooted cultural habit.', vi: 'sâu sắc', colVi: 'thói quen ăn sâu lâu đời', exVi: 'Uống trà sáng là nét văn hóa ăn sâu.', ipa: '/ˈdiːp.li/', pos: 'adv', b: '7.5', t: 'Culture', tip: 'Cụm C1 rất sang trong Writing.' },
    { w: 'fairly', col: 'distribute fairly worldwide', ex: 'Aid programs distribute vaccines fairly worldwide.', vi: 'khá / công bằng', colVi: 'phân phối công bằng toàn cầu', exVi: 'Chương trình viện trợ chia vắc-xin công bằng.', ipa: '/ˈfeə.li/', pos: 'adv', b: '6.5', t: 'Society', tip: 'Có 2 nghĩa tùy vị trí câu.' },
    { w: 'mainly', col: 'mainly driven by', ex: 'Growth was mainly driven by green exports.', vi: 'chủ yếu', colVi: 'chủ yếu được thúc đẩy bởi', exVi: 'Tăng trưởng chủ yếu nhờ xuất khẩu xanh.', ipa: '/ˈmeɪn.li/', pos: 'adv', b: '6.5', t: 'Economy', tip: 'Cụm cực đẹp Task 1/2.' },
    { w: 'surely', col: 'surely pay off', ex: 'Steady daily effort will surely pay off soon.', vi: 'chắc chắn', colVi: 'chắc chắn sẽ được đền đáp', exVi: 'Nỗ lực đều đặn chắc chắn sớm có quả ngọt.', ipa: '/ˈʃɔː.li/', pos: 'adv', b: '6.5', t: 'Growth', tip: 'Câu chốt động lực cực hay.' },
    { w: 'briefly', col: 'briefly summarize ideas', ex: 'Always briefly summarize key points at the end.', vi: 'ngắn gọn', colVi: 'tóm tắt ngắn gọn các ý', exVi: 'Luôn tóm tắt ngắn gọn ý chính cuối bài.', ipa: '/ˈbriːf.li/', pos: 'adv', b: '7.0', t: 'Writing', tip: 'Dùng tốt cả Email & Conclusion.' },
    { w: 'firmly', col: 'firmly believe that', ex: 'I firmly believe that daily reading transforms futures.', vi: 'vững chắc kiên định', colVi: 'tin tưởng vững chắc rằng', exVi: 'Tôi tin chắc rằng đọc sách đổi tương lai.', ipa: '/ˈfɜːm.li/', pos: 'adv', b: '7.0', t: 'Writing', tip: 'Câu mở quan điểm Band 7.5.' }
  ];

  function injectV87Items() {
    const pool = (typeof BASE_VOCAB !== 'undefined' && Array.isArray(BASE_VOCAB))
      ? BASE_VOCAB
      : (Array.isArray(window.BASE_VOCAB) ? window.BASE_VOCAB : null);
    if (!pool) return;
    window.BASE_VOCAB = pool;
    // Unshift rich 3-layer items so users immediately see spotless colVi + exVi!
    const existingCol = new Set(pool.map((x) => String(x.col || '').toLowerCase().trim()));
    const fresh = [];
    V87_ITEMS.forEach((it, idx) => {
      const ck = it.col.toLowerCase().trim();
      if (existingCol.has(ck)) return;
      existingCol.add(ck);
      fresh.push({
        id: `v87_${idx + 1}`,
        word: it.w,
        ipa: it.ipa,
        pos: it.pos,
        band: it.b,
        topic: it.t,
        reg: Number(it.b) >= 6.5 ? 'academic' : 'core',
        type: '3-Layer',
        meaning: it.vi,
        col: it.col,
        colVi: it.colVi,
        ex: it.ex,
        exVi: it.exVi,
        syn: '',
        tip: it.tip
      });
    });
    pool.unshift(...fresh);
    window.__vocabFilterCache = null;
  }

  /* ========================================================================
     3. 4-SKILL EXPANSION PACK (ALL WITH FULL VIETNAMESE TRANSLATION)
     ======================================================================== */
  function mount4SkillViPack() {
    const lt = document.getElementById('tab-listening');
    if (lt && !document.getElementById('v87-listen-pack')) {
      const c = document.createElement('div');
      c.id = 'v87-listen-pack';
      c.className = 'v87-card';
      c.innerHTML = `
        <span class="v51-j-badge">🎧 v87 · LISTENING MỞ RỘNG (CÓ DỊCH TRANSCRIPT TIẾNG VIỆT)</span>
        <div class="v83-box" style="margin-top:8px">
          <strong>Map / Directions · Tìm phòng đọc</strong>
          <div class="v76-btns" style="margin:5px 0">
            <button type="button" class="v76-btn pri" data-v87-say="Walk straight past the reception desk, turn left at the fountain, and the quiet reading hall is right next to the café.">UK</button>
            <button type="button" class="v76-btn" data-v87-sl="Walk straight past the reception desk, turn left at the fountain, and the quiet reading hall is right next to the café.">Chậm</button>
          </div>
          <div style="font-size:12px;color:var(--text-secondary)">↳ Dịch: Đi thẳng qua quầy lễ tân, rẽ trái ở đài phun nước, phòng đọc yên tĩnh nằm ngay cạnh quán cà phê.</div>
        </div>
      `;
      c.querySelectorAll('[data-v87-say]').forEach((b) => { b.onclick = () => say(b.dataset.v87Say, 'en-GB', 0.92); });
      c.querySelectorAll('[data-v87-sl]').forEach((b) => { b.onclick = () => say(b.dataset.v87Sl, 'en-GB', 0.72); });
      lt.appendChild(c);
    }

    const rt = document.getElementById('tab-reading');
    if (rt && !document.getElementById('v87-read-pack')) {
      const c = document.createElement('div');
      c.id = 'v87-read-pack';
      c.className = 'v87-card';
      c.innerHTML = `
        <span class="v51-j-badge">📖 v87 · READING GAP-FILL + DỊCH CÂU BẰNG CHỨNG</span>
        <div class="v76-passage" style="margin-top:8px">
          <mark class="v76-ev-hl">Affordable electric buses lower inner-city noise while slashing peak-hour emissions significantly.</mark>
          <div style="font-size:12px;color:var(--text-secondary);margin-top:4px">↳ Dịch câu bằng chứng: Xe buýt điện giá hợp lý làm giảm tiếng ồn nội đô đồng thời cắt giảm mạnh khí thải giờ cao điểm.</div>
        </div>
      `;
      rt.appendChild(c);
    }

    const wt = document.getElementById('tab-writing');
    if (wt && !document.getElementById('v87-write-pack')) {
      const c = document.createElement('div');
      c.id = 'v87-write-pack';
      c.className = 'v87-card';
      c.innerHTML = `
        <span class="v51-j-badge">✍️ v87 · WRITING SONG NGỮ (TÔ MÀU CỤM ĂN ĐIỂM)</span>
        <div class="v83-box" style="margin-top:8px">
          <div><mark class="v76-ev-hl">Despite rising housing costs</mark>, <mark class="v76-ev-hl">young professionals</mark> continue moving into cities to <mark class="v76-ev-hl">pursue lucrative opportunities</mark>.</div>
          <div style="font-size:12px;color:var(--text-secondary);margin-top:4px">↳ Bất chấp chi phí nhà ở tăng cao, người đi làm trẻ vẫn tiếp tục chuyển vào thành phố để theo đuổi cơ hội thu nhập hấp dẫn.</div>
        </div>
      `;
      wt.appendChild(c);
    }

    const st = document.getElementById('tab-speaking');
    if (st && !document.getElementById('v87-speak-pack')) {
      const c = document.createElement('div');
      c.id = 'v87-speak-pack';
      c.className = 'v87-card';
      c.innerHTML = `
        <span class="v51-j-badge">🗣️ v87 · SPEAKING CÓ DỊCH VIỆT &amp; NGẮT HƠI (/)</span>
        <div class="v83-box" style="margin-top:8px">
          <div>“To be honest, / <mark class="v76-ev-hl">reading a few pages nightly</mark> / helps me unwind / and <mark class="v76-ev-hl">sleep deeply</mark>.”</div>
          <div style="font-size:12px;color:var(--text-secondary);margin-top:4px">↳ Thành thật mà nói, đọc vài trang mỗi tối giúp tôi thư giãn và ngủ sâu giấc hơn.</div>
          <div class="v76-btns" style="margin-top:5px">
            <button type="button" class="v76-btn pri" data-v87-say="To be honest, reading a few pages nightly helps me unwind and sleep deeply.">UK</button>
            <button type="button" class="v76-btn" data-v87-sl="To be honest, reading a few pages nightly helps me unwind and sleep deeply.">Chậm</button>
          </div>
        </div>
      `;
      c.querySelectorAll('[data-v87-say]').forEach((b) => { b.onclick = () => say(b.dataset.v87Say, 'en-GB', 0.92); });
      c.querySelectorAll('[data-v87-sl]').forEach((b) => { b.onclick = () => say(b.dataset.v87Sl, 'en-GB', 0.72); });
      st.appendChild(c);
    }
  }

  function boot() {
    injectV87Items();
    [700, 1400, 2400].forEach((ms) => setTimeout(mountToolsDrawer, ms));
    setTimeout(mount4SkillViPack, 1500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
