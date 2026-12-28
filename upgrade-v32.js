// upgrade-v32.js — LexiBand 8.0 v3.2 (Danh sách + Flashcard 3D + Gõ lại + Quiz)
(function () {
  const DATA = window.LEXIBAND_VOCAB_V32;
  const STORAGE_KEY = 'lexiband_v32_learned';
  const SKILLS = [
    { id: 'listening', label: 'Listening' },
    { id: 'reading', label: 'Reading' },
    { id: 'writing', label: 'Writing' },
    { id: 'speaking', label: 'Speaking' }
  ];

  let state = {
    skill: 'listening',
    mode: 'list', // list | flashcard | typing | quiz
    query: '',
    flashIdx: 0,
    flashFlipped: false,
    typeIdx: 0,
    typeShowHint: false,
    typeStreak: 0,
    typeCorrect: 0,
    typeAttempts: 0,
    typeStatus: 'idle', // idle | ok | err
    quizItem: null,
    quizAnswered: false,
    learned: loadLearned()
  };

  function loadLearned() {
    try { return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')); }
    catch { return new Set(); }
  }
  function saveLearned() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.learned]));
  }
  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-GB';
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }
  function keyOf(skill, word) { return `${skill}::${word}`; }
  function normalize(str) { return str.trim().toLowerCase().replace(/\s+/g, ' '); }
  function makeHint(word) {
    return word.split(' ').map(part => {
      if (part.length <= 2) return part[0] + '_'.repeat(part.length - 1);
      return part[0] + '_'.repeat(part.length - 2) + part[part.length - 1];
    }).join('  ');
  }

  function totalCount() {
    return SKILLS.reduce((sum, s) => sum + (DATA.skills[s.id]?.length || 0), 0);
  }
  function filteredItems() {
    const arr = DATA.skills[state.skill] || [];
    const q = state.query.trim().toLowerCase();
    if (!q) return arr;
    return arr.filter(i =>
      i.word.toLowerCase().includes(q) ||
      i.meaning.toLowerCase().includes(q) ||
      i.collocation.toLowerCase().includes(q)
    );
  }

  function renderStats() {
    document.getElementById('stat-total').textContent = totalCount();
    document.getElementById('stat-learned').textContent = state.learned.size;
    document.getElementById('stat-skill').textContent = `${(DATA.skills[state.skill] || []).length} từ`;
  }

  function renderTabs() {
    const wrap = document.getElementById('skill-tabs');
    wrap.innerHTML = '';
    SKILLS.forEach(s => {
      const btn = document.createElement('button');
      btn.textContent = `${s.label} (${DATA.skills[s.id].length})`;
      btn.className = state.skill === s.id ? 'active' : '';
      btn.onclick = () => {
        state.skill = s.id;
        state.flashIdx = 0;
        state.flashFlipped = false;
        state.typeIdx = 0;
        state.typeShowHint = false;
        state.typeStatus = 'idle';
        state.quizItem = null;
        render();
      };
      wrap.appendChild(btn);
    });
  }

  function renderModes() {
    const modes = [
      { id: 'list', label: 'Danh sách' },
      { id: 'flashcard', label: 'Flashcard 3D' },
      { id: 'typing', label: 'Gõ lại (Nhớ sâu)' },
      { id: 'quiz', label: 'Quiz nhanh' }
    ];
    const wrap = document.getElementById('mode-tabs');
    wrap.innerHTML = '';
    modes.forEach(m => {
      const btn = document.createElement('button');
      btn.textContent = m.label;
      btn.className = state.mode === m.id ? 'active' : '';
      btn.onclick = () => {
        state.mode = m.id;
        state.typeStatus = 'idle';
        state.quizItem = null;
        render();
      };
      wrap.appendChild(btn);
    });
  }

  function renderList(container) {
    const items = filteredItems();
    const grid = document.createElement('div');
    grid.className = 'grid';
    if (!items.length) {
      grid.innerHTML = '<p style="color:#9CA3AF">Không tìm thấy từ phù hợp.</p>';
      container.appendChild(grid);
      return;
    }
    items.forEach(item => {
      const k = keyOf(state.skill, item.word);
      const isDone = state.learned.has(k);
      const card = document.createElement('div');
      card.className = `card ${isDone ? 'learned' : ''}`;
      card.innerHTML = `
        <div class="card-head">
          <div>
            <div class="word">${item.word}</div>
            <div class="ipa">${item.ipa}</div>
          </div>
          <button class="btn-sm" data-speak="${item.word.replace(/"/g, '&quot;')}">Nghe</button>
        </div>
        <div class="meaning">${item.meaning}</div>
        <div class="colloc"><strong>Collocation:</strong> ${item.collocation}</div>
        <div class="example">${item.example}</div>
        <div class="example-vi">${item.exampleVi}</div>
        <div class="trap"><strong>Bẫy IELTS:</strong> ${item.trap}</div>
        <div class="card-actions">
          <span style="font-size:0.75rem;color:#9CA3AF">Band 7.5–8.5+</span>
          <button class="btn-sm btn-learned ${isDone ? 'is-done' : ''}" data-key="${k}">
            ${isDone ? 'Đã thuộc ✓' : 'Đánh dấu thuộc'}
          </button>
        </div>
      `;
      card.querySelector('[data-speak]').onclick = () => speak(item.word);
      card.querySelector('[data-key]').onclick = () => {
        if (state.learned.has(k)) state.learned.delete(k);
        else state.learned.add(k);
        saveLearned();
        render();
      };
      grid.appendChild(card);
    });
    container.appendChild(grid);
  }

  function renderFlashcard(container) {
    const items = filteredItems();
    if (!items.length) {
      container.innerHTML = '<p style="color:#9CA3AF;text-align:center">Không có từ để lật.</p>';
      return;
    }
    const idx = ((state.flashIdx % items.length) + items.length) % items.length;
    const item = items[idx];
    const k = keyOf(state.skill, item.word);
    const isDone = state.learned.has(k);

    const wrap = document.createElement('div');
    wrap.className = 'flash-wrap';
    const front = `
      <div style="font-size:0.8rem;color:#9CA3AF">Mặt trước — Chạm để lật (${idx + 1}/${items.length})</div>
      <div class="word" style="font-size:1.75rem">${item.word}</div>
      <div class="ipa" style="font-size:0.95rem">${item.ipa}</div>
      <div style="margin-top:8px"><button class="btn-sm" id="fc-speak">Phát âm</button></div>
    `;
    const back = `
      <div style="font-size:0.8rem;color:#9CA3AF">Nghĩa & Cách dùng (${idx + 1}/${items.length})</div>
      <div class="meaning" style="font-size:1.25rem;color:#D4AF37">${item.meaning}</div>
      <div class="colloc">${item.collocation}</div>
      <div class="example">${item.example}</div>
      <div class="trap">${item.trap}</div>
    `;
    wrap.innerHTML = `
      <div class="flash-card" id="fc-card">${state.flashFlipped ? back : front}</div>
      <div class="flash-nav">
        <button id="fc-prev">← Trước</button>
        <button id="fc-mark" class="${isDone ? 'active' : ''}">${isDone ? 'Đã thuộc ✓' : 'Đánh dấu thuộc'}</button>
        <button id="fc-next">Sau →</button>
      </div>
    `;
    wrap.querySelector('#fc-card').onclick = (e) => {
      if (e.target.id === 'fc-speak') return;
      state.flashFlipped = !state.flashFlipped;
      render();
    };
    const sp = wrap.querySelector('#fc-speak');
    if (sp) sp.onclick = (e) => { e.stopPropagation(); speak(item.word); };
    wrap.querySelector('#fc-prev').onclick = () => { state.flashIdx--; state.flashFlipped = false; render(); };
    wrap.querySelector('#fc-next').onclick = () => { state.flashIdx++; state.flashFlipped = false; render(); };
    wrap.querySelector('#fc-mark').onclick = () => {
      if (state.learned.has(k)) state.learned.delete(k);
      else state.learned.add(k);
      saveLearned();
      render();
    };
    container.appendChild(wrap);
  }

  function renderTyping(container) {
    const items = filteredItems();
    if (!items.length) {
      container.innerHTML = '<p style="color:#9CA3AF;text-align:center">Không có từ để luyện gõ.</p>';
      return;
    }
    const idx = ((state.typeIdx % items.length) + items.length) % items.length;
    const item = items[idx];
    const k = keyOf(state.skill, item.word);
    const acc = state.typeAttempts ? Math.round((state.typeCorrect / state.typeAttempts) * 100) : 0;

    const wrap = document.createElement('div');
    wrap.className = 'type-wrap';
    wrap.innerHTML = `
      <div class="type-meta">
        <span>Kĩ năng: <strong>${state.skill.toUpperCase()}</strong> · Từ ${idx + 1}/${items.length}</span>
        <span>Chuỗi đúng: <strong>${state.typeStreak}</strong> · Chính xác: <strong>${acc}%</strong></span>
      </div>
      <div>
        <div style="font-size:0.8rem;color:#9CA3AF;margin-bottom:4px">Nhìn nghĩa & gõ lại chính xác từ/cụm từ tiếng Anh:</div>
        <div class="meaning" style="font-size:1.22rem;color:#D4AF37">${item.meaning}</div>
        <div class="ipa" style="margin-top:4px">${item.ipa}</div>
      </div>
      <div class="colloc"><strong>Gợi ý collocation:</strong> ${item.collocation.replace(new RegExp(item.word, 'gi'), '_____')}</div>
      ${state.typeShowHint ? `<div class="type-hint">${makeHint(item.word)}</div>` : ''}
      <input type="text" id="type-input" class="type-input ${state.typeStatus === 'ok' ? 'ok' : state.typeStatus === 'err' ? 'err' : ''}" placeholder="Gõ đáp án rồi nhấn Enter..." autocomplete="off" spellcheck="false" />
      <div id="type-feedback" style="font-size:0.88rem;color:#9CA3AF"></div>
      <div class="type-actions">
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn-sm" id="tp-speak">Nghe mẫu</button>
          <button class="btn-sm" id="tp-hint">${state.typeShowHint ? 'Ẩn gợi ý chữ' : 'Hiện gợi ý chữ'}</button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn-sm" id="tp-prev">← Trước</button>
          <button class="btn-sm active" id="tp-check">Kiểm tra</button>
          <button class="btn-sm" id="tp-next">Từ tiếp →</button>
        </div>
      </div>
    `;

    const input = wrap.querySelector('#type-input');
    const fb = wrap.querySelector('#type-feedback');

    function checkAnswer() {
      const val = normalize(input.value);
      if (!val) return;
      state.typeAttempts++;
      if (val === normalize(item.word)) {
        state.typeCorrect++;
        state.typeStreak++;
        state.typeStatus = 'ok';
        state.learned.add(k);
        saveLearned();
        renderStats();
        input.classList.remove('err');
        input.classList.add('ok');
        fb.innerHTML = `<span style="color:#34D399"><strong>Chính xác!</strong> Đã tự động đánh dấu thuộc.</span><br><em>${item.example}</em>`;
        speak(item.word);
      } else {
        state.typeStreak = 0;
        state.typeStatus = 'err';
        input.classList.remove('ok');
        input.classList.add('err');
        fb.innerHTML = `<span style="color:#F87171"><strong>Chưa đúng.</strong> Đáp án chuẩn: <strong style="color:#D4AF37">${item.word}</strong></span><br><span style="font-size:0.82rem">${item.trap}</span>`;
      }
    }

    wrap.querySelector('#tp-check').onclick = checkAnswer;
    wrap.querySelector('#tp-speak').onclick = () => speak(item.word);
    wrap.querySelector('#tp-hint').onclick = () => {
      state.typeShowHint = !state.typeShowHint;
      render();
    };
    wrap.querySelector('#tp-prev').onclick = () => {
      state.typeIdx--; state.typeShowHint = false; state.typeStatus = 'idle'; render();
    };
    wrap.querySelector('#tp-next').onclick = () => {
      state.typeIdx++; state.typeShowHint = false; state.typeStatus = 'idle'; render();
    };
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        if (state.typeStatus === 'ok') {
          state.typeIdx++; state.typeShowHint = false; state.typeStatus = 'idle'; render();
        } else {
          checkAnswer();
        }
      }
    });

    container.appendChild(wrap);
    setTimeout(() => input.focus(), 0);
  }

  function makeQuiz() {
    const arr = DATA.skills[state.skill];
    const target = arr[Math.floor(Math.random() * arr.length)];
    const pool = arr.filter(x => x.word !== target.word).sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [...pool, target].sort(() => Math.random() - 0.5);
    return { target, options };
  }

  function renderQuiz(container) {
    if (!state.quizItem) state.quizItem = makeQuiz();
    state.quizAnswered = false;
    const { target, options } = state.quizItem;

    const box = document.createElement('div');
    box.className = 'quiz-box';
    box.innerHTML = `
      <div style="font-size:0.82rem;color:#9CA3AF;margin-bottom:6px">Chọn nghĩa đúng cho cụm từ (${state.skill.toUpperCase()}):</div>
      <div class="word" style="font-size:1.5rem">${target.word}</div>
      <div class="ipa" style="margin-bottom:10px">${target.ipa}</div>
      <div class="quiz-opts" id="q-opts"></div>
      <div id="q-feedback" style="margin-top:14px;font-size:0.88rem;color:#9CA3AF"></div>
      <div style="margin-top:14px;display:flex;justify-content:flex-end">
        <button id="q-next" class="active">Câu tiếp theo →</button>
      </div>
    `;
    const optsWrap = box.querySelector('#q-opts');
    const fb = box.querySelector('#q-feedback');
    options.forEach(opt => {
      const b = document.createElement('button');
      b.textContent = opt.meaning;
      b.onclick = () => {
        if (state.quizAnswered) return;
        state.quizAnswered = true;
        const ok = opt.word === target.word;
        b.classList.add(ok ? 'correct' : 'wrong');
        if (!ok) {
          [...optsWrap.children].forEach(ch => {
            if (ch.textContent === target.meaning) ch.classList.add('correct');
          });
        }
        fb.innerHTML = `<strong>${ok ? 'Chính xác!' : 'Chưa đúng.'}</strong> Ví dụ: <em>${target.example}</em>`;
      };
      optsWrap.appendChild(b);
    });
    box.querySelector('#q-next').onclick = () => { state.quizItem = makeQuiz(); render(); };
    container.appendChild(box);
  }

  function render() {
    renderStats();
    renderTabs();
    renderModes();
    const content = document.getElementById('app-content');
    content.innerHTML = '';
    if (state.mode === 'list') renderList(content);
    else if (state.mode === 'flashcard') renderFlashcard(content);
    else if (state.mode === 'typing') renderTyping(content);
    else renderQuiz(content);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const search = document.getElementById('search-input');
    search.addEventListener('input', (e) => {
      state.query = e.target.value;
      state.flashIdx = 0;
      state.typeIdx = 0;
      render();
    });
    render();
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  });
})();
