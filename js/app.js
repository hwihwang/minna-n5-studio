(function () {
  const STORAGE_KEY = 'minna_n5_studio_state_v1';
  const LESSONS = (window.MINNA_DATA && window.MINNA_DATA.lessons) || [];
  LESSONS.sort((a, b) => a.id - b.id);

  // Default state
  function loadState() {
    const today = new Date().toISOString().slice(0, 10);
    const defaults = {
      completedLessons: [],
      masteredVocab: {},
      quizStats: { answered: 0, correct: 0 },
      vocabTestHistory: [],
      matchBestTimes: {},
      streak: { count: 1, lastDate: today },
      currentLessonId: 1,
      theme: 'light',
      showRomaji: true,
      showKanji: true
    };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      const st = Object.assign({}, defaults, saved);
      st.quizStats = Object.assign({}, defaults.quizStats, saved.quizStats || {});
      st.streak = Object.assign({}, defaults.streak, saved.streak || {});
      if (!Array.isArray(st.vocabTestHistory)) st.vocabTestHistory = [];
      if (!st.matchBestTimes || typeof st.matchBestTimes !== 'object') st.matchBestTimes = {};
      // Update daily streak
      if (st.streak.lastDate !== today) {
        const last = new Date(st.streak.lastDate);
        const now = new Date(today);
        const diffDays = Math.round((now - last) / 86400000);
        st.streak.count = diffDays === 1 ? st.streak.count + 1 : 1;
        st.streak.lastDate = today;
      }
      return st;
    } catch (_) {
      return defaults;
    }
  }

  let state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
    updateSidebarMeta();
  }

  // Ephemeral UI state
  const ui = {
    view: 'dashboard',
    lessonTab: 'vocab',
    vocabMode: 'list', // 'list' | 'flashcard'
    vocabSearch: '',
    fcIndex: 0,
    fcFlipped: false,
    fcOnlyUnmastered: false,
    fcKanjiOnly: false,
    hideDialogueVi: false,
    kanaScript: 'hiragana', // 'hiragana' | 'katakana' | 'rules' | 'quiz'
    kanaQuiz: null,
    exerciseSession: null,
    listeningSession: null,
    speakingIndex: 0,
    speakingResult: null,
    isRecordingRec: false,
    isRecordingSelf: false,
    selfAudioUrl: null,
    reviewSession: null,
    mp3CustomFiles: [],
    vtConfig: {
      activity: 'test', // 'test' | 'flashcard' | 'match'
      selectedLessons: [1],
      mode: 'jp2vi', // 'jp2vi' | 'vi2jp' | 'listen' | 'type' | 'kanji2kana' | 'kanji2vi' | 'kana2kanji' | 'mix'
      count: 15,
      onlyUnmastered: false,
      onlyKanji: false,
      autoSpeak: true,
      fcFront: 'both', // 'both' | 'kanji' | 'vi'
      matchType: 'jp2vi', // 'jp2vi' | 'kanji2kana' | 'kanji2vi'
      matchPairs: 6
    },
    vtSession: null,
    vtFlashcard: null,
    vtMatch: null
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  window.showToast = function showToast(msg) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 2600);
  };

  function getLesson(id) {
    return LESSONS.find(l => l.id === id) || LESSONS[0];
  }

  function vocabKey(lessonId, kana) {
    return `${lessonId}:${kana}`;
  }

  function totalVocabCount() {
    return LESSONS.reduce((sum, l) => sum + (l.vocab ? l.vocab.length : 0), 0);
  }

  function masteredVocabCount() {
    return Object.keys(state.masteredVocab).filter(k => state.masteredVocab[k]).length;
  }

  function lessonMasteredVocabCount(lesson) {
    return (lesson.vocab || []).filter(v => state.masteredVocab[vocabKey(lesson.id, v.kana)]).length;
  }

  function applyPreferences() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.body.classList.toggle('hide-romaji', !state.showRomaji);
    document.body.classList.toggle('hide-kanji', !state.showKanji);
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) themeBtn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
    const r = document.getElementById('toggleRomaji');
    if (r) r.checked = state.showRomaji;
    const k = document.getElementById('toggleKanji');
    if (k) k.checked = state.showKanji;
    const streakEl = document.getElementById('streakCount');
    if (streakEl) streakEl.textContent = String(state.streak.count || 1);
  }

  function updateSidebarMeta() {
    const badge = document.getElementById('sidebarLessonBadge');
    if (badge) badge.textContent = `Bài ${state.currentLessonId}`;
    const completedEl = document.getElementById('completedCountLabel');
    if (completedEl) completedEl.textContent = `${state.completedLessons.length}/${LESSONS.length}`;

    const pills = document.getElementById('sidebarLessonList');
    if (pills) {
      pills.innerHTML = LESSONS.map(l => {
        const isDone = state.completedLessons.includes(l.id);
        const isActive = ui.view === 'lesson' && state.currentLessonId === l.id;
        return `<button class="lesson-pill ${isDone ? 'done' : ''} ${isActive ? 'active' : ''}" data-open-lesson="${l.id}" title="Bài ${l.id}: ${escapeHtml(l.title)}">${l.id}</button>`;
      }).join('');
    }

    document.querySelectorAll('.nav-item[data-view]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === ui.view);
    });
  }

  function setTopbarTitle(text) {
    const el = document.getElementById('topbarTitle');
    if (el) el.textContent = text;
  }

  function navigate(view, lessonId) {
    window.SpeechEngine.stop();
    window.SpeechEngine.stopRecognition();
    stopMatchTimer();
    ui.isRecordingRec = false;
    ui.view = view;
    if (typeof lessonId === 'number') {
      state.currentLessonId = lessonId;
      ui.fcIndex = 0;
      ui.fcFlipped = false;
      ui.vocabSearch = '';
      ui.exerciseSession = null;
      ui.listeningSession = null;
      ui.speakingIndex = 0;
      ui.speakingResult = null;
      ui.selfAudioUrl = null;
      saveState();
    }
    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.classList.remove('open');
    updateSidebarMeta();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // ==================== DASHBOARD ====================
  function renderDashboard() {
    setTopbarTitle('Tổng quan lộ trình Minna no Nihongo N5');
    const totalV = totalVocabCount();
    const masteredV = masteredVocabCount();
    const acc = state.quizStats.answered > 0
      ? Math.round((state.quizStats.correct / state.quizStats.answered) * 100)
      : 0;
    const lessonPct = Math.round((state.completedLessons.length / LESSONS.length) * 100);
    const curLesson = getLesson(state.currentLessonId);

    return `
      <section class="hero-banner">
        <div>
          <h1>Chào mừng đến với Minna N5 Studio! 🇯🇵</h1>
          <p>Học trọn bộ 25 bài <strong>Minna no Nihongo Sơ cấp I</strong> với Flashcards từ vựng, giải thích ngữ pháp tiếng Việt chi tiết, bài tập tương tác, luyện nghe &amp; luyện nói chấm điểm trực tiếp.</p>
          <div class="hero-actions">
            <button class="btn btn-white" data-open-lesson="${curLesson.id}">📘 Tiếp tục Bài ${curLesson.id}</button>
            <button class="btn btn-accent" data-go-view="vocabtest">📝 Kiểm tra Từ vựng</button>
            <button class="btn btn-soft" data-go-view="review">🎯 Luyện đề tổng hợp N5</button>
            <button class="btn btn-soft" data-go-view="kana">あ Ôn Bảng chữ cái</button>
          </div>
        </div>
        <div class="hero-kanji">日本語</div>
      </section>

      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Tiến độ 25 bài học</div>
          <div class="stat-value">${state.completedLessons.length}/${LESSONS.length}</div>
          <div class="progress-bar"><div class="progress-fill" style="width:${lessonPct}%"></div></div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Từ vựng đã thuộc</div>
          <div class="stat-value">${masteredV}<span style="font-size:15px;color:var(--text-muted)">/${totalV}</span></div>
          <div class="stat-sub">${Math.round((masteredV / Math.max(1, totalV)) * 100)}% kho từ vựng N5</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Độ chính xác bài tập</div>
          <div class="stat-value">${acc}%</div>
          <div class="stat-sub">${state.quizStats.correct}/${state.quizStats.answered} câu đúng</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Chuỗi học liên tiếp</div>
          <div class="stat-value">🔥 ${state.streak.count}</div>
          <div class="stat-sub">Duy trì mỗi ngày 15 phút!</div>
        </div>
      </section>

      <div class="section-header">
        <h2 class="section-title">Lộ trình 25 bài Minna no Nihongo I</h2>
        <div class="flex-row">
          <button class="btn btn-outline btn-sm" id="exportProgressBtn">💾 Sao lưu tiến độ</button>
          <label class="btn btn-outline btn-sm" style="cursor:pointer">
            📂 Khôi phục
            <input type="file" id="importProgressInput" accept=".json" class="hidden" />
          </label>
        </div>
      </div>

      <section class="lesson-grid">
        ${LESSONS.map(l => {
          const isDone = state.completedLessons.includes(l.id);
          const mCount = lessonMasteredVocabCount(l);
          const vTotal = l.vocab.length;
          return `
            <article class="lesson-card ${isDone ? 'done' : ''}" data-open-lesson="${l.id}">
              <div class="lesson-card-top">
                <span class="lesson-num-tag">Bài ${l.id} ${isDone ? '✓' : ''}</span>
                <span class="muted" style="font-size:12px">${mCount}/${vTotal} từ</span>
              </div>
              <h3>${escapeHtml(l.title)}</h3>
              <div class="jp-sub">${escapeHtml(l.jpTitle)}</div>
              <p class="muted" style="font-size:12.5px">${escapeHtml(l.summary)}</p>
              <div class="lesson-card-meta">
                <span>📝 ${l.vocab.length} từ</span>
                <span>📖 ${l.grammar.length} mẫu</span>
                <span>🎧 Nghe &amp; Nói</span>
              </div>
            </article>
          `;
        }).join('')}
      </section>
    `;
  }

  // ==================== KANA LAB ====================
  function startKanaQuiz(scriptType = 'hiragana') {
    const source = scriptType === 'katakana'
      ? window.MINNA_KANA.katakana.basic.filter(Boolean)
      : window.MINNA_KANA.hiragana.basic.filter(Boolean);
    const items = shuffle(source).slice(0, 12).map(([ch, ro]) => {
      const distractors = shuffle(source.filter(x => x[0] !== ch)).slice(0, 3).map(x => x[1]);
      const options = shuffle([ro, ...distractors]);
      return { ch, ro, options };
    });
    ui.kanaQuiz = { scriptType, items, idx: 0, score: 0, chosen: null };
  }

  function renderKanaGrid(list) {
    return `
      <div class="kana-grid">
        ${list.map(item => {
          if (!item) return `<div class="kana-cell empty"></div>`;
          const [ch, ro] = item;
          return `
            <button class="kana-cell" data-speak="${escapeHtml(ch)}" title="Bấm để nghe phát âm">
              <div class="kana-char">${ch}</div>
              <div class="kana-ro">${ro}</div>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderKana() {
    setTopbarTitle('Bảng chữ cái Hiragana & Katakana');
    const K = window.MINNA_KANA;
    let body = '';

    if (ui.kanaScript === 'hiragana' || ui.kanaScript === 'katakana') {
      const set = K[ui.kanaScript];
      const label = ui.kanaScript === 'hiragana' ? 'Hiragana (Chữ mềm)' : 'Katakana (Chữ cứng)';
      body = `
        <p class="muted mb-12">Bấm vào từng chữ cái để nghe phát âm chuẩn tiếng Nhật 🔊</p>
        <h3 class="section-title mb-12">46 chữ ${label} cơ bản (Thanh âm)</h3>
        ${renderKanaGrid(set.basic)}
        <h3 class="section-title mb-12">Âm đục (゛) &amp; Bán đục (゜)</h3>
        ${renderKanaGrid(set.dakuon)}
        <h3 class="section-title mb-12">Âm ghép (Yoon)</h3>
        <div class="kana-grid" style="grid-template-columns: repeat(3, 1fr);">
          ${set.yoon.map(([ch, ro]) => `
            <button class="kana-cell" data-speak="${escapeHtml(ch)}">
              <div class="kana-char">${ch}</div>
              <div class="kana-ro">${ro}</div>
            </button>
          `).join('')}
        </div>
      `;
    } else if (ui.kanaScript === 'rules') {
      body = `
        <div class="grammar-list">
          ${K.rules.map(r => `
            <div class="grammar-card">
              <div class="grammar-pattern">${escapeHtml(r.title)}</div>
              <p class="grammar-explain">${escapeHtml(r.desc)}</p>
              <div class="example-list">
                ${r.examples.map(ex => `
                  <div class="example-row">
                    <div>
                      <div class="example-jp">${escapeHtml(ex.jp)}</div>
                      <div class="example-romaji romaji-text">${escapeHtml(ex.ro)}</div>
                      <div class="example-vi">${escapeHtml(ex.vi)}</div>
                    </div>
                    <button class="speak-btn" data-speak="${escapeHtml(ex.jp)}" title="Nghe phát âm">🔊</button>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (ui.kanaScript === 'quiz') {
      if (!ui.kanaQuiz) startKanaQuiz('hiragana');
      const qz = ui.kanaQuiz;
      if (qz.idx >= qz.items.length) {
        body = `
          <div class="exercise-box" style="text-align:center">
            <h2 style="font-size:24px;margin-bottom:8px">🎉 Hoàn thành bài kiểm tra Kana!</h2>
            <p style="font-size:18px;font-weight:700;color:var(--primary)">Điểm số: ${qz.score} / ${qz.items.length}</p>
            <div class="flex-row mt-16" style="justify-content:center">
              <button class="btn btn-primary" data-kana-quiz-start="hiragana">Luyện lại Hiragana</button>
              <button class="btn btn-accent" data-kana-quiz-start="katakana">Luyện Katakana</button>
            </div>
          </div>
        `;
      } else {
        const item = qz.items[qz.idx];
        body = `
          <div class="exercise-box" style="max-width:560px;margin:0 auto;text-align:center">
            <div class="exercise-progress">
              <span>${qz.scriptType === 'hiragana' ? 'Hiragana' : 'Katakana'} Quiz</span>
              <span>Câu ${qz.idx + 1} / ${qz.items.length} • Đúng: ${qz.score}</span>
            </div>
            <div class="flex-row" style="justify-content:center;margin-bottom:12px">
              <button class="btn btn-sm ${qz.scriptType === 'hiragana' ? 'btn-primary' : 'btn-outline'}" data-kana-quiz-start="hiragana">Hiragana</button>
              <button class="btn btn-sm ${qz.scriptType === 'katakana' ? 'btn-primary' : 'btn-outline'}" data-kana-quiz-start="katakana">Katakana</button>
            </div>
            <div style="font-family:var(--font-jp);font-size:74px;font-weight:700;color:var(--primary);line-height:1.2;margin:10px 0">${item.ch}</div>
            <button class="btn btn-soft btn-sm" data-speak="${escapeHtml(item.ch)}">🔊 Nghe phát âm chữ này</button>
            <div class="options-grid mt-16">
              ${item.options.map(opt => {
                let cls = '';
                if (qz.chosen !== null) {
                  if (opt === item.ro) cls = 'correct';
                  else if (opt === qz.chosen) cls = 'wrong';
                }
                return `<button class="option-btn ${cls}" style="text-align:center;font-size:18px" data-kana-answer="${escapeHtml(opt)}" ${qz.chosen !== null ? 'disabled' : ''}>${escapeHtml(opt)}</button>`;
              }).join('')}
            </div>
            ${qz.chosen !== null ? `
              <div class="mt-16">
                <button class="btn btn-primary" id="nextKanaQuizBtn">Câu tiếp theo →</button>
              </div>
            ` : ''}
          </div>
        `;
      }
    }

    return `
      <div class="tabs-bar">
        <button class="tab-btn ${ui.kanaScript === 'hiragana' ? 'active' : ''}" data-kana-tab="hiragana">あ Hiragana</button>
        <button class="tab-btn ${ui.kanaScript === 'katakana' ? 'active' : ''}" data-kana-tab="katakana">ア Katakana</button>
        <button class="tab-btn ${ui.kanaScript === 'rules' ? 'active' : ''}" data-kana-tab="rules">📌 Âm ngắt・Trường âm・Âm đục</button>
        <button class="tab-btn ${ui.kanaScript === 'quiz' ? 'active' : ''}" data-kana-tab="quiz">⚡ Trắc nghiệm Kana</button>
      </div>
      ${body}
    `;
  }

  // ==================== LESSON WORKSPACE ====================
  function renderLesson() {
    const lesson = getLesson(state.currentLessonId);
    setTopbarTitle(`Bài ${lesson.id}: ${lesson.title}`);
    const isDone = state.completedLessons.includes(lesson.id);

    let tabContent = '';
    if (ui.lessonTab === 'vocab') tabContent = renderLessonVocab(lesson);
    else if (ui.lessonTab === 'grammar') tabContent = renderLessonGrammar(lesson);
    else if (ui.lessonTab === 'dialogue') tabContent = renderLessonDialogue(lesson);
    else if (ui.lessonTab === 'exercise') tabContent = renderLessonExercise(lesson);
    else if (ui.lessonTab === 'listening') tabContent = renderLessonListening(lesson);
    else if (ui.lessonTab === 'speaking') tabContent = renderLessonSpeaking(lesson);

    return `
      <section class="lesson-header-card">
        <div class="lesson-header-title">
          <div class="jp-title">第${lesson.id}課 — ${escapeHtml(lesson.jpTitle)}</div>
          <h1>Bài ${lesson.id}: ${escapeHtml(lesson.title)}</h1>
          <p class="muted">${escapeHtml(lesson.summary)}</p>
        </div>
        <div class="lesson-nav-btns">
          <button class="btn btn-outline btn-sm" ${lesson.id <= 1 ? 'disabled' : ''} data-open-lesson="${lesson.id - 1}">← Bài trước</button>
          <button class="btn ${isDone ? 'btn-success' : 'btn-outline'} btn-sm" id="toggleLessonDoneBtn">
            ${isDone ? '✓ Đã hoàn thành' : '○ Đánh dấu hoàn thành'}
          </button>
          <button class="btn btn-primary btn-sm" ${lesson.id >= LESSONS.length ? 'disabled' : ''} data-open-lesson="${lesson.id + 1}">Bài sau →</button>
        </div>
      </section>

      <div class="tabs-bar">
        <button class="tab-btn ${ui.lessonTab === 'vocab' ? 'active' : ''}" data-lesson-tab="vocab">📝 Từ vựng (${lesson.vocab.length})</button>
        <button class="tab-btn ${ui.lessonTab === 'grammar' ? 'active' : ''}" data-lesson-tab="grammar">📖 Ngữ pháp (${lesson.grammar.length})</button>
        <button class="tab-btn ${ui.lessonTab === 'dialogue' ? 'active' : ''}" data-lesson-tab="dialogue">💬 Hội thoại</button>
        <button class="tab-btn ${ui.lessonTab === 'exercise' ? 'active' : ''}" data-lesson-tab="exercise">✍️ Bài tập</button>
        <button class="tab-btn ${ui.lessonTab === 'listening' ? 'active' : ''}" data-lesson-tab="listening">🎧 Luyện nghe</button>
        <button class="tab-btn ${ui.lessonTab === 'speaking' ? 'active' : ''}" data-lesson-tab="speaking">🎙️ Luyện nói</button>
      </div>

      ${tabContent}
    `;
  }

  function renderLessonVocab(lesson) {
    const masteredCount = lessonMasteredVocabCount(lesson);
    if (ui.vocabMode === 'flashcard') {
      let pool = ui.fcOnlyUnmastered
        ? lesson.vocab.filter(v => !state.masteredVocab[vocabKey(lesson.id, v.kana)])
        : lesson.vocab;
      if (ui.fcKanjiOnly) {
        pool = pool.filter(v => v.kanji && v.kanji.trim());
      }

      if (pool.length === 0) {
        return `
          <div class="vocab-toolbar">
            <div class="flex-row">
              <button class="btn btn-outline btn-sm" data-vocab-mode="list">📋 Danh sách</button>
              <button class="btn btn-primary btn-sm" data-vocab-mode="flashcard">🃏 Thẻ Flashcard</button>
            </div>
          </div>
          <div class="card" style="text-align:center;padding:36px">
            <h2>🎉 Không còn thẻ nào khớp bộ lọc ở Bài ${lesson.id}!</h2>
            <p class="muted mt-12">Hãy bỏ bớt bộ lọc để xem lại toàn bộ thẻ của bài nhé.</p>
            <button class="btn btn-primary mt-16" id="fcResetFilterBtn">Xem lại tất cả ${lesson.vocab.length} thẻ</button>
          </div>
        `;
      }

      if (ui.fcIndex >= pool.length) ui.fcIndex = 0;
      const card = pool[ui.fcIndex];
      const isMastered = Boolean(state.masteredVocab[vocabKey(lesson.id, card.kana)]);

      return `
        <div class="vocab-toolbar">
          <div class="flex-row">
            <button class="btn btn-outline btn-sm" data-vocab-mode="list">📋 Danh sách</button>
            <button class="btn btn-primary btn-sm" data-vocab-mode="flashcard">🃏 Thẻ Flashcard</button>
            <button class="btn btn-soft btn-sm" data-quick-match-lesson="${lesson.id}">🧩 Ghép thẻ Bài ${lesson.id}</button>
            <button class="btn btn-accent btn-sm" data-quick-vt-lesson="${lesson.id}">📝 Kiểm tra từ vựng &amp; Hán Bài ${lesson.id}</button>
            <label class="toggle-chip">
              <input type="checkbox" id="fcOnlyUnmasteredChk" ${ui.fcOnlyUnmastered ? 'checked' : ''} />
              <span>Chưa thuộc</span>
            </label>
            <label class="toggle-chip">
              <input type="checkbox" id="fcKanjiOnlyChk" ${ui.fcKanjiOnly ? 'checked' : ''} />
              <span>漢 Luyện Chữ Hán</span>
            </label>
          </div>
          <span class="muted">Đã thuộc: <strong>${masteredCount}/${lesson.vocab.length}</strong></span>
        </div>

        <div class="flashcard-stage">
          <div class="flashcard-counter">Thẻ ${ui.fcIndex + 1} / ${pool.length} — Bấm vào thẻ (hoặc phím Space) để lật</div>
          <div class="flashcard-wrap ${ui.fcFlipped ? 'flipped' : ''}" id="flashcardBox">
            <div class="flashcard-inner">
              <div class="flashcard-face flashcard-front">
                ${ui.fcKanjiOnly && card.kanji ? `
                  <div class="vt-kanji-hero">${escapeHtml(card.kanji)}</div>
                  <div class="fc-hint">👆 Đoán cách đọc &amp; nghĩa, bấm thẻ để lật</div>
                ` : `
                  <div class="fc-kana">${escapeHtml(card.kana)}</div>
                  ${card.kanji ? `<div class="fc-kanji kanji-text">${escapeHtml(card.kanji)}${card.hv ? ` <span class="hv-tag">${escapeHtml(card.hv)}</span>` : ''}</div>` : ''}
                  <div class="fc-romaji romaji-text">${escapeHtml(card.ro)}</div>
                  <div class="fc-hint">👆 Bấm để xem nghĩa tiếng Việt</div>
                `}
              </div>
              <div class="flashcard-face flashcard-back">
                <div class="fc-meaning">${escapeHtml(card.vi)}</div>
                <div class="fc-kana" style="font-size:22px">${escapeHtml(card.kana)}</div>
                ${card.kanji ? `<div class="fc-kanji">${escapeHtml(card.kanji)}${card.hv ? ` <span class="hv-tag">${escapeHtml(card.hv)}</span>` : ''}</div>` : ''}
                <div class="fc-romaji romaji-text">${escapeHtml(card.ro)}</div>
              </div>
            </div>
          </div>

          <div class="flashcard-controls">
            <button class="btn btn-outline" id="fcPrevBtn">← Trước</button>
            <button class="btn btn-soft" data-speak="${escapeHtml(card.kana)}">🔊 Nghe đọc</button>
            <button class="btn ${isMastered ? 'btn-success' : 'btn-outline'}" data-toggle-master="${escapeHtml(card.kana)}">
              ${isMastered ? '✓ Đã thuộc' : '☆ Đánh dấu thuộc'}
            </button>
            <button class="btn btn-primary" id="fcNextBtn">Tiếp →</button>
          </div>
        </div>
      `;
    }

    // List mode
    const q = ui.vocabSearch.trim().toLowerCase();
    const filtered = lesson.vocab.filter(v =>
      !q ||
      v.kana.toLowerCase().includes(q) ||
      v.vi.toLowerCase().includes(q) ||
      v.ro.toLowerCase().includes(q) ||
      (v.kanji && v.kanji.includes(q)) ||
      (v.hv && v.hv.toLowerCase().includes(q))
    );

    return `
      <div class="vocab-toolbar">
        <div class="flex-row">
          <button class="btn btn-primary btn-sm" data-vocab-mode="list">📋 Danh sách</button>
          <button class="btn btn-outline btn-sm" data-vocab-mode="flashcard">🃏 Thẻ Flashcard 3D</button>
          <button class="btn btn-soft btn-sm" data-quick-match-lesson="${lesson.id}">🧩 Ghép thẻ Quizlet</button>
          <button class="btn btn-soft btn-sm" id="playAllVocabBtn">▶ Nghe đọc cả bài</button>
          <button class="btn btn-accent btn-sm" data-quick-vt-lesson="${lesson.id}">📝 Kiểm tra từ vựng Bài ${lesson.id}</button>
        </div>
        <div class="flex-row">
          <input type="text" class="search-input" id="vocabSearchInput" placeholder="Tìm từ tiếng Nhật / Hán-Việt / Việt..." value="${escapeHtml(ui.vocabSearch)}" />
          <span class="muted"><strong>${masteredCount}/${lesson.vocab.length}</strong> đã thuộc</span>
        </div>
      </div>

      <div class="vocab-grid">
        ${filtered.map(v => {
          const isM = Boolean(state.masteredVocab[vocabKey(lesson.id, v.kana)]);
          const catBadge = v.cat === 'kaiwa'
            ? '<span class="cat-badge kaiwa">Hội thoại</span>'
            : v.cat === 'extra'
            ? '<span class="cat-badge extra">Tham khảo</span>'
            : '';
          return `
            <div class="vocab-card ${isM ? 'mastered' : ''}">
              <div class="vocab-top">
                <div>
                  <span class="vocab-kana">${escapeHtml(v.kana)}</span>
                  ${v.kanji ? `<span class="vocab-kanji kanji-text">[${escapeHtml(v.kanji)}]</span>` : ''}
                  ${v.hv ? `<span class="hv-tag kanji-text">${escapeHtml(v.hv)}</span>` : ''}
                  <div class="vocab-romaji romaji-text">${escapeHtml(v.ro)}</div>
                </div>
                <div class="vocab-actions">
                  <button class="speak-btn" data-speak="${escapeHtml(v.kana)}" title="Nghe phát âm">🔊</button>
                </div>
              </div>
              <div class="vocab-meaning">${escapeHtml(v.vi)}</div>
              <div class="flex-row" style="justify-content:space-between;margin-top:4px">
                <button class="master-btn ${isM ? 'on' : ''}" data-toggle-master="${escapeHtml(v.kana)}">
                  ${isM ? '✓ Đã thuộc' : '+ Chưa thuộc'}
                </button>
                ${catBadge}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderLessonGrammar(lesson) {
    const bunkeiHtml = (lesson.bunkei && lesson.bunkei.length) ? `
      <section class="card bunkei-box mb-12">
        <div class="section-header" style="margin-bottom:10px">
          <h3 class="section-title" style="font-size:16px">📌 Mẫu câu trọng tâm (文型 — Bunkei)</h3>
          <span class="cat-badge extra">Bản dịch &amp; Giải thích Ngữ pháp Sơ cấp I</span>
        </div>
        <div class="example-list">
          ${lesson.bunkei.map((b, idx) => `
            <div class="example-row">
              <div>
                <div class="example-jp"><strong style="color:var(--accent)">${idx + 1}.</strong> ${escapeHtml(b.jp)}</div>
                <div class="example-romaji romaji-text">${escapeHtml(b.ro)}</div>
                <div class="example-vi">${escapeHtml(b.vi)}</div>
              </div>
              <div class="flex-row" style="gap:6px">
                <button class="speak-btn" data-speak="${escapeHtml(b.jp)}" title="Nghe mẫu câu">🔊</button>
                <button class="speak-btn" data-speak="${escapeHtml(b.jp)}" data-rate="0.65" title="Nghe chậm">🐢</button>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    ` : '';

    return `
      ${bunkeiHtml}
      <div class="grammar-list">
        ${lesson.grammar.map((g, i) => `
          <article class="grammar-card">
            <div class="grammar-pattern">${i + 1}. ${escapeHtml(g.pattern)}</div>
            <div class="grammar-meaning">👉 ${escapeHtml(g.meaning)}</div>
            <p class="grammar-explain">${escapeHtml(g.explain).replace(/\n/g, '<br>')}</p>
            ${g.note ? `<div class="grammar-note"><strong>💡 Lưu ý (Chú thích trong sách):</strong> ${escapeHtml(g.note)}</div>` : ''}
            <div class="example-list">
              ${g.examples.map(ex => `
                <div class="example-row">
                  <div>
                    <div class="example-jp">${escapeHtml(ex.jp)}</div>
                    <div class="example-romaji romaji-text">${escapeHtml(ex.ro)}</div>
                    <div class="example-vi">${escapeHtml(ex.vi)}</div>
                  </div>
                  <div class="flex-row" style="gap:6px">
                    <button class="speak-btn" data-speak="${escapeHtml(ex.jp)}" title="Nghe tốc độ chuẩn">🔊</button>
                    <button class="speak-btn" data-speak="${escapeHtml(ex.jp)}" data-rate="0.65" title="Nghe chậm 0.65x">🐢</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </article>
        `).join('')}
      </div>
    `;
  }

  function renderLessonDialogue(lesson) {
    return `
      <div class="dialogue-controls card mb-12">
        <div class="flex-row">
          <button class="btn btn-primary" id="playDialogueBtn">▶ Nghe toàn bộ hội thoại</button>
          <button class="btn btn-outline" id="stopSpeechBtn">⏹ Dừng</button>
        </div>
        <label class="toggle-chip">
          <input type="checkbox" id="toggleDialogueVi" ${ui.hideDialogueVi ? 'checked' : ''} />
          <span>Ẩn dịch tiếng Việt (tự luyện hiểu)</span>
        </label>
      </div>

      <div class="dialogue-box" id="dialogueList">
        ${lesson.dialogue.map((line, idx) => `
          <div class="dialogue-line ${idx % 2 === 1 ? 'alt' : ''}" data-dialogue-idx="${idx}">
            <div class="speaker-badge jp">${escapeHtml(line.speaker)}</div>
            <div class="dialogue-text">
              <div class="example-jp">${escapeHtml(line.jp)}</div>
              <div class="example-romaji romaji-text">${escapeHtml(line.ro)}</div>
              ${ui.hideDialogueVi ? '' : `<div class="example-vi mt-12" style="margin-top:4px">${escapeHtml(line.vi)}</div>`}
            </div>
            <div class="flex-row" style="gap:6px">
              <button class="speak-btn" data-speak="${escapeHtml(line.jp)}" title="Nghe câu này">🔊</button>
              <button class="speak-btn" data-speak="${escapeHtml(line.jp)}" data-rate="0.65" title="Nghe chậm">🐢</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ==================== EXERCISES ====================
  function createVocabMcqs(lesson, count = 6) {
    const pool = shuffle(lesson.vocab).slice(0, Math.min(count, lesson.vocab.length));
    return pool.map(v => {
      const others = shuffle(lesson.vocab.filter(x => x.kana !== v.kana)).slice(0, 3);
      const allOpts = shuffle([v, ...others]);
      return {
        type: 'mcq',
        prompt: `Từ 「${v.kana}${v.kanji ? ` (${v.kanji})` : ''}」 có nghĩa là gì?`,
        jp: v.kana,
        speak: v.kana,
        options: allOpts.map(o => o.vi),
        answer: allOpts.findIndex(o => o.kana === v.kana),
        explain: `${v.kana} (${v.ro}) = ${v.vi}.`
      };
    });
  }

  function initLessonExercises(lesson, mode = 'grammar') {
    let questions = [];
    if (mode === 'vocab') {
      questions = createVocabMcqs(lesson, 10);
    } else {
      questions = (lesson.exercises || []).map(q => {
        if (q.type === 'order') {
          return Object.assign({}, q, { shuffledTiles: shuffle(q.tiles), pickedIndices: [] });
        }
        return Object.assign({}, q);
      });
    }
    ui.exerciseSession = {
      lessonId: lesson.id,
      mode,
      questions,
      idx: 0,
      score: 0,
      answered: false,
      isCorrect: false,
      chosenValue: null
    };
  }

  function renderLessonExercise(lesson) {
    if (!ui.exerciseSession || ui.exerciseSession.lessonId !== lesson.id) {
      initLessonExercises(lesson, 'grammar');
    }
    const ses = ui.exerciseSession;
    const modeHeader = `
      <div class="vocab-toolbar">
        <div class="flex-row">
          <button class="btn btn-sm ${ses.mode === 'grammar' ? 'btn-primary' : 'btn-outline'}" data-ex-mode="grammar">📖 Bài tập Ngữ pháp &amp; Sắp xếp câu</button>
          <button class="btn btn-sm ${ses.mode === 'vocab' ? 'btn-primary' : 'btn-outline'}" data-ex-mode="vocab">⚡ Luyện Từ vựng ngẫu nhiên (10 câu)</button>
        </div>
        <span class="muted">Điểm hiện tại: <strong>${ses.score}/${ses.questions.length}</strong></span>
      </div>
    `;

    if (ses.idx >= ses.questions.length) {
      const pct = Math.round((ses.score / Math.max(1, ses.questions.length)) * 100);
      return `
        ${modeHeader}
        <div class="exercise-box" style="text-align:center;padding:34px">
          <div style="font-size:44px;margin-bottom:8px">${pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '💪'}</div>
          <h2>Hoàn thành bài tập Bài ${lesson.id}!</h2>
          <p style="font-size:20px;font-weight:800;color:var(--primary);margin:10px 0">Kết quả: ${ses.score} / ${ses.questions.length} (${pct}%)</p>
          <p class="muted">${pct >= 80 ? 'Tuyệt vời! Bạn nắm rất chắc kiến thức bài này.' : 'Hãy xem lại phần ngữ pháp và làm lại thêm một lượt nhé!'}</p>
          <div class="flex-row mt-16" style="justify-content:center">
            <button class="btn btn-primary" data-ex-mode="${ses.mode}">🔄 Làm lại bộ này</button>
            <button class="btn btn-accent" data-ex-mode="${ses.mode === 'grammar' ? 'vocab' : 'grammar'}">Chuyển bộ bài tập khác</button>
          </div>
        </div>
      `;
    }

    const q = ses.questions[ses.idx];
    let qBody = '';

    if (q.type === 'mcq') {
      qBody = `
        <span class="q-type-tag">Trắc nghiệm</span>
        <div class="q-prompt">${escapeHtml(q.prompt)}</div>
        ${q.jp ? `<div class="flex-row"><span class="q-prompt-jp">${escapeHtml(q.jp)}</span>${q.speak ? `<button class="speak-btn" data-speak="${escapeHtml(q.speak)}">🔊</button>` : ''}</div>` : ''}
        <div class="options-grid">
          ${q.options.map((opt, oi) => {
            let cls = '';
            if (ses.answered) {
              if (oi === q.answer) cls = 'correct';
              else if (oi === ses.chosenValue) cls = 'wrong';
            }
            return `<button class="option-btn ${cls}" data-ex-mcq="${oi}" ${ses.answered ? 'disabled' : ''}>${escapeHtml(opt)}</button>`;
          }).join('')}
        </div>
      `;
    } else if (q.type === 'fill') {
      qBody = `
        <span class="q-type-tag">Điền trợ từ / Thể từ</span>
        <div class="q-prompt">${escapeHtml(q.prompt)}</div>
        <div class="q-prompt-jp" style="margin-top:10px">
          ${escapeHtml(q.before)}
          <span style="display:inline-block;min-width:60px;text-align:center;border-bottom:3px solid var(--accent);padding:0 8px;color:var(--accent)">
            ${ses.answered ? escapeHtml(q.answer) : '＿＿'}
          </span>
          ${escapeHtml(q.after)}
        </div>
        <div class="options-grid">
          ${q.options.map(opt => {
            let cls = '';
            if (ses.answered) {
              if (opt === q.answer) cls = 'correct';
              else if (opt === ses.chosenValue) cls = 'wrong';
            }
            return `<button class="option-btn ${cls}" style="text-align:center;font-size:18px" data-ex-fill="${escapeHtml(opt)}" ${ses.answered ? 'disabled' : ''}>${escapeHtml(opt)}</button>`;
          }).join('')}
        </div>
      `;
    } else if (q.type === 'order') {
      const picked = q.pickedIndices.map(i => q.shuffledTiles[i]);
      qBody = `
        <span class="q-type-tag">Sắp xếp câu tiếng Nhật</span>
        <div class="q-prompt">${escapeHtml(q.prompt)}</div>
        <div class="tile-dropzone">
          ${picked.length === 0
            ? '<span class="muted">Bấm các mảnh từ bên dưới để ghép thành câu đúng...</span>'
            : q.pickedIndices.map((tileIdx, pos) => `<button class="word-tile selected" data-order-remove="${pos}" ${ses.answered ? 'disabled' : ''}>${escapeHtml(q.shuffledTiles[tileIdx])}</button>`).join('')
          }
        </div>
        <div class="tile-bank">
          ${q.shuffledTiles.map((tile, ti) => {
            const used = q.pickedIndices.includes(ti);
            return `<button class="word-tile" style="${used ? 'opacity:0.35' : ''}" data-order-pick="${ti}" ${used || ses.answered ? 'disabled' : ''}>${escapeHtml(tile)}</button>`;
          }).join('')}
        </div>
        ${!ses.answered ? `
          <div class="flex-row">
            <button class="btn btn-primary" id="checkOrderBtn" ${picked.length !== q.shuffledTiles.length ? 'disabled' : ''}>Kiểm tra đáp án</button>
            <button class="btn btn-outline btn-sm" id="clearOrderBtn">Xóa ghép lại</button>
          </div>
        ` : ''}
      `;
    }

    return `
      ${modeHeader}
      <div class="exercise-box">
        <div class="exercise-progress">
          <span>Câu ${ses.idx + 1} / ${ses.questions.length}</span>
          <span>Bài ${lesson.id}</span>
        </div>
        ${qBody}
        ${ses.answered ? `
          <div class="feedback-banner ${ses.isCorrect ? 'ok' : 'bad'}">
            <strong>${ses.isCorrect ? '✅ Chính xác!' : '❌ Chưa đúng!'}</strong>
            ${q.type === 'order' ? `<div class="jp mt-12" style="margin-top:4px;font-weight:700">Đáp án chuẩn: ${escapeHtml(q.answer)} <button class="speak-btn" style="display:inline-grid;margin-left:6px" data-speak="${escapeHtml(q.answer)}">🔊</button></div>` : ''}
            <div style="margin-top:4px">${escapeHtml(q.explain)}</div>
          </div>
          <div class="mt-16">
            <button class="btn btn-primary" id="nextExBtn">${ses.idx + 1 < ses.questions.length ? 'Câu tiếp theo →' : 'Xem kết quả'}</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  // ==================== LISTENING LAB ====================
  function initListeningSession(lesson) {
    // Combine curated listening questions + auto-generated audio vocab comprehension
    const items = (lesson.listening || []).map(x => Object.assign({ kind: 'quiz' }, x));
    // Add 2 extra vocab listening questions from lesson vocab
    const extraVocab = shuffle(lesson.vocab).slice(0, 2);
    extraVocab.forEach(v => {
      const distractors = shuffle(lesson.vocab.filter(x => x.kana !== v.kana)).slice(0, 3);
      const opts = shuffle([v, ...distractors]);
      items.push({
        kind: 'quiz',
        audio: v.kana,
        ro: v.ro,
        question: 'Nghe từ vựng và chọn nghĩa tiếng Việt đúng:',
        options: opts.map(o => o.vi),
        answer: opts.findIndex(o => o.kana === v.kana),
        vi: `${v.kana} = ${v.vi}`
      });
    });
    ui.listeningSession = {
      lessonId: lesson.id,
      items,
      idx: 0,
      score: 0,
      chosen: null,
      showScript: false
    };
  }

  function renderLessonListening(lesson) {
    if (!ui.listeningSession || ui.listeningSession.lessonId !== lesson.id) {
      initListeningSession(lesson);
    }
    const ses = ui.listeningSession;
    const localMp3Block = (lesson.localAudio && lesson.localAudio.length)
      ? `
        <div class="mp3-player-card">
          <div class="section-header" style="margin-bottom:6px">
            <strong>🎧 File MP3 Mondai có sẵn trong máy của bạn (Bài ${lesson.id})</strong>
            <button class="btn btn-soft btn-sm" data-go-view="mp3">Mở Phòng Nghe nâng cao (lặp A-B)</button>
          </div>
          ${lesson.localAudio.map(f => `
            <div style="margin-top:10px">
              <div style="font-size:13px;font-weight:600">${escapeHtml(f.title)}</div>
              <audio controls preload="none" src="${encodeURI(f.src)}"></audio>
            </div>
          `).join('')}
        </div>
      ` : '';

    if (ses.idx >= ses.items.length) {
      return `
        ${localMp3Block}
        <div class="listen-stage" style="text-align:center">
          <h2>🎧 Hoàn thành bài Luyện nghe Bài ${lesson.id}!</h2>
          <p style="font-size:20px;font-weight:800;color:var(--primary);margin:10px 0">Đúng ${ses.score} / ${ses.items.length} câu</p>
          <button class="btn btn-primary mt-12" id="restartListenBtn">🔄 Nghe luyện lại</button>
        </div>
      `;
    }

    const item = ses.items[ses.idx];
    return `
      ${localMp3Block}
      <div class="listen-stage">
        <div class="exercise-progress">
          <span>Bài nghe ${ses.idx + 1} / ${ses.items.length}</span>
          <span>Đúng: ${ses.score}</span>
        </div>

        <div class="audio-hero">
          <button class="big-play-btn" data-speak="${escapeHtml(item.audio)}" title="Nghe tốc độ bình thường">▶</button>
          <div style="flex:1">
            <div style="font-weight:700;font-size:15px">Bấm nút phát để nghe câu tiếng Nhật</div>
            <div class="muted">Bạn có thể nghe lại nhiều lần hoặc nghe chậm 0.65x</div>
            <div class="flex-row mt-12" style="margin-top:8px">
              <button class="btn btn-outline btn-sm" data-speak="${escapeHtml(item.audio)}" data-rate="0.65">🐢 Nghe chậm (0.65x)</button>
              <button class="btn btn-outline btn-sm" id="toggleListenScriptBtn">${ses.showScript ? '🙈 Ẩn kịch bản' : '👁️ Xem kịch bản (Script)'}</button>
            </div>
          </div>
        </div>

        ${ses.showScript || ses.chosen !== null ? `
          <div class="card mb-12" style="background:var(--surface-alt)">
            <div class="example-jp">${escapeHtml(item.audio)}</div>
            <div class="example-romaji romaji-text">${escapeHtml(item.ro)}</div>
            ${ses.chosen !== null ? `<div class="example-vi" style="margin-top:4px">👉 ${escapeHtml(item.vi)}</div>` : ''}
          </div>
        ` : ''}

        <div class="q-prompt">${escapeHtml(item.question)}</div>
        <div class="options-grid">
          ${item.options.map((opt, oi) => {
            let cls = '';
            if (ses.chosen !== null) {
              if (oi === item.answer) cls = 'correct';
              else if (oi === ses.chosen) cls = 'wrong';
            }
            return `<button class="option-btn ${cls}" data-listen-answer="${oi}" ${ses.chosen !== null ? 'disabled' : ''}>${escapeHtml(opt)}</button>`;
          }).join('')}
        </div>

        ${ses.chosen !== null ? `
          <div class="mt-16">
            <button class="btn btn-primary" id="nextListenBtn">${ses.idx + 1 < ses.items.length ? 'Câu nghe tiếp theo →' : 'Xem kết quả'}</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  // ==================== SPEAKING COACH ====================
  function renderLessonSpeaking(lesson) {
    const prompts = lesson.speaking || [];
    if (prompts.length === 0) return '<div class="card">Chưa có câu luyện nói cho bài này.</div>';
    if (ui.speakingIndex >= prompts.length) ui.speakingIndex = 0;
    const p = prompts[ui.speakingIndex];
    const recSupported = window.SpeechEngine.isRecognitionSupported();

    let resultHtml = '';
    if (ui.speakingResult) {
      const r = ui.speakingResult;
      if (r.error) {
        resultHtml = `<div class="feedback-banner bad">${escapeHtml(r.error)}</div>`;
      } else {
        const cls = r.score >= 80 ? 'score-high' : r.score >= 55 ? 'score-mid' : 'score-low';
        const praise = r.score >= 85 ? 'Xuất sắc! Phát âm rất chuẩn tự nhiên 🎉'
          : r.score >= 60 ? 'Khá tốt! Hãy nghe lại giọng mẫu và thử nói rõ hơn chút nữa nhé 👍'
          : 'Cố lên! Hãy bấm 🐢 Nghe chậm từng cụm rồi đọc theo nhé 💪';
        resultHtml = `
          <div class="speak-result-box">
            <div class="flex-row" style="justify-content:space-between">
              <strong>Kết quả nhận diện tiếng Nhật của bạn:</strong>
              <span class="score-ring ${cls}">${r.score}% chính xác</span>
            </div>
            <div class="jp" style="font-size:20px;font-weight:700;margin:8px 0;color:var(--primary)">「${escapeHtml(r.spoken)}」</div>
            <div class="muted">${praise}</div>
          </div>
        `;
      }
    }

    return `
      <div class="speak-stage">
        <div class="exercise-progress">
          <span class="q-type-tag">${p.roleplay ? '🗣️ Hội thoại phản xạ (Role-play Q&A)' : '🎙️ Luyện phát âm câu mẫu'}</span>
          <span>Câu ${ui.speakingIndex + 1} / ${prompts.length}</span>
        </div>

        ${p.roleplay ? `
          <div class="card mb-12" style="background:var(--primary-soft);border-color:var(--primary)">
            <div style="font-size:12px;font-weight:700;color:var(--primary);margin-bottom:4px">🤖 NGƯỜI BẢN XỨ HỎI BẠN:</div>
            <div class="flex-row" style="justify-content:space-between">
              <div>
                <div class="example-jp" style="font-size:20px">${escapeHtml(p.aiJp)}</div>
                <div class="example-romaji romaji-text">${escapeHtml(p.aiRo)}</div>
                <div class="example-vi">${escapeHtml(p.aiVi)}</div>
              </div>
              <button class="big-play-btn" style="width:46px;height:46px;font-size:18px" data-speak="${escapeHtml(p.aiJp)}" title="Nghe câu hỏi">🔊</button>
            </div>
            <div class="muted mt-12" style="margin-top:8px">💡 ${escapeHtml(p.hintVi)}</div>
          </div>
        ` : ''}

        <div class="speak-target-card">
          <div style="font-size:12px;font-weight:700;color:var(--text-muted);margin-bottom:6px">${p.roleplay ? 'CÂU TRẢ LỜI MẪU ĐỂ BẠN ĐỌC THEO:' : 'CÂU TIẾNG NHẬT MẪU:'}</div>
          <div class="speak-target-jp">${escapeHtml(p.jp)}</div>
          <div class="example-romaji romaji-text" style="font-size:14px">${escapeHtml(p.ro)}</div>
          <div class="example-vi" style="font-size:15px;margin-top:6px">${escapeHtml(p.vi)}</div>
          <div class="flex-row mt-16" style="justify-content:center">
            <button class="btn btn-soft btn-sm" data-speak="${escapeHtml(p.jp)}">🔊 Nghe giọng mẫu</button>
            <button class="btn btn-outline btn-sm" data-speak="${escapeHtml(p.jp)}" data-rate="0.68">🐢 Nghe chậm (0.68x)</button>
          </div>
        </div>

        <div style="text-align:center;margin:20px 0">
          <button class="mic-btn ${ui.isRecordingRec ? 'recording' : ''}" id="startSpeakRecBtn" title="Bấm để nói tiếng Nhật">
            ${ui.isRecordingRec ? '⏹' : '🎙️'}
          </button>
          <div style="font-weight:700;margin-top:10px" id="speakStatusText">
            ${ui.isRecordingRec ? '🔴 Đang lắng nghe tiếng Nhật... Hãy nói vào Micro!' : 'Bấm Micro và đọc to câu tiếng Nhật phía trên'}
          </div>
          ${!recSupported ? '<div class="muted mt-12">⚠️ Trình duyệt hiện tại không có Web Speech Recognition (khuyên dùng Chrome / Edge). Bạn vẫn có thể dùng nút Ghi âm tự nghe bên dưới!</div>' : ''}
        </div>

        ${resultHtml}

        <div class="card mt-16" style="background:var(--surface-alt)">
          <div class="flex-row" style="justify-content:space-between">
            <div>
              <strong>🎧 Tự ghi âm &amp; So sánh với giọng mẫu</strong>
              <div class="muted" style="font-size:12.5px">Ghi âm lại giọng nói của bạn rồi nghe đối chiếu trực tiếp (hoạt động cả khi không có mạng).</div>
            </div>
            <button class="btn ${ui.isRecordingSelf ? 'btn-accent' : 'btn-outline'} btn-sm" id="toggleSelfRecordBtn">
              ${ui.isRecordingSelf ? '⏹ Dừng ghi âm' : '⏺ Ghi âm giọng tôi'}
            </button>
          </div>
          ${ui.selfAudioUrl ? `<audio controls src="${ui.selfAudioUrl}" style="width:100%;margin-top:10px"></audio>` : ''}
        </div>

        <div class="flex-row mt-20" style="justify-content:space-between">
          <button class="btn btn-outline" id="prevSpeakBtn" ${ui.speakingIndex <= 0 ? 'disabled' : ''}>← Câu trước</button>
          <button class="btn btn-primary" id="nextSpeakBtn" ${ui.speakingIndex >= prompts.length - 1 ? 'disabled' : ''}>Câu tiếp theo →</button>
        </div>
      </div>
    `;
  }

  // ==================== REVIEW / MOCK JLPT N5 ====================
  function buildReviewSession(fromId, toId, count) {
    const selected = LESSONS.filter(l => l.id >= fromId && l.id <= toId);
    const pool = [];
    selected.forEach(l => {
      (l.exercises || []).forEach(ex => {
        if (ex.type === 'mcq') {
          pool.push(Object.assign({ lessonId: l.id, kind: 'Ngữ pháp' }, ex));
        } else if (ex.type === 'fill') {
          pool.push({
            lessonId: l.id,
            kind: 'Trợ từ / Chia thể',
            prompt: `${ex.prompt} — 「${ex.before} ( ＿＿ ) ${ex.after}」`,
            options: ex.options,
            answer: ex.options.indexOf(ex.answer),
            explain: ex.explain
          });
        }
      });
      (l.listening || []).forEach(li => {
        pool.push({
          lessonId: l.id,
          kind: 'Nghe hiểu',
          prompt: li.question,
          audio: li.audio,
          options: li.options,
          answer: li.answer,
          explain: `${li.audio} (${li.vi})`
        });
      });
      // Add vocab questions
      const sampleV = shuffle(l.vocab).slice(0, 2);
      sampleV.forEach(v => {
        const others = shuffle(l.vocab.filter(x => x.kana !== v.kana)).slice(0, 3);
        const opts = shuffle([v, ...others]);
        pool.push({
          lessonId: l.id,
          kind: 'Từ vựng',
          prompt: `Chọn nghĩa đúng của 「${v.kana}${v.kanji ? ` / ${v.kanji}` : ''}」:`,
          audio: v.kana,
          options: opts.map(o => o.vi),
          answer: opts.findIndex(o => o.kana === v.kana),
          explain: `${v.kana} (${v.ro}) = ${v.vi}`
        });
      });
    });

    ui.reviewSession = {
      fromId,
      toId,
      questions: shuffle(pool).slice(0, count),
      idx: 0,
      score: 0,
      chosen: null,
      mistakes: []
    };
  }

  function renderReview() {
    setTopbarTitle('Ôn tập tổng hợp & Thi thử JLPT N5');
    if (!ui.reviewSession) {
      return `
        <div class="card" style="max-width:720px;margin:0 auto">
          <h2 class="section-title mb-12">🎯 Tạo đề ôn tập tổng hợp Minna no Nihongo N5</h2>
          <p class="muted mb-12">Hệ thống sẽ trộn câu hỏi Từ vựng, Ngữ pháp, Trợ từ và Nghe hiểu trong phạm vi bài bạn chọn.</p>
          <div class="flex-row mt-16">
            <div>
              <label class="muted" style="display:block;margin-bottom:4px">Từ bài</label>
              <select id="revFrom" class="search-input" style="min-width:120px">
                ${LESSONS.map(l => `<option value="${l.id}">Bài ${l.id}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="muted" style="display:block;margin-bottom:4px">Đến bài</label>
              <select id="revTo" class="search-input" style="min-width:120px">
                ${LESSONS.map(l => `<option value="${l.id}" ${l.id === 5 ? 'selected' : ''}>Bài ${l.id}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="muted" style="display:block;margin-bottom:4px">Số câu hỏi</label>
              <select id="revCount" class="search-input" style="min-width:120px">
                <option value="10">10 câu (Nhanh)</option>
                <option value="20" selected>20 câu (Chuẩn)</option>
                <option value="30">30 câu (Thi thử N5)</option>
              </select>
            </div>
          </div>
          <div class="flex-row mt-20">
            <button class="btn btn-primary" id="startReviewBtn">🚀 Bắt đầu làm đề</button>
            <button class="btn btn-soft" data-quick-review="1,5,15">Bài 1–5 (15 câu)</button>
            <button class="btn btn-soft" data-quick-review="1,12,20">Bài 1–12 (20 câu)</button>
            <button class="btn btn-accent" data-quick-review="1,25,30">Full N5 Bài 1–25 (30 câu)</button>
          </div>
        </div>
      `;
    }

    const rev = ui.reviewSession;
    if (rev.idx >= rev.questions.length) {
      const pct = Math.round((rev.score / Math.max(1, rev.questions.length)) * 100);
      return `
        <div class="card" style="max-width:760px;margin:0 auto">
          <div style="text-align:center;padding:12px 0">
            <div style="font-size:48px">${pct >= 80 ? '🏆' : pct >= 60 ? '🌸' : '📘'}</div>
            <h2>Kết quả Đề ôn tập (Bài ${rev.fromId} – Bài ${rev.toId})</h2>
            <div style="font-size:28px;font-weight:800;color:var(--primary);margin:10px 0">${rev.score} / ${rev.questions.length} (${pct}%)</div>
            <p class="muted">${pct >= 80 ? 'Đạt chuẩn JLPT N5! Phong độ quá đỉnh!' : 'Hãy xem lại các câu làm sai bên dưới để nhớ lâu hơn nhé.'}</p>
            <div class="flex-row mt-16" style="justify-content:center">
              <button class="btn btn-primary" id="resetReviewSetupBtn">Tạo đề mới</button>
              <button class="btn btn-outline" data-quick-review="${rev.fromId},${rev.toId},${rev.questions.length}">Làm lại phạm vi này</button>
            </div>
          </div>
          ${rev.mistakes.length > 0 ? `
            <h3 class="section-title mt-20 mb-12">📌 Các câu cần ôn lại (${rev.mistakes.length})</h3>
            <div class="grammar-list">
              ${rev.mistakes.map(m => `
                <div class="card" style="background:var(--accent-soft);border-color:var(--accent)">
                  <div style="font-size:12px;font-weight:700;color:var(--accent)">Bài ${m.lessonId} • ${escapeHtml(m.kind)}</div>
                  <div style="font-weight:700;margin:4px 0">${escapeHtml(m.prompt)}</div>
                  <div>Đáp án đúng: <strong>${escapeHtml(m.options[m.answer])}</strong></div>
                  <div class="muted" style="margin-top:4px">${escapeHtml(m.explain)}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }

    const q = rev.questions[rev.idx];
    return `
      <div class="exercise-box" style="max-width:760px;margin:0 auto">
        <div class="exercise-progress">
          <span class="q-type-tag">Bài ${q.lessonId} • ${escapeHtml(q.kind)}</span>
          <span>Câu ${rev.idx + 1} / ${rev.questions.length} • Đúng: ${rev.score}</span>
        </div>
        ${q.audio ? `
          <div class="flex-row mt-12">
            <button class="btn btn-soft btn-sm" data-speak="${escapeHtml(q.audio)}">🔊 Nghe câu hỏi</button>
            <button class="btn btn-outline btn-sm" data-speak="${escapeHtml(q.audio)}" data-rate="0.65">🐢 Nghe chậm</button>
          </div>
        ` : ''}
        <div class="q-prompt mt-12">${escapeHtml(q.prompt)}</div>
        <div class="options-grid">
          ${q.options.map((opt, oi) => {
            let cls = '';
            if (rev.chosen !== null) {
              if (oi === q.answer) cls = 'correct';
              else if (oi === rev.chosen) cls = 'wrong';
            }
            return `<button class="option-btn ${cls}" data-rev-answer="${oi}" ${rev.chosen !== null ? 'disabled' : ''}>${escapeHtml(opt)}</button>`;
          }).join('')}
        </div>
        ${rev.chosen !== null ? `
          <div class="feedback-banner ${rev.chosen === q.answer ? 'ok' : 'bad'}">
            <strong>${rev.chosen === q.answer ? '✅ Chính xác!' : '❌ Chưa đúng!'}</strong>
            <div style="margin-top:4px">${escapeHtml(q.explain)}</div>
          </div>
          <div class="flex-row mt-16" style="justify-content:space-between">
            <button class="btn btn-outline btn-sm" id="resetReviewSetupBtn">Thoát đề</button>
            <button class="btn btn-primary" id="nextRevBtn">${rev.idx + 1 < rev.questions.length ? 'Câu tiếp theo →' : 'Xem kết quả'}</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  // ==================== CHEATSHEET ====================
  function renderCheatsheet() {
    setTopbarTitle('Bảng tổng hợp Chia thể Động từ, Tính từ & Trợ từ N5');
    const CS = window.MINNA_CHEATSHEET;
    return `
      <div class="grammar-list">
        <section class="card">
          <h2 class="section-title">1. Bảng 12 Trợ từ cốt lõi của JLPT N5</h2>
          <div class="ref-table-wrap">
            <table class="ref-table">
              <thead><tr><th>Trợ từ</th><th>Chức năng chính</th><th>Ví dụ (bấm 🔊 để nghe)</th></tr></thead>
              <tbody>
                ${CS.particles.map(item => `
                  <tr>
                    <td class="jp" style="font-weight:700;color:var(--accent);white-space:nowrap">${escapeHtml(item.p)}</td>
                    <td>${escapeHtml(item.role)}</td>
                    <td>
                      <div class="flex-row" style="justify-content:space-between">
                        <div>
                          <div class="jp" style="font-weight:600">${escapeHtml(item.ex)}</div>
                          <div class="muted" style="font-size:12.5px">${escapeHtml(item.vi)}</div>
                        </div>
                        <button class="speak-btn" data-speak="${escapeHtml(item.ex)}">🔊</button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <section class="card">
          <h2 class="section-title">2. Bảng chia 3 nhóm Động từ N5 (ます ・ て ・ ない ・ Từ điển ・ た)</h2>
          ${CS.verbs.map(g => `
            <h3 style="font-size:15px;margin-top:16px;color:var(--primary)">${escapeHtml(g.group)}</h3>
            <p class="muted" style="margin:4px 0 8px">${escapeHtml(g.rule)}</p>
            <div class="ref-table-wrap">
              <table class="ref-table jp">
                <thead><tr><th>Thể ます</th><th>Thể て (Bài 14)</th><th>Thể ない (Bài 17)</th><th>Thể từ điển (Bài 18)</th><th>Thể た (Bài 19)</th></tr></thead>
                <tbody>
                  ${g.rows.map(r => `<tr>${r.map(cell => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}
                </tbody>
              </table>
            </div>
          `).join('')}
        </section>

        <section class="card">
          <h2 class="section-title">3. Bảng chia Tính từ đuôi い, Tính từ đuôi な &amp; Danh từ</h2>
          <div class="ref-table-wrap">
            <table class="ref-table jp">
              <thead><tr><th>Loại từ</th><th>Hiện tại (+)</th><th>Phủ định (-)</th><th>Quá khứ (+)</th><th>Quá khứ (-)</th></tr></thead>
              <tbody>
                ${CS.adjectives.map(r => `<tr>${r.map(c => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <section class="card">
          <h2 class="section-title">4. Bảng đếm Thời gian, Ngày tháng &amp; Lượng từ hay nhầm</h2>
          <div class="ref-table-wrap">
            <table class="ref-table">
              <tbody>
                ${CS.timeCounters.map(t => `
                  <tr>
                    <th style="width:210px">${escapeHtml(t.cat)}</th>
                    <td class="jp">${escapeHtml(t.items)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;
  }

  // ==================== MP3 LAB ====================
  let abLoopState = { a: null, b: null, activeId: null };

  function renderMp3Lab() {
    setTopbarTitle('Phòng Luyện Nghe MP3 (Hỗ trợ lặp đoạn A–B)');
    const builtinTracks = [
      { id: 'b1m1', title: '第1課 問題 1 — Mondai 1 (Bài 1)', src: 'audio/b1-mondai1.mp3' },
      { id: 'b1m2', title: '第1課 問題 2 — Mondai 2 (Bài 1)', src: 'audio/b1-mondai2.mp3' }
    ];
    const allTracks = [...builtinTracks, ...ui.mp3CustomFiles];

    return `
      <div class="card mb-12">
        <h2 class="section-title mb-12">🎧 Tải thêm file MP3 giáo trình Minna no Nihongo</h2>
        <label class="dropzone-upload" style="display:block">
          <div style="font-size:28px;margin-bottom:6px">📂</div>
          <div style="font-weight:700">Bấm để chọn một hoặc nhiều file .mp3 / .wav từ máy tính</div>
          <div class="muted">Ví dụ: Mondai Bài 2, Bài 3, Choukai Tasuku... để luyện nghe chậm &amp; lặp đoạn A–B</div>
          <input type="file" id="mp3FileInput" accept="audio/*" multiple class="hidden" />
        </label>
      </div>

      ${allTracks.map(t => `
        <div class="mp3-player-card" data-mp3-card="${t.id}">
          <div style="font-weight:700;font-size:15px">${escapeHtml(t.title)}</div>
          <audio controls id="audio_${t.id}" src="${t.src}"></audio>
          <div class="mp3-controls-row">
            <button class="btn btn-outline btn-sm" data-mp3-seek="${t.id}" data-delta="-5">⏪ -5 giây</button>
            <button class="btn btn-outline btn-sm" data-mp3-seek="${t.id}" data-delta="5">⏩ +5 giây</button>
            <span class="muted">Tốc độ:</span>
            ${[0.65, 0.8, 1.0, 1.2].map(spd => `<button class="btn btn-soft btn-sm" data-mp3-rate="${t.id}" data-rate="${spd}">${spd}x</button>`).join('')}
            <button class="btn btn-outline btn-sm" data-mp3-set-a="${t.id}">Đặt điểm A</button>
            <button class="btn btn-outline btn-sm" data-mp3-set-b="${t.id}">Đặt điểm B (Lặp A→B)</button>
            <button class="btn btn-outline btn-sm" data-mp3-clear-ab="${t.id}">Tắt lặp</button>
            <span class="muted" id="abLabel_${t.id}"></span>
          </div>
        </div>
      `).join('')}
    `;
  }

  // ==================== VOCABULARY & KANJI TEST + FLASHCARD CENTER ====================
  const VT_MODES = [
    { id: 'jp2vi', label: '🇯🇵 Nhật → Việt', desc: 'Nhìn chữ Nhật (Kana/Chữ Hán), chọn nghĩa Việt' },
    { id: 'vi2jp', label: '🇻🇳 Việt → Nhật', desc: 'Nhìn nghĩa Việt, chọn từ tiếng Nhật đúng' },
    { id: 'listen', label: '🎧 Nghe → Chọn nghĩa', desc: 'Nghe phát âm tiếng Nhật (ẩn chữ), chọn nghĩa' },
    { id: 'type', label: '⌨️ Tự gõ (Kana/Romaji)', desc: 'Nhìn nghĩa Việt, tự gõ cách đọc tiếng Nhật' },
    { id: 'kanji2kana', label: '漢 Chữ Hán → Cách đọc', desc: 'Chuẩn JLPT N5: Nhìn Chữ Hán, chọn Kana đúng', kanjiOnly: true },
    { id: 'kanji2vi', label: '漢 Chữ Hán → Nghĩa Việt', desc: 'Nhìn Chữ Hán (ẩn Kana), chọn nghĩa tiếng Việt', kanjiOnly: true },
    { id: 'kana2kanji', label: 'あ Kana → Chọn Chữ Hán', desc: 'Chuẩn JLPT N5: Nhìn Kana & nghĩa, chọn Chữ Hán', kanjiOnly: true },
    { id: 'mix', label: '🔀 Trộn Từ vựng + Chữ Hán', desc: 'Trộn ngẫu nhiên Trắc nghiệm, Nghe, Tự gõ & Kanji' }
  ];

  const VT_FC_FRONTS = [
    { id: 'both', label: '📝 Kana + Chữ Hán', desc: 'Mặt trước hiện Kana & Kanji, lật xem nghĩa Việt' },
    { id: 'kanji', label: '漢 Chỉ hiện Chữ Hán', desc: 'Mặt trước chỉ hiện Chữ Hán lớn để luyện đọc Kanji!' },
    { id: 'vi', label: '🇻🇳 Chỉ hiện Nghĩa Việt', desc: 'Mặt trước hiện tiếng Việt, luyện nhớ ngược ra tiếng Nhật' }
  ];

  const VT_MATCH_TYPES = [
    { id: 'jp2vi', label: '🇯🇵 Từ Nhật ↔ Nghĩa Việt', desc: 'Ghép thẻ tiếng Nhật (Kana/Kanji) với nghĩa tiếng Việt' },
    { id: 'kanji2kana', label: '漢 Chữ Hán ↔ Cách đọc (Kana)', desc: 'Ghép Chữ Hán cỡ lớn với cách đọc Hiragana chuẩn', kanjiOnly: true },
    { id: 'kanji2vi', label: '漢 Chữ Hán ↔ Nghĩa Việt', desc: 'Ghép Chữ Hán (ẩn Kana) với nghĩa tiếng Việt tương ứng', kanjiOnly: true }
  ];

  let matchTimerInterval = null;
  function stopMatchTimer() {
    if (matchTimerInterval) {
      clearInterval(matchTimerInterval);
      matchTimerInterval = null;
    }
  }

  function getMatchElapsedSeconds(m) {
    if (!m) return 0;
    const end = m.finishedAt || Date.now();
    return Math.max(0, (end - m.startedAt) / 1000 + m.penaltySec);
  }

  function startMatchTimer() {
    stopMatchTimer();
    matchTimerInterval = setInterval(() => {
      if (!ui.vtMatch || ui.vtMatch.finished) {
        stopMatchTimer();
        return;
      }
      const el = document.getElementById('matchTimerDisplay');
      if (el) el.textContent = getMatchElapsedSeconds(ui.vtMatch).toFixed(1) + 's';
    }, 100);
  }

  function buildMatchGame(fixedItems = null) {
    stopMatchTimer();
    const cfg = ui.vtConfig;
    const isKanjiMatch = cfg.matchType === 'kanji2kana' || cfg.matchType === 'kanji2vi';
    const requireKanji = cfg.onlyKanji || isKanjiMatch;

    let pool = fixedItems || getSelectedVocabPool(cfg.selectedLessons, cfg.onlyUnmastered, requireKanji);
    // Deduplicate by kana & vi so matching pairs are never ambiguous
    const seenKana = new Set();
    const seenVi = new Set();
    const seenKanji = new Set();
    pool = pool.filter(v => {
      if (seenKana.has(v.kana) || seenVi.has(v.vi)) return false;
      if (isKanjiMatch && (!v.kanji || !v.kanji.trim() || seenKanji.has(v.kanji))) return false;
      seenKana.add(v.kana);
      seenVi.add(v.vi);
      if (v.kanji) seenKanji.add(v.kanji);
      return true;
    });

    if (pool.length < 3) {
      window.showToast('Cần ít nhất 3 từ phù hợp để chơi Ghép thẻ! Hãy chọn thêm bài hoặc bỏ bớt bộ lọc.');
      return false;
    }

    const pairCount = fixedItems ? pool.length : Math.min(cfg.matchPairs, pool.length);
    const chosenItems = fixedItems ? pool.slice() : shuffle(pool).slice(0, pairCount);

    const tiles = [];
    chosenItems.forEach((item, pairId) => {
      if (cfg.matchType === 'kanji2kana') {
        tiles.push({
          uid: `p${pairId}_a`, pairId, side: 'a', item,
          main: item.kanji, sub: item.hv ? `Hán-Việt: ${item.hv}` : '', style: 'kanji-big'
        });
        tiles.push({
          uid: `p${pairId}_b`, pairId, side: 'b', item,
          main: item.kana, sub: state.showRomaji ? item.ro : '', style: 'jp-big'
        });
      } else if (cfg.matchType === 'kanji2vi') {
        tiles.push({
          uid: `p${pairId}_a`, pairId, side: 'a', item,
          main: item.kanji, sub: '', style: 'kanji-big'
        });
        tiles.push({
          uid: `p${pairId}_b`, pairId, side: 'b', item,
          main: item.vi, sub: '', style: 'vi'
        });
      } else {
        tiles.push({
          uid: `p${pairId}_a`, pairId, side: 'a', item,
          main: item.kana,
          sub: item.kanji && state.showKanji ? `[${item.kanji}]${item.hv ? ' ' + item.hv : ''}` : (state.showRomaji ? item.ro : ''),
          style: 'jp-big'
        });
        tiles.push({
          uid: `p${pairId}_b`, pairId, side: 'b', item,
          main: item.vi, sub: '', style: 'vi'
        });
      }
    });

    ui.vtSession = null;
    ui.vtFlashcard = null;
    ui.vtMatch = {
      lessonLabel: getLessonSelectionLabel(cfg.selectedLessons),
      matchType: cfg.matchType,
      pairCount,
      items: chosenItems,
      tiles: shuffle(tiles),
      selectedUid: null,
      clearedPairs: {},
      locked: false,
      mistakes: 0,
      mismatchedItems: {},
      penaltySec: 0,
      startedAt: Date.now(),
      finishedAt: null,
      finished: false,
      isNewRecord: false
    };
    startMatchTimer();
    return true;
  }

  function handleMatchTileClick(uid) {
    const m = ui.vtMatch;
    if (!m || m.finished || m.locked) return;
    const tile = m.tiles.find(t => t.uid === uid);
    if (!tile || m.clearedPairs[tile.pairId]) return;

    // Clicking the same tile deselects it
    if (m.selectedUid === uid) {
      m.selectedUid = null;
      const el = document.querySelector(`[data-match-uid="${uid}"]`);
      if (el) el.classList.remove('selected');
      return;
    }

    // First tile selection
    if (!m.selectedUid) {
      m.selectedUid = uid;
      const el = document.querySelector(`[data-match-uid="${uid}"]`);
      if (el) el.classList.add('selected');
      return;
    }

    // Second tile selection -> check pair!
    const firstTile = m.tiles.find(t => t.uid === m.selectedUid);
    const el1 = document.querySelector(`[data-match-uid="${firstTile.uid}"]`);
    const el2 = document.querySelector(`[data-match-uid="${tile.uid}"]`);
    m.selectedUid = null;

    if (firstTile.pairId === tile.pairId && firstTile.side !== tile.side) {
      // Correct match!
      m.clearedPairs[tile.pairId] = true;
      state.quizStats.answered += 1;
      state.quizStats.correct += 1;
      saveState();

      if (ui.vtConfig.autoSpeak) window.SpeechEngine.speak(tile.item.kana);
      if (el1) { el1.classList.remove('selected'); el1.classList.add('matched-pop'); }
      if (el2) { el2.classList.add('matched-pop'); }

      const clearedCount = Object.keys(m.clearedPairs).length;
      const progEl = document.getElementById('matchProgressLabel');
      if (progEl) progEl.textContent = `${clearedCount}/${m.pairCount} cặp`;

      setTimeout(() => {
        if (el1) el1.classList.add('cleared');
        if (el2) el2.classList.add('cleared');
        if (clearedCount >= m.pairCount) {
          m.finished = true;
          m.finishedAt = Date.now();
          stopMatchTimer();
          const finalSec = parseFloat(getMatchElapsedSeconds(m).toFixed(1));
          const recordKey = `${m.matchType}:${m.pairCount}`;
          const prevBest = state.matchBestTimes[recordKey];
          if (typeof prevBest !== 'number' || finalSec < prevBest) {
            state.matchBestTimes[recordKey] = finalSec;
            m.isNewRecord = true;
            saveState();
          }
          render();
        }
      }, 240);
    } else {
      // Mismatch -> shake + 1s penalty (just like Quizlet!)
      m.locked = true;
      m.mistakes += 1;
      m.penaltySec += 1;
      m.mismatchedItems[firstTile.item.kana] = firstTile.item;
      m.mismatchedItems[tile.item.kana] = tile.item;
      state.quizStats.answered += 1;
      saveState();

      if (el1) { el1.classList.remove('selected'); el1.classList.add('wrong-shake'); }
      if (el2) { el2.classList.add('wrong-shake'); }
      const penEl = document.getElementById('matchPenaltyBadge');
      if (penEl) {
        penEl.textContent = '+1.0s';
        penEl.classList.remove('hidden');
      }
      const timerEl = document.getElementById('matchTimerDisplay');
      if (timerEl) timerEl.textContent = getMatchElapsedSeconds(m).toFixed(1) + 's';

      setTimeout(() => {
        if (el1) el1.classList.remove('wrong-shake');
        if (el2) el2.classList.remove('wrong-shake');
        if (penEl) penEl.classList.add('hidden');
        m.locked = false;
      }, 420);
    }
  }

  function renderMatchStage() {
    const m = ui.vtMatch;
    const recordKey = `${m.matchType}:${m.pairCount}`;
    const bestTime = state.matchBestTimes[recordKey];
    const typeLabel = VT_MATCH_TYPES.find(t => t.id === m.matchType)?.label || m.matchType;

    if (m.finished) {
      const finalSec = getMatchElapsedSeconds(m).toFixed(1);
      const missList = Object.values(m.mismatchedItems);
      return `
        <div class="card" style="max-width:820px;margin:0 auto">
          <div style="text-align:center;padding:12px 0 18px">
            <div style="font-size:50px">${m.isNewRecord ? '🏆' : '🎉'}</div>
            <h2>${m.isNewRecord ? 'Phá kỷ lục mới!' : 'Hoàn thành vòng Ghép thẻ!'}</h2>
            <div style="font-size:36px;font-weight:800;color:var(--primary);margin:10px 0">⏱ ${finalSec} giây</div>
            <div class="flex-row" style="justify-content:center;gap:14px">
              <span class="q-type-tag">${escapeHtml(m.lessonLabel)} • ${m.pairCount} cặp</span>
              <span class="muted">Ghép nhầm: <strong>${m.mistakes} lần</strong>${m.penaltySec > 0 ? ` (+${m.penaltySec}s phạt)` : ' (Hoàn hảo!)'}</span>
              ${typeof bestTime === 'number' ? `<span class="score-ring score-high">🏅 Kỷ lục: ${bestTime.toFixed(1)}s</span>` : ''}
            </div>

            <div class="flex-row mt-20" style="justify-content:center">
              <button class="btn btn-primary" id="vtMatchNewRoundBtn">⚡ Chơi vòng mới (${m.pairCount} cặp khác)</button>
              <button class="btn btn-accent" id="vtMatchReplaySameBtn">🔄 Chơi lại bảng này (Phá kỷ lục!)</button>
              <button class="btn btn-success" id="vtMatchMarkAllMasteredBtn">✓ Đánh dấu ${m.items.length} từ này là Đã thuộc</button>
              <button class="btn btn-outline" id="vtBackSetupBtn">⚙ Đổi bài / Kiểu ghép</button>
            </div>
          </div>

          ${missList.length > 0 ? `
            <h3 class="section-title mt-16 mb-12">📌 Các từ bạn từng ghép nhầm (${missList.length} từ)</h3>
            <div class="vocab-grid">
              ${missList.map(v => `
                <div class="vocab-card" style="border-color:var(--accent);background:var(--accent-soft)">
                  <div class="vocab-top">
                    <div>
                      <span class="vocab-kana">${escapeHtml(v.kana)}</span>
                      ${v.kanji ? `<span class="vocab-kanji">[${escapeHtml(v.kanji)}]</span>` : ''}
                      ${v.hv ? `<span class="hv-tag">${escapeHtml(v.hv)}</span>` : ''}
                      <div class="vocab-romaji romaji-text">${escapeHtml(v.ro)}</div>
                    </div>
                    <button class="speak-btn" data-speak="${escapeHtml(v.kana)}">🔊</button>
                  </div>
                  <div class="vocab-meaning">${escapeHtml(v.vi)}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }

    const clearedCount = Object.keys(m.clearedPairs).length;
    const colsClass = m.pairCount === 6 ? 'cols-3' : '';

    return `
      <div class="card" style="max-width:960px;margin:0 auto">
        <div class="match-header">
          <div class="flex-row">
            <button class="btn btn-outline btn-sm" id="vtBackSetupBtn">← Chọn bài</button>
            <span class="q-type-tag">${escapeHtml(m.lessonLabel)}</span>
            <span class="muted">${typeLabel}</span>
          </div>

          <div class="flex-row">
            <span class="match-timer">⏱ <span id="matchTimerDisplay">${getMatchElapsedSeconds(m).toFixed(1)}s</span></span>
            <span id="matchPenaltyBadge" class="match-penalty-flash hidden">+1.0s</span>
            <span class="nav-badge" id="matchProgressLabel">${clearedCount}/${m.pairCount} cặp</span>
            ${typeof bestTime === 'number' ? `<span class="muted" style="font-size:12px">🏅 Kỷ lục: <strong>${bestTime.toFixed(1)}s</strong></span>` : ''}
            <button class="btn btn-soft btn-sm" id="vtMatchNewRoundBtn">🔀 Đổi bảng mới</button>
          </div>
        </div>

        <p class="muted mb-12" style="text-align:center">👆 Bấm lần lượt <strong>2 thẻ tương ứng</strong> để ghép cặp và làm biến mất toàn bộ bảng nhanh nhất có thể! (Ghép sai +1 giây phạt)</p>

        <div class="match-grid ${colsClass}">
          ${m.tiles.map(t => {
            const isCleared = Boolean(m.clearedPairs[t.pairId]);
            const isSel = m.selectedUid === t.uid;
            const sideCls = t.side === 'a' ? 'side-jp' : '';
            return `
              <button class="match-tile ${sideCls} ${isSel ? 'selected' : ''} ${isCleared ? 'cleared' : ''}" data-match-uid="${t.uid}" ${isCleared ? 'disabled' : ''}>
                <div class="match-tile-main ${t.style === 'kanji-big' ? 'kanji-big' : t.style === 'jp-big' ? 'jp-big' : ''}">${escapeHtml(t.main)}</div>
                ${t.sub ? `<div class="match-tile-sub">${escapeHtml(t.sub)}</div>` : ''}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function isKanjiMode(modeId) {
    return ['kanji2kana', 'kanji2vi', 'kana2kanji'].includes(modeId);
  }

  function getSelectedVocabPool(lessonIds, onlyUnmastered, onlyKanji = false) {
    const idSet = new Set(lessonIds);
    const list = [];
    LESSONS.forEach(l => {
      if (!idSet.has(l.id)) return;
      (l.vocab || []).forEach(v => {
        if (onlyUnmastered && state.masteredVocab[vocabKey(l.id, v.kana)]) return;
        if (onlyKanji && !(v.kanji && v.kanji.trim())) return;
        list.push(Object.assign({ lessonId: l.id }, v));
      });
    });
    return list;
  }

  function cleanVocabToken(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/\[.*?\]|\(.*?\)|（.*?）/g, '')
      .replace(/[〜~\s　。、.,!?！？\-・]/g, '')
      .trim();
  }

  function checkVocabTyping(input, item) {
    const userNorm = cleanVocabToken(input);
    if (!userNorm) return false;
    const candidates = new Set();
    const pushParts = (raw) => {
      if (!raw) return;
      const whole = cleanVocabToken(raw);
      if (whole) candidates.add(whole);
      raw.split('/').forEach(seg => {
        const c = cleanVocabToken(seg);
        if (c) candidates.add(c);
      });
    };
    pushParts(item.kana);
    pushParts(item.kanji);
    pushParts(item.ro);
    const toHira = s => s.replace(/[\u30a1-\u30f6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
    const userHira = toHira(userNorm);
    for (const c of candidates) {
      if (userHira === toHira(c)) return true;
    }
    return false;
  }

  function getLessonSelectionLabel(lessonIds) {
    if (lessonIds.length === LESSONS.length) return 'Tất cả 25 bài';
    const sorted = lessonIds.slice().sort((a, b) => a - b);
    return `Bài ${sorted.join(', ')}`;
  }

  function buildVocabTest(customEntries = null) {
    const cfg = ui.vtConfig;
    const requireKanji = cfg.onlyKanji || isKanjiMode(cfg.mode);
    const allEntries = customEntries
      ? (requireKanji ? customEntries.filter(v => v.kanji && v.kanji.trim()) : customEntries)
      : getSelectedVocabPool(cfg.selectedLessons, cfg.onlyUnmastered, requireKanji);

    if (allEntries.length === 0) {
      window.showToast(requireKanji
        ? 'Không tìm thấy từ có Chữ Hán phù hợp trong lựa chọn hiện tại!'
        : cfg.onlyUnmastered
        ? 'Bạn đã thuộc hết từ trong các bài đã chọn! Hãy bỏ lọc "Chỉ từ chưa thuộc".'
        : 'Hãy chọn ít nhất 1 bài học để tạo bài kiểm tra!');
      return false;
    }

    let distractorBank = getSelectedVocabPool(cfg.selectedLessons, false, false);
    if (distractorBank.length < 4) {
      distractorBank = getSelectedVocabPool(LESSONS.map(l => l.id), false, false);
    }
    let kanjiDistractorBank = getSelectedVocabPool(cfg.selectedLessons, false, true);
    if (kanjiDistractorBank.length < 4) {
      kanjiDistractorBank = getSelectedVocabPool(LESSONS.map(l => l.id), false, true);
    }

    const limit = customEntries
      ? allEntries.length
      : (cfg.count === 0 ? allEntries.length : Math.min(cfg.count, allEntries.length));
    const picked = shuffle(allEntries).slice(0, limit);
    const subModesAll = ['jp2vi', 'vi2jp', 'listen', 'type', 'kanji2kana', 'kana2kanji'];
    const subModesNoKanji = ['jp2vi', 'vi2jp', 'listen', 'type'];

    const questions = picked.map((item, idx) => {
      const hasKanji = Boolean(item.kanji && item.kanji.trim());
      let qMode = cfg.mode;
      if (cfg.mode === 'mix') {
        qMode = hasKanji ? subModesAll[idx % subModesAll.length] : subModesNoKanji[idx % subModesNoKanji.length];
      }
      const bank = qMode === 'kana2kanji' ? kanjiDistractorBank : distractorBank;
      const others = shuffle(bank.filter(x =>
        x.kana !== item.kana &&
        x.vi !== item.vi &&
        (qMode !== 'kana2kanji' || x.kanji !== item.kanji)
      )).slice(0, 3);
      const opts = shuffle([item, ...others]);
      const answerIdx = opts.findIndex(o => o.kana === item.kana && o.vi === item.vi);
      return {
        mode: qMode,
        item,
        options: opts,
        answerIdx
      };
    });

    ui.vtFlashcard = null;
    ui.vtSession = {
      lessonLabel: customEntries ? 'Ôn lại từ sai' : getLessonSelectionLabel(cfg.selectedLessons),
      mode: cfg.mode,
      questions,
      idx: 0,
      score: 0,
      answered: false,
      isCorrect: false,
      chosenIdx: null,
      typedValue: '',
      correctItems: [],
      wrongItems: [],
      historySaved: false
    };

    if (questions[0] && (questions[0].mode === 'listen' || (cfg.autoSpeak && questions[0].mode === 'jp2vi'))) {
      setTimeout(() => window.SpeechEngine.speak(questions[0].item.kana), 150);
    }
    return true;
  }

  function buildVocabFlashcards(customEntries = null) {
    const cfg = ui.vtConfig;
    const requireKanji = cfg.onlyKanji || cfg.fcFront === 'kanji';
    const pool = customEntries || getSelectedVocabPool(cfg.selectedLessons, cfg.onlyUnmastered, requireKanji);
    if (pool.length === 0) {
      window.showToast('Không có thẻ phù hợp trong các bài đã chọn! Hãy chọn thêm bài hoặc bỏ bớt bộ lọc.');
      return false;
    }
    ui.vtSession = null;
    ui.vtFlashcard = {
      lessonLabel: customEntries ? 'Ôn lại thẻ chưa nhớ' : getLessonSelectionLabel(cfg.selectedLessons),
      frontMode: cfg.fcFront,
      cards: shuffle(pool),
      idx: 0,
      flipped: false,
      finished: false,
      retryKeys: {} // map of vocabKey -> item
    };
    return true;
  }

  function saveVocabTestHistoryIfNeeded(ses) {
    if (ses.historySaved || ses.questions.length === 0) return;
    ses.historySaved = true;
    const modeObj = VT_MODES.find(m => m.id === ses.mode);
    const pct = Math.round((ses.score / ses.questions.length) * 100);
    const entry = {
      date: new Date().toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }),
      lessons: ses.lessonLabel.length > 26 ? ses.lessonLabel.slice(0, 26) + '…' : ses.lessonLabel,
      mode: modeObj ? modeObj.label : ses.mode,
      score: ses.score,
      total: ses.questions.length,
      pct
    };
    state.vocabTestHistory.unshift(entry);
    state.vocabTestHistory = state.vocabTestHistory.slice(0, 8);
    saveState();
  }

  function renderVocabFlashcardStage() {
    const fc = ui.vtFlashcard;
    const retryList = Object.values(fc.retryKeys);

    if (fc.finished || fc.idx >= fc.cards.length) {
      return `
        <div class="card" style="max-width:740px;margin:0 auto;text-align:center;padding:28px">
          <div style="font-size:48px;margin-bottom:8px">${retryList.length === 0 ? '🏆' : '🃏'}</div>
          <h2>Hoàn thành bộ Flashcard (${escapeHtml(fc.lessonLabel)})!</h2>
          <p class="muted mt-12">Bạn đã lật xong toàn bộ <strong>${fc.cards.length} thẻ</strong>.${retryList.length > 0 ? ` Có <strong>${retryList.length} thẻ</strong> đánh dấu cần ôn lại.` : ' Tuyệt vời, không có thẻ nào bị quên!'}</p>
          <div class="flex-row mt-20" style="justify-content:center">
            ${retryList.length > 0 ? `<button class="btn btn-accent" id="vtFcRetryMarkedBtn">🔥 Ôn riêng ${retryList.length} thẻ chưa nhớ</button>` : ''}
            <button class="btn btn-primary" id="vtFcShuffleRestartBtn">🔀 Xáo trộn &amp; Học lại</button>
            <button class="btn btn-outline" id="vtBackSetupBtn">⚙ Quay lại chọn bài</button>
          </div>
        </div>
      `;
    }

    const card = fc.cards[fc.idx];
    const key = vocabKey(card.lessonId, card.kana);
    const isMastered = Boolean(state.masteredVocab[key]);
    const isMarkedRetry = Boolean(fc.retryKeys[key]);
    const frontMode = fc.frontMode;

    let frontHtml = '';
    if (frontMode === 'kanji' && card.kanji) {
      frontHtml = `
        <div class="vt-kanji-hero">${escapeHtml(card.kanji)}</div>
        <div class="fc-hint">👆 Đoán cách đọc Hiragana &amp; nghĩa — Bấm thẻ hoặc Space để lật</div>
      `;
    } else if (frontMode === 'vi') {
      frontHtml = `
        <div class="fc-meaning" style="color:var(--primary)">${escapeHtml(card.vi)}</div>
        ${card.hv ? `<div class="muted" style="font-size:13px">Hán-Việt: <span class="hv-tag">${escapeHtml(card.hv)}</span></div>` : ''}
        <div class="fc-hint">👆 Nhớ lại từ tiếng Nhật — Bấm thẻ hoặc Space để lật</div>
      `;
    } else {
      frontHtml = `
        <div class="fc-kana">${escapeHtml(card.kana)}</div>
        ${card.kanji ? `<div class="fc-kanji">${escapeHtml(card.kanji)}${card.hv ? ` <span class="hv-tag">${escapeHtml(card.hv)}</span>` : ''}</div>` : ''}
        <div class="fc-romaji romaji-text">${escapeHtml(card.ro)}</div>
        <div class="fc-hint">👆 Bấm thẻ hoặc phím Space để xem nghĩa tiếng Việt</div>
      `;
    }

    return `
      <div class="card" style="max-width:740px;margin:0 auto">
        <div class="flex-row mb-12" style="justify-content:space-between">
          <div class="flex-row">
            <button class="btn btn-outline btn-sm" id="vtBackSetupBtn">← Chọn bài khác</button>
            <span class="q-type-tag">${escapeHtml(fc.lessonLabel)}</span>
          </div>
          <div class="flex-row">
            <button class="btn btn-soft btn-sm" id="vtFcShuffleBtn">🔀 Xáo trộn</button>
            <span class="muted">Cần ôn lại: <strong>${retryList.length}</strong></span>
          </div>
        </div>

        <div class="flashcard-stage" style="max-width:600px">
          <div class="flashcard-counter">
            Thẻ <strong>${fc.idx + 1} / ${fc.cards.length}</strong> — Phím tắt: <code>Space</code> lật • <code>←/→</code> chuyển • <code>S</code> nghe
          </div>
          <div class="flashcard-wrap ${fc.flipped ? 'flipped' : ''}" id="vtFlashcardBox" style="height:310px">
            <div class="flashcard-inner">
              <div class="flashcard-face flashcard-front">
                <span class="vt-fc-badge">Bài ${card.lessonId}</span>
                ${isMastered ? '<span class="vt-fc-status mastered">✓ Đã thuộc</span>' : isMarkedRetry ? '<span class="vt-fc-status retry">↺ Ôn lại</span>' : ''}
                ${frontHtml}
              </div>
              <div class="flashcard-face flashcard-back">
                <span class="vt-fc-badge">Bài ${card.lessonId}</span>
                ${isMastered ? '<span class="vt-fc-status mastered">✓ Đã thuộc</span>' : ''}
                <div class="fc-meaning">${escapeHtml(card.vi)}</div>
                <div class="fc-kana" style="font-size:24px">${escapeHtml(card.kana)}</div>
                ${card.kanji ? `<div class="fc-kanji" style="font-size:22px">${escapeHtml(card.kanji)}${card.hv ? ` <span class="hv-tag">${escapeHtml(card.hv)}</span>` : ''}</div>` : ''}
                <div class="fc-romaji romaji-text">${escapeHtml(card.ro)}</div>
              </div>
            </div>
          </div>

          <div class="flashcard-controls">
            <button class="btn btn-outline" id="vtFcPrevBtn" ${fc.idx <= 0 ? 'disabled' : ''}>← Trước</button>
            <button class="btn btn-soft" data-speak="${escapeHtml(card.kana)}">🔊 Nghe</button>
            <button class="btn ${isMarkedRetry ? 'btn-accent' : 'btn-outline'}" id="vtFcMarkRetryBtn">
              ${isMarkedRetry ? '↺ Đã lưu ôn lại' : '✕ Chưa nhớ'}
            </button>
            <button class="btn ${isMastered ? 'btn-success' : 'btn-outline'}" id="vtFcMarkMasterBtn">
              ${isMastered ? '✓ Đã thuộc' : '☆ Đã thuộc'}
            </button>
            <button class="btn btn-primary" id="vtFcNextBtn">${fc.idx + 1 < fc.cards.length ? 'Tiếp →' : 'Hoàn thành ✓'}</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderVocabTest() {
    setTopbarTitle('Kiểm tra Từ vựng, Chữ Hán, Flashcard & Ghép thẻ');

    if (ui.vtMatch) return renderMatchStage();
    if (ui.vtFlashcard) return renderVocabFlashcardStage();

    // Setup screen
    if (!ui.vtSession) {
      const cfg = ui.vtConfig;
      const requireKanjiForTest = cfg.onlyKanji || isKanjiMode(cfg.mode);
      const requireKanjiForFc = cfg.onlyKanji || cfg.fcFront === 'kanji';
      const requireKanjiForMatch = cfg.onlyKanji || cfg.matchType === 'kanji2kana' || cfg.matchType === 'kanji2vi';
      const activeRequireKanji = cfg.activity === 'flashcard'
        ? requireKanjiForFc
        : cfg.activity === 'match'
        ? requireKanjiForMatch
        : requireKanjiForTest;

      const poolAll = getSelectedVocabPool(cfg.selectedLessons, false, activeRequireKanji);
      const poolUnmastered = getSelectedVocabPool(cfg.selectedLessons, true, activeRequireKanji);
      const poolKanjiCount = getSelectedVocabPool(cfg.selectedLessons, cfg.onlyUnmastered, true).length;
      const activePool = cfg.onlyUnmastered ? poolUnmastered : poolAll;
      const matchBest = state.matchBestTimes[`${cfg.matchType}:${cfg.matchPairs}`];

      return `
        <div class="card" style="max-width:920px;margin:0 auto">
          <div class="tabs-bar" style="margin-bottom:16px">
            <button class="tab-btn ${cfg.activity === 'test' ? 'active' : ''}" data-vt-activity="test">📝 Làm bài Kiểm tra</button>
            <button class="tab-btn ${cfg.activity === 'flashcard' ? 'active' : ''}" data-vt-activity="flashcard">🃏 Flashcard 3D</button>
            <button class="tab-btn ${cfg.activity === 'match' ? 'active' : ''}" data-vt-activity="match">🧩 Ghép thẻ (Quizlet Match)</button>
          </div>

          <div class="section-header">
            <div>
              <h2 class="section-title">${
                cfg.activity === 'match' ? '🧩 Trò chơi Ghép thẻ tốc độ (Giống Quizlet Match)'
                : cfg.activity === 'flashcard' ? '🃏 Ôn Flashcard 3D Từ vựng & Chữ Hán Theo Bài'
                : '📝 Phòng Kiểm tra Từ vựng & Chữ Hán Theo Bài'
              }</h2>
              <p class="muted">${
                cfg.activity === 'match'
                  ? 'Bấm ghép các cặp thẻ tương ứng để làm biến mất toàn bộ bảng trong thời gian nhanh nhất — cực kỳ gây nghiện để thuộc từ vựng & Chữ Hán!'
                  : cfg.activity === 'flashcard'
                  ? 'Chọn nhiều bài cùng lúc để lật thẻ Flashcard 3D — hỗ trợ mặt trước chỉ hiện Chữ Hán (漢字) để luyện đọc Kanji cực hiệu quả.'
                  : 'Chọn 1 hoặc nhiều bài bất kỳ để kiểm tra Từ vựng & Chữ Hán (đầy đủ dạng JLPT N5: Chữ Hán → Kana, Kana → Chữ Hán, Nghe & Tự gõ).'
              }</p>
            </div>
            <span class="nav-badge" style="font-size:13px;padding:5px 12px">${activePool.length} từ sẵn sàng</span>
          </div>

          <div style="margin-top:12px">
            <div class="flex-row" style="justify-content:space-between">
              <strong>1. Chọn các bài (${cfg.selectedLessons.length}/25 bài):</strong>
              <div class="flex-row" style="gap:6px">
                <button class="btn btn-soft btn-sm" data-vt-preset="current">Bài đang học (${state.currentLessonId})</button>
                <button class="btn btn-outline btn-sm" data-vt-preset="1-5">Bài 1–5</button>
                <button class="btn btn-outline btn-sm" data-vt-preset="6-10">Bài 6–10</button>
                <button class="btn btn-outline btn-sm" data-vt-preset="11-15">Bài 11–15</button>
                <button class="btn btn-outline btn-sm" data-vt-preset="16-20">Bài 16–20</button>
                <button class="btn btn-outline btn-sm" data-vt-preset="21-25">Bài 21–25</button>
                <button class="btn btn-outline btn-sm" data-vt-preset="all">Cả 25 bài</button>
                <button class="btn btn-outline btn-sm" data-vt-preset="none">Bỏ chọn</button>
              </div>
            </div>
            <div class="vt-lesson-grid">
              ${LESSONS.map(l => {
                const sel = cfg.selectedLessons.includes(l.id);
                return `<button class="vt-lesson-chip ${sel ? 'selected' : ''}" data-vt-toggle-lesson="${l.id}" title="Bài ${l.id}: ${escapeHtml(l.title)}">Bài ${l.id}</button>`;
              }).join('')}
            </div>
          </div>

          ${cfg.activity === 'test' ? `
            <div style="margin-top:16px">
              <strong>2. Chọn hình thức kiểm tra (Từ vựng &amp; Chữ Hán 漢字):</strong>
              <div class="vt-mode-grid">
                ${VT_MODES.map(m => `
                  <button class="vt-mode-card ${m.kanjiOnly ? 'kanji-mode' : ''} ${cfg.mode === m.id ? 'active' : ''}" data-vt-mode="${m.id}">
                    <div class="vt-mode-title">${m.label}</div>
                    <div class="vt-mode-desc">${m.desc}</div>
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="flex-row mt-16" style="justify-content:space-between">
              <div class="flex-row">
                <div>
                  <label class="muted" style="display:block;margin-bottom:4px">Số lượng câu</label>
                  <select id="vtCountSelect" class="search-input" style="min-width:150px">
                    <option value="10" ${cfg.count === 10 ? 'selected' : ''}>10 câu (Nhanh)</option>
                    <option value="15" ${cfg.count === 15 ? 'selected' : ''}>15 câu</option>
                    <option value="20" ${cfg.count === 20 ? 'selected' : ''}>20 câu (Chuẩn)</option>
                    <option value="30" ${cfg.count === 30 ? 'selected' : ''}>30 câu (Chuyên sâu)</option>
                    <option value="0" ${cfg.count === 0 ? 'selected' : ''}>Tất cả (${activePool.length} từ)</option>
                  </select>
                </div>
                <label class="toggle-chip" style="margin-top:18px">
                  <input type="checkbox" id="vtOnlyKanjiChk" ${requireKanjiForTest ? 'checked' : ''} ${isKanjiMode(cfg.mode) ? 'disabled' : ''} />
                  <span>漢 Chỉ lấy từ có Chữ Hán (${poolKanjiCount})</span>
                </label>
                <label class="toggle-chip" style="margin-top:18px">
                  <input type="checkbox" id="vtOnlyUnmasteredChk" ${cfg.onlyUnmastered ? 'checked' : ''} />
                  <span>Chỉ từ chưa thuộc (${poolUnmastered.length})</span>
                </label>
                <label class="toggle-chip" style="margin-top:18px">
                  <input type="checkbox" id="vtAutoSpeakChk" ${cfg.autoSpeak ? 'checked' : ''} />
                  <span>Tự động đọc</span>
                </label>
              </div>

              <button class="btn btn-primary" id="startVocabTestBtn" style="padding:12px 24px;font-size:15px" ${activePool.length === 0 ? 'disabled' : ''}>
                🚀 Bắt đầu kiểm tra (${cfg.count === 0 ? activePool.length : Math.min(cfg.count, activePool.length)} câu)
              </button>
            </div>
          ` : cfg.activity === 'flashcard' ? `
            <div style="margin-top:16px">
              <strong>2. Chọn nội dung hiển thị ở Mặt trước thẻ Flashcard:</strong>
              <div class="vt-mode-grid">
                ${VT_FC_FRONTS.map(f => `
                  <button class="vt-mode-card ${f.id === 'kanji' ? 'kanji-mode' : ''} ${cfg.fcFront === f.id ? 'active' : ''}" data-vt-fc-front="${f.id}">
                    <div class="vt-mode-title">${f.label}</div>
                    <div class="vt-mode-desc">${f.desc}</div>
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="flex-row mt-16" style="justify-content:space-between">
              <div class="flex-row">
                <label class="toggle-chip">
                  <input type="checkbox" id="vtOnlyKanjiChk" ${requireKanjiForFc ? 'checked' : ''} ${cfg.fcFront === 'kanji' ? 'disabled' : ''} />
                  <span>漢 Chỉ ôn thẻ có Chữ Hán (${poolKanjiCount})</span>
                </label>
                <label class="toggle-chip">
                  <input type="checkbox" id="vtOnlyUnmasteredChk" ${cfg.onlyUnmastered ? 'checked' : ''} />
                  <span>Chỉ ôn từ chưa thuộc (${poolUnmastered.length})</span>
                </label>
              </div>

              <button class="btn btn-accent" id="startVocabFlashcardBtn" style="padding:12px 24px;font-size:15px" ${activePool.length === 0 ? 'disabled' : ''}>
                🃏 Bắt đầu lật ${activePool.length} thẻ Flashcard
              </button>
            </div>
          ` : ''}

          ${cfg.activity === 'match' ? `
            <div style="margin-top:16px">
              <strong>2. Chọn kiểu ghép cặp thẻ:</strong>
              <div class="vt-mode-grid">
                ${VT_MATCH_TYPES.map(mt => `
                  <button class="vt-mode-card ${mt.kanjiOnly ? 'kanji-mode' : ''} ${cfg.matchType === mt.id ? 'active' : ''}" data-vt-match-type="${mt.id}">
                    <div class="vt-mode-title">${mt.label}</div>
                    <div class="vt-mode-desc">${mt.desc}</div>
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="flex-row mt-16" style="justify-content:space-between">
              <div class="flex-row">
                <div>
                  <label class="muted" style="display:block;margin-bottom:4px">Kích thước bảng ghép</label>
                  <select id="vtMatchPairsSelect" class="search-input" style="min-width:170px">
                    <option value="6" ${cfg.matchPairs === 6 ? 'selected' : ''}>6 cặp (12 thẻ — Chuẩn Quizlet)</option>
                    <option value="8" ${cfg.matchPairs === 8 ? 'selected' : ''}>8 cặp (16 thẻ — Thử thách)</option>
                    <option value="10" ${cfg.matchPairs === 10 ? 'selected' : ''}>10 cặp (20 thẻ — Siêu tốc)</option>
                  </select>
                </div>
                <label class="toggle-chip" style="margin-top:18px">
                  <input type="checkbox" id="vtOnlyUnmasteredChk" ${cfg.onlyUnmastered ? 'checked' : ''} />
                  <span>Chỉ ghép từ chưa thuộc (${poolUnmastered.length})</span>
                </label>
                <label class="toggle-chip" style="margin-top:18px">
                  <input type="checkbox" id="vtAutoSpeakChk" ${cfg.autoSpeak ? 'checked' : ''} />
                  <span>Đọc khi ghép đúng</span>
                </label>
                ${typeof matchBest === 'number' ? `<span class="score-ring score-high" style="margin-top:18px">🏅 Kỷ lục: ${matchBest.toFixed(1)}s</span>` : ''}
              </div>

              <button class="btn btn-primary" id="startVocabMatchBtn" style="padding:12px 24px;font-size:15px" ${activePool.length < 3 ? 'disabled' : ''}>
                🧩 Bắt đầu Ghép thẻ (${Math.min(cfg.matchPairs, activePool.length)} cặp)
              </button>
            </div>
          ` : ''}
        </div>

        ${state.vocabTestHistory.length > 0 ? `
          <div class="card mt-20" style="max-width:900px;margin:18px auto 0">
            <h3 class="section-title" style="font-size:15px">📊 Lịch sử kiểm tra gần đây</h3>
            <div class="vt-history-list">
              ${state.vocabTestHistory.map(h => {
                const cls = h.pct >= 80 ? 'score-high' : h.pct >= 55 ? 'score-mid' : 'score-low';
                return `
                  <div class="vt-history-row">
                    <div><strong>${escapeHtml(h.lessons)}</strong> • <span class="muted">${escapeHtml(h.mode)}</span></div>
                    <div class="flex-row">
                      <span class="muted">${escapeHtml(h.date)}</span>
                      <span class="score-ring ${cls}">${h.score}/${h.total} (${h.pct}%)</span>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}
      `;
    }

    // Active / Finished Test session
    const ses = ui.vtSession;
    if (ses.idx >= ses.questions.length) {
      saveVocabTestHistoryIfNeeded(ses);
      const pct = Math.round((ses.score / Math.max(1, ses.questions.length)) * 100);
      const grade = pct >= 90 ? 'Xuất sắc! Bạn đã làm chủ bộ từ này! 🏆'
        : pct >= 75 ? 'Rất tốt! Chỉ cần ôn thêm vài từ sai nữa là trọn vẹn 🌸'
        : 'Cố lên! Hãy bấm "Làm lại chỉ các từ sai" hoặc lật Flashcard để nhớ sâu ngay nhé 💪';

      return `
        <div class="card" style="max-width:800px;margin:0 auto">
          <div style="text-align:center;padding:10px 0 18px">
            <div style="font-size:46px">${pct >= 85 ? '🏆' : pct >= 60 ? '🎯' : '📘'}</div>
            <h2>Kết quả Kiểm tra (${escapeHtml(ses.lessonLabel)})</h2>
            <div style="font-size:30px;font-weight:800;color:var(--primary);margin:10px 0">${ses.score} / ${ses.questions.length} (${pct}%)</div>
            <p class="muted">${grade}</p>
            <div class="flex-row mt-16" style="justify-content:center">
              ${ses.wrongItems.length > 0 ? `<button class="btn btn-accent" id="vtRetryWrongBtn">🔥 Làm lại riêng ${ses.wrongItems.length} từ sai</button>` : ''}
              ${ses.wrongItems.length > 0 ? `<button class="btn btn-soft" id="vtFlashcardWrongBtn">🃏 Ôn ${ses.wrongItems.length} từ sai bằng Flashcard</button>` : ''}
              ${ses.correctItems.length > 0 ? `<button class="btn btn-success" id="vtMarkCorrectMasteredBtn">✓ Đánh dấu ${ses.correctItems.length} từ đúng là Đã thuộc</button>` : ''}
              <button class="btn btn-primary" id="vtRestartSameBtn">🔄 Kiểm tra lại bộ này</button>
              <button class="btn btn-outline" id="vtBackSetupBtn">⚙ Chọn bài khác</button>
            </div>
          </div>

          ${ses.wrongItems.length > 0 ? `
            <h3 class="section-title mt-16 mb-12">❌ Các từ cần ôn lại (${ses.wrongItems.length} từ)</h3>
            <div class="vocab-grid">
              ${ses.wrongItems.map(v => `
                <div class="vocab-card" style="border-color:var(--accent);background:var(--accent-soft)">
                  <div class="vocab-top">
                    <div>
                      <span class="vocab-kana">${escapeHtml(v.kana)}</span>
                      ${v.kanji ? `<span class="vocab-kanji">[${escapeHtml(v.kanji)}]</span>` : ''}
                      ${v.hv ? `<span class="hv-tag">${escapeHtml(v.hv)}</span>` : ''}
                      <div class="vocab-romaji romaji-text">${escapeHtml(v.ro)}</div>
                    </div>
                    <button class="speak-btn" data-speak="${escapeHtml(v.kana)}">🔊</button>
                  </div>
                  <div class="vocab-meaning">${escapeHtml(v.vi)}</div>
                  <div class="muted" style="font-size:11.5px">Bài ${v.lessonId}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }

    // Question card
    const q = ses.questions[ses.idx];
    const v = q.item;
    const progressPct = Math.round(((ses.idx + (ses.answered ? 1 : 0)) / ses.questions.length) * 100);
    const modeTitle = VT_MODES.find(m => m.id === q.mode)?.label || q.mode;
    const isMastered = Boolean(state.masteredVocab[vocabKey(v.lessonId, v.kana)]);

    let questionBody = '';
    if (q.mode === 'jp2vi') {
      questionBody = `
        <div class="speak-target-card" style="margin-top:12px">
          <div class="speak-target-jp" style="font-size:32px">${escapeHtml(v.kana)}</div>
          ${v.kanji ? `<div class="fc-kanji kanji-text" style="font-size:18px">${escapeHtml(v.kanji)}${v.hv ? ` <span class="hv-tag">${escapeHtml(v.hv)}</span>` : ''}</div>` : ''}
          <div class="example-romaji romaji-text" style="margin-top:4px">${escapeHtml(v.ro)}</div>
          <div class="mt-12"><button class="btn btn-soft btn-sm" data-speak="${escapeHtml(v.kana)}">🔊 Nghe phát âm</button></div>
        </div>
        <div class="options-grid">
          ${q.options.map((opt, oi) => {
            let cls = '';
            if (ses.answered) {
              if (oi === q.answerIdx) cls = 'correct';
              else if (oi === ses.chosenIdx) cls = 'wrong';
            }
            return `<button class="option-btn ${cls}" data-vt-opt="${oi}" ${ses.answered ? 'disabled' : ''}><strong>${oi + 1}.</strong> ${escapeHtml(opt.vi)}</button>`;
          }).join('')}
        </div>
      `;
    } else if (q.mode === 'vi2jp') {
      questionBody = `
        <div class="speak-target-card" style="margin-top:12px">
          <div class="muted" style="font-size:12px;font-weight:700">CHỌN TỪ TIẾNG NHẬT ĐÚNG CHO NGHĨA SAU:</div>
          <div style="font-size:24px;font-weight:800;color:var(--primary);margin-top:6px">${escapeHtml(v.vi)}</div>
        </div>
        <div class="options-grid">
          ${q.options.map((opt, oi) => {
            let cls = '';
            if (ses.answered) {
              if (oi === q.answerIdx) cls = 'correct';
              else if (oi === ses.chosenIdx) cls = 'wrong';
            }
            return `
              <button class="option-btn ${cls}" data-vt-opt="${oi}" ${ses.answered ? 'disabled' : ''}>
                <div class="jp" style="font-size:18px"><strong>${oi + 1}.</strong> ${escapeHtml(opt.kana)}${opt.kanji ? ` <span class="kanji-text" style="font-size:13px;color:var(--accent)">[${escapeHtml(opt.kanji)}]</span>` : ''}</div>
                <div class="romaji-text muted" style="font-size:12px">${escapeHtml(opt.ro)}</div>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (q.mode === 'kanji2kana') {
      questionBody = `
        <div class="speak-target-card" style="margin-top:12px">
          <div class="muted" style="font-size:12px;font-weight:700">CHỌN CÁCH ĐỌC HIRAGANA ĐÚNG CỦA CHỮ HÁN SAU:</div>
          <div class="vt-kanji-hero">${escapeHtml(v.kanji)}</div>
          ${v.hv ? `<div class="muted" style="font-size:12.5px">Âm Hán-Việt: <span class="hv-tag">${escapeHtml(v.hv)}</span></div>` : ''}
        </div>
        <div class="options-grid">
          ${q.options.map((opt, oi) => {
            let cls = '';
            if (ses.answered) {
              if (oi === q.answerIdx) cls = 'correct';
              else if (oi === ses.chosenIdx) cls = 'wrong';
            }
            return `<button class="option-btn ${cls}" data-vt-opt="${oi}" ${ses.answered ? 'disabled' : ''} style="font-size:18px"><strong>${oi + 1}.</strong> ${escapeHtml(opt.kana)}</button>`;
          }).join('')}
        </div>
      `;
    } else if (q.mode === 'kanji2vi') {
      questionBody = `
        <div class="speak-target-card" style="margin-top:12px">
          <div class="muted" style="font-size:12px;font-weight:700">CHỌN NGHĨA TIẾNG VIỆT ĐÚNG CỦA CHỮ HÁN SAU:</div>
          <div class="vt-kanji-hero">${escapeHtml(v.kanji)}</div>
        </div>
        <div class="options-grid">
          ${q.options.map((opt, oi) => {
            let cls = '';
            if (ses.answered) {
              if (oi === q.answerIdx) cls = 'correct';
              else if (oi === ses.chosenIdx) cls = 'wrong';
            }
            return `<button class="option-btn ${cls}" data-vt-opt="${oi}" ${ses.answered ? 'disabled' : ''}><strong>${oi + 1}.</strong> ${escapeHtml(opt.vi)}</button>`;
          }).join('')}
        </div>
      `;
    } else if (q.mode === 'kana2kanji') {
      questionBody = `
        <div class="speak-target-card" style="margin-top:12px">
          <div class="muted" style="font-size:12px;font-weight:700">CHỌN CHỮ HÁN ĐÚNG CHO TỪ SAU:</div>
          <div class="speak-target-jp" style="font-size:30px;margin:6px 0">${escapeHtml(v.kana)}</div>
          <div style="font-size:15px;font-weight:600;color:var(--text)">${escapeHtml(v.vi)} ${v.hv ? `<span class="hv-tag">${escapeHtml(v.hv)}</span>` : ''}</div>
          <div class="mt-12"><button class="btn btn-soft btn-sm" data-speak="${escapeHtml(v.kana)}">🔊 Nghe phát âm</button></div>
        </div>
        <div class="options-grid">
          ${q.options.map((opt, oi) => {
            let cls = '';
            if (ses.answered) {
              if (oi === q.answerIdx) cls = 'correct';
              else if (oi === ses.chosenIdx) cls = 'wrong';
            }
            return `<button class="option-btn ${cls}" data-vt-opt="${oi}" ${ses.answered ? 'disabled' : ''} style="font-size:22px;text-align:center"><strong>${oi + 1}.</strong> ${escapeHtml(opt.kanji || opt.kana)}</button>`;
          }).join('')}
        </div>
      `;
    } else if (q.mode === 'listen') {
      questionBody = `
        <div class="audio-hero mt-12">
          <button class="big-play-btn" data-speak="${escapeHtml(v.kana)}" title="Nghe từ vựng">▶</button>
          <div>
            <div style="font-weight:700;font-size:15px">Nghe phát âm tiếng Nhật và chọn nghĩa đúng</div>
            <div class="flex-row mt-12" style="margin-top:8px">
              <button class="btn btn-soft btn-sm" data-speak="${escapeHtml(v.kana)}">🔊 Nghe lại</button>
              <button class="btn btn-outline btn-sm" data-speak="${escapeHtml(v.kana)}" data-rate="0.65">🐢 Nghe chậm</button>
            </div>
          </div>
        </div>
        <div class="options-grid">
          ${q.options.map((opt, oi) => {
            let cls = '';
            if (ses.answered) {
              if (oi === q.answerIdx) cls = 'correct';
              else if (oi === ses.chosenIdx) cls = 'wrong';
            }
            return `<button class="option-btn ${cls}" data-vt-opt="${oi}" ${ses.answered ? 'disabled' : ''}><strong>${oi + 1}.</strong> ${escapeHtml(opt.vi)}</button>`;
          }).join('')}
        </div>
      `;
    } else if (q.mode === 'type') {
      questionBody = `
        <div class="speak-target-card" style="margin-top:12px">
          <div class="muted" style="font-size:12px;font-weight:700">GÕ CÁCH ĐỌC TIẾNG NHẬT (HIRAGANA HOẶC ROMAJI):</div>
          <div style="font-size:24px;font-weight:800;color:var(--primary);margin:8px 0">${escapeHtml(v.vi)}</div>
          ${v.kanji ? `<div class="fc-kanji kanji-text" style="font-size:22px">${escapeHtml(v.kanji)}${v.hv ? ` <span class="hv-tag">${escapeHtml(v.hv)}</span>` : ''}</div>` : ''}
        </div>
        <div class="mt-12">
          <input type="text" id="vtTypingInput" class="vt-typing-input" placeholder="Nhập Hiragana (ví dụ: わたし) hoặc Romaji (watashi)..." value="${escapeHtml(ses.typedValue)}" ${ses.answered ? 'disabled' : ''} autocomplete="off" />
          ${!ses.answered ? `
            <div class="flex-row mt-12">
              <button class="btn btn-primary" id="vtSubmitTypeBtn">Kiểm tra (Enter)</button>
              <button class="btn btn-outline btn-sm" data-speak="${escapeHtml(v.kana)}">🔊 Gợi ý nghe phát âm</button>
            </div>
          ` : ''}
        </div>
      `;
    }

    return `
      <div class="exercise-box" style="max-width:780px;margin:0 auto">
        <div class="exercise-progress">
          <span class="q-type-tag">Bài ${v.lessonId} • ${modeTitle}</span>
          <span>Câu ${ses.idx + 1} / ${ses.questions.length} • Đúng: ${ses.score}</span>
        </div>
        <div class="progress-bar" style="margin:6px 0 14px"><div class="progress-fill" style="width:${progressPct}%"></div></div>

        ${questionBody}

        ${ses.answered ? `
          <div class="feedback-banner ${ses.isCorrect ? 'ok' : 'bad'}">
            <div class="flex-row" style="justify-content:space-between">
              <strong>${ses.isCorrect ? '✅ Chính xác!' : '❌ Chưa đúng!'}</strong>
              <button class="master-btn ${isMastered ? 'on' : ''}" data-vt-toggle-master="${v.lessonId}:::${escapeHtml(v.kana)}">
                ${isMastered ? '✓ Đã thuộc' : '+ Đánh dấu thuộc'}
              </button>
            </div>
            <div class="jp" style="font-size:19px;font-weight:700;margin-top:6px">
              ${escapeHtml(v.kana)} ${v.kanji ? `<span style="color:var(--accent)">[${escapeHtml(v.kanji)}]</span>` : ''} ${v.hv ? `<span class="hv-tag">${escapeHtml(v.hv)}</span>` : ''}
              <button class="speak-btn" style="display:inline-grid;margin-left:6px" data-speak="${escapeHtml(v.kana)}">🔊</button>
            </div>
            <div class="muted">${escapeHtml(v.ro)} — <strong>${escapeHtml(v.vi)}</strong></div>
          </div>
          <div class="flex-row mt-16" style="justify-content:space-between">
            <button class="btn btn-outline btn-sm" id="vtBackSetupBtn">Thoát bài kiểm tra</button>
            <button class="btn btn-primary" id="vtNextBtn">${ses.idx + 1 < ses.questions.length ? 'Câu tiếp theo (Enter) →' : 'Xem kết quả'}</button>
          </div>
        ` : `
          <div class="flex-row mt-16" style="justify-content:space-between">
            <button class="btn btn-outline btn-sm" id="vtBackSetupBtn">← Quay lại chọn bài</button>
            <span class="muted" style="font-size:12px">Mẹo: Bấm phím 1–4 để chọn nhanh, Enter để sang câu tiếp</span>
          </div>
        `}
      </div>
    `;
  }

  // ==================== MASTER RENDER ====================
  function render() {
    const main = document.getElementById('mainContent');
    if (!main) return;
    if (ui.view === 'dashboard') main.innerHTML = renderDashboard();
    else if (ui.view === 'kana') main.innerHTML = renderKana();
    else if (ui.view === 'lesson') main.innerHTML = renderLesson();
    else if (ui.view === 'vocabtest') main.innerHTML = renderVocabTest();
    else if (ui.view === 'review') main.innerHTML = renderReview();
    else if (ui.view === 'cheatsheet') main.innerHTML = renderCheatsheet();
    else if (ui.view === 'mp3') main.innerHTML = renderMp3Lab();
  }

  // ==================== EVENT DELEGATION ====================
  document.addEventListener('click', async (e) => {
    const target = e.target.closest('button, [data-open-lesson], #flashcardBox, #vtFlashcardBox');
    if (!target) return;

    // Navigation buttons
    if (target.matches('.nav-item[data-view]')) {
      navigate(target.dataset.view);
      return;
    }
    if (target.dataset.goView) {
      navigate(target.dataset.goView);
      return;
    }
    if (target.dataset.openLesson) {
      const id = parseInt(target.dataset.openLesson, 10);
      if (id >= 1 && id <= LESSONS.length) navigate('lesson', id);
      return;
    }

    // Mobile sidebar & theme
    if (target.id === 'openSidebarBtn') {
      document.getElementById('sidebar').classList.add('open');
      return;
    }
    if (target.id === 'closeSidebarBtn') {
      document.getElementById('sidebar').classList.remove('open');
      return;
    }
    if (target.id === 'themeToggleBtn') {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyPreferences();
      saveState();
      return;
    }

    // Export progress
    if (target.id === 'exportProgressBtn') {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `minna-n5-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      window.showToast('Đã tải file sao lưu tiến độ học!');
      return;
    }

    // Speak button
    if (target.dataset.speak) {
      const rate = target.dataset.rate ? parseFloat(target.dataset.rate) : undefined;
      window.SpeechEngine.speak(target.dataset.speak, { rate });
      return;
    }
    if (target.id === 'stopSpeechBtn') {
      window.SpeechEngine.stop();
      return;
    }

    // Kana tabs & quiz
    if (target.dataset.kanaTab) {
      ui.kanaScript = target.dataset.kanaTab;
      render();
      return;
    }
    if (target.dataset.kanaQuizStart) {
      startKanaQuiz(target.dataset.kanaQuizStart);
      render();
      return;
    }
    if (target.dataset.kanaAnswer && ui.kanaQuiz) {
      const qz = ui.kanaQuiz;
      const item = qz.items[qz.idx];
      qz.chosen = target.dataset.kanaAnswer;
      if (qz.chosen === item.ro) qz.score += 1;
      window.SpeechEngine.speak(item.ch);
      render();
      return;
    }
    if (target.id === 'nextKanaQuizBtn' && ui.kanaQuiz) {
      ui.kanaQuiz.idx += 1;
      ui.kanaQuiz.chosen = null;
      render();
      return;
    }

    // Lesson tabs & completion
    if (target.dataset.lessonTab) {
      window.SpeechEngine.stop();
      window.SpeechEngine.stopRecognition();
      ui.isRecordingRec = false;
      ui.lessonTab = target.dataset.lessonTab;
      render();
      return;
    }
    if (target.id === 'toggleLessonDoneBtn') {
      const id = state.currentLessonId;
      const idx = state.completedLessons.indexOf(id);
      if (idx >= 0) {
        state.completedLessons.splice(idx, 1);
        window.showToast(`Đã bỏ đánh dấu hoàn thành Bài ${id}.`);
      } else {
        state.completedLessons.push(id);
        window.showToast(`Chúc mừng bạn đã hoàn thành Bài ${id}! 🎉`);
      }
      saveState();
      render();
      return;
    }

    // Vocab mode, flashcards, mastery
    if (target.dataset.vocabMode) {
      ui.vocabMode = target.dataset.vocabMode;
      ui.fcFlipped = false;
      render();
      return;
    }
    if (target.id === 'flashcardBox') {
      ui.fcFlipped = !ui.fcFlipped;
      render();
      return;
    }
    if (target.id === 'fcPrevBtn') {
      const lesson = getLesson(state.currentLessonId);
      let pool = ui.fcOnlyUnmastered
        ? lesson.vocab.filter(v => !state.masteredVocab[vocabKey(lesson.id, v.kana)])
        : lesson.vocab;
      if (ui.fcKanjiOnly) pool = pool.filter(v => v.kanji && v.kanji.trim());
      const len = pool.length;
      ui.fcIndex = (ui.fcIndex - 1 + Math.max(1, len)) % Math.max(1, len);
      ui.fcFlipped = false;
      render();
      return;
    }
    if (target.id === 'fcNextBtn') {
      const lesson = getLesson(state.currentLessonId);
      let pool = ui.fcOnlyUnmastered
        ? lesson.vocab.filter(v => !state.masteredVocab[vocabKey(lesson.id, v.kana)])
        : lesson.vocab;
      if (ui.fcKanjiOnly) pool = pool.filter(v => v.kanji && v.kanji.trim());
      const len = pool.length;
      ui.fcIndex = (ui.fcIndex + 1) % Math.max(1, len);
      ui.fcFlipped = false;
      render();
      return;
    }
    if (target.id === 'fcResetFilterBtn') {
      ui.fcOnlyUnmastered = false;
      ui.fcKanjiOnly = false;
      ui.fcIndex = 0;
      render();
      return;
    }
    if (target.dataset.toggleMaster) {
      const key = vocabKey(state.currentLessonId, target.dataset.toggleMaster);
      state.masteredVocab[key] = !state.masteredVocab[key];
      saveState();
      render();
      return;
    }
    if (target.id === 'playAllVocabBtn') {
      const lesson = getLesson(state.currentLessonId);
      window.showToast('Đang đọc toàn bộ từ vựng của bài...');
      window.SpeechEngine.speakSequence(lesson.vocab.map(v => v.kana));
      return;
    }

    // Dialogue sequential playback
    if (target.id === 'playDialogueBtn') {
      const lesson = getLesson(state.currentLessonId);
      window.SpeechEngine.speakSequence(
        lesson.dialogue.map(d => d.jp),
        (activeIdx) => {
          document.querySelectorAll('.dialogue-line').forEach(el => {
            el.classList.toggle('playing', parseInt(el.dataset.dialogueIdx, 10) === activeIdx);
          });
        }
      );
      return;
    }

    // Exercise interactions
    if (target.dataset.exMode) {
      initLessonExercises(getLesson(state.currentLessonId), target.dataset.exMode);
      render();
      return;
    }
    if (target.dataset.exMcq !== undefined && ui.exerciseSession) {
      const ses = ui.exerciseSession;
      const q = ses.questions[ses.idx];
      const chosen = parseInt(target.dataset.exMcq, 10);
      ses.answered = true;
      ses.chosenValue = chosen;
      ses.isCorrect = chosen === q.answer;
      state.quizStats.answered += 1;
      if (ses.isCorrect) { ses.score += 1; state.quizStats.correct += 1; }
      saveState();
      render();
      return;
    }
    if (target.dataset.exFill !== undefined && ui.exerciseSession) {
      const ses = ui.exerciseSession;
      const q = ses.questions[ses.idx];
      const chosen = target.dataset.exFill;
      ses.answered = true;
      ses.chosenValue = chosen;
      ses.isCorrect = chosen === q.answer;
      state.quizStats.answered += 1;
      if (ses.isCorrect) { ses.score += 1; state.quizStats.correct += 1; }
      saveState();
      render();
      return;
    }
    if (target.dataset.orderPick !== undefined && ui.exerciseSession) {
      const q = ui.exerciseSession.questions[ui.exerciseSession.idx];
      const ti = parseInt(target.dataset.orderPick, 10);
      if (!q.pickedIndices.includes(ti)) q.pickedIndices.push(ti);
      render();
      return;
    }
    if (target.dataset.orderRemove !== undefined && ui.exerciseSession) {
      const q = ui.exerciseSession.questions[ui.exerciseSession.idx];
      const pos = parseInt(target.dataset.orderRemove, 10);
      q.pickedIndices.splice(pos, 1);
      render();
      return;
    }
    if (target.id === 'clearOrderBtn' && ui.exerciseSession) {
      ui.exerciseSession.questions[ui.exerciseSession.idx].pickedIndices = [];
      render();
      return;
    }
    if (target.id === 'checkOrderBtn' && ui.exerciseSession) {
      const ses = ui.exerciseSession;
      const q = ses.questions[ses.idx];
      const built = q.pickedIndices.map(i => q.shuffledTiles[i]).join(' ').replace(/\s+/g, '');
      const expected = q.answer.replace(/\s+/g, '');
      ses.answered = true;
      ses.isCorrect = built === expected;
      state.quizStats.answered += 1;
      if (ses.isCorrect) { ses.score += 1; state.quizStats.correct += 1; }
      saveState();
      window.SpeechEngine.speak(q.answer);
      render();
      return;
    }
    if (target.id === 'nextExBtn' && ui.exerciseSession) {
      ui.exerciseSession.idx += 1;
      ui.exerciseSession.answered = false;
      ui.exerciseSession.chosenValue = null;
      render();
      return;
    }

    // Listening interactions
    if (target.id === 'toggleListenScriptBtn' && ui.listeningSession) {
      ui.listeningSession.showScript = !ui.listeningSession.showScript;
      render();
      return;
    }
    if (target.dataset.listenAnswer !== undefined && ui.listeningSession) {
      const ses = ui.listeningSession;
      const item = ses.items[ses.idx];
      const chosen = parseInt(target.dataset.listenAnswer, 10);
      ses.chosen = chosen;
      state.quizStats.answered += 1;
      if (chosen === item.answer) { ses.score += 1; state.quizStats.correct += 1; }
      saveState();
      render();
      return;
    }
    if (target.id === 'nextListenBtn' && ui.listeningSession) {
      ui.listeningSession.idx += 1;
      ui.listeningSession.chosen = null;
      ui.listeningSession.showScript = false;
      render();
      return;
    }
    if (target.id === 'restartListenBtn') {
      initListeningSession(getLesson(state.currentLessonId));
      render();
      return;
    }

    // Speaking interactions
    if (target.id === 'startSpeakRecBtn') {
      if (ui.isRecordingRec) {
        window.SpeechEngine.stopRecognition();
        ui.isRecordingRec = false;
        render();
        return;
      }
      const lesson = getLesson(state.currentLessonId);
      const p = lesson.speaking[ui.speakingIndex];
      ui.speakingResult = null;
      ui.isRecordingRec = true;
      render();
      window.SpeechEngine.startRecognition({
        onInterim: (txt) => {
          const st = document.getElementById('speakStatusText');
          if (st) st.textContent = `🎙️ Đang nghe: 「${txt}」`;
        },
        onResult: (spoken) => {
          const evalRes = window.SpeechEngine.scoreJapaneseSpeech(spoken, p.jp);
          ui.speakingResult = { spoken, score: evalRes.score };
          ui.isRecordingRec = false;
          render();
        },
        onError: (msg) => {
          ui.speakingResult = { error: msg };
          ui.isRecordingRec = false;
          render();
        },
        onEnd: () => {
          if (ui.isRecordingRec) {
            ui.isRecordingRec = false;
            render();
          }
        }
      });
      return;
    }
    if (target.id === 'toggleSelfRecordBtn') {
      const started = await window.SpeechEngine.toggleAudioRecorder(
        (url) => {
          ui.selfAudioUrl = url;
          ui.isRecordingSelf = false;
          render();
          window.showToast('Đã lưu bản ghi âm của bạn! Bấm phát để so sánh.');
        },
        (err) => {
          ui.isRecordingSelf = false;
          window.showToast(err);
          render();
        }
      );
      ui.isRecordingSelf = started;
      render();
      return;
    }
    if (target.id === 'prevSpeakBtn') {
      ui.speakingIndex = Math.max(0, ui.speakingIndex - 1);
      ui.speakingResult = null;
      ui.selfAudioUrl = null;
      render();
      return;
    }
    if (target.id === 'nextSpeakBtn') {
      const len = (getLesson(state.currentLessonId).speaking || []).length;
      ui.speakingIndex = Math.min(len - 1, ui.speakingIndex + 1);
      ui.speakingResult = null;
      ui.selfAudioUrl = null;
      render();
      return;
    }

    // Review / Mock test
    if (target.id === 'startReviewBtn') {
      const from = parseInt(document.getElementById('revFrom').value, 10);
      const to = parseInt(document.getElementById('revTo').value, 10);
      const count = parseInt(document.getElementById('revCount').value, 10);
      buildReviewSession(Math.min(from, to), Math.max(from, to), count);
      render();
      return;
    }
    if (target.dataset.quickReview) {
      const [f, t, c] = target.dataset.quickReview.split(',').map(Number);
      buildReviewSession(f, t, c);
      render();
      return;
    }
    if (target.dataset.revAnswer !== undefined && ui.reviewSession) {
      const rev = ui.reviewSession;
      const q = rev.questions[rev.idx];
      const chosen = parseInt(target.dataset.revAnswer, 10);
      rev.chosen = chosen;
      state.quizStats.answered += 1;
      if (chosen === q.answer) {
        rev.score += 1;
        state.quizStats.correct += 1;
      } else {
        rev.mistakes.push(q);
      }
      saveState();
      render();
      return;
    }
    if (target.id === 'nextRevBtn' && ui.reviewSession) {
      ui.reviewSession.idx += 1;
      ui.reviewSession.chosen = null;
      render();
      return;
    }
    if (target.id === 'resetReviewSetupBtn') {
      ui.reviewSession = null;
      render();
      return;
    }

    // Vocabulary & Kanji Test + Flashcard + Match Center interactions
    if (target.dataset.quickVtLesson) {
      const lid = parseInt(target.dataset.quickVtLesson, 10);
      ui.vtConfig.activity = 'test';
      ui.vtConfig.selectedLessons = [lid];
      ui.vtConfig.onlyUnmastered = false;
      ui.vtSession = null;
      ui.vtFlashcard = null;
      ui.vtMatch = null;
      stopMatchTimer();
      navigate('vocabtest');
      return;
    }
    if (target.dataset.quickMatchLesson) {
      const lid = parseInt(target.dataset.quickMatchLesson, 10);
      ui.vtConfig.activity = 'match';
      ui.vtConfig.selectedLessons = [lid];
      ui.vtConfig.onlyUnmastered = false;
      ui.vtSession = null;
      ui.vtFlashcard = null;
      navigate('vocabtest');
      if (buildMatchGame()) render();
      return;
    }
    if (target.dataset.vtActivity) {
      ui.vtConfig.activity = target.dataset.vtActivity;
      ui.vtSession = null;
      ui.vtFlashcard = null;
      ui.vtMatch = null;
      stopMatchTimer();
      render();
      return;
    }
    if (target.dataset.vtMatchType) {
      ui.vtConfig.matchType = target.dataset.vtMatchType;
      render();
      return;
    }
    if (target.id === 'startVocabMatchBtn' || target.id === 'vtMatchNewRoundBtn') {
      if (buildMatchGame()) render();
      return;
    }
    if (target.id === 'vtMatchReplaySameBtn' && ui.vtMatch) {
      const sameItems = ui.vtMatch.items.slice();
      if (buildMatchGame(sameItems)) render();
      return;
    }
    if (target.id === 'vtMatchMarkAllMasteredBtn' && ui.vtMatch) {
      let count = 0;
      ui.vtMatch.items.forEach(item => {
        const key = vocabKey(item.lessonId, item.kana);
        if (!state.masteredVocab[key]) {
          state.masteredVocab[key] = true;
          count += 1;
        }
      });
      saveState();
      window.showToast(`Đã đánh dấu thêm ${count} từ vào danh sách Đã thuộc! 🎉`);
      render();
      return;
    }
    if (target.dataset.matchUid) {
      handleMatchTileClick(target.dataset.matchUid);
      return;
    }
    if (target.dataset.vtFcFront) {
      ui.vtConfig.fcFront = target.dataset.vtFcFront;
      render();
      return;
    }
    if (target.dataset.vtToggleLesson) {
      const lid = parseInt(target.dataset.vtToggleLesson, 10);
      const arr = ui.vtConfig.selectedLessons;
      const idx = arr.indexOf(lid);
      if (idx >= 0) arr.splice(idx, 1);
      else arr.push(lid);
      arr.sort((a, b) => a - b);
      render();
      return;
    }
    if (target.dataset.vtPreset) {
      const p = target.dataset.vtPreset;
      if (p === 'current') ui.vtConfig.selectedLessons = [state.currentLessonId];
      else if (p === 'all') ui.vtConfig.selectedLessons = LESSONS.map(l => l.id);
      else if (p === 'none') ui.vtConfig.selectedLessons = [];
      else if (p.includes('-')) {
        const [a, b] = p.split('-').map(Number);
        ui.vtConfig.selectedLessons = LESSONS.filter(l => l.id >= a && l.id <= b).map(l => l.id);
      }
      render();
      return;
    }
    if (target.dataset.vtMode) {
      ui.vtConfig.mode = target.dataset.vtMode;
      render();
      return;
    }
    if (target.id === 'startVocabTestBtn' || target.id === 'vtRestartSameBtn') {
      if (buildVocabTest()) {
        render();
        const inp = document.getElementById('vtTypingInput');
        if (inp) inp.focus();
      }
      return;
    }
    if (target.id === 'startVocabFlashcardBtn') {
      if (buildVocabFlashcards()) render();
      return;
    }
    if (target.id === 'vtBackSetupBtn') {
      window.SpeechEngine.stop();
      stopMatchTimer();
      ui.vtSession = null;
      ui.vtFlashcard = null;
      ui.vtMatch = null;
      render();
      return;
    }
    if (target.id === 'vtFlashcardBox' && ui.vtFlashcard) {
      ui.vtFlashcard.flipped = !ui.vtFlashcard.flipped;
      render();
      return;
    }
    if (target.id === 'vtFcPrevBtn' && ui.vtFlashcard) {
      ui.vtFlashcard.idx = Math.max(0, ui.vtFlashcard.idx - 1);
      ui.vtFlashcard.flipped = false;
      render();
      return;
    }
    if (target.id === 'vtFcNextBtn' && ui.vtFlashcard) {
      if (ui.vtFlashcard.idx + 1 < ui.vtFlashcard.cards.length) {
        ui.vtFlashcard.idx += 1;
        ui.vtFlashcard.flipped = false;
      } else {
        ui.vtFlashcard.finished = true;
      }
      render();
      return;
    }
    if (target.id === 'vtFcShuffleBtn' && ui.vtFlashcard) {
      ui.vtFlashcard.cards = shuffle(ui.vtFlashcard.cards);
      ui.vtFlashcard.idx = 0;
      ui.vtFlashcard.flipped = false;
      window.showToast('Đã xáo trộn lại toàn bộ bộ thẻ!');
      render();
      return;
    }
    if (target.id === 'vtFcShuffleRestartBtn' && ui.vtFlashcard) {
      ui.vtFlashcard.cards = shuffle(ui.vtFlashcard.cards);
      ui.vtFlashcard.idx = 0;
      ui.vtFlashcard.flipped = false;
      ui.vtFlashcard.finished = false;
      render();
      return;
    }
    if (target.id === 'vtFcMarkRetryBtn' && ui.vtFlashcard) {
      const card = ui.vtFlashcard.cards[ui.vtFlashcard.idx];
      const key = vocabKey(card.lessonId, card.kana);
      if (ui.vtFlashcard.retryKeys[key]) delete ui.vtFlashcard.retryKeys[key];
      else ui.vtFlashcard.retryKeys[key] = card;
      render();
      return;
    }
    if (target.id === 'vtFcMarkMasterBtn' && ui.vtFlashcard) {
      const card = ui.vtFlashcard.cards[ui.vtFlashcard.idx];
      const key = vocabKey(card.lessonId, card.kana);
      state.masteredVocab[key] = !state.masteredVocab[key];
      if (state.masteredVocab[key]) delete ui.vtFlashcard.retryKeys[key];
      saveState();
      render();
      return;
    }
    if (target.id === 'vtFcRetryMarkedBtn' && ui.vtFlashcard) {
      const list = Object.values(ui.vtFlashcard.retryKeys);
      if (buildVocabFlashcards(list)) render();
      return;
    }
    if (target.dataset.vtOpt !== undefined && ui.vtSession && !ui.vtSession.answered) {
      const ses = ui.vtSession;
      const q = ses.questions[ses.idx];
      const chosen = parseInt(target.dataset.vtOpt, 10);
      ses.answered = true;
      ses.chosenIdx = chosen;
      ses.isCorrect = chosen === q.answerIdx;
      state.quizStats.answered += 1;
      if (ses.isCorrect) {
        ses.score += 1;
        state.quizStats.correct += 1;
        ses.correctItems.push(q.item);
      } else {
        ses.wrongItems.push(q.item);
      }
      if (ui.vtConfig.autoSpeak) window.SpeechEngine.speak(q.item.kana);
      saveState();
      render();
      return;
    }
    if (target.id === 'vtSubmitTypeBtn' && ui.vtSession && !ui.vtSession.answered) {
      const ses = ui.vtSession;
      const q = ses.questions[ses.idx];
      const inp = document.getElementById('vtTypingInput');
      const val = inp ? inp.value : ses.typedValue;
      if (!val.trim()) {
        window.showToast('Hãy nhập cách đọc Hiragana hoặc Romaji trước khi kiểm tra!');
        if (inp) inp.focus();
        return;
      }
      ses.typedValue = val;
      ses.answered = true;
      ses.isCorrect = checkVocabTyping(val, q.item);
      state.quizStats.answered += 1;
      if (ses.isCorrect) {
        ses.score += 1;
        state.quizStats.correct += 1;
        ses.correctItems.push(q.item);
      } else {
        ses.wrongItems.push(q.item);
      }
      if (ui.vtConfig.autoSpeak) window.SpeechEngine.speak(q.item.kana);
      saveState();
      render();
      return;
    }
    if (target.id === 'vtNextBtn' && ui.vtSession) {
      const ses = ui.vtSession;
      ses.idx += 1;
      ses.answered = false;
      ses.chosenIdx = null;
      ses.typedValue = '';
      render();
      if (ses.idx < ses.questions.length) {
        const nextQ = ses.questions[ses.idx];
        if (nextQ.mode === 'listen' || (ui.vtConfig.autoSpeak && nextQ.mode === 'jp2vi')) {
          window.SpeechEngine.speak(nextQ.item.kana);
        }
        const inp = document.getElementById('vtTypingInput');
        if (inp) inp.focus();
      }
      return;
    }
    if (target.dataset.vtToggleMaster) {
      const [lidStr, kana] = target.dataset.vtToggleMaster.split(':::');
      const key = vocabKey(parseInt(lidStr, 10), kana);
      state.masteredVocab[key] = !state.masteredVocab[key];
      saveState();
      render();
      return;
    }
    if (target.id === 'vtRetryWrongBtn' && ui.vtSession) {
      const wrongs = ui.vtSession.wrongItems.slice();
      if (buildVocabTest(wrongs)) {
        render();
        const inp = document.getElementById('vtTypingInput');
        if (inp) inp.focus();
      }
      return;
    }
    if (target.id === 'vtFlashcardWrongBtn' && ui.vtSession) {
      const wrongs = ui.vtSession.wrongItems.slice();
      if (buildVocabFlashcards(wrongs)) render();
      return;
    }
    if (target.id === 'vtMarkCorrectMasteredBtn' && ui.vtSession) {
      let count = 0;
      ui.vtSession.correctItems.forEach(item => {
        const key = vocabKey(item.lessonId, item.kana);
        if (!state.masteredVocab[key]) {
          state.masteredVocab[key] = true;
          count += 1;
        }
      });
      saveState();
      window.showToast(`Đã đánh dấu thêm ${count} từ vào danh sách Đã thuộc! 🎉`);
      render();
      return;
    }

    // MP3 Player Lab controls
    if (target.dataset.mp3Seek) {
      const audio = document.getElementById('audio_' + target.dataset.mp3Seek);
      if (audio) audio.currentTime = Math.max(0, audio.currentTime + parseFloat(target.dataset.delta));
      return;
    }
    if (target.dataset.mp3Rate) {
      const audio = document.getElementById('audio_' + target.dataset.mp3Rate);
      if (audio) {
        audio.playbackRate = parseFloat(target.dataset.rate);
        window.showToast(`Tốc độ phát MP3: ${audio.playbackRate}x`);
      }
      return;
    }
    if (target.dataset.mp3SetA) {
      const id = target.dataset.mp3SetA;
      const audio = document.getElementById('audio_' + id);
      if (audio) {
        abLoopState = { activeId: id, a: audio.currentTime, b: null };
        const lbl = document.getElementById('abLabel_' + id);
        if (lbl) lbl.textContent = `A: ${audio.currentTime.toFixed(1)}s`;
        window.showToast(`Đã đặt điểm A tại ${audio.currentTime.toFixed(1)} giây`);
      }
      return;
    }
    if (target.dataset.mp3SetB) {
      const id = target.dataset.mp3SetB;
      const audio = document.getElementById('audio_' + id);
      if (audio && abLoopState.activeId === id && abLoopState.a !== null && audio.currentTime > abLoopState.a) {
        abLoopState.b = audio.currentTime;
        audio.ontimeupdate = () => {
          if (abLoopState.activeId === id && abLoopState.b !== null && audio.currentTime >= abLoopState.b) {
            audio.currentTime = abLoopState.a;
          }
        };
        const lbl = document.getElementById('abLabel_' + id);
        if (lbl) lbl.textContent = `🔁 Lặp ${abLoopState.a.toFixed(1)}s → ${abLoopState.b.toFixed(1)}s`;
        audio.currentTime = abLoopState.a;
        audio.play();
      } else {
        window.showToast('Hãy đặt điểm A trước, rồi cho chạy qua điểm A mới bấm đặt B!');
      }
      return;
    }
    if (target.dataset.mp3ClearAb) {
      const id = target.dataset.mp3ClearAb;
      abLoopState = { a: null, b: null, activeId: null };
      const lbl = document.getElementById('abLabel_' + id);
      if (lbl) lbl.textContent = '';
      window.showToast('Đã tắt chế độ lặp đoạn A–B.');
      return;
    }
  });

  // Change / Input listeners
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.id === 'toggleRomaji') {
      state.showRomaji = t.checked;
      applyPreferences();
      saveState();
    } else if (t.id === 'toggleKanji') {
      state.showKanji = t.checked;
      applyPreferences();
      saveState();
    } else if (t.id === 'fcOnlyUnmasteredChk') {
      ui.fcOnlyUnmastered = t.checked;
      ui.fcIndex = 0;
      ui.fcFlipped = false;
      render();
    } else if (t.id === 'fcKanjiOnlyChk') {
      ui.fcKanjiOnly = t.checked;
      ui.fcIndex = 0;
      ui.fcFlipped = false;
      render();
    } else if (t.id === 'toggleDialogueVi') {
      ui.hideDialogueVi = t.checked;
      render();
    } else if (t.id === 'vtCountSelect') {
      ui.vtConfig.count = parseInt(t.value, 10);
      render();
    } else if (t.id === 'vtMatchPairsSelect') {
      ui.vtConfig.matchPairs = parseInt(t.value, 10);
      render();
    } else if (t.id === 'vtOnlyKanjiChk') {
      ui.vtConfig.onlyKanji = t.checked;
      render();
    } else if (t.id === 'vtOnlyUnmasteredChk') {
      ui.vtConfig.onlyUnmastered = t.checked;
      render();
    } else if (t.id === 'vtAutoSpeakChk') {
      ui.vtConfig.autoSpeak = t.checked;
    } else if (t.id === 'importProgressInput' && t.files && t.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = Object.assign(state, parsed);
          saveState();
          applyPreferences();
          render();
          window.showToast('Đã khôi phục tiến độ học thành công!');
        } catch (_) {
          window.showToast('File sao lưu không hợp lệ.');
        }
      };
      reader.readAsText(t.files[0]);
    } else if (t.id === 'mp3FileInput' && t.files && t.files.length) {
      Array.from(t.files).forEach((file, idx) => {
        ui.mp3CustomFiles.push({
          id: 'custom_' + Date.now() + '_' + idx,
          title: file.name,
          src: URL.createObjectURL(file)
        });
      });
      window.showToast(`Đã thêm ${t.files.length} file nghe MP3!`);
      render();
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'vocabSearchInput') {
      ui.vocabSearch = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const inp = document.getElementById('vocabSearchInput');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(pos, pos);
      }
    }
  });

  // Keyboard shortcuts for Flashcards & Vocab Test
  document.addEventListener('keydown', (e) => {
    if (ui.view === 'vocabtest' && ui.vtFlashcard && !ui.vtFlashcard.finished) {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        ui.vtFlashcard.flipped = !ui.vtFlashcard.flipped;
        render();
      } else if (e.code === 'ArrowRight') {
        const btn = document.getElementById('vtFcNextBtn');
        if (btn) btn.click();
      } else if (e.code === 'ArrowLeft') {
        const btn = document.getElementById('vtFcPrevBtn');
        if (btn) btn.click();
      } else if (e.key.toLowerCase() === 's') {
        const card = ui.vtFlashcard.cards[ui.vtFlashcard.idx];
        if (card) window.SpeechEngine.speak(card.kana);
      }
      return;
    }

    if (ui.view === 'vocabtest' && ui.vtSession && ui.vtSession.idx < ui.vtSession.questions.length) {
      const ses = ui.vtSession;
      if (e.key === 'Enter') {
        if (!ses.answered) {
          const submitBtn = document.getElementById('vtSubmitTypeBtn');
          if (submitBtn) {
            e.preventDefault();
            submitBtn.click();
          }
        } else {
          const nextBtn = document.getElementById('vtNextBtn');
          if (nextBtn) {
            e.preventDefault();
            nextBtn.click();
          }
        }
        return;
      }
      if (!ses.answered && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        if (['1', '2', '3', '4'].includes(e.key)) {
          const optBtn = document.querySelector(`[data-vt-opt="${parseInt(e.key, 10) - 1}"]`);
          if (optBtn) {
            e.preventDefault();
            optBtn.click();
          }
        }
      }
      return;
    }

    if (ui.view !== 'lesson' || ui.lessonTab !== 'vocab' || ui.vocabMode !== 'flashcard') return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if (e.code === 'Space') {
      e.preventDefault();
      ui.fcFlipped = !ui.fcFlipped;
      render();
    } else if (e.code === 'ArrowRight') {
      const btn = document.getElementById('fcNextBtn');
      if (btn) btn.click();
    } else if (e.code === 'ArrowLeft') {
      const btn = document.getElementById('fcPrevBtn');
      if (btn) btn.click();
    }
  });

  // Boot app
  window.addEventListener('DOMContentLoaded', () => {
    applyPreferences();
    updateSidebarMeta();
    render();
  });
})();
