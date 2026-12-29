(() => {
  'use strict';

  const LS_STATE_KEY = 'lexiband_75_v2';
  const LS_PERSONA_KEY = 'lexiband_v40_persona';
  const LS_LISTEN_GF_DONE = 'lexiband_v40_listen_gf_done';
  const LS_READ_PACK_DONE = 'lexiband_v40_read_pack_done';

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function safeSpeak(text, accent = 'en-GB', rate = 0.92) {
    if (typeof window.speakText === 'function' && text) {
      window.speakText(String(text).trim(), accent, rate);
    }
  }

  function safeToast(msg, type = 'info') {
    if (typeof window.showToast === 'function') window.showToast(msg, type);
  }

  function safeAddXp(pts) {
    if (typeof window.addXp === 'function') window.addXp(pts, true);
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function getVocabAll() {
    if (typeof window.getAllVocab === 'function') return window.getAllVocab();
    return [];
  }

  function roundHalfBand(val) {
    const clamped = Math.max(0, Math.min(9, val));
    return Math.round(clamped * 2) / 2;
  }

  function sayBtnHtml(text, label = '🔊', accent = 'en-GB') {
    return `<button type="button" data-v40-say="${escHtml(text)}" data-v40-acc="${escHtml(accent)}" class="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-teal-50 text-teal-800 dark:bg-teal-900/40 dark:text-teal-200 border border-teal-200/70 dark:border-teal-700/60 text-[10px] font-bold hover:opacity-80 align-middle">${label}</button>`;
  }

  // Global delegated handler for inline audio & copy buttons in AI Chat / Reading / Writing
  document.addEventListener('click', (e) => {
    const sb = e.target && e.target.closest && e.target.closest('[data-v40-say]');
    if (sb) {
      e.preventDefault();
      safeSpeak(sb.dataset.v40Say, sb.dataset.v40Acc || 'en-GB', parseFloat(sb.dataset.v40Rate || '0.92'));
      return;
    }
    const cb = e.target && e.target.closest && e.target.closest('[data-v40-copy]');
    if (cb) {
      e.preventDefault();
      const txt = cb.dataset.v40Copy || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => safeToast('Đã chép bản sửa Band 8.0!', 'success')).catch(() => safeToast('Không chép tự động được — hãy bôi đen sao chép.', 'warn'));
      }
    }
  });

  // =========================================================================
  // 1. MODULE: THẦY AI 4.0 (Context-Aware + 3 Personas + 6 Intents + 24 Traps)
  // =========================================================================
  const PERSONAS = {
    gentle: { label: '💚 Đồng hành 0→5.5', short: 'Đồng hành', tone: 'Thầy luôn nhẹ nhàng khích lệ từng bước nhỏ.', offset: 0.25 },
    examiner: { label: '🧊 Chuẩn Giám khảo', short: 'Giám khảo', tone: 'Chấm khách quan, sát rubric Cambridge 4 tiêu chí.', offset: 0 },
    strict: { label: '🔥 Hỏi xoáy 8.5+', short: 'Hỏi xoáy', tone: 'Chấm khắt khe, ép tối đa collocation, hedging & câu phức.', offset: -0.5 }
  };

  // 24 VN Grammar & Academic Register Traps
  const V40_TRAPS = [
    { re: /\b(although|even though|though)\b[^.?!]{1,120}\bbut\b/gi, label: 'Although ... but ...', fix: 'Bỏ "but"! Chỉ dùng 1 liên từ nhượng bộ.' },
    { re: /\bbecause\b[^.?!]{1,120}\bso\b/gi, label: 'Because ... so ...', fix: 'Bỏ "so"! Không ghép cặp kép kiểu tiếng Việt.' },
    { re: /\bin nowadays\b/gi, label: '"in nowadays"', fix: 'Đổi thành "Nowadays," hoặc "In contemporary society,".' },
    { re: /\bmany peoples\b|\bpeoples are\b/gi, label: '"many peoples"', fix: '"people" vốn là số nhiều → đổi thành "many people / individuals".' },
    { re: /\bmore\s+(easier|better|worse|cheaper|bigger|higher|lower|faster|slower|stronger|weaker)\b/gi, label: 'So sánh kép', fix: 'Bỏ "more" (vd: "more easier" → "far easier").' },
    { re: /\bi am (not )?agree\b/gi, label: '"I am agree"', fix: 'Đổi thành "I agree / I disagree" (không đi với am/is/are).' },
    { re: /\bdepend of\b/gi, label: '"depend of"', fix: 'Cụm đúng là "depend on / rely on".' },
    { re: /\bdiscuss about\b|\bmention about\b|\bemphasize on\b/gi, label: 'Thừa giới từ sau [T] verb', fix: '"discuss / mention / emphasize" là ngoại động từ — bỏ giới từ thừa!' },
    { re: /\bcan able to\b/gi, label: '"can able to"', fix: 'Trùng nghĩa: chỉ dùng "can + V" hoặc "be able to + V".' },
    { re: /(^|[.!?]\s+)have\s+(many|a lot of|several|some)\b/gi, label: 'Dịch "Have many..."', fix: 'Đổi thành "There are / There exist...".' },
    { re: /\b(don't|can't|won't|isn't|aren't|doesn't|didn't|wouldn't|couldn't|shouldn't|it's|that's|wanna|gonna)\b/gi, label: 'Từ viết tắt / Khẩu ngữ', fix: 'Writing Academic bắt buộc viết đầy đủ ("do not / cannot / want to / going to").' },
    { re: /(?:^|[\s,(])i(?=[\s,.!?])/g, label: 'Đại từ "i" viết thường', fix: 'Luôn viết hoa "I" (và hạn chế dùng "I" lặp lại ở Task 2).' },
    { re: /\bvery\s+(huge|enormous|tiny|awful|terrible|excellent|crucial|essential|vital|unique|perfect)\b/gi, label: '"very" + tính từ cực độ', fix: 'Bỏ "very" hoặc đổi thành "absolutely / profoundly".' },
    { re: /\bmake\s+a\s+research\b|\bdo\s+a\s+mistake\b|\bbig\s+rain\b/gi, label: 'Sai Collocation', fix: 'Dùng "conduct research", "make a mistake", "heavy rain".' },
    { re: /\baccording to me\b/gi, label: '"according to me"', fix: 'Đổi thành "In my view / From my perspective".' },
    { re: /\bmore and more\b/gi, label: '"more and more"', fix: 'Thay bằng "an increasing number of / increasingly".' },
    { re: /\black of\s+(have|make|do|study|work|use|know|understand)\b/gi, label: '"lack of + V"', fix: 'Sau "lack of" phải là danh từ (hoặc dùng "fail to + V").' },
    { re: /\b(informations|advices|equipments|furnitures|researches|evidences|feedbacks|traffics|knowledges)\b/gi, label: 'Thêm -s vào danh từ [U]', fix: 'Danh từ không đếm được — bỏ -s ngay!' },
    // 6 New v40 Academic Register & Grammar Traps
    { re: /\b(kids|guys|stuff|things|cool|awesome|super\s+\w+|pretty\s+good|a\s+lot\s+of|lots\s+of)\b/gi, label: 'Văn nói (Spoken Register)', fix: 'Tránh trong Writing Task 2 → đổi thành "children / individuals / factors / beneficial / numerous".' },
    { re: /\bthe number of\b[^.?!]{1,60}\b(are|were|have)\b/gi, label: 'The number of + V số nhiều', fix: '"The number of + N nhiều" luôn chia ĐỘNG TỪ SỐ ÍT (is / was / has)!' },
    { re: /\b(is|are|was|were)\s+depend\s+on\b/gi, label: '"be depend on"', fix: '"depend" là động từ thường → "depends on" hoặc "is dependent on".' },
    { re: /\bplay\s+an?\s+(important|crucial|vital|key)\s+role\s+of\b/gi, label: 'Sai giới từ sau role', fix: 'Cụm chuẩn: "play a vital role IN + N/V-ing" (không dùng "of").' },
    { re: /\bprefer\b[^.?!]{1,40}\bthan\b/gi, label: '"prefer ... than"', fix: 'Cấu trúc chuẩn: "prefer A TO B" (hoặc "prefer to V rather than V").' },
    { re: /\b(affect|impact)\s+to\b|\baffect\s+on\b/gi, label: 'Nhầm affect (V) & effect (N)', fix: '"affect + O" (không giới từ); "have an effect/impact ON + O".' }
  ];

  // 25 Curated IELTS Confusable Word Pairs
  const CONFUSABLE_PAIRS = [
    { keys: ['affect', 'effect'], title: 'affect (v) vs effect (n)', body: '<strong>affect</strong> [v/T] = tác động trực tiếp, KHÔNG đi với "on" (<em>Pollution affects health</em>). <strong>effect</strong> [n/C] = tác động/hệ quả, đi với "on" (<em>has a severe effect on health</em>).' },
    { keys: ['economic', 'economical'], title: 'economic vs economical', body: '<strong>economic</strong> [adj] = thuộc về nền kinh tế (<em>economic growth, economic policy</em>). <strong>economical</strong> [adj] = tiết kiệm chi phí (<em>an economical electric car</em>).' },
    { keys: ['rise', 'raise'], title: 'rise [I] vs raise [T]', body: '<strong>rise – rose – risen</strong> [I] = tự tăng, KHÔNG tân ngữ (<em>Prices rose sharply</em>). <strong>raise – raised – raised</strong> [T] = làm tăng / nuôi / quyên góp, CẦN tân ngữ (<em>raise taxes</em>).' },
    { keys: ['borrow', 'lend'], title: 'borrow vs lend', body: '<strong>borrow</strong> = mượn từ ai (<em>borrow money from</em>). <strong>lend</strong> = cho ai mượn (<em>lend money to</em>).' },
    { keys: ['historic', 'historical'], title: 'historic vs historical', body: '<strong>historic</strong> = có ý nghĩa lịch sử quan trọng (<em>a historic summit</em>). <strong>historical</strong> = thuộc về / liên quan đến lịch sử (<em>historical documents</em>).' },
    { keys: ['continual', 'continuous'], title: 'continual vs continuous', body: '<strong>continual</strong> = lặp đi lặp lại nhưng có ngắt quãng (<em>continual interruptions</em>). <strong>continuous</strong> = liên tục không ngừng nghỉ (<em>continuous rainfall</em>).' },
    { keys: ['fewer', 'less'], title: 'fewer vs less', body: '<strong>fewer</strong> + danh từ đếm được số nhiều (<em>fewer cars</em>). <strong>less</strong> + danh từ không đếm được (<em>less pollution</em>).' },
    { keys: ['among', 'between'], title: 'between vs among', body: '<strong>between</strong> = giữa 2 đối tượng (hoặc các nhóm tách biệt rõ). <strong>among</strong> = nằm trong một tập thể ≥ 3 đối tượng.' },
    { keys: ['advice', 'advise'], title: 'advice (n) vs advise (v)', body: '<strong>advice</strong> [n/U] = lời khuyên (cấm thêm -s). <strong>advise</strong> [v/T] = khuyên ai làm gì (<em>advise students to read</em>).' },
    { keys: ['ensure', 'insure'], title: 'ensure vs insure (vs assure)', body: '<strong>ensure</strong> = đảm bảo điều gì xảy ra. <strong>insure</strong> = mua bảo hiểm. <strong>assure</strong> = trấn an ai đó.' },
    { keys: ['comprise', 'consist'], title: 'comprise vs consist of', body: '<strong>comprise</strong> [v/T] KHÔNG có "of" (<em>The course comprises four units</em>). <strong>consist of</strong> = bao gồm (luôn có "of", không chia bị động).' },
    { keys: ['despite', 'although'], title: 'despite vs although', body: '<strong>despite / in spite of</strong> + N / cụm N / V-ing. <strong>although / even though</strong> + mệnh đề (S + V). Tuyệt đối không thêm "but"!' },
    { keys: ['because', 'due'], title: 'because vs because of / due to', body: '<strong>because</strong> + mệnh đề (S + V). <strong>because of / due to / owing to</strong> + cụm danh từ.' },
    { keys: ['boring', 'bored'], title: 'boring (-ing) vs bored (-ed)', body: '<strong>-ing</strong> = bản chất gây cảm xúc (<em>a boring lecture</em>). <strong>-ed</strong> = cảm xúc của người (<em>bored students</em>).' },
    { keys: ['efficient', 'effective'], title: 'efficient vs effective', body: '<strong>effective</strong> = hiệu quả (đạt được kết quả mong muốn). <strong>efficient</strong> = năng suất cao (tốn ít thời gian/tiền/năng lượng nhất).' },
    { keys: ['adapt', 'adopt'], title: 'adapt vs adopt', body: '<strong>adapt (to)</strong> = thích nghi / điều chỉnh (<em>adapt to climate change</em>). <strong>adopt</strong> = áp dụng chính sách / nhận nuôi (<em>adopt renewable energy</em>).' },
    { keys: ['sensitive', 'sensible'], title: 'sensitive vs sensible', body: '<strong>sensitive</strong> = nhạy cảm / dễ tổn thương. <strong>sensible</strong> = khôn ngoan, hợp lý (<em>a sensible decision</em>).' },
    { keys: ['compliment', 'complement'], title: 'compliment vs complement', body: '<strong>compliment</strong> = lời khen. <strong>complement</strong> = bổ trợ làm hoàn thiện hơn (<em>Theory complements practice</em>).' },
    { keys: ['principle', 'principal'], title: 'principle vs principal', body: '<strong>principle</strong> = nguyên tắc đạo đức/khoa học. <strong>principal</strong> = chính yếu / hiệu trưởng.' },
    { keys: ['percent', 'percentage'], title: 'percent vs percentage', body: '<strong>percent (%)</strong> đi sau CON SỐ (<em>35 percent</em>). <strong>percentage</strong> đi sau tính từ/mạo từ, không số (<em>a large percentage of</em>).' },
    { keys: ['specially', 'especially'], title: 'especially vs specially', body: '<strong>especially</strong> = đặc biệt là (nhấn mạnh nổi bật). <strong>specially</strong> = được thiết kế riêng cho mục đích cụ thể.' },
    { keys: ['everyday', 'every'], title: 'everyday vs every day', body: '<strong>everyday</strong> [adj] viết liền đứng trước N (<em>everyday life</em>). <strong>every day</strong> [adv] tách rời trả lời "khi nào?".' },
    { keys: ['lose', 'loose'], title: 'lose vs loose', body: '<strong>lose</strong> [v] = mất / thua. <strong>loose</strong> [adj] = lỏng lẻo.' },
    { keys: ['farther', 'further'], title: 'farther vs further', body: '<strong>farther</strong> = xa hơn (khoảng cách địa lý). <strong>further</strong> = sâu hơn / thêm nữa (<em>further research, furthermore</em>).' },
    { keys: ['worth', 'worthy'], title: 'worth vs worthy', body: '<strong>be worth + V-ing / N</strong> (<em>worth investing in</em>). <strong>be worthy of + N</strong> (<em>worthy of support</em>).' }
  ];

  // 15-Topic IELTS Idea & Collocation Generator
  const IDEA_BANK = [
    { kw: ['environment', 'môi trường', 'climate', 'khí hậu', 'pollution', 'ô nhiễm', 'green', 'rác'], topic: 'Environment & Climate Action', forIdeas: ['Thúc đẩy năng lượng tái tạo giúp cắt giảm phát thải CO₂ bền vững và tạo việc làm xanh.', 'Thuế carbon và luật hạn chế nhựa buộc doanh nghiệp đổi mới bao bì thân thiện môi trường.'], againstIdeas: ['Chi phí chuyển đổi năng lượng cao gây áp lực lên doanh nghiệp nhỏ và hộ gia đình thu nhập thấp.', 'Một quốc gia đơn lẻ khó đảo ngược biến đổi khí hậu nếu thiếu hợp tác toàn cầu.'], collocs: ['curb carbon emissions', 'renewable energy transition', 'biodegradable packaging', 'ecological footprint', 'environmental stewardship', 'irreversible climate damage'], thesis: 'While transitioning to a green economy entails short-term fiscal burdens, decisive environmental policies are imperative to safeguard long-term planetary livability.' },
    { kw: ['education', 'giáo dục', 'school', 'trường', 'university', 'đại học', 'student', 'học sinh'], topic: 'Education & Universities', forIdeas: ['Giáo dục đại học phát triển tư duy phản biện, mạng lưới chuyên môn và thu nhập dài hạn.', 'Học kỹ năng thực tiễn và trực tuyến mở rộng cơ hội tiếp cận tri thức toàn cầu với chi phí thấp.'], againstIdeas: ['Học phí tăng cao khiến sinh viên gánh nợ nếu chương trình xa rời nhu cầu thị trường.', 'Thi cử nặng lý thuyết hạn chế sự sáng tạo và kỹ năng giải quyết vấn đề thực tế.'], collocs: ['tertiary education', 'critical thinking aptitude', 'curriculum reform', 'tuition fee burden', 'rote memorization', 'lifelong learning mindset'], thesis: 'Although practical vocational training deserves stronger recognition, modernizing university curricula to bridge theory and employability yields the broadest societal benefit.' },
    { kw: ['tech', 'công nghệ', 'ai', 'artificial', 'trí tuệ', 'internet', 'online', 'digital', 'mạng xã hội', 'social media'], topic: 'Technology, AI & Digital Life', forIdeas: ['AI và tự động hóa nâng năng suất lao động, cá nhân hóa việc học và hỗ trợ chẩn đoán y tế.', 'Nền tảng số kết nối chuyên gia xuyên biên giới và giảm rào cản địa lý.'], againstIdeas: ['Phụ thuộc thuật toán gây suy giảm khả năng tập trung sâu và lan truyền thông tin sai lệch.', 'Nguy cơ mất việc ở nhóm lao động lặp lại và rủi ro xâm phạm quyền riêng tư dữ liệu.'], collocs: ['algorithmic curation', 'digital literacy', 'job displacement', 'data privacy safeguards', 'cognitive overload', 'augment human capability'], thesis: 'Rather than replacing human judgment outright, emerging technologies deliver the greatest value when paired with robust regulation and digital literacy education.' },
    { kw: ['health', 'sức khỏe', 'y tế', 'diet', 'ăn uống', 'fast food', 'obesity', 'béo phì', 'exercise', 'mental'], topic: 'Public Health & Lifestyle', forIdeas: ['Thuế đường và nhãn dinh dưỡng rõ ràng giúp giảm tỷ lệ béo phì và bệnh tim mạch.', 'Đầu tư công viên, lối đi xe đạp khuyến khích vận động hàng ngày và cải thiện tinh thần.'], againstIdeas: ['Áp thuế thực phẩm có thể ảnh hưởng nặng nhất tới người nghèo thiếu lựa chọn thay thế rẻ.', 'Ý thức cá nhân và thói quen gia đình mới là yếu tố cốt lõi quyết định lối sống lành mạnh.'], collocs: ['sedentary lifestyle', 'preventive healthcare', 'chronic illness burden', 'mental well-being', 'public health awareness', 'nutritional literacy'], thesis: 'Curbing modern lifestyle diseases requires both regulatory nudges on unhealthy diets and sustained community investment in active urban spaces.' },
    { kw: ['transport', 'giao thông', 'car', 'ô tô', 'traffic', 'kẹt xe', 'metro', 'bus', 'public transport'], topic: 'Urban Transport & Infrastructure', forIdeas: ['Tàu điện ngầm và xe buýt điện giảm ùn tắc, tiết kiệm quỹ đất và cắt giảm bụi mịn PM2.5.', 'Trợ giá vé giao thông công cộng tạo sự công bằng cho học sinh và người lao động.'], againstIdeas: ['Hạ tầng metro đòi hỏi vốn đầu tư khổng lồ và thời gian thi công kéo dài nhiều năm.', 'Người dân ở vùng ngoại ô thưa dân vẫn phụ thuộc vào phương tiện cá nhân để đi làm.'], collocs: ['alleviate traffic gridlock', 'reliable transit network', 'induced travel demand', 'urban air quality', 'private car dependency', 'sustainable urban mobility'], thesis: 'Prioritizing integrated public transit over continuous road expansion represents the most sustainable way to keep rapidly growing cities livable.' },
    { kw: ['work', 'việc làm', 'remote', 'wfh', 'career', 'nghề', 'salary', 'lương', 'office', 'job'], topic: 'Work, Remote Jobs & Automation', forIdeas: ['Làm việc linh hoạt tiết kiệm thời gian di chuyển, giảm căng thẳng và tăng sự chủ động.', 'Doanh nghiệp tiết kiệm chi phí thuê văn phòng và tuyển được nhân tài toàn cầu.'], againstIdeas: ['Thiếu tương tác trực tiếp làm mờ ranh giới công việc–đời sống và giảm gắn kết đội nhóm.', 'Nhân sự mới khó học hỏi kinh nghiệm thực chiến từ người đi trước qua màn hình.'], collocs: ['work-life equilibrium', 'hybrid work model', 'workplace autonomy', 'employee retention', 'collaborative synergy', 'burnout prevention'], thesis: 'A balanced hybrid model retains the flexibility of remote work while preserving the mentorship and cohesion that thrive in physical offices.' },
    { kw: ['city', 'urban', 'đô thị', 'housing', 'nhà ở', 'rural', 'nông thôn', 'population', 'dân số'], topic: 'Urbanization & Housing', forIdeas: ['Đô thị tập trung việc làm chất lượng cao, bệnh viện tuyến đầu và trường học tiên tiến.', 'Quy hoạch nhà cao tầng mật độ hợp lý tối ưu hóa chi phí điện, nước và giao thông.'], againstIdeas: ['Di cư ồ ạt đẩy giá nhà tăng vọt, gây quá tải hạ tầng thoát nước và ô nhiễm tiếng ồn.', 'Nông thôn đối mặt tình trạng già hóa dân số và thiếu hụt lao động trẻ.'], collocs: ['rapid urbanization', 'affordable housing deficit', 'overburdened infrastructure', 'rural depopulation', 'mixed-use zoning', 'equitable regional growth'], thesis: 'Sustainable urbanization hinges on coupling affordable high-density housing with decentralized job creation in secondary regional towns.' },
    { kw: ['money', 'kinh tế', 'economy', 'tax', 'thuế', 'tourism', 'du lịch', 'consumer', 'mua sắm'], topic: 'Economy, Taxation & Tourism', forIdeas: ['Du lịch tạo ngoại tệ, giải quyết việc làm dịch vụ và bảo tồn di sản địa phương.', 'Thuế lũy tiến tạo nguồn lực đầu tư cho trường học, bệnh viện và an sinh xã hội.'], againstIdeas: ['Du lịch quá tải (overtourism) phá vỡ cảnh quan tự nhiên và đẩy giá sinh hoạt người bản địa.', 'Thuế doanh nghiệp quá cao có thể kìm hãm động lực đầu tư và đổi mới sáng tạo.'], collocs: ['sustainable ecotourism', 'fiscal sustainability', 'purchasing power', 'income disparity', 'local economic stimulus', 'cultural preservation'], thesis: 'Long-term prosperity depends on regulating commercial growth and tourism so that economic gains actively reinforce local communities and ecosystems.' },
    { kw: ['crime', 'tội phạm', 'law', 'luật', 'prison', 'nhà tù', 'punishment', 'penalty', 'security'], topic: 'Crime, Law & Rehabilitation', forIdeas: ['Giáo dục nghề và phục hồi nhân phẩm giúp giảm tỷ lệ tái phạm bền vững hơn giam giữ.', 'Xử phạt nghiêm các hành vi bạo lực bảo vệ cộng đồng và giữ tính răn đe của pháp luật.'], againstIdeas: ['Bỏ qua răn đe nghiêm khắc có thể làm giảm niềm tin của người dân vào hệ thống tư pháp.', 'Ngân sách cải tạo tốn kém nếu không đi kèm cơ hội việc làm sau khi tái hòa nhập.'], collocs: ['rehabilitation programs', 'recidivism rate', 'deterrent effect', 'root socioeconomic causes', 'community policing', 'social reintegration'], thesis: 'An effective justice system pairs proportionate penalties for serious offenses with targeted rehabilitation that addresses the root causes of crime.' },
    { kw: ['culture', 'văn hóa', 'language', 'ngôn ngữ', 'globalization', 'toàn cầu', 'tradition', 'truyền thống'], topic: 'Culture, Language & Globalization', forIdeas: ['Toàn cầu hóa mở rộng giao lưu nghệ thuật, du học và khoan dung giữa các dân tộc.', 'Bảo tồn tiếng mẹ đẻ và lễ hội truyền thống giữ gìn bản sắc và ký ức cộng đồng.'], againstIdeas: ['Đồng nhất hóa văn hóa khiến các ngôn ngữ thiểu số và nghề thủ công đứng trước nguy cơ mai một.', 'Thế hệ trẻ đôi khi chạy theo trào lưu phương Tây mà quên giá trị gia đình cốt lõi.'], collocs: ['cultural homogenization', 'intangible heritage', 'linguistic diversity', 'cross-cultural empathy', 'global citizenship', 'generational continuity'], thesis: 'Embracing global connectivity need not erase local identity when societies actively celebrate traditional heritage alongside international exchange.' },
    { kw: ['family', 'gia đình', 'parent', 'bố mẹ', 'child', 'trẻ em', 'elderly', 'người già', 'ageing'], topic: 'Family, Children & Ageing Society', forIdeas: ['Dạy con kỹ năng tự lập và quản lý cảm xúc sớm xây dựng sự bền bỉ suốt đời.', 'Hỗ trợ y tế và nhà dưỡng lão giúp người cao tuổi sống khỏe, giảm gánh nặng tài chính cho con cái.'], againstIdeas: ['Quá bao bọc con cái cản trở khả năng tự giải quyết vấn đề khi trưởng thành.', 'Tập trung quá mức vào viện dưỡng lão có thể làm lỏng lẻo sự gắn kết đa thế hệ trong gia đình.'], collocs: ['ageing demographic', 'intergenerational bond', 'parental involvement', 'emotional resilience', 'elderly care infrastructure', 'pension sustainability'], thesis: 'Addressing demographic shifts requires a blend of stronger community eldercare services and policies that empower families to stay connected.' },
    { kw: ['media', 'truyền thông', 'news', 'tin tức', 'advert', 'quảng cáo', 'marketing', 'celebrity'], topic: 'Media, Advertising & Celebrities', forIdeas: ['Quảng cáo có trách nhiệm giúp người tiêu dùng tiếp cận sản phẩm hữu ích và thúc đẩy cạnh tranh.', 'Báo chí điều tra uy tín bảo vệ tính minh bạch và nâng cao nhận thức xã hội.'], againstIdeas: ['Quảng cáo thao túng tâm lý thúc đẩy tiêu dùng thừa thãi và ảnh hưởng tiêu cực tới trẻ em.', 'Tin giật gân trên mạng xã hội lấn át nội dung kiểm chứng khoa học.'], collocs: ['consumer manipulation', 'sensationalist reporting', 'media literacy', 'targeted advertising', 'unverified misinformation', 'public accountability'], thesis: 'Equipping citizens with critical media literacy alongside transparent advertising laws is essential to counter modern commercial manipulation.' },
    { kw: ['sport', 'thể thao', 'art', 'nghệ thuật', 'music', 'âm nhạc', 'museum', 'bảo tàng'], topic: 'Arts, Sports & Public Funding', forIdeas: ['Bảo tàng và nghệ thuật nuôi dưỡng tư duy thẩm mỹ, lòng trắc ẩn và bản sắc dân tộc.', 'Thể thao học đường xây dựng kỷ luật, tinh thần đồng đội và giảm bệnh mãn tính.'], againstIdeas: ['Ngân sách hữu hạn nên ưu tiên bệnh viện, trường học cơ bản và nước sạch trước tiên.', 'Các sự kiện thể thao tỷ đô thường chỉ mang lại lợi ích kinh tế ngắn hạn.'], collocs: ['cultural enrichment', 'public subsidy allocation', 'creative expression', 'grassroots athletics', 'competing fiscal priorities', 'social cohesion'], thesis: 'Even when urgent infrastructure demands priority, modest public funding for arts and grassroots sports pays lasting dividends in mental health and unity.' },
    { kw: ['space', 'vũ trụ', 'science', 'khoa học', 'research', 'nghiên cứu', 'animal', 'động vật'], topic: 'Science, Space & Animal Welfare', forIdeas: ['Nghiên cứu vũ trụ sinh ra công nghệ vệ tinh dự báo bão, GPS và vật liệu y sinh.', 'Bảo tồn động vật hoang dã duy trì cân bằng hệ sinh thái và chuỗi thực phẩm tự nhiên.'], againstIdeas: ['Chi phí phóng tàu quá đắt so với các vấn đề cấp bách như nghèo đói và thiếu nước.', 'Thí nghiệm trên động vật gây tranh cãi đạo đức khi đã có mô phỏng máy tính thay thế.'], collocs: ['scientific breakthrough', 'ecological interdependence', 'ethical oversight', 'spillover innovation', 'habitat conservation', 'cruelty-free alternatives'], thesis: 'Far from being wasteful extravagance, fundamental scientific inquiry consistently generates spillover technologies that protect both humanity and ecosystems.' },
    { kw: ['food', 'thực phẩm', 'agriculture', 'nông nghiệp', 'import', 'water', 'nước', 'energy'], topic: 'Food Security, Water & Energy', forIdeas: ['Nông nghiệp bền vững và nguồn cung nội địa giảm phát thải vận chuyển đường dài.', 'Đa dạng hóa năng lượng gió, mặt trời giúp ổn định an ninh năng lượng quốc gia.'], againstIdeas: ['Một số vùng khí hậu khắc nghiệt buộc phải nhập khẩu lương thực để đảm bảo dinh dưỡng quanh năm.', 'Mở rộng đất nông nghiệp không kiểm soát gây phá rừng và cạn kiệt nguồn nước ngầm.'], collocs: ['food miles', 'agricultural sustainability', 'energy security', 'resource scarcity', 'supply chain resilience', 'locally sourced produce'], thesis: 'Achieving long-term food and energy security calls for pairing local sustainable production with resilient, diversified international supply chains.' }
  ];

  const AI_SPEAK_BANK = [
    { part: 'Part 1', q: 'Do you work or are you a student? Tell me a little about your daily routine.', sample: 'Currently, I balance my daily responsibilities with focused IELTS study sessions every evening so I can steadily expand my academic vocabulary.' },
    { part: 'Part 1', q: 'What kind of places do you enjoy visiting when you want to unwind?', sample: 'Whenever I need to recharge, I gravitate toward quiet green parks or cozy local cafés where I can read without digital distractions.' },
    { part: 'Part 2', q: 'Describe a habit or skill that has noticeably improved your life. (How you started, challenges, and current benefits.)', sample: 'One transformative habit I recently built is spaced-repetition review. At first, staying consistent felt demanding, yet practicing twenty focused minutes daily made complex collocations stick effortlessly.' },
    { part: 'Part 3', q: 'How do you think artificial intelligence will change the way future generations learn languages?', sample: 'While AI tutors excel at instant feedback and adaptive drills, human mentors remain indispensable for cultural nuance and emotional motivation. Consequently, a blended approach looks most promising.' }
  ];

  function autoPolishEssay(rawText) {
    let p = String(rawText || '').trim();
    p = p.replace(/\b(although|even though|though)\b([^.?!]{1,120}),?\s*\bbut\b\s*/gi, '$1$2, ');
    p = p.replace(/\bbecause\b([^.?!]{1,120}),?\s*\bso\b\s*/gi, 'Because$1, ');
    p = p.replace(/\bin nowadays\b/gi, 'Nowadays');
    p = p.replace(/\bmany peoples\b/gi, 'many individuals');
    p = p.replace(/\bpeoples are\b/gi, 'people are');
    p = p.replace(/\bmore\s+(easier|better|worse|cheaper|bigger|higher|lower|faster|slower|stronger|weaker)\b/gi, '$1');
    p = p.replace(/\bi am not agree\b/gi, 'I disagree');
    p = p.replace(/\bi am agree\b/gi, 'I concur');
    p = p.replace(/\bdepend of\b/gi, 'rely on');
    p = p.replace(/\b(is|are|was|were)\s+depend\s+on\b/gi, 'depend on');
    p = p.replace(/\b(discuss|mention)\s+about\b/gi, '$1');
    p = p.replace(/\bemphasize\s+on\b/gi, 'emphasize');
    p = p.replace(/\b(affect)\s+(?:on|to)\b/gi, '$1');
    p = p.replace(/\bcan able to\b/gi, 'can');
    p = p.replace(/(^|[.!?]\s+)have\s+(many|a lot of|several|some)\b/gi, '$1There are $2');
    p = p.replace(/\baccording to me\b/gi, 'From my perspective');
    p = p.replace(/\bmore and more\b/gi, 'an increasing number of');
    p = p.replace(/\bmake a research\b/gi, 'conduct research');
    p = p.replace(/\bdo a mistake\b/gi, 'make a mistake');
    p = p.replace(/\bbig rain\b/gi, 'heavy rain');
    p = p.replace(/\b(informations|advices|equipments|furnitures|researches|evidences|feedbacks|traffics|knowledges)\b/gi, (m) => m.slice(0, -1));
    p = p.replace(/\bplay\s+(an?\s+(?:important|crucial|vital|key)\s+role)\s+of\b/gi, 'play $1 in');
    p = p.replace(/\bkids\b/gi, 'children');
    p = p.replace(/\bguys\b/gi, 'individuals');
    p = p.replace(/\bstuff\b/gi, 'matters');
    p = p.replace(/\ba lot of\b|\blots of\b/gi, 'numerous');
    p = p.replace(/\bpretty good\b/gi, 'remarkably beneficial');
    p = p.replace(/\bvery good\b/gi, 'highly beneficial');
    p = p.replace(/\bvery bad\b/gi, 'severely detrimental');
    p = p.replace(/\bvery important\b/gi, 'crucial');
    p = p.replace(/\bvery big\b/gi, 'substantial');
    const exp = { "don't": 'do not', "can't": 'cannot', "won't": 'will not', "isn't": 'is not', "aren't": 'are not', "doesn't": 'does not', "didn't": 'did not', "wouldn't": 'would not', "couldn't": 'could not', "shouldn't": 'should not', "it's": 'it is', "that's": 'that is', wanna: 'want to', gonna: 'going to' };
    Object.entries(exp).forEach(([k, v]) => { p = p.replace(new RegExp(`\\b${k}\\b`, 'gi'), v); });
    p = p.replace(/(?:^|([\s,(]))i(?=[\s,.!?])/g, '$1I');
    return p;
  }

  function detectEnglishText(str) {
    const words = String(str || '').trim().split(/\s+/).filter(Boolean);
    if (words.length < 4) return false;
    const ascii = words.filter(w => /^[a-zA-Z0-9',.!?;:-]+$/.test(w));
    return (ascii.length / words.length) >= 0.78;
  }

  function getActiveTabName() {
    const sec = Array.from(document.querySelectorAll('section[id^="tab-"]')).find(s => !s.classList.contains('hidden'));
    return sec ? sec.id.replace('tab-', '') : 'dashboard';
  }

  function getLiveContextInfo() {
    const tab = getActiveTabName();
    const fcWord = (document.getElementById('fcWord')?.textContent || '').trim();
    const writePrompt = (document.getElementById('writePromptText')?.textContent || '').trim();
    const writeVal = (document.getElementById('writeArea')?.value || '').trim();
    const st = loadJson(LS_STATE_KEY, {});
    const srs = st.srs || {};
    const now = Date.now();
    const learned = Object.keys(srs).length;
    const due = Object.values(srs).filter(r => r && Number(r.due) <= now).length;
    const streak = st.streak || 0;
    const xp = st.xp || 0;
    return { tab, fcWord, writePrompt, writeVal, learned, due, streak, xp };
  }

  function initAiTeacherV40() {
    const ctxBar = document.getElementById('v40TutorContextBar');
    const modal = document.getElementById('aiTutorModal');
    let persona = localStorage.getItem(LS_PERSONA_KEY) || 'examiner';
    if (!PERSONAS[persona]) persona = 'examiner';
    let speakActive = false;
    let speakIdx = 0;

    function renderCtxBar() {
      if (!ctxBar) return;
      const ctx = getLiveContextInfo();
      const tabLabel = {
        dashboard: 'Tổng quan', foundation: 'Nền tảng 0→3.5', vocab: `Từ vựng (${ctx.fcWord || 'SRS'})`,
        listening: 'Listening Studio', reading: 'Reading Lab', writing: 'Writing Lab',
        speaking: 'Speaking Coach', mocktest: 'Thi thử Mini-Test', coachv3: 'Master Coach V3',
        grammar: 'Ngữ pháp', mindset: 'Tư duy 8.0', planner: 'Kế hoạch 12 tuần'
      }[ctx.tab] || ctx.tab;

      ctxBar.innerHTML = `
        <div class="flex flex-wrap items-center gap-1.5 min-w-0">
          <span class="px-2 py-0.5 rounded-full bg-teal-700 text-white font-mono text-[10px] font-bold">📍 ${escHtml(tabLabel)}</span>
          <span class="text-[10px] font-mono text-muted">SRS: ${ctx.learned} học · ${ctx.due} đến hạn</span>
          <div class="inline-flex rounded-lg surface-muted p-0.5 gap-0.5 ml-1">
            ${Object.entries(PERSONAS).map(([k, p]) => `<button type="button" data-v40-persona="${k}" class="px-2 py-0.5 rounded text-[10px] font-bold transition ${persona === k ? 'bg-teal-700 text-white shadow-xs' : 'text-muted hover:text-inherit'}" title="${escHtml(p.tone)}">${escHtml(p.short)}</button>`).join('')}
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-1 text-[10px]">
          <button type="button" data-v40-act="grade-write" class="px-2 py-1 rounded-md surface-card border font-semibold hover:border-teal-600" style="border-color:var(--border-subtle)">📥 Chấm bài Writing đang gõ</button>
          <button type="button" data-v40-act="word" class="px-2 py-1 rounded-md surface-card border font-semibold hover:border-teal-600" style="border-color:var(--border-subtle)">🔤 Phân tích từ đang học</button>
          <button type="button" data-v40-act="srs" class="px-2 py-1 rounded-md surface-card border font-semibold hover:border-teal-600" style="border-color:var(--border-subtle)">🩺 Chẩn đoán SRS</button>
          <button type="button" data-v40-act="idea" class="px-2 py-1 rounded-md surface-card border font-semibold hover:border-teal-600" style="border-color:var(--border-subtle)">💡 Xin ý tưởng</button>
          <button type="button" data-v40-act="diff" class="px-2 py-1 rounded-md surface-card border font-semibold hover:border-teal-600" style="border-color:var(--border-subtle)">⚖️ Phân biệt từ</button>
        </div>
      `;

      ctxBar.querySelectorAll('[data-v40-persona]').forEach(btn => btn.onclick = () => {
        persona = btn.dataset.v40Persona;
        localStorage.setItem(LS_PERSONA_KEY, persona);
        renderCtxBar();
        safeToast(`Đã đổi phong cách Thầy AI: ${PERSONAS[persona].label}`, 'info');
      });

      ctxBar.querySelectorAll('[data-v40-act]').forEach(btn => btn.onclick = () => {
        const act = btn.dataset.v40Act;
        const ctxNow = getLiveContextInfo();
        const tabCorr = document.getElementById('tutorTabCorrect');
        const tabChat = document.getElementById('tutorTabChat');
        const essayInp = document.getElementById('tutorEssayInput');
        const chatInp = document.getElementById('tutorChatInput');
        const chatForm = document.getElementById('tutorChatForm');
        const submitChat = (text) => {
          if (tabChat) tabChat.click();
          if (chatInp && chatForm) {
            chatInp.value = text;
            if (typeof chatForm.requestSubmit === 'function') chatForm.requestSubmit();
            else chatForm.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
          }
        };
        if (act === 'grade-write') {
          if (tabCorr) tabCorr.click();
          if (ctxNow.writeVal.length >= 12) {
            if (essayInp) essayInp.value = ctxNow.writeVal;
            window.v40RunAiCorrection(ctxNow.writeVal);
          } else {
            safeToast('Khung Writing đang trống — em dán đoạn bài vào ô bên dưới để thầy chấm nhé!', 'warn');
            if (essayInp) essayInp.focus();
          }
        } else if (act === 'word') {
          submitChat(`Thầy đặt 3 câu nâng band cho từ ${ctxNow.fcWord || 'ubiquitous'}`);
        } else if (act === 'srs') {
          submitChat('Chẩn đoán SRS và tiến độ học của em');
        } else if (act === 'idea') {
          const topicSeed = ctxNow.writePrompt ? ctxNow.writePrompt.slice(0, 60) : 'environment';
          submitChat(`Xin ý tưởng và collocation chủ đề ${topicSeed}`);
        } else if (act === 'diff') {
          submitChat('Phân biệt affect và effect');
        }
      });
    }

    renderCtxBar();
    window.addEventListener('v40:tab-changed', renderCtxBar);
    if (modal && typeof MutationObserver !== 'undefined') {
      new MutationObserver(() => {
        if (!modal.classList.contains('hidden')) renderCtxBar();
      }).observe(modal, { attributes: true, attributeFilter: ['class'] });
    }

    // 1A. Full 24-trap Writing & Speaking Corrector
    window.v40RunAiCorrection = (rawText) => {
      const box = document.getElementById('tutorCorrectionResult');
      if (!box) return;
      const text = String(rawText || '').trim();
      if (text.length < 12) {
        box.innerHTML = `<div class="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/25 text-amber-800 dark:text-amber-200">Em hãy nhập ít nhất 1–2 câu tiếng Anh (từ 12 ký tự trở lên) để thầy chấm theo 4 tiêu chí nhé!</div>`;
        return;
      }
      const pMeta = PERSONAS[persona] || PERSONAS.examiner;
      const words = text.split(/\s+/).filter(Boolean);
      const wc = words.length;
      const sents = text.split(/[.!?]+/).map(x => x.trim()).filter(Boolean);
      const avgLen = sents.length ? Math.round(wc / sents.length) : wc;
      const low = text.toLowerCase();

      const errors = [];
      V40_TRAPS.forEach(t => {
        t.re.lastIndex = 0;
        const m = text.match(t.re);
        if (m && m.length) errors.push({ title: t.label, sample: m[0].trim(), fix: t.fix });
      });

      const weakMap = (typeof WEAK_WORDS !== 'undefined') ? WEAK_WORDS : { very: 'substantially', good: 'beneficial', bad: 'detrimental', big: 'substantial', important: 'crucial' };
      const foundWeak = Object.entries(weakMap).filter(([w]) => new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(low)).slice(0, 10);
      const conns = ['however', 'moreover', 'furthermore', 'therefore', 'consequently', 'nevertheless', 'although', 'despite', 'whereas', 'for instance', 'in conclusion', 'by contrast'];
      const usedConn = conns.filter(c => low.includes(c));
      const ttr = new Set(words.map(w => w.toLowerCase().replace(/[^a-z]/g, ''))).size / Math.max(1, wc);

      const off = pMeta.offset;
      const tr = roundHalfBand(Math.max(3.5, Math.min(8.5, (wc >= 250 ? 7.0 : wc >= 150 ? 6.5 : wc >= 50 ? 6.0 : 5.0) + off)));
      const cc = roundHalfBand(Math.max(3.5, Math.min(8.5, 5.0 + usedConn.length * 0.55 + (sents.length >= 3 ? 0.5 : 0) + off)));
      const lr = roundHalfBand(Math.max(3.5, Math.min(8.5, 5.5 + (ttr > 0.62 ? 1.0 : 0.4) - foundWeak.length * 0.22 + off)));
      const gra = roundHalfBand(Math.max(3.5, Math.min(8.5, 7.0 - errors.length * 0.48 + (avgLen >= 13 && avgLen <= 25 ? 0.5 : -0.3) + off)));
      const ov = roundHalfBand((tr + cc + lr + gra) / 4);
      const rewritten = autoPolishEssay(text);
      safeAddXp(15);

      const cheer = persona === 'gentle'
        ? '💚 Em đang tiến bộ rất tốt! Chỉ cần sửa từng lỗi đỏ bên dưới là bài mượt lên ngay.'
        : persona === 'strict'
          ? '🔥 Chế độ Hỏi Xoáy 8.5+: Em cần siết mạnh collocation học thuật, tránh tuyệt đối văn nói và bổ sung mệnh đề nhượng bộ/nhân–quả.'
          : '🧊 Nhận xét chuẩn Giám khảo: Ưu tiên xử lý dứt điểm nhóm lỗi ngữ pháp ảnh hưởng GRA trước khi nâng từ hiếm.';

      box.innerHTML = `
        <div class="p-3.5 rounded-xl bg-gradient-to-r from-[#0F4C4F] to-[#136063] text-white space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-[10px] uppercase tracking-wider text-teal-100/80 font-semibold">Thầy AI 4.0 · ${escHtml(pMeta.label)}</div>
              <div class="font-serif text-xl font-bold">Band ước lượng: ${ov.toFixed(1)}</div>
              <div class="text-[11px] text-teal-100/85">${wc} từ · ${sents.length} câu (TB ${avgLen} từ/câu) · TTR ${Math.round(ttr * 100)}% · ${usedConn.length} từ nối</div>
            </div>
            <div class="grid grid-cols-4 gap-1.5 text-center font-mono text-[11px]">
              <div class="px-2 py-1.5 rounded-lg bg-white/15"><div class="text-[9px] opacity-80">TR</div><div class="font-bold">${tr.toFixed(1)}</div></div>
              <div class="px-2 py-1.5 rounded-lg bg-white/15"><div class="text-[9px] opacity-80">CC</div><div class="font-bold">${cc.toFixed(1)}</div></div>
              <div class="px-2 py-1.5 rounded-lg bg-white/15"><div class="text-[9px] opacity-80">LR</div><div class="font-bold">${lr.toFixed(1)}</div></div>
              <div class="px-2 py-1.5 rounded-lg bg-white/15"><div class="text-[9px] opacity-80">GRA</div><div class="font-bold">${gra.toFixed(1)}</div></div>
            </div>
          </div>
          <div class="text-[11px] bg-white/10 rounded-lg px-2.5 py-1.5">${cheer}</div>
        </div>

        <div class="p-3.5 rounded-xl bg-emerald-50/75 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800 space-y-1.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <strong class="text-emerald-800 dark:text-emerald-200">✨ Bản Viết Lại Chuẩn Band 8.0 (Đã gọt lỗi &amp; nâng văn phong):</strong>
            <div class="flex gap-1">
              <button type="button" data-v40-say="${escHtml(rewritten.slice(0, 1000))}" class="px-2 py-0.5 rounded bg-emerald-700 text-white text-[10.5px] font-bold">🔊 Nghe bản Band 8.0</button>
              <button type="button" data-v40-copy="${escHtml(rewritten)}" class="px-2 py-0.5 rounded surface-card border text-[10.5px] font-semibold" style="border-color:var(--border-subtle)">📋 Chép bản sửa</button>
            </div>
          </div>
          <div class="font-serif text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">${escHtml(rewritten)}</div>
        </div>

        <div class="p-3.5 rounded-xl surface-muted space-y-2">
          <div class="font-bold text-rose-700 dark:text-rose-300">🩺 Rà quét 24 bẫy ngữ pháp &amp; văn phong người Việt (${errors.length})</div>
          ${errors.length ? errors.map(er => `<div class="p-2 rounded-lg surface-card border-l-4 border-rose-500 space-y-0.5"><div class="font-semibold">${escHtml(er.title)}: <code class="px-1 py-0.5 rounded bg-rose-100 dark:bg-rose-900/40 text-rose-800 dark:text-rose-200">${escHtml(er.sample)}</code></div><div class="text-muted">→ ${escHtml(er.fix)}</div></div>`).join('')
            : '<div class="text-emerald-700 dark:text-emerald-300 font-semibold">✅ Sạch bóng cả 24 bẫy kinh điển!</div>'}
        </div>

        <div class="p-3.5 rounded-xl surface-muted space-y-1.5">
          <div class="font-bold text-teal-800 dark:text-teal-200">⭐ Gợi ý nâng cấp từ sơ cấp (${foundWeak.length})</div>
          ${foundWeak.length ? `<div class="flex flex-wrap gap-1.5">${foundWeak.map(([w, s]) => `<span class="px-2 py-1 rounded surface-card border text-[11px]" style="border-color:var(--border-subtle)"><strong class="text-amber-700 dark:text-amber-300">${escHtml(w)}</strong> → <strong class="text-teal-700 dark:text-teal-300">${escHtml(s.split('/')[0].trim())}</strong> ${sayBtnHtml(s.split('/')[0].trim())}</span>`).join('')}</div>`
            : '<div class="text-muted">Không phát hiện từ yếu lặp lại — giữ vững độ chính xác collocation nhé!</div>'}
        </div>
      `;
    };

    // 1B. 6-Intent Context-Aware Chat Engine
    window.v40AnswerTutorChat = (query) => {
      const q = String(query || '').trim();
      const low = q.toLowerCase();
      const pMeta = PERSONAS[persona] || PERSONAS.examiner;

      // Intent 1: Multi-turn Socratic Speaking interview
      if (q === '__start_speaking_mock__' || low.includes('phỏng vấn speaking') || low.includes('luyện nói với thầy')) {
        speakActive = true;
        speakIdx = 0;
        const first = AI_SPEAK_BANK[0];
        return {
          html: `<strong>🎤 Phỏng vấn Speaking (${first.part} · ${escHtml(pMeta.label)}):</strong><br><em>"${escHtml(first.q)}"</em> ${sayBtnHtml(first.q)}<br><span class="text-muted">👉 Bấm 🎤 hoặc gõ 2–4 câu tiếng Anh, thầy sẽ chấm âm cuối, phát hiện lỗi &amp; hỏi xoáy tiếp theo!</span>`,
          speak: first.q
        };
      }
      if (speakActive && detectEnglishText(q)) {
        const cur = AI_SPEAK_BANK[speakIdx % AI_SPEAK_BANK.length];
        const wc = q.split(/\s+/).filter(Boolean).length;
        const errs = V40_TRAPS.filter(t => { t.re.lastIndex = 0; return t.re.test(q); }).map(t => t.label);
        const endings = (q.match(/\b[A-Za-z]{3,}(?:ed|s|t|k)\b/gi) || []).length;
        const kwMatch = (q.match(/\b[A-Za-z]{6,}\b/g) || [])[0] || '';
        const followUp = persona === 'strict' && kwMatch
          ? `Follow-up hỏi xoáy: <em>"You mentioned <strong>${escHtml(kwMatch)}</strong> — could you justify how that impacts society over the next decade?"</em>`
          : '';
        speakIdx = (speakIdx + 1) % AI_SPEAK_BANK.length;
        const next = AI_SPEAK_BANK[speakIdx];
        safeAddXp(15);
        return {
          html: `<strong>📊 Nhận xét ${escHtml(cur.part)} (${wc} từ · ${endings} từ có âm cuối -s/-ed/-t/-k):</strong><br>` +
            (errs.length ? `• ⚠️ Lỗi cần né: <strong>${escHtml(errs.slice(0, 3).join(', '))}</strong><br>` : `• ✅ Không dính lỗi ngữ pháp nghiêm trọng!<br>`) +
            `• ✨ Mẫu Band 8.0: <em>"${escHtml(cur.sample)}"</em> ${sayBtnHtml(cur.sample)}<br>` +
            (followUp ? `• 🔥 ${followUp}<br>` : '') +
            `<hr class="my-1.5 opacity-25"/><strong>Câu tiếp (${next.part}):</strong> <em>"${escHtml(next.q)}"</em> ${sayBtnHtml(next.q)}`,
          speak: next.q
        };
      }

      // Intent 2: Confusable Word Pairs (25 curated + dynamic BASE_VOCAB compare)
      const pairMatch = low.match(/(?:phân biệt|so sánh|khác nhau giữa)\s+([a-zA-Z-]+)\s+(?:và|với|vs\.?|and)\s+([a-zA-Z-]+)/i)
        || low.match(/^([a-zA-Z-]{2,20})\s+(?:vs\.?|versus|\/)\s+([a-zA-Z-]{2,20})$/i);
      if (pairMatch) {
        const w1 = pairMatch[1].toLowerCase();
        const w2 = pairMatch[2].toLowerCase();
        const hit = CONFUSABLE_PAIRS.find(p => p.keys.every(k => k.includes(w1) || k.includes(w2) || w1.includes(k) || w2.includes(k)) && (w1 !== w2));
        if (hit) {
          return {
            html: `<strong>⚖️ Phân biệt nhanh: ${escHtml(hit.title)}</strong> ${sayBtnHtml(w1, '🔊 ' + w1)} ${sayBtnHtml(w2, '🔊 ' + w2)}<br>${hit.body}<br><span class="text-muted">💡 Thử đặt 1 câu chứa cả 2 từ gửi ngay đây để thầy chấm nhé!</span>`,
            speak: `${w1}. ${w2}`
          };
        }
        const all = getVocabAll();
        const f1 = all.find(w => w.word.toLowerCase() === w1) || all.find(w => w.word.toLowerCase().includes(w1));
        const f2 = all.find(w => w.word.toLowerCase() === w2) || all.find(w => w.word.toLowerCase().includes(w2));
        if (f1 || f2) {
          const card = (x, raw) => x
            ? `• <strong>${escHtml(x.word)}</strong> (${escHtml(x.pos || 'word')}${x.gram ? ' · ' + escHtml(x.gram) : ''} · Band ${escHtml(x.band)}): ${escHtml(x.meaning)} ${sayBtnHtml(x.word)}<br>&nbsp;&nbsp;<em>Colloc:</em> ${escHtml(x.col || '—')}`
            : `• Chưa thấy "${escHtml(raw)}" trong kho 6.631 từ.`;
          return { html: `<strong>⚖️ So sánh từ vựng IELTS:</strong><br>${card(f1, w1)}<br>${card(f2, w2)}`, speak: `${f1?.word || w1}. ${f2?.word || w2}` };
        }
      }

      // Intent 5: Personal SRS & Study Diagnostic
      if (low.includes('chẩn đoán') || low.includes('srs') || low.includes('tiến độ') || low.includes('báo cáo học')) {
        const ctx = getLiveContextInfo();
        const st = loadJson(LS_STATE_KEY, {});
        const srs = Object.values(st.srs || {});
        const mastered = srs.filter(r => r && (Number(r.interval) >= 21 || Number(r.reps) >= 5)).length;
        const fragile = srs.filter(r => r && Number(r.reps || 0) <= 1).length;
        const advice = ctx.due > 0
          ? `Ưu tiên số 1 ngay lúc này: mở tab <strong>Từ vựng → Đến hạn ôn</strong> xử lý dứt điểm <strong>${ctx.due} thẻ</strong> ở Thời điểm Vàng!`
          : 'Tuyệt vời! Bạn đã sạch thẻ đến hạn. Hãy nạp thêm 10 từ mới hoặc luyện 1 đề Listening Gap-Fill / Writing 150 từ.';
        return {
          html: `<strong>🩺 Chẩn đoán học tập cá nhân (${escHtml(pMeta.short)}):</strong><br>` +
            `• Chuỗi học: <strong>${ctx.streak} ngày</strong> · XP: <strong>${ctx.xp}</strong><br>` +
            `• Tổng từ trong SRS: <strong>${ctx.learned}</strong> / 6.631 từ<br>` +
            `• Nhớ sâu (Cấp 5): <strong>${mastered}</strong> · Cần củng cố: <strong>${fragile}</strong> · Đến hạn ngay: <strong class="text-rose-600">${ctx.due}</strong><br>` +
            `• 🎯 <strong>Khuyến nghị:</strong> ${advice}`,
          speak: ''
        };
      }

      // Intent 4: 15-Topic IELTS Idea & Collocation Generator
      if (low.includes('ý tưởng') || low.includes('idea') || low.includes('collocation') || low.includes('chủ đề')) {
        const matched = IDEA_BANK.find(it => it.kw.some(k => low.includes(k))) || IDEA_BANK[Math.floor(Math.random() * IDEA_BANK.length)];
        return {
          html: `<strong>💡 Ý tưởng &amp; Collocation — ${escHtml(matched.topic)}:</strong><br>` +
            `• <strong>Ủng hộ (For):</strong> ${matched.forIdeas.map(escHtml).join(' ')}<br>` +
            `• <strong>Phản biện (Against):</strong> ${matched.againstIdeas.map(escHtml).join(' ')}<br>` +
            `• <strong>6 Collocation Band 8.0:</strong> ${matched.collocs.map(c => `<code>${escHtml(c)}</code> ${sayBtnHtml(c)}`).join(' · ')}<br>` +
            `• <strong>Thesis Statement mẫu:</strong> <em>"${escHtml(matched.thesis)}"</em> ${sayBtnHtml(matched.thesis)}`,
          speak: matched.thesis
        };
      }

      // Intent 3: Deep Word Lookup + 3-Band Sentence Ladder (5.5 → 7.0 → 8.5)
      const ladderMatch = low.match(/(?:đặt\s*3?\s*câu|nâng band|ví dụ|từ|nghĩa|tra)\s+(?:nâng band cho từ\s+|cho từ\s+)?([a-zA-Z' -]{2,28})/i)
        || (/^[a-zA-Z-]{2,22}$/.test(q) ? [null, q] : null);
      if (ladderMatch) {
        const target = ladderMatch[1].replace(/[?!.]+$/, '').trim().toLowerCase();
        const all = getVocabAll();
        const found = all.find(w => w.word.toLowerCase() === target) || all.find(w => w.word.toLowerCase().includes(target));
        if (found) {
          const w = found.word;
          const b55 = `Many people think that ${w} is very important in our daily life today.`;
          const b70 = `In contemporary society, ${w} plays a crucial role in shaping long-term progress (${found.col || w}).`;
          const b85 = found.ex || `Were policymakers to leverage ${w} more strategically, the resulting socioeconomic dividends would prove far more enduring.`;
          const regLbl = found.reg === 'spoken' ? '🗣️ Chỉ nên dùng Speaking' : found.reg === 'academic' ? '🎓 Academic Writing chuẩn' : '🌐 4 Kỹ năng';
          return {
            html: `<strong>🔤 Phân tích sâu: ${escHtml(w)}</strong> ${sayBtnHtml(w, '🔊 UK')} <span class="font-mono text-muted">${escHtml(found.ipa || '')}</span><br>` +
              `• <strong>Loại từ &amp; Ngữ pháp:</strong> <code>${escHtml(found.pos || 'n')}</code> · <code>${escHtml(found.gram || '—')}</code> · <strong>${regLbl}</strong> (Band ${escHtml(found.band)})<br>` +
              `• <strong>Nghĩa:</strong> ${escHtml(found.meaning)}` +
              (found.ant ? ` · <strong>Trái nghĩa:</strong> ${escHtml(found.ant)}` : '') +
              (found.family ? `<br>• <strong>Gia đình từ:</strong> ${escHtml(found.family)}` : '') +
              `<br><br><strong>🪜 Thang 3 câu nâng Band (5.5 → 7.0 → 8.5):</strong><br>` +
              `• <span class="font-mono text-[10px] font-bold">5.5:</span> <em>"${escHtml(b55)}"</em> ${sayBtnHtml(b55)}<br>` +
              `• <span class="font-mono text-[10px] font-bold text-sky-700 dark:text-sky-300">7.0:</span> <em>"${escHtml(b70)}"</em> ${sayBtnHtml(b70)}<br>` +
              `• <span class="font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">8.5:</span> <em>"${escHtml(b85)}"</em> ${sayBtnHtml(b85)}`,
            speak: `${w}. ${b85}`
          };
        }
      }

      // Intent 6: Any English sentence/paragraph pasted in chat → instant grammar surgery + Band 8.0 rewrite
      if (detectEnglishText(q)) {
        const errs = [];
        V40_TRAPS.forEach(t => {
          t.re.lastIndex = 0;
          const m = q.match(t.re);
          if (m && m.length) errs.push(`<strong>${escHtml(t.label)}</strong> (${escHtml(m[0])}) → ${escHtml(t.fix)}`);
        });
        const rewritten = autoPolishEssay(q);
        safeAddXp(10);
        return {
          html: `<strong>✍️ Thầy AI 4.0 đã phẫu thuật câu của em:</strong><br>` +
            (errs.length ? `• ❌ <strong>Lỗi bắt được (${errs.length}):</strong><br>${errs.map(x => '&nbsp;&nbsp;- ' + x).join('<br>')}<br>` : `• ✅ <strong>Không dính bẫy ngữ pháp kinh điển!</strong><br>`) +
            `• ✨ <strong>Bản gọt Band 8.0:</strong> <em>"${escHtml(rewritten)}"</em> ${sayBtnHtml(rewritten)}`,
          speak: rewritten
        };
      }

      // Fallback IELTS Q&A (keeps all original quick chips working)
      if (low.includes('tiêu chí') || low.includes('band 7') || low.includes('band 8') || low.includes('chấm điểm')) {
        return { html: `<strong>4 tiêu chí chấm chuẩn (25% mỗi tiêu chí):</strong><br>• <strong>Writing:</strong> TR/TA · CC · LR · GRA.<br>• <strong>Speaking:</strong> FC (120–155 WPM) · LR · GRA · PR (bật rõ âm cuối!).<br>• <strong>Mốc L/R Band 7.0:</strong> 30–31/40 (Nghe) và 30–32/40 (Đọc Academic).`, speak: '' };
      }
      if (low.includes('0') && (low.includes('7') || low.includes('lộ trình') || low.includes('mất gốc'))) {
        return { html: `<strong>Lộ trình chuẩn 0.0 → 7.0+:</strong><br>1. <strong>0→3.5:</strong> 44 âm IPA + nền tảng từ loại.<br>2. <strong>3.5→5.5:</strong> 20 thẻ SM-2/ngày + Dictation.<br>3. <strong>5.5→6.5:</strong> Word Family + Matching Headings + Task 1/2.<br>4. <strong>6.5→7.5+:</strong> Đề Cambridge 19–21 &amp; Phòng Nói Ảo mỗi ngày!`, speak: '' };
      }
      if (low.includes('t/f/ng') || low.includes('reading') || low.includes('đọc')) {
        return { html: `<strong>Mẹo vàng Reading T/F/NG:</strong><br>• <strong>TRUE:</strong> Paraphrase khớp ý 100%.<br>• <strong>FALSE:</strong> Trái ngược thông tin bài đọc (soi kỹ <em>only, all, never</em>).<br>• <strong>NOT GIVEN:</strong> Không suy diễn ngoài bài — dùng nút <strong>🔬 Tách S-V-O</strong> trong tab Reading!`, speak: '' };
      }
      return {
        html: `🎓 <strong>Thầy AI 4.0 (${escHtml(pMeta.label)}) sẵn sàng:</strong><br>• Gõ <em>"Phân biệt affect và effect"</em> để so sánh từ dễ nhầm.<br>• Gõ <em>"Đặt 3 câu nâng band cho từ sustainable"</em> để lấy thang 5.5→7.0→8.5.<br>• Gõ <em>"Xin ý tưởng chủ đề environment"</em> (15 chủ đề).<br>• Gõ <em>"Chẩn đoán SRS"</em> hoặc dán câu tiếng Anh bất kỳ để sửa ngay!`,
        speak: ''
      };
    };

    window.v40BuildGeminiPrompt = (userMsg) => {
      const ctx = getLiveContextInfo();
      const pMeta = PERSONAS[persona] || PERSONAS.examiner;
      return `Bạn là Thầy Giáo IELTS 8.0 người Việt (Phong cách: ${pMeta.label} — ${pMeta.tone}). Ngữ cảnh học viên: đang ở tab "${ctx.tab}", từ đang học "${ctx.fcWord}", SRS đã học ${ctx.learned} từ (${ctx.due} đến hạn), streak ${ctx.streak} ngày. Trả lời ngắn gọn, súc tích (≤150 từ), kèm ví dụ tiếng Anh chuẩn nếu phù hợp.\nHọc viên: ${userMsg}`;
    };
  }

  // =========================================================================
  // 2. MODULE: LISTENING COMPUTER-DELIVERED FORM & LECTURE NOTE GAP-FILL (8 Sets, 36 Blanks)
  // =========================================================================
  const LISTEN_GAP_SETS = [
    {
      id: 'lg1', part: 'Part 1', title: 'Community Sports Centre Membership', accent: 'en-GB',
      script: 'Receptionist: Good morning, Riverside Sports Centre. How can I help you? Caller: Hello, I would like to register for a gym pass starting in October. Receptionist: Great. Could I take your surname first? Caller: Sure, it is Henderson, H-E-N-D-E-R-S-O-N. Receptionist: Perfect. The off-peak membership costs thirty-five pounds per month, or wait—actually, since you are a student, it is twenty-nine pounds monthly with a refundable deposit of fifteen pounds. Caller: Nice! Does it include the swimming pool on Saturday mornings? Receptionist: Yes, lane swimming opens at seven thirty until nine forty-five. Please bring your student card on Tuesday.',
      noteTitle: 'Riverside Sports Centre — Registration Form',
      items: [
        { label: 'Member surname:', ans: ['henderson'], trap: 'Đánh vần từng chữ cái H-E-N-D-E-R-S-O-N.' },
        { label: 'Monthly student fee (£):', ans: ['29', 'twenty-nine'], trap: 'Bẫy đổi giá: nghe "thirty-five pounds" trước rồi sửa lại thành "twenty-nine pounds"!' },
        { label: 'Refundable deposit (£):', ans: ['15', 'fifteen'], trap: 'Nghe kỹ số tiền đặt cọc cuối câu.' },
        { label: 'Pool opening time (Saturday):', ans: ['7:30', '7.30', 'seven thirty'], trap: 'Bẫy hai mốc giờ: mở lúc 7:30, đóng lúc 9:45.' }
      ]
    },
    {
      id: 'lg2', part: 'Part 1', title: 'Eco Bike Rental Booking', accent: 'en-AU',
      script: 'Agent: Thanks for calling Harbour Bike Hire. Are you booking for this weekend? Tourist: Yes, two electric bicycles for Sunday the fourteenth of May. Agent: Let me check availability. Pickup is normally at the West Pier, though this Sunday it moves temporarily to the Ferry Terminal because of the marathon. Tourist: Good thing you told me! How much is the daily rate? Agent: It is forty-two dollars per bike, including helmets and locks. Oh, and please note the emergency hotline is zero-four-eight-one, double-three-nine, two-one-zero.',
      noteTitle: 'Harbour Bike Hire — Booking Confirmation',
      items: [
        { label: 'Type of bike requested:', ans: ['electric', 'electric bicycles', 'electric bikes'], trap: 'Cẩn thận số nhiều "bicycles" nếu ghi 2 từ.' },
        { label: 'Booking date:', ans: ['14 may', '14th may', 'fourteenth of may', '14'], trap: 'Viết rõ ngày tháng (14 May).' },
        { label: 'Temporary pickup point:', ans: ['ferry terminal'], trap: 'Bẫy địa điểm: bình thường là "West Pier" nhưng Chủ nhật chuyển sang "Ferry Terminal"!' },
        { label: 'Daily rate per bike ($):', ans: ['42', 'forty-two'], trap: 'Nghe kỹ giá theo mỗi chiếc.' }
      ]
    },
    {
      id: 'lg3', part: 'Part 1', title: 'Apartment Maintenance Call', accent: 'en-GB',
      script: 'Manager: Northgate Lettings, speaking. Tenant: Hi, I am calling from flat six B on Oakwood Avenue. The heating boiler stopped working last night. Manager: Sorry to hear that. Has the pressure dial dropped below one? Tenant: Yes, it is showing zero point five. Manager: Okay, I can send an engineer on Wednesday between two and four in the afternoon. If you need the door entry code updated, use seven-four-nine-two. Tenant: Could you send a text beforehand? My new number ends in six-eight-one.',
      noteTitle: 'Maintenance Ticket — Northgate Lettings',
      items: [
        { label: 'Street name:', ans: ['oakwood', 'oakwood avenue'], trap: 'Nghe chính xác tên đường "Oakwood".' },
        { label: 'Broken appliance:', ans: ['boiler', 'heating boiler'], trap: 'Thiết bị hỏng là "boiler" (nồi hơi sưởi).' },
        { label: 'Current pressure reading:', ans: ['0.5', 'zero point five'], trap: 'Bẫy con số: "one" là ngưỡng chuẩn, thực tế là "0.5"!' },
        { label: 'Door entry code:', ans: ['7492'], trap: 'Ghi liền 4 chữ số 7492.' },
        { label: 'Last 3 digits of phone:', ans: ['681'], trap: 'Đừng nhầm với mã cửa!' }
      ]
    },
    {
      id: 'lg4', part: 'Part 1', title: 'Evening Pottery Workshop Enquiry', accent: 'en-US',
      script: 'Clerk: Clay Studio, good afternoon. Caller: Hello, I saw your poster about beginner pottery classes. Clerk: Our next eight-week course begins on March twenty-second. Classes run every Thursday from six fifteen to eight forty-five pm. Caller: What about materials? Clerk: Clay and firing are covered by the ninety-five dollar materials fee, which is separate from tuition. Oh, and remember to bring an old apron because glaze stains clothing easily. The studio entrance is directly behind the public library.',
      noteTitle: 'Pottery Workshop — Quick Notes',
      items: [
        { label: 'Course duration (weeks):', ans: ['8', 'eight'], trap: 'Chú ý chỉ điền số.' },
        { label: 'Class day:', ans: ['thursday'], trap: 'Viết đúng chính tả ngày trong tuần.' },
        { label: 'Materials fee ($):', ans: ['95', 'ninety-five'], trap: 'Phí vật liệu tách riêng khỏi học phí.' },
        { label: 'Item to bring:', ans: ['apron', 'old apron'], trap: 'Từ vựng đời sống thường gặp Part 1: "apron" (tạp dề).' },
        { label: 'Studio location: behind the', ans: ['library', 'public library'], trap: 'Nghe danh từ chỉ nơi chốn cuối câu.' }
      ]
    },
    {
      id: 'lg5', part: 'Part 4', title: 'Urban Heat Islands (Lecture)', accent: 'en-GB',
      script: 'Today we examine the urban heat island effect, where metropolitan areas remain noticeably warmer than surrounding countryside. Dark asphalt roads and concrete roofs absorb solar radiation throughout the day and release trapped heat slowly after sunset. In dense Asian cities, night-time temperature differences can exceed four degrees Celsius. Fortunately, urban planners use two cost-effective countermeasures: painting rooftops white to boost surface reflectivity, and expanding shaded parks which cool neighborhoods through natural evaporation.',
      noteTitle: 'Lecture Notes: Mitigating Urban Heat Islands',
      items: [
        { label: 'Heat-absorbing road material:', ans: ['asphalt'], trap: 'Thuật ngữ Part 4: "asphalt" (nhựa đường).' },
        { label: 'Max night-time temp gap (°C):', ans: ['4', 'four'], trap: 'Chú ý "night-time", đơn vị °C đã in sẵn.' },
        { label: 'Colour used on cool roofs:', ans: ['white'], trap: 'Sơn mái trắng để tăng phản xạ.' },
        { label: 'Cooling process from parks:', ans: ['evaporation'], trap: 'Danh từ khoa học cuối bài: "evaporation" (bốc hơi).' }
      ]
    },
    {
      id: 'lg6', part: 'Part 4', title: 'Microplastics in Marine Ecosystems', accent: 'en-AU',
      script: 'Marine biologists now classify plastic particles smaller than five millimetres as microplastics. While many assume packaging bottles are the main culprit, recent sampling shows synthetic textiles—released during ordinary washing cycles—account for nearly thirty-five percent of coastal fibre debris. These tiny fragments enter the food chain when swallowed by plankton and gradually accumulate in larger fish species. Engineers are therefore piloting specialized filters fitted directly inside domestic washing machines to trap fibres before wastewater enters rivers.',
      noteTitle: 'Lecture Notes: Sources & Control of Microplastics',
      items: [
        { label: 'Size limit of microplastics (mm):', ans: ['5', 'five'], trap: 'Nghe "smaller than five millimetres".' },
        { label: 'Share from synthetic textiles (%):', ans: ['35', 'thirty-five'], trap: 'Bẫy nguyên nhân: chai nhựa được nhắc trước nhưng sợi vải mới chiếm 35%!' },
        { label: 'Tiny organism ingesting debris:', ans: ['plankton'], trap: 'Sinh vật phù du: "plankton".' },
        { label: 'New device inside washing machines:', ans: ['filters', 'specialized filters'], trap: 'Giữ đúng dạng số nhiều "filters".' }
      ]
    },
    {
      id: 'lg7', part: 'Part 4', title: 'Sleep Architecture & Memory Consolidation', accent: 'en-US',
      script: 'Neuroscience confirms that sleep is far from passive rest; it actively stabilizes long-term memory. During the deep non-REM phase, the brain replays newly learned facts and transfers them from temporary storage in the hippocampus to permanent networks in the cortex. Students who sleep fewer than six hours before an exam experience measurable drops in recall accuracy and problem-solving speed. Crucially, even a twenty-minute afternoon nap can partially restore alertness without disrupting overnight recovery.',
      noteTitle: 'Lecture Notes: Sleep & Academic Performance',
      items: [
        { label: 'Temporary brain memory hub:', ans: ['hippocampus'], trap: 'Từ vựng học thuật Part 4: "hippocampus" (hồi hải mã).' },
        { label: 'Permanent storage region:', ans: ['cortex'], trap: 'Vùng vỏ não: "cortex".' },
        { label: 'Minimum healthy pre-exam hours:', ans: ['6', 'six'], trap: 'Nghe "fewer than six hours".' },
        { label: 'Ideal short nap duration (min):', ans: ['20', 'twenty'], trap: 'Đừng nhầm với thời lượng ngủ ban đêm.' },
        { label: 'Quality restored by short nap:', ans: ['alertness'], trap: 'Danh từ: "alertness" (sự tỉnh táo).' }
      ]
    },
    {
      id: 'lg8', part: 'Part 4', title: 'Geothermal Micro-Grids in Nordic Cities', accent: 'en-GB',
      script: 'To cut reliance on imported gas, several Nordic municipalities are drilling deep geothermal micro-grids beneath residential districts. Unlike solar or wind power, which fluctuate with weather, underground thermal energy supplies constant baseload heating year-round. Initial drilling expenses remain substantial, yet operating bills fall by roughly sixty percent over a twenty-year cycle. Moreover, sharing a single borehole network among apartment blocks dramatically lowers maintenance costs compared to installing individual heat pumps.',
      noteTitle: 'Lecture Notes: District Geothermal Systems',
      items: [
        { label: 'Fuel source replaced:', ans: ['gas', 'imported gas'], trap: 'Nhiên liệu nhập khẩu được thay thế.' },
        { label: 'Advantage over solar/wind: constant', ans: ['baseload', 'heating', 'baseload heating'], trap: 'Không dao động theo thời tiết.' },
        { label: 'Operating bill reduction (%):', ans: ['60', 'sixty'], trap: 'Phân biệt 60% (giảm chi phí) và 20 (chu kỳ năm).' },
        { label: 'Benefit of shared borehole network:', ans: ['maintenance', 'maintenance costs'], trap: 'Hạ chi phí bảo trì ("maintenance").' }
      ]
    }
  ];

  function initListeningGapFillSimulator() {
    const host = document.getElementById('v40ListeningGapFill');
    if (!host) return;
    let idx = 0;
    let accentOverride = '';
    let done = loadJson(LS_LISTEN_GF_DONE, {});

    function norm(s) {
      return String(s || '').trim().toLowerCase().replace(/[.,!?;:'"]/g, '').replace(/\s+/g, ' ');
    }

    function render() {
      const s = LISTEN_GAP_SETS[idx % LISTEN_GAP_SETS.length];
      const useAcc = accentOverride || s.accent;
      const doneCnt = Object.keys(done).length;

      host.innerHTML = `
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-2">
          <div>
            <span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-sky-100 text-sky-900 dark:bg-sky-900/50 dark:text-sky-200">COMPUTER-DELIVERED LISTENING v40 · ${escHtml(s.part)}</span>
            <h3 class="font-serif text-lg font-bold mt-1">🎧 Phòng Nghe Điền Từ Thi Thật (${doneCnt}/${LISTEN_GAP_SETS.length} đề hoàn thành)</h3>
            <p class="text-xs text-muted">Nghe full kịch bản có <strong>bẫy đổi ý / số liệu / đánh vần</strong> và gõ chính xác đáp án (chấm chặt chính tả &amp; -s).</p>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <select id="v40LgSet" aria-label="Chọn đề nghe điền từ" class="px-2.5 py-1.5 rounded-lg surface-muted border text-xs font-semibold" style="border-color:var(--border-subtle)">
              ${LISTEN_GAP_SETS.map((it, i) => `<option value="${i}" ${i === idx ? 'selected' : ''}>${done[it.id] ? '✓ ' : ''}${escHtml(it.part)} · ${escHtml(it.title)}</option>`).join('')}
            </select>
            <select id="v40LgAcc" aria-label="Chọn giọng đọc" class="px-2 py-1.5 rounded-lg surface-muted border text-xs font-mono" style="border-color:var(--border-subtle)">
              <option value="en-GB" ${useAcc === 'en-GB' ? 'selected' : ''}>UK</option>
              <option value="en-AU" ${useAcc === 'en-AU' ? 'selected' : ''}>AU</option>
              <option value="en-US" ${useAcc === 'en-US' ? 'selected' : ''}>US</option>
            </select>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button type="button" id="v40LgPlay" class="px-3.5 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold">▶ Nghe full bài (0.95x)</button>
          <button type="button" id="v40LgSlow" class="px-3 py-2 rounded-lg surface-muted text-xs font-semibold">🐢 Nghe chậm (0.8x)</button>
          <button type="button" id="v40LgCheck" class="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">✓ Chấm điểm (+15 XP)</button>
          <button type="button" id="v40LgShowScript" class="ml-auto px-2.5 py-2 rounded-lg surface-muted text-[11px] font-semibold">📜 Xem Transcript</button>
        </div>

        <div class="p-4 rounded-xl surface-muted border space-y-2.5" style="border-color:var(--border-subtle)">
          <div class="font-mono text-xs font-extrabold uppercase tracking-wide text-sky-800 dark:text-sky-200 border-b pb-1.5" style="border-color:var(--border-subtle)">📝 ${escHtml(s.noteTitle)}</div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            ${s.items.map((it, qi) => `
              <div class="space-y-1">
                <label class="text-xs font-semibold flex items-center gap-1.5">
                  <span class="w-5 h-5 rounded-full bg-sky-700 text-white font-mono text-[10px] font-bold inline-flex items-center justify-center shrink-0">${qi + 1}</span>
                  <span>${escHtml(it.label)}</span>
                </label>
                <input type="text" data-lg-in="${qi}" autocomplete="off" placeholder="Gõ đáp án..." class="v40-gf-input w-full px-3 py-1.5 rounded-lg surface-card border font-mono text-xs" style="border-color:var(--border-subtle)" />
                <div data-lg-fb="${qi}" class="hidden text-[10.5px] leading-snug"></div>
              </div>`).join('')}
          </div>
          <div id="v40LgSummary" class="hidden pt-2 border-t text-xs font-bold" style="border-color:var(--border-subtle)"></div>
        </div>

        <div id="v40LgScriptBox" class="hidden p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs font-serif leading-relaxed">${escHtml(s.script)}</div>
      `;

      host.querySelector('#v40LgSet').onchange = (e) => { idx = Number(e.target.value); accentOverride = ''; render(); };
      host.querySelector('#v40LgAcc').onchange = (e) => { accentOverride = e.target.value; };
      host.querySelector('#v40LgPlay').onclick = () => safeSpeak(s.script, host.querySelector('#v40LgAcc').value, 0.95);
      host.querySelector('#v40LgSlow').onclick = () => safeSpeak(s.script, host.querySelector('#v40LgAcc').value, 0.8);
      host.querySelector('#v40LgShowScript').onclick = () => host.querySelector('#v40LgScriptBox').classList.toggle('hidden');
      host.querySelector('#v40LgCheck').onclick = () => {
        let okCnt = 0;
        s.items.forEach((it, qi) => {
          const inp = host.querySelector(`[data-lg-in="${qi}"]`);
          const fb = host.querySelector(`[data-lg-fb="${qi}"]`);
          const val = norm(inp?.value || '');
          const isOk = it.ans.some(a => norm(a) === val);
          if (isOk) okCnt++;
          if (inp) {
            inp.classList.remove('v40-gf-ok', 'v40-gf-bad');
            inp.classList.add(isOk ? 'v40-gf-ok' : 'v40-gf-bad');
          }
          if (fb) {
            fb.classList.remove('hidden');
            fb.className = `text-[10.5px] leading-snug ${isOk ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`;
            fb.innerHTML = isOk ? `✓ Chuẩn! <em>(${escHtml(it.trap)})</em>` : `✗ Đáp án: <strong>${escHtml(it.ans[0])}</strong> — Bẫy: ${escHtml(it.trap)}`;
          }
        });
        const sumEl = host.querySelector('#v40LgSummary');
        if (sumEl) {
          sumEl.classList.remove('hidden');
          sumEl.textContent = `Kết quả: ${okCnt}/${s.items.length} câu chính xác${okCnt === s.items.length ? ' — Xuất sắc! (+15 XP)' : ' — Xem lại bẫy màu đỏ & bấm Nghe chậm 0.8x nhé!'}`;
        }
        if (okCnt >= Math.ceil(s.items.length * 0.75) && !done[s.id]) {
          done[s.id] = 1;
          saveJson(LS_LISTEN_GF_DONE, done);
          safeAddXp(15);
          safeToast(`Hoàn thành đề Nghe điền từ (${okCnt}/${s.items.length}) +15 XP!`, 'success');
        }
      };
    }

    render();
  }

  // =========================================================================
  // 3. MODULE: READING S-V-O SIMPLIFIER + 4-PASSAGE EXAM PACK (Headings & Summary)
  // =========================================================================
  const READ_EXAM_PACK = [
    {
      id: 'rp1', title: 'Vertical Farming & Urban Food Resilience',
      headingsPool: ['i. Economic obstacles facing early indoor farms', 'ii. How stacked crops drastically cut water waste', 'iii. Traditional soil erosion in tropical regions', 'iv. Policy incentives accelerating city agriculture', 'v. Consumer scepticism toward lab-grown meat', 'vi. Using LED spectrums to replace sunlight'],
      paras: [
        { k: 'A', txt: 'In conventional fields, up to seventy percent of irrigation water evaporates or drains beyond root zones. By contrast, closed-loop hydroponic towers recycle almost ninety-five percent of moisture through misty root chambers, turning arid rooftops into productive harvests.', ans: 'ii. How stacked crops drastically cut water waste', why: 'Từ khóa chủ đạo: "seventy percent... drains" vs "recycle almost ninety-five percent of moisture" → cắt giảm thất thoát nước.' },
        { k: 'B', txt: 'Without direct sky exposure, indoor growers rely on tuned LED arrays emitting mostly red and blue wavelengths. Because plants absorb these bands most efficiently, engineers can tailor flavour profiles and double annual leaf-green cycles.', ans: 'vi. Using LED spectrums to replace sunlight', why: 'Giải thích cách đèn LED bước sóng đỏ/xanh thay thế ánh sáng mặt trời tự nhiên.' },
        { k: 'C', txt: 'Despite soaring yields per square metre, profitability remains elusive for staple grains. Sky-high real-estate rents combined with electricity bills restrict commercial towers largely to high-margin herbs and salad greens.', ans: 'i. Economic obstacles facing early indoor farms', why: 'Nêu rõ rào cản tài chính: tiền thuê đất + hóa đơn điện ("profitability remains elusive").' },
        { k: 'D', txt: 'Recognizing strategic food security risks, several municipal governments now offer tax rebates and low-interest green loans to developers who integrate edible greenhouse floors into new residential blocks.', ans: 'iv. Policy incentives accelerating city agriculture', why: 'Chính quyền ưu đãi thuế ("tax rebates") và vay xanh để thúc đẩy nông nghiệp đô thị.' }
      ],
      summary: 'Closed-loop vertical farms recycle up to ___ % of irrigation water while using tuned ___ lighting to boost crop cycles. However, high electricity costs currently limit commercial growing mostly to herbs and leafy greens.',
      blanks: [{ ans: ['95', 'ninety-five'], label: 'Trống 1 (% nước tái chế)' }, { ans: ['led', 'tuned led'], label: 'Trống 2 (loại ánh sáng)' }]
    },
    {
      id: 'rp2', title: 'Bilingual Brains & Cognitive Reserve',
      headingsPool: ['i. Early confusion myths disproved by modern scans', 'ii. The hidden economic cost of foreign-language exams', 'iii. Constant language switching as mental exercise', 'iv. Delaying age-related memory decline', 'v. Why adult learners outperform infants in grammar', 'vi. Workplace mobility advantages in global firms'],
      paras: [
        { k: 'A', txt: 'Decades ago, educators feared that raising children with two languages would divide mental resources and slow speech. Neuroimaging has decisively overturned this notion, showing that bilingual toddlers build parallel vocabulary networks rapidly and reach identical communication milestones.', ans: 'i. Early confusion myths disproved by modern scans', why: 'Cụm "feared... Neuroimaging has decisively overturned this notion" = bác bỏ quan niệm sai cũ.' },
        { k: 'B', txt: 'When a bilingual speaker chooses a word, both language systems activate simultaneously. Suppressing the unused language forces the prefrontal cortex to execute micro-decisions constantly, strengthening overall attention control.', ans: 'iii. Constant language switching as mental exercise', why: 'Miêu tả quá trình não liên tục ức chế ngôn ngữ còn lại như bài tập rèn luyện tập trung.' },
        { k: 'C', txt: 'Longitudinal hospital records across Canada and India indicate that lifelong bilingual patients exhibit early dementia symptoms roughly four to five years later than monolingual peers with matching lifestyles.', ans: 'iv. Delaying age-related memory decline', why: 'Số liệu bệnh viện chứng minh làm chậm triệu chứng sa sút trí tuệ 4–5 năm.' },
        { k: 'D', txt: 'Multinational employers increasingly prize bilingual staff not merely for translation duties, but for heightened cross-cultural negotiation instincts and smoother relocation across regional offices.', ans: 'vi. Workplace mobility advantages in global firms', why: 'Nêu lợi thế làm việc và luân chuyển tại các công ty đa quốc gia.' }
      ],
      summary: 'Switching between two active language systems trains the prefrontal ___ , helping bilingual adults delay early dementia symptoms by approximately ___ to five years.',
      blanks: [{ ans: ['cortex'], label: 'Trống 1 (vùng não)' }, { ans: ['4', 'four'], label: 'Trống 2 (số năm)' }]
    },
    {
      id: 'rp3', title: 'The Four-Day Workweek Trials',
      headingsPool: ['i. Measurable gains in staff retention and well-being', 'ii. Historical shifts from six-day factory schedules', 'iii. Redesigning meetings to preserve output', 'iv. Sector-specific limits in emergency healthcare', 'v. Consumer backlash against weekend store closures', 'vi. International government mandates planned for 2030'],
      paras: [
        { k: 'A', txt: 'Companies adopting a 100-80-100 trial—full pay for eighty percent of hours—rarely succeed simply by squeezing workloads into fewer days. Instead, managers abolish recurring status meetings, automate routine reports, and safeguard deep-focus mornings.', ans: 'iii. Redesigning meetings to preserve output', why: 'Giải thích cách tái cấu trúc cuộc họp và tự động hóa để giữ nguyên năng suất.' },
        { k: 'B', txt: 'Post-trial surveys across sixty British firms revealed a fifty-seven percent fall in staff resignations alongside dramatic reductions in self-reported burnout, saving employers substantial recruitment expenses.', ans: 'i. Measurable gains in staff retention and well-being', why: 'Số liệu giảm 57% nghỉ việc và giảm kiệt sức ("retention and well-being").' },
        { k: 'C', txt: 'Yet universal adoption remains impractical for round-the-clock services such as intensive-care hospitals and air-traffic control, where cutting individual shifts demands hiring costly replacement rosters.', ans: 'iv. Sector-specific limits in emergency healthcare', why: 'Chỉ ra giới hạn với các ngành trực 24/7 như bệnh viện.' },
        { k: 'D', txt: 'Interestingly, historians note that fears over economic collapse also greeted the early twentieth-century transition from a standard six-day industrial week to today’s two-day weekend.', ans: 'ii. Historical shifts from six-day factory schedules', why: 'Liên hệ lịch sử thế kỷ 20 từ tuần làm 6 ngày sang nghỉ cuối tuần 2 ngày.' }
      ],
      summary: 'British firms piloting a shorter week cut employee resignations by ___ percent, though 24/7 services such as intensive-care ___ face higher staffing costs.',
      blanks: [{ ans: ['57', 'fifty-seven'], label: 'Trống 1 (% giảm nghỉ việc)' }, { ans: ['hospitals'], label: 'Trống 2 (ngành trực 24/7)' }]
    },
    {
      id: 'rp4', title: 'Rewilding Coastal Mangroves',
      headingsPool: ['i. Natural barriers against extreme storm surges', 'ii. Tourist resistance to muddy coastal reserves', 'iii. Unmatched carbon-locking capacity in wet soils', 'iv. Replacing concrete seawalls with living ecosystems', 'v. Community fishing livelihoods revived by nurseries', 'vi. Genetic modification of cold-tolerant mangrove roots'],
      paras: [
        { k: 'A', txt: 'Tangled mangrove root lattices disperse approaching wave energy dramatically before water hits inhabited shorelines. Empirical measurements confirm that a hundred-metre belt of dense trees can shrink cyclone wave heights by more than sixty percent.', ans: 'i. Natural barriers against extreme storm surges', why: 'Rễ rừng ngập mặn giảm hơn 60% chiều cao sóng bão.' },
        { k: 'B', txt: 'Beyond flood protection, oxygen-poor coastal mud slows organic decomposition dramatically. As a result, mature mangrove forests lock away up to four times more carbon per hectare than inland tropical rainforests.', ans: 'iii. Unmatched carbon-locking capacity in wet soils', why: 'Đất bùn ngập mặn lưu giữ lượng carbon gấp 4 lần rừng mưa nhiệt đới.' },
        { k: 'C', txt: 'Local fishers who once feared lost access soon championed restoration once sheltered root zones began acting as safe nurseries for juvenile shrimp and crabs, doubling seasonal coastal catches.', ans: 'v. Community fishing livelihoods revived by nurseries', why: 'Rừng làm vườn ươm tôm cua giúp ngư dân tăng gấp đôi sản lượng.' },
        { k: 'D', txt: 'Rather than pouring millions into rigid concrete seawalls that crack under rising tides, several delta cities now fund hybrid projects combining low earthen levees with self-repairing mangrove buffers.', ans: 'iv. Replacing concrete seawalls with living ecosystems', why: 'So sánh đê bê tông cứng với giải pháp sinh thái tự phục hồi.' }
      ],
      summary: 'A 100-metre belt of dense mangroves can shrink cyclone wave height by over ___ percent and store up to ___ times more carbon per hectare than tropical rainforests.',
      blanks: [{ ans: ['60', 'sixty'], label: 'Trống 1 (% giảm sóng)' }, { ans: ['4', 'four'], label: 'Trống 2 (gấp mấy lần carbon)' }]
    }
  ];

  function initReadingSvoSimplifierAndExamPack() {
    const simplifyBtn = document.getElementById('v40ReadSimplifyBtn');
    const inspector = document.getElementById('v40ReadSvoInspector');
    const passage = document.getElementById('readPassage');
    const packHost = document.getElementById('v40ReadingExamPack');
    let svoOn = false;

    if (simplifyBtn && passage && inspector) {
      simplifyBtn.onclick = () => {
        svoOn = !svoOn;
        passage.classList.toggle('v40-svo-on', svoOn);
        simplifyBtn.className = svoOn
          ? 'px-2.5 py-1 rounded-md bg-teal-700 text-white font-bold shadow-sm'
          : 'px-2.5 py-1 rounded-md bg-teal-50 text-teal-800 border border-teal-200 dark:bg-teal-900/40 dark:text-teal-200 dark:border-teal-700 font-semibold hover:opacity-90';
        if (svoOn) {
          inspector.classList.remove('hidden');
          inspector.innerHTML = '🔬 <strong>Chế độ Tách S–V–O (DOL Linearthinking) đã bật!</strong> Hãy chạm trực tiếp vào <em>bất kỳ câu nào</em> trong bài đọc bên dưới để tách khung ý chính vs mệnh đề phụ + từ vựng khớp kho 6.631 từ.';
        } else {
          inspector.classList.add('hidden');
        }
      };

      passage.addEventListener('click', (e) => {
        if (!svoOn) return;
        const pEl = e.target && e.target.closest && e.target.closest('p, div');
        if (!pEl || pEl === passage) return;
        const fullTxt = (pEl.textContent || '').trim();
        if (fullTxt.length < 15) return;
        // Split into sentences and pick the one closest to click selection or first meaty sentence
        const sents = fullTxt.match(/[^.!?]+[.!?]*/g) || [fullTxt];
        let picked = sents[0].trim();
        const sel = window.getSelection && window.getSelection();
        if (sel && sel.anchorNode && sel.anchorNode.textContent) {
          const hit = sents.find(s => s.includes(sel.anchorNode.textContent.slice(0, 12)));
          if (hit) picked = hit.trim();
        }
        // Heuristic DOL S-V-O Simplifier: separate intro modifiers/relative clauses from core
        const relMatch = picked.match(/\b(which|who|whose|where|that|although|while|whereas|because)\b[^,;.]*/gi) || [];
        let core = picked;
        relMatch.forEach(rm => { core = core.replace(rm, ' […] '); });
        core = core.replace(/\s+/g, ' ').trim();
        const tokens = (picked.toLowerCase().match(/[a-z]{5,}/g) || []);
        const uniq = [...new Set(tokens)];
        const vocab = getVocabAll();
        const kwHits = [];
        for (const t of uniq) {
          if (kwHits.length >= 4) break;
          const m = vocab.find(v => v.word.toLowerCase() === t);
          if (m) kwHits.push(m);
        }
        inspector.classList.remove('hidden');
        inspector.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2">
            <strong class="text-teal-800 dark:text-teal-200">🔬 Giải phẫu S–V–O (DOL Linearthinking)</strong>
            ${sayBtnHtml(picked, '🔊 Nghe câu gốc')}
          </div>
          <div><span class="font-mono text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">Khung ý chính (Core):</span> <span class="font-serif font-semibold">${escHtml(core)}</span></div>
          ${relMatch.length ? `<div><span class="font-mono text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">Phần bổ nghĩa/mệnh đề phụ (tạm bỏ qua khi đọc lướt):</span> ${relMatch.map(r => `<code class="px-1.5 py-0.5 rounded bg-amber-100/80 dark:bg-amber-900/40">${escHtml(r.trim())}</code>`).join(' ')}</div>` : `<div class="text-muted">Câu đơn trực diện — đọc trọn cụm S–V–O!</div>`}
          ${kwHits.length ? `<div class="flex flex-wrap items-center gap-1.5 pt-1"><span class="font-mono text-[10px] font-bold uppercase text-indigo-700 dark:text-indigo-300">Từ vựng trong câu:</span>${kwHits.map(k => `<span class="px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/40 border border-indigo-200/70 dark:border-indigo-700/60"><strong>${escHtml(k.word)}</strong> <code class="text-[9.5px]">${escHtml(k.pos || '')} ${escHtml(k.gram || '')}</code> — ${escHtml(k.meaning)} ${sayBtnHtml(k.word)}</span>`).join('')}</div>` : ''}
        `;
      });
    }

    // 4-Passage Exam Pack (Matching Headings + Summary Gap-Fill)
    if (!packHost) return;
    let pIdx = 0;
    let done = loadJson(LS_READ_PACK_DONE, {});

    function renderPack() {
      const p = READ_EXAM_PACK[pIdx % READ_EXAM_PACK.length];
      const doneCnt = Object.keys(done).length;
      packHost.innerHTML = `
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-2">
          <div>
            <span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200">READING EXAM PACK v40 · MATCHING HEADINGS &amp; SUMMARY</span>
            <h3 class="font-serif text-lg font-bold mt-1">📖 Luyện Đề Đọc 2 Dạng Khó Nhất (${doneCnt}/${READ_EXAM_PACK.length} bài)</h3>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${READ_EXAM_PACK.map((it, i) => `<button type="button" data-rp-idx="${i}" class="v38-pill ${i === pIdx ? 'active' : ''}">${done[it.id] ? '✓ ' : ''}Bài ${i + 1}</button>`).join('')}
          </div>
        </div>

        <div class="p-3 rounded-xl surface-muted border text-xs" style="border-color:var(--border-subtle)">
          <div class="font-bold mb-1">📋 List of Headings (chọn tiêu đề đúng nhất cho mỗi đoạn A–D):</div>
          <ul class="grid grid-cols-1 md:grid-cols-2 gap-1 text-[11px] font-serif">${p.headingsPool.map(h => `<li>• ${escHtml(h)}</li>`).join('')}</ul>
        </div>

        <div class="space-y-3">
          ${p.paras.map((pr, qi) => `
            <div class="p-3.5 rounded-xl surface-card border space-y-2" style="border-color:var(--border-subtle)">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="font-mono text-xs font-extrabold text-emerald-800 dark:text-emerald-300">Đoạn ${pr.k}</span>
                <select data-rp-sel="${qi}" aria-label="Chọn tiêu đề đoạn ${pr.k}" class="px-2.5 py-1 rounded-lg surface-muted border text-xs max-w-full" style="border-color:var(--border-subtle)">
                  <option value="">-- Chọn Heading --</option>
                  ${p.headingsPool.map(h => `<option value="${escHtml(h)}">${escHtml(h)}</option>`).join('')}
                </select>
              </div>
              <p class="font-serif text-sm leading-relaxed">${escHtml(pr.txt)}</p>
              <details class="v40-acc text-xs rounded-lg surface-muted px-2.5 py-1.5">
                <summary class="font-semibold text-teal-800 dark:text-teal-200 cursor-pointer">Xem giải thích bằng chứng &amp; từ khóa</summary>
                <div class="pt-1.5 text-[11px] leading-relaxed"><strong>Đáp án chuẩn:</strong> ${escHtml(pr.ans)}<br/>💡 ${escHtml(pr.why)}</div>
              </details>
            </div>`).join('')}
        </div>

        <div class="p-4 rounded-xl bg-teal-50/70 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800 space-y-2.5 text-xs">
          <div class="font-bold text-teal-900 dark:text-teal-200">✍️ Summary Gap-Fill (điền 1 từ/số dựa vào bài đọc trên):</div>
          <p class="font-serif text-sm leading-relaxed">${escHtml(p.summary)}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${p.blanks.map((b, bi) => `<input type="text" data-rp-bl="${bi}" placeholder="${escHtml(b.label)}" class="px-3 py-1.5 rounded-lg surface-card border font-mono text-xs" style="border-color:var(--border-subtle)" />`).join('')}
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" id="v40RpCheck" class="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold">✓ Chấm cả bài Reading (+20 XP)</button>
            <span id="v40RpResult" class="text-xs font-bold"></span>
          </div>
        </div>
      `;

      packHost.querySelectorAll('[data-rp-idx]').forEach(btn => btn.onclick = () => { pIdx = Number(btn.dataset.rpIdx); renderPack(); });
      packHost.querySelector('#v40RpCheck').onclick = () => {
        let score = 0;
        const total = p.paras.length + p.blanks.length;
        p.paras.forEach((pr, qi) => {
          const sel = packHost.querySelector(`[data-rp-sel="${qi}"]`);
          const ok = sel && sel.value === pr.ans;
          if (ok) score++;
          if (sel) sel.className = `px-2.5 py-1 rounded-lg border text-xs max-w-full font-semibold ${ok ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200' : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-900/40 dark:text-rose-200'}`;
        });
        p.blanks.forEach((bl, bi) => {
          const inp = packHost.querySelector(`[data-rp-bl="${bi}"]`);
          const val = String(inp?.value || '').trim().toLowerCase();
          const ok = bl.ans.includes(val);
          if (ok) score++;
          if (inp) inp.className = `px-3 py-1.5 rounded-lg border font-mono text-xs ${ok ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-900/40' : 'border-rose-500 bg-rose-50 dark:bg-rose-900/40'}`;
        });
        const resEl = packHost.querySelector('#v40RpResult');
        if (resEl) resEl.textContent = `Điểm: ${score}/${total}${score === total ? ' — Tuyệt đối!' : ' — Mở ô giải thích bên dưới từng đoạn để xem bằng chứng nhé!'}`;
        if (score >= total - 1 && !done[p.id]) {
          done[p.id] = 1;
          saveJson(LS_READ_PACK_DONE, done);
          safeAddXp(20);
          safeToast(`Hoàn thành Reading Exam Pack (${score}/${total}) +20 XP!`, 'success');
        }
      };
    }

    renderPack();
  }

  // =========================================================================
  // 4. MODULE: WRITING LIVE 5-PILLAR STRUCTURE & REGISTER RADAR
  // =========================================================================
  function initWritingLiveStructureRadar() {
    const bar = document.getElementById('v40WriteStructureBar');
    const area = document.getElementById('writeArea');
    if (!bar || !area) return;

    function update() {
      const raw = area.value || '';
      const low = raw.toLowerCase();
      const paras = raw.split(/\n+/).filter(p => p.trim().length > 15).length;
      const isT1 = (document.getElementById('writeBadge')?.textContent || '').toLowerCase().includes('task 1');
      const hasIntro = /\b(illustrates?|compares?|shows?|depicts?|outlines?|nowadays|in contemporary|many people|it is argued|whether|there is a debate)\b/i.test(low);
      const hasOverview = isT1
        ? /\b(overall|in general|in summary)\b/i.test(low)
        : /\b(in my view|i firmly believe|i partly agree|this essay will|from my perspective|while both|i contend|i argue)\b/i.test(low);
      const hasBody = paras >= 3 && /\b(firstly|to begin with|on the one hand|furthermore|for instance|for example|on the other hand|conversely)\b/i.test(low);
      const hasCohesion = /\b(however|moreover|therefore|consequently|nevertheless|whereas|although|despite|may|might|tend to|is likely to|potentially)\b/i.test(low);
      const badReg = raw.match(/\b(don't|can't|won't|isn't|aren't|doesn't|it's|that's|wanna|gonna|kids|guys|stuff|pretty good|a lot of|lots of|according to me|more and more)\b/gi) || [];

      const pill = (ok, label, warnText = '') => ok
        ? `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200 font-semibold">✓ ${label}</span>`
        : `<span class="px-2 py-0.5 rounded-full bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300 font-medium">○ ${label}${warnText}</span>`;

      bar.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-1.5">
          <span class="font-mono text-[10px] font-bold uppercase text-teal-800 dark:text-teal-300">📡 Radar Cấu Trúc &amp; Văn Phong Trực Tiếp (${isT1 ? 'Task 1' : 'Task 2'})</span>
          <span class="font-mono text-[10px] text-muted">${paras} đoạn văn</span>
        </div>
        <div class="flex flex-wrap gap-1.5 text-[10.5px]">
          ${pill(hasIntro, 'Intro & Paraphrase')}
          ${pill(hasOverview, isT1 ? 'Overview' : 'Thesis / Lập trường')}
          ${pill(hasBody, 'Body & Luận điểm')}
          ${pill(hasCohesion, 'Cohesion & Hedging')}
          ${badReg.length === 0
            ? `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200 font-semibold">✓ Academic Register sạch</span>`
            : `<span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200 font-bold">⚠️ Phát hiện ${badReg.length} từ văn nói/viết tắt: "${escHtml(badReg.slice(0, 3).join(', '))}"</span>`}
        </div>
      `;
    }

    let timer = null;
    area.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(update, 120);
    });
    update();
  }

  // =========================================================================
  // 5. MODULE: OMNIBOX EXTENSIONS (Ctrl/Cmd+K Studio Jumps + 6,631 Word Search)
  // =========================================================================
  function initOmniboxExtension() {
    const clickTab = (tab, scrollId) => {
      if (typeof window.switchTab === 'function') window.switchTab(tab);
      if (scrollId) setTimeout(() => {
        const el = document.getElementById(scrollId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    };

    const QUICK_STUDIOS = [
      { icon: '🔤', title: 'v40 Studio: Bản đồ Từ loại, Word Family & Bẫy [C]/[U]', sub: 'Mở phòng thí nghiệm 5 phân mục (35 câu bẫy giới từ mới)', run: () => { clickTab('vocab'); setTimeout(() => document.querySelector('[data-vmode="poslab"]')?.click(), 80); } },
      { icon: '🎓', title: 'Thầy AI 4.0: Context, 3 Personas & Thang Band 5.5→8.5', sub: 'Mở khung trợ lý hỏi xoáy & chấm 24 bẫy tiếng Việt', run: () => document.getElementById('openAiTutorBtn')?.click() },
      { icon: '🎧', title: 'v40 Listening: Phòng Nghe Điền Từ Thi Thật (8 đề / 36 chỗ trống)', sub: 'Part 1 Form & Part 4 Academic Lectures', run: () => clickTab('listening', 'v40ListeningGapFill') },
      { icon: '📖', title: 'v40 Reading: Tách S–V–O & Exam Pack (Headings + Summary)', sub: '4 bài đọc học thuật chuẩn Cambridge', run: () => clickTab('reading', 'v40ReadingExamPack') },
      { icon: '🎤', title: 'Speaking Room v40: Mind-Map PPF & Radar Âm Cuối', sub: 'Phỏng vấn ảo 3 Part & chấm 4 tiêu chí', run: () => clickTab('speaking', 'v39VirtualSpeakingRoom') },
      { icon: '🩺', title: 'Bác sĩ Sửa lỗi Câu (Sentence Surgery 20 câu)', sub: 'Chạm đúng lỗi sai & nghe bản chuẩn Band 8.0', run: () => clickTab('grammar', 'v39SentenceSurgery') },
      { icon: '✍️', title: 'Writing Studio v40: Radar 5 Trụ cột & Auto-Polish Band 8.0', sub: 'Chấm 4 tiêu chí + gọt lỗi tự động 1-chạm', run: () => clickTab('writing', 'v40WriteStructureBar') }
    ];

    window.__v40SearchOmnibox = (qRaw) => {
      const q = String(qRaw || '').trim().toLowerCase();
      const matchedStudios = QUICK_STUDIOS.filter(s => !q || (s.title + ' ' + s.sub).toLowerCase().includes(q));
      if (!q || q.length < 2) return matchedStudios;
      const all = getVocabAll();
      const hits = [];
      for (let i = 0; i < all.length && hits.length < 8; i++) {
        const w = all[i];
        if (!w || !w.word) continue;
        if (w.word.toLowerCase().includes(q) || String(w.meaning || '').toLowerCase().includes(q)) {
          hits.push({
            icon: w.reg === 'spoken' ? '🗣️' : w.reg === 'academic' ? '🎓' : '📘',
            title: `${w.word} ${w.ipa ? '· ' + w.ipa : ''} [${w.pos || 'word'}]`,
            sub: `${w.meaning} · Band ${w.band}${w.gram ? ' · ' + w.gram : ''}`,
            run: () => {
              if (typeof window.openWordDetailModal === 'function') window.openWordDetailModal(w);
              else safeSpeak(w.word, 'en-GB', 0.92);
            }
          });
        }
      }
      return [...matchedStudios.slice(0, 4), ...hits];
    };
  }

  function bootV40() {
    initAiTeacherV40();
    initListeningGapFillSimulator();
    initReadingSvoSimplifierAndExamPack();
    initWritingLiveStructureRadar();
    initOmniboxExtension();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootV40);
  else bootV40();
})();
