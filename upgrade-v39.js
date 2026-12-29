(() => {
  'use strict';

  const LS_STATE_KEY = 'lexiband_75_v2';
  const LS_POS_DONE = 'lexiband_v39_pos_done';
  const LS_READ_NOTES = 'lexiband_v39_read_notes';
  const LS_SURGERY_DONE = 'lexiband_v39_surgery_done';
  const LS_PREPTRAP_DONE = 'lexiband_v40_preptrap_done';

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
    if (typeof window.addXp === 'function') window.addXp(pts);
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

  // =========================================================================
  // 1. MODULE: VOCAB POS & WORD FAMILY LAB (window.__renderPosLab)
  // =========================================================================
  const POS_BLUEPRINTS = [
    {
      pos: 'n', title: 'Danh từ (Noun — n)', color: 'sky',
      suffixes: ['-tion / -sion', '-ment', '-ness', '-ity', '-ance / -ence', '-ship', '-ist / -ism'],
      slots: ['a / an / the + [Adj] + N', 'my / their / this + N', 'N làm Chủ ngữ (S) đứng trước V', 'Sau giới từ (in, of, for, on) + N'],
      trap: 'Lỗi mất điểm: Quên số nhiều (-s/-es) hoặc thiếu mạo từ (a/an/the) trước danh từ đếm được số ít (vd: sai "government should build park" → đúng "build a park / build parks").'
    },
    {
      pos: 'v', title: 'Động từ (Verb — v)', color: 'emerald',
      suffixes: ['-ize / -ise', '-ify', '-ate', '-en'],
      slots: ['S + V (chia thì & hòa hợp số ít/nhiều)', 'can / will / should / must + V nguyên mẫu', 'want / need / fail / tend + to V', 'enjoy / avoid / consider / by + V-ing'],
      trap: 'Lỗi mất điểm: Nhầm tính từ/danh từ làm động từ chính (vd: sai "I am agree" → đúng "I agree"), hoặc thiếu -s ngôi thứ 3 số ít ("technology help" → "helps").'
    },
    {
      pos: 'adj', title: 'Tính từ (Adjective — adj)', color: 'indigo',
      suffixes: ['-ous', '-ive', '-al / -ical', '-ful / -less', '-able / -ible', '-ent / -ant'],
      slots: ['be / become / remain / seem + Adj', 'a / an / the + Adj + N', 'make / find / keep + O + Adj', 'Adv + Adj (highly effective)'],
      trap: 'Lỗi mất điểm: Dùng -ed (chỉ cảm xúc người) lẫn với -ing (chỉ tính chất sự vật) (vd: "The lesson was bored" → "boring"); ghép "more easier" (so sánh kép).'
    },
    {
      pos: 'adv', title: 'Trạng từ (Adverb — adv)', color: 'purple',
      suffixes: ['-ly', '-ward(s)', '-wise', 'fast / hard / well'],
      slots: ['V + Adv (rose dramatically)', 'Adv + V (significantly reduces)', 'Adv + Adj (increasingly important)', 'Adv đầu câu + dấu phẩy (Consequently, ...)'],
      trap: 'Lỗi mất điểm: Đặt trạng từ tần suất sai chỗ hoặc quên -ly khi bổ nghĩa cho động từ ("increase sharp" → "increase sharply"). Ngoại lệ: friendly, costly, likely là TÍNH TỪ!'
    },
    {
      pos: 'prep', title: 'Giới từ (Preposition — prep)', color: 'slate',
      suffixes: ['in / on / at', 'by / via / with', 'despite / in spite of', 'due to / because of'],
      slots: ['prep + Danh từ / Cụm danh từ', 'prep + V-ing (by investing in...)', 'Đi kèm cố định: rely on, access to, impact on'],
      trap: 'Lỗi mất điểm: Nhầm "despite + mệnh đề" (sai: "despite it rained" → đúng: "despite the rain / although it rained"); thừa giới từ ("discuss about", "depend of").'
    },
    {
      pos: 'conj', title: 'Liên từ & Từ nối (Conjunction — conj)', color: 'cyan',
      suffixes: ['although / though', 'whereas / while', 'however / moreover', 'therefore / thus'],
      slots: ['Although S + V, S + V (nối 2 mệnh đề)', 'S + V. However, S + V. (nối 2 câu)', 'N1 whereas N2 (tương phản trực tiếp)'],
      trap: 'Lỗi mất điểm: Dùng kép "Although... but..." hoặc "Because... so..." — lỗi GRA Band 5.0 kinh điển của thí sinh Việt Nam!'
    },
    {
      pos: 'pron', title: 'Đại từ (Pronoun — pron)', color: 'zinc',
      suffixes: ['it / they / this / these', 'who / which / that / whose', 'one / those who'],
      slots: ['Đại từ quy chiếu (This trend..., Such measures...)', 'Mệnh đề quan hệ: N người + who, N vật + which', 'Sở hữu: their + N, its + N (không phải it’s!)'],
      trap: 'Lỗi mất điểm: Dùng "they/it" mơ hồ không rõ thay cho danh từ nào (trừ điểm CC — Cohesion), hoặc lạm dụng "I/you/we" trong văn học thuật Task 2.'
    },
    {
      pos: 'colloc', title: 'Cụm ĐT & Collocation (phr.v / colloc)', color: 'teal',
      suffixes: ['V + N (mitigate risks)', 'Adj + N (viable solution)', 'V + prep (cut down on)', 'Idioms (Speaking)'],
      slots: ['Không dịch từng chữ từ tiếng Việt!', 'Học theo cả cụm để đảm bảo LR Band 7.0–8.5', 'Tránh dùng Idiom văn nói trong Writing Task 2'],
      trap: 'Lỗi mất điểm: Ghép từ sai collocation (vd: sai "do a mistake / big rain" → đúng "make a mistake / heavy rain").'
    }
  ];

  // 120+ IELTS Academic Word Family Matrix (Topic tagged)
  const WORD_FAMILY_MATRIX = [
    ['sustainability', 'sustain', 'sustainable', 'sustainably', 'bền vững', 'Environment'],
    ['pollution / pollutant', 'pollute', 'polluted / polluting', '', 'ô nhiễm', 'Environment'],
    ['conservation', 'conserve', 'conservative', 'conservatively', 'bảo tồn', 'Environment'],
    ['emission', 'emit', 'emissive', '', 'phát thải', 'Environment'],
    ['deforestation', 'deforest', 'deforested', '', 'phá rừng', 'Environment'],
    ['degradation', 'degrade', 'degraded / degrading', '', 'suy thoái', 'Environment'],
    ['renewal', 'renew', 'renewable', '', 'tái tạo', 'Environment'],
    ['biodiversity', '', 'biodiverse', '', 'đa dạng sinh học', 'Environment'],
    ['contamination', 'contaminate', 'contaminated', '', 'nhiễm bẩn', 'Environment'],
    ['erosion', 'erode', 'erosive', '', 'xói mòn', 'Environment'],
    ['scarcity', '', 'scarce', 'scarcely', 'khan hiếm', 'Environment'],
    ['hazard', 'hazard', 'hazardous', 'hazardously', 'nguy hiểm', 'Environment'],
    ['environment', '', 'environmental', 'environmentally', 'môi trường', 'Environment'],
    ['consumption', 'consume', 'consumable', '', 'tiêu thụ', 'Environment'],
    ['preservation', 'preserve', 'preserved', '', 'gìn giữ', 'Environment'],
    ['education / educator', 'educate', 'educational', 'educationally', 'giáo dục', 'Education'],
    ['literacy', '', 'literate', '', 'biết chữ / năng lực đọc', 'Education'],
    ['proficiency', '', 'proficient', 'proficiently', 'thành thạo', 'Education'],
    ['fluency', '', 'fluent', 'fluently', 'trôi chảy', 'Education'],
    ['discipline', 'discipline', 'disciplined', '', 'kỷ luật', 'Education'],
    ['attainment', 'attain', 'attainable', '', 'đạt được', 'Education'],
    ['qualification', 'qualify', 'qualified', '', 'bằng cấp', 'Education'],
    ['specialization', 'specialize', 'specialized / specific', 'specifically', 'chuyên môn hóa', 'Education'],
    ['motivation', 'motivate', 'motivational / motivated', '', 'động lực', 'Education'],
    ['assessment', 'assess', 'assessable', '', 'đánh giá', 'Education'],
    ['comprehension', 'comprehend', 'comprehensive', 'comprehensively', 'hiểu toàn diện', 'Education'],
    ['concentration', 'concentrate', 'concentrated', '', 'tập trung', 'Education'],
    ['achievement', 'achieve', 'achievable', '', 'thành tựu', 'Education'],
    ['participation', 'participate', 'participatory', '', 'tham gia', 'Education'],
    ['innovation', 'innovate', 'innovative', 'innovatively', 'đổi mới', 'Technology'],
    ['automation', 'automate', 'automated / automatic', 'automatically', 'tự động hóa', 'Technology'],
    ['digitalization', 'digitize', 'digital', 'digitally', 'số hóa', 'Technology'],
    ['technology', '', 'technological', 'technologically', 'công nghệ', 'Technology'],
    ['efficiency', '', 'efficient', 'efficiently', 'hiệu quả', 'Technology'],
    ['optimization', 'optimize', 'optimal', 'optimally', 'tối ưu', 'Technology'],
    ['accessibility', 'access', 'accessible', 'accessibly', 'tiếp cận', 'Technology'],
    ['interaction', 'interact', 'interactive', 'interactively', 'tương tác', 'Technology'],
    ['integration', 'integrate', 'integrated / integral', '', 'tích hợp', 'Technology'],
    ['transformation', 'transform', 'transformative', '', 'chuyển đổi', 'Technology'],
    ['advancement', 'advance', 'advanced', '', 'tiến bộ', 'Technology'],
    ['utilization', 'utilize', 'utilitarian', '', 'tận dụng', 'Technology'],
    ['reliability', 'rely', 'reliable', 'reliably', 'đáng tin cậy', 'Technology'],
    ['modernization', 'modernize', 'modern', '', 'hiện đại hóa', 'Technology'],
    ['economy / economics', 'economize', 'economic / economical', 'economically', 'kinh tế', 'Economy'],
    ['employment / employee', 'employ', 'employable / employed', '', 'việc làm', 'Economy'],
    ['unemployment', 'employ', 'unemployed', '', 'thất nghiệp', 'Economy'],
    ['investment / investor', 'invest', 'investigative', '', 'đầu tư', 'Economy'],
    ['production / productivity', 'produce', 'productive', 'productively', 'sản xuất, năng suất', 'Economy'],
    ['competition / competitor', 'compete', 'competitive', 'competitively', 'cạnh tranh', 'Economy'],
    ['affordability', 'afford', 'affordable', 'affordably', 'vừa túi tiền', 'Economy'],
    ['profitability', 'profit', 'profitable', 'profitably', 'lợi nhuận', 'Economy'],
    ['prosperity', 'prosper', 'prosperous', 'prosperously', 'thịnh vượng', 'Economy'],
    ['poverty', 'impoverish', 'impoverished / poor', '', 'nghèo đói', 'Economy'],
    ['commercialization', 'commercialize', 'commercial', 'commercially', 'thương mại hóa', 'Economy'],
    ['industrialization', 'industrialize', 'industrial', 'industrially', 'công nghiệp hóa', 'Economy'],
    ['subsidy', 'subsidize', 'subsidized', '', 'trợ cấp', 'Economy'],
    ['incentive', 'incentivize', 'incentivized', '', 'động lực / ưu đãi', 'Economy'],
    ['privatization', 'privatize', 'private', 'privately', 'tư nhân hóa', 'Economy'],
    ['compensation', 'compensate', 'compensatory', '', 'bồi thường', 'Economy'],
    ['flexibility', 'flex', 'flexible', 'flexibly', 'linh hoạt', 'Economy'],
    ['growth', 'grow', 'growing', '', 'tăng trưởng', 'Economy'],
    ['stability', 'stabilize', 'stable', 'stably', 'ổn định', 'Economy'],
    ['health', '', 'healthy', 'healthily', 'sức khỏe', 'Health'],
    ['nutrition / nutrient', 'nourish', 'nutritious / nutritional', '', 'dinh dưỡng', 'Health'],
    ['prevention', 'prevent', 'preventive / preventable', '', 'phòng ngừa', 'Health'],
    ['treatment', 'treat', 'treatable', '', 'điều trị', 'Health'],
    ['recovery', 'recover', 'recoverable', '', 'phục hồi', 'Health'],
    ['resilience', '', 'resilient', 'resiliently', 'bền bỉ tinh thần', 'Health'],
    ['addiction', '', 'addictive / addicted', '', 'nghiện', 'Health'],
    ['vulnerability', '', 'vulnerable', 'vulnerably', 'dễ tổn thương', 'Health'],
    ['psychology', '', 'psychological', 'psychologically', 'tâm lý', 'Health'],
    ['deficiency', '', 'deficient', '', 'thiếu hụt', 'Health'],
    ['deterioration', 'deteriorate', 'deteriorating', '', 'xấu đi', 'Health'],
    ['severity', '', 'severe', 'severely', 'nghiêm trọng', 'Health'],
    ['relaxation', 'relax', 'relaxing / relaxed', '', 'thư giãn', 'Health'],
    ['urbanization', 'urbanize', 'urban', '', 'đô thị hóa', 'Society'],
    ['migration / migrant', 'migrate', 'migratory', '', 'di cư', 'Society'],
    ['population', 'populate', 'populous', '', 'dân số', 'Society'],
    ['congestion', 'congest', 'congested', '', 'tắc nghẽn', 'Society'],
    ['residence / resident', 'reside', 'residential', '', 'cư trú', 'Society'],
    ['diversity', 'diversify', 'diverse', 'diversely', 'đa dạng', 'Society'],
    ['equality', 'equalize', 'equal', 'equally', 'bình đẳng', 'Society'],
    ['inequality', '', 'unequal', 'unequally', 'bất bình đẳng', 'Society'],
    ['equity', '', 'equitable', 'equitably', 'công bằng', 'Society'],
    ['disparity', '', 'disparate', '', 'chênh lệch', 'Society'],
    ['discrimination', 'discriminate', 'discriminatory', '', 'phân biệt đối xử', 'Society'],
    ['polarization', 'polarize', 'polarized', '', 'phân cực', 'Society'],
    ['globalization', 'globalize', 'global', 'globally', 'toàn cầu hóa', 'Society'],
    ['tolerance', 'tolerate', 'tolerant / tolerable', 'tolerantly', 'khoan dung', 'Society'],
    ['community', '', 'communal', 'communally', 'cộng đồng', 'Society'],
    ['culture', '', 'cultural', 'culturally', 'văn hóa', 'Society'],
    ['volunteer', 'volunteer', 'voluntary', 'voluntarily', 'tình nguyện', 'Society'],
    ['government / governance', 'govern', 'governmental', '', 'chính phủ', 'Policy'],
    ['regulation / regulator', 'regulate', 'regulatory', '', 'quy định', 'Policy'],
    ['legislation', 'legislate', 'legislative', 'legislatively', 'luật pháp', 'Policy'],
    ['enforcement', 'enforce', 'enforceable', '', 'thực thi', 'Policy'],
    ['implementation', 'implement', 'implemented', '', 'triển khai', 'Policy'],
    ['restriction', 'restrict', 'restrictive', 'restrictively', 'hạn chế', 'Policy'],
    ['prohibition', 'prohibit', 'prohibitive', 'prohibitively', 'cấm đoán', 'Policy'],
    ['compliance', 'comply', 'compliant', '', 'tuân thủ', 'Policy'],
    ['accountability', 'account', 'accountable', '', 'trách nhiệm giải trình', 'Policy'],
    ['transparency', '', 'transparent', 'transparently', 'minh bạch', 'Policy'],
    ['allocation', 'allocate', 'allocative', '', 'phân bổ', 'Policy'],
    ['intervention', 'intervene', 'interventionist', '', 'can thiệp', 'Policy'],
    ['authority', 'authorize', 'authoritative', '', 'thẩm quyền', 'Policy'],
    ['responsibility', '', 'responsible', 'responsibly', 'trách nhiệm', 'Policy'],
    ['crime / criminal', 'criminalize', 'criminal', 'criminally', 'tội phạm', 'Policy'],
    ['security', 'secure', 'secure', 'securely', 'an ninh', 'Policy'],
    ['democracy', 'democratize', 'democratic', 'democratically', 'dân chủ', 'Policy'],
    ['analysis / analyst', 'analyze', 'analytical', 'analytically', 'phân tích', 'Academic'],
    ['benefit', 'benefit', 'beneficial', 'beneficially', 'lợi ích', 'Academic'],
    ['significance', 'signify', 'significant', 'significantly', 'đáng kể', 'Academic'],
    ['consequence', '', 'consequential', 'consequently', 'hậu quả', 'Academic'],
    ['complexity', 'complicate', 'complex / complicated', '', 'phức tạp', 'Academic'],
    ['clarity', 'clarify', 'clear', 'clearly', 'rõ ràng', 'Academic'],
    ['coherence', '', 'coherent', 'coherently', 'mạch lạc', 'Academic'],
    ['consistency', 'consist', 'consistent', 'consistently', 'nhất quán', 'Academic'],
    ['credibility', 'credit', 'credible', 'credibly', 'độ tin cậy', 'Academic'],
    ['controversy', '', 'controversial', 'controversially', 'tranh cãi', 'Academic'],
    ['persuasion', 'persuade', 'persuasive', 'persuasively', 'thuyết phục', 'Academic'],
    ['evaluation', 'evaluate', 'evaluative', '', 'đánh giá', 'Academic'],
    ['comparison', 'compare', 'comparative / comparable', 'comparatively', 'so sánh', 'Academic'],
    ['priority', 'prioritize', 'prior', '', 'ưu tiên', 'Academic'],
    ['viability', '', 'viable', 'viably', 'khả thi', 'Academic'],
    ['pragmatism', '', 'pragmatic', 'pragmatically', 'thực tế', 'Academic'],
    ['emphasis', 'emphasize', 'emphatic', 'emphatically', 'nhấn mạnh', 'Academic'],
    ['simplification', 'simplify', 'simple / simplistic', 'simply', 'đơn giản hóa', 'Academic'],
    ['fluctuation', 'fluctuate', 'fluctuating', '', 'dao động', 'Academic'],
    ['variation / variety', 'vary', 'various / variable', 'variously', 'biến đổi', 'Academic'],
    ['reliance', 'rely', 'reliable / reliant', 'reliably', 'dựa vào', 'Academic'],
    ['urgency', '', 'urgent', 'urgently', 'khẩn cấp', 'Academic']
  ];

  // 45 Interactive Word Form Cloze Drills
  const WORD_FORM_DRILLS = [
    { id: 'pf1', s: 'Governments must promote ___ development to protect future generations.', root: 'SUSTAIN', clue: 'Sau động từ "promote" + trước danh từ "development" → cần TÍNH TỪ (adj)', ans: 'sustainable', opts: ['sustain', 'sustainability', 'sustainable', 'sustainably'], exp: 'Cụm "sustainable development" (phát triển bền vững) — cần tính từ đứng trước danh từ "development".' },
    { id: 'pf2', s: 'Air pollution has risen ___ in rapidly growing Asian megacities.', root: 'SIGNIFY', clue: 'Đứng sau động từ "has risen" → cần TRẠNG TỪ (adv)', ans: 'significantly', opts: ['significant', 'significantly', 'significance', 'signify'], exp: 'Bổ nghĩa cho động từ "rise" (tăng như thế nào?) phải dùng trạng từ "significantly".' },
    { id: 'pf3', s: 'The ___ of plastic waste requires coordinated international policies.', root: 'REDUCE', clue: 'Đứng giữa "The" và "of" → chắc chắn cần DANH TỪ (n)', ans: 'reduction', opts: ['reduce', 'reducible', 'reduced', 'reduction'], exp: 'Cấu trúc danh từ hóa: "The + [N] + of + [N]" → "The reduction of plastic waste".' },
    { id: 'pf4', s: 'Many rural families cannot ___ private tuition fees in large cities.', root: 'AFFORDABLE', clue: 'Sau động từ khuyết thiếu "cannot" → cần ĐỘNG TỪ nguyên mẫu (v)', ans: 'afford', opts: ['afford', 'affordable', 'affordability', 'affordably'], exp: 'Sau modal verb "can/cannot/will/should" luôn dùng động từ nguyên mẫu không "to".' },
    { id: 'pf5', s: 'Strict environmental laws help ___ industrial emissions.', root: 'REGULATION', clue: 'Sau "help" + trước tân ngữ "industrial emissions" → cần ĐỘNG TỪ (v)', ans: 'regulate', opts: ['regulation', 'regulatory', 'regulate', 'regulated'], exp: 'Cấu trúc "help + (to) V" → cần động từ "regulate" (điều tiết, kiểm soát).' },
    { id: 'pf6', s: 'Students show much higher ___ when lessons include real-world projects.', root: 'MOTIVATE', clue: 'Sau tính từ "higher" → cần DANH TỪ (n)', ans: 'motivation', opts: ['motivate', 'motivational', 'motivated', 'motivation'], exp: 'Tính từ so sánh "higher" bổ nghĩa cho danh từ "motivation" (động lực học tập).' },
    { id: 'pf7', s: 'Automated factories operate far more ___ than manual assembly lines.', root: 'EFFICIENCY', clue: 'Bổ nghĩa cho động từ "operate" sau "more" → cần TRẠNG TỪ (adv)', ans: 'efficiently', opts: ['efficient', 'efficiency', 'efficiently', 'effect'], exp: '"operate + more + ADV": diễn tả hành động diễn ra hiệu quả hơn → "efficiently".' },
    { id: 'pf8', s: 'Long-term exposure to air ___ severely damages lung function.', root: 'POLLUTE', clue: 'Đứng sau "air" tạo cụm danh từ chủ ngữ → cần DANH TỪ (n)', ans: 'pollution', opts: ['pollute', 'polluted', 'polluting', 'pollution'], exp: 'Chủ ngữ là cụm danh từ "air pollution" (ô nhiễm không khí).' },
    { id: 'pf9', s: 'High housing costs remain a ___ barrier for young graduates.', root: 'SUBSTANCE', clue: 'Giữa mạo từ "a" và danh từ "barrier" → cần TÍNH TỪ (adj)', ans: 'substantial', opts: ['substance', 'substantial', 'substantially', 'substantiate'], exp: 'Khung "a + Adj + N" → "a substantial barrier" (rào cản đáng kể).' },
    { id: 'pf10', s: 'Solar and wind power are widely regarded as ___ energy alternatives.', root: 'RENEW', clue: 'Trước cụm danh từ "energy alternatives" → cần TÍNH TỪ (adj)', ans: 'renewable', opts: ['renew', 'renewal', 'renewable', 'renewably'], exp: 'Collocation chuẩn Band 8.0: "renewable energy" (năng lượng tái tạo).' },
    { id: 'pf11', s: 'Early childhood ___ strongly influences lifelong career opportunities.', root: 'EDUCATE', clue: 'Sau tính từ "childhood" làm chủ ngữ của "influences" → cần DANH TỪ (n)', ans: 'education', opts: ['educate', 'educational', 'educator', 'education'], exp: '"Early childhood education" (giáo dục mầm non) là cụm danh từ làm chủ ngữ số ít.' },
    { id: 'pf12', s: 'It is ___ imperative that cities invest in public rail networks.', root: 'ECONOMIC', clue: 'Đứng trước tính từ "imperative" → cần TRẠNG TỪ (adv)', ans: 'economically', opts: ['economy', 'economic', 'economical', 'economically'], exp: 'Trước tính từ "imperative" phải dùng trạng từ "economically" (về mặt kinh tế).' },
    { id: 'pf13', s: 'Excessive screen time can be ___ to teenagers’ sleep quality.', root: 'DETRIMENT', clue: 'Sau "be" và trước "to" → cần TÍNH TỪ (adj)', ans: 'detrimental', opts: ['detriment', 'detrimental', 'detrimentally', 'detrimented'], exp: 'Collocation vàng IELTS: "be detrimental to" (có hại cho).' },
    { id: 'pf14', s: 'Digital tools have ___ transformed how modern employees collaborate.', root: 'FUNDAMENT', clue: 'Giữa trợ động từ "have" và động từ chính "transformed" → cần TRẠNG TỪ (adv)', ans: 'fundamentally', opts: ['fundamental', 'fundament', 'fundamentally', 'fundamentals'], exp: 'Khung "have + ADV + V3" → "have fundamentally transformed".' },
    { id: 'pf15', s: 'Equal ___ to healthcare should be guaranteed for every citizen.', root: 'ACCESSIBLE', clue: 'Sau tính từ "Equal" làm chủ ngữ → cần DANH TỪ (n)', ans: 'access', opts: ['access', 'accessible', 'accessibly', 'accessed'], exp: 'Collocation chuẩn: "equal access to something" (quyền tiếp cận bình đẳng).' },
    { id: 'pf16', s: 'Rapid ___ often puts heavy strain on urban water and sewage networks.', root: 'URBAN', clue: 'Làm chủ ngữ trước động từ số ít "puts" → cần DANH TỪ (n)', ans: 'urbanization', opts: ['urban', 'urbanize', 'urbanized', 'urbanization'], exp: '"Rapid urbanization" (đô thị hóa nhanh chóng) là danh từ không đếm được đi với "puts".' },
    { id: 'pf17', s: 'Parents play a ___ role in shaping children’s reading habits.', root: 'DECIDE', clue: 'Giữa "a" và "role" → cần TÍNH TỪ (adj)', ans: 'decisive', opts: ['decide', 'decision', 'decisive', 'decisively'], exp: 'Collocation ăn điểm: "play a decisive role" (đóng vai trò quyết định).' },
    { id: 'pf18', s: 'Companies should ___ employees who commute by bicycle or electric bus.', root: 'INCENTIVE', clue: 'Sau "should" → cần ĐỘNG TỪ nguyên mẫu (v)', ans: 'incentivize', opts: ['incentive', 'incentivize', 'incentivized', 'incentives'], exp: 'Sau modal verb "should" phải dùng động từ "incentivize" (khuyến khích, tạo động lực).' },
    { id: 'pf19', s: 'Greater financial ___ helps young adults become independent sooner.', root: 'STABLE', clue: 'Sau tính từ "financial" → cần DANH TỪ (n)', ans: 'stability', opts: ['stable', 'stabilize', 'stably', 'stability'], exp: '"financial stability" (sự ổn định tài chính) là cụm danh từ chuẩn học thuật.' },
    { id: 'pf20', s: 'The survey revealed a ___ decline in daily newspaper readership.', root: 'DRAMA', clue: 'Giữa "a" và "decline" → cần TÍNH TỪ (adj)', ans: 'dramatic', opts: ['drama', 'dramatic', 'dramatically', 'dramatize'], exp: 'Task 1 mẫu: "a dramatic decline" (một sự sụt giảm mạnh).' },
    { id: 'pf21', s: 'The government wants to ___ public transport fees for low-income workers.', root: 'SUBSIDY', clue: 'Sau "wants to" → cần ĐỘNG TỪ nguyên mẫu (v)', ans: 'subsidize', opts: ['subsidy', 'subsidize', 'subsidized', 'subsidiary'], exp: 'Cấu trúc "want to + V" → "subsidize" (trợ cấp).' },
    { id: 'pf22', s: 'Elderly residents are particularly ___ to extreme summer heatwaves.', root: 'VULNERABILITY', clue: 'Sau "are particularly" → cần TÍNH TỪ (adj)', ans: 'vulnerable', opts: ['vulnerability', 'vulnerable', 'vulnerably', 'invulnerable'], exp: 'Cụm "be vulnerable to" (dễ bị tổn thương trước).' },
    { id: 'pf23', s: 'Lack of ___ between departments leads to costly project delays.', root: 'COMMUNICATE', clue: 'Sau giới từ "of" → cần DANH TỪ (n)', ans: 'communication', opts: ['communicate', 'communicative', 'communication', 'communicator'], exp: 'Sau "Lack of" luôn dùng danh từ → "Lack of communication".' },
    { id: 'pf24', s: 'Electric vehicles are becoming increasingly ___ for middle-class families.', root: 'AFFORD', clue: 'Sau trạng từ "increasingly" (sau "become") → cần TÍNH TỪ (adj)', ans: 'affordable', opts: ['afford', 'affordability', 'affordable', 'affordably'], exp: 'Cấu trúc "become + adv + adj" → "increasingly affordable".' },
    { id: 'pf25', s: 'Schools must encourage ___ thinking rather than rote memorization.', root: 'ANALYZE', clue: 'Trước danh từ "thinking" → cần TÍNH TỪ (adj)', ans: 'analytical', opts: ['analyze', 'analysis', 'analytical', 'analytically'], exp: 'Collocation Writing Task 2: "analytical thinking" (tư duy phân tích).' },
    { id: 'pf26', s: 'The new policy failed to ___ public concerns about data privacy.', root: 'ADDRESSING', clue: 'Sau "failed to" → cần ĐỘNG TỪ nguyên mẫu (v)', ans: 'address', opts: ['address', 'addressed', 'addressing', 'addressable'], exp: '"fail to + V": "address public concerns" (giải quyết mối lo ngại của công chúng).' },
    { id: 'pf27', s: 'Online courses offer greater ___ for full-time working professionals.', root: 'FLEXIBLE', clue: 'Sau tính từ "greater" → cần DANH TỪ (n)', ans: 'flexibility', opts: ['flexible', 'flexibility', 'flexibly', 'flex'], exp: 'Tính từ "greater" đi với danh từ "flexibility" (sự linh hoạt).' },
    { id: 'pf28', s: 'Nuclear waste remains ___ for thousands of years if stored poorly.', root: 'HAZARD', clue: 'Sau linking verb "remains" → cần TÍNH TỪ (adj)', ans: 'hazardous', opts: ['hazard', 'hazardous', 'hazardously', 'hazards'], exp: 'Sau "remain/become/seem" luôn cần tính từ → "remains hazardous" (vẫn nguy hại).' },
    { id: 'pf29', s: 'His argument was highly ___ because it relied on empirical evidence.', root: 'PERSUADE', clue: 'Sau trạng từ "highly" → cần TÍNH TỪ (adj)', ans: 'persuasive', opts: ['persuade', 'persuasion', 'persuasive', 'persuasively'], exp: '"highly + adj" → "highly persuasive" (vô cùng thuyết phục).' },
    { id: 'pf30', s: 'The ___ of remote work reshaped commercial real estate markets.', root: 'PROLIFERATE', clue: 'Giữa "The" và "of" → cần DANH TỪ (n)', ans: 'proliferation', opts: ['proliferate', 'proliferation', 'prolific', 'proliferating'], exp: '"The proliferation of..." (sự gia tăng bùng nổ của...).' },
    { id: 'pf31', s: 'Strict penalties are necessary to ensure ___ with traffic laws.', root: 'COMPLY', clue: 'Sau động từ "ensure" + trước "with" → cần DANH TỪ (n)', ans: 'compliance', opts: ['comply', 'compliant', 'compliance', 'complied'], exp: 'Collocation chuẩn: "ensure compliance with" (đảm bảo sự tuân thủ đối với).' },
    { id: 'pf32', s: 'Regular physical exercise is ___ for both mental and bodily well-being.', root: 'BENEFIT', clue: 'Sau "is" và trước "for" → cần TÍNH TỪ (adj)', ans: 'beneficial', opts: ['benefit', 'beneficial', 'beneficially', 'beneficiary'], exp: '"be beneficial for/to" (có lợi cho) thay cho "be good for" Band 5.0.' },
    { id: 'pf33', s: 'We must ___ practical long-term solutions over short-term fixes.', root: 'PRIORITY', clue: 'Sau "must" → cần ĐỘNG TỪ nguyên mẫu (v)', ans: 'prioritize', opts: ['priority', 'prior', 'prioritize', 'prioritized'], exp: 'Sau "must" luôn là V nguyên mẫu → "prioritize" (ưu tiên).' },
    { id: 'pf34', s: 'Cultural ___ enriches urban communities and promotes mutual tolerance.', root: 'DIVERSE', clue: 'Sau tính từ "Cultural" làm chủ ngữ → cần DANH TỪ (n)', ans: 'diversity', opts: ['diverse', 'diversify', 'diversely', 'diversity'], exp: '"Cultural diversity" (đa dạng văn hóa) là danh từ chủ ngữ đi với "enriches".' },
    { id: 'pf35', s: 'Unemployment figures fluctuated ___ between 2018 and 2023.', root: 'SLIGHT', clue: 'Sau động từ "fluctuated" → cần TRẠNG TỪ (adv)', ans: 'slightly', opts: ['slight', 'slightly', 'slightness', 'slighted'], exp: 'Task 1 miêu tả động từ biến động phải dùng trạng từ: "fluctuated slightly".' },
    { id: 'pf36', s: 'Stronger public ___ is essential before launching a city-wide tax.', root: 'ACCOUNTABLE', clue: 'Sau tính từ "public" → cần DANH TỪ (n)', ans: 'accountability', opts: ['account', 'accountable', 'accountability', 'accounting'], exp: '"public accountability" (trách nhiệm giải trình công khai).' },
    { id: 'pf37', s: 'The city plans to ___ its outdated bus fleet with electric models.', root: 'MODERN', clue: 'Sau "plans to" → cần ĐỘNG TỪ nguyên mẫu (v)', ans: 'modernize', opts: ['modern', 'modernization', 'modernize', 'modernity'], exp: 'Cấu trúc "plan to + V" → "modernize" (hiện đại hóa).' },
    { id: 'pf38', s: 'Academic success depends heavily on ___ daily study routines.', root: 'CONSISTENCY', clue: 'Trước cụm danh từ "daily study routines" → cần TÍNH TỪ (adj)', ans: 'consistent', opts: ['consist', 'consistency', 'consistent', 'consistently'], exp: 'Trước cụm danh từ cần tính từ "consistent" (đều đặn, nhất quán).' },
    { id: 'pf39', s: 'Poor urban planning can ___ traffic congestion and air pollution.', root: 'INTENSE', clue: 'Sau modal verb "can" → cần ĐỘNG TỪ nguyên mẫu (v)', ans: 'intensify', opts: ['intense', 'intensity', 'intensely', 'intensify'], exp: 'Hậu tố "-ify" tạo động từ: "intensify" (làm trầm trọng/mãnh liệt thêm).' },
    { id: 'pf40', s: 'She speaks English ___ enough to handle complex academic debates.', root: 'FLUENCY', clue: 'Bổ nghĩa cho động từ "speaks" → cần TRẠNG TỪ (adv)', ans: 'fluently', opts: ['fluent', 'fluency', 'fluently', 'fluentness'], exp: 'Khung "speak + O + ADV + enough" → "fluently".' },
    { id: 'pf41', s: 'Deforestation threatens the ___ of thousands of native species.', root: 'SURVIVE', clue: 'Giữa "the" và "of" → cần DANH TỪ (n)', ans: 'survival', opts: ['survive', 'survivor', 'survival', 'surviving'], exp: '"the survival of..." (sự sống còn của...).' },
    { id: 'pf42', s: 'Technological ___ often outpaces government legislation.', root: 'INNOVATE', clue: 'Sau tính từ "Technological" làm chủ ngữ → cần DANH TỪ (n)', ans: 'innovation', opts: ['innovate', 'innovative', 'innovation', 'innovatively'], exp: '"Technological innovation" (đổi mới công nghệ) là cụm danh từ chủ ngữ.' },
    { id: 'pf43', s: 'Tourism generates ___ income for many coastal towns.', root: 'CONSIDER', clue: 'Trước danh từ "income" → cần TÍNH TỪ (adj)', ans: 'considerable', opts: ['consider', 'considerable', 'considerably', 'consideration'], exp: '"considerable income" (nguồn thu nhập đáng kể).' },
    { id: 'pf44', s: 'Independent research requires careful ___ of multiple data sources.', root: 'EVALUATE', clue: 'Sau tính từ "careful" và trước "of" → cần DANH TỪ (n)', ans: 'evaluation', opts: ['evaluate', 'evaluative', 'evaluation', 'evaluator'], exp: '"careful evaluation of..." (sự đánh giá cẩn trọng đối với...).' },
    { id: 'pf45', s: 'The two systems differ ___ in terms of cost and long-term maintenance.', root: 'SUBSTANTIAL', clue: 'Bổ nghĩa cho động từ "differ" → cần TRẠNG TỪ (adv)', ans: 'substantially', opts: ['substance', 'substantial', 'substantially', 'substantive'], exp: '"differ substantially" (khác biệt đáng kể).' }
  ];

  // v40: Quick-reference trap lists (Cambridge IELTS Grammar Traps)
  const PREP_TRAP_UNCOUNT = [
    'advice', 'information', 'equipment', 'furniture', 'luggage', 'baggage', 'research', 'evidence',
    'knowledge', 'progress', 'feedback', 'news', 'traffic', 'pollution', 'waste', 'rubbish',
    'money', 'homework', 'housework', 'software', 'hardware', 'machinery', 'infrastructure',
    'accommodation', 'behaviour', 'electricity', 'unemployment', 'poverty', 'health', 'transport'
  ];
  const PREP_TRAP_TRANSITIVE = [
    ['discuss', 'about'], ['mention', 'about'], ['emphasize', 'on'], ['affect', 'on/to'],
    ['approach', 'to'], ['enter', 'into'], ['reach', 'at/to'], ['marry', 'with'],
    ['attend', 'to/at'], ['comprise', 'of'], ['lack', 'of (khi là V)'], ['contact', 'with'],
    ['address', 'about'], ['request', 'for'], ['resemble', 'to/with'], ['await', 'for'],
    ['answer', 'to'], ['consider', 'about'], ['join', 'in/to'], ['visit', 'to']
  ];
  const PREP_TRAP_DEPS = [
    'impact / effect + ON', 'rely / depend + ON', 'focus / concentrate + ON', 'insist + ON',
    'spend (time/money) + ON', 'access + TO', 'solution / key + TO', 'contribute / lead + TO',
    'vulnerable / immune + TO', 'detrimental / beneficial + TO', 'object / adapt + TO', 'prior + TO',
    'prefer A + TO B', 'addicted / committed + TO', 'invest / result / participate + IN', 'rise / decline + IN',
    'proficient / interested + IN', 'cope / comply / deal + WITH', 'familiar / associated + WITH', 'compatible + WITH',
    'responsible / account + FOR', 'demand / need / desire + FOR', 'substitute / compensate + FOR', 'blamed / praised + FOR',
    'aware / capable / short + OF', 'consist / approve / independent + OF', 'prevent / protect / suffer + FROM', 'benefit / differ / stem + FROM',
    'concerned / enthusiastic + ABOUT', 'debate / argue / worry + ABOUT'
  ];

  // 35 Interactive [C]/[U], [T] & Dependent Preposition Drills
  const PREP_TRAP_DRILLS = [
    { id: 'pt1', cat: '[T] Động từ', s: 'The committee will discuss ___ the new zoning law tomorrow.', opts: ['(không giới từ)', 'about', 'on', 'over'], ans: '(không giới từ)', exp: '"discuss" là ngoại động từ [T] + tân ngữ trực tiếp: discuss the issue (CẤM discuss about).' },
    { id: 'pt2', cat: '[U] Không đếm được', s: 'Many websites provide unreliable ___ about nutrition.', opts: ['information', 'informations', 'an information', 'many informations'], ans: 'information', exp: '"information" là danh từ [U] không đếm được — không thêm -s và không dùng "an".' },
    { id: 'pt3', cat: 'Giới từ', s: 'Air pollution has a severe impact ___ children’s respiratory health.', opts: ['on', 'to', 'in', 'with'], ans: 'on', exp: 'Cụm chuẩn Band 8.0: "have an impact / effect ON something".' },
    { id: 'pt4', cat: '[T] Động từ', s: 'Social media algorithms heavily affect ___ teenagers’ sleep patterns.', opts: ['(không giới từ)', 'on', 'to', 'at'], ans: '(không giới từ)', exp: '"affect" là động từ [T] (KHÔNG đi với on). Chỉ danh từ "effect" mới đi với "on"!' },
    { id: 'pt5', cat: '[U] Không đếm được', s: 'The university bought modern laboratory ___ last semester.', opts: ['equipment', 'equipments', 'an equipment', 'several equipments'], ans: 'equipment', exp: '"equipment" là [U] — dùng "pieces of equipment" nếu muốn đếm số lượng.' },
    { id: 'pt6', cat: 'Giới từ', s: 'Low-income families often lack equal access ___ quality healthcare.', opts: ['to', 'with', 'for', 'into'], ans: 'to', exp: 'Danh từ "access" luôn đi với giới từ "TO" (access to education/healthcare).' },
    { id: 'pt7', cat: '[T] Động từ', s: 'In her essay, she emphasized ___ the role of early reading.', opts: ['(không giới từ)', 'on', 'about', 'for'], ans: '(không giới từ)', exp: '"emphasize" [T] + O trực tiếp. Chỉ danh từ "emphasis" mới đi với "on" (put emphasis on).' },
    { id: 'pt8', cat: '[U] Không đếm được', s: 'Scientists conducted extensive ___ on microplastics in rivers.', opts: ['research', 'researches', 'a research', 'many research'], ans: 'research', exp: '"research" là [U] — dùng "conduct research" hoặc "a study / studies".' },
    { id: 'pt9', cat: 'Giới từ', s: 'Excessive sugar intake is detrimental ___ long-term dental health.', opts: ['to', 'for', 'with', 'on'], ans: 'to', exp: 'Collocation vàng: "be detrimental TO" (có hại cho).' },
    { id: 'pt10', cat: '[T] Động từ', s: 'The speaker briefly mentioned ___ the rising cost of urban housing.', opts: ['(không giới từ)', 'about', 'on', 'to'], ans: '(không giới từ)', exp: '"mention" là ngoại động từ [T]: mention a problem (không dùng "mention about").' },
    { id: 'pt11', cat: '[U] Không đếm được', s: 'Good career ___ can save graduates years of trial and error.', opts: ['advice', 'advices', 'an advice', 'many advices'], ans: 'advice', exp: '"advice" là [U] — muốn đếm dùng "a piece of advice".' },
    { id: 'pt12', cat: 'Giới từ', s: 'Small businesses must comply ___ strict local safety regulations.', opts: ['with', 'to', 'for', 'on'], ans: 'with', exp: 'Cụm cố định: "comply WITH" (tuân thủ).' },
    { id: 'pt13', cat: 'Giới từ', s: 'Most coastal towns rely heavily ___ seasonal tourism revenue.', opts: ['on', 'of', 'in', 'with'], ans: 'on', exp: 'Cụm cố định: "rely ON / depend ON" (tuyệt đối không dùng "depend of").' },
    { id: 'pt14', cat: '[U] Không đếm được', s: 'Heavy city ___ delays morning buses by up to forty minutes.', opts: ['traffic', 'traffics', 'a traffic', 'many traffic'], ans: 'traffic', exp: '"traffic" là [U] — dùng "heavy traffic" hoặc "traffic jams" (đếm được).' },
    { id: 'pt15', cat: 'Giới từ', s: 'Elderly citizens are particularly vulnerable ___ extreme heatwaves.', opts: ['to', 'for', 'with', 'of'], ans: 'to', exp: 'Cụm chuẩn: "be vulnerable TO" (dễ bị tổn thương trước).' },
    { id: 'pt16', cat: '[T] Động từ', s: 'The train finally reached ___ the central station at midnight.', opts: ['(không giới từ)', 'to', 'at', 'in'], ans: '(không giới từ)', exp: '"reach" là [T] + địa điểm trực tiếp (không có "to/at"). Khác với "arrive at/in".' },
    { id: 'pt17', cat: '[U] Không đếm được', s: 'Students have made remarkable ___ in writing coherence this month.', opts: ['progress', 'progresses', 'a progress', 'many progresses'], ans: 'progress', exp: '"progress" là [U] — dùng "make significant progress".' },
    { id: 'pt18', cat: 'Giới từ', s: 'There is still no simple solution ___ affordable city housing.', opts: ['to', 'for', 'of', 'with'], ans: 'to', exp: 'Danh từ "solution / answer / key" luôn đi với giới từ "TO".' },
    { id: 'pt19', cat: '[T] Động từ', s: 'When we entered ___ the lecture hall, the debate had started.', opts: ['(không giới từ)', 'into', 'to', 'inside of'], ans: '(không giới từ)', exp: '"enter" (bước vào nơi chốn) là [T] không giới từ. Chỉ dùng "enter into" khi ký thỏa thuận/hợp đồng!' },
    { id: 'pt20', cat: '[U] Không đếm được', s: 'Affordable student ___ near campuses is increasingly scarce.', opts: ['accommodation', 'accommodations (Anh)', 'an accommodation', 'many accommodation'], ans: 'accommodation', exp: 'Trong IELTS Anh-Anh (UK), "accommodation" luôn là [U] không thêm -s.' },
    { id: 'pt21', cat: 'Giới từ', s: 'Many commuters prefer cycling ___ driving during rush hour.', opts: ['to', 'than', 'over than', 'from'], ans: 'to', exp: 'Cấu trúc chuẩn: "prefer A TO B" (tuyệt đối không dùng "prefer A than B").' },
    { id: 'pt22', cat: '[U] Không đếm được', s: 'The police found compelling ___ linking emissions to local illness.', opts: ['evidence', 'evidences', 'an evidence', 'many evidences'], ans: 'evidence', exp: '"evidence" là [U] — dùng "compelling / clear evidence" (không thêm -s).' },
    { id: 'pt23', cat: 'Giới từ', s: 'Governments should invest more ___ renewable energy infrastructure.', opts: ['in', 'on', 'into', 'for'], ans: 'in', exp: 'Cụm chuẩn: "invest money IN something" (đầu tư vào).' },
    { id: 'pt24', cat: '[T] Động từ', s: 'The final course comprises ___ four modules and a research essay.', opts: ['(không giới từ)', 'of', 'with', 'from'], ans: '(không giới từ)', exp: '"comprise" [T] KHÔNG đi với "of" (khác với "consist of" và "be comprised of").' },
    { id: 'pt25', cat: 'Giới từ', s: 'Poor urban planning often results ___ severe flooding during storms.', opts: ['in', 'from', 'to', 'into'], ans: 'in', exp: '"result IN" = dẫn đến kết quả. Phân biệt "result FROM" = bắt nguồn từ nguyên nhân!' },
    { id: 'pt26', cat: 'Giới từ', s: 'The sudden drop in sales resulted ___ higher inflation rates.', opts: ['from', 'in', 'by', 'of'], ans: 'from', exp: '"result FROM" = xuất phát từ nguyên nhân (ngược hướng với "result in").' },
    { id: 'pt27', cat: '[U] Không đếm được', s: 'She received constructive ___ from her IELTS speaking tutor.', opts: ['feedback', 'feedbacks', 'a feedback', 'many feedbacks'], ans: 'feedback', exp: '"feedback" là [U] — không bao giờ thêm -s.' },
    { id: 'pt28', cat: 'Giới từ', s: 'Strict bans can prevent factories ___ dumping chemical waste.', opts: ['from', 'of', 'to', 'against'], ans: 'from', exp: 'Cấu trúc: "prevent somebody/something FROM + V-ing".' },
    { id: 'pt29', cat: '[T] Động từ', s: 'Urban planners must approach ___ transport reform systematically.', opts: ['(không giới từ)', 'to', 'with', 'for'], ans: '(không giới từ)', exp: '"approach" khi là động từ [T] không dùng "to". Chỉ danh từ "approach" mới đi với "to" (an approach to).' },
    { id: 'pt30', cat: 'Giới từ', s: 'Young graduates must quickly adapt ___ rapidly changing workplaces.', opts: ['to', 'with', 'for', 'in'], ans: 'to', exp: 'Cụm cố định: "adapt TO" (thích nghi với).' },
    { id: 'pt31', cat: '[U] Không đếm được', s: 'Modern ___ enables remote teams to collaborate seamlessly.', opts: ['software', 'softwares', 'a software', 'many softwares'], ans: 'software', exp: '"software" là [U] — không thêm -s.' },
    { id: 'pt32', cat: 'Giới từ', s: 'Local councils are responsible ___ maintaining public libraries.', opts: ['for', 'of', 'to', 'with'], ans: 'for', exp: 'Cụm cố định: "be responsible FOR + N/V-ing".' },
    { id: 'pt33', cat: 'Giới từ', s: 'The survey showed a sharp rise ___ online grocery orders.', opts: ['in', 'of', 'on', 'for'], ans: 'in', exp: 'Task 1 mẫu: "a rise / increase / drop / decline IN + danh từ" (dùng "of" khi đi với con số!).' },
    { id: 'pt34', cat: '[U] Không đếm được', s: 'Public ___ has deteriorated rapidly due to chronic underfunding.', opts: ['infrastructure', 'infrastructures', 'an infrastructure', 'many infrastructure'], ans: 'infrastructure', exp: '"infrastructure" thường dùng dạng [U] số ít trong IELTS Writing.' },
    { id: 'pt35', cat: 'Giới từ', s: 'Consumers are increasingly aware ___ the carbon footprint of fast fashion.', opts: ['of', 'about', 'for', 'with'], ans: 'of', exp: 'Cụm cố định: "be aware OF" (nhận thức về).' }
  ];

  function initPosAndWordFamilyLab() {
    const host = document.getElementById('vocab-poslab-view');
    if (!host) return;

    let subTab = 'map';
    let wfQuery = '';
    let wfTopic = 'all';
    let drillIdx = 0;
    let drillMode = 'quiz';
    let drillStreak = 0;
    let drillDone = loadJson(LS_POS_DONE, {});
    let ptIdx = 0;
    let ptStreak = 0;
    let ptDone = loadJson(LS_PREPTRAP_DONE, {});

    function render() {
      const allV = getVocabAll();
      const posCounts = {};
      allV.forEach(w => {
        const p = String(w.pos || 'n').toLowerCase();
        posCounts[p] = (posCounts[p] || 0) + 1;
      });
      const doneCount = Object.keys(drillDone).length;
      const ptDoneCount = Object.keys(ptDone).length;

      let panelHtml = '';
      if (subTab === 'map') {
        panelHtml = `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            ${POS_BLUEPRINTS.map(bp => {
              const cnt = bp.pos === 'colloc'
                ? ((posCounts.colloc || 0) + (posCounts['phr.v'] || 0) + (posCounts.idiom || 0))
                : (posCounts[bp.pos] || 0);
              return `
                <article class="surface-card p-4 space-y-2.5 border-l-4 border-${bp.color}-500">
                  <div class="flex items-center justify-between gap-2">
                    <h4 class="font-display font-bold text-sm">${escHtml(bp.title)}</h4>
                    <span class="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-black/5 dark:bg-white/10">${cnt.toLocaleString('vi-VN')} mục</span>
                  </div>
                  <div>
                    <div class="text-[10px] font-mono uppercase text-muted mb-1">Dấu hiệu hậu tố nhận diện</div>
                    <div class="flex flex-wrap gap-1">${bp.suffixes.map(sf => `<span class="px-2 py-0.5 rounded text-[10.5px] font-mono font-semibold surface-muted">${escHtml(sf)}</span>`).join('')}</div>
                  </div>
                  <div>
                    <div class="text-[10px] font-mono uppercase text-muted mb-1">Vị trí đứng trong câu IELTS</div>
                    <ul class="text-xs space-y-0.5 list-disc pl-4">${bp.slots.map(sl => `<li>${escHtml(sl)}</li>`).join('')}</ul>
                  </div>
                  <div class="p-2 rounded-lg bg-rose-50/70 dark:bg-rose-950/30 text-[11px] text-rose-800 dark:text-rose-200 leading-relaxed">⚠️ ${escHtml(bp.trap)}</div>
                  <button type="button" data-pos-jump="${bp.pos}" class="px-3 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition">Luyện ngay nhóm này (${bp.pos}) →</button>
                </article>`;
            }).join('')}
          </div>`;
      } else if (subTab === 'family') {
        const topics = ['all', 'Environment', 'Education', 'Technology', 'Economy', 'Health', 'Society', 'Policy', 'Academic'];
        const q = wfQuery.trim().toLowerCase();
        const filtered = WORD_FAMILY_MATRIX.filter(row => {
          if (wfTopic !== 'all' && row[5] !== wfTopic) return false;
          if (q && !row.join(' ').toLowerCase().includes(q)) return false;
          return true;
        });
        const wordBtn = (txt) => {
          if (!txt) return '<span class="text-muted">—</span>';
          return txt.split('/').map(p => {
            const w = p.trim();
            return `<button type="button" data-wf-say="${escHtml(w)}" class="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded hover:bg-teal-100 dark:hover:bg-teal-900/50 text-teal-800 dark:text-teal-200 font-semibold transition">${escHtml(w)}</button>`;
          }).join('<span class="text-muted mx-0.5">/</span>');
        };
        panelHtml = `
          <div class="surface-card p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="text-xs text-muted">Hiển thị <strong>${filtered.length}</strong> / ${WORD_FAMILY_MATRIX.length} gia đình từ IELTS cốt lõi. Bấm vào bất kỳ từ nào để nghe phát âm UK!</div>
              <div class="flex flex-wrap items-center gap-2">
                <input id="v39WfSearch" type="text" value="${escHtml(wfQuery)}" placeholder="Tìm nhanh (vd: sustain, eco, pollute)..." class="px-3 py-1.5 rounded-lg surface-muted text-xs border" style="border-color:var(--border-subtle)" />
                <select id="v39WfTopic" class="px-2.5 py-1.5 rounded-lg surface-muted text-xs font-medium border" style="border-color:var(--border-subtle)">
                  ${topics.map(t => `<option value="${t}" ${t === wfTopic ? 'selected' : ''}>${t === 'all' ? 'Tất cả chủ đề' : t}</option>`).join('')}
                </select>
              </div>
            </div>
            <div class="overflow-x-auto max-h-[520px] overflow-y-auto rounded-lg border" style="border-color:var(--border-subtle)">
              <table class="w-full text-left text-xs border-collapse">
                <thead class="sticky top-0 surface-muted z-10">
                  <tr class="border-b font-semibold text-muted" style="border-color:var(--border-subtle)">
                    <th class="p-2.5">Noun (n)</th>
                    <th class="p-2.5">Verb (v)</th>
                    <th class="p-2.5">Adjective (adj)</th>
                    <th class="p-2.5">Adverb (adv)</th>
                    <th class="p-2.5">Nghĩa cốt lõi</th>
                    <th class="p-2.5">Nghe</th>
                  </tr>
                </thead>
                <tbody class="divide-y" style="border-color:var(--border-subtle)">
                  ${filtered.map((row, ri) => `
                    <tr class="hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
                      <td class="p-2.5">${wordBtn(row[0])}</td>
                      <td class="p-2.5">${wordBtn(row[1])}</td>
                      <td class="p-2.5">${wordBtn(row[2])}</td>
                      <td class="p-2.5">${wordBtn(row[3])}</td>
                      <td class="p-2.5">
                        <div class="font-medium">${escHtml(row[4])}</div>
                        <span class="text-[10px] font-mono text-muted">${escHtml(row[5])}</span>
                      </td>
                      <td class="p-2.5">
                        <button type="button" data-wf-all="${escHtml([row[0], row[1], row[2], row[3]].filter(Boolean).map(x => x.split('/')[0].trim()).join('. '))}" class="px-2 py-1 rounded bg-indigo-50 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-200 text-[10.5px] font-bold hover:opacity-85 whitespace-nowrap">🔊 Cả họ</button>
                      </td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>`;
      } else if (subTab === 'drill') {
        const d = WORD_FORM_DRILLS[drillIdx % WORD_FORM_DRILLS.length];
        panelHtml = `
          <div class="surface-card p-5 space-y-4 max-w-3xl mx-auto">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="font-mono text-[10.5px] font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-200">Câu ${drillIdx + 1} / ${WORD_FORM_DRILLS.length}</span>
                <span class="font-mono text-[10.5px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">✓ Đã làm ${doneCount}/${WORD_FORM_DRILLS.length}</span>
                <span class="font-mono text-[10.5px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">🔥 Chuỗi ${drillStreak}</span>
              </div>
              <div class="flex gap-1 p-0.5 rounded-lg surface-muted text-[11px] font-semibold">
                <button type="button" data-pfmode="quiz" class="px-2.5 py-1 rounded-md ${drillMode === 'quiz' ? 'bg-teal-700 text-white' : 'text-muted'}">Trắc nghiệm</button>
                <button type="button" data-pfmode="type" class="px-2.5 py-1 rounded-md ${drillMode === 'type' ? 'bg-teal-700 text-white' : 'text-muted'}">Gõ từ</button>
              </div>
            </div>

            <div class="p-4 rounded-xl surface-muted space-y-2.5 border" style="border-color:var(--border-subtle)">
              <div class="text-[11px] font-bold text-indigo-700 dark:text-indigo-300">💡 Gợi ý vị trí từ loại: ${escHtml(d.clue)}</div>
              <div class="font-serif text-lg leading-relaxed">${escHtml(d.s).replace('___', `<span class="inline-block px-3 py-0.5 mx-1 rounded bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200 font-mono font-bold">______ (${escHtml(d.root)})</span>`)}</div>
            </div>

            ${drillMode === 'quiz'
              ? `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">${d.opts.map(opt => `<button type="button" data-pfopt="${escHtml(opt)}" class="p-3 rounded-xl surface-card border text-left font-mono text-sm font-semibold hover:border-teal-600 transition" style="border-color:var(--border-subtle)">${escHtml(opt)}</button>`).join('')}</div>`
              : `<form id="v39PfForm" class="flex gap-2">
                  <input id="v39PfInput" type="text" autocomplete="off" placeholder="Gõ dạng từ đúng của (${escHtml(d.root)})..." class="flex-1 px-3.5 py-2.5 rounded-xl surface-muted border font-mono text-sm" style="border-color:var(--border-subtle)" />
                  <button type="submit" class="px-4 py-2.5 rounded-xl bg-teal-700 text-white text-xs font-bold hover:bg-teal-800">Kiểm tra</button>
                </form>`}

            <div id="v39PfFeedback" class="hidden p-3.5 rounded-xl text-xs leading-relaxed"></div>

            <div class="flex items-center justify-between pt-1">
              <button type="button" id="v39PfPrev" class="px-3 py-1.5 rounded-lg surface-muted text-xs font-semibold">← Câu trước</button>
              <button type="button" id="v39PfHear" class="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-800 dark:bg-teal-900/40 dark:text-teal-200 text-xs font-semibold">🔊 Nghe câu chuẩn</button>
              <button type="button" id="v39PfNext" class="px-3.5 py-1.5 rounded-lg bg-teal-700 text-white text-xs font-bold hover:bg-teal-800">Câu tiếp →</button>
            </div>
          </div>`;
      } else if (subTab === 'preptrap') {
        const pt = PREP_TRAP_DRILLS[ptIdx % PREP_TRAP_DRILLS.length];
        panelHtml = `
          <div class="space-y-4">
            <div class="surface-card p-5 space-y-4 max-w-3xl mx-auto border-l-4 border-amber-500">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="font-mono text-[10.5px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200">${escHtml(pt.cat)} · Câu ${ptIdx + 1}/${PREP_TRAP_DRILLS.length}</span>
                  <span class="font-mono text-[10.5px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">✓ Đã làm ${ptDoneCount}/${PREP_TRAP_DRILLS.length}</span>
                  <span class="font-mono text-[10.5px] font-bold px-2 py-0.5 rounded bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200">🔥 Chuỗi ${ptStreak}</span>
                </div>
              </div>
              <div class="p-4 rounded-xl surface-muted border space-y-2" style="border-color:var(--border-subtle)">
                <div class="text-[11px] font-bold text-amber-800 dark:text-amber-300">⚠️ Chọn đáp án đúng để né bẫy ngữ pháp Cambridge ([C]/[U], [T] cấm giới từ, hoặc giới từ đi kèm):</div>
                <div class="font-serif text-lg leading-relaxed">${escHtml(pt.s).replace('___', '<span class="inline-block px-3 py-0.5 mx-1 rounded bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200 font-mono font-bold">______</span>')}</div>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                ${pt.opts.map(opt => `<button type="button" data-ptopt="${escHtml(opt)}" class="p-3 rounded-xl surface-card border text-left font-mono text-sm font-semibold hover:border-amber-600 transition" style="border-color:var(--border-subtle)">${escHtml(opt)}</button>`).join('')}
              </div>
              <div id="v40PtFeedback" class="hidden p-3.5 rounded-xl text-xs leading-relaxed"></div>
              <div class="flex items-center justify-between pt-1">
                <button type="button" id="v40PtPrev" class="px-3 py-1.5 rounded-lg surface-muted text-xs font-semibold">← Câu trước</button>
                <button type="button" id="v40PtHear" class="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-800 dark:bg-teal-900/40 dark:text-teal-200 text-xs font-semibold">🔊 Nghe câu chuẩn</button>
                <button type="button" id="v40PtNext" class="px-3.5 py-1.5 rounded-lg bg-teal-700 text-white text-xs font-bold hover:bg-teal-800">Câu tiếp →</button>
              </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-3.5 text-xs">
              <details class="v40-acc surface-card p-3.5 border-l-4 border-rose-500" open>
                <summary class="font-bold cursor-pointer">🚫 Top 30 Danh từ [U] cấm thêm -s</summary>
                <div class="pt-2.5 flex flex-wrap gap-1.5">
                  ${PREP_TRAP_UNCOUNT.map(u => `<button type="button" data-wf-say="${escHtml(u)}" class="px-2 py-0.5 rounded bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200 font-mono text-[11px] font-semibold hover:opacity-80">🔊 ${escHtml(u)}</button>`).join('')}
                </div>
              </details>
              <details class="v40-acc surface-card p-3.5 border-l-4 border-amber-500" open>
                <summary class="font-bold cursor-pointer">⛔ Top 20 Động từ [T] cấm giới từ thừa</summary>
                <div class="pt-2.5 space-y-1 max-h-60 overflow-y-auto pr-1">
                  ${PREP_TRAP_TRANSITIVE.map(([v, bad]) => `<div class="flex items-center justify-between gap-2 py-1 border-b text-[11px]" style="border-color:var(--border-subtle)"><button type="button" data-wf-say="${escHtml(v)}" class="font-mono font-bold text-teal-800 dark:text-teal-200">✓ ${escHtml(v)} + O</button><span class="text-rose-600 dark:text-rose-400 line-through font-mono">${escHtml(v)} ${escHtml(bad)}</span></div>`).join('')}
                </div>
              </details>
              <details class="v40-acc surface-card p-3.5 border-l-4 border-sky-500" open>
                <summary class="font-bold cursor-pointer">🔗 Top 30 Cụm Giới Từ Vàng IELTS</summary>
                <div class="pt-2.5 flex flex-wrap gap-1.5">
                  ${PREP_TRAP_DEPS.map(dep => `<span class="px-2 py-1 rounded bg-sky-50 text-sky-900 dark:bg-sky-950/40 dark:text-sky-200 font-mono text-[10.5px] font-semibold">${escHtml(dep)}</span>`).join('')}
                </div>
              </details>
            </div>
          </div>`;
      } else {
        // Tab D: MochiMochi 5-Level Memory Depth
        const rawSt = loadJson(LS_STATE_KEY, {});
        const srs = rawSt.srs || {};
        const now = Date.now();
        const buckets = [0, 0, 0, 0, 0];
        let dueCnt = 0;
        Object.values(srs).forEach(r => {
          if (!r) return;
          if (Number(r.due) <= now) dueCnt++;
          const reps = Number(r.reps || 0);
          const iv = Number(r.interval || 0);
          if (iv >= 21 || reps >= 5) buckets[4]++;
          else if (iv >= 10 || reps >= 4) buckets[3]++;
          else if (iv >= 4 || reps >= 3) buckets[2]++;
          else if (iv >= 1 || reps >= 2) buckets[1]++;
          else buckets[0]++;
        });
        const totalLearned = buckets.reduce((a, b) => a + b, 0);
        const maxB = Math.max(1, ...buckets);
        const labels = [
          ['Cấp 1', 'Mới gặp', 'bg-rose-500'],
          ['Cấp 2', 'Đang nhớ (1–3n)', 'bg-amber-500'],
          ['Cấp 3', 'Quen thuộc (4–9n)', 'bg-sky-500'],
          ['Cấp 4', 'Nhớ sâu (10–20n)', 'bg-teal-600'],
          ['Cấp 5', 'Thành thạo (21n+)', 'bg-emerald-600']
        ];
        panelHtml = `
          <div class="surface-card p-5 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 class="font-display font-bold text-base">⏰ Bản đồ 5 Cấp Độ Ghi Nhớ (Phong cách MochiMochi)</h4>
                <p class="text-xs text-muted">Đã đưa vào SRS: <strong>${totalLearned.toLocaleString('vi-VN')}</strong> / ${allV.length.toLocaleString('vi-VN')} từ · Đang ở <strong>Thời điểm Vàng</strong> cần ôn: <strong class="text-rose-600">${dueCnt} từ</strong>.</p>
              </div>
              <button type="button" id="v39GoldenReviewBtn" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold shadow-sm transition">⏰ Ôn ngay Thời điểm Vàng (${dueCnt})</button>
            </div>
            <div class="grid grid-cols-5 gap-2 sm:gap-4 items-end h-44 pt-4 px-2 rounded-xl surface-muted border" style="border-color:var(--border-subtle)">
              ${buckets.map((val, i) => {
                const pct = Math.max(6, Math.round((val / maxB) * 100));
                return `<div class="flex flex-col items-center gap-1 h-full justify-end pb-2">
                  <span class="font-mono text-xs font-extrabold tabular-nums">${val}</span>
                  <div class="w-full max-w-[54px] rounded-t-lg ${labels[i][2]} transition-all" style="height:${pct}%"></div>
                  <div class="text-center leading-tight">
                    <div class="text-[11px] font-bold">${labels[i][0]}</div>
                    <div class="text-[9.5px] text-muted hidden sm:block">${labels[i][1]}</div>
                  </div>
                </div>`;
              }).join('')}
            </div>
            <div class="text-xs text-muted leading-relaxed">💡 <strong>Quy tắc Thời điểm Vàng:</strong> Ôn đúng lúc từ sắp quên (nút "Đến hạn ôn") giúp giữ trí nhớ bền gấp 3 lần học dồn. Mục tiêu tốt nhất là đẩy dần từ Cấp 1 → Cấp 5 thay vì chỉ nạp thêm từ mới!</div>
          </div>`;
      }

      host.innerHTML = `
        <div class="surface-card p-4 space-y-3 border-l-4 border-indigo-600">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-2">
            <div>
              <span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-200">POS &amp; WORD FAMILY STUDIO v40 · CHUẨN CAMBRIDGE × MOCHI</span>
              <h3 class="font-serif text-lg font-bold mt-1">🔤 Chuyên Sâu Từ Loại, 130+ Gia Đình Từ, Word Form &amp; Bẫy [C]/[U]</h3>
            </div>
          </div>
          <div class="v39-subtablist" role="tablist" aria-label="Phân mục Từ loại và Gia đình từ">
            <button type="button" role="tab" aria-selected="${subTab === 'map'}" data-possub="map" class="v39-subtab">🧭 Bản đồ 8 Từ loại</button>
            <button type="button" role="tab" aria-selected="${subTab === 'family'}" data-possub="family" class="v39-subtab">🌳 Gia đình từ (${WORD_FAMILY_MATRIX.length}+)</button>
            <button type="button" role="tab" aria-selected="${subTab === 'drill'}" data-possub="drill" class="v39-subtab">🎯 Word Form (${doneCount}/${WORD_FORM_DRILLS.length})</button>
            <button type="button" role="tab" aria-selected="${subTab === 'preptrap'}" data-possub="preptrap" class="v39-subtab">🔗 Bẫy [C]/[U] &amp; Giới Từ (${ptDoneCount}/${PREP_TRAP_DRILLS.length})</button>
            <button type="button" role="tab" aria-selected="${subTab === 'mochi'}" data-possub="mochi" class="v39-subtab">📊 5 Cấp nhớ Mochi</button>
          </div>
        </div>
        ${panelHtml}
      `;

      // Wire events
      host.querySelectorAll('[data-possub]').forEach(b => b.addEventListener('click', () => {
        subTab = b.dataset.possub;
        render();
      }));

      host.querySelectorAll('[data-pos-jump]').forEach(b => b.addEventListener('click', () => {
        const posVal = b.dataset.posJump;
        const fp = document.getElementById('filterPos');
        if (fp) { fp.value = posVal; fp.dispatchEvent(new Event('change')); }
        const fcBtn = document.querySelector('[data-vmode="flashcard"]');
        if (fcBtn) fcBtn.click();
        safeToast(`Đã lọc từ loại: ${posVal}`, 'success');
      }));

      const wfS = host.querySelector('#v39WfSearch');
      if (wfS) wfS.addEventListener('input', () => {
        wfQuery = wfS.value;
        const curPos = wfS.selectionStart;
        render();
        const nf = host.querySelector('#v39WfSearch');
        if (nf) { nf.focus(); try { nf.setSelectionRange(curPos, curPos); } catch (_) {} }
      });
      const wfT = host.querySelector('#v39WfTopic');
      if (wfT) wfT.addEventListener('change', () => { wfTopic = wfT.value; render(); });
      host.querySelectorAll('[data-wf-say]').forEach(b => b.addEventListener('click', () => safeSpeak(b.dataset.wfSay, 'en-GB', 0.92)));
      host.querySelectorAll('[data-wf-all]').forEach(b => b.addEventListener('click', () => safeSpeak(b.dataset.wfAll, 'en-GB', 0.85)));

      host.querySelectorAll('[data-pfmode]').forEach(b => b.addEventListener('click', () => { drillMode = b.dataset.pfmode; render(); }));
      const evaluatePf = (picked) => {
        const d = WORD_FORM_DRILLS[drillIdx % WORD_FORM_DRILLS.length];
        const ok = String(picked || '').trim().toLowerCase() === d.ans.toLowerCase();
        const fb = host.querySelector('#v39PfFeedback');
        if (ok) {
          drillStreak++;
          if (!drillDone[d.id]) {
            drillDone[d.id] = 1;
            saveJson(LS_POS_DONE, drillDone);
            safeAddXp(10);
          }
          if (fb) {
            fb.className = 'p-3.5 rounded-xl text-xs bg-emerald-50 text-emerald-900 dark:bg-emerald-900/30 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700 leading-relaxed';
            fb.innerHTML = `✅ <strong>Chính xác! (${escHtml(d.ans)})</strong> — ${escHtml(d.exp)} (+10 XP nếu lần đầu)`;
          }
          safeSpeak(d.s.replace('___', d.ans), 'en-GB', 0.92);
        } else {
          drillStreak = 0;
          if (fb) {
            fb.className = 'p-3.5 rounded-xl text-xs bg-rose-50 text-rose-900 dark:bg-rose-900/30 dark:text-rose-200 border border-rose-300 dark:border-rose-700 leading-relaxed';
            fb.innerHTML = `❌ <strong>Chưa đúng!</strong> Đáp án chuẩn là <strong>${escHtml(d.ans)}</strong>. ${escHtml(d.exp)}`;
          }
        }
      };
      host.querySelectorAll('[data-pfopt]').forEach(b => b.addEventListener('click', () => {
        evaluatePf(b.dataset.pfopt);
        host.querySelectorAll('[data-pfopt]').forEach(x => {
          const d = WORD_FORM_DRILLS[drillIdx % WORD_FORM_DRILLS.length];
          if (x.dataset.pfopt === d.ans) x.classList.add('border-emerald-600', 'bg-emerald-50', 'dark:bg-emerald-900/30');
        });
      }));
      const pfForm = host.querySelector('#v39PfForm');
      if (pfForm) pfForm.addEventListener('submit', e => {
        e.preventDefault();
        evaluatePf(host.querySelector('#v39PfInput')?.value || '');
      });
      const pfPrev = host.querySelector('#v39PfPrev');
      if (pfPrev) pfPrev.addEventListener('click', () => { drillIdx = (drillIdx - 1 + WORD_FORM_DRILLS.length) % WORD_FORM_DRILLS.length; render(); });
      const pfNext = host.querySelector('#v39PfNext');
      if (pfNext) pfNext.addEventListener('click', () => { drillIdx = (drillIdx + 1) % WORD_FORM_DRILLS.length; render(); });
      const pfHear = host.querySelector('#v39PfHear');
      if (pfHear) pfHear.addEventListener('click', () => {
        const d = WORD_FORM_DRILLS[drillIdx % WORD_FORM_DRILLS.length];
        safeSpeak(d.s.replace('___', d.ans), 'en-GB', 0.9);
      });

      // v40: [C]/[U], [T] & Dependent Preposition Trap Drill handlers
      host.querySelectorAll('[data-ptopt]').forEach(b => b.addEventListener('click', () => {
        const pt = PREP_TRAP_DRILLS[ptIdx % PREP_TRAP_DRILLS.length];
        const picked = b.dataset.ptopt;
        const ok = picked === pt.ans;
        const fb = host.querySelector('#v40PtFeedback');
        const spokenSentence = pt.s.replace('___', pt.ans === '(không giới từ)' ? '' : pt.ans).replace(/\s+/g, ' ').trim();
        host.querySelectorAll('[data-ptopt]').forEach(x => {
          if (x.dataset.ptopt === pt.ans) x.classList.add('border-emerald-600', 'bg-emerald-50', 'dark:bg-emerald-900/30');
        });
        if (ok) {
          ptStreak++;
          const first = !ptDone[pt.id];
          if (first) {
            ptDone[pt.id] = 1;
            saveJson(LS_PREPTRAP_DONE, ptDone);
            safeAddXp(10);
          }
          if (fb) {
            fb.className = 'p-3.5 rounded-xl text-xs bg-emerald-50 text-emerald-900 dark:bg-emerald-900/30 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700 leading-relaxed';
            fb.innerHTML = `✅ <strong>Chính xác!${first ? ' (+10 XP)' : ''}</strong> — ${escHtml(pt.exp)}<br/>Câu chuẩn: <em class="font-semibold">"${escHtml(spokenSentence)}"</em>`;
          }
          safeSpeak(spokenSentence, 'en-GB', 0.92);
        } else {
          ptStreak = 0;
          b.classList.add('border-rose-500', 'bg-rose-50', 'dark:bg-rose-900/30');
          if (fb) {
            fb.className = 'p-3.5 rounded-xl text-xs bg-rose-50 text-rose-900 dark:bg-rose-900/30 dark:text-rose-200 border border-rose-300 dark:border-rose-700 leading-relaxed';
            fb.innerHTML = `❌ <strong>Bị dính bẫy rồi!</strong> Đáp án đúng là <strong>${escHtml(pt.ans)}</strong>. ${escHtml(pt.exp)}`;
          }
        }
      }));
      const ptPrev = host.querySelector('#v40PtPrev');
      if (ptPrev) ptPrev.addEventListener('click', () => { ptIdx = (ptIdx - 1 + PREP_TRAP_DRILLS.length) % PREP_TRAP_DRILLS.length; render(); });
      const ptNext = host.querySelector('#v40PtNext');
      if (ptNext) ptNext.addEventListener('click', () => { ptIdx = (ptIdx + 1) % PREP_TRAP_DRILLS.length; render(); });
      const ptHear = host.querySelector('#v40PtHear');
      if (ptHear) ptHear.addEventListener('click', () => {
        const pt = PREP_TRAP_DRILLS[ptIdx % PREP_TRAP_DRILLS.length];
        const spokenSentence = pt.s.replace('___', pt.ans === '(không giới từ)' ? '' : pt.ans).replace(/\s+/g, ' ').trim();
        safeSpeak(spokenSentence, 'en-GB', 0.9);
      });

      const goldenBtn = host.querySelector('#v39GoldenReviewBtn');
      if (goldenBtn) goldenBtn.addEventListener('click', () => {
        const dueChk = document.getElementById('filterDueOnly');
        if (dueChk && !dueChk.checked) dueChk.click();
        const fcBtn = document.querySelector('[data-vmode="flashcard"]');
        if (fcBtn) fcBtn.click();
      });
    }

    window.__renderPosLab = render;
  }

  // =========================================================================
  // 2. MODULE: CAMBRIDGE-STYLE WORD DETAIL MODAL (native <dialog>)
  // =========================================================================
  function initWordDetailModal() {
    const dlg = document.getElementById('v39WordModal');
    if (!dlg) return;

    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) dlg.close();
    });

    function estimateSyllables(word) {
      const first = String(word || '').toLowerCase().trim().split(/\s+/)[0].replace(/[^a-z]/g, '');
      if (!first) return 0;
      if (first.length <= 3) return 1;
      const cleaned = first.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '');
      const m = cleaned.match(/[aeiouy]{1,2}/g);
      return Math.max(1, m ? m.length : 1);
    }

    window.openWordDetailModal = (w) => {
      if (!w) return;
      const pm = (typeof window.getPosMeta === 'function') ? window.getPosMeta(w) : { code: w.pos || 'n', label: w.pos || 'Word', cls: 'surface-muted' };
      const rm = (typeof window.getRegMeta === 'function') ? window.getRegMeta(w) : { code: w.reg || 'core', label: '🌐 4 Kỹ năng', cls: 'v40-reg-core' };
      const st = loadJson(LS_STATE_KEY, {});
      const isStarred = !!(st.starred && st.starred[w.id]);
      const syll = estimateSyllables(w.word);
      const isMulti = /\s/.test(String(w.word || '').trim());
      const regAdvice = rm.code === 'academic'
        ? '🎓 Dùng tốt cho IELTS Writing Academic (Task 1 & Task 2) và Reading học thuật.'
        : rm.code === 'spoken'
          ? '🗣️ Chỉ dùng cho Speaking — tránh đưa trực tiếp vào Writing Task 2 để không bị trừ LR văn phong!'
          : '🌐 Từ vựng nền tảng đa năng — dùng tự nhiên ở cả 4 kỹ năng IELTS.';

      const familyHtml = w.family
        ? w.family.split('·').map(seg => {
            const parts = seg.split(':');
            const label = parts[0] ? parts[0].trim() : '';
            const words = (parts[1] || parts[0] || '').split('/').map(x => x.trim()).filter(Boolean);
            return `<div class="flex flex-wrap items-center gap-1.5">
              ${parts[1] ? `<span class="font-mono text-[10px] font-bold uppercase text-indigo-700 dark:text-indigo-300 w-9">${escHtml(label)}:</span>` : ''}
              ${words.map(fw => `<button type="button" data-md-fam="${escHtml(fw)}" class="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-700 text-xs font-semibold hover:opacity-80">🔊 ${escHtml(fw)}</button>`).join('')}
            </div>`;
          }).join('')
        : '<div class="text-xs text-muted italic">Chưa có gia đình từ mở rộng cho cụm này.</div>';

      dlg.innerHTML = `
        <div class="surface-card rounded-2xl overflow-hidden">
          <div class="p-4 sm:p-5 bg-gradient-to-r from-[#0F4C4F] to-[#136063] text-white flex items-start justify-between gap-3">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-white/20">${escHtml(pm.label)}</span>
                ${w.gram ? `<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-sky-300/25 text-sky-100 border border-sky-200/30">${escHtml(w.gram)}</span>` : ''}
                <span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-amber-400 text-slate-950">Band ${escHtml(w.band)}</span>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded ${rm.code === 'spoken' ? 'bg-rose-500/80 text-white' : rm.code === 'academic' ? 'bg-emerald-500/80 text-white' : 'bg-white/20 text-white'}">${escHtml(rm.label)}</span>
                <span class="text-[10px] opacity-85">${escHtml(w.topic)}</span>
              </div>
              <h3 class="font-serif text-2xl sm:text-3xl font-bold leading-tight">${escHtml(w.word)}</h3>
              <div class="flex flex-wrap items-center gap-2 font-mono text-xs text-teal-100">
                <span>${escHtml(w.ipa || 'Nhấn loa để nghe phát âm chuẩn')}</span>
                ${!isMulti && syll > 0 ? `<span class="px-1.5 py-0.5 rounded bg-white/15 text-[10px]">🎵 ~${syll} âm tiết${syll >= 3 ? ' (lưu ý trọng âm ˈ)' : ''}</span>` : ''}
              </div>
            </div>
            <button type="button" id="v39MdClose" aria-label="Đóng" class="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 font-bold text-sm">✕</button>
          </div>

          <div class="p-4 sm:p-5 space-y-3.5 text-xs">
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" data-md-say="en-GB|0.92" class="px-3 py-1.5 rounded-lg bg-teal-700 text-white font-bold hover:bg-teal-800">🔊 UK</button>
              <button type="button" data-md-say="en-AU|0.92" class="px-3 py-1.5 rounded-lg surface-muted font-bold hover:opacity-85">🔊 AU</button>
              <button type="button" data-md-say="en-US|0.92" class="px-3 py-1.5 rounded-lg surface-muted font-bold hover:opacity-85">🔊 US</button>
              <button type="button" data-md-say="en-GB|0.72" class="px-3 py-1.5 rounded-lg surface-muted font-semibold hover:opacity-85">🐢 Chậm 0.72x</button>
              <button type="button" id="v39MdStar" class="ml-auto px-3 py-1.5 rounded-lg ${isStarred ? 'bg-amber-400 text-slate-950' : 'surface-muted'} font-bold">${isStarred ? '★ Đã lưu' : '☆ Lưu SRS'}</button>
            </div>

            <div class="p-3 rounded-xl surface-muted border space-y-1.5" style="border-color:var(--border-subtle)">
              <div class="text-[10px] font-mono uppercase text-muted">Nghĩa tiếng Việt &amp; Hướng dẫn văn phong (Register)</div>
              <div class="text-sm font-bold text-teal-800 dark:text-teal-200">${escHtml(w.meaning)}</div>
              <div class="text-[11px] font-medium ${rm.code === 'spoken' ? 'text-rose-700 dark:text-rose-300' : rm.code === 'academic' ? 'text-emerald-700 dark:text-emerald-300' : 'text-muted'}">${escHtml(regAdvice)}</div>
            </div>

            <div class="space-y-1.5">
              <div class="text-[10px] font-mono uppercase text-indigo-700 dark:text-indigo-300 font-bold">🌳 Gia đình từ (Word Family — bấm để nghe)</div>
              <div class="space-y-1.5">${familyHtml}</div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div class="p-2.5 rounded-xl surface-muted">
                <div class="text-[10px] font-mono uppercase text-muted">Collocation ăn điểm</div>
                <div class="font-semibold mt-0.5">${escHtml(w.col || '—')}</div>
              </div>
              <div class="p-2.5 rounded-xl surface-muted">
                <div class="text-[10px] font-mono uppercase text-muted">Đồng nghĩa / Paraphrase</div>
                <div class="font-semibold mt-0.5">${escHtml(w.syn || '—')}</div>
              </div>
              <div class="p-2.5 rounded-xl surface-muted border border-rose-200/60 dark:border-rose-900/50">
                <div class="text-[10px] font-mono uppercase text-rose-700 dark:text-rose-300 font-bold">↔ Trái nghĩa (Antonym)</div>
                <div class="font-semibold mt-0.5">${w.ant ? `<button type="button" data-md-fam="${escHtml(String(w.ant).split(/[,/]/)[0].trim())}" class="text-left hover:underline text-rose-800 dark:text-rose-200">🔊 ${escHtml(w.ant)}</button>` : '—'}</div>
              </div>
            </div>

            ${w.ex ? `<div class="p-3 rounded-xl bg-teal-50/70 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800 space-y-1">
              <div class="flex items-center justify-between">
                <span class="text-[10px] font-mono uppercase text-teal-800 dark:text-teal-200 font-bold">Ví dụ chuẩn IELTS</span>
                <button type="button" id="v39MdSayEx" class="px-2 py-0.5 rounded bg-teal-700 text-white text-[10.5px] font-bold">🔊 Nghe câu</button>
              </div>
              <div class="font-serif text-sm italic leading-relaxed">"${escHtml(w.ex)}"</div>
              ${w.exVi ? `<div class="text-[11px] text-muted">${escHtml(w.exVi)}</div>` : ''}
            </div>` : ''}

            ${w.tip ? `<div class="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/60 leading-relaxed">💡 ${escHtml(w.tip)}</div>` : ''}

            <button type="button" id="v40MdAskAiBtn" class="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#0F4C4F] to-[#1D7A5E] hover:opacity-95 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition">
              🎓 Nhờ Thầy AI đặt 3 câu Band 5.5 → 7.0 → 8.5 cho "${escHtml(w.word)}"
            </button>
          </div>
        </div>
      `;

      dlg.querySelector('#v39MdClose').onclick = () => dlg.close();
      dlg.querySelectorAll('[data-md-say]').forEach(b => b.onclick = () => {
        const [acc, rt] = b.dataset.mdSay.split('|');
        safeSpeak(w.word, acc, parseFloat(rt));
      });
      dlg.querySelectorAll('[data-md-fam]').forEach(b => b.onclick = () => safeSpeak(b.dataset.mdFam, 'en-GB', 0.92));
      const exBtn = dlg.querySelector('#v39MdSayEx');
      if (exBtn) exBtn.onclick = () => safeSpeak(w.ex, 'en-GB', 0.9);
      const starBtn = dlg.querySelector('#v39MdStar');
      if (starBtn) starBtn.onclick = () => {
        if (typeof window.toggleStar === 'function') window.toggleStar(w.id);
        const cur = loadJson(LS_STATE_KEY, {});
        const nowS = !!(cur.starred && cur.starred[w.id]);
        starBtn.textContent = nowS ? '★ Đã lưu' : '☆ Lưu SRS';
        starBtn.className = `ml-auto px-3 py-1.5 rounded-lg ${nowS ? 'bg-amber-400 text-slate-950' : 'surface-muted'} font-bold`;
      };
      const aiBtn = dlg.querySelector('#v40MdAskAiBtn');
      if (aiBtn) aiBtn.onclick = () => {
        dlg.close();
        const modal = document.getElementById('aiTutorModal');
        const tabChat = document.getElementById('tutorTabChat');
        const inp = document.getElementById('tutorChatInput');
        const form = document.getElementById('tutorChatForm');
        if (modal) modal.classList.remove('hidden');
        if (tabChat) tabChat.click();
        if (inp && form) {
          inp.value = `Thầy đặt 3 câu nâng band cho từ ${w.word}`;
          if (typeof form.requestSubmit === 'function') form.requestSubmit();
          else form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
        }
      };
      if (typeof dlg.showModal === 'function') dlg.showModal();
      else dlg.setAttribute('open', '');
    };
  }

  // =========================================================================
  // 3. MODULE: WRITING 4-CRITERION EXAMINER PRO + 18 VN GRAMMAR TRAPS + OUTLINE
  // =========================================================================
  const VN_GRAMMAR_TRAPS = [
    { re: /\b(although|even though|though)\b[^.?!]{1,120}\bbut\b/gi, label: 'Lỗi Although ... but ...', fix: 'Bỏ "but"! Trong tiếng Anh chỉ dùng 1 trong 2 liên từ.' },
    { re: /\bbecause\b[^.?!]{1,120}\bso\b/gi, label: 'Lỗi Because ... so ...', fix: 'Bỏ "so"! Không ghép cặp "Because... so..." trong cùng 1 câu.' },
    { re: /\bin nowadays\b/gi, label: 'Lỗi "in nowadays"', fix: 'Đổi thành "Nowadays," hoặc "In contemporary society,".' },
    { re: /\bmany peoples\b|\bpeoples are\b/gi, label: 'Lỗi "many peoples"', fix: '"people" đã là số nhiều, KHÔNG thêm -s (đổi thành "many people / individuals").' },
    { re: /\bmore\s+(easier|better|worse|cheaper|bigger|higher|lower|faster|slower|stronger|weaker)\b/gi, label: 'Lỗi so sánh kép', fix: 'Bỏ "more" (vd: "more easier" → "easier / far easier").' },
    { re: /\bi am (not )?agree\b/gi, label: 'Lỗi "I am agree"', fix: '"agree" là động từ thường → đổi thành "I agree / I disagree".' },
    { re: /\bdepend of\b/gi, label: 'Lỗi "depend of"', fix: 'Giới từ đúng là "depend on / rely on".' },
    { re: /\bdiscuss about\b/gi, label: 'Lỗi "discuss about"', fix: '"discuss" là ngoại động từ — bỏ "about" (vd: "discuss the issue").' },
    { re: /\bcan able to\b/gi, label: 'Lỗi "can able to"', fix: 'Trùng nghĩa: chỉ dùng "can + V" hoặc "be able to + V".' },
    { re: /(^|[.!?]\s+)have\s+(many|a lot of|several|some)\b/gi, label: 'Lỗi dịch "Have many..."', fix: 'Mở đầu câu tồn tại phải dùng "There are / There exist...".' },
    { re: /\b(don't|can't|won't|isn't|aren't|doesn't|didn't|wouldn't|couldn't|shouldn't|it's|that's)\b/gi, label: 'Dùng từ viết tắt (Contraction)', fix: 'Trong IELTS Academic Writing, phải viết đầy đủ ("do not / cannot / will not / it is").' },
    { re: /(?:^|[\s,(])i(?=[\s,.!?])/g, label: 'Đại từ "i" viết thường', fix: 'Luôn viết hoa chữ "I" (hoặc hạn chế đại từ nhân xưng ở văn học thuật).' },
    { re: /\bvery\s+(huge|enormous|tiny|awful|terrible|excellent|crucial|essential|vital|unique|perfect)\b/gi, label: 'Lỗi "very + tính từ mạnh"', fix: 'Không ghép "very" với tính từ cực độ — dùng "absolutely / completely" hoặc bỏ "very".' },
    { re: /\bmake\s+a\s+research\b|\bdo\s+a\s+mistake\b|\bbig\s+rain\b/gi, label: 'Sai Collocation kinh điển', fix: 'Dùng "conduct research", "make a mistake", "heavy rain".' },
    { re: /\baccording to me\b/gi, label: 'Lỗi "according to me"', fix: 'Không dùng "according to me" → đổi thành "In my view / From my perspective".' },
    { re: /\bmore and more\b/gi, label: 'Cụm lặp khẩu ngữ', fix: 'Thay bằng "an increasing number of" hoặc "increasingly".' },
    { re: /\bin conclusion\s+i\s+think\b/gi, label: 'Thiếu dấu phẩy sau In conclusion', fix: 'Thêm dấu phẩy: "In conclusion, ...".' },
    { re: /\black of\s+(have|make|do|study|work|use|know|understand)\b/gi, label: 'Lỗi "lack of + V"', fix: 'Sau "lack of" phải là DANH TỪ (hoặc dùng "fail to + V").' }
  ];

  function initWritingExaminerPro() {
    // 1. Outline Helper Button (Ngọc Bách x DOL)
    const oBtn = document.getElementById('v39OutlineHelperBtn');
    const oDrawer = document.getElementById('v39OutlineDrawer');
    if (oBtn && oDrawer) {
      oBtn.addEventListener('click', () => {
        if (!oDrawer.classList.contains('hidden')) {
          oDrawer.classList.add('hidden');
          return;
        }
        const promptTxt = (document.getElementById('writePromptText')?.textContent || '').trim();
        const badgeTxt = (document.getElementById('writeBadge')?.textContent || '').toLowerCase();
        const isT1 = badgeTxt.includes('task 1');
        const html = isT1
          ? `<div class="flex items-center justify-between"><strong class="text-indigo-800 dark:text-indigo-200">💡 Dàn ý Task 1 Chuẩn Ngọc Bách × DOL (4 đoạn ngắn gọn)</strong><button type="button" id="v39OdClose" class="px-2 py-0.5 rounded surface-muted">✕</button></div>
            <ul class="space-y-1.5 list-disc pl-4 leading-relaxed">
              <li><strong>Intro (1 câu):</strong> Paraphrase đề bài (<em>illustrates / compares / outlines...</em>).</li>
              <li><strong>Overview (2 câu — QUAN TRỌNG NHẤT):</strong> Nêu xu hướng tổng thể cao nhất / thấp nhất / đổi rõ nhất. <strong>TUYỆT ĐỐI không nêu số liệu lẻ ở đây!</strong></li>
              <li><strong>Body 1 (3–4 câu):</strong> Gom nhóm dữ liệu nổi bật đầu tiên + so sánh trực tiếp (<em>whereas / by contrast</em>).</li>
              <li><strong>Body 2 (3–4 câu):</strong> Gom nhóm còn lại + nhấn mạnh mức tăng/giảm gấp mấy lần (<em>doubled / nearly quadrupled</em>).</li>
            </ul>`
          : `<div class="flex items-center justify-between"><strong class="text-indigo-800 dark:text-indigo-200">💡 Dàn ý Task 2 Chuẩn Ngọc Bách × DOL Linearthinking</strong><button type="button" id="v39OdClose" class="px-2 py-0.5 rounded surface-muted">✕</button></div>
            <div class="text-[11px] text-muted italic">Đề: ${escHtml(promptTxt.slice(0, 140))}${promptTxt.length > 140 ? '...' : ''}</div>
            <ul class="space-y-1.5 list-disc pl-4 leading-relaxed">
              <li><strong>Intro (2 câu):</strong> Paraphrase đề + Nêu rõ lập trường (Thesis Statement trực diện).</li>
              <li><strong>Body 1 (PEEL + Specify):</strong> Luận điểm 1 → Cụ thể hóa đối tượng (học sinh/người đi làm/gia đình) → Cơ chế nhân–quả → Ví dụ thực tế.</li>
              <li><strong>Body 2 (PEEL + Specify):</strong> Luận điểm đối chiếu/chính → Giải thích hệ quả dài hạn → Liên kết lại đề bài.</li>
              <li><strong>Conclusion (1–2 câu):</strong> Tóm tắt 2 ý chính bằng từ khác + Khẳng định lại quan điểm (không mở thêm ý mới!).</li>
            </ul>`;
        oDrawer.innerHTML = html;
        oDrawer.classList.remove('hidden');
        const cBtn = oDrawer.querySelector('#v39OdClose');
        if (cBtn) cBtn.onclick = () => oDrawer.classList.add('hidden');
      });
    }

    // 2. Pro 4-Criterion Examiner
    window.v39AnalyzeEssayPro = (raw, wp) => {
      const box = document.getElementById('essayReportBox');
      if (!box) return;
      const lower = raw.toLowerCase();
      const wordsArr = raw.match(/[A-Za-z0-9'-]+/g) || [];
      const wc = wordsArr.length;
      const target = (wp && wp.target) || 250;
      const isT1 = wp && wp.type === 'task1';
      const sentences = raw.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 2);
      const sc = Math.max(1, sentences.length);
      const avgLen = wc / sc;
      const paras = raw.split(/\n+/).filter(p => p.trim().length > 10).length;
      const uniqueWords = new Set(wordsArr.map(w => w.toLowerCase())).size;
      const ttr = wc ? uniqueWords / wc : 0;

      // Weak & Good lists from index.html globals (fallback safe)
      const weakMap = (typeof WEAK_WORDS !== 'undefined') ? WEAK_WORDS : { very: 'substantially', good: 'beneficial', bad: 'detrimental' };
      const goodList = (typeof GOOD_ACADEMIC_WORDS !== 'undefined') ? GOOD_ACADEMIC_WORDS : ['moreover', 'furthermore', 'conversely', 'mitigate'];

      const foundWeak = Object.entries(weakMap).filter(([w]) => {
        const esc = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return new RegExp(`\\b${esc}\\b`, 'i').test(lower);
      });
      const foundGood = goodList.filter(w => {
        const esc = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return new RegExp(`\\b${esc}\\b`, 'i').test(lower);
      });

      // Scan 18 Vietnamese Grammar Traps
      const trapHits = [];
      VN_GRAMMAR_TRAPS.forEach(t => {
        t.re.lastIndex = 0;
        const m = raw.match(t.re);
        if (m && m.length) {
          trapHits.push({ label: t.label, fix: t.fix, sample: m[0].trim(), re: t.re });
        }
      });
      const hasOverview = !isT1 || /\b(overall|in general|in summary)\b/i.test(lower);
      const complexCount = (raw.match(/\b(although|even though|whereas|while|which|who|whose|because|since|unless|if|whereby|having|not only|consequently|therefore|however)\b/gi) || []).length;

      // Compute realistic 4-Criterion Band Scores
      let ta = 5.0;
      if (wc >= target) ta += 1.5;
      else if (wc >= target * 0.75) ta += 0.5;
      else ta -= 1.0;
      if (paras >= (isT1 ? 3 : 4)) ta += 1.0;
      else if (paras >= 2) ta += 0.5;
      if (!hasOverview) ta -= 1.0;
      if (wc >= target + 25 && paras >= 4 && hasOverview) ta += 0.5;
      ta = roundHalfBand(Math.min(8.5, Math.max(3.5, ta)));

      let cc = 5.0;
      if (paras >= (isT1 ? 3 : 4)) cc += 1.0;
      if (complexCount >= 5) cc += 1.5;
      else if (complexCount >= 2) cc += 0.5;
      if (foundGood.some(w => ['moreover','furthermore','conversely','nevertheless','consequently','on the one hand','in conclusion','by contrast'].includes(w))) cc += 0.5;
      cc = roundHalfBand(Math.min(8.5, Math.max(3.5, cc)));

      let lr = 5.0;
      lr += Math.min(2.5, foundGood.length * 0.35);
      if (ttr >= 0.58) lr += 0.5;
      lr -= Math.min(1.5, Math.max(0, foundWeak.length - 1) * 0.25);
      lr = roundHalfBand(Math.min(8.5, Math.max(3.5, lr)));

      let gra = 5.5;
      if (avgLen >= 14 && avgLen <= 26) gra += 1.0;
      else if (avgLen < 10) gra -= 0.5;
      if (complexCount >= 4) gra += 1.0;
      gra -= Math.min(2.5, trapHits.length * 0.45);
      gra = roundHalfBand(Math.min(8.5, Math.max(3.5, gra)));

      const overall = roundHalfBand((ta + cc + lr + gra) / 4);

      // Build Inline Annotated Essay HTML
      let annotated = escHtml(raw).replace(/\n/g, '<br/>');
      // Highlight grammar traps (wavy red underline)
      trapHits.forEach(h => {
        const safeSample = escHtml(h.sample);
        if (safeSample.length >= 2) {
          annotated = annotated.replace(safeSample, `<span class="v39-err-wavy" title="${escHtml(h.label + ': ' + h.fix)}">${safeSample}</span>`);
        }
      });
      // Highlight good academic words (emerald)
      foundGood.slice(0, 18).forEach(gw => {
        const esc = gw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        annotated = annotated.replace(new RegExp(`\\b(${esc})\\b`, 'gi'), '<span class="essay-hl-good">$1</span>');
      });
      // Highlight weak words (amber)
      foundWeak.slice(0, 12).forEach(([ww]) => {
        const esc = ww.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        annotated = annotated.replace(new RegExp(`\\b(${esc})\\b`, 'gi'), '<span class="essay-hl-weak">$1</span>');
      });

      const pct = Math.min(100, Math.round((overall / 8.5) * 100));
      const readinessEl = document.getElementById('essayReadinessBadge');
      if (readinessEl) readinessEl.textContent = `Band ước tính: ${overall.toFixed(1)} (${pct}%)`;

      const metricsEl = document.getElementById('essayReportMetrics');
      if (metricsEl) {
        metricsEl.className = 'grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs';
        metricsEl.innerHTML = `
          <div class="v39-band-card bg-teal-700 text-white"><div class="text-[9.5px] opacity-85 uppercase">Overall</div><div class="font-mono font-extrabold text-lg">${overall.toFixed(1)}</div></div>
          <div class="v39-band-card surface-muted"><div class="text-[9.5px] text-muted uppercase">${isT1 ? 'TA' : 'TR'}</div><div class="font-mono font-bold text-base">${ta.toFixed(1)}</div></div>
          <div class="v39-band-card surface-muted"><div class="text-[9.5px] text-muted uppercase">CC</div><div class="font-mono font-bold text-base">${cc.toFixed(1)}</div></div>
          <div class="v39-band-card surface-muted"><div class="text-[9.5px] text-muted uppercase">LR</div><div class="font-mono font-bold text-base">${lr.toFixed(1)}</div></div>
          <div class="v39-band-card surface-muted"><div class="text-[9.5px] text-muted uppercase">GRA</div><div class="font-mono font-bold text-base">${gra.toFixed(1)}</div></div>
        `;
      }

      const weakBox = document.getElementById('essayWeakWordsBox');
      if (weakBox) {
        const trapHtml = trapHits.length
          ? `<div class="space-y-1.5 pt-2">
              <div class="font-bold text-rose-700 dark:text-rose-300">🩺 Phát hiện ${trapHits.length} bẫy ngữ pháp / văn phong người Việt:</div>
              ${trapHits.map(t => `<div class="p-2 rounded-lg bg-rose-50/80 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800/60">
                <span class="v39-err-wavy font-mono font-semibold">${escHtml(t.sample)}</span> — <strong>${escHtml(t.label)}:</strong> ${escHtml(t.fix)}
              </div>`).join('')}
            </div>`
          : `<div class="text-emerald-700 dark:text-emerald-300 font-semibold pt-1">✓ Không phát hiện bẫy ngữ pháp kinh điển của người Việt!</div>`;

        const overviewNote = !hasOverview
          ? `<div class="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/35 border border-amber-300 text-amber-900 dark:text-amber-200 mt-1.5">⚠️ <strong>Task 1 thiếu Overview!</strong> Giám khảo sẽ khóa TA ≤ 5.0 nếu không có đoạn <em>"Overall, ..."</em>.</div>`
          : '';

        const weakUpgradeHtml = foundWeak.length
          ? `<div class="pt-2 space-y-1.5">
              <div class="font-bold text-amber-800 dark:text-amber-300">✨ Nâng cấp từ sơ cấp 1-chạm (bấm để thay ngay trong bài viết):</div>
              ${foundWeak.map(([w, sug]) => {
                const firstSug = sug.split('/')[0].trim();
                return `<div class="flex flex-wrap items-center gap-1.5">
                  <span class="essay-hl-weak">${escHtml(w)}</span> →
                  ${sug.split('/').map(op => {
                    const cleanOp = op.trim();
                    return `<button type="button" data-v39-rep="${escHtml(w)}|${escHtml(cleanOp)}" class="px-2 py-0.5 rounded-md bg-teal-50 text-teal-800 border border-teal-200 dark:bg-teal-900/40 dark:text-teal-200 text-[11px] font-semibold hover:bg-teal-700 hover:text-white transition">Đổi → ${escHtml(cleanOp)}</button>`;
                  }).join('')}
                </div>`;
              }).join('')}
            </div>`
          : `<div class="text-emerald-700 dark:text-emerald-300 font-semibold pt-1">✓ Rất tốt! Không thấy từ vựng sơ cấp bị lặp.</div>`;

        weakBox.innerHTML = `${overviewNote}${trapHtml}${weakUpgradeHtml}`;
        weakBox.querySelectorAll('[data-v39-rep]').forEach(btn => {
          btn.addEventListener('click', () => {
            const [fromW, toW] = btn.dataset.v39Rep.split('|');
            const area = document.getElementById('writeArea');
            if (!area) return;
            const esc = fromW.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            area.value = area.value.replace(new RegExp(`\\b${esc}\\b`, 'i'), toW);
            area.dispatchEvent(new Event('input'));
            window.v39AnalyzeEssayPro(area.value.trim(), wp);
            safeToast(`Đã nâng cấp "${fromW}" → "${toW}"!`, 'success');
          });
        });
      }

      const goodBox = document.getElementById('essayGoodWordsBox');
      if (goodBox) {
        // v40: Auto-Polished Band 8.0 Preview (fixes common VN grammar traps & upgrades weak words)
        let polished = raw;
        polished = polished.replace(/\b(although|even though|though)\b([^.?!]{1,120}),?\s*\bbut\b\s*/gi, '$1$2, ');
        polished = polished.replace(/\bbecause\b([^.?!]{1,120}),?\s*\bso\b\s*/gi, 'Because$1, ');
        polished = polished.replace(/\bin nowadays\b/gi, 'Nowadays');
        polished = polished.replace(/\bmany peoples\b/gi, 'many individuals');
        polished = polished.replace(/\bpeoples are\b/gi, 'people are');
        polished = polished.replace(/\bmore\s+(easier|better|worse|cheaper|bigger|higher|lower|faster|slower|stronger|weaker)\b/gi, '$1');
        polished = polished.replace(/\bi am not agree\b/gi, 'I disagree');
        polished = polished.replace(/\bi am agree\b/gi, 'I concur');
        polished = polished.replace(/\bdepend of\b/gi, 'rely on');
        polished = polished.replace(/\bdiscuss about\b/gi, 'discuss');
        polished = polished.replace(/\bcan able to\b/gi, 'can');
        polished = polished.replace(/(^|[.!?]\s+)have\s+(many|a lot of|several|some)\b/gi, '$1There are $2');
        polished = polished.replace(/\baccording to me\b/gi, 'From my perspective');
        polished = polished.replace(/\bmore and more\b/gi, 'an increasing number of');
        polished = polished.replace(/\bmake a research\b/gi, 'conduct research');
        polished = polished.replace(/\bdo a mistake\b/gi, 'make a mistake');
        polished = polished.replace(/\bbig rain\b/gi, 'heavy rain');
        const expandMap = { "don't": 'do not', "can't": 'cannot', "won't": 'will not', "isn't": 'is not', "aren't": 'are not', "doesn't": 'does not', "didn't": 'did not', "wouldn't": 'would not', "couldn't": 'could not', "shouldn't": 'should not', "it's": 'it is', "that's": 'that is' };
        Object.entries(expandMap).forEach(([k, v]) => {
          polished = polished.replace(new RegExp(`\\b${k}\\b`, 'gi'), v);
        });
        polished = polished.replace(/(?:^|([\s,(]))i(?=[\s,.!?])/g, '$1I');
        foundWeak.slice(0, 14).forEach(([ww, sug]) => {
          const esc = ww.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const firstSug = sug.split('/')[0].trim();
          polished = polished.replace(new RegExp(`\\b${esc}\\b`, 'i'), firstSug);
        });
        const changedPolish = polished.trim() !== raw.trim();

        goodBox.innerHTML = `
          <div class="pt-2 space-y-2.5">
            <div class="text-[11px] text-muted font-mono">Độ dài: <strong>${wc}/${target}</strong> từ · Đoạn: <strong>${paras}</strong> · TB từ/câu: <strong>${avgLen.toFixed(1)}</strong> · Câu phức: <strong>${complexCount}</strong> · Đa dạng từ (TTR): <strong>${Math.round(ttr * 100)}%</strong></div>
            ${foundGood.length
              ? `<div class="font-semibold text-emerald-700 dark:text-emerald-300">Cụm Band 7.5+ đã dùng (${foundGood.length}):</div><div class="flex flex-wrap gap-1">${foundGood.map(w => `<span class="essay-hl-good">${escHtml(w)}</span>`).join('')}</div>`
              : `<div class="text-muted">Gợi ý: Bổ sung cụm nối học thuật như <em>Moreover, Conversely, mitigate, imperative, is likely to</em>.</div>`}
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-2.5 pt-1">
              <div>
                <div class="text-[10.5px] font-bold uppercase text-muted mb-1">📄 Bài viết đã chấm lỗi trực tiếp (rê chuột xem cách sửa):</div>
                <div class="p-3 rounded-xl surface-muted border text-xs leading-7 font-serif max-h-60 overflow-y-auto" style="border-color:var(--border-subtle)">${annotated}</div>
              </div>
              <div class="space-y-1.5">
                <div class="flex flex-wrap items-center justify-between gap-1">
                  <span class="text-[10.5px] font-bold uppercase text-emerald-700 dark:text-emerald-300">✨ Bản Gọt Lỗi &amp; Nâng Cấp Tự Động (Band 8.0 Preview)</span>
                  <div class="flex gap-1">
                    <button type="button" id="v40ApplyPolishBtn" class="px-2 py-0.5 rounded bg-emerald-700 text-white text-[10.5px] font-bold hover:bg-emerald-800">📋 Áp dụng vào khung viết</button>
                    <button type="button" id="v40ListenPolishBtn" class="px-2 py-0.5 rounded surface-muted text-[10.5px] font-semibold">🔊 Nghe bản nâng cấp</button>
                  </div>
                </div>
                <div class="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs leading-7 font-serif max-h-60 overflow-y-auto whitespace-pre-wrap">${escHtml(polished)}</div>
                ${!changedPolish ? '<div class="text-[10.5px] text-emerald-700 dark:text-emerald-300">✓ Bài viết đã khá sạch lỗi mẫu & từ yếu cơ bản!</div>' : ''}
              </div>
            </div>
          </div>`;

        const applyBtn = goodBox.querySelector('#v40ApplyPolishBtn');
        if (applyBtn) applyBtn.onclick = () => {
          const area = document.getElementById('writeArea');
          if (!area) return;
          area.value = polished;
          area.dispatchEvent(new Event('input'));
          window.v39AnalyzeEssayPro(area.value.trim(), wp);
          safeToast('Đã áp dụng bản gọt lỗi & nâng cấp Band 8.0 vào khung viết!', 'success');
        };
        const listenBtn = goodBox.querySelector('#v40ListenPolishBtn');
        if (listenBtn) listenBtn.onclick = () => safeSpeak(polished.slice(0, 1200), 'en-GB', 0.92);
      }

      box.classList.remove('hidden');
      safeToast(`Đã chấm xong theo 4 tiêu chí! Band ước tính: ${overall.toFixed(1)} (+10 XP)`, 'success');
    };
  }

  // =========================================================================
  // 4. MODULE: READING PRO SUITE (Multi-Color HL + CSS Custom Highlight X-Ray + Notes + Nav)
  // =========================================================================
  function initReadingProSuite() {
    const passage = document.getElementById('readPassage');
    const xrayBtn = document.getElementById('v39ReadXrayBtn');
    const xrayLegend = document.getElementById('v39XrayLegend');
    const notesToggle = document.getElementById('v39ReadNotesToggle');
    const notesBox = document.getElementById('v39ReadNotesBox');
    const navStrip = document.getElementById('v39ReadNavStrip');
    const hlClear = document.getElementById('v39HlClearBtn');
    if (!passage) return;

    let hlColor = 'amber';
    let xrayOn = false;
    let currentLessonId = 'r1';
    const notesStore = loadJson(LS_READ_NOTES, {});

    // Palette buttons
    const colorClassMap = {
      amber: 'bg-amber-200/90 dark:bg-amber-500/40',
      emerald: 'bg-emerald-200/90 dark:bg-emerald-500/40',
      pink: 'bg-pink-200/90 dark:bg-pink-500/40'
    };
    document.querySelectorAll('[data-hl-color]').forEach(btn => {
      btn.addEventListener('click', () => {
        hlColor = btn.dataset.hlColor;
        document.querySelectorAll('[data-hl-color]').forEach(x => {
          const active = x === btn;
          x.setAttribute('aria-pressed', active ? 'true' : 'false');
          x.classList.toggle('ring-2', active);
          x.classList.toggle('ring-teal-700', active);
          x.classList.toggle('opacity-75', !active);
        });
        safeToast(`Đã chọn màu bút nhớ: ${hlColor === 'amber' ? 'Vàng' : hlColor === 'emerald' ? 'Xanh lá' : 'Hồng'}`, 'info');
      });
    });

    // Apply selected color to newly added <mark> by observing passage additions cleanly
    const mo = new MutationObserver(muts => {
      muts.forEach(m => {
        m.addedNodes.forEach(node => {
          if (node.nodeType === 1 && node.tagName === 'MARK' && !node.dataset.v39Colored && !node.className.includes('v39-xray')) {
            node.dataset.v39Colored = '1';
            node.className = `${colorClassMap[hlColor] || colorClassMap.amber} text-inherit rounded px-0.5`;
          }
        });
      });
    });
    mo.observe(passage, { childList: true, subtree: true });

    if (hlClear) {
      hlClear.addEventListener('click', () => {
        passage.querySelectorAll('mark').forEach(mk => {
          if (mk.className.includes('v39-xray')) return;
          const parent = mk.parentNode;
          while (mk.firstChild) parent.insertBefore(mk.firstChild, mk);
          parent.removeChild(mk);
          parent.normalize();
        });
        safeToast('Đã xóa các nét bút nhớ dòng.', 'info');
      });
    }

    // DOL Linearthinking X-Ray using CSS Custom Highlight API (with <mark> fallback)
    const XRAY_GROUPS = [
      { name: 'v39-xray-contrast', re: /\b(however|although|even though|though|despite|in spite of|whereas|while|conversely|yet|instead|rather than|nevertheless|nonetheless)\b/gi },
      { name: 'v39-xray-cause', re: /\b(therefore|consequently|thus|hence|because|as a result|leads? to|led to|due to|resulting in|triggers?|causes?)\b/gi },
      { name: 'v39-xray-trap', re: /\b(only|always|never|all|none|solely|exclusively|rarely|entirely|completely|always|every|must|impossible)\b/gi }
    ];

    function clearXray() {
      if (window.CSS && CSS.highlights) {
        XRAY_GROUPS.forEach(g => CSS.highlights.delete(g.name));
      } else {
        passage.querySelectorAll('mark.v39-xray-fallback').forEach(mk => {
          const parent = mk.parentNode;
          while (mk.firstChild) parent.insertBefore(mk.firstChild, mk);
          parent.removeChild(mk);
          parent.normalize();
        });
      }
    }

    function applyXray() {
      clearXray();
      if (!xrayOn) return;
      if (window.CSS && CSS.highlights && typeof Highlight !== 'undefined') {
        const walker = document.createTreeWalker(passage, NodeFilter.SHOW_TEXT);
        const textNodes = [];
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          if (n.textContent && n.textContent.trim().length) textNodes.push(n);
        }
        XRAY_GROUPS.forEach((g, idx) => {
          const ranges = [];
          textNodes.forEach(tn => {
            g.re.lastIndex = 0;
            const t = tn.textContent;
            let match;
            while ((match = g.re.exec(t)) !== null) {
              const r = new Range();
              r.setStart(tn, match.index);
              r.setEnd(tn, match.index + match[0].length);
              ranges.push(r);
            }
          });
          if (ranges.length) {
            const hl = new Highlight(...ranges);
            hl.priority = idx + 1;
            CSS.highlights.set(g.name, hl);
          }
        });
      } else {
        // Fallback: safe TreeWalker <mark> wrapping
        const walker = document.createTreeWalker(passage, NodeFilter.SHOW_TEXT);
        const nodes = [];
        for (let n = walker.nextNode(); n; n = walker.nextNode()) nodes.push(n);
        nodes.forEach(tn => {
          let html = tn.textContent;
          let changed = false;
          XRAY_GROUPS.forEach(g => {
            g.re.lastIndex = 0;
            if (g.re.test(html)) changed = true;
          });
          if (!changed) return;
          const wrap = document.createElement('span');
          let out = escHtml(html);
          XRAY_GROUPS.forEach(g => {
            g.re.lastIndex = 0;
            out = out.replace(g.re, `<mark class="v39-xray-fallback ${g.name}">$1</mark>`);
          });
          wrap.innerHTML = out;
          tn.replaceWith(...wrap.childNodes);
        });
      }
    }

    if (xrayBtn) {
      xrayBtn.addEventListener('click', () => {
        xrayOn = !xrayOn;
        xrayBtn.className = xrayOn
          ? 'px-2.5 py-1 rounded-md bg-indigo-600 text-white font-bold shadow-sm'
          : 'px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200 dark:bg-indigo-900/40 dark:text-indigo-200 dark:border-indigo-700 font-semibold hover:opacity-90';
        if (xrayLegend) xrayLegend.classList.toggle('hidden', !xrayOn);
        applyXray();
        safeToast(xrayOn ? 'Đã bật X-Ray Cấu trúc (DOL Linearthinking)!' : 'Đã tắt X-Ray Cấu trúc.', 'info');
      });
    }

    // Per-passage Notes
    function renderNotes() {
      if (!notesBox) return;
      notesBox.innerHTML = `
        <div class="flex items-center justify-between">
          <span class="font-bold text-xs text-teal-800 dark:text-teal-200">📝 Ghi chú riêng cho bài đọc (${escHtml(currentLessonId)})</span>
          <span id="v39NoteSaved" class="text-[10px] font-mono text-muted">Tự lưu</span>
        </div>
        <textarea id="v39NoteArea" rows="3" placeholder="Ghi lại ý chính từng đoạn (Read Connection), từ khóa Paraphrase, hoặc bẫy T/F/NG..." class="w-full p-2 rounded-lg surface-card border text-xs leading-relaxed" style="border-color:var(--border-subtle)">${escHtml(notesStore[currentLessonId] || '')}</textarea>`;
      const area = notesBox.querySelector('#v39NoteArea');
      if (area) {
        area.addEventListener('input', () => {
          notesStore[currentLessonId] = area.value;
          saveJson(LS_READ_NOTES, notesStore);
          const sv = notesBox.querySelector('#v39NoteSaved');
          if (sv) sv.textContent = '✓ Đã lưu';
        });
      }
    }
    if (notesToggle && notesBox) {
      notesToggle.addEventListener('click', () => {
        const show = notesBox.classList.toggle('hidden') === false;
        if (show) renderNotes();
      });
    }

    // Computer-Delivered Question Navigator Strip
    function renderNavStrip() {
      if (!navStrip) return;
      const qEls = document.querySelectorAll('#readQuestions [data-rq]');
      if (!qEls.length) { navStrip.innerHTML = ''; return; }
      navStrip.innerHTML = Array.from(qEls).map((el, i) => {
        const checked = !!el.querySelector('input[type="radio"]:checked');
        return `<button type="button" data-qjump="${i}" class="w-7 h-7 rounded-md font-mono text-[11px] font-bold border transition ${checked ? 'bg-teal-700 text-white border-teal-700' : 'surface-muted border-transparent hover:border-teal-600'}">Q${i + 1}</button>`;
      }).join('');
      navStrip.querySelectorAll('[data-qjump]').forEach(btn => {
        btn.addEventListener('click', () => {
          const target = document.querySelector(`#readQuestions [data-rq="${btn.dataset.qjump}"]`);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      });
    }
    document.addEventListener('change', (e) => {
      if (e.target && e.target.closest && e.target.closest('#readQuestions')) renderNavStrip();
    });

    window.addEventListener('v39:lesson-changed', (ev) => {
      if (!ev.detail || ev.detail.skill !== 'reading') return;
      currentLessonId = (ev.detail.lesson && ev.detail.lesson.id) || 'r1';
      if (notesBox && !notesBox.classList.contains('hidden')) renderNotes();
      setTimeout(() => { renderNavStrip(); if (xrayOn) applyXray(); }, 40);
    });
    setTimeout(renderNavStrip, 250);
  }

  // =========================================================================
  // 5. MODULE: LISTENING MULTI-SENTENCE INTERACTIVE DICTATION (DOL Style)
  // =========================================================================
  function initListeningDictationPro() {
    const bar = document.getElementById('v39MultiDictationBar');
    if (!bar) return;

    let lines = [];
    let idx = 0;
    let hintCount = 0;

    function getAccent() {
      const el = document.getElementById('listenAccent');
      return el ? el.value : 'en-GB';
    }

    function renderBar() {
      if (!lines.length) {
        bar.innerHTML = '';
        return;
      }
      const curRaw = (lines[idx] || '').replace(/^[A-Za-z\s]+:\s*/, '').trim();
      const words = curRaw.split(/\s+/).filter(Boolean);
      const hintWords = words.slice(0, hintCount).join(' ');

      bar.innerHTML = `
        <div class="p-2.5 rounded-xl surface-muted border flex flex-wrap items-center justify-between gap-2 text-[11px]" style="border-color:var(--border-subtle)">
          <div class="flex items-center gap-1.5 font-mono font-bold">
            <button type="button" id="v39DictPrev" class="px-2 py-1 rounded surface-card hover:opacity-80">←</button>
            <span class="text-teal-700 dark:text-teal-300">Câu ${idx + 1} / ${lines.length}</span>
            <button type="button" id="v39DictNext" class="px-2 py-1 rounded surface-card hover:opacity-80">→</button>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" id="v39DictPlay" class="px-2.5 py-1 rounded bg-teal-700 text-white font-bold hover:bg-teal-800">🔊 Nghe câu này</button>
            <button type="button" id="v39DictSlow" class="px-2 py-1 rounded surface-card font-semibold">🐢 0.72x</button>
            <button type="button" id="v39DictHint" class="px-2 py-1 rounded bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200 font-semibold">💡 Gợi ý từ</button>
            <button type="button" id="v39DictCheck" class="px-2.5 py-1 rounded bg-emerald-600 text-white font-bold hover:bg-emerald-700">✓ Chấm từng từ</button>
          </div>
        </div>
        ${hintCount > 0 ? `<div class="text-[11px] font-mono text-amber-700 dark:text-amber-300 px-1 pt-1">Gợi ý: <strong>${escHtml(hintWords)}</strong>${hintCount < words.length ? ' …' : ''}</div>` : ''}
      `;

      bar.querySelector('#v39DictPrev').onclick = () => { idx = (idx - 1 + lines.length) % lines.length; hintCount = 0; renderBar(); safeSpeak((lines[idx] || '').replace(/^[A-Za-z\s]+:\s*/, ''), getAccent(), 0.9); };
      bar.querySelector('#v39DictNext').onclick = () => { idx = (idx + 1) % lines.length; hintCount = 0; renderBar(); safeSpeak((lines[idx] || '').replace(/^[A-Za-z\s]+:\s*/, ''), getAccent(), 0.9); };
      bar.querySelector('#v39DictPlay').onclick = () => safeSpeak(curRaw, getAccent(), 0.92);
      bar.querySelector('#v39DictSlow').onclick = () => safeSpeak(curRaw, getAccent(), 0.72);
      bar.querySelector('#v39DictHint').onclick = () => { hintCount = Math.min(words.length, hintCount + 2); renderBar(); };
      bar.querySelector('#v39DictCheck').onclick = () => {
        const inp = document.getElementById('dictationInput');
        const diffEl = document.getElementById('dictationDiff');
        const scEl = document.getElementById('dictationScore');
        const typed = (inp?.value || '').trim();
        if (!typed) { safeSpeak(curRaw, getAccent(), 0.9); return; }
        const norm = (s) => s.toLowerCase().replace(/[^a-z0-9'\s]/g, '').split(/\s+/).filter(Boolean);
        const tw = norm(curRaw);
        const uw = norm(typed);
        let hits = 0;
        const html = tw.map((w, i) => {
          const ok = uw[i] === w || uw.includes(w);
          if (uw[i] === w) hits++;
          return ok
            ? `<span class="text-emerald-700 dark:text-emerald-300 font-bold">${escHtml(w)}</span>`
            : `<span class="text-rose-600 dark:text-rose-400 underline font-bold">${escHtml(w)}</span>`;
        }).join(' ');
        const pct = tw.length ? Math.round((hits / tw.length) * 100) : 0;
        if (scEl) scEl.textContent = `Đúng: ${pct}%`;
        if (diffEl) {
          diffEl.classList.remove('hidden');
          diffEl.innerHTML = `<div class="mb-1 text-[10.5px] font-bold text-muted">So sánh từng từ (Xanh = khớp vị trí · Đỏ = nghe sót/sai chính tả):</div><div class="font-mono leading-relaxed">${html}</div>`;
        }
        if (pct >= 85) { safeAddXp(5); safeToast(`Xuất sắc ${pct}%! (+5 XP)`, 'success'); }
      };
    }

    window.addEventListener('v39:lesson-changed', (ev) => {
      if (!ev.detail || ev.detail.skill !== 'listening') return;
      const tx = (ev.detail.lesson && ev.detail.lesson.transcript) || '';
      lines = String(tx).split(/\n+/).map(x => x.trim()).filter(Boolean);
      idx = 0;
      hintCount = 0;
      renderBar();
    });
  }

  // =========================================================================
  // 6. MODULE: VIRTUAL SPEAKING EXAMINER ROOM (3 Parts + 4-Criterion Scoring) & Shadow Matcher
  // =========================================================================
  function initVirtualSpeakingRoom() {
    const host = document.getElementById('v39VirtualSpeakingRoom');
    if (!host) return;

    const SETS = {
      1: [
        { q: 'Do you work or are you a student?', model: 'I am currently working full-time while preparing for the IELTS exam. Although my schedule is fairly demanding, I genuinely enjoy building practical skills every single day.' },
        { q: 'What do you like most about your neighborhood?', model: 'What I appreciate most is the lively sense of community. Despite rapid urban growth, local cafés and morning markets still make daily life feel warm and convenient.' },
        { q: 'Do you prefer studying in the morning or at night?', model: 'It depends on the task. I prefer reviewing vocabulary in the early morning when my mind is sharp, whereas writing essays feels smoother late at night when everything is quiet.' }
      ],
      2: [
        { q: 'Describe a useful skill you learned recently. (Who helped you, how you practiced, why it was challenging, and how it helps you now.)', model: 'One practical skill I recently mastered is structured self-study using spaced repetition. At first, keeping up a daily streak felt tough, yet breaking sessions into twenty focused minutes changed everything. Now I retain academic collocations far more effortlessly and feel noticeably more confident speaking English.' }
      ],
      3: [
        { q: 'Will artificial intelligence eventually replace human teachers?', model: 'While AI excels at personalized drills and instant feedback, human teachers remain irreplaceable for empathy, mentorship, and spark of curiosity. Therefore, a hybrid classroom combining both strengths is clearly the most effective path forward.' },
        { q: 'Should governments invest more in public transport than in wider roads?', model: 'From my perspective, prioritizing public transport is far more sustainable. Expanding roads often triggers induced demand and worsens urban emissions, whereas reliable metro and bus networks alleviate gridlock while keeping cities livable.' },
        { q: 'Why do many young people struggle with long attention spans today?', model: 'Short-form algorithmic feeds train brains to crave instant novelty every few seconds. As a result, deep reading feels comparatively slow unless learners deliberately protect phone-free focus blocks each day.' }
      ]
    };

    let part = 1;
    let qIdx = 0;
    let transcript = '';
    let isRec = false;
    let startTs = 0;
    let prepTimer = null;
    let prepLeft = 60;
    let recObj = null;
    let ppfNotes = { past: '', present: '', action: '', future: '' };
    const SPEAK_IDIOMS = [
      'to be honest, it was a real eye-opener',
      'at first, it felt like climbing a steep hill',
      'it has really stood me in good stead',
      'little by little, it became second nature'
    ];

    function highlightEndings(text) {
      return escHtml(text || '').replace(/\b([A-Za-z]{2,})(ed|s|t|k)\b/g, (m, stem, end) => {
        const lower = m.toLowerCase();
        if (['is', 'as', 'it', 'at', 'was', 'has', 'his', 'its', 'but', 'not', 'yet', 'out', 'that', 'what', 'this'].includes(lower)) return m;
        return `<span class="v40-end-sound" title="Chú ý bật rõ âm cuối /-${end}/">${stem}<u class="font-extrabold text-amber-700 dark:text-amber-300 decoration-2">${end}</u></span>`;
      });
    }

    function scoreSpeaking(text, durSec) {
      const words = (text.match(/[A-Za-z'-]+/g) || []);
      const wc = words.length;
      if (wc < 8) return null;
      const wpm = durSec > 3 ? Math.round((wc / durSec) * 60) : 120;
      const uniq = new Set(words.map(x => x.toLowerCase())).size;
      const ttr = uniq / wc;
      const fillers = (text.match(/\b(um|uh|er|erm|like|you know)\b/gi) || []).length;
      const complex = (text.match(/\b(although|however|whereas|because|which|who|if|while|moreover|therefore|actually|honestly|to be honest)\b/gi) || []).length;
      const endingCount = (text.match(/\b[A-Za-z]{3,}(?:ed|s|t|k)\b/gi) || []).length;

      let fc = 5.5 + (wc >= 35 ? 1.0 : 0) + (wpm >= 110 && wpm <= 165 ? 1.0 : 0) - Math.min(1.5, fillers * 0.35);
      let lr = 5.5 + (ttr >= 0.65 ? 1.0 : 0.3) + (complex >= 2 ? 0.5 : 0);
      let gra = 5.5 + (complex >= 3 ? 1.5 : complex >= 1 ? 0.5 : 0);
      let pr = 6.0 + (wc >= 25 && fillers <= 2 ? 0.5 : 0);
      fc = roundHalfBand(Math.min(8.5, Math.max(4.0, fc)));
      lr = roundHalfBand(Math.min(8.5, Math.max(4.0, lr)));
      gra = roundHalfBand(Math.min(8.5, Math.max(4.0, gra)));
      pr = roundHalfBand(Math.min(8.5, Math.max(4.0, pr)));
      return { fc, lr, gra, pr, ov: roundHalfBand((fc + lr + gra + pr) / 4), wc, wpm, fillers, ttr: Math.round(ttr * 100), complex, endingCount };
    }

    function render(report = null) {
      const qs = SETS[part];
      const cur = qs[qIdx % qs.length];
      host.innerHTML = `
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-2">
          <div>
            <span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200">VIRTUAL SPEAKING ROOM v40 · PREP.VN STYLE</span>
            <h3 class="font-serif text-lg font-bold mt-1">🎤 Phòng Thi Nói Ảo (Giám Khảo Hỏi, Mind-Map PPF &amp; Radar Âm Cuối)</h3>
          </div>
          <div class="flex gap-1.5">
            ${[1, 2, 3].map(p => `<button type="button" data-vs-part="${p}" class="v38-pill ${p === part ? 'active' : ''}">Part ${p}</button>`).join('')}
          </div>
        </div>

        <div class="p-3.5 rounded-xl surface-muted space-y-2 border" style="border-color:var(--border-subtle)">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-mono text-[10.5px] font-bold text-rose-700 dark:text-rose-300">Giám khảo · Part ${part} (Câu ${qIdx + 1}/${qs.length})</span>
            <div class="flex gap-1.5">
              <button type="button" id="vsAskUk" class="px-2.5 py-1 rounded bg-teal-700 text-white text-[11px] font-bold">🔊 Nghe giám khảo (UK)</button>
              <button type="button" id="vsAskAu" class="px-2.5 py-1 rounded surface-card text-[11px] font-semibold">AU</button>
              ${part === 2 ? `<button type="button" id="vsPrepBtn" class="px-2.5 py-1 rounded bg-amber-100 text-amber-900 text-[11px] font-bold">⏱ Prep ${prepLeft}s</button>` : ''}
            </div>
          </div>
          <div class="font-serif text-sm sm:text-base font-bold leading-snug">${escHtml(cur.q)}</div>
        </div>

        ${part === 2 ? `
          <div class="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/60 space-y-2.5 text-xs">
            <div class="flex flex-wrap items-center justify-between gap-1">
              <span class="font-bold text-amber-900 dark:text-amber-200">🗺️ Nháp Mind-Map 1 phút (PPF × 5W1H) — ghim khi đang nói:</span>
              <span class="text-[10px] font-mono text-muted">Chỉ ghi từ khóa, không viết nguyên câu</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              <input data-ppf="past" value="${escHtml(ppfNotes.past)}" placeholder="⏪ Past (When/Where/Who)" class="px-2.5 py-1.5 rounded-lg surface-card border text-[11px]" style="border-color:var(--border-subtle)" />
              <input data-ppf="present" value="${escHtml(ppfNotes.present)}" placeholder="🎯 Core (What skill/Why)" class="px-2.5 py-1.5 rounded-lg surface-card border text-[11px]" style="border-color:var(--border-subtle)" />
              <input data-ppf="action" value="${escHtml(ppfNotes.action)}" placeholder="⚡ How / Challenge" class="px-2.5 py-1.5 rounded-lg surface-card border text-[11px]" style="border-color:var(--border-subtle)" />
              <input data-ppf="future" value="${escHtml(ppfNotes.future)}" placeholder="🚀 Future / Feeling" class="px-2.5 py-1.5 rounded-lg surface-card border text-[11px]" style="border-color:var(--border-subtle)" />
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[10px] font-bold text-muted uppercase">Chèn Idiom Band 8.0:</span>
              ${SPEAK_IDIOMS.map(id => `<button type="button" data-vs-idiom="${escHtml(id)}" class="px-2 py-0.5 rounded-full bg-white/85 dark:bg-slate-900/70 border border-amber-300 dark:border-amber-700 text-[10.5px] font-semibold hover:bg-amber-200 dark:hover:bg-amber-900/50 transition">+ "${escHtml(id)}"</button>`).join('')}
            </div>
          </div>` : ''}

        <div class="space-y-2">
          <textarea id="vsTranscript" rows="3" placeholder="Bấm '🎙 Bắt đầu nói' để gỡ băng giọng nói tự động, HOẶC tự gõ câu trả lời tiếng Anh của bạn tại đây để giám khảo chấm 4 tiêu chí..." class="w-full p-3 rounded-xl surface-card border text-xs sm:text-sm leading-relaxed" style="border-color:var(--border-subtle)">${escHtml(transcript)}</textarea>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" id="vsRecBtn" class="px-3.5 py-2 rounded-lg ${isRec ? 'bg-slate-800' : 'bg-rose-600 hover:bg-rose-700'} text-white text-xs font-bold">${isRec ? '⏹ Dừng nói &amp; Chấm' : '🎙 Bắt đầu nói'}</button>
            <button type="button" id="vsGradeBtn" class="px-3.5 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">⚖️ Chấm 4 tiêu chí (+10 XP)</button>
            <button type="button" id="vsNextBtn" class="ml-auto px-3 py-2 rounded-lg surface-muted text-xs font-semibold">Câu tiếp theo →</button>
          </div>
        </div>

        ${report ? `
          <div class="space-y-3 pt-2 border-t" style="border-color:var(--border-subtle)">
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
              <div class="v39-band-card bg-rose-600 text-white"><div class="text-[9.5px] opacity-85">OVERALL</div><div class="font-mono font-extrabold text-lg">${report.ov.toFixed(1)}</div></div>
              <div class="v39-band-card surface-muted"><div class="text-[9.5px] text-muted">FC</div><div class="font-mono font-bold text-base">${report.fc.toFixed(1)}</div></div>
              <div class="v39-band-card surface-muted"><div class="text-[9.5px] text-muted">LR</div><div class="font-mono font-bold text-base">${report.lr.toFixed(1)}</div></div>
              <div class="v39-band-card surface-muted"><div class="text-[9.5px] text-muted">GRA</div><div class="font-mono font-bold text-base">${report.gra.toFixed(1)}</div></div>
              <div class="v39-band-card surface-muted"><div class="text-[9.5px] text-muted">PR</div><div class="font-mono font-bold text-base">${report.pr.toFixed(1)}</div></div>
            </div>
            <div class="text-[11px] font-mono text-muted">Số từ: <strong>${report.wc}</strong> · Tốc độ: <strong>${report.wpm} WPM</strong> (chuẩn 120–155) · Fillers: <strong>${report.fillers}</strong> · Đa dạng từ: <strong>${report.ttr}%</strong> · Từ nối/câu phức: <strong>${report.complex}</strong> · Radar âm cuối: <strong>${report.endingCount} từ</strong></div>
            <div class="p-3 rounded-xl surface-muted border text-xs space-y-1" style="border-color:var(--border-subtle)">
              <div class="font-bold text-amber-800 dark:text-amber-300">🔊 Radar Âm Cuối (-s / -ed / -t / -k) trong bài nói của bạn:</div>
              <div class="font-serif leading-relaxed">${highlightEndings(transcript)}</div>
            </div>
            <div class="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs space-y-1">
              <div class="flex items-center justify-between"><strong class="text-emerald-800 dark:text-emerald-200">✨ Phiên bản nâng cấp Band 8.0+ (đã đánh dấu âm cuối):</strong><button type="button" id="vsSayModel" class="px-2 py-0.5 rounded bg-emerald-700 text-white text-[10.5px] font-bold">🔊 Nghe</button></div>
              <div class="font-serif italic leading-relaxed">"${highlightEndings(cur.model)}"</div>
            </div>
          </div>` : ''}
      `;

      host.querySelectorAll('[data-vs-part]').forEach(b => b.onclick = () => { part = Number(b.dataset.vsPart); qIdx = 0; transcript = ''; clearInterval(prepTimer); prepLeft = 60; render(); });
      host.querySelectorAll('[data-ppf]').forEach(inp => inp.oninput = () => { ppfNotes[inp.dataset.ppf] = inp.value; });
      host.querySelectorAll('[data-vs-idiom]').forEach(btn => btn.onclick = () => {
        const taEl = host.querySelector('#vsTranscript');
        const phrase = btn.dataset.vsIdiom;
        transcript = (transcript ? transcript.trim() + ' ' : '') + phrase;
        if (taEl) { taEl.value = transcript; taEl.focus(); }
        safeToast('Đã chèn Idiom Band 8.0!', 'info');
      });
      host.querySelector('#vsAskUk').onclick = () => safeSpeak(cur.q, 'en-GB', 0.92);
      host.querySelector('#vsAskAu').onclick = () => safeSpeak(cur.q, 'en-AU', 0.92);
      const pBtn = host.querySelector('#vsPrepBtn');
      if (pBtn) pBtn.onclick = () => {
        clearInterval(prepTimer); prepLeft = 60;
        prepTimer = setInterval(() => {
          prepLeft--;
          const el = host.querySelector('#vsPrepBtn');
          if (el) el.textContent = `⏱ Prep ${Math.max(0, prepLeft)}s`;
          if (prepLeft <= 0) { clearInterval(prepTimer); safeToast('Hết 1 phút chuẩn bị — bắt đầu nói ngay!', 'info'); }
        }, 1000);
      };
      const ta = host.querySelector('#vsTranscript');
      if (ta) ta.oninput = () => { transcript = ta.value; };
      host.querySelector('#vsNextBtn').onclick = () => { qIdx = (qIdx + 1) % qs.length; transcript = ''; render(); };
      host.querySelector('#vsGradeBtn').onclick = () => {
        const val = (host.querySelector('#vsTranscript')?.value || '').trim();
        transcript = val;
        const dur = startTs ? Math.max(5, (Date.now() - startTs) / 1000) : Math.max(10, val.split(/\s+/).length / 2.1);
        const rep = scoreSpeaking(val, dur);
        if (!rep) { safeToast('Hãy nói hoặc gõ ít nhất 8 từ tiếng Anh để giám khảo chấm nhé!', 'warn'); return; }
        safeAddXp(10);
        render(rep);
      };
      host.querySelector('#vsRecBtn').onclick = () => {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) { safeToast('Trình duyệt không hỗ trợ micro trực tiếp — bạn gõ câu trả lời vào ô rồi bấm Chấm nhé!', 'warn'); return; }
        if (isRec && recObj) {
          recObj.stop();
          isRec = false;
          const dur = Math.max(5, (Date.now() - startTs) / 1000);
          const rep = scoreSpeaking(transcript, dur);
          if (rep) safeAddXp(10);
          render(rep);
          return;
        }
        recObj = new SR();
        recObj.lang = 'en-US';
        recObj.continuous = true;
        recObj.interimResults = true;
        transcript = '';
        startTs = Date.now();
        isRec = true;
        recObj.onresult = (ev) => {
          let finalTxt = '';
          for (let i = 0; i < ev.results.length; i++) finalTxt += ev.results[i][0].transcript + ' ';
          transcript = finalTxt.trim();
          const tEl = host.querySelector('#vsTranscript');
          if (tEl) tEl.value = transcript;
        };
        recObj.onerror = () => { isRec = false; render(); safeToast('Không truy cập được micro — hãy cấp quyền hoặc gõ tay nhé.', 'warn'); };
        recObj.onend = () => { isRec = false; };
        recObj.start();
        render();
      };
      const sm = host.querySelector('#vsSayModel');
      if (sm) sm.onclick = () => safeSpeak(cur.model, 'en-GB', 0.92);
    }

    render();

    // Card-level Shadowing Matcher
    window.v39ShadowSpeakingCard = (item, cardEl) => {
      if (!item || !cardEl) return;
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      let resBox = cardEl.querySelector('.v39-shadow-res');
      if (!resBox) {
        resBox = document.createElement('div');
        resBox.className = 'v39-shadow-res mt-2 p-2.5 rounded-lg surface-muted border text-[11px] leading-relaxed';
        resBox.style.borderColor = 'var(--border-subtle)';
        cardEl.appendChild(resBox);
      }
      if (!SR) {
        resBox.textContent = 'Trình duyệt không hỗ trợ SpeechRecognition — hãy dùng nút "Nghe mẫu" và nhại theo to nhé!';
        return;
      }
      resBox.innerHTML = '🎙️ <strong>Đang lắng nghe...</strong> Hãy đọc to câu mẫu Band 7.5+ phía trên!';
      const sr = new SR();
      sr.lang = 'en-US';
      sr.interimResults = false;
      sr.onresult = (ev) => {
        const spoken = (ev.results[0] && ev.results[0][0] && ev.results[0][0].transcript) || '';
        const norm = (s) => s.toLowerCase().replace(/[^a-z0-9'\s]/g, '').split(/\s+/).filter(Boolean);
        const targetW = norm(item.sample || '');
        const spokenSet = new Set(norm(spoken));
        let hit = 0;
        const html = targetW.map(w => {
          if (spokenSet.has(w)) { hit++; return `<span class="text-emerald-700 dark:text-emerald-300 font-semibold">${escHtml(w)}</span>`; }
          return `<span class="text-rose-600 dark:text-rose-400 underline">${escHtml(w)}</span>`;
        }).join(' ');
        const pct = targetW.length ? Math.round((hit / targetW.length) * 100) : 0;
        resBox.innerHTML = `<div class="font-bold mb-1">🎯 Khớp phát âm: <span class="${pct >= 75 ? 'text-emerald-600' : 'text-amber-600'}">${pct}%</span> (Bạn nói: <em>"${escHtml(spoken)}"</em>)</div><div class="font-mono text-[10.5px]">${html}</div>`;
        if (pct >= 75) safeAddXp(5);
      };
      sr.onerror = () => { resBox.textContent = 'Không bắt được giọng nói. Kiểm tra quyền micro và thử lại nhé!'; };
      sr.start();
    };
  }

  // =========================================================================
  // 7. MODULE: SENTENCE SURGERY (20 Interactive Error-Fixing Drills)
  // =========================================================================
  const SURGERY_CASES = [
    { id: 'sg1', toks: ['Although', 'remote work', 'saves time,', 'but', 'some staff feel isolated.'], bad: 3, opts: ['(xóa bỏ "but")', 'however', 'and also'], ans: 0, fixTxt: 'Although remote work saves time, some staff feel isolated.', rule: 'Đã có "Although" thì TUYỆT ĐỐI bỏ "but"!' },
    { id: 'sg2', toks: ['In nowadays,', 'many teenagers', 'rely heavily', 'on short-form videos.'], bad: 0, opts: ['Nowadays,', 'At nowadays,', 'For nowadays,'], ans: 0, fixTxt: 'Nowadays, many teenagers rely heavily on short-form videos.', rule: 'Không dùng giới từ "in" trước "nowadays".' },
    { id: 'sg3', toks: ['Many', 'peoples', 'believe AI', 'will reshape education.'], bad: 1, opts: ['people', 'person', 'peopleses'], ans: 0, fixTxt: 'Many people believe AI will reshape education.', rule: '"people" vốn đã là danh từ số nhiều, không thêm -s.' },
    { id: 'sg4', toks: ['Public transport', 'makes daily life', 'more easier', 'for students.'], bad: 2, opts: ['far easier', 'most easier', 'more easily'], ans: 0, fixTxt: 'Public transport makes daily life far easier for students.', rule: 'Lỗi so sánh kép: bỏ "more", dùng "easier / far easier".' },
    { id: 'sg5', toks: ['Personally,', 'I am agree', 'with stricter', 'plastic regulations.'], bad: 1, opts: ['I agree', 'I have agree', 'I agreeing'], ans: 0, fixTxt: 'Personally, I agree with stricter plastic regulations.', rule: '"agree" là động từ thường, KHÔNG đi với "am/is/are".' },
    { id: 'sg6', toks: ['Have many', 'green parks', 'in my hometown', 'for families.'], bad: 0, opts: ['There are many', 'Has many', 'It has many'], ans: 0, fixTxt: 'There are many green parks in my hometown for families.', rule: 'Tránh dịch Vietlish "Have many..." — dùng "There are...".' },
    { id: 'sg7', toks: ['Teenagers spend', 'too much time', 'to scroll', 'on social media.'], bad: 2, opts: ['scrolling', 'scroll', 'scrolled'], ans: 0, fixTxt: 'Teenagers spend too much time scrolling on social media.', rule: 'Cấu trúc: spend + thời gian/tiền + V-ing.' },
    { id: 'sg8', toks: ['Young workers', 'prefer remote jobs', 'than', 'long commutes.'], bad: 2, opts: ['to', 'over than', 'from'], ans: 0, fixTxt: 'Young workers prefer remote jobs to long commutes.', rule: 'Cấu trúc chuẩn: prefer A to B (không dùng "than").' },
    { id: 'sg9', toks: ['Air pollution', 'has a bad effect', 'on children', 'healthy.'], bad: 3, opts: ['health.', 'healthily.', 'healthful.'], ans: 0, fixTxt: 'Air pollution has a detrimental effect on children’s health.', rule: 'Sau sở hữu cần DANH TỪ "health", không dùng tính từ "healthy".' },
    { id: 'sg10', toks: ['The policy', 'was designed', 'to discuss about', 'urban congestion.'], bad: 2, opts: ['to discuss', 'to discussing', 'for discuss'], ans: 0, fixTxt: 'The policy was designed to address urban congestion.', rule: '"discuss" là ngoại động từ, không đi với "about".' },
    { id: 'sg11', toks: ['Electric cars', 'do not depend', 'of', 'imported petrol.'], bad: 2, opts: ['on', 'with', 'in'], ans: 0, fixTxt: 'Electric cars do not depend on imported petrol.', rule: 'Cụm cố định: "depend on / rely on".' },
    { id: 'sg12', toks: ['The number of', 'car owners', 'have risen', 'sharply since 2015.'], bad: 2, opts: ['has risen', 'rising', 'are rising'], ans: 0, fixTxt: 'The number of car owners has risen sharply since 2015.', rule: '"The number of + N nhiều" luôn chia ĐỘNG TỪ SỐ ÍT (has risen)!' },
    { id: 'sg13', toks: ['Carbon emissions', 'dropped', 'dramatic', 'after the solar subsidy.'], bad: 2, opts: ['dramatically', 'drama', 'dramatize'], ans: 0, fixTxt: 'Carbon emissions dropped dramatically after the solar subsidy.', rule: 'Bổ nghĩa cho động từ "dropped" phải dùng TRẠNG TỪ (-ly).' },
    { id: 'sg14', toks: ['Despite', 'it rained heavily,', 'the outdoor festival', 'was crowded.'], bad: 0, opts: ['Although', 'Despite of', 'Because of'], ans: 0, fixTxt: 'Although it rained heavily, the outdoor festival was crowded.', rule: 'Trước mệnh đề (S + V) dùng "Although", không dùng "Despite".' },
    { id: 'sg15', toks: ['Because', 'living costs rose,', 'so', 'many moved to suburbs.'], bad: 2, opts: ['(xóa bỏ "so")', 'therefore', 'and so'], ans: 0, fixTxt: 'Because living costs rose, many moved to suburbs.', rule: 'Lỗi cặp đôi người Việt: đã dùng "Because" thì BỎ "so".' },
    { id: 'sg16', toks: ['Students', 'can able to', 'learn coding', 'online for free.'], bad: 1, opts: ['can', 'are can', 'able'], ans: 0, fixTxt: 'Students can learn coding online for free.', rule: 'Không ghép "can + able to" — chỉ chọn 1.' },
    { id: 'sg17', toks: ['Governments should', 'promote a', 'sustainability', 'economy.'], bad: 2, opts: ['sustainable', 'sustainably', 'sustain'], ans: 0, fixTxt: 'Governments should promote a sustainable economy.', rule: 'Giữa mạo từ "a" và danh từ "economy" cần TÍNH TỪ "sustainable".' },
    { id: 'sg18', toks: ['According to me,', 'hybrid working', 'improves overall', 'productivity.'], bad: 0, opts: ['In my view,', 'According for me,', 'As my opinion,'], ans: 0, fixTxt: 'In my view, hybrid working improves overall productivity.', rule: 'Không dùng "According to me" trong IELTS — dùng "In my view / From my perspective".' },
    { id: 'sg19', toks: ['The lecture', 'on climate change', 'was extremely', 'bored.'], bad: 3, opts: ['boring.', 'boringness.', 'bore.'], ans: 0, fixTxt: 'The lecture on climate change was extremely boring.', rule: 'Tính từ "-ing" mô tả bản chất sự vật (bài giảng chán); "-ed" mô tả cảm xúc người.' },
    { id: 'sg20', toks: ['Lack of', 'exercise daily', 'leads to serious', 'mental stress.'], bad: 1, opts: ['daily exercise', 'exercising to daily', 'exercise day'], ans: 0, fixTxt: 'Lack of daily exercise leads to serious mental stress.', rule: 'Tính từ "daily" phải đứng TRƯỚC danh từ "exercise" (cụm danh từ chuẩn).' }
  ];

  function initSentenceSurgery() {
    const host = document.getElementById('v39SentenceSurgery');
    if (!host) return;

    let idx = 0;
    let pickedTok = -1;
    let done = loadJson(LS_SURGERY_DONE, {});

    function render() {
      const c = SURGERY_CASES[idx % SURGERY_CASES.length];
      const doneCnt = Object.keys(done).length;
      const isRightTok = pickedTok === c.bad;

      host.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200">SENTENCE SURGERY · PHẪU THUẬT LỖI SAI IELTS</span>
            <h3 class="font-serif text-lg font-bold mt-1">🩺 Bác Sĩ Sửa Lỗi Câu (${idx + 1}/${SURGERY_CASES.length})</h3>
            <p class="text-xs text-muted">Bước 1: Chạm đúng vào <strong>cụm từ bị sai</strong> trong câu → Bước 2: Chọn cách sửa chuẩn Band 8.0!</p>
          </div>
          <span class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200">✓ Đã chữa ${doneCnt}/${SURGERY_CASES.length} câu</span>
        </div>

        <div class="p-4 rounded-xl surface-muted border space-y-3" style="border-color:var(--border-subtle)">
          <div class="flex flex-wrap gap-2 items-center">
            ${c.toks.map((tk, ti) => {
              const cls = pickedTok === ti
                ? (ti === c.bad ? 'v39-tok-btn v39-tok-hit' : 'v39-tok-btn v39-tok-wrong')
                : 'v39-tok-btn';
              return `<button type="button" data-sg-tok="${ti}" class="${cls}">${escHtml(tk)}</button>`;
            }).join('')}
          </div>

          ${pickedTok >= 0 && !isRightTok ? `<div class="text-xs text-rose-700 dark:text-rose-300 font-semibold">🔍 Chưa đúng vị trí lỗi! Hãy đọc kỹ lại từng cụm (ngữ pháp / từ loại / collocation) và chạm cụm khác nhé.</div>` : ''}

          ${isRightTok ? `
            <div class="space-y-2 pt-2 border-t" style="border-color:var(--border-subtle)">
              <div class="text-xs font-bold text-teal-800 dark:text-teal-200">🎯 Bắt đúng bệnh ở "<u>${escHtml(c.toks[c.bad])}</u>"! Chọn cách sửa đúng:</div>
              <div class="flex flex-wrap gap-2">
                ${c.opts.map((op, oi) => `<button type="button" data-sg-opt="${oi}" class="px-3 py-1.5 rounded-lg surface-card border font-mono text-xs font-bold hover:border-teal-600 transition" style="border-color:var(--border-subtle)">${escHtml(op)}</button>`).join('')}
              </div>
              <div id="v39SgResult" class="hidden p-3 rounded-lg text-xs leading-relaxed"></div>
            </div>` : ''}
        </div>

        <div class="flex items-center justify-between">
          <button type="button" id="v39SgPrev" class="px-3 py-1.5 rounded-lg surface-muted text-xs font-semibold">← Câu trước</button>
          <button type="button" id="v39SgHear" class="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-800 dark:bg-teal-900/40 dark:text-teal-200 text-xs font-semibold">🔊 Nghe câu chuẩn Band 8.0</button>
          <button type="button" id="v39SgNext" class="px-3.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700">Câu tiếp →</button>
        </div>
      `;

      host.querySelectorAll('[data-sg-tok]').forEach(b => b.onclick = () => {
        pickedTok = Number(b.dataset.sgTok);
        render();
      });
      host.querySelectorAll('[data-sg-opt]').forEach(b => b.onclick = () => {
        const oi = Number(b.dataset.sgOpt);
        const resEl = host.querySelector('#v39SgResult');
        if (!resEl) return;
        resEl.classList.remove('hidden');
        if (oi === c.ans) {
          const first = !done[c.id];
          done[c.id] = 1;
          saveJson(LS_SURGERY_DONE, done);
          if (first) safeAddXp(5);
          resEl.className = 'p-3 rounded-lg text-xs bg-emerald-50 text-emerald-900 dark:bg-emerald-900/30 dark:text-emerald-200 border border-emerald-300 leading-relaxed';
          resEl.innerHTML = `✅ <strong>Chữa thành công!${first ? ' (+5 XP)' : ''}</strong><br/>Câu chuẩn: <em class="font-semibold">"${escHtml(c.fixTxt)}"</em><br/>💡 Quy tắc: ${escHtml(c.rule)}`;
          safeSpeak(c.fixTxt, 'en-GB', 0.92);
        } else {
          resEl.className = 'p-3 rounded-lg text-xs bg-rose-50 text-rose-900 dark:bg-rose-900/30 dark:text-rose-200 border border-rose-300';
          resEl.textContent = '❌ Phương án đó vẫn chưa chuẩn — hãy thử chọn đáp án khác!';
        }
      });
      host.querySelector('#v39SgPrev').onclick = () => { idx = (idx - 1 + SURGERY_CASES.length) % SURGERY_CASES.length; pickedTok = -1; render(); };
      host.querySelector('#v39SgNext').onclick = () => { idx = (idx + 1) % SURGERY_CASES.length; pickedTok = -1; render(); };
      host.querySelector('#v39SgHear').onclick = () => safeSpeak(c.fixTxt, 'en-GB', 0.92);
    }

    render();
  }

  function bootV39() {
    initPosAndWordFamilyLab();
    initWordDetailModal();
    initWritingExaminerPro();
    initReadingProSuite();
    initListeningDictationPro();
    initVirtualSpeakingRoom();
    initSentenceSurgery();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootV39);
  else bootV39();
})();
