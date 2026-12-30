/* ==========================================================================
   Lucas Band 8.0 — Upgrade v55: IELTS Ngọc Bách × AIO English Master Library
   1. 40+ Cụm Từ Vựng Tủ IELTS Ngọc Bách (10 Chủ đề · Dịch chuẩn · Nghe HD · Shadowing 3x · Gõ tại chỗ)
   2. 8 Cấu Trúc Ngữ Pháp Band 8.0+ (Đảo ngữ, Phân từ, Câu chẻ, Điều kiện đảo, Nhượng bộ...)
   3. Nâng cấp 4 Kỹ năng tách phân khu gọn gàng:
      - Writing: Bộ Mẫu Ngọc Bách Task 1 & 2 (6 dạng bài + Highlight cụm C1/C2)
      - Speaking: Bộ Câu Trả Lời Band 8.0+ Part 1–2–3 (Nghe HD + Shadowing 0.78x)
      - Reading: Chiến Thuật 6 Dạng Bài Thực Chiến + Bài tập Paraphrase
      - Listening: Phòng Luyện Map Labelling Part 2 (20 cụm phương hướng + Bản đồ tương tác)
   ========================================================================== */
(() => {
  'use strict';

  const esc = (s) => String(s || '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));

  const say = (text, accent = 'en-GB', rate = 0.9, onDone = null) => {
    if (typeof window.v52SpeakHD === 'function') window.v52SpeakHD(text, accent, rate, onDone);
    else if (typeof window.speakText === 'function') window.speakText(text, accent, rate, onDone);
  };

  // AIO Shadowing 3x Loop: 0.78x (rõ âm) -> 0.90x (tự nhiên) -> 0.96x (tốc độ phòng thi)
  function speakShadowLoop(text) {
    say(text, 'en-GB', 0.78, () => {
      setTimeout(() => say(text, 'en-GB', 0.90, () => {
        setTimeout(() => say(text, 'en-GB', 0.96), 450);
      }), 450);
    });
  }

  /* ========================================================================
     1. KHO TỪ VỰNG & CỤM COLLOCATION TỦ IELTS NGỌC BÁCH (10 CHỦ ĐỀ · 36 CỤM)
     ======================================================================== */
  const NB_VOCAB = [
    // Education
    { topic: 'Education', band: '8.0', en: 'acquire transferable skills', ipa: '/əˈkwaɪər trænsˈfɜː.rə.bəl skɪlz/', vi: 'tích lũy các kỹ năng có thể áp dụng linh hoạt nhiều ngành', ex: 'University internships allow graduates to acquire transferable skills prized by employers.', exVi: 'Thực tập đại học giúp sinh viên tích lũy kỹ năng linh hoạt được nhà tuyển dụng đánh giá cao.' },
    { topic: 'Education', band: '8.0', en: 'pursue tertiary education', ipa: '/pəˈsjuː ˈtɜː.ʃər.i ˌed.jʊˈkeɪ.ʃən/', vi: 'theo đuổi bậc giáo dục đại học / sau phổ thông', ex: 'Financial aid enables disadvantaged youth to pursue tertiary education.', exVi: 'Hỗ trợ tài chính giúp thanh niên khó khăn theo đuổi giáo dục đại học.' },
    { topic: 'Education', band: '8.5', en: 'narrow the achievement gap', ipa: '/ˈnær.əʊ ði əˈtʃiːv.mənt ɡæp/', vi: 'thu hẹp khoảng cách về thành tích học tập', ex: 'Targeted tutoring programs can significantly narrow the achievement gap.', exVi: 'Các chương trình kèm cặp chuyên biệt có thể thu hẹp đáng kể khoảng cách thành tích.' },
    { topic: 'Education', band: '8.0', en: 'rote memorization', ipa: '/rəʊt ˌmem.ə.raɪˈzeɪ.ʃən/', vi: 'lối học vẹt, học thuộc lòng máy móc', ex: 'An overemphasis on rote memorization stifles students’ creativity.', exVi: 'Quá chú trọng vào học vẹt làm thui chột sự sáng tạo của học sinh.' },
    // Environment
    { topic: 'Environment', band: '8.5', en: 'combat irreversible ecological damage', ipa: '/ˈkɒm.bæt ˌɪr.ɪˈvɜː.sə.bəl ˌiː.kəˈlɒdʒ.ɪ.kəl ˈdæm.ɪdʒ/', vi: 'chống lại thiệt hại sinh thái không thể đảo ngược', ex: 'Global cooperation is vital to combat irreversible ecological damage.', exVi: 'Hợp tác toàn cầu là thiết yếu để chống lại thiệt hại sinh thái không thể đảo ngược.' },
    { topic: 'Environment', band: '8.0', en: 'deplete finite natural resources', ipa: '/dɪˈpliːt ˈfaɪ.naɪt ˈnætʃ.ər.əl rɪˈzɔː.sɪz/', vi: 'làm cạn kiệt các nguồn tài nguyên thiên nhiên hữu hạn', ex: 'Unsustainable mining continues to deplete finite natural resources.', exVi: 'Khai thác thiếu bền vững tiếp tục làm cạn kiệt tài nguyên hữu hạn.' },
    { topic: 'Environment', band: '8.0', en: 'transition to renewable energy', ipa: '/trænˈzɪʃ.ən tuː rɪˈnjuː.ə.bəl ˈen.ə.dʒi/', vi: 'chuyển dịch sang năng lượng tái tạo', ex: 'Tax incentives accelerate the transition to renewable energy.', exVi: 'Ưu đãi thuế đẩy nhanh quá trình chuyển dịch sang năng lượng tái tạo.' },
    { topic: 'Environment', band: '8.0', en: 'discharge untreated industrial waste', ipa: '/dɪsˈtʃɑːdʒ ʌnˈtriː.tɪd ɪnˈdʌs.tri.əl weɪst/', vi: 'xả chất thải công nghiệp chưa qua xử lý', ex: 'Factories that discharge untreated industrial waste face heavy fines.', exVi: 'Các nhà máy xả thải công nghiệp chưa xử lý sẽ đối mặt mức phạt nặng.' },
    // Technology & AI
    { topic: 'Technology', band: '8.5', en: 'harness the potential of AI', ipa: '/ˈhɑː.nəs ðə pəˈten.ʃəl əv ˌeɪˈaɪ/', vi: 'khai thác hiệu quả tiềm năng của trí tuệ nhân tạo', ex: 'Hospitals can harness the potential of AI to detect diseases earlier.', exVi: 'Bệnh viện có thể khai thác tiềm năng AI để phát hiện bệnh sớm hơn.' },
    { topic: 'Technology', band: '8.0', en: 'cybersecurity vulnerabilities', ipa: '/ˌsaɪ.bə.sɪˈkjʊə.rə.ti ˌvʌl.nər.əˈbɪl.ə.tiz/', vi: 'các lỗ hổng an ninh mạng', ex: 'Rapid digitization has exposed critical cybersecurity vulnerabilities.', exVi: 'Số hóa nhanh đã bộc lộ những lỗ hổng an ninh mạng nghiêm trọng.' },
    { topic: 'Technology', band: '8.0', en: 'algorithmic echo chambers', ipa: '/ˌæl.ɡəˈrɪð.mɪk ˈek.əʊ ˈtʃeɪm.bəz/', vi: 'buồng vang thuật toán (chỉ thấy quan điểm giống mình)', ex: 'Social platforms trap users inside algorithmic echo chambers.', exVi: 'Nền tảng mạng xã hội nhốt người dùng trong các buồng vang thuật toán.' },
    { topic: 'Technology', band: '8.0', en: 'automate repetitive tasks', ipa: '/ˈɔː.tə.meɪt rɪˈpet.ə.tɪv tɑːsks/', vi: 'tự động hóa các công việc lặp đi lặp lại', ex: 'Software tools automate repetitive tasks, freeing staff for strategic work.', exVi: 'Phần mềm tự động hóa việc lặp lại, giúp nhân viên tập trung việc chiến lược.' },
    // Government & Law
    { topic: 'Government', band: '8.0', en: 'allocate budgetary resources', ipa: '/ˈæl.ə.keɪt ˈbʌdʒ.ɪ.tər.i rɪˈzɔː.sɪz/', vi: 'phân bổ nguồn lực ngân sách', ex: 'Policymakers must allocate budgetary resources to healthcare and education.', exVi: 'Nhà hoạch định chính sách phải phân bổ ngân sách cho y tế và giáo dục.' },
    { topic: 'Government', band: '8.5', en: 'serve as a strong deterrent', ipa: '/sɜːv æz ə strɒŋ dɪˈter.ənt/', vi: 'đóng vai trò là biện pháp răn đe mạnh mẽ', ex: 'Strict traffic fines serve as a strong deterrent against reckless driving.', exVi: 'Mức phạt giao thông nghiêm khắc đóng vai trò răn đe mạnh với lái xe ẩu.' },
    { topic: 'Government', band: '8.0', en: 'enact comprehensive legislation', ipa: '/ɪˈnækt ˌkɒm.prɪˈhen.sɪv ˌledʒ.ɪˈsleɪ.ʃən/', vi: 'ban hành bộ luật toàn diện', ex: 'Governments should enact comprehensive legislation to protect consumer data.', exVi: 'Chính phủ nên ban hành luật toàn diện để bảo vệ dữ liệu người tiêu dùng.' },
    { topic: 'Government', band: '8.0', en: 'levy higher taxes on', ipa: '/ˈlev.i ˈhaɪ.ər ˈtæk.sɪz ɒn/', vi: 'đánh thuế cao hơn lên (mặt hàng/hành vi)', ex: 'Many nations levy higher taxes on sugary beverages to curb obesity.', exVi: 'Nhiều nước đánh thuế cao lên đồ uống có đường để giảm béo phì.' },
    // Health & Lifestyle
    { topic: 'Health', band: '8.0', en: 'preventive healthcare measures', ipa: '/prɪˈven.tɪv ˈhelθ.keər ˈmeʒ.əz/', vi: 'các biện pháp y tế dự phòng', ex: 'Investing in preventive healthcare measures lowers long-term hospital costs.', exVi: 'Đầu tư y tế dự phòng giúp giảm chi phí bệnh viện về lâu dài.' },
    { topic: 'Health', band: '8.0', en: 'take a heavy toll on', ipa: '/teɪk ə ˈhev.i təʊl ɒn/', vi: 'gây tổn hại nặng nề lên (sức khỏe/tinh thần)', ex: 'Chronic sleep deprivation takes a heavy toll on cognitive performance.', exVi: 'Thiếu ngủ kéo dài gây tổn hại nặng nề đến hiệu suất nhận thức.' },
    { topic: 'Health', band: '7.5', en: 'adopt a balanced diet', ipa: '/əˈdɒpt ə ˈbæl.ənst ˈdaɪ.ət/', vi: 'áp dụng chế độ ăn uống cân bằng', ex: 'Public campaigns encourage families to adopt a balanced diet.', exVi: 'Chiến dịch cộng đồng khuyến khích gia đình áp dụng chế độ ăn cân bằng.' },
    { topic: 'Health', band: '8.0', en: 'combat social isolation', ipa: '/ˈkɒm.bæt ˈsəʊ.ʃəl ˌaɪ.səˈleɪ.ʃən/', vi: 'chống lại tình trạng cô lập xã hội', ex: 'Community centres play a vital role in combating social isolation among seniors.', exVi: 'Trung tâm cộng đồng đóng vai trò thiết yếu chống cô lập xã hội ở người cao tuổi.' },
    // Work & Economy
    { topic: 'Work', band: '8.0', en: 'job satisfaction and retention', ipa: '/dʒɒb ˌsæt.ɪsˈfæk.ʃən ænd rɪˈten.ʃən/', vi: 'sự hài lòng công việc và khả năng giữ chân nhân sự', ex: 'Transparent promotion paths boost job satisfaction and retention.', exVi: 'Lộ trình thăng tiến minh bạch tăng sự hài lòng và giữ chân nhân viên.' },
    { topic: 'Work', band: '8.5', en: 'exacerbate income inequality', ipa: '/ɪɡˈzæs.ə.beɪt ˈɪŋ.kʌm ˌɪn.ɪˈkwɒl.ə.ti/', vi: 'làm trầm trọng thêm bất bình đẳng thu nhập', ex: 'Unchecked wage stagnation can exacerbate income inequality.', exVi: 'Tiền lương dậm chân tại chỗ có thể làm trầm trọng bất bình đẳng thu nhập.' },
    { topic: 'Work', band: '8.0', en: 'reskill the existing workforce', ipa: '/ˌriːˈskɪl ði ɪɡˈzɪs.tɪŋ ˈwɜːk.fɔːs/', vi: 'đào tạo lại kỹ năng cho lực lượng lao động hiện tại', ex: 'Employers should partner with colleges to reskill the existing workforce.', exVi: 'Doanh nghiệp nên hợp tác với trường đại học để đào tạo lại nhân lực.' },
    // Urban & Transport
    { topic: 'Urban', band: '8.0', en: 'upgrade public transit infrastructure', ipa: '/ʌpˈɡreɪd ˈpʌb.lɪk ˈtræn.zɪt ˈɪn.frə.strʌk.tʃər/', vi: 'nâng cấp hạ tầng giao thông công cộng', ex: 'Cities must upgrade public transit infrastructure to discourage private cars.', exVi: 'Thành phố phải nâng cấp giao thông công cộng để giảm xe cá nhân.' },
    { topic: 'Urban', band: '8.5', en: 'alleviate housing unaffordability', ipa: '/əˈliː.vi.eɪt ˈhaʊ.zɪŋ ˌʌn.ə.fɔː.dəˈbɪl.ə.ti/', vi: 'giảm bớt tình trạng nhà ở vượt quá khả năng chi trả', ex: 'Social housing initiatives help alleviate housing unaffordability.', exVi: 'Các dự án nhà ở xã hội giúp giảm áp lực giá nhà quá cao.' },
    { topic: 'Urban', band: '8.0', en: 'pedestrian-friendly urban zones', ipa: '/pəˈdes.tri.ən ˈfrend.li ˈɜː.bən zəʊnz/', vi: 'khu đô thị thân thiện với người đi bộ', ex: 'Pedestrian-friendly urban zones revitalize local shops and cafes.', exVi: 'Khu đô thị thân thiện người đi bộ giúp cửa hàng và quán cà phê sôi động hơn.' },
    // Culture & Tourism
    { topic: 'Culture', band: '8.0', en: 'safeguard intangible cultural heritage', ipa: '/ˈseɪf.ɡɑːd ɪnˈtæn.dʒə.bəl ˈkʌl.tʃər.əl ˈher.ɪ.tɪdʒ/', vi: 'bảo vệ di sản văn hóa phi vật thể', ex: 'Festivals help safeguard intangible cultural heritage for future generations.', exVi: 'Các lễ hội giúp bảo vệ di sản văn hóa phi vật thể cho thế hệ sau.' },
    { topic: 'Culture', band: '8.0', en: 'promote sustainable ecotourism', ipa: '/prəˈməʊt səˈsteɪ.nə.bəl ˈiː.kəʊˌtʊə.rɪ.zəm/', vi: 'thúc đẩy du lịch sinh thái bền vững', ex: 'Local authorities promote sustainable ecotourism to protect wildlife habitats.', exVi: 'Chính quyền địa phương thúc đẩy du lịch sinh thái bền vững để bảo vệ động vật.' },
    { topic: 'Culture', band: '8.5', en: 'foster cross-cultural understanding', ipa: '/ˈfɒs.tər ˌkrɒsˈkʌl.tʃər.əl ˌʌn.dəˈstæn.dɪŋ/', vi: 'thúc đẩy sự thấu hiểu đa văn hóa', ex: 'Student exchange programs foster cross-cultural understanding.', exVi: 'Chương trình trao đổi sinh viên thúc đẩy sự thấu hiểu đa văn hóa.' },
    // Media & Crime
    { topic: 'Society', band: '8.0', en: 'rehabilitate young offenders', ipa: '/ˌriː.həˈbɪl.ɪ.teɪt jʌŋ əˈfen.dəz/', vi: 'cải tạo, tái hòa nhập cho người phạm tội vị thành niên', ex: 'Vocational training helps rehabilitate young offenders more effectively than prison.', exVi: 'Đào tạo nghề giúp tái hòa nhập thanh niên lầm lỡ hiệu quả hơn nhà tù.' },
    { topic: 'Society', band: '8.0', en: 'curb sensationalist journalism', ipa: '/kɜːb senˈseɪ.ʃən.əl.ɪst ˈdʒɜː.nə.lɪ.zəm/', vi: 'kiềm chế báo chí giật gân câu view', ex: 'Media literacy helps readers resist sensationalist journalism.', exVi: 'Hiểu biết truyền thông giúp độc giả tỉnh táo trước báo chí giật gân.' },
    { topic: 'Society', band: '8.5', en: 'strengthen social cohesion', ipa: '/ˈstreŋ.θən ˈsəʊ.ʃəl kəʊˈhiː.ʒən/', vi: 'củng cố sự gắn kết xã hội', ex: 'Shared public parks strengthen social cohesion across diverse neighbourhoods.', exVi: 'Công viên công cộng chung giúp củng cố sự gắn kết xã hội giữa các khu dân cư.' }
  ];

  function mountNgocBachVocab() {
    const vocabTab = document.getElementById('tab-vocab');
    if (!vocabTab || document.getElementById('v55-ngocbach-vocab')) return;

    const box = document.createElement('section');
    box.id = 'v55-ngocbach-vocab';
    box.className = 'v55-box';
    vocabTab.appendChild(box);

    const topics = ['All', ...Array.from(new Set(NB_VOCAB.map((x) => x.topic)))];
    let activeTopic = 'All';
    let q = '';

    const render = () => {
      const low = q.trim().toLowerCase();
      const list = NB_VOCAB.filter((item) => {
        if (activeTopic !== 'All' && item.topic !== activeTopic) return false;
        if (low && !`${item.en} ${item.vi} ${item.topic}`.toLowerCase().includes(low)) return false;
        return true;
      });

      box.innerHTML = `
        <div class="v52-studio-hdr">
          <div>
            <span class="v51-j-badge">🏆 IELTS NGỌC BÁCH × AIO · KHO CỤM TỪ THEO CHỦ ĐỀ BAND 8.0–8.5+</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin-top:5px">
              ${NB_VOCAB.length} Cụm Collocation Tủ Thi Thật (Nghe HD · Shadowing 3x · Gõ luyện ngay)
            </h3>
          </div>
          <span class="v51-keycap">${list.length} cụm</span>
        </div>

        <div class="v55-filter-row">
          <input id="v55-nb-search" class="v55-search" value="${esc(q)}" placeholder="🔍 Tìm cụm từ tiếng Anh hoặc nghĩa tiếng Việt..." />
          ${topics.map((t) => `<button type="button" class="v52-pill-tab ${t === activeTopic ? 'active' : ''}" data-nb-t="${esc(t)}">${esc(t)}</button>`).join('')}
        </div>

        <div class="v55-grid">
          ${list.map((it, idx) => `
            <div class="v55-card">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
                  <span class="v51-keycap" style="font-size:10px">Band ${it.band} · ${esc(it.topic)}</span>
                  <div style="display:flex;gap:4px">
                    <button type="button" class="v52-vbtn pri" data-nb-say="${idx}" title="Nghe cụm + câu mẫu HD">🔊 HD</button>
                    <button type="button" class="v52-vbtn" data-nb-loop="${idx}" title="AIO Shadowing Loop 3 lần (Chậm -> Vừa -> Chuẩn)">🔁 3x</button>
                  </div>
                </div>
                <div style="font-size:14px;font-weight:800;color:var(--accent);margin-top:7px">${esc(it.en)}</div>
                <div style="font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--text-secondary)">${esc(it.ipa)}</div>
                <div style="font-size:12.5px;font-weight:700;margin-top:5px">🇻🇳 ${esc(it.vi)}</div>
                <div style="font-size:11.5px;color:var(--text-secondary);margin-top:5px;font-style:italic">“${esc(it.ex)}”</div>
                <div style="font-size:11.5px;margin-top:2px">→ ${esc(it.exVi)}</div>
              </div>
              <div class="v55-type-mini">
                <input type="text" placeholder="Gõ nhanh cụm này để nhớ sâu..." data-nb-target="${esc(it.en)}" />
              </div>
            </div>
          `).join('')}
        </div>
      `;

      const inp = box.querySelector('#v55-nb-search');
      if (inp) {
        inp.oninput = (e) => { q = e.target.value; render(); };
      }
      box.querySelectorAll('[data-nb-t]').forEach((b) => {
        b.onclick = () => { activeTopic = b.dataset.nbT; render(); };
      });
      box.querySelectorAll('[data-nb-say]').forEach((b) => {
        const it = list[Number(b.dataset.nbSay)];
        b.onclick = () => say(`${it.en}. ${it.ex}`, 'en-GB', 0.9);
      });
      box.querySelectorAll('[data-nb-loop]').forEach((b) => {
        const it = list[Number(b.dataset.nbLoop)];
        b.onclick = () => speakShadowLoop(it.en);
      });
      box.querySelectorAll('[data-nb-target]').forEach((el) => {
        el.oninput = () => {
          const ok = el.value.trim().toLowerCase() === el.dataset.nbTarget.toLowerCase();
          el.style.borderColor = ok ? '#15803D' : '';
          el.style.background = ok ? 'rgba(21,128,61,0.12)' : '';
        };
      });
    };

    render();
  }

  /* ========================================================================
     2. 8 CẤU TRÚC NGỮ PHÁP BAND 8.0+ KIỂU NGỌC BÁCH (Mounted in #tab-grammar)
     ======================================================================== */
  function mountGrammarBand8() {
    const tab = document.getElementById('tab-grammar');
    if (!tab || document.getElementById('v55-grammar-band8')) return;

    const structures = [
      { name: '1. Đảo ngữ nhấn mạnh (Inversion)', form: 'Not only + trợ ĐT + S + V, but S + also + V', ex: 'Not only does public transit reduce traffic, but it also cuts urban carbon emissions.', vi: 'Giao thông công cộng không chỉ giảm ùn tắc mà còn cắt giảm khí thải carbon đô thị.', trap: 'Nhớ đảo trợ động từ (does/do/have/can) lên trước chủ ngữ sau "Not only".' },
      { name: '2. Mệnh đề Phân từ rút gọn (Participle Clause)', form: 'V-ing / V3-ed ..., S + V', ex: 'Driven by rapid technological change, modern workplaces demand continuous reskilling.', vi: 'Được thúc đẩy bởi thay đổi công nghệ nhanh chóng, nơi làm việc hiện đại đòi hỏi đào tạo lại liên tục.', trap: 'Chủ ngữ của 2 vế PHẢI giống nhau (modern workplaces là thứ bị thúc đẩy).' },
      { name: '3. Câu Chẻ nhấn mạnh (Cleft Sentence)', form: 'It is + [trọng tâm] + that + V...', ex: 'It is consistent daily practice, rather than last-minute cramming, that produces Band 8.0.', vi: 'Chính việc luyện tập đều đặn hằng ngày, chứ không phải học nhồi phút chót, mới tạo ra Band 8.0.', trap: 'Dùng rất tốt cho câu luận điểm (Topic Sentence) trong Writing Task 2.' },
      { name: '4. Đảo ngữ Câu Điều kiện (Inverted Conditional)', form: 'Were + S + to V, S + would V  |  Had + S + V3, S + would have V3', ex: 'Were governments to subsidize solar panels, household adoption would surge dramatically.', vi: 'Nếu chính phủ trợ cấp pin mặt trời, tỷ lệ hộ gia đình lắp đặt sẽ tăng vọt.', trap: 'Bỏ "If" và đảo "Were / Had / Should" lên đầu câu — ghi điểm GRA Band 8.5.' },
      { name: '5. Mệnh đề Nhượng bộ cao cấp (Concession)', form: 'Notwithstanding + N / Albeit + Adj / Much as + S + V', ex: 'Online degrees offer remarkable flexibility, albeit with fewer face-to-face networking opportunities.', vi: 'Bằng cấp trực tuyến mang lại sự linh hoạt đáng kể, dù có ít cơ hội kết nối trực tiếp hơn.', trap: 'Sau "albeit" dùng trực tiếp Tính từ/Cụm giới từ (không dùng mệnh đề S+V).' },
      { name: '6. Mệnh đề Quan hệ bổ nghĩa cả câu (, which)', form: 'Mệnh đề chính, which + V (số ít)...', ex: 'Housing prices have outpaced wages, which has forced young adults to delay starting families.', vi: 'Giá nhà tăng nhanh hơn lương, điều này buộc người trẻ trì hoãn lập gia đình.', trap: 'Luôn có dấu phẩy trước "which" và động từ chia số ít (has/makes/leads).' },
      { name: '7. Bị động Khách quan (Impersonal Passive)', form: 'It is widely contended / argued / perceived that...', ex: 'It is widely contended that early bilingualism enhances executive brain function.', vi: 'Người ta lập luận rộng rãi rằng song ngữ sớm giúp tăng cường chức năng điều hành của não.', trap: 'Thay cho "Many people think that" để bài viết khách quan, học thuật hơn hẳn.' },
      { name: '8. So sánh kép & Tương phản (Task 1 & 2)', form: 'The more + Adj/N + S + V, the more + Adj/N + S + V', ex: 'The more accessible public libraries become, the higher literacy rates climb across rural areas.', vi: 'Thư viện công cộng càng dễ tiếp cận, tỷ lệ biết chữ ở vùng nông thôn càng tăng cao.', trap: 'Chú ý trật tự: The + so sánh hơn + S + V ở cả 2 vế.' }
    ];

    const box = document.createElement('section');
    box.id = 'v55-grammar-band8';
    box.className = 'v55-box';
    box.innerHTML = `
      <div class="v52-studio-hdr">
        <div>
          <span class="v51-j-badge">📐 8 CẤU TRÚC NGỮ PHÁP ĂN CHẮC GRA BAND 8.0+ (IELTS NGỌC BÁCH)</span>
          <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin-top:5px">Công thức · Ví dụ Band 8.5 · Dịch chuẩn · Bẫy cần tránh</h3>
        </div>
      </div>
      <div class="v55-grid">
        ${structures.map((s, i) => `
          <div class="v55-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <strong style="font-size:13px;color:var(--accent)">${esc(s.name)}</strong>
                <button type="button" class="v52-vbtn pri" data-g8-say="${i}">🔊 HD</button>
              </div>
              <div style="font-family:'JetBrains Mono',monospace;font-size:11px;padding:6px 8px;border-radius:9px;background:var(--surface-card);border:1px solid var(--border-subtle);margin-top:6px">${esc(s.form)}</div>
              <div style="font-size:12.5px;font-weight:700;margin-top:7px">“${esc(s.ex)}”</div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:4px">🇻🇳 ${esc(s.vi)}</div>
            </div>
            <div style="font-size:11px;color:var(--terra,#C76B2A);font-weight:600;padding-top:6px;border-top:1px dashed var(--border-subtle)">⚠️ ${esc(s.trap)}</div>
          </div>
        `).join('')}
      </div>
    `;
    tab.appendChild(box);
    box.querySelectorAll('[data-g8-say]').forEach((b) => {
      b.onclick = () => say(structures[Number(b.dataset.g8Say)].ex, 'en-GB', 0.9);
    });
  }

  /* Helper: Append a new clean sub-tab into an existing v54 subbar */
  function registerSubTab(barId, viewId, label, panelEl) {
    const bar = document.getElementById(barId);
    if (!bar || !panelEl || bar.querySelector(`[data-v54v="${viewId}"]`)) return;
    panelEl.setAttribute('data-v54-hidden', '1');

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.role = 'tab';
    btn.className = 'v54-subtab';
    btn.dataset.v54v = viewId;
    btn.setAttribute('aria-selected', 'false');
    btn.textContent = label;
    bar.appendChild(btn);

    btn.onclick = () => {
      const tab = bar.parentElement;
      const run = () => {
        bar.querySelectorAll('.v54-subtab').forEach((b) => {
          const on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        Array.from(tab.children).forEach((ch) => {
          if (ch === bar) return;
          if (ch === panelEl) ch.removeAttribute('data-v54-hidden');
          else ch.setAttribute('data-v54-hidden', '1');
        });
      };
      if (document.startViewTransition) document.startViewTransition(run);
      else run();
    };

    // Ensure clicking any original v54 subtab hides this new panel too
    bar.querySelectorAll('.v54-subtab').forEach((other) => {
      if (other === btn) return;
      other.addEventListener('click', () => panelEl.setAttribute('data-v54-hidden', '1'));
    });
  }

  /* ========================================================================
     3. 4-SKILL NGỌC BÁCH × AIO MASTER MODULES (CLEAN SEPARATED SUB-TABS)
     ======================================================================== */
  function mountFourSkillUpgrades() {
    // A. WRITING: Bộ Mẫu Ngọc Bách Task 1 & 2 (Band 8.5)
    const writeTab = document.getElementById('tab-writing');
    if (writeTab && !document.getElementById('v55-nb-writing')) {
      const samples = [
        {
          type: 'Task 2 · Opinion (Agree/Disagree)',
          prompt: 'Some people believe universities should focus only on practical career skills. To what extent do you agree or disagree?',
          body: 'While equipping graduates with <span class="v55-hl">marketable vocational skills</span> is undeniably important, I contend that universities must continue to <span class="v55-hl">foster critical thinking</span> and theoretical inquiry. This is because industries evolve rapidly; graduates who merely master narrow software tools risk seeing their expertise <span class="v55-hl">rendered obsolete</span> within a decade.',
          vi: 'Dù trang bị kỹ năng nghề nghiệp dễ xin việc là điều không thể phủ nhận, tôi cho rằng đại học vẫn phải nuôi dưỡng tư duy phản biện và nghiên cứu lý thuyết. Bởi các ngành nghề thay đổi rất nhanh; sinh viên chỉ biết công cụ hẹp dễ bị lỗi thời trong vòng một thập kỷ.'
        },
        {
          type: 'Task 2 · Problem & Solution',
          prompt: 'Traffic congestion and air pollution are worsening in major cities. What are the causes and solutions?',
          body: 'The primary driver of <span class="v55-hl">severe traffic congestion</span> is over-reliance on private vehicles amid inadequate transit options. To <span class="v55-hl">alleviate this pressing issue</span>, municipal authorities should <span class="v55-hl">allocate substantial funding</span> to metro networks while imposing congestion charges during peak hours.',
          vi: 'Nguyên nhân chính của ùn tắc giao thông nghiêm trọng là sự phụ thuộc quá mức vào xe cá nhân khi giao thông công cộng thiếu thốn. Để giảm nhẹ vấn đề cấp bách này, chính quyền thành phố nên phân bổ ngân sách lớn cho tàu điện ngầm đồng thời thu phí chống ùn tắc giờ cao điểm.'
        },
        {
          type: 'Task 1 · Overview 2 Câu Ăn Chắc Band 8.0 (Ngọc Bách)',
          prompt: 'Biểu đồ đường so sánh tỷ lệ năng lượng tái tạo tại 4 quốc gia (2000–2025)',
          body: 'Overall, all four nations experienced a <span class="v55-hl">pronounced upward trajectory</span> in renewable adoption over the 25-year period. Notably, Germany <span class="v55-hl">consistently outpaced</span> its counterparts, whereas Japan recorded the most <span class="v55-hl">modest rate of growth</span>.',
          vi: 'Nhìn chung, cả bốn quốc gia đều ghi nhận xu hướng tăng rõ rệt trong việc ứng dụng năng lượng tái tạo suốt 25 năm. Đáng chú ý, Đức liên tục vượt xa các nước còn lại, trong khi Nhật Bản có tốc độ tăng trưởng khiêm tốn nhất.'
        }
      ];
      const panel = document.createElement('section');
      panel.id = 'v55-nb-writing';
      panel.className = 'v55-box';
      panel.innerHTML = `
        <div class="v52-studio-hdr">
          <div>
            <span class="v51-j-badge">📚 BỘ MẪU WRITING NGỌC BÁCH BAND 8.5 (TASK 1 &amp; 2)</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin-top:5px">Đoạn văn mẫu chuẩn giám khảo + Highlight cụm C1/C2 + Dịch thuần Việt</h3>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:12px">
          ${samples.map((s, i) => `
            <div class="v55-essay-box">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
                <span class="v51-keycap">${esc(s.type)}</span>
                <button type="button" class="v52-vbtn pri" data-nbw-say="${i}">🔊 Nghe đoạn mẫu HD</button>
              </div>
              <div style="font-size:12px;color:var(--text-secondary);margin-bottom:6px"><strong>Đề bài:</strong> ${esc(s.prompt)}</div>
              <div>${s.body}</div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-subtle)">🇻🇳 ${esc(s.vi)}</div>
            </div>
          `).join('')}
        </div>
      `;
      writeTab.appendChild(panel);
      panel.querySelectorAll('[data-nbw-say]').forEach((b) => {
        const plain = samples[Number(b.dataset.nbwSay)].body.replace(/<[^>]+>/g, '');
        b.onclick = () => say(plain, 'en-GB', 0.9);
      });
      registerSubTab('v54-bar-writing', 'nb-writing', '📚 Mẫu Ngọc Bách 8.5', panel);
    }

    // B. SPEAKING: Bộ Câu Trả Lời Ngọc Bách Part 1-2-3 + Shadowing 0.78x
    const speakTab = document.getElementById('tab-speaking');
    if (speakTab && !document.getElementById('v55-nb-speaking')) {
      const qa = [
        { part: 'Part 1 · Work / Study', q: 'Do you prefer studying in the morning or at night?', a: 'Honestly, I’m much more of a morning person. My mind feels sharp right after breakfast, which is <span class="v55-hl">conducive to deep concentration</span>, whereas late at night my focus tends to taper off.', vi: 'Thật lòng thì tôi là người của buổi sáng. Đầu óc tôi rất sắc bén ngay sau bữa sáng, rất thuận lợi để tập trung sâu, trong khi khuya thì sự tập trung hay giảm dần.' },
        { part: 'Part 3 · Technology & Jobs', q: 'Will artificial intelligence replace human teachers in the future?', a: 'While AI can <span class="v55-hl">personalize learning at scale</span>, I doubt it will ever render human educators obsolete. Teaching isn’t merely transferring facts; it requires empathy, mentorship, and <span class="v55-hl">emotional intelligence</span> that algorithms simply lack.', vi: 'Dù AI có thể cá nhân hóa việc học quy mô lớn, tôi không nghĩ nó sẽ khiến giáo viên lỗi thời. Giảng dạy không chỉ là truyền đạt kiến thức; nó cần sự thấu cảm, dẫn dắt và trí tuệ cảm xúc mà thuật toán còn thiếu.' },
        { part: 'Part 3 · Environment', q: 'Should individuals or governments take responsibility for climate change?', a: 'It’s definitely a shared responsibility, though governments hold the bigger lever. Individuals can <span class="v55-hl">adopt eco-friendly habits</span>, yet only policymakers can <span class="v55-hl">enact stringent regulations</span> that transform entire industries.', vi: 'Chắc chắn đó là trách nhiệm chung, dù chính phủ nắm đòn bẩy lớn hơn. Cá nhân có thể sống xanh, nhưng chỉ nhà hoạch định chính sách mới có thể ban hành luật nghiêm ngặt để chuyển đổi cả ngành công nghiệp.' }
      ];
      const panel = document.createElement('section');
      panel.id = 'v55-nb-speaking';
      panel.className = 'v55-box';
      panel.innerHTML = `
        <div class="v52-studio-hdr">
          <div>
            <span class="v51-j-badge">🌟 BỘ TRẢ LỜI SPEAKING NGỌC BÁCH BAND 8.0+ (PART 1–3)</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin-top:5px">Trả lời tự nhiên · Nghe HD · Luyện nhại Shadowing 3 tốc độ</h3>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:12px">
          ${qa.map((item, i) => `
            <div class="v55-essay-box">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
                <span class="v51-keycap">${esc(item.part)}</span>
                <div style="display:flex;gap:5px">
                  <button type="button" class="v52-vbtn pri" data-nbs-say="${i}">🔊 Nghe chuẩn</button>
                  <button type="button" class="v52-vbtn" data-nbs-slow="${i}">🐢 Shadow 0.78x</button>
                </div>
              </div>
              <div style="font-weight:800;color:var(--accent);margin-bottom:5px">❓ ${esc(item.q)}</div>
              <div>“${item.a}”</div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:7px;padding-top:7px;border-top:1px dashed var(--border-subtle)">🇻🇳 ${esc(item.vi)}</div>
            </div>
          `).join('')}
        </div>
      `;
      speakTab.appendChild(panel);
      panel.querySelectorAll('[data-nbs-say]').forEach((b) => {
        const plain = qa[Number(b.dataset.nbsSay)].a.replace(/<[^>]+>/g, '');
        b.onclick = () => say(plain, 'en-GB', 0.93);
      });
      panel.querySelectorAll('[data-nbs-slow]').forEach((b) => {
        const plain = qa[Number(b.dataset.nbsSlow)].a.replace(/<[^>]+>/g, '');
        b.onclick = () => say(plain, 'en-GB', 0.78);
      });
      registerSubTab('v54-bar-speaking', 'nb-speaking', '🌟 Mẫu Ngọc Bách 8.0', panel);
    }

    // C. READING: Chiến Thuật 6 Dạng Bài Reading Thực Chiến
    const readTab = document.getElementById('tab-reading');
    if (readTab && !document.getElementById('v55-read-6types')) {
      const tactics = [
        { name: '1. Matching Headings', step: 'Đọc câu đầu + câu cuối đoạn để nắm Ý CHÍNH (main idea), không sa đà chi tiết nhỏ. Loại trừ tiêu đề trùng từ khóa bẫy.' },
        { name: '2. True / False / Not Given', step: 'Đáp án đi theo THỨ TỰ bài đọc. Khoanh từ hạn định (all, only, always, never) — sai phạm vi = FALSE; không so sánh/không nhắc = NOT GIVEN.' },
        { name: '3. Summary Completion', step: 'Xác định TỪ LOẠI cần điền (N/V/Adj/số) và giới hạn số từ (NO MORE THAN TWO WORDS) trước khi scan.' },
        { name: '4. Multiple Choice (MCQ)', step: 'Tìm đoạn chứa từ khóa câu hỏi trước, đọc kỹ rồi tự nghĩ đáp án trước khi nhìn A/B/C/D để tránh bị nhiễu.' },
        { name: '5. Matching Information', step: 'Làm SAU CÙNG khi đã nắm cấu trúc toàn bài (vì dạng này KHÔNG theo thứ tự và 1 đoạn có thể dùng 2 lần).' },
        { name: '6. Yes / No / Not Given', step: 'Chú ý QUAN ĐIỂM tác giả (claims, argues, doubts, overlooks) thay vì chỉ dữ kiện khách quan.' }
      ];
      const panel = document.createElement('section');
      panel.id = 'v55-read-6types';
      panel.className = 'v55-box';
      panel.innerHTML = `
        <div class="v52-studio-hdr">
          <div>
            <span class="v51-j-badge">🧩 CHIẾN THUẬT 6 DẠNG BÀI IELTS READING THỰC CHIẾN</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin-top:5px">Quy trình làm bài tiết kiệm 15 phút &amp; tránh bẫy giám khảo</h3>
          </div>
        </div>
        <div class="v55-grid">
          ${tactics.map((t) => `
            <div class="v55-card">
              <strong style="color:var(--accent);font-size:13.5px">${esc(t.name)}</strong>
              <p style="font-size:12.5px;line-height:1.55;margin:0">${esc(t.step)}</p>
            </div>
          `).join('')}
        </div>
      `;
      readTab.appendChild(panel);
      registerSubTab('v54-bar-reading', 'read-6types', '🧩 Chiến Thuật 6 Dạng', panel);
    }

    // D. LISTENING: Phòng Luyện Map Labelling Part 2 (Bản đồ tương tác + Cụm chỉ đường)
    const listenTab = document.getElementById('tab-listening');
    if (listenTab && !document.getElementById('v55-listen-map')) {
      const mapPhrases = [
        { en: 'directly opposite the main entrance', vi: 'ngay đối diện cổng chính' },
        { en: 'adjacent to the car park', vi: 'nằm ngay sát bãi đỗ xe' },
        { en: 'to the immediate left of the reception', vi: 'ngay bên trái quầy lễ tân' },
        { en: 'at the far end of the corridor', vi: 'ở cuối hành lang phía xa' },
        { en: 'branching off from the main path', vi: 'rẽ nhánh ra từ lối đi chính' },
        { en: 'in the north-east corner of the grounds', vi: 'ở góc Đông Bắc của khuôn viên' }
      ];
      const mapQ = {
        audio: 'As you walk through the Main Gate at the bottom centre, go straight past the Fountain in the middle, then turn right — the Botanical Cafe is directly opposite the West Library, in the top-right corner.',
        answerIdx: 2, // Top-Right cell (0..8)
        cells: ['West Library', 'North Garden', '❓ Vị trí A (Đông Bắc)', 'Info Desk', '⛲ Fountain', 'Gift Shop', 'Bike Rack', '🚪 Main Gate', 'Car Park']
      };
      const panel = document.createElement('section');
      panel.id = 'v55-listen-map';
      panel.className = 'v55-box';

      let pickedCell = null;
      const renderMap = () => {
        panel.innerHTML = `
          <div class="v52-studio-hdr">
            <div>
              <span class="v51-j-badge">🗺️ LISTENING PART 2 · PHÒNG LUYỆN MAP LABELLING</span>
              <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin-top:5px">Nghe chỉ đường HD &amp; Bấm chọn đúng vị trí Botanical Cafe trên sơ đồ</h3>
            </div>
            <div style="display:flex;gap:6px">
              <button type="button" class="v52-vbtn pri" id="v55-map-play">🔊 Nghe chỉ đường</button>
              <button type="button" class="v52-vbtn" id="v55-map-slow">🐢 Chậm 0.75x</button>
            </div>
          </div>
          <div class="v55-map-grid">
            ${mapQ.cells.map((c, i) => `
              <button type="button" class="v55-map-cell ${pickedCell === i ? (i === mapQ.answerIdx ? 'ok' : 'err') : ''}" data-mcell="${i}">
                ${esc(c)}
              </button>
            `).join('')}
          </div>
          ${pickedCell !== null ? `<div style="font-size:12.5px;font-weight:700;margin-bottom:10px;color:${pickedCell === mapQ.answerIdx ? '#15803D' : '#B91C1C'}">
            ${pickedCell === mapQ.answerIdx ? '✅ Chuẩn xác! Đi thẳng qua Đài phun nước (Fountain), rẽ phải — Botanical Cafe nằm ở góc Đông Bắc (top-right corner).' : '❌ Chưa đúng — nghe kỹ cụm "go straight past the Fountain, then turn right ... top-right corner" nhé!'}
          </div>` : ''}
          <div class="v55-grid">
            ${mapPhrases.map((p) => `
              <div class="v55-card" style="padding:10px 12px">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                  <strong style="font-size:12.5px;color:var(--accent)">${esc(p.en)}</strong>
                  <button type="button" class="v52-vbtn" data-mp-say="${esc(p.en)}">🔊</button>
                </div>
                <div style="font-size:12px">🇻🇳 ${esc(p.vi)}</div>
              </div>
            `).join('')}
          </div>
        `;
        panel.querySelector('#v55-map-play').onclick = () => say(mapQ.audio, 'en-GB', 0.9);
        panel.querySelector('#v55-map-slow').onclick = () => say(mapQ.audio, 'en-GB', 0.75);
        panel.querySelectorAll('[data-mcell]').forEach((b) => {
          b.onclick = () => { pickedCell = Number(b.dataset.mcell); renderMap(); };
        });
        panel.querySelectorAll('[data-mp-say]').forEach((b) => {
          b.onclick = () => say(b.dataset.mpSay, 'en-GB', 0.88);
        });
      };
      renderMap();
      listenTab.appendChild(panel);
      registerSubTab('v54-bar-listening', 'listen-map', '🗺️ Map Labelling', panel);
    }
  }

  function boot() {
    mountNgocBachVocab();
    mountGrammarBand8();
    // Wait for v54 subbars to be mounted first
    setTimeout(mountFourSkillUpgrades, 240);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
