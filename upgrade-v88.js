/* ==========================================================================
   Lucas Band 8.0 — Upgrade v88 JS
   Sentence Structure (S + V + O), Word-by-Word POS & Preposition Analyzer
   - Works across ALL 7,200+ items in BASE_VOCAB
   - Plain-Vietnamese explanations (zero intimidating jargon)
   - Clickable word chips showing POS · Vietnamese meaning · Role · Verb form note
   - Preposition & Collocation trap detector + Band 4.0→7.0+ upgrade tip
   - Quick 1-question "Vì sao dùng cấu trúc này?" mini-quiz
   - Preposition Handbook (#v88-prep-handbook) inside #tab-grammar with live quiz
   Theme-safe (all 7 themes incl. Kindle Paper) & v74 audio-safe.
   ========================================================================== */
(() => {
  'use strict';

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function cleanTok(s) {
    return String(s || '').toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9'-]+$/g, '');
  }

  function say(text, lang = 'en-GB', rate = 0.92) {
    if (!text) return;
    if (typeof window.v52SpeakHD === 'function') window.v52SpeakHD(text, lang, rate);
    else if (typeof window.speakText === 'function') window.speakText(text, lang, rate);
  }

  /* ========================================================================
     1. CORE POS / PREPOSITION / COLLOCATION DICTIONARIES
     ======================================================================== */
  const DETS = new Set(['a', 'an', 'the', 'this', 'that', 'these', 'those', 'my', 'your', 'his', 'her', 'its', 'our', 'their', 'some', 'any', 'every', 'each', 'no', 'many', 'much', 'few', 'several', 'most', 'all']);
  const PRONS = new Set(['i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'us', 'them', 'myself', 'yourself', 'himself', 'herself', 'ourselves', 'themselves', 'everyone', 'someone', 'anyone', 'people', 'students', 'learners', 'children', 'parents', 'teachers', 'workers', 'families', 'cities', 'governments', 'citizens', 'adults', 'teenagers', 'researchers', 'doctors', 'readers']);
  const PREPS = {
    'before': 'trước khi → sau giới từ "before" nếu có động từ thì PHẢI thêm -ing (VD: before writing).',
    'after': 'sau khi → sau giới từ "after" động từ luôn thêm -ing (VD: after finishing).',
    'by': 'bằng cách → "by + V-ing" rất hay dùng đầu câu Writing chỉ phương pháp (VD: by reducing waste).',
    'for': 'cho / để / trong khoảng → chỉ mục đích hoặc đối tượng hưởng lợi (VD: useful for students).',
    'to': 'đến / để làm gì → "to + V nguyên mẫu" chỉ mục đích; hoặc đi sau listen/adapt/contribute/lead.',
    'of': 'của → nối hai danh từ hoặc đi sau cụm cố định (proud of, aware of, kind of, full of).',
    'on': 'trên / về / vào → ngày/thứ hoặc đi sau depend/rely/focus/impact/spend ON.',
    'in': 'trong / vào → tháng/năm/thành phố/lĩnh vực hoặc interested IN, succeed IN, result IN.',
    'at': 'tại / vào lúc → giờ cụ thể, địa điểm nhỏ hoặc good/bad AT.',
    'with': 'với / cùng → đi kèm ai/cái gì (share with, compare with, deal with, cope with).',
    'from': 'từ / tránh khỏi → nguồn gốc hoặc tách khỏi (learn from, prevent from, benefit from, suffer from).',
    'about': 'về chủ đề → đi sau talk/think/learn/worry ABOUT.',
    'without': 'không có → sau "without" động từ luôn thêm -ing (VD: without checking).',
    'despite': 'bất chấp / mặc dù → sau "despite" CHỈ dùng danh từ hoặc V-ing (không đi với S+V!).',
    'during': 'trong suốt khoảng → đi với danh từ sự kiện/thời gian (during exams / during storms).',
    'between': 'ở giữa hai đối tượng (between A and B).',
    'through': 'xuyên qua / thông qua → chỉ phương tiện/quá trình (through daily practice).'
  };
  const CONJS = new Set(['and', 'but', 'or', 'so', 'because', 'although', 'though', 'while', 'whereas', 'when', 'if', 'unless', 'since', 'until', 'that', 'which', 'who', 'yet', 'however', 'therefore', 'consequently', 'furthermore', 'moreover']);
  const AUX = new Set(['am', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'do', 'does', 'did', 'have', 'has', 'had', 'can', 'could', 'will', 'would', 'shall', 'should', 'may', 'might', 'must']);
  const ADVS = new Set(['always', 'usually', 'often', 'sometimes', 'never', 'really', 'very', 'quite', 'rather', 'already', 'still', 'just', 'only', 'also', 'too', 'fast', 'well', 'early', 'late', 'quickly', 'slowly', 'clearly', 'carefully', 'regularly', 'easily', 'deeply', 'sharply', 'steadily', 'gradually', 'widely', 'notably', 'swiftly', 'calmly', 'fairly', 'mainly', 'surely', 'briefly', 'firmly', 'honestly', 'daily', 'nightly', 'weekly', 'monthly', 'yesterday', 'today', 'tomorrow', 'now', 'here', 'there']);
  const COMMON_ADJS = new Set(['good', 'bad', 'big', 'small', 'new', 'old', 'clear', 'close', 'warm', 'cold', 'tidy', 'neat', 'safe', 'quiet', 'busy', 'fresh', 'simple', 'modern', 'useful', 'helpful', 'happy', 'tired', 'ready', 'proud', 'cheap', 'fair', 'strong', 'smart', 'honest', 'active', 'bright', 'local', 'healthy', 'deep', 'long', 'short', 'high', 'low', 'easy', 'hard', 'full', 'free', 'calm', 'sharp', 'steady', 'gradual', 'modest', 'rapid', 'strict', 'global', 'urban', 'rural', 'stable', 'diverse', 'remote', 'vital', 'crucial', 'digital', 'renewable', 'mental', 'physical', 'clean', 'green', 'public', 'private', 'electric', 'affordable', 'regular', 'early', 'late', 'loud', 'soft', 'wise']);

  const COLLOC_TRAPS = [
    { rx: /\bmake\s+(?:a\s+)?(?:clear\s+)?plan\b/i, msg: '✅ Luôn dùng <b>make a plan</b> (KHÔNG dùng <i>do a plan</i>).' },
    { rx: /\bmake\s+(?:a\s+)?(?:strong\s+)?effort\b/i, msg: '✅ Luôn dùng <b>make an effort</b> (KHÔNG dùng <i>do an effort</i>).' },
    { rx: /\bmake\s+(?:a\s+)?(?:smart\s+)?choice/i, msg: '✅ Luôn dùng <b>make a choice</b> (KHÔNG dùng <i>do a choice</i>).' },
    { rx: /\bmake\s+friends?\b/i, msg: '✅ Luôn dùng <b>make friends</b> (KHÔNG dùng <i>find/do friends</i>).' },
    { rx: /\btake\s+(?:a\s+)?(?:short\s+)?break\b/i, msg: '✅ Luôn dùng <b>take a break</b> (KHÔNG dùng <i>do/make a break</i>).' },
    { rx: /\btake\s+(?:short\s+)?notes?\b/i, msg: '✅ Luôn dùng <b>take notes</b> (KHÔNG dùng <i>write notes</i>).' },
    { rx: /\bdo\s+(?:the\s+)?homework|laundry\b/i, msg: '✅ Việc lặp lại/bài tập dùng <b>do homework / do the laundry</b> (không dùng <i>make</i>).' },
    { rx: /\bheavy\s+traffic|congestion\b/i, msg: '✅ Kẹt xe nói <b>heavy traffic</b> (KHÔNG nói <i>big traffic</i>).' },
    { rx: /\blisten\s+to\b/i, msg: '✅ Sau <b>listen</b> luôn phải có giới từ <b>to</b>!' },
    { rx: /\bdepend\s+on|rely\s+on\b/i, msg: '✅ Luôn đi với giới từ <b>ON</b> (<i>depend on / rely on</i>).' },
    { rx: /\bproud\s+of\b/i, msg: '✅ Luôn đi với giới từ <b>OF</b> (<i>proud of someone/myself</i>).' },
    { rx: /\bfocus\s+on\b/i, msg: '✅ Luôn đi với giới từ <b>ON</b> (<i>focus on</i>).' },
    { rx: /\bborrow\b/i, msg: '✅ <b>borrow</b> = mượn về · <b>lend</b> = cho người khác mượn.' }
  ];

  const BAND_UPGRADES = [
    { rx: /\bgood\b/i, up: 'Từ dễ <b>good</b> → Band 7.0+: <b>beneficial / effective / valuable</b>.' },
    { rx: /\bbad\b/i, up: 'Từ dễ <b>bad</b> → Band 7.0+: <b>harmful / detrimental / adverse</b>.' },
    { rx: /\bhelp(?:s|ed)?\b/i, up: 'Từ dễ <b>help</b> → Band 7.0+: <b>enable / assist / empower</b>.' },
    { rx: /\bimportant\b/i, up: 'Từ dễ <b>important</b> → Band 7.0+: <b>vital / crucial / pivotal</b>.' },
    { rx: /\bbig\b/i, up: 'Từ dễ <b>big</b> → Band 7.0+: <b>substantial / significant / major</b>.' },
    { rx: /\bsave\b/i, up: 'Nâng cấp Band 7.0+: <b>conserve</b> (năng lượng) hoặc <b>slash costs</b> (tiết kiệm mạnh chi phí).' },
    { rx: /\breduce\b/i, up: 'Nâng cấp Band 7.5+: <b>mitigate / curb / slash</b>.' },
    { rx: /\bimprove\b/i, up: 'Nâng cấp Band 7.5+: <b>enhance / boost / sharpen</b>.' }
  ];

  const MINI_GLOSS = {
    'always': 'luôn luôn', 'usually': 'thường xuyên', 'often': 'hay / thường', 'never': 'không bao giờ',
    'make': 'làm / lập / tạo ra', 'take': 'lấy / thực hiện', 'have': 'có', 'close': 'thân thiết / gần',
    'clear': 'rõ ràng', 'plan': 'kế hoạch', 'before': 'trước khi', 'after': 'sau khi',
    'writing': 'viết (V-ing)', 'write': 'viết', 'essay': 'bài luận', 'essays': 'các bài luận',
    'friend': 'bạn bè', 'school': 'trường học', 'morning': 'buổi sáng', 'walk': 'đi bộ',
    'sleep': 'ngủ', 'reading': 'đọc sách', 'daily': 'hằng ngày', 'focus': 'tập trung',
    'help': 'giúp', 'helps': 'giúp (ngôi ít)', 'keep': 'giữ', 'clean': 'sạch sẽ',
    'time': 'thời gian', 'money': 'tiền', 'water': 'nước', 'health': 'sức khỏe',
    'students': 'học sinh', 'people': 'mọi người', 'cities': 'các thành phố', 'teachers': 'giáo viên',
    'should': 'nên', 'can': 'có thể', 'will': 'sẽ', 'must': 'phải', 'to': 'để / đến',
    'of': 'của', 'in': 'trong / vào', 'on': 'trên / về', 'at': 'tại', 'for': 'cho / để',
    'with': 'với', 'from': 'từ', 'by': 'bằng cách', 'a': 'một', 'an': 'một', 'the': '(xác định)',
    'my': 'của tôi', 'your': 'của bạn', 'their': 'của họ', 'our': 'của chúng ta',
    'i': 'tôi', 'you': 'bạn', 'we': 'chúng ta', 'they': 'họ', 'he': 'anh ấy', 'she': 'cô ấy', 'it': 'nó',
    'and': 'và', 'but': 'nhưng', 'or': 'hoặc', 'because': 'bởi vì', 'although': 'mặc dù', 'so': 'nên',
    'is': 'thì / là', 'are': 'thì / là (số nhiều)', 'was': 'đã là', 'were': 'đã là',
    'proud': 'tự hào', 'myself': 'bản thân tôi', 'felt': 'đã cảm thấy', 'really': 'thực sự',
    'listen': 'nghe', 'music': 'âm nhạc', 'book': 'sách', 'books': 'những cuốn sách',
    'borrow': 'mượn', 'bus': 'xe buýt', 'train': 'tàu hỏa', 'work': 'làm việc',
    'room': 'phòng', 'tidy': 'gọn gàng', 'warm': 'ấm áp', 'meal': 'bữa ăn', 'park': 'công viên',
    'traffic': 'giao thông', 'heavy': 'nặng / kẹt cứng', 'energy': 'năng lượng', 'waste': 'rác / lãng phí'
  };

  function getVocabLookup() {
    if (window.__v88Lookup) return window.__v88Lookup;
    const map = new Map();
    const pool = (typeof BASE_VOCAB !== 'undefined' && Array.isArray(BASE_VOCAB)) ? BASE_VOCAB : (Array.isArray(window.BASE_VOCAB) ? window.BASE_VOCAB : []);
    for (const it of pool) {
      if (!it?.word) continue;
      const k = cleanTok(it.word);
      if (k && !map.has(k)) map.set(k, String(it.meaning || '').split(/[;(]/)[0].trim());
    }
    window.__v88Lookup = map;
    return map;
  }

  const PAST_PARTICIPLES = new Set(['been', 'done', 'gone', 'seen', 'made', 'taken', 'given', 'found', 'known', 'got', 'gotten', 'come', 'run', 'read', 'written', 'spoken', 'broken', 'chosen', 'driven', 'eaten', 'fallen', 'forgotten', 'grown', 'kept', 'left', 'lost', 'met', 'paid', 'put', 'sent', 'spent', 'taught', 'thought', 'told', 'understood', 'won', 'built', 'bought', 'caught', 'felt', 'heard', 'held', 'learnt', 'learned']);
  const BE_FORMS = new Set(['am', 'is', 'are', 'was', 'were', 'be', 'been', 'being']);
  const HAVE_FORMS = new Set(['have', 'has', 'had']);
  const DO_FORMS = new Set(['do', 'does', 'did']);
  const MODALS = new Set(['can', 'could', 'will', 'would', 'shall', 'should', 'may', 'might', 'must']);
  const NEG_WORDS = new Set(['not', "don't", "doesn't", "didn't", "won't", "can't", "shouldn't", "isn't", "aren't", "wasn't", "weren't", "haven't", "hasn't"]);

  function isPastPart(tok) {
    if (!tok) return false;
    return PAST_PARTICIPLES.has(tok) || (tok.endsWith('ed') && tok.length > 3);
  }

  function classifyTokens(sentence) {
    const raw = String(sentence || '').trim().split(/\s+/).filter(Boolean);
    let seenVerb = false;
    return raw.map((rawTok, i) => {
      const c = cleanTok(rawTok);
      const prev = i > 0 ? cleanTok(raw[i - 1]) : '';
      const next = i < raw.length - 1 ? cleanTok(raw[i + 1]) : '';
      let role = 'o', roleLabel = 'O (Danh từ)', note = '';

      if (PREPS[c]) {
        role = 'prep'; roleLabel = 'Giới từ'; note = PREPS[c];
      } else if (DETS.has(c)) {
        role = 'det'; roleLabel = 'Mạo từ / Sở hữu'; note = 'Đứng trước danh từ để xác định đối tượng.';
      } else if (CONJS.has(c)) {
        role = 'conj'; roleLabel = 'Từ nối'; note = 'Nối hai ý hoặc hai mệnh đề trong câu.';
      } else if (ADVS.has(c) || (c.endsWith('ly') && c.length > 4 && c !== 'friendly' && c !== 'family')) {
        role = 'adv'; roleLabel = 'Trạng từ'; note = 'Bổ nghĩa thời gian, tần suất hoặc cách thức cho động từ.';
      } else if (MODALS.has(c)) {
        role = 'v'; roleLabel = 'Động từ khuyết thiếu'; seenVerb = true;
        note = `"${c}" là động từ khuyết thiếu (can/should/will/must…) — sau nó luôn là V nguyên mẫu.`;
      } else if (BE_FORMS.has(c)) {
        role = 'v'; seenVerb = true;
        if (next.endsWith('ing') && next.length > 4) {
          roleLabel = 'To-be (Tiếp diễn)';
          note = 'To-be + V-ing dùng để diễn tả hành động đang diễn ra.';
        } else if (isPastPart(next)) {
          roleLabel = 'To-be (Bị động)';
          note = 'To-be + V3/-ed tạo câu bị động (đối tượng chịu tác động).';
        } else {
          roleLabel = 'V (To-be nối)';
          note = 'Động từ to-be nối chủ ngữ với tính từ, danh từ hoặc nơi chốn.';
        }
      } else if (HAVE_FORMS.has(c)) {
        role = 'v'; seenVerb = true;
        const nextCheck = NEG_WORDS.has(next) && i + 2 < raw.length ? cleanTok(raw[i + 2]) : next;
        if (isPastPart(nextCheck)) {
          roleLabel = 'Trợ động từ (Hoàn thành)';
          note = `"${c}" + V3/-ed tạo thì Hoàn thành (nhấn mạnh kết quả hoặc kinh nghiệm).`;
        } else {
          roleLabel = 'V (Động từ chính)';
          note = `"${c}" ở đây là ĐỘNG TỪ CHÍNH nghĩa là "có" (không phải trợ động từ).`;
        }
      } else if (DO_FORMS.has(c)) {
        role = 'v'; seenVerb = true;
        if (NEG_WORDS.has(next) || (next && !DETS.has(next) && !COMMON_ADJS.has(next) && !PRONS.has(next) && i === 0)) {
          roleLabel = 'Trợ động từ';
          note = `"${c}" làm trợ động từ để tạo câu hỏi/phủ định hoặc nhấn mạnh động từ thường.`;
        } else {
          roleLabel = 'V (Động từ chính)';
          note = `"${c}" ở đây là ĐỘNG TỪ CHÍNH nghĩa là "làm / thực hiện".`;
        }
      } else if (c.endsWith('ing') && c.length > 4) {
        role = PREPS[prev] ? 'v' : (i === 0 ? 's' : 'v');
        roleLabel = PREPS[prev] ? 'V-ing (sau giới từ)' : (i === 0 ? 'S (Danh động từ)' : 'V-ing');
        note = PREPS[prev] ? `Vì đứng ngay sau giới từ "${prev}" nên động từ PHẢI thêm đuôi -ing.` : 'Dạng V-ing làm chủ ngữ hoặc diễn tả hành động đang diễn ra.';
      } else if (prev === 'to') {
        role = 'v'; roleLabel = 'V (nguyên mẫu)'; seenVerb = true;
        note = 'Sau "to" luôn giữ động từ nguyên mẫu không chia.';
      } else if (!seenVerb && (PRONS.has(c) || (i === 0 && !ADVS.has(c)))) {
        role = 's'; roleLabel = 'S (Chủ ngữ)'; note = 'Người hoặc vật thực hiện hành động chính của câu.';
      } else if (!seenVerb && !COMMON_ADJS.has(c)) {
        role = 'v'; roleLabel = 'V (Động từ chính)'; seenVerb = true;
        if (c.endsWith('s') && c.length > 3) note = 'Động từ thêm -s/-es vì chủ ngữ số ít (thì Hiện tại đơn).';
        else if (c.endsWith('ed') && c.length > 3) note = 'Động từ đuôi -ed diễn tả quá khứ (thì Quá khứ đơn) hoặc bị động.';
        else note = 'Động từ chính diễn tả hành động trong câu.';
      } else if (COMMON_ADJS.has(c) || /(ful|less|ous|ive|able|ible|al|ic)$/.test(c)) {
        role = 'adj'; roleLabel = 'Tính từ'; note = 'Đứng trước danh từ (hoặc sau to-be) để miêu tả đặc điểm.';
      } else {
        role = seenVerb ? 'o' : 's';
        roleLabel = seenVerb ? 'O (Danh từ / Tân ngữ)' : 'S (Danh từ)';
        if (c.endsWith('s') && c.length > 3) note = 'Danh từ số nhiều (thêm -s/-es).';
        else note = seenVerb ? 'Danh từ nhận tác động của động từ hoặc giới từ đứng trước.' : 'Danh từ làm chủ ngữ của câu.';
      }

      const vi = MINI_GLOSS[c] || getVocabLookup().get(c) || 'bấm xem ngữ cảnh cả câu';
      return { raw: rawTok, clean: c, role, roleLabel, note, vi };
    });
  }

  function detectTense(sentence, toks) {
    const lc = String(sentence || '').toLowerCase();
    if (toks.some((t) => t.roleLabel === 'To-be (Bị động)')) return 'Câu bị động (Passive)';
    if (toks.some((t) => t.roleLabel === 'Trợ động từ (Hoàn thành)')) return /\bhad\b/.test(lc) ? 'Quá khứ hoàn thành' : 'Hiện tại hoàn thành';
    if (toks.some((t) => t.roleLabel === 'To-be (Tiếp diễn)')) return /\b(was|were)\b/.test(lc) ? 'Quá khứ tiếp diễn' : 'Hiện tại tiếp diễn';
    if (toks.some((t) => MODALS.has(t.clean))) return /\b(will|shall)\b/.test(lc) ? 'Tương lai đơn (will + V)' : 'Câu với Modal (can/should/must…)';
    if (/\b(was|were|did)\b/.test(lc) || toks.some((t) => t.role === 'v' && t.clean.endsWith('ed') && t.clean.length > 3) || /\b(went|saw|made|took|gave|felt|kept|built|bought|found|spent|wrote|said|came|became|got|had)\b/.test(lc)) {
      return 'Quá khứ đơn (Past Simple)';
    }
    if (toks.some((t) => t.role === 'conj' && /\b(because|although|though|while|whereas|when|if|so|but|and)\b/.test(t.clean))) {
      return 'Hiện tại đơn · Câu ghép / phức';
    }
    return 'Hiện tại đơn (Present Simple)';
  }

  function buildFormula(toks) {
    const map = { s: 'S', v: 'V', o: 'O', prep: 'Prep', adj: 'Adj', adv: 'Adv', conj: 'Conj', det: '' };
    const seq = [];
    for (const t of toks) {
      const tag = map[t.role];
      if (!tag) continue;
      if (seq[seq.length - 1] !== tag) seq.push(tag);
    }
    return seq.slice(0, 8).join(' + ') || 'S + V + O';
  }

  function collectNotes(sentence, toks) {
    const notes = [];
    for (const t of toks) {
      if (t.role === 'prep' && PREPS[t.clean]) {
        notes.push(`🟣 Giới từ <b>${esc(t.clean)}</b>: ${PREPS[t.clean]}`);
        if (notes.length >= 2) break;
      }
    }
    for (const tr of COLLOC_TRAPS) {
      if (tr.rx.test(sentence)) { notes.push(tr.msg); break; }
    }
    const ving = toks.find((t) => t.clean.endsWith('ing') && t.clean.length > 4);
    if (ving && notes.length < 3) notes.push(`🟢 Dạng từ <b>${esc(ving.clean)}</b>: ${ving.note}`);
    const v3rd = toks.find((t) => t.roleLabel === 'V (Động từ chính)' && t.clean.endsWith('s') && !AUX.has(t.clean));
    if (v3rd && notes.length < 3) notes.push(`🟢 Động từ <b>${esc(v3rd.clean)}</b>: thêm <b>-s/-es</b> vì chủ ngữ là ngôi thứ 3 số ít.`);
    let upgrade = '';
    for (const u of BAND_UPGRADES) {
      if (u.rx.test(sentence)) { upgrade = u.up; break; }
    }
    return { notes, upgrade };
  }

  /* ========================================================================
     2. RENDER ANALYZER INTO ANY CONTAINER (HOOKED INTO v84 DEEP TYPING)
     ======================================================================== */
  window.v88RenderAnalyzer = function renderAnalyzer(container, sentence, label) {
    if (!container || !sentence) return;
    const toks = classifyTokens(sentence);
    const isPhrase = toks.length <= 4 && label && /cụm/i.test(label);
    const formula = buildFormula(toks);
    const tense = isPhrase ? 'Cụm từ cố định (Collocation)' : detectTense(sentence, toks);
    const { notes, upgrade } = collectNotes(sentence, toks);

    const prepTok = toks.find((t) => t.role === 'prep' && PREPS[t.clean]);
    const quizHtml = (!isPhrase && prepTok) ? `
      <div class="v88-mini-q">
        <strong>⚡ Hỏi nhanh:</strong> Trong câu trên, giới từ đi kèm đúng là gì?
        <div class="v76-btns" style="margin-top:5px">
          ${[prepTok.clean, prepTok.clean === 'on' ? 'in' : 'on', prepTok.clean === 'to' ? 'at' : 'to']
            .sort()
            .map((op) => `<button type="button" class="v76-btn" data-v88-q="${esc(op)}" data-v88-ok="${esc(prepTok.clean)}" style="min-height:26px;padding:2px 9px">${esc(op)}</button>`)
            .join('')}
        </div>
        <div class="v88-q-fb" style="margin-top:4px;font-weight:700"></div>
      </div>
    ` : '';

    const box = document.createElement('div');
    box.className = 'v88-wrap';
    box.innerHTML = `
      <div style="font-size:11.5px;font-weight:800;color:var(--accent)">🔍 ${esc(label || 'PHÂN TÍCH CẤU TRÚC CÂU & GIỚI TỪ')} (BẤM TỪNG TỪ ĐỂ XEM)</div>
      <div class="v88-formula">📐 Công thức: ${esc(formula)} <span style="opacity:.75;margin-left:auto">⏱ ${esc(tense)}</span></div>
      <div class="v88-tok-row">
        ${toks.map((t, i) => `<button type="button" class="v88-tok r-${t.role}" data-v88-ti="${i}">${esc(t.raw)}<small>${esc(t.roleLabel.split(' ')[0])}</small></button>`).join('')}
      </div>
      <div class="v88-tok-info" style="display:none"></div>
      ${notes.length ? `<div class="v88-note-list">${notes.map((n) => `<div class="v88-note">${n}</div>`).join('')}</div>` : ''}
      ${upgrade ? `<div class="v88-upgrade">🚀 <b>Mẹo nâng Band:</b> ${upgrade}</div>` : ''}
      ${quizHtml}
    `;

    const info = box.querySelector('.v88-tok-info');
    box.querySelectorAll('[data-v88-ti]').forEach((btn) => {
      btn.onclick = () => {
        box.querySelectorAll('.v88-tok').forEach((x) => x.classList.remove('active'));
        btn.classList.add('active');
        const t = toks[Number(btn.dataset.v88Ti)];
        info.style.display = 'block';
        info.innerHTML = `<strong>${esc(t.raw)}</strong> · <b>${esc(t.roleLabel)}</b> · Nghĩa: <b>${esc(t.vi)}</b><br/>💡 ${esc(t.note)}`;
        say(t.clean || t.raw, 'en-GB', 0.9);
      };
    });

    box.querySelectorAll('[data-v88-q]').forEach((btn) => {
      btn.onclick = () => {
        const ok = btn.dataset.v88Q === btn.dataset.v88Ok;
        box.querySelector('.v88-q-fb').innerHTML = ok
          ? `<span style="color:#15803d">✅ Chuẩn xác! Giới từ đúng là "${esc(btn.dataset.v88Ok)}".</span>`
          : `<span style="color:#b91c1c">❌ Chưa đúng — xem lại giải thích giới từ "${esc(btn.dataset.v88Ok)}" ở trên nhé!</span>`;
      };
    });

    container.appendChild(box);
  };

  /* ========================================================================
     3. SỔ TAY GIỚI TỪ ĐI KÈM (#v88-prep-handbook in #tab-grammar)
     ======================================================================== */
  const PREP_BOOK = [
    { head: 'depend / rely ON', ex: 'Success depends on steady daily practice.', vi: 'Thành công phụ thuộc vào việc luyện đều mỗi ngày.' },
    { head: 'focus ON', ex: 'Focus on fixing small grammar mistakes first.', vi: 'Tập trung sửa các lỗi ngữ pháp nhỏ trước.' },
    { head: 'proud OF', ex: 'I felt proud of myself after finishing the essay.', vi: 'Tôi tự hào về bản thân sau khi viết xong bài luận.' },
    { head: 'aware OF', ex: 'Citizens are more aware of plastic pollution.', vi: 'Người dân nhận thức rõ hơn về ô nhiễm nhựa.' },
    { head: 'listen TO', ex: 'Students listen to short podcasts every morning.', vi: 'Học sinh nghe podcast ngắn mỗi sáng.' },
    { head: 'good / bad AT', ex: 'She is really good at explaining hard ideas.', vi: 'Cô ấy rất giỏi giải thích ý khó.' },
    { head: 'interested IN', ex: 'Teens are interested in modern digital design.', vi: 'Thanh thiếu niên thích thiết kế số hiện đại.' },
    { head: 'succeed IN', ex: 'Hard workers eventually succeed in their goals.', vi: 'Người chăm chỉ cuối cùng sẽ đạt mục tiêu.' },
    { head: 'responsible FOR', ex: 'Parents are responsible for guiding young children.', vi: 'Cha mẹ có trách nhiệm dẫn dắt trẻ nhỏ.' },
    { head: 'prevent FROM', ex: 'Clean air prevents people from lung diseases.', vi: 'Không khí sạch ngăn ngừa bệnh phổi.' },
    { head: 'impact ON', ex: 'Sleep has a direct impact on memory.', vi: 'Giấc ngủ tác động trực tiếp tới trí nhớ.' },
    { head: 'adapt TO', ex: 'Workers must adapt to changing technology.', vi: 'Người lao động phải thích nghi với công nghệ mới.' },
    { head: 'contribute TO', ex: 'Parks contribute to a calmer city life.', vi: 'Công viên góp phần làm cuộc sống phố thị dịu hơn.' },
    { head: 'result IN', ex: 'Poor diet can result in chronic fatigue.', vi: 'Ăn uống kém có thể dẫn đến mệt mỏi kéo dài.' },
    { head: 'benefit FROM', ex: 'Rural schools benefit from fast internet access.', vi: 'Trường vùng quê hưởng lợi từ internet nhanh.' },
    { head: 'similar TO', ex: 'This essay format is similar to last week’s.', vi: 'Cấu trúc bài luận này giống tuần trước.' }
  ];

  function mountPrepHandbook() {
    const tab = document.getElementById('tab-grammar');
    if (!tab || document.getElementById('v88-prep-handbook')) return;
    const card = document.createElement('div');
    card.id = 'v88-prep-handbook';
    card.className = 'v88-card';
    card.innerHTML = `
      <span class="v51-j-badge">🟣 v88 · SỔ TAY GIỚI TỪ ĐI KÈM HAY RA THI IELTS (VERB/ADJ/NOUN + PREP)</span>
      <h3 class="v76-title" style="margin-top:4px">16 cặp giới từ “cứng” hay mất điểm nhất — bấm nghe UK &amp; ghi nhớ</h3>
      <div class="v83-grid cols-2" style="margin-top:8px">
        ${PREP_BOOK.map((p) => `
          <div class="v83-box">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
              <strong style="color:#7e22ce">${esc(p.head)}</strong>
              <button type="button" class="v76-btn pri" data-v88-psay="${esc(p.ex)}" style="min-height:24px;padding:2px 7px">UK</button>
            </div>
            <div style="margin-top:3px"><em>“${esc(p.ex)}”</em></div>
            <div style="font-size:11.5px;color:var(--text-secondary)">↳ ${esc(p.vi)}</div>
          </div>
        `).join('')}
      </div>
    `;
    card.querySelectorAll('[data-v88-psay]').forEach((b) => { b.onclick = () => say(b.dataset.v88Psay, 'en-GB', 0.9); });
    tab.insertBefore(card, tab.firstChild);
  }

  function boot() {
    setTimeout(mountPrepHandbook, 1650);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
