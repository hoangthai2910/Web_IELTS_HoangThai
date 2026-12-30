(() => {
  'use strict';

  const LS_STATE_KEY = 'lexiband_75_v2';
  const LS_TIPS_KEY = 'lexiband_v41_custom_tips';
  const LS_DECKS_KEY = 'lexiband_v41_custom_decks';
  const LS_CHECKIN_KEY = 'lexiband_v41_checkins';
  const LS_ACCENT_KEY = 'lexiband_v41_default_accent';
  const LS_KARAOKE_DONE = 'lexiband_v41_karaoke_done';
  const LS_TRANS_DONE = 'lexiband_v41_trans_done';

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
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

  function getDefaultAccent() {
    return localStorage.getItem(LS_ACCENT_KEY) === 'en-US' ? 'en-US' : 'en-GB';
  }

  function safeSpeak(text, accent, rate = 0.92) {
    if (typeof window.speakText === 'function' && text) {
      window.speakText(String(text).trim(), accent || getDefaultAccent(), rate);
    }
  }

  function safeToast(msg, type = 'info') {
    if (typeof window.showToast === 'function') window.showToast(msg, type);
  }

  function safeAddXp(pts) {
    if (typeof window.addXp === 'function') window.addXp(pts, true);
  }

  function getVocabAll() {
    if (typeof window.getAllVocab === 'function') return window.getAllVocab();
    return [];
  }

  function todayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  // =========================================================================
  // 1. MORPHOLOGY, ETYMOLOGY ROOTS, IRREGULAR VERBS & INFLECTION LEMMATIZER
  //    (AIO English Deep Dictionary: "kids" -> "kid", prefixes/roots/suffixes, irregulars)
  // =========================================================================
  const IRREGULAR_VERBS = {
    arise: ['arose', 'arisen'], awake: ['awoke', 'awoken'], be: ['was/were', 'been'], bear: ['bore', 'borne'],
    beat: ['beat', 'beaten'], become: ['became', 'become'], begin: ['began', 'begun'], bend: ['bent', 'bent'],
    bet: ['bet', 'bet'], bind: ['bound', 'bound'], bite: ['bit', 'bitten'], bleed: ['bled', 'bled'],
    blow: ['blew', 'blown'], break: ['broke', 'broken'], breed: ['bred', 'bred'], bring: ['brought', 'brought'],
    broadcast: ['broadcast', 'broadcast'], build: ['built', 'built'], burn: ['burnt/burned', 'burnt/burned'],
    buy: ['bought', 'bought'], catch: ['caught', 'caught'], choose: ['chose', 'chosen'], come: ['came', 'come'],
    cost: ['cost', 'cost'], cut: ['cut', 'cut'], deal: ['dealt', 'dealt'], dig: ['dug', 'dug'],
    do: ['did', 'done'], draw: ['drew', 'drawn'], dream: ['dreamt/dreamed', 'dreamt/dreamed'],
    drink: ['drank', 'drunk'], drive: ['drove', 'driven'], eat: ['ate', 'eaten'], fall: ['fell', 'fallen'],
    feed: ['fed', 'fed'], feel: ['felt', 'felt'], fight: ['fought', 'fought'], find: ['found', 'found'],
    fly: ['flew', 'flown'], forbid: ['forbade', 'forbidden'], forget: ['forgot', 'forgotten'],
    forgive: ['forgave', 'forgiven'], freeze: ['froze', 'frozen'], get: ['got', 'got/gotten'],
    give: ['gave', 'given'], go: ['went', 'gone'], grow: ['grew', 'grown'], hang: ['hung', 'hung'],
    have: ['had', 'had'], hear: ['heard', 'heard'], hide: ['hid', 'hidden'], hit: ['hit', 'hit'],
    hold: ['held', 'held'], hurt: ['hurt', 'hurt'], keep: ['kept', 'kept'], know: ['knew', 'known'],
    lay: ['laid', 'laid'], lead: ['led', 'led'], learn: ['learnt/learned', 'learnt/learned'],
    leave: ['left', 'left'], lend: ['lent', 'lent'], let: ['let', 'let'], lie: ['lay', 'lain'],
    lose: ['lost', 'lost'], make: ['made', 'made'], mean: ['meant', 'meant'], meet: ['met', 'met'],
    overcome: ['overcame', 'overcome'], pay: ['paid', 'paid'], put: ['put', 'put'], read: ['read', 'read'],
    ride: ['rode', 'ridden'], ring: ['rang', 'rung'], rise: ['rose', 'risen'], run: ['ran', 'run'],
    say: ['said', 'said'], see: ['saw', 'seen'], seek: ['sought', 'sought'], sell: ['sold', 'sold'],
    send: ['sent', 'sent'], set: ['set', 'set'], shake: ['shook', 'shaken'], shine: ['shone', 'shone'],
    shoot: ['shot', 'shot'], show: ['showed', 'shown'], shrink: ['shrank', 'shrunk'], shut: ['shut', 'shut'],
    sing: ['sang', 'sung'], sink: ['sank', 'sunk'], sit: ['sat', 'sat'], sleep: ['slept', 'slept'],
    speak: ['spoke', 'spoken'], spend: ['spent', 'spent'], spread: ['spread', 'spread'],
    stand: ['stood', 'stood'], steal: ['stole', 'stolen'], stick: ['stuck', 'stuck'], strike: ['struck', 'struck'],
    strive: ['strove', 'striven'], swear: ['swore', 'sworn'], sweep: ['swept', 'swept'], swim: ['swam', 'swum'],
    take: ['took', 'taken'], teach: ['taught', 'taught'], tear: ['tore', 'torn'], tell: ['told', 'told'],
    think: ['thought', 'thought'], throw: ['threw', 'thrown'], understand: ['understood', 'understood'],
    undertake: ['undertook', 'undertaken'], wake: ['woke', 'woken'], wear: ['wore', 'worn'],
    win: ['won', 'won'], withdraw: ['withdrew', 'withdrawn'], write: ['wrote', 'written']
  };

  const IRREGULAR_REVERSE = {
    children: 'child', men: 'man', women: 'woman', people: 'person', mice: 'mouse', teeth: 'tooth',
    feet: 'foot', phenomena: 'phenomenon', criteria: 'criterion', analyses: 'analysis', crises: 'crisis',
    better: 'good', best: 'good', worse: 'bad', worst: 'bad', farther: 'far', further: 'far',
    was: 'be', were: 'be', am: 'be', is: 'be', are: 'be', has: 'have'
  };
  Object.entries(IRREGULAR_VERBS).forEach(([base, forms]) => {
    forms.forEach(f => {
      f.split('/').forEach(part => {
        const clean = part.trim().toLowerCase();
        if (clean && clean !== base) IRREGULAR_REVERSE[clean] = base;
      });
    });
  });

  const PREFIX_RULES = [
    ['inter', 'giữa / lẫn nhau'], ['trans', 'vượt qua / chuyển đổi'], ['super', 'vượt trội'],
    ['under', 'dưới mức / thiếu'], ['over', 'quá mức'], ['anti', 'chống lại'], ['auto', 'tự động'],
    ['counter', 'phản / ngược lại'], ['multi', 'đa / nhiều'], ['micro', 'vi mô'], ['macro', 'vĩ mô'],
    ['bio', 'sinh học'], ['eco', 'sinh thái'], ['geo', 'địa cầu'], ['pre', 'trước'], ['post', 'sau'],
    ['sub', 'dưới / phụ'], ['dis', 'không / tách rời'], ['mis', 'sai lệch'], ['non', 'không'],
    ['un', 'không / đảo ngược'], ['in', 'không / vào trong'], ['im', 'không / vào trong'],
    ['ir', 'không'], ['il', 'không'], ['re', 'lại / một lần nữa'], ['co', 'cùng nhau'], ['de', 'giảm / loại bỏ']
  ];

  const SUFFIX_RULES = [
    ['ization', 'hóa / quá trình (Danh từ)'], ['isation', 'hóa / quá trình (Danh từ)'],
    ['ability', 'khả năng (Danh từ)'], ['ibility', 'khả năng (Danh từ)'],
    ['fulness', 'trạng thái đầy (Danh từ)'], ['lessness', 'sự thiếu (Danh từ)'],
    ['tion', 'hành động / kết quả (Danh từ)'], ['sion', 'quá trình (Danh từ)'],
    ['ment', 'kết quả / phương tiện (Danh từ)'], ['ness', 'tính chất (Danh từ)'],
    ['ity', 'phẩm chất (Danh từ)'], ['ance', 'trạng thái (Danh từ)'], ['ence', 'trạng thái (Danh từ)'],
    ['ship', 'vai trò / mối quan hệ (Danh từ)'], ['ism', 'học thuyết / xu hướng (Danh từ)'],
    ['ist', 'người chuyên về (Danh từ)'], ['able', 'có thể được (Tính từ)'], ['ible', 'có thể được (Tính từ)'],
    ['ous', 'mang tính chất (Tính từ)'], ['ious', 'mang tính chất (Tính từ)'],
    ['ive', 'có xu hướng (Tính từ)'], ['al', 'thuộc về (Tính từ)'], ['ical', 'thuộc lĩnh vực (Tính từ)'],
    ['ful', 'đầy / nhiều (Tính từ)'], ['less', 'không có (Tính từ)'], ['ize', 'làm cho / hóa (Động từ)'],
    ['ise', 'làm cho / hóa (Động từ)'], ['ify', 'biến thành (Động từ)'], ['ate', 'tạo ra / thực hiện (Động từ)'],
    ['ly', 'một cách... (Trạng từ)']
  ];

  const LATIN_ROOTS = [
    ['spect', 'nhìn / quan sát (inspect, perspective)'],
    ['struct', 'xây dựng (infrastructure, construct)'],
    ['stain', 'giữ vững (sustain, sustainable)'],
    ['tain', 'giữ / chứa (retain, maintain, attain)'],
    ['port', 'mang / vận chuyển (transport, export)'],
    ['dict', 'nói / tuyên bố (predict, contradict)'],
    ['scrib', 'viết (describe, prescribe)'],
    ['script', 'bản viết (transcript, manuscript)'],
    ['mit', 'gửi / phát ra (emit, transmit)'],
    ['miss', 'gửi / phát (emission, transmission)'],
    ['duc', 'dẫn dắt (produce, reduce, induce)'],
    ['vers', 'xoay / đổi chiều (diverse, converse, reverse)'],
    ['vert', 'chuyển hướng (convert, divert)'],
    ['equ', 'ngang bằng (equal, equitable, adequate)'],
    ['viv', 'sống (survive, vivid, revive)'],
    ['vit', 'sự sống (vital, revitalize)'],
    ['cred', 'tin tưởng (credible, accreditation)'],
    ['flu', 'chảy / trôi (fluent, fluctuate, influence)'],
    ['grad', 'bước / cấp độ (degrade, gradual, upgrade)'],
    ['gress', 'bước đi (progress, aggressive)'],
    ['ject', 'ném / phóng (project, reject, trajectory)'],
    ['pel', 'đẩy (compel, propel)'],
    ['pend', 'treo / phụ thuộc (depend, expenditure)'],
    ['pos', 'đặt để (impose,expose, component)'],
    ['tract', 'kéo (attract, extract, distract)'],
    ['val', 'giá trị / sức mạnh (evaluate, valid, prevail)'],
    ['voc', 'giọng / gọi (advocate, invoke)']
  ];

  const FUNCTION_WORD_META = {
    the: { pos: 'art', ipa: '/ðə/', vi: 'mạo từ xác định' },
    a: { pos: 'art', ipa: '/ə/', vi: 'một' },
    an: { pos: 'art', ipa: '/æn/', vi: 'một (trước nguyên âm)' },
    in: { pos: 'prep', ipa: '/ɪn/', vi: 'trong' },
    on: { pos: 'prep', ipa: '/ɒn/', vi: 'trên / về' },
    at: { pos: 'prep', ipa: '/æt/', vi: 'tại' },
    to: { pos: 'prep', ipa: '/tuː/', vi: 'đến / để' },
    for: { pos: 'prep', ipa: '/fɔː/', vi: 'cho / vì' },
    of: { pos: 'prep', ipa: '/ɒv/', vi: 'của' },
    with: { pos: 'prep', ipa: '/wɪð/', vi: 'với' },
    by: { pos: 'prep', ipa: '/baɪ/', vi: 'bởi / bằng' },
    from: { pos: 'prep', ipa: '/frɒm/', vi: 'từ' },
    into: { pos: 'prep', ipa: '/ˈɪntuː/', vi: 'vào trong' },
    and: { pos: 'conj', ipa: '/ænd/', vi: 'và' },
    or: { pos: 'conj', ipa: '/ɔː/', vi: 'hoặc' },
    but: { pos: 'conj', ipa: '/bʌt/', vi: 'nhưng' },
    while: { pos: 'conj', ipa: '/waɪl/', vi: 'trong khi' },
    although: { pos: 'conj', ipa: '/ɔːlˈðəʊ/', vi: 'mặc dù' },
    because: { pos: 'conj', ipa: '/bɪˈkɒz/', vi: 'bởi vì' },
    that: { pos: 'conj/pron', ipa: '/ðæt/', vi: 'rằng / đó' },
    which: { pos: 'pron', ipa: '/wɪtʃ/', vi: 'mà / cái nào' },
    who: { pos: 'pron', ipa: '/huː/', vi: 'người mà' },
    it: { pos: 'pron', ipa: '/ɪt/', vi: 'nó' },
    they: { pos: 'pron', ipa: '/ðeɪ/', vi: 'họ / chúng' },
    their: { pos: 'det', ipa: '/ðeə/', vi: 'của họ' },
    our: { pos: 'det', ipa: '/aʊə/', vi: 'của chúng ta' },
    this: { pos: 'det', ipa: '/ðɪs/', vi: 'này' },
    these: { pos: 'det', ipa: '/ðiːz/', vi: 'những cái này' },
    is: { pos: 'v', ipa: '/ɪz/', vi: 'là / thì' },
    are: { pos: 'v', ipa: '/ɑː/', vi: 'là (số nhiều)' },
    was: { pos: 'v', ipa: '/wɒz/', vi: 'đã là' },
    were: { pos: 'v', ipa: '/wɜː/', vi: 'đã là' },
    be: { pos: 'v', ipa: '/biː/', vi: 'là / trở nên' },
    been: { pos: 'v', ipa: '/biːn/', vi: 'đã từng' },
    have: { pos: 'v', ipa: '/hæv/', vi: 'có / đã' },
    has: { pos: 'v', ipa: '/hæz/', vi: 'có / đã' },
    had: { pos: 'v', ipa: '/hæd/', vi: 'đã có' },
    can: { pos: 'modal', ipa: '/kæn/', vi: 'có thể' },
    could: { pos: 'modal', ipa: '/kʊd/', vi: 'có thể' },
    will: { pos: 'modal', ipa: '/wɪl/', vi: 'sẽ' },
    would: { pos: 'modal', ipa: '/wʊd/', vi: 'sẽ (giả định)' },
    should: { pos: 'modal', ipa: '/ʃʊd/', vi: 'nên' },
    must: { pos: 'modal', ipa: '/mʌst/', vi: 'phải' },
    may: { pos: 'modal', ipa: '/meɪ/', vi: 'có lẽ' },
    might: { pos: 'modal', ipa: '/maɪt/', vi: 'có thể' },
    not: { pos: 'adv', ipa: '/nɒt/', vi: 'không' },
    more: { pos: 'adv/det', ipa: '/mɔː/', vi: 'nhiều hơn' },
    most: { pos: 'adv/det', ipa: '/məʊst/', vi: 'nhất / hầu hết' },
    many: { pos: 'det', ipa: '/ˈmeni/', vi: 'nhiều (đếm được)' },
    much: { pos: 'det', ipa: '/mʌtʃ/', vi: 'nhiều ([U])' }
  };

  let vocabByExact = null;
  function ensureVocabIndex() {
    const all = getVocabAll();
    if (vocabByExact && vocabByExact.size >= all.length) return vocabByExact;
    vocabByExact = new Map();
    all.forEach(w => {
      if (!w || !w.word) return;
      const k = w.word.toLowerCase().trim();
      if (!vocabByExact.has(k)) vocabByExact.set(k, []);
      vocabByExact.get(k).push(w);
    });
    return vocabByExact;
  }

  // Lemmatize inflected English word -> base lemma candidates ("kids"->"kid", "studies"->"study", "running"->"run", "went"->"go")
  function lemmatizeCandidates(rawWord) {
    const w = String(rawWord || '').toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '');
    if (!w) return [];
    const cands = new Set([w]);
    if (IRREGULAR_REVERSE[w]) cands.add(IRREGULAR_REVERSE[w]);
    if (w.endsWith('ies') && w.length > 4) cands.add(w.slice(0, -3) + 'y');
    if (w.endsWith('ves') && w.length > 4) { cands.add(w.slice(0, -3) + 'f'); cands.add(w.slice(0, -3) + 'fe'); }
    if (w.endsWith('es') && w.length > 3) { cands.add(w.slice(0, -2)); cands.add(w.slice(0, -1)); }
    if (w.endsWith('s') && !w.endsWith('ss') && w.length > 3) cands.add(w.slice(0, -1));
    if (w.endsWith('ied') && w.length > 4) cands.add(w.slice(0, -3) + 'y');
    if (w.endsWith('ed') && w.length > 4) {
      const stem = w.slice(0, -2);
      cands.add(stem);
      cands.add(stem + 'e');
      if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2]) cands.add(stem.slice(0, -1));
    }
    if (w.endsWith('ing') && w.length > 5) {
      const stem = w.slice(0, -3);
      cands.add(stem);
      cands.add(stem + 'e');
      if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2]) cands.add(stem.slice(0, -1));
    }
    if (w.endsWith('ly') && w.length > 4) {
      cands.add(w.slice(0, -2));
      if (w.endsWith('ily')) cands.add(w.slice(0, -3) + 'y');
    }
    if (w.endsWith('er') && w.length > 4) { cands.add(w.slice(0, -2)); cands.add(w.slice(0, -1)); }
    if (w.endsWith('est') && w.length > 5) { cands.add(w.slice(0, -3)); cands.add(w.slice(0, -2)); }
    return [...cands];
  }

  function analyzeMorphology(wordStr) {
    const clean = String(wordStr || '').toLowerCase().trim();
    if (!clean || /\s/.test(clean)) return null;
    const base = IRREGULAR_REVERSE[clean] || clean;
    const irr = IRREGULAR_VERBS[base];
    let prefix = null;
    let suffix = null;
    let root = null;
    if (clean.length >= 6) {
      for (const [p, m] of PREFIX_RULES) {
        if (clean.startsWith(p) && clean.length - p.length >= 3) { prefix = { part: p + '-', mean: m }; break; }
      }
      for (const [sf, m] of SUFFIX_RULES) {
        if (clean.endsWith(sf) && clean.length - sf.length >= 3) { suffix = { part: '-' + sf, mean: m }; break; }
      }
    }
    for (const [rt, m] of LATIN_ROOTS) {
      if (clean.includes(rt)) { root = { part: rt, mean: m }; break; }
    }
    if (!irr && !prefix && !suffix && !root) return null;
    return { base, irr, prefix, suffix, root };
  }

  window.__analyzeAioMorphology = analyzeMorphology;
  window.__lemmatizeAio = lemmatizeCandidates;

  // Token-by-token IPA & POS strip for Deep Sentence Typing error screen
  window.__buildAioTokenBreakdown = (targetWords, userWords) => {
    const idx = ensureVocabIndex();
    const norm = (x) => String(x || '').toLowerCase().replace(/[^a-z0-9'-]/g, '');
    const cards = targetWords.map((tw, i) => {
      const clean = norm(tw);
      const ok = clean === norm(userWords[i] || '');
      let pos = 'word';
      let ipa = '';
      let vi = '';
      const cands = lemmatizeCandidates(clean);
      for (const c of cands) {
        if (idx.has(c)) {
          const hit = idx.get(c)[0];
          pos = hit.pos || 'word';
          ipa = hit.ipa || '';
          vi = hit.meaning || '';
          break;
        }
      }
      if (!ipa && FUNCTION_WORD_META[clean]) {
        pos = FUNCTION_WORD_META[clean].pos;
        ipa = FUNCTION_WORD_META[clean].ipa;
        vi = FUNCTION_WORD_META[clean].vi;
      } else if (pos === 'word') {
        if (/ly$/i.test(clean)) pos = 'adv';
        else if (/(tion|sion|ment|ness|ity|ance|ence)$/i.test(clean)) pos = 'n';
        else if (/(ous|ive|al|ful|less|able|ible)$/i.test(clean)) pos = 'adj';
        else if (/(ed|ing|ize|ise|ify)$/i.test(clean)) pos = 'v';
      }
      return `<button type="button" data-v41-toksay="${escHtml(tw.replace(/[^a-zA-Z'-]/g, ''))}" title="${escHtml(vi || 'Chạm để nghe phát âm từ này')}" class="aio-tok-card ${ok ? '' : 'is-miss'}">
        <span class="font-semibold text-xs">${escHtml(tw)}</span>
        ${ipa ? `<span class="font-mono text-[9.5px] text-teal-700 dark:text-teal-300">${escHtml(ipa)}</span>` : ''}
        <span class="aio-chip bg-black/5 dark:bg-white/10 font-mono text-[9px] text-muted">${escHtml(pos)}</span>
      </button>`;
    }).join('');
    return `<div class="flex items-center justify-between gap-2">
        <span class="font-bold text-teal-800 dark:text-teal-200">🔎 Phân tích từng từ (Phiên âm IPA &amp; Từ loại · chạm từ để nghe):</span>
        <span class="text-[10px] text-muted">Viền đỏ = từ gõ thiếu/sai</span>
      </div>
      <div class="flex flex-wrap gap-1.5 pt-1">${cards}</div>`;
  };

  document.addEventListener('click', (e) => {
    const tb = e.target && e.target.closest && e.target.closest('[data-v41-toksay]');
    if (tb) {
      e.preventDefault();
      safeSpeak(tb.dataset.v41Toksay, getDefaultAccent(), 0.88);
    }
  });

  // =========================================================================
  // 2. UPGRADE QUICK DICTIONARY (Ctrl+K) & WORD MODAL WITH LEMMATIZER & MORPHOLOGY
  // =========================================================================
  function initDeepDictionaryUpgrade() {
    const inp = document.getElementById('quickDictInput');
    const box = document.getElementById('quickDictResults');
    if (!box) return;

    window.renderQuickDict = function renderAioQuickDict(query) {
      const q = String(query || '').trim().toLowerCase();
      const all = getVocabAll();
      const idx = ensureVocabIndex();

      if (!q) {
        const sample = all.slice(0, 8);
        box.innerHTML = `<div class="text-[11px] text-muted px-1 mb-1">Từ điển chuyên sâu AIO (${all.length.toLocaleString('vi-VN')} mục · Hỗ trợ tìm bằng tiếng Việt, từ đã chia số nhiều/quá khứ &amp; gốc từ):</div>` +
          sample.map(w => renderRichDictRow(w, '')).join('');
        wireDictRowActions();
        return;
      }

      const cands = lemmatizeCandidates(q);
      let lemmaNotice = '';
      const seen = new Set();
      const hits = [];

      // 1) Exact & lemmatized base hits first ("kids" -> "kid", "went" -> "go", "studies" -> "study")
      cands.forEach(c => {
        const arr = idx.get(c) || [];
        arr.forEach(w => {
          if (!seen.has(w.id)) {
            seen.add(w.id);
            hits.push(w);
            if (c !== q && !lemmaNotice) lemmaNotice = `🔄 Tự đưa dạng đã chia "<strong>${escHtml(q)}</strong>" về từ gốc "<strong>${escHtml(w.word)}</strong>"`;
          }
        });
      });

      // 2) Substring English & Vietnamese search
      for (let i = 0; i < all.length && hits.length < 20; i++) {
        const w = all[i];
        if (seen.has(w.id)) continue;
        if (
          w.word.toLowerCase().includes(q) ||
          (w.meaning && w.meaning.toLowerCase().includes(q)) ||
          (w.family && w.family.toLowerCase().includes(q))
        ) {
          seen.add(w.id);
          hits.push(w);
        }
      }

      if (!hits.length) {
        const morph = analyzeMorphology(q);
        box.innerHTML = `<div class="text-center py-6 text-muted space-y-2.5">
          <div>Chưa có sẵn "<strong>${escHtml(q)}</strong>" trong kho offline — bấm <strong>🌐 Tra Online</strong> góc trên để tra toàn cầu!</div>
          ${morph && morph.irr ? `<div class="text-xs text-teal-700 dark:text-teal-300 font-mono">Động từ bất quy tắc: <strong>${escHtml(morph.base)} – ${escHtml(morph.irr[0])} – ${escHtml(morph.irr[1])}</strong></div>` : ''}
          <div class="flex justify-center gap-2">
            <button type="button" data-v41-dictsay="${escHtml(q)}|en-GB" class="px-3 py-1.5 rounded-xl bg-teal-700 text-white font-semibold">🔊 Nghe UK</button>
            <button type="button" data-v41-dictsay="${escHtml(q)}|en-US" class="px-3 py-1.5 rounded-xl surface-muted font-semibold">🔊 Nghe US</button>
          </div>
        </div>`;
        wireDictRowActions();
        return;
      }

      box.innerHTML = (lemmaNotice ? `<div class="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-900 dark:text-amber-200">${lemmaNotice}</div>` : '') +
        hits.map(w => renderRichDictRow(w, q)).join('');
      wireDictRowActions();
    };

    function renderRichDictRow(w) {
      const st = loadJson(LS_STATE_KEY, {});
      const starred = !!(st.starred && st.starred[w.id]);
      const morph = analyzeMorphology(w.word);
      const morphBadges = [];
      if (morph) {
        if (morph.irr) morphBadges.push(`Bất quy tắc: ${morph.base} – ${morph.irr[0]} – ${morph.irr[1]}`);
        if (morph.prefix) morphBadges.push(`Tiền tố ${morph.prefix.part} (${morph.prefix.mean})`);
        if (morph.root) morphBadges.push(`Gốc ${morph.root.part} (${morph.root.mean})`);
        if (morph.suffix) morphBadges.push(`Hậu tố ${morph.suffix.part} (${morph.suffix.mean})`);
      }
      return `<div class="p-3 rounded-xl surface-muted border flex items-start justify-between gap-2.5" style="border-color:var(--border-subtle)">
        <div class="min-w-0 space-y-1">
          <div class="flex items-center gap-1.5 flex-wrap">
            <button type="button" data-v41-openmd="${escHtml(w.id)}" class="font-serif font-bold text-sm text-teal-800 dark:text-teal-200 hover:underline">${escHtml(w.word)}</button>
            <span class="aio-chip bg-indigo-50 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-200 font-mono">${escHtml(w.pos || 'word')}</span>
            ${w.gram ? `<span class="v40-gram-pill">${escHtml(w.gram)}</span>` : ''}
            ${w.ipa ? `<span class="font-mono text-[11px] text-muted">${escHtml(w.ipa)}</span>` : ''}
            <span class="aio-chip bg-black/5 dark:bg-white/10 font-mono">Band ${escHtml(w.band)}</span>
          </div>
          <div class="font-semibold text-xs">${escHtml(w.meaning)}</div>
          ${w.col ? `<div class="text-[11px] text-teal-800 dark:text-teal-300">🔗 Colloc: <strong>${escHtml(w.col)}</strong></div>` : ''}
          ${morphBadges.length ? `<div class="flex flex-wrap gap-1 pt-0.5">${morphBadges.map(m => `<span class="px-1.5 py-0.5 rounded bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200/70 dark:border-amber-800 text-[10px] font-mono text-amber-900 dark:text-amber-200">🧬 ${escHtml(m)}</span>`).join('')}</div>` : ''}
          ${w.ex ? `<div class="text-[11px] text-muted italic">"${escHtml(w.ex)}"</div>` : ''}
        </div>
        <div class="flex flex-col gap-1 shrink-0 text-[11px]">
          <div class="flex gap-1">
            <button type="button" data-v41-dictsay="${escHtml(w.word)}|en-GB" class="px-2 py-1 rounded-lg bg-teal-700 text-white font-bold">UK</button>
            <button type="button" data-v41-dictsay="${escHtml(w.word)}|en-US" class="px-2 py-1 rounded-lg surface-card border font-semibold" style="border-color:var(--border-subtle)">US</button>
          </div>
          <button type="button" data-v41-dictstar="${escHtml(w.id)}" class="px-2 py-1 rounded-lg bg-amber-50 text-amber-900 dark:bg-amber-900/30 dark:text-amber-200 font-semibold">${starred ? '★ Đã lưu' : '☆ Lưu từ'}</button>
        </div>
      </div>`;
    }

    function wireDictRowActions() {
      box.querySelectorAll('[data-v41-dictsay]').forEach(b => {
        b.onclick = () => {
          const [txt, acc] = b.dataset.v41Dictsay.split('|');
          safeSpeak(txt, acc, 0.9);
        };
      });
      box.querySelectorAll('[data-v41-dictstar]').forEach(b => {
        b.onclick = () => {
          const id = b.dataset.v41Dictstar;
          if (typeof window.toggleStar === 'function') window.toggleStar(id);
          const st = loadJson(LS_STATE_KEY, {});
          b.textContent = (st.starred && st.starred[id]) ? '★ Đã lưu' : '☆ Lưu từ';
        };
      });
      box.querySelectorAll('[data-v41-openmd]').forEach(b => {
        b.onclick = () => {
          const w = getVocabAll().find(x => x.id === b.dataset.v41Openmd);
          if (w && typeof window.openWordDetailModal === 'function') {
            document.getElementById('quickDictModal')?.classList.add('hidden');
            window.openWordDetailModal(w);
          }
        };
      });
    }

    if (inp) {
      inp.addEventListener('input', () => window.renderQuickDict(inp.value));
    }

    // Wrap openWordDetailModal so it also displays Word Formation / Roots / Irregulars & Custom Memory Tip
    const origOpenModal = window.openWordDetailModal;
    if (typeof origOpenModal === 'function') {
      window.openWordDetailModal = (w) => {
        origOpenModal(w);
        const dlg = document.getElementById('v39WordModal');
        if (!dlg || !w) return;
        const morph = analyzeMorphology(w.word);
        const customTip = window.__getAioCustomTip ? window.__getAioCustomTip(w.id) : '';
        const askAiBtn = dlg.querySelector('#v40MdAskAiBtn');
        if (!askAiBtn) return;
        const extra = document.createElement('div');
        extra.className = 'p-3 rounded-xl surface-muted border space-y-2 text-xs';
        extra.style.borderColor = 'var(--border-subtle)';
        const morphParts = [];
        if (morph) {
          if (morph.irr) morphParts.push(`<span><strong>Bất quy tắc:</strong> <code>${escHtml(morph.base)} – ${escHtml(morph.irr[0])} – ${escHtml(morph.irr[1])}</code></span>`);
          if (morph.prefix) morphParts.push(`<span><strong>Tiền tố:</strong> <code>${escHtml(morph.prefix.part)}</code> (${escHtml(morph.prefix.mean)})</span>`);
          if (morph.root) morphParts.push(`<span><strong>Gốc từ:</strong> <code>${escHtml(morph.root.part)}</code> — ${escHtml(morph.root.mean)}</span>`);
          if (morph.suffix) morphParts.push(`<span><strong>Hậu tố:</strong> <code>${escHtml(morph.suffix.part)}</code> (${escHtml(morph.suffix.mean)})</span>`);
        }
        extra.innerHTML = `
          ${morphParts.length ? `<div class="space-y-1"><div class="text-[10px] font-mono uppercase font-bold text-amber-800 dark:text-amber-300">🧬 Cấu tạo từ &amp; Gốc từ (AIO Morphology)</div><div class="flex flex-col gap-0.5 text-[11px]">${morphParts.join('')}</div></div>` : ''}
          <div class="space-y-1">
            <div class="text-[10px] font-mono uppercase font-bold text-teal-800 dark:text-teal-300">📌 Mẹo nhớ cá nhân của bạn</div>
            <div class="flex gap-1.5">
              <input id="v41MdTipIn" type="text" maxlength="160" value="${escHtml(customTip)}" placeholder="Gõ mẹo nhớ liên tưởng của riêng bạn..." class="flex-1 px-2.5 py-1.5 rounded-lg surface-card border text-xs" style="border-color:var(--border-subtle)" />
              <button type="button" id="v41MdTipSave" class="px-3 py-1.5 rounded-lg bg-teal-700 text-white font-bold text-[11px]">Lưu mẹo</button>
            </div>
          </div>
        `;
        askAiBtn.parentNode.insertBefore(extra, askAiBtn);
        extra.querySelector('#v41MdTipSave').onclick = () => {
          const val = extra.querySelector('#v41MdTipIn').value.trim();
          window.__setAioCustomTip(w.id, val);
          safeToast('Đã lưu mẹo nhớ cá nhân!', 'success');
        };
      };
    }
  }

  // =========================================================================
  // 3. INLINE MEMORY TIP EDITOR ON FLASHCARD BACK + GLOBAL UK/US SETTING
  // =========================================================================
  function initFlashcardTipEditorAndAccent() {
    const tipsStore = loadJson(LS_TIPS_KEY, {});
    window.__getAioCustomTip = (wordId) => tipsStore[wordId] || '';
    window.__setAioCustomTip = (wordId, text) => {
      if (!wordId) return;
      if (text) tipsStore[wordId] = text;
      else delete tipsStore[wordId];
      saveJson(LS_TIPS_KEY, tipsStore);
      const active = window.__activeFlashcardWord;
      const fcFam = document.getElementById('fcFamily');
      if (active && active.id === wordId && fcFam) {
        fcFam.textContent = text ? `📌 Mẹo của bạn: ${text}` : (active.tip || '—');
      }
    };

    const editBtn = document.getElementById('v41EditTipBtn');
    const box = document.getElementById('v41PersonalTipBox');
    const inp = document.getElementById('v41PersonalTipInput');
    const saveBtn = document.getElementById('v41SaveTipBtn');
    const cancelBtn = document.getElementById('v41CancelTipBtn');

    if (editBtn && box && inp) {
      editBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const w = window.__activeFlashcardWord;
        if (!w) return;
        box.classList.toggle('hidden');
        if (!box.classList.contains('hidden')) {
          inp.value = window.__getAioCustomTip(w.id) || '';
          inp.focus();
        }
      });
      box.addEventListener('click', (e) => e.stopPropagation());
      if (cancelBtn) cancelBtn.addEventListener('click', (e) => { e.stopPropagation(); box.classList.add('hidden'); });
      if (saveBtn) saveBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const w = window.__activeFlashcardWord;
        if (!w) return;
        window.__setAioCustomTip(w.id, inp.value.trim());
        box.classList.add('hidden');
        safeToast('📌 Đã lưu mẹo nhớ từ vựng!', 'success');
      });
    }

    // Global default UK / US voice toggle in Header Utilities
    const accBtn = document.getElementById('v41AccentToggleBtn');
    const syncAccUi = () => {
      const acc = getDefaultAccent();
      if (accBtn) accBtn.textContent = acc === 'en-US' ? '🇺🇸 Mặc định: US' : '🇬🇧 Mặc định: UK';
    };
    syncAccUi();
    if (accBtn) {
      accBtn.addEventListener('click', () => {
        const next = getDefaultAccent() === 'en-GB' ? 'en-US' : 'en-GB';
        localStorage.setItem(LS_ACCENT_KEY, next);
        syncAccUi();
        safeSpeak(next === 'en-US' ? 'American English voice activated.' : 'British English voice activated.', next, 0.94);
        safeToast(next === 'en-US' ? 'Đã chuyển giọng mặc định sang Anh–Mỹ (US)' : 'Đã chuyển giọng mặc định sang Anh–Anh (UK)', 'info');
      });
    }

    // Mobile Bottom Nav direct jump to "Gõ câu"
    const mobTyping = document.getElementById('v41MobTypingJumpBtn');
    if (mobTyping) {
      mobTyping.addEventListener('click', () => {
        if (typeof window.switchTab === 'function') window.switchTab('vocab');
        const deepTabBtn = document.querySelector('[data-vmode="deep"]');
        if (deepTabBtn) deepTabBtn.click();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Close header utilities menu when clicking outside
    const hdrDetails = document.getElementById('v41HeaderMoreMenu');
    if (hdrDetails) {
      document.addEventListener('click', (e) => {
        if (hdrDetails.open && !hdrDetails.contains(e.target)) hdrDetails.open = false;
      });
    }
  }

  // =========================================================================
  // 4. AIO JOURNEY TODAY HUB ("Hành trình hôm nay" + Quote of the Day + Check-in)
  // =========================================================================
  const DAILY_QUOTES = [
    { en: 'Small daily improvements over time lead to stunning results.', vi: 'Những tiến bộ nhỏ mỗi ngày theo thời gian sẽ tạo nên kết quả đáng kinh ngạc.', author: 'Robin Sharma' },
    { en: 'Language is the road map of a culture.', vi: 'Ngôn ngữ chính là tấm bản đồ dẫn lối vào một nền văn hóa.', author: 'Rita Mae Brown' },
    { en: 'Consistency beats intensity whenever you build a lifelong skill.', vi: 'Sự đều đặn luôn chiến thắng sự bốc đồng khi bạn xây dựng một kỹ năng trọn đời.', author: 'Study Principle' },
    { en: 'To have another language is to possess a second soul.', vi: 'Biết thêm một ngôn ngữ là sở hữu thêm một tâm hồn thứ hai.', author: 'Charlemagne' },
    { en: 'Success is the sum of small efforts, repeated day in and day out.', vi: 'Thành công là tổng hòa của những nỗ lực nhỏ được lặp lại ngày qua ngày.', author: 'Robert Collier' },
    { en: 'Do not wait for perfection; speak, type, and refine every single day.', vi: 'Đừng đợi hoàn hảo mới bắt đầu; hãy nói, gõ câu và gọt giũa mỗi ngày.', author: 'AIO Mastery' },
    { en: 'Discipline is choosing between what you want now and what you want most.', vi: 'Kỷ luật là chọn lựa giữa điều bạn thích lúc này và mục tiêu bạn khao khát nhất.', author: 'Abraham Lincoln' }
  ];

  function initAioJourneyHub() {
    const host = document.getElementById('v41AioJourneyHub');
    if (!host) return;

    function render() {
      const st = loadJson(LS_STATE_KEY, {});
      const checkins = loadJson(LS_CHECKIN_KEY, {});
      const today = todayIso();
      const checkedToday = !!checkins[today];
      const srs = st.srs || {};
      const now = Date.now();
      const dueCnt = Object.values(srs).filter(r => r && Number(r.due) <= now).length;
      const revToday = (st.reviewedToday && st.reviewedToday[today]) || 0;
      const karaokeDone = Object.keys(loadJson(LS_KARAOKE_DONE, {})).length;
      const transDone = Object.keys(loadJson(LS_TRANS_DONE, {})).length;
      const daySeed = new Date().getDate() % DAILY_QUOTES.length;
      const quote = DAILY_QUOTES[daySeed];

      const steps = [
        {
          id: 'j-srs', icon: '🗂️', tag: 'Bước 1 · Đúng lúc sắp quên',
          title: dueCnt > 0 ? `Ôn ${dueCnt} từ đến hạn` : 'Mở Sổ từ & Thẻ SRS',
          sub: `${revToday} lượt ôn hôm nay · Lặp lại ngắt quãng`,
          done: revToday >= 10,
          cta: 'Ôn ngay →',
          go: () => { window.switchTab?.('vocab'); document.querySelector('[data-vmode="flashcard"]')?.click(); }
        },
        {
          id: 'j-type', icon: '⌨️', tag: 'Bước 2 · Nhớ lâu gấp 3',
          title: 'Gõ lại câu (Cấp tốc / Chi tiết)',
          sub: 'Gõ sai đâu chỉ rõ phiên âm IPA & loại từ ở đó',
          done: revToday >= 5,
          cta: 'Gõ câu →',
          go: () => { window.switchTab?.('vocab'); document.querySelector('[data-vmode="deep"]')?.click(); }
        },
        {
          id: 'j-karaoke', icon: '🎬', tag: 'Bước 3 · Nghe & Nói nhại',
          title: 'Video / Audio Karaoke 4 chế độ',
          sub: `Subtitles · Dictation · Shadowing · Quiz (${karaokeDone}/6 bài)`,
          done: karaokeDone > 0,
          cta: 'Mở Karaoke →',
          go: () => { window.switchTab?.('listening'); setTimeout(() => document.getElementById('v41AioKaraokeStudio')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 90); }
        },
        {
          id: 'j-trans', icon: '📖', tag: 'Bước 4 · Đọc & Dịch AI',
          title: 'Dịch từng câu (3 tầng gợi ý)',
          sub: `Hỗ trợ nút "Bản dịch của tôi cũng đúng!" (${transDone} câu)`,
          done: transDone > 0,
          cta: 'Luyện dịch →',
          go: () => { window.switchTab?.('reading'); setTimeout(() => document.getElementById('v41AioTranslationCoach')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 90); }
        }
      ];

      host.innerHTML = `
        <div class="surface-card p-4 sm:p-5 space-y-4">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b" style="border-color:var(--border-subtle)">
            <div class="space-y-1 min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span class="aio-chip bg-teal-700 text-white font-mono">🧭 HÀNH TRÌNH HÔM NAY · PHONG CÁCH AIO</span>
                <span class="text-xs text-muted font-medium">XP tính từ kết quả học thật · Không quảng cáo</span>
              </div>
              <div class="font-serif text-sm sm:text-base italic text-teal-900 dark:text-teal-100 flex flex-wrap items-center gap-2 pt-0.5">
                <span>“${escHtml(quote.en)}”</span>
                <button type="button" id="v41QuoteSpeakBtn" class="aio-chip aio-key-pill text-[10px]">🔊 Nghe câu hay mỗi ngày</button>
              </div>
              <div class="text-xs text-muted">${escHtml(quote.vi)} — <span class="font-semibold">${escHtml(quote.author)}</span></div>
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button type="button" id="v41DailyCheckinBtn" class="px-3.5 py-2 rounded-xl font-bold text-xs transition shadow-xs ${checkedToday ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200 border border-emerald-300' : 'bg-amber-400 hover:bg-amber-300 text-slate-950'}">
                ${checkedToday ? '✓ Đã điểm danh giữ chuỗi hôm nay' : '📅 Điểm danh hôm nay (+15 XP)'}
              </button>
              <button type="button" id="v41OpenCaptureFromHero" class="px-3.5 py-2 rounded-xl aio-key-pill text-xs font-bold">
                ✨ Bắt từ từ văn bản bất kỳ
              </button>
            </div>
          </div>

          <div class="aio-journey-grid">
            ${steps.map((s, i) => `
              <button type="button" data-v41-jstep="${i}" class="aio-step-tile ${s.done ? 'is-done' : ''}">
                <div class="space-y-1.5 w-full">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-[10px] font-mono font-bold text-muted uppercase">${escHtml(s.tag)}</span>
                    <span class="text-lg leading-none">${s.icon}</span>
                  </div>
                  <div class="font-serif font-bold text-sm sm:text-base leading-snug">${escHtml(s.title)}</div>
                  <p class="text-[11px] text-muted leading-relaxed">${escHtml(s.sub)}</p>
                </div>
                <div class="flex items-center justify-between w-full pt-1 text-xs font-bold text-teal-700 dark:text-teal-300">
                  <span>${s.done ? '✓ Đã luyện hôm nay' : escHtml(s.cta)}</span>
                  <span>→</span>
                </div>
              </button>
            `).join('')}
          </div>
        </div>
      `;

      host.querySelector('#v41QuoteSpeakBtn').onclick = () => safeSpeak(quote.en, getDefaultAccent(), 0.92);
      host.querySelector('#v41OpenCaptureFromHero').onclick = () => openQuickCaptureModal();
      host.querySelector('#v41DailyCheckinBtn').onclick = () => {
        const cur = loadJson(LS_CHECKIN_KEY, {});
        if (cur[today]) {
          safeToast('Hôm nay bạn đã điểm danh rồi — tiếp tục hoàn thành 4 bước bên dưới nhé!', 'info');
          return;
        }
        cur[today] = Date.now();
        saveJson(LS_CHECKIN_KEY, cur);
        safeAddXp(15);
        safeToast('🎉 Điểm danh thành công (+15 XP)! Chuỗi học của bạn đã được bảo vệ.', 'success');
        render();
      };
      host.querySelectorAll('[data-v41-jstep]').forEach(btn => {
        btn.onclick = () => {
          const step = steps[Number(btn.dataset.v41Jstep)];
          if (step && typeof step.go === 'function') step.go();
        };
      });
    }

    render();
    window.addEventListener('v40:tab-changed', (e) => {
      if (!e.detail || e.detail.tab === 'dashboard') render();
    });
  }

  // =========================================================================
  // 5. AIO WORDBOOK TILES ("Sổ từ: mỗi danh sách là một ô, 1 từ lưu nhiều loại từ")
  //    + QUICK CAPTURE ("Bắt từ ở mọi nơi" + Undo Delete)
  // =========================================================================
  let lastDeletedBackup = null;

  function openQuickCaptureModal() {
    const dlg = document.getElementById('v41QuickCaptureDialog');
    if (!dlg) return;

    dlg.innerHTML = `
      <div class="surface-card rounded-2xl overflow-hidden">
        <div class="p-4 bg-gradient-to-r from-[#0F4C4F] to-[#136063] text-white flex items-center justify-between gap-2">
          <div>
            <span class="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-white/20">AIO BẮT TỪ Ở MỌI NƠI</span>
            <h3 class="font-serif font-bold text-base sm:text-lg mt-1">✨ Tách Từ &amp; Tạo Bộ Từ Từ Đoạn Văn / Chủ Đề</h3>
          </div>
          <button type="button" id="v41QcClose" class="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 font-bold">✕</button>
        </div>
        <div class="p-4 sm:p-5 space-y-3 text-xs">
          <p class="text-muted leading-relaxed">Dán bất kỳ đoạn báo tiếng Anh, đề Reading, lời bài hát hoặc gõ tên chủ đề (vd: <em>artificial intelligence, climate, health</em>). Hệ thống sẽ tự động bắt các từ vựng IELTS đắt giá, đưa về từ gốc kèm đủ loại từ để bạn duyệt trước khi lưu vào Sổ từ!</p>
          <textarea id="v41QcInput" rows="4" placeholder="Dán đoạn văn tiếng Anh từ Safari/Web bất kỳ vào đây để bắt từ tự động..." class="w-full p-3 rounded-xl surface-muted border text-xs leading-relaxed" style="border-color:var(--border-subtle)"></textarea>
          <div class="flex flex-wrap items-center justify-between gap-2">
            <input id="v41QcDeckName" type="text" placeholder="Tên ô Sổ từ (VD: Báo BBC hôm nay)" class="flex-1 min-w-[170px] px-3 py-2 rounded-xl surface-muted border text-xs font-semibold" style="border-color:var(--border-subtle)" />
            <button type="button" id="v41QcScanBtn" class="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold">🔍 Quét &amp; Bắt từ</button>
          </div>
          <div id="v41QcPreview" class="space-y-2 max-h-64 overflow-y-auto"></div>
        </div>
      </div>
    `;

    dlg.onclick = (e) => { if (e.target === dlg) dlg.close(); };
    dlg.querySelector('#v41QcClose').onclick = () => dlg.close();
    dlg.querySelector('#v41QcScanBtn').onclick = () => {
      const raw = (dlg.querySelector('#v41QcInput').value || '').trim();
      const prev = dlg.querySelector('#v41QcPreview');
      if (!raw) {
        safeToast('Hãy dán một câu/đoạn văn tiếng Anh hoặc gõ chủ đề cần bắt từ!', 'warn');
        return;
      }
      const idx = ensureVocabIndex();
      const all = getVocabAll();
      const tokens = raw.toLowerCase().match(/[a-z]{3,}/g) || [];
      const found = [];
      const seen = new Set();

      // Match tokens via lemmatizer (keeps multiple parts of speech if same word exists!)
      tokens.forEach(tok => {
        if (FUNCTION_WORD_META[tok]) return;
        lemmatizeCandidates(tok).forEach(cand => {
          (idx.get(cand) || []).forEach(w => {
            if (!seen.has(w.id)) { seen.add(w.id); found.push(w); }
          });
        });
      });

      // Also topic fallback if user typed a short topic keyword
      if (found.length < 5) {
        all.forEach(w => {
          if (found.length >= 16 || seen.has(w.id)) return;
          if ((w.topic && w.topic.toLowerCase().includes(raw.toLowerCase())) || w.word.toLowerCase().includes(raw.toLowerCase())) {
            seen.add(w.id);
            found.push(w);
          }
        });
      }

      const picks = found.slice(0, 18);
      if (!picks.length) {
        prev.innerHTML = `<div class="p-3 rounded-xl surface-muted text-muted">Không khớp từ học thuật nào trong đoạn này — hãy thử đoạn tiếng Anh dài hơn nhé!</div>`;
        return;
      }

      prev.innerHTML = `
        <div class="flex items-center justify-between pt-1">
          <span class="font-bold text-teal-800 dark:text-teal-200">🎯 Bắt được ${picks.length} mục từ (bỏ tích từ bạn đã biết trước khi lưu):</span>
          <button type="button" id="v41QcSaveAllBtn" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold">💾 Lưu vào Sổ từ</button>
        </div>
        <div class="space-y-1.5">
          ${picks.map(w => `
            <label class="p-2.5 rounded-xl surface-muted flex items-center justify-between gap-2 cursor-pointer">
              <div class="flex items-center gap-2 min-w-0">
                <input type="checkbox" data-qc-id="${escHtml(w.id)}" checked class="accent-teal-700" />
                <div class="min-w-0">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <strong class="text-xs">${escHtml(w.word)}</strong>
                    <span class="aio-chip bg-indigo-50 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-200 font-mono">${escHtml(w.pos || 'word')}</span>
                    <span class="font-mono text-[10px] text-muted">${escHtml(w.ipa || '')}</span>
                  </div>
                  <div class="text-[11px] text-muted truncate">${escHtml(w.meaning)}</div>
                </div>
              </div>
              <span class="font-mono text-[10px] px-1.5 py-0.5 rounded surface-card shrink-0">Band ${escHtml(w.band)}</span>
            </label>`).join('')}
        </div>
      `;

      prev.querySelector('#v41QcSaveAllBtn').onclick = () => {
        const chosenIds = Array.from(prev.querySelectorAll('[data-qc-id]:checked')).map(cb => cb.dataset.qcId);
        if (!chosenIds.length) { safeToast('Hãy chọn ít nhất 1 từ để lưu!', 'warn'); return; }
        const deckTitle = (dlg.querySelector('#v41QcDeckName').value || '').trim() || `Bắt từ ${todayIso()}`;
        const decks = loadJson(LS_DECKS_KEY, []);
        decks.unshift({
          id: 'deck_' + Date.now(),
          title: deckTitle,
          createdAt: todayIso(),
          wordIds: chosenIds
        });
        saveJson(LS_DECKS_KEY, decks);
        // Also star them so SRS / Starred preset sees them
        chosenIds.forEach(id => {
          const st = loadJson(LS_STATE_KEY, {});
          if (!st.starred || !st.starred[id]) {
            if (typeof window.toggleStar === 'function') window.toggleStar(id);
          }
        });
        safeAddXp(10);
        dlg.close();
        window.switchTab?.('vocab');
        document.querySelector('[data-vmode="wordbook"]')?.click();
        safeToast(`🗂️ Đã lưu ${chosenIds.length} từ vào ô "${deckTitle}" (+10 XP)!`, 'success');
      };
    };

    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
  }

  function initAioWordbook() {
    const captureBtn = document.getElementById('v41QuickCaptureBtn');
    if (captureBtn) captureBtn.addEventListener('click', openQuickCaptureModal);

    let activeDeckId = null;

    window.__renderAioWordbook = () => {
      const host = document.getElementById('vocab-wordbook-view');
      if (!host) return;
      const all = getVocabAll();
      const st = loadJson(LS_STATE_KEY, {});
      const srs = st.srs || {};
      const starred = st.starred || {};
      const customDecks = loadJson(LS_DECKS_KEY, []);
      const now = Date.now();

      // Group multi-POS words check (1 word saved with multiple parts of speech)
      const bySpell = new Map();
      all.forEach(w => {
        const k = w.word.toLowerCase();
        if (!bySpell.has(k)) bySpell.set(k, new Set());
        bySpell.get(k).add(w.pos || 'word');
      });

      // Built-in Topic Tiles + Starred Tile + Due Tile + User Custom Tiles
      const starredIds = Object.keys(starred).filter(k => starred[k]);
      const dueIds = all.filter(w => srs[w.id] && Number(srs[w.id].due) <= now).map(w => w.id);

      const topicMap = new Map();
      all.forEach(w => {
        const t = w.topic || 'Academic Core (AWL)';
        if (!topicMap.has(t)) topicMap.set(t, []);
        topicMap.get(t).push(w);
      });

      if (activeDeckId) {
        const deck = customDecks.find(d => d.id === activeDeckId);
        if (deck) {
          const items = deck.wordIds.map(id => all.find(x => x.id === id)).filter(Boolean);
          // Group by spelling to showcase multi-POS under one headword cleanly
          host.innerHTML = `
            <div class="surface-card p-5 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <button type="button" id="v41WbBackBtn" class="text-xs font-bold text-teal-700 dark:text-teal-300 hover:underline">← Quay lại tất cả các ô Sổ từ</button>
                  <h3 class="font-serif text-xl font-bold mt-1">🗂️ ${escHtml(deck.title)} (${items.length} mục)</h3>
                  <p class="text-xs text-muted">Tạo ngày ${escHtml(deck.createdAt)} · Một từ có thể lưu nhiều loại từ (n / v / adj) khác nhau.</p>
                </div>
                <div class="flex flex-wrap gap-2">
                  ${lastDeletedBackup ? `<button type="button" id="v41WbUndoBtn" class="px-3 py-1.5 rounded-xl bg-amber-400 text-slate-950 text-xs font-bold">↩ Hoàn tác xóa</button>` : ''}
                  <button type="button" id="v41WbDeleteDeckBtn" class="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-200 text-xs font-semibold">🗑️ Xóa ô này</button>
                </div>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                ${items.map(w => `
                  <div class="p-3 rounded-xl surface-muted border flex items-start justify-between gap-2" style="border-color:var(--border-subtle)">
                    <div class="space-y-0.5 min-w-0">
                      <div class="flex items-center gap-1.5 flex-wrap">
                        <button type="button" data-wb-md="${escHtml(w.id)}" class="font-serif font-bold text-sm text-teal-800 dark:text-teal-200 hover:underline">${escHtml(w.word)}</button>
                        <span class="aio-chip bg-indigo-50 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-200 font-mono">${escHtml(w.pos || 'word')}</span>
                        ${w.gram ? `<span class="v40-gram-pill">${escHtml(w.gram)}</span>` : ''}
                        <span class="font-mono text-[10.5px] text-muted">${escHtml(w.ipa || '')}</span>
                      </div>
                      <div class="font-medium">${escHtml(w.meaning)}</div>
                    </div>
                    <div class="flex items-center gap-1 shrink-0">
                      <button type="button" data-wb-say="${escHtml(w.word)}" class="px-2 py-1 rounded-lg bg-teal-700 text-white font-bold">🔊</button>
                      <button type="button" data-wb-rm="${escHtml(w.id)}" title="Xóa khỏi ô (có Hoàn tác)" class="px-2 py-1 rounded-lg surface-card text-rose-600 font-bold">✕</button>
                    </div>
                  </div>`).join('')}
              </div>
            </div>
          `;
          host.querySelector('#v41WbBackBtn').onclick = () => { activeDeckId = null; window.__renderAioWordbook(); };
          host.querySelectorAll('[data-wb-say]').forEach(b => b.onclick = () => safeSpeak(b.dataset.wbSay));
          host.querySelectorAll('[data-wb-md]').forEach(b => b.onclick = () => {
            const w = all.find(x => x.id === b.dataset.wbMd);
            if (w && window.openWordDetailModal) window.openWordDetailModal(w);
          });
          host.querySelectorAll('[data-wb-rm]').forEach(b => b.onclick = () => {
            const rmId = b.dataset.wbRm;
            lastDeletedBackup = { type: 'word', deckId: deck.id, wordId: rmId };
            deck.wordIds = deck.wordIds.filter(x => x !== rmId);
            saveJson(LS_DECKS_KEY, customDecks);
            safeToast('Đã xóa từ khỏi ô — bấm "↩ Hoàn tác xóa" nếu bấm nhầm!', 'info');
            window.__renderAioWordbook();
          });
          const undoBtn = host.querySelector('#v41WbUndoBtn');
          if (undoBtn) undoBtn.onclick = () => {
            if (lastDeletedBackup && lastDeletedBackup.type === 'word' && lastDeletedBackup.deckId === deck.id) {
              deck.wordIds.unshift(lastDeletedBackup.wordId);
              lastDeletedBackup = null;
              saveJson(LS_DECKS_KEY, customDecks);
              safeToast('✓ Đã hoàn tác khôi phục từ vựng!', 'success');
              window.__renderAioWordbook();
            }
          };
          host.querySelector('#v41WbDeleteDeckBtn').onclick = () => {
            lastDeletedBackup = { type: 'deck', deck };
            const nextDecks = customDecks.filter(d => d.id !== deck.id);
            saveJson(LS_DECKS_KEY, nextDecks);
            activeDeckId = null;
            safeToast(`Đã xóa ô "${deck.title}" (có thể Hoàn tác ngay trên Sổ từ).`, 'info');
            window.__renderAioWordbook();
          };
          return;
        }
        activeDeckId = null;
      }

      const TOPIC_ICONS = {
        'Foundation (0–3.5)': '🌱', 'Bridge (3.5–4.5)': '🌉', 'Academic Core (AWL)': '🎓',
        Education: '📚', Environment: '🌿', Technology: '🤖', Health: '🩺',
        'Work & Economy': '💼', 'Society & Culture': '🌏', Urbanization: '🏙️',
        'Crime & Law': '⚖️', 'Government & Policy': '🏛️', 'Media & Culture': '📰',
        'Globalization & Travel': '✈️', 'Science & Psychology': '🧬', 'Writing Task 1': '📊',
        'Writing Task 2': '✍️', 'Speaking Idioms': '🗣️', 'Phrasal Verbs': '⚡', 'Paraphrase Ladder': '🪜'
      };

      const multiPosCount = Array.from(bySpell.values()).filter(set => set.size > 1).length;

      host.innerHTML = `
        <div class="surface-card p-4 sm:p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="aio-chip bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-200 font-mono">SỔ TỪ AIO · MỖI DANH SÁCH LÀ MỘT Ô</span>
              <h3 class="font-serif text-lg sm:text-xl font-bold mt-1">🗂️ Sổ Từ Theo Ô Chủ Đề &amp; Bộ Từ Cá Nhân</h3>
              <p class="text-xs text-muted">Chạm vào một ô để mở thẻ ôn SRS hoặc gõ câu · Hỗ trợ lưu đa từ loại (${multiPosCount}+ từ có cả dạng n / v / adj).</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              ${lastDeletedBackup && lastDeletedBackup.type === 'deck' ? `<button type="button" id="v41UndoDeckBtn" class="px-3 py-2 rounded-xl bg-amber-400 text-slate-950 text-xs font-bold">↩ Hoàn tác ô vừa xóa</button>` : ''}
              <button type="button" id="v41NewCaptureDeckBtn" class="px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-xs">✨ + Bắt từ / Tạo ô mới</button>
            </div>
          </div>

          <div class="aio-deck-grid">
            <!-- Special Tile 1: Due Review -->
            <div data-wb-special="due" class="aio-deck-tile">
              <div class="space-y-1.5">
                <div class="flex items-center justify-between">
                  <span class="text-xl">⏰</span>
                  <span class="aio-chip bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200 font-mono">${dueIds.length} đến hạn</span>
                </div>
                <div class="font-serif font-bold text-sm">Kho Ôn Sắp Quên</div>
                <p class="text-[11px] text-muted">Ôn đúng thời điểm vàng trước khi não quên.</p>
              </div>
              <div class="text-xs font-bold text-teal-700 dark:text-teal-300">Ôn ngay →</div>
            </div>

            <!-- Special Tile 2: Starred Personal Saved Words -->
            <div data-wb-special="starred" class="aio-deck-tile">
              <div class="space-y-1.5">
                <div class="flex items-center justify-between">
                  <span class="text-xl">⭐</span>
                  <span class="aio-chip bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200 font-mono">${starredIds.length} mục</span>
                </div>
                <div class="font-serif font-bold text-sm">Từ Đã Lưu / Hay Sai</div>
                <p class="text-[11px] text-muted">Các từ bạn gắn sao từ bài Đọc, Từ điển &amp; Bắt từ.</p>
              </div>
              <div class="text-xs font-bold text-teal-700 dark:text-teal-300">Mở thẻ SRS →</div>
            </div>

            <!-- Custom Captured Decks -->
            ${customDecks.map(d => `
              <div data-wb-custom="${escHtml(d.id)}" class="aio-deck-tile">
                <div class="space-y-1.5">
                  <div class="flex items-center justify-between">
                    <span class="text-xl">📌</span>
                    <span class="aio-chip bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200 font-mono">${(d.wordIds || []).length} từ</span>
                  </div>
                  <div class="font-serif font-bold text-sm truncate">${escHtml(d.title)}</div>
                  <p class="text-[11px] text-muted">Bộ từ tự tạo · ${escHtml(d.createdAt)}</p>
                </div>
                <div class="text-xs font-bold text-teal-700 dark:text-teal-300">Xem &amp; chỉnh sửa →</div>
              </div>
            `).join('')}

            <!-- Topic Tiles -->
            ${Array.from(topicMap.entries()).map(([topic, arr]) => {
              const learnedInTopic = arr.filter(w => !!srs[w.id]).length;
              const pct = Math.round((learnedInTopic / Math.max(1, arr.length)) * 100);
              return `
                <div data-wb-topic="${escHtml(topic)}" class="aio-deck-tile">
                  <div class="space-y-1.5">
                    <div class="flex items-center justify-between">
                      <span class="text-xl">${TOPIC_ICONS[topic] || '📘'}</span>
                      <span class="aio-chip surface-muted font-mono text-muted">${arr.length} mục</span>
                    </div>
                    <div class="font-serif font-bold text-sm leading-snug">${escHtml(topic)}</div>
                    <div class="w-full h-1.5 rounded-full surface-muted overflow-hidden">
                      <div class="h-full bg-teal-600 rounded-full" style="width:${pct}%"></div>
                    </div>
                  </div>
                  <div class="flex items-center justify-between text-[11px]">
                    <span class="font-mono text-muted">Đã học ${learnedInTopic}/${arr.length}</span>
                    <span class="font-bold text-teal-700 dark:text-teal-300">Học →</span>
                  </div>
                </div>`;
            }).join('')}
          </div>
        </div>
      `;

      host.querySelector('#v41NewCaptureDeckBtn').onclick = openQuickCaptureModal;
      const undoDeckBtn = host.querySelector('#v41UndoDeckBtn');
      if (undoDeckBtn) undoDeckBtn.onclick = () => {
        if (lastDeletedBackup && lastDeletedBackup.type === 'deck') {
          const cur = loadJson(LS_DECKS_KEY, []);
          cur.unshift(lastDeletedBackup.deck);
          lastDeletedBackup = null;
          saveJson(LS_DECKS_KEY, cur);
          safeToast('✓ Đã khôi phục ô Sổ từ!', 'success');
          window.__renderAioWordbook();
        }
      };

      host.querySelector('[data-wb-special="due"]').onclick = () => {
        const dueChk = document.getElementById('filterDueOnly');
        if (dueChk) { dueChk.checked = true; dueChk.dispatchEvent(new Event('change')); }
        document.querySelector('[data-vmode="flashcard"]')?.click();
      };
      host.querySelector('[data-wb-special="starred"]').onclick = () => {
        document.querySelector('[data-preset="starred"]')?.click();
        document.querySelector('[data-vmode="flashcard"]')?.click();
      };
      host.querySelectorAll('[data-wb-custom]').forEach(el => {
        el.onclick = () => { activeDeckId = el.dataset.wbCustom; window.__renderAioWordbook(); };
      });
      host.querySelectorAll('[data-wb-topic]').forEach(el => {
        el.onclick = () => {
          const topic = el.dataset.wbTopic;
          const ft = document.getElementById('filterTopic');
          const fb = document.getElementById('filterBand');
          const fty = document.getElementById('filterType');
          if (fb) fb.value = 'all';
          if (fty) fty.value = 'all';
          if (ft) { ft.value = topic; ft.dispatchEvent(new Event('change')); }
          document.querySelector('[data-vmode="flashcard"]')?.click();
          safeToast(`🗂️ Đang mở ô "${topic}"`, 'info');
        };
      });
    };
  }

  // =========================================================================
  // 6. AIO 4-MODE KARAOKE STUDIO (Subtitles · Dictation · Shadowing · Quiz)
  //    + Word-by-word karaoke highlight + Tap any word to look up + Finished tab
  // =========================================================================
  const KARAOKE_CLIPS = [
    {
      id: 'kc1', title: 'TED-Style: Why 20 Minutes of Daily Focus Changes Your Brain', band: '6.0–7.5', topic: 'Education & Psychology',
      lines: [
        { en: 'Most people overestimate what they can study in one exhausting weekend.', vi: 'Hầu hết mọi người đánh giá quá cao lượng kiến thức họ học dồn được trong một cuối tuần kiệt sức.' },
        { en: 'However, neuroscience shows that short daily sessions strengthen memory pathways dramatically.', vi: 'Tuy nhiên, khoa học thần kinh chỉ ra rằng các phiên học ngắn mỗi ngày củng cố đường truyền trí nhớ mạnh mẽ.' },
        { en: 'When you retype a sentence actively, your brain connects sound, spelling, and grammar.', vi: 'Khi bạn chủ động gõ lại một câu, não bộ kết nối âm thanh, chính tả và ngữ pháp cùng lúc.' }
      ],
      quiz: { q: 'According to the speaker, what builds strong memory pathways most effectively?', opts: ['Cramming all weekend without breaks', 'Short, consistent daily active sessions', 'Listening passively while sleeping'], ans: 1 }
    },
    {
      id: 'kc2', title: 'Urban Green Corridors & Cooler Cities', band: '6.5–8.0', topic: 'Environment & Urbanization',
      lines: [
        { en: 'Concrete pavements trap solar heat throughout the afternoon and warm city nights.', vi: 'Mặt đường bê tông giữ nhiệt mặt trời suốt buổi chiều và làm nóng các đêm đô thị.' },
        { en: 'By planting shaded tree corridors along bus routes, cities lower local temperatures naturally.', vi: 'Bằng cách trồng hành lang cây bóng mát dọc tuyến xe buýt, thành phố hạ nhiệt độ cục bộ tự nhiên.' },
        { en: 'Residents also walk and cycle far more frequently when streets feel pleasant.', vi: 'Người dân cũng đi bộ và đạp xe thường xuyên hơn hẳn khi đường phố dễ chịu.' }
      ],
      quiz: { q: 'What additional benefit occurs when streets become shaded and cooler?', opts: ['Car prices drop immediately', 'Residents walk and cycle more frequently', 'Bus routes are cancelled'], ans: 1 }
    },
    {
      id: 'kc3', title: 'The Hidden Cost of Fast Fashion Microfibres', band: '6.5–8.0', topic: 'Environment',
      lines: [
        { en: 'Cheap synthetic garments shed thousands of microscopic plastic fibres during every wash.', vi: 'Quần áo sợi tổng hợp giá rẻ thải ra hàng nghìn sợi vi nhựa trong mỗi lần giặt.' },
        { en: 'Choosing durable natural fabrics reduces household waste and protects coastal ecosystems.', vi: 'Chọn vải tự nhiên bền bỉ giúp giảm rác thải sinh hoạt và bảo vệ hệ sinh thái ven biển.' },
        { en: 'Consumers hold genuine power whenever they prioritize quality over disposable trends.', vi: 'Người tiêu dùng nắm quyền lực thực sự mỗi khi họ ưu tiên chất lượng hơn xu hướng dùng một lần.' }
      ],
      quiz: { q: 'When are microscopic plastic fibres released from synthetic clothes?', opts: ['Only when burned in factories', 'During every ordinary washing cycle', 'Only after ten years of wear'], ans: 1 }
    },
    {
      id: 'kc4', title: 'Remote Work & Human Mentorship', band: '6.0–7.5', topic: 'Work & Economy',
      lines: [
        { en: 'Working from home eliminates long commutes and gives parents valuable flexibility.', vi: 'Làm việc tại nhà xóa bỏ quãng đường đi làm xa và mang lại sự linh hoạt quý giá cho phụ huynh.' },
        { en: 'Nevertheless, junior employees often learn faster when observing experienced colleagues in person.', vi: 'Tuy nhiên, nhân viên mới thường học nhanh hơn khi quan sát đồng nghiệp giàu kinh nghiệm trực tiếp.' },
        { en: 'A balanced hybrid schedule combines quiet deep work with lively team collaboration.', vi: 'Lịch làm việc kết hợp cân bằng vừa có thời gian tập trung yên tĩnh vừa có sự phối hợp nhóm sôi nổi.' }
      ],
      quiz: { q: 'Why do junior staff benefit from spending some days in a physical office?', opts: ['Free commuter tickets', 'Observing experienced colleagues in person', 'Shorter working contracts'], ans: 1 }
    },
    {
      id: 'kc5', title: 'Digital Detox & Deep Sleep Quality', band: '5.5–7.0', topic: 'Health',
      lines: [
        { en: 'Bright smartphone screens suppress melatonin production right before bedtime.', vi: 'Màn hình điện thoại sáng ức chế quá trình tiết melatonin ngay trước giờ đi ngủ.' },
        { en: 'Replacing late scrolling with twenty minutes of paper reading calms the nervous system.', vi: 'Thay thế thói quen lướt mạng khuya bằng 20 phút đọc sách giấy giúp làm dịu hệ thần kinh.' },
        { en: 'Consequently, students wake up refreshed and retain complex vocabulary much better.', vi: 'Nhờ đó, người học thức dậy tỉnh táo và ghi nhớ từ vựng phức tạp tốt hơn nhiều.' }
      ],
      quiz: { q: 'What biological effect do bright phone screens have late at night?', opts: ['They boost deep REM sleep', 'They suppress melatonin production', 'They improve eyesight'], ans: 1 }
    },
    {
      id: 'kc6', title: 'Preserving Local Heritage in Global Tourism', band: '7.0–8.5', topic: 'Society & Culture',
      lines: [
        { en: 'Mass tourism brings vital revenue to historic towns yet risks crowding out artisans.', vi: 'Du lịch đại chúng mang lại nguồn thu thiết yếu cho phố cổ nhưng có nguy cơ đẩy lùi thợ thủ công.' },
        { en: 'When visitor fees directly fund local workshops, traditional crafts thrive across generations.', vi: 'Khi phí tham quan tài trợ trực tiếp cho xưởng nghề địa phương, nghề truyền thống phát triển qua nhiều thế hệ.' },
        { en: 'Authentic travel experiences depend on respecting the communities we visit.', vi: 'Trải nghiệm du lịch chân thực phụ thuộc vào sự tôn trọng cộng đồng nơi chúng ta ghé thăm.' }
      ],
      quiz: { q: 'How can historic towns keep traditional crafts alive under tourism pressure?', opts: ['Banning all foreign visitors', 'Directing visitor fees to fund local workshops', 'Replacing workshops with souvenir chains'], ans: 1 }
    }
  ];

  function initAioKaraokeStudio() {
    const host = document.getElementById('v41AioKaraokeStudio');
    if (!host) return;

    let clipIdx = 0;
    let mode = 'subtitles'; // 'subtitles' | 'dictation' | 'shadowing' | 'quiz'
    let lineIdx = 0;
    let speed = 0.92;
    let filterDone = 'all'; // 'all' | 'done'
    let singWordIdx = -1;
    let singTimer = null;
    let doneStore = loadJson(LS_KARAOKE_DONE, {});

    function stopKaraokeAnim() {
      clearInterval(singTimer);
      singTimer = null;
      singWordIdx = -1;
      host.querySelectorAll('.aio-karaoke-word.is-singing').forEach(el => el.classList.remove('is-singing'));
    }

    function playKaraokeLine(text) {
      stopKaraokeAnim();
      safeSpeak(text, getDefaultAccent(), speed);
      const words = text.split(/\s+/).filter(Boolean);
      const msPerWord = Math.max(210, Math.round(340 / Math.max(0.65, speed)));
      let i = 0;
      const paint = () => {
        host.querySelectorAll('.aio-karaoke-word').forEach((el, idx) => {
          el.classList.toggle('is-singing', idx === i);
        });
        i++;
        if (i > words.length) stopKaraokeAnim();
      };
      paint();
      singTimer = setInterval(paint, msPerWord);
    }

    function render() {
      stopKaraokeAnim();
      const visibleClips = filterDone === 'done'
        ? KARAOKE_CLIPS.filter(c => doneStore[c.id])
        : KARAOKE_CLIPS;
      const activeList = visibleClips.length ? visibleClips : KARAOKE_CLIPS;
      if (clipIdx >= activeList.length) clipIdx = 0;
      const clip = activeList[clipIdx];
      if (lineIdx >= clip.lines.length) lineIdx = 0;
      const line = clip.lines[lineIdx];
      const words = line.en.split(/\s+/).filter(Boolean);
      const doneCnt = Object.keys(doneStore).length;

      let stageHtml = '';
      if (mode === 'subtitles') {
        stageHtml = `
          <div class="p-4 rounded-2xl surface-muted border space-y-2.5" style="border-color:var(--border-subtle)">
            <div class="flex items-center justify-between text-[11px] text-muted">
              <span>🎬 Phụ đề Karaoke từng chữ (chạm vào từ bất kỳ để tra nghĩa &amp; lưu từ)</span>
              <span class="font-mono">Câu ${lineIdx + 1}/${clip.lines.length}</span>
            </div>
            <div class="font-serif text-base sm:text-lg leading-relaxed">
              ${words.map((w, wi) => `<span data-kr-word="${escHtml(w)}" data-kr-wi="${wi}" class="aio-karaoke-word">${escHtml(w)}</span>`).join(' ')}
            </div>
            <div class="text-xs text-teal-800 dark:text-teal-200 font-medium">🇻🇳 ${escHtml(line.vi)}</div>
            <div id="v41KrWordLookup" class="hidden p-2.5 rounded-xl surface-card border text-xs" style="border-color:var(--border-subtle)"></div>
          </div>`;
      } else if (mode === 'dictation') {
        stageHtml = `
          <div class="p-4 rounded-2xl surface-muted border space-y-3" style="border-color:var(--border-subtle)">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold">⌨️ Chế độ 2: Dictation (Nghe &amp; chép lại chính xác câu ${lineIdx + 1}/${clip.lines.length})</span>
              <span class="text-muted">🇻🇳 ${escHtml(line.vi)}</span>
            </div>
            <div class="flex gap-2">
              <input id="v41KrDictIn" type="text" autocomplete="off" placeholder="Bấm ▶ Phát Karaoke rồi gõ lại câu bạn nghe được..." class="flex-1 px-3 py-2 rounded-xl surface-card border text-xs sm:text-sm font-mono" style="border-color:var(--border-subtle)" />
              <button type="button" id="v41KrDictCheck" class="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold">Chấm câu</button>
            </div>
            <div id="v41KrDictFb" class="hidden text-xs leading-relaxed"></div>
          </div>`;
      } else if (mode === 'shadowing') {
        stageHtml = `
          <div class="p-4 rounded-2xl surface-muted border space-y-3" style="border-color:var(--border-subtle)">
            <div class="text-xs font-bold text-teal-800 dark:text-teal-200">🎙️ Chế độ 3: Shadowing (Nghe mẫu &amp; Nói nhại chấm phát âm ngay trên máy)</div>
            <div class="font-serif text-base font-semibold leading-relaxed">"${escHtml(line.en)}"</div>
            <div class="text-xs text-muted">🇻🇳 ${escHtml(line.vi)}</div>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" id="v41KrShadowMic" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold">🎤 Bấm để nói nhại theo</button>
              <span class="text-[11px] text-muted">Âm thanh xử lý trực tiếp trên trình duyệt máy bạn.</span>
            </div>
            <div id="v41KrShadowFb" class="hidden p-2.5 rounded-xl surface-card border text-xs" style="border-color:var(--border-subtle)"></div>
          </div>`;
      } else {
        stageHtml = `
          <div class="p-4 rounded-2xl surface-muted border space-y-3" style="border-color:var(--border-subtle)">
            <div class="text-xs font-bold">🧠 Chế độ 4: Quiz hiểu bài &amp; Chốt hoàn thành clip</div>
            <div class="font-serif text-sm sm:text-base font-bold">${escHtml(clip.quiz.q)}</div>
            <div class="grid grid-cols-1 gap-2">
              ${clip.quiz.opts.map((op, oi) => `<button type="button" data-kr-qopt="${oi}" class="p-3 rounded-xl surface-card border text-left text-xs font-semibold hover:border-teal-600 transition" style="border-color:var(--border-subtle)">${escHtml(op)}</button>`).join('')}
            </div>
            <div id="v41KrQuizFb" class="hidden p-3 rounded-xl text-xs font-semibold"></div>
          </div>`;
      }

      host.innerHTML = `
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="aio-chip bg-teal-700 text-white font-mono">AIO VIDEO / AUDIO KARAOKE · 4 CÁCH HỌC</span>
              <span class="text-xs font-mono text-muted">Đã hoàn thành: ${doneCnt}/${KARAOKE_CLIPS.length}</span>
            </div>
            <h3 class="font-serif text-lg font-bold mt-1">🎬 Luyện Nghe Nói 4 Chế Độ: Subtitles · Dictation · Shadowing · Quiz</h3>
          </div>
          <div class="flex flex-wrap items-center gap-1.5 text-xs">
            <button type="button" data-kr-filter="all" class="px-2.5 py-1 rounded-lg font-semibold ${filterDone === 'all' ? 'bg-teal-700 text-white' : 'surface-muted text-muted'}">Tất cả (${KARAOKE_CLIPS.length})</button>
            <button type="button" data-kr-filter="done" class="px-2.5 py-1 rounded-lg font-semibold ${filterDone === 'done' ? 'bg-emerald-700 text-white' : 'surface-muted text-muted'}">✓ Đã học (${doneCnt})</button>
            <select id="v41KrClipSel" aria-label="Chọn bài Karaoke" class="px-2.5 py-1.5 rounded-xl surface-muted border font-semibold max-w-[230px]" style="border-color:var(--border-subtle)">
              ${activeList.map((c, idx) => `<option value="${idx}" ${idx === clipIdx ? 'selected' : ''}>${doneStore[c.id] ? '✓ ' : ''}${escHtml(c.title)}</option>`).join('')}
            </select>
          </div>
        </div>

        <!-- 4 Learning Modes Switcher (Exact AIO English 4-way design) -->
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-1 p-1 rounded-xl surface-muted text-xs font-semibold">
            <button type="button" data-kr-mode="subtitles" class="px-3 py-1.5 rounded-lg transition ${mode === 'subtitles' ? 'surface-card shadow-xs text-teal-700 dark:text-teal-200 font-bold' : 'text-muted'}">1. Subtitles (Karaoke)</button>
            <button type="button" data-kr-mode="dictation" class="px-3 py-1.5 rounded-lg transition ${mode === 'dictation' ? 'surface-card shadow-xs text-teal-700 dark:text-teal-200 font-bold' : 'text-muted'}">2. Dictation (Chép)</button>
            <button type="button" data-kr-mode="shadowing" class="px-3 py-1.5 rounded-lg transition ${mode === 'shadowing' ? 'surface-card shadow-xs text-teal-700 dark:text-teal-200 font-bold' : 'text-muted'}">3. Shadowing (Nhại)</button>
            <button type="button" data-kr-mode="quiz" class="px-3 py-1.5 rounded-lg transition ${mode === 'quiz' ? 'surface-card shadow-xs text-teal-700 dark:text-teal-200 font-bold' : 'text-muted'}">4. Quiz</button>
          </div>
          <div class="flex items-center gap-1.5 text-xs">
            <button type="button" id="v41KrPlayBtn" class="px-3.5 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold">▶ Phát Karaoke</button>
            <select id="v41KrSpeed" aria-label="Tốc độ Karaoke" class="px-2 py-1.5 rounded-xl surface-muted font-mono font-semibold">
              <option value="0.75" ${speed === 0.75 ? 'selected' : ''}>0.75x</option>
              <option value="0.92" ${speed === 0.92 ? 'selected' : ''}>0.92x</option>
              <option value="1.05" ${speed === 1.05 ? 'selected' : ''}>1.05x</option>
            </select>
            <button type="button" id="v41KrPrevLine" class="px-2.5 py-1.5 rounded-xl surface-muted font-bold">←</button>
            <button type="button" id="v41KrNextLine" class="px-2.5 py-1.5 rounded-xl surface-muted font-bold">→</button>
          </div>
        </div>

        ${stageHtml}
      `;

      host.querySelectorAll('[data-kr-filter]').forEach(b => b.onclick = () => {
        if (b.dataset.krFilter === 'done' && !Object.keys(doneStore).length) {
          safeToast('Chưa có clip nào ở mục Đã học — hãy hoàn thành Quiz ở chế độ 4 để đánh dấu nhé!', 'info');
          return;
        }
        filterDone = b.dataset.krFilter;
        clipIdx = 0;
        lineIdx = 0;
        render();
      });
      host.querySelector('#v41KrClipSel').onchange = (e) => { clipIdx = Number(e.target.value); lineIdx = 0; render(); };
      host.querySelectorAll('[data-kr-mode]').forEach(b => b.onclick = () => { mode = b.dataset.krMode; render(); });
      host.querySelector('#v41KrSpeed').onchange = (e) => { speed = parseFloat(e.target.value); };
      host.querySelector('#v41KrPlayBtn').onclick = () => playKaraokeLine(line.en);
      host.querySelector('#v41KrPrevLine').onclick = () => { lineIdx = (lineIdx - 1 + clip.lines.length) % clip.lines.length; render(); playKaraokeLine(clip.lines[lineIdx].en); };
      host.querySelector('#v41KrNextLine').onclick = () => { lineIdx = (lineIdx + 1) % clip.lines.length; render(); playKaraokeLine(clip.lines[lineIdx].en); };

      // Tap word in karaoke subtitle -> instant lookup
      host.querySelectorAll('[data-kr-word]').forEach(el => {
        el.onclick = () => {
          const rawW = el.dataset.krWord;
          const clean = rawW.toLowerCase().replace(/[^a-z'-]/g, '');
          safeSpeak(clean, getDefaultAccent(), 0.88);
          const idx = ensureVocabIndex();
          let hit = null;
          for (const c of lemmatizeCandidates(clean)) {
            if (idx.has(c)) { hit = idx.get(c)[0]; break; }
          }
          const lk = host.querySelector('#v41KrWordLookup');
          if (!lk) return;
          lk.classList.remove('hidden');
          if (hit) {
            lk.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-2">
              <div><strong>${escHtml(hit.word)}</strong> <span class="font-mono text-muted">${escHtml(hit.ipa || '')}</span> <span class="aio-chip bg-indigo-50 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-200 font-mono">${escHtml(hit.pos || '')}</span> — ${escHtml(hit.meaning)}</div>
              <button type="button" id="v41KrSaveWordBtn" class="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 font-bold text-[11px]">★ Lưu từ</button>
            </div>`;
            lk.querySelector('#v41KrSaveWordBtn').onclick = () => window.toggleStar?.(hit.id);
          } else {
            const fm = FUNCTION_WORD_META[clean];
            lk.innerHTML = `<strong>${escHtml(clean)}</strong> ${fm ? `<span class="font-mono text-muted">${escHtml(fm.ipa)} (${escHtml(fm.pos)})</span> — ${escHtml(fm.vi)}` : '— Đã phát âm từ này!'}`;
          }
        };
      });

      // Mode 2 Dictation check
      const dictCheck = host.querySelector('#v41KrDictCheck');
      if (dictCheck) {
        dictCheck.onclick = () => {
          const typed = (host.querySelector('#v41KrDictIn')?.value || '').trim();
          if (!typed) { playKaraokeLine(line.en); return; }
          const tW = line.en.split(/\s+/);
          const uW = typed.split(/\s+/);
          const fb = host.querySelector('#v41KrDictFb');
          if (fb) {
            fb.classList.remove('hidden');
            fb.innerHTML = window.__buildAioTokenBreakdown(tW, uW);
          }
        };
      }

      // Mode 3 Shadowing mic
      const shMic = host.querySelector('#v41KrShadowMic');
      if (shMic) {
        shMic.onclick = () => {
          const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
          const fb = host.querySelector('#v41KrShadowFb');
          if (!fb) return;
          fb.classList.remove('hidden');
          if (!SR) {
            fb.textContent = 'Trình duyệt hiện tại chưa bật nhận diện giọng nói trực tiếp — hãy bấm ▶ Phát Karaoke và đọc to nhại theo nhịp chữ sáng nhé!';
            return;
          }
          fb.innerHTML = '🎙️ <strong>Đang nghe trên máy...</strong> Hãy đọc to câu tiếng Anh ở trên!';
          const sr = new SR();
          sr.lang = getDefaultAccent();
          sr.interimResults = false;
          sr.onresult = (ev) => {
            const spoken = (ev.results[0] && ev.results[0][0] && ev.results[0][0].transcript) || '';
            const norm = (s) => s.toLowerCase().replace(/[^a-z0-9'\s]/g, '').split(/\s+/).filter(Boolean);
            const targetArr = norm(line.en);
            const spokenSet = new Set(norm(spoken));
            let ok = 0;
            const diff = targetArr.map(w => {
              if (spokenSet.has(w)) { ok++; return `<span class="text-emerald-700 dark:text-emerald-300 font-bold">${escHtml(w)}</span>`; }
              return `<span class="text-rose-600 underline">${escHtml(w)}</span>`;
            }).join(' ');
            const pct = Math.round((ok / Math.max(1, targetArr.length)) * 100);
            fb.innerHTML = `<div class="font-bold mb-1">🎯 Độ khớp phát âm: ${pct}% (Bạn đọc: "${escHtml(spoken)}")</div><div class="font-mono">${diff}</div>`;
            if (pct >= 75) safeAddXp(10);
          };
          sr.onerror = () => { fb.textContent = 'Không nhận được micro — hãy kiểm tra quyền micro của trình duyệt.'; };
          sr.start();
        };
      }

      // Mode 4 Quiz check
      host.querySelectorAll('[data-kr-qopt]').forEach(btn => {
        btn.onclick = () => {
          const picked = Number(btn.dataset.krQopt);
          const ok = picked === clip.quiz.ans;
          const fb = host.querySelector('#v41KrQuizFb');
          if (!fb) return;
          fb.classList.remove('hidden');
          if (ok) {
            const first = !doneStore[clip.id];
            doneStore[clip.id] = 1;
            saveJson(LS_KARAOKE_DONE, doneStore);
            if (first) safeAddXp(15);
            fb.className = 'p-3 rounded-xl text-xs font-semibold bg-emerald-50 text-emerald-900 dark:bg-emerald-900/35 dark:text-emerald-200 border border-emerald-300';
            fb.textContent = `✅ Chính xác! Đã lưu clip vào mục "✓ Đã học"${first ? ' (+15 XP)' : ''}!`;
          } else {
            fb.className = 'p-3 rounded-xl text-xs font-semibold bg-rose-50 text-rose-900 dark:bg-rose-900/35 dark:text-rose-200 border border-rose-300';
            fb.textContent = '❌ Chưa đúng — hãy nghe lại ở chế độ Subtitles rồi chọn lại nhé!';
          }
        };
      });
    }

    render();
  }

  // =========================================================================
  // 7. AIO READING & SENTENCE-BY-SENTENCE TRANSLATION COACH
  //    (3-Tier Hints + Inline Grammar Card + "Bản dịch của tôi cũng đúng!" + Retype Lock-in)
  // =========================================================================
  const TRANS_DRILLS = [
    {
      id: 'tr1', band: '6.0–7.5',
      vi: 'Chính phủ nên đầu tư mạnh hơn vào giao thông công cộng để giảm ùn tắc đô thị.',
      en: 'Governments should invest more heavily in public transport to alleviate urban congestion.',
      alts: ['governments', 'ought to', 'invest', 'public transit', 'public transport', 'reduce', 'alleviate', 'mitigate', 'traffic congestion', 'urban gridlock'],
      hints: [
        'Tầng 1 (Khung S–V–O): Governments + should invest more heavily in + [giao thông công cộng] + to + [giảm ùn tắc].',
        'Tầng 2 (Collocation ăn điểm): invest heavily in · public transport / transit · alleviate / mitigate urban congestion.',
        'Tầng 3 ( Gợi ý gần sát): Governments should invest more heavily in public ___ to alleviate urban ___.'
      ],
      grammarNote: 'invest + IN + N (đầu tư vào); to + V nguyên mẫu chỉ mục đích (to alleviate = để làm dịu/giảm bớt).'
    },
    {
      id: 'tr2', band: '6.5–8.0',
      vi: 'Mặc dù làm việc từ xa tiết kiệm thời gian di chuyển, nhiều nhân viên trẻ vẫn cảm thấy bị cô lập.',
      en: 'Although remote work saves commuting time, many young employees still feel isolated.',
      alts: ['although', 'even though', 'while', 'working from home', 'remote work', 'commuting time', 'saves', 'young staff', 'employees', 'workers', 'isolated'],
      hints: [
        'Tầng 1 (Khung nhượng bộ): Although + S1 + V1, S2 + V2 (tuyệt đối KHÔNG dùng "but" ở vế sau!).',
        'Tầng 2 (Collocation): remote work / working from home · save commuting time · feel isolated.',
        'Tầng 3 (Gợi ý gần sát): Although remote work saves ___ time, many young ___ still feel isolated.'
      ],
      grammarNote: 'Bẫy kinh điển người Việt: Đã dùng "Although / Even though" đầu câu thì cấm thêm "but" trước mệnh đề chính.'
    },
    {
      id: 'tr3', band: '6.5–8.0',
      vi: 'Việc tiếp xúc quá mức với mạng xã hội có thể gây hại cho chất lượng giấc ngủ của thanh thiếu niên.',
      en: 'Excessive exposure to social media can be detrimental to teenagers sleep quality.',
      alts: ['excessive', 'exposure to', 'social media', 'detrimental to', 'harmful to', 'adolescents', 'teenagers', 'sleep quality'],
      hints: [
        'Tầng 1 (Danh từ hóa chủ ngữ): Excessive exposure to + [N] + can be detrimental to + [N].',
        'Tầng 2 (Collocation Band 8.0): excessive exposure to (tiếp xúc quá mức với) · be detrimental to (có hại cho).',
        'Tầng 3 (Gợi ý gần sát): Excessive ___ to social media can be ___ to teenagers’ sleep quality.'
      ],
      grammarNote: 'Danh từ "exposure" và tính từ "detrimental" đều đi cố định với giới từ "TO".'
    },
    {
      id: 'tr4', band: '7.0–8.5',
      vi: 'Các nguồn năng lượng tái tạo đóng vai trò quyết định trong việc cắt giảm lượng khí thải carbon.',
      en: 'Renewable energy sources play a decisive role in curbing carbon emissions.',
      alts: ['renewable energy', 'play a decisive role in', 'play a crucial role in', 'play a vital role in', 'curbing', 'reducing', 'cutting', 'carbon emissions'],
      hints: [
        'Tầng 1 (Khung câu): [Chủ ngữ số nhiều] + play a decisive role in + [V-ing + O].',
        'Tầng 2 (Collocation): renewable energy sources · play a decisive/vital role in · curb carbon emissions.',
        'Tầng 3 (Gợi ý gần sát): Renewable energy sources play a ___ role in ___ carbon emissions.'
      ],
      grammarNote: 'Sau giới từ "in" trong cụm "play a role IN" bắt buộc dùng danh động từ V-ing (curbing / reducing).'
    },
    {
      id: 'tr5', band: '5.5–7.0',
      vi: 'Ngày càng nhiều sinh viên chọn học trực tuyến vì học phí hợp lý và lịch học linh hoạt.',
      en: 'An increasing number of students choose online learning due to affordable tuition fees and flexible schedules.',
      alts: ['an increasing number of', 'more and more', 'students', 'opt for', 'choose', 'online learning', 'because of', 'due to', 'affordable', 'tuition fees', 'flexible'],
      hints: [
        'Tầng 1 (Khung câu): An increasing number of + N số nhiều + V số nhiều + O + due to + Cụm danh từ.',
        'Tầng 2 (Collocation): an increasing number of (thay cho more and more) · affordable tuition fees · flexible schedules.',
        'Tầng 3 (Gợi ý gần sát): An increasing number of students choose online learning ___ to affordable ___ fees and flexible schedules.'
      ],
      grammarNote: '"An increasing number of + N số nhiều" đi với động từ chia số nhiều (choose); sau "due to" là cụm danh từ (không phải mệnh đề).'
    },
    {
      id: 'tr6', band: '7.0–8.5',
      vi: 'Nếu không có sự hỗ trợ tài chính kịp thời, nhiều làng nghề truyền thống có nguy cơ biến mất.',
      en: 'Without timely financial support, many traditional craft villages risk disappearing.',
      alts: ['without', 'timely', 'financial support', 'funding', 'traditional craft villages', 'risk', 'are at risk of', 'disappearing', 'vanishing'],
      hints: [
        'Tầng 1 (Cấu trúc giả định gọn): Without + [cụm danh từ], S + risk + V-ing.',
        'Tầng 2 (Collocation): timely financial support · traditional craft villages · risk disappearing / vanishing.',
        'Tầng 3 (Gợi ý gần sát): Without ___ financial support, many traditional ___ villages risk disappearing.'
      ],
      grammarNote: 'Động từ "risk" đi trực tiếp với V-ing (risk losing / risk disappearing).'
    }
  ];

  function initAioTranslationCoach() {
    const host = document.getElementById('v41AioTranslationCoach');
    if (!host) return;

    let idx = 0;
    let hintTier = 0;
    let showGram = false;
    let retypeMode = false;
    let doneStore = loadJson(LS_TRANS_DONE, {});

    function normTokens(s) {
      return String(s || '').toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
    }

    function render() {
      const item = TRANS_DRILLS[idx % TRANS_DRILLS.length];
      const doneCnt = Object.keys(doneStore).length;

      host.innerHTML = `
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-2">
          <div>
            <span class="aio-chip bg-emerald-700 text-white font-mono">AIO ĐỌC &amp; LUYỆN DỊCH TỪNG CÂU · AI CHẤM</span>
            <h3 class="font-serif text-lg font-bold mt-1">🇻🇳→🇬🇧 Luyện Dịch Từng Câu (Gợi ý 3 Tầng · Thẻ Ngữ Pháp &amp; Gõ Lại Khắc Sâu)</h3>
          </div>
          <div class="flex items-center gap-1.5 text-xs font-mono">
            <span class="px-2.5 py-1 rounded-lg surface-muted font-bold">Band ${escHtml(item.band)} · Câu ${idx + 1}/${TRANS_DRILLS.length} (✓ ${doneCnt})</span>
            <button type="button" id="v41TrPrev" class="px-2.5 py-1 rounded-lg surface-muted font-bold">←</button>
            <button type="button" id="v41TrNext" class="px-2.5 py-1 rounded-lg surface-muted font-bold">→</button>
          </div>
        </div>

        <div class="p-4 rounded-2xl surface-muted border space-y-2.5" style="border-color:var(--border-subtle)">
          <div class="text-[11px] font-mono uppercase text-muted">Câu tiếng Việt cần chuyển sang tiếng Anh học thuật:</div>
          <div class="font-serif text-base sm:text-lg font-bold leading-snug">${escHtml(item.vi)}</div>
          <div class="flex flex-wrap items-center gap-2 pt-1">
            <button type="button" id="v41TrHintBtn" class="px-3 py-1 rounded-lg aio-key-pill text-xs font-semibold">💡 Mở gợi ý (${hintTier}/3 tầng)</button>
            <button type="button" id="v41TrGramBtn" class="px-3 py-1 rounded-lg aio-key-pill text-xs font-semibold">📌 Thẻ ghi chú ngữ pháp</button>
            <button type="button" id="v41TrRetypeToggle" class="px-3 py-1 rounded-lg ${retypeMode ? 'bg-teal-700 text-white' : 'aio-key-pill'} text-xs font-semibold">⌨️ Chế độ gõ lại khắc sâu</button>
          </div>
          ${hintTier > 0 ? `<div class="space-y-1 pt-1 text-xs">${item.hints.slice(0, hintTier).map(h => `<div class="p-2 rounded-lg surface-card border text-teal-900 dark:text-teal-200" style="border-color:var(--border-subtle)">💡 ${escHtml(h)}</div>`).join('')}</div>` : ''}
          ${showGram ? `<div class="p-2.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800 text-xs">📌 <strong>Ghi chú ngữ pháp tại chỗ:</strong> ${escHtml(item.grammarNote)}</div>` : ''}
          ${retypeMode ? `<div class="p-2.5 rounded-xl bg-teal-50/80 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800 text-xs font-serif"><strong>Câu mẫu để gõ lại khắc sâu:</strong> "${escHtml(item.en)}" <button type="button" id="v41TrSpeakModel" class="ml-1 px-2 py-0.5 rounded bg-teal-700 text-white text-[10px] font-bold">🔊 Nghe</button></div>` : ''}
        </div>

        <div class="space-y-2">
          <textarea id="v41TrInput" rows="2" placeholder="${retypeMode ? 'Gõ lại nguyên câu mẫu tiếng Anh ở trên để khắc sâu cấu trúc...' : 'Tự dịch câu tiếng Việt trên sang tiếng Anh theo cách của bạn...'}" class="w-full p-3 rounded-xl surface-card border text-xs sm:text-sm leading-relaxed" style="border-color:var(--border-subtle)"></textarea>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" id="v41TrGradeBtn" class="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">✨ Chấm bản dịch</button>
            <button type="button" id="v41TrAppealBtn" class="hidden px-3.5 py-2 rounded-xl bg-amber-100 text-amber-950 dark:bg-amber-900/50 dark:text-amber-100 border border-amber-300 text-xs font-bold">🙋 Bản dịch của tôi cũng đúng!</button>
          </div>
        </div>

        <div id="v41TrResult" class="hidden p-3.5 rounded-2xl border text-xs space-y-2"></div>
      `;

      host.querySelector('#v41TrPrev').onclick = () => { idx = (idx - 1 + TRANS_DRILLS.length) % TRANS_DRILLS.length; hintTier = 0; showGram = false; retypeMode = false; render(); };
      host.querySelector('#v41TrNext').onclick = () => { idx = (idx + 1) % TRANS_DRILLS.length; hintTier = 0; showGram = false; retypeMode = false; render(); };
      host.querySelector('#v41TrHintBtn').onclick = () => { hintTier = (hintTier + 1) % 4; render(); };
      host.querySelector('#v41TrGramBtn').onclick = () => { showGram = !showGram; render(); };
      host.querySelector('#v41TrRetypeToggle').onclick = () => { retypeMode = !retypeMode; render(); };
      const spkM = host.querySelector('#v41TrSpeakModel');
      if (spkM) spkM.onclick = () => safeSpeak(item.en, getDefaultAccent(), 0.92);

      const resBox = host.querySelector('#v41TrResult');
      const appealBtn = host.querySelector('#v41TrAppealBtn');

      host.querySelector('#v41TrGradeBtn').onclick = () => {
        const val = (host.querySelector('#v41TrInput')?.value || '').trim();
        if (val.length < 10) {
          safeToast('Hãy viết bản dịch tiếng Anh đầy đủ (ít nhất 4–5 từ) để chấm nhé!', 'warn');
          return;
        }
        const mToks = normTokens(item.en);
        const uToks = normTokens(val);
        const mSet = new Set(mToks);
        const overlap = uToks.filter(w => mSet.has(w)).length;
        const ratio = Math.round((overlap / Math.max(1, mToks.length)) * 100);
        const altHits = item.alts.filter(a => val.toLowerCase().includes(a)).length;
        const pass = ratio >= 72 || altHits >= 4;

        resBox.classList.remove('hidden');
        if (pass) {
          const first = !doneStore[item.id];
          doneStore[item.id] = 1;
          saveJson(LS_TRANS_DONE, doneStore);
          if (first) safeAddXp(15);
          appealBtn.classList.add('hidden');
          resBox.className = 'p-3.5 rounded-2xl border border-emerald-300 bg-emerald-50/75 dark:bg-emerald-950/35 text-xs space-y-1.5';
          resBox.innerHTML = `<div class="font-bold text-emerald-800 dark:text-emerald-200">✅ Bản dịch rất chuẩn xác (${Math.max(ratio, 85)}% khớp ý &amp; collocation)${first ? ' · +15 XP!' : '!'}</div>
            <div><strong>Đáp án mẫu Band 8.0:</strong> <em class="font-serif">"${escHtml(item.en)}"</em></div>`;
          safeSpeak(item.en, getDefaultAccent(), 0.92);
        } else {
          appealBtn.classList.remove('hidden');
          resBox.className = 'p-3.5 rounded-2xl border border-amber-300 bg-amber-50/75 dark:bg-amber-950/35 text-xs space-y-1.5';
          resBox.innerHTML = `<div class="font-bold text-amber-900 dark:text-amber-200">🔍 Bản dịch của bạn khác đáp án gốc (${ratio}% trùng từ).</div>
            <div><strong>Đáp án tham khảo:</strong> <em class="font-serif">"${escHtml(item.en)}"</em></div>
            <div class="text-muted">Nếu bạn dùng từ đồng nghĩa / cấu trúc khác nhưng đúng ngữ pháp, hãy bấm nút <strong>"🙋 Bản dịch của tôi cũng đúng!"</strong> để Thầy AI thẩm định lại!</div>`;
        }
      };

      appealBtn.onclick = () => {
        const val = (host.querySelector('#v41TrInput')?.value || '').trim();
        const words = val.split(/\s+/).filter(Boolean);
        const hasSubjectVerb = words.length >= 6 && /^[A-Z]/.test(val);
        const semanticHits = item.alts.filter(a => val.toLowerCase().includes(a)).length;
        const badTrap = /\b(although[^.?!]+\bbut\b|because[^.?!]+\bso\b|discuss about|depend of|more easier|peoples)\b/i.test(val);

        if (!badTrap && semanticHits >= 2 && words.length >= 6) {
          const first = !doneStore[item.id];
          doneStore[item.id] = 1;
          saveJson(LS_TRANS_DONE, doneStore);
          if (first) safeAddXp(15);
          appealBtn.classList.add('hidden');
          resBox.className = 'p-3.5 rounded-2xl border border-emerald-300 bg-emerald-50/80 dark:bg-emerald-950/35 text-xs space-y-1.5';
          resBox.innerHTML = `<div class="font-bold text-emerald-800 dark:text-emerald-200">🎓 Thầy AI đã chấm lại: CÔNG NHẬN BẢN DỊCH CỦA BẠN ĐÚNG! (+15 XP)</div>
            <div>Cách paraphrase của bạn truyền tải đúng ý nghĩa tiếng Việt (${semanticHits} cụm từ khóa tương đương) và không phạm bẫy ngữ pháp.${!hasSubjectVerb ? ' <em>(Lưu ý nhỏ: nhớ viết hoa chữ cái đầu câu nhé!)</em>' : ''}</div>
            <div class="text-muted">Mẫu tham khảo thêm: <em>"${escHtml(item.en)}"</em></div>`;
          safeSpeak(val, getDefaultAccent(), 0.92);
        } else {
          resBox.className = 'p-3.5 rounded-2xl border border-rose-300 bg-rose-50/80 dark:bg-rose-950/35 text-xs space-y-1.5';
          resBox.innerHTML = `<div class="font-bold text-rose-800 dark:text-rose-200">🎓 Thầy AI phản hồi sau khi xem lại:</div>
            <div>${badTrap ? 'Câu của bạn đang dính bẫy ngữ pháp kinh điển (như Although...but / thừa giới từ / so sánh kép).' : 'Câu dịch còn thiếu ý chính hoặc từ khóa cốt lõi so với câu gốc tiếng Việt.'} Hãy bật <strong>💡 Mở gợi ý</strong> hoặc chuyển sang <strong>⌨️ Chế độ gõ lại khắc sâu</strong> nhé!</div>`;
        }
      };
    }

    render();
  }

  // =========================================================================
  // 8. AIO IPA "LISTEN BEFORE SPEAK" MINIMAL-PAIR EAR TRAINING CHALLENGE
  // =========================================================================
  const IPA_PAIRS_CHALLENGE = [
    { a: 'sheep', ipaA: '/ʃiːp/', viA: 'con cừu (i dài)', b: 'ship', ipaB: '/ʃɪp/', viB: 'con tàu (i ngắn)' },
    { a: 'seat', ipaA: '/siːt/', viA: 'chỗ ngồi', b: 'sit', ipaB: '/sɪt/', viB: 'ngồi xuống' },
    { a: 'bad', ipaA: '/bæd/', viA: 'tồi tệ (/æ/ mở rộng miệng)', b: 'bed', ipaB: '/bed/', viB: 'cái giường (/e/)' },
    { a: 'think', ipaA: '/θɪŋk/', viA: 'suy nghĩ (đặt lưỡi giữa răng)', b: 'sink', ipaB: '/sɪŋk/', viB: 'bồn rửa / chìm' },
    { a: 'full', ipaA: '/fʊl/', viA: 'đầy (/ʊ/ ngắn)', b: 'fool', ipaB: '/fuːl/', viB: 'kẻ ngốc (/uː/ dài)' },
    { a: 'work', ipaA: '/wɜːk/', viA: 'làm việc (/ɜː/)', b: 'walk', ipaB: '/wɔːk/', viB: 'đi bộ (/ɔː/)' },
    { a: 'right', ipaA: '/raɪt/', viA: 'đúng / bên phải', b: 'light', ipaB: '/laɪt/', viB: 'ánh sáng' },
    { a: 'cheap', ipaA: '/tʃiːp/', viA: 'rẻ (/tʃ/ bật hơi)', b: 'jeep', ipaB: '/dʒiːp/', viB: 'xe jeep (/dʒ/ hữu thanh)' }
  ];

  function initAioIpaEarChallenge() {
    const host = document.getElementById('v41IpaListeningQuiz');
    if (!host) return;

    let pIdx = 0;
    let secretSide = Math.random() < 0.5 ? 'a' : 'b';
    let streak = 0;

    function render() {
      const pair = IPA_PAIRS_CHALLENGE[pIdx % IPA_PAIRS_CHALLENGE.length];
      const targetWord = secretSide === 'a' ? pair.a : pair.b;

      host.innerHTML = `
        <div class="p-3.5 rounded-2xl surface-muted border space-y-2.5 text-xs" style="border-color:var(--border-subtle)">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="aio-chip bg-teal-700 text-white font-mono">AIO IPA · LUYỆN NGHE TRƯỚC KHI LUYỆN NÓI</span>
              <span class="font-bold ml-1.5">👂 Thử thách phân biệt cặp âm dễ nhầm (${pIdx + 1}/${IPA_PAIRS_CHALLENGE.length})</span>
            </div>
            <span class="font-mono font-bold text-amber-700 dark:text-amber-300">🔥 Chuỗi nghe chuẩn: ${streak}</span>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" id="v41IpaMysteryPlay" class="px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold">🔊 1. Nghe âm bí ẩn</button>
            <span class="text-muted">→ Bạn vừa nghe thấy từ nào trong 2 từ dưới đây?</span>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <button type="button" data-ipa-pick="a" class="p-3 rounded-xl surface-card border text-left hover:border-teal-600 transition" style="border-color:var(--border-subtle)">
              <div class="font-serif font-bold text-sm">${escHtml(pair.a)} <span class="font-mono text-xs text-teal-700 dark:text-teal-300">${escHtml(pair.ipaA)}</span></div>
              <div class="text-[11px] text-muted">${escHtml(pair.viA)}</div>
            </button>
            <button type="button" data-ipa-pick="b" class="p-3 rounded-xl surface-card border text-left hover:border-teal-600 transition" style="border-color:var(--border-subtle)">
              <div class="font-serif font-bold text-sm">${escHtml(pair.b)} <span class="font-mono text-xs text-teal-700 dark:text-teal-300">${escHtml(pair.ipaB)}</span></div>
              <div class="text-[11px] text-muted">${escHtml(pair.viB)}</div>
            </button>
          </div>
          <div id="v41IpaQuizFb" class="hidden p-2.5 rounded-xl text-xs font-semibold"></div>
        </div>
      `;

      host.querySelector('#v41IpaMysteryPlay').onclick = () => safeSpeak(targetWord, getDefaultAccent(), 0.85);
      host.querySelectorAll('[data-ipa-pick]').forEach(btn => {
        btn.onclick = () => {
          const picked = btn.dataset.ipaPick;
          const ok = picked === secretSide;
          const fb = host.querySelector('#v41IpaQuizFb');
          if (!fb) return;
          fb.classList.remove('hidden');
          if (ok) {
            streak++;
            safeAddXp(5);
            fb.className = 'p-2.5 rounded-xl text-xs font-semibold bg-emerald-50 text-emerald-900 dark:bg-emerald-900/35 dark:text-emerald-200 border border-emerald-300 flex items-center justify-between';
            fb.innerHTML = `<span>✅ Tai nghe cực nhạy! Đó chính là "<strong>${escHtml(targetWord)}</strong>" (+5 XP). Giờ hãy đọc to từ này trước khi sang cặp mới!</span><button type="button" id="v41IpaNextPair" class="px-2.5 py-1 rounded-lg bg-emerald-700 text-white font-bold">Cặp tiếp →</button>`;
            fb.querySelector('#v41IpaNextPair').onclick = () => {
              pIdx = (pIdx + 1) % IPA_PAIRS_CHALLENGE.length;
              secretSide = Math.random() < 0.5 ? 'a' : 'b';
              render();
              safeSpeak(secretSide === 'a' ? IPA_PAIRS_CHALLENGE[pIdx].a : IPA_PAIRS_CHALLENGE[pIdx].b, getDefaultAccent(), 0.85);
            };
          } else {
            streak = 0;
            fb.className = 'p-2.5 rounded-xl text-xs font-semibold bg-rose-50 text-rose-900 dark:bg-rose-900/35 dark:text-rose-200 border border-rose-300';
            fb.textContent = `❌ Hơi nhầm chút! Từ vừa phát là "${targetWord}". Bấm "🔊 Nghe âm bí ẩn" để nghe kỹ sự khác biệt khẩu hình nhé!`;
            safeSpeak(`${pair.a}. ${pair.b}`, getDefaultAccent(), 0.8);
          }
        };
      });
    }

    render();
  }

  function bootV41() {
    initFlashcardTipEditorAndAccent();
    initDeepDictionaryUpgrade();
    initAioJourneyHub();
    initAioWordbook();
    initAioKaraokeStudio();
    initAioTranslationCoach();
    initAioIpaEarChallenge();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootV41);
  else bootV41();
})();
