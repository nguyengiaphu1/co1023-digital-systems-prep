/* ==========================================================================
   CO1023 Digital Systems — Main SPA Controller
   Modes: Practice (200 Qs) | Mock Exam (90m) | Infinite Generator | Browse
   + Slide-Over IC 74xx & Traps Drawer + ColorOS 17 Glass/Theme Controls
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'co1023_ds_prep_v1';
  const LETTERS = ['A', 'B', 'C', 'D'];

  // Combine all 4 verified question bank parts
  const ALL_QUESTIONS = []
    .concat(window.DS_QUESTIONS_P1 || [])
    .concat(window.DS_QUESTIONS_P2 || [])
    .concat(window.DS_QUESTIONS_P3 || [])
    .concat(window.DS_QUESTIONS_P4 || []);

  const CATEGORIES = window.DS_CATEGORIES || [];
  const CAT_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

  // Persistent State
  const state = {
    mode: 'practice',
    theme: 'light',
    wallpaper: 'warm',
    blur: 14,
    motion: true,
    // Practice
    order: ALL_QUESTIONS.map((q) => q.id),
    answers: {},      // { [qId]: chosenIdx }
    revealed: {},     // { [qId]: true }
    flagged: {},      // { [qId]: true }
    catFilter: 'all',
    statusFilter: 'all',
    instantGrade: true,
    currentPos: 0,
    // Exam (runtime)
    examPreset: 'exam2024',
    examActive: false,
    examQuestions: [],
    examAnswers: {},
    examTimerSec: 0,
    examTotalSec: 0,
    examInterval: null,
    examTitle: '',
    examSubmitted: false,
    // Generator
    genType: 'all',
    genCurrent: null,
    genChosen: null,
    genStreak: 0,
    genRight: 0,
    genTotal: 0,
    genHistory: [],       // [{ uid, time, genId, badge, lo, stem, options, answer, chosen, isCorrect, diagram, exp }]
    genHistoryFilter: 'all',
    genHistoryOpen: {},
    // Browse
    browseQuery: '',
    browseCat: 'all',
    browseTag: 'all',
    browseShowAns: true,
    browseUserPick: {},
    browseOpenExp: {},
    // Guide Page (IC 74xx, Traps & Formulas)
    drawerTab: 'ics',
    drawerIcQuery: '',
    drawerIcFamily: 'all',
    drawerTrapCat: 'all'
  };

  // ==================== PERSISTENCE ====================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.theme) state.theme = saved.theme;
      if (saved.uiVersion >= 2) {
        if (saved.wallpaper) state.wallpaper = saved.wallpaper;
        if (typeof saved.blur === 'number') state.blur = saved.blur;
      }
      if (typeof saved.motion === 'boolean') state.motion = saved.motion;
      if (saved.answers && typeof saved.answers === 'object') state.answers = saved.answers;
      if (saved.revealed && typeof saved.revealed === 'object') state.revealed = saved.revealed;
      if (saved.flagged && typeof saved.flagged === 'object') state.flagged = saved.flagged;
      if (typeof saved.instantGrade === 'boolean') state.instantGrade = saved.instantGrade;
      if (Array.isArray(saved.order) && saved.order.length === ALL_QUESTIONS.length) {
        state.order = saved.order;
      }
      if (Array.isArray(saved.genHistory)) state.genHistory = saved.genHistory.slice(0, 100);
      if (typeof saved.genStreak === 'number') state.genStreak = saved.genStreak;
      if (typeof saved.genRight === 'number') state.genRight = saved.genRight;
      if (typeof saved.genTotal === 'number') state.genTotal = saved.genTotal;
    } catch (_) {
      /* ignore corrupt storage */
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        uiVersion: 2,
        theme: state.theme,
        wallpaper: state.wallpaper,
        blur: state.blur,
        motion: state.motion,
        answers: state.answers,
        revealed: state.revealed,
        flagged: state.flagged,
        instantGrade: state.instantGrade,
        order: state.order,
        genHistory: state.genHistory.slice(0, 100),
        genStreak: state.genStreak,
        genRight: state.genRight,
        genTotal: state.genTotal
      }));
    } catch (_) {
      /* ignore quota error */
    }
  }

  // ==================== HELPERS ====================
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getQById(id) {
    return ALL_QUESTIONS.find((q) => q.id === id);
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function showToast(msg) {
    const host = document.getElementById('toastHost');
    const el = document.createElement('div');
    el.className = 'toast-msg';
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 0.2s, transform 0.2s';
      setTimeout(() => el.remove(), 220);
    }, 2400);
  }

  let modalConfirmCallback = null;
  function openConfirmModal(title, message, confirmText, onConfirm) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalMessage').textContent = message;
    document.getElementById('modalConfirmBtn').textContent = confirmText || 'Xác nhận';
    modalConfirmCallback = onConfirm;
    document.getElementById('confirmModal').hidden = false;
  }
  function closeConfirmModal() {
    document.getElementById('confirmModal').hidden = true;
    modalConfirmCallback = null;
  }

  // ==================== APPEARANCE (COLOROS 17 GLASS) ====================
  function applyAppearance() {
    const root = document.documentElement;
    root.setAttribute('data-theme', state.theme);
    root.setAttribute('data-wallpaper', state.wallpaper);
    root.style.setProperty('--glass-blur', state.blur + 'px');
    root.classList.toggle('motion-paused', !state.motion);

    document.getElementById('blurSlider').value = String(state.blur);
    document.getElementById('blurValueLabel').textContent = state.blur + 'px';
    document.getElementById('motionToggle').checked = state.motion;

    const isDark = state.theme === 'dark';
    document.getElementById('themeToggleLabel').textContent = isDark ? 'Nền sáng' : 'Nền tối';
    document.getElementById('themeIcon').innerHTML = isDark
      ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
      : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';

    document.querySelectorAll('.wp-swatch').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.wp === state.wallpaper);
    });
  }

  // ==================== NAVIGATION & MODES ====================
  function syncSegmentedThumb(containerId, thumbId, activeSelector, instant) {
    const container = document.getElementById(containerId);
    const thumb = document.getElementById(thumbId);
    if (!container || !thumb) return;
    const active = container.querySelector(activeSelector);
    if (!active || active.offsetWidth === 0) return;

    const left = active.offsetLeft;
    const width = active.offsetWidth;
    const shouldSnap = instant || !thumb.classList.contains('ready');

    if (shouldSnap) {
      thumb.classList.add('no-transition');
      thumb.style.width = width + 'px';
      thumb.style.transform = `translate3d(${left}px, 0, 0)`;
      // Force layout before re-enabling transitions so initial paint does not slide in
      void thumb.offsetWidth;
      thumb.classList.add('ready');
      container.classList.add('has-thumb');
      requestAnimationFrame(() => thumb.classList.remove('no-transition'));
    } else {
      thumb.style.width = width + 'px';
      thumb.style.transform = `translate3d(${left}px, 0, 0)`;
    }
  }

  function switchMode(mode, updateHash) {
    if (!['practice', 'exam', 'generator', 'browse', 'guide'].includes(mode)) mode = 'practice';
    if (mode === 'guide' && state.examActive) {
      showToast('Đang trong phòng thi — trang IC 74xx & Bẫy đã tạm khóa!');
      return;
    }
    state.mode = mode;

    document.querySelectorAll('.mode-tab').forEach((tab) => {
      const active = tab.dataset.mode === mode;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    syncSegmentedThumb('modeTabs', 'modeTabThumb', '.mode-tab.active', updateHash === false);

    ['practice', 'exam', 'generator', 'browse', 'guide'].forEach((m) => {
      const sec = document.getElementById('view-' + m);
      if (!sec) return;
      sec.hidden = m !== mode;
      sec.classList.toggle('active', m === mode);
    });

    if (updateHash !== false) {
      try { history.replaceState(null, '', '#' + mode); } catch (_) { /* ignore */ }
    }

    if (mode === 'practice') renderPractice();
    else if (mode === 'generator') {
      if (!state.genCurrent) loadNextGeneratedQuestion();
      renderGenerator();
    } else if (mode === 'browse') renderBrowse();
    else if (mode === 'guide') renderGuidePage(true);
  }

  // ==================== PRACTICE MODE ====================
  function populateCategoryDropdowns() {
    const counts = {};
    ALL_QUESTIONS.forEach((q) => { counts[q.cat] = (counts[q.cat] || 0) + 1; });

    const html = [
      `<option value="all">Tất cả 8 Dạng bài (${ALL_QUESTIONS.length} câu)</option>`,
      ...CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.short)} (${counts[c.id] || 0})</option>`)
    ].join('');

    document.getElementById('catFilter').innerHTML = html;
    document.getElementById('browseCatFilter').innerHTML = html;
    document.getElementById('tabPracticeCount').textContent = String(ALL_QUESTIONS.length);
    document.getElementById('statTotal').textContent = '/' + ALL_QUESTIONS.length;
  }

  function getFilteredPracticeIds() {
    return state.order.filter((id) => {
      const q = getQById(id);
      if (!q) return false;
      if (state.catFilter !== 'all' && String(q.cat) !== String(state.catFilter)) return false;

      const ans = state.answers[id];
      const hasAns = ans !== undefined;
      const isCorrect = hasAns && ans === q.answer;
      const isWrong = hasAns && ans !== q.answer;

      switch (state.statusFilter) {
        case 'unanswered': return !hasAns;
        case 'correct': return isCorrect;
        case 'wrong': return isWrong;
        case 'flagged': return !!state.flagged[id];
        case 'exam2024': return !!q.isExam2024;
        case 'trap': return !!q.isTrap;
        case 'blindIC': return !!q.isBlindIC;
        case 'pdfFixed': return !!q.pdfFixed;
        case 'svg': return !!q.diagram;
        default: return true;
      }
    });
  }

  function updatePracticeStats() {
    let answered = 0, correct = 0, wrong = 0, flagged = 0;
    ALL_QUESTIONS.forEach((q) => {
      if (state.flagged[q.id]) flagged++;
      if (state.answers[q.id] !== undefined) {
        answered++;
        if (state.answers[q.id] === q.answer) correct++;
        else wrong++;
      }
    });
    const pct = ALL_QUESTIONS.length ? Math.round((answered / ALL_QUESTIONS.length) * 100) : 0;
    document.getElementById('statAnswered').textContent = String(answered);
    document.getElementById('statCorrect').textContent = String(correct);
    document.getElementById('statWrong').textContent = String(wrong);
    document.getElementById('statFlagged').textContent = String(flagged);
    document.getElementById('progressPercent').textContent = pct + '%';
    document.getElementById('progressBarFill').style.width = pct + '%';
  }

  function extractStepsFromCore(coreText) {
    if (!coreText) return [];
    // Split cleanly when static explanations contain explicit "Bước 1:" or "•" bullet segments
    if (/Bước\s*1\s*[:—–-]/i.test(coreText)) {
      return coreText.split(/(?=Bước\s*\d+\s*[:—–-]|Kiểm tra)/i).map((s) => s.trim()).filter(Boolean);
    }
    if (coreText.includes(' • ')) {
      return coreText.split(' • ').map((s) => s.trim()).filter(Boolean);
    }
    return [];
  }

  function renderExplanationHTML(q, showPdfNote) {
    const pdfBanner = (showPdfNote && q.pdfFixed)
      ? `<div class="exp-warn"><strong>⚠️ Cảnh báo lỗi key PDF 2024:</strong> File đề scan gốc của sinh viên đã highlight sai đáp án câu này. Đáp án hiển thị ở đây đã được kiểm chứng toán học 100%!</div>`
      : '';

    const explicitSteps = Array.isArray(q.exp.steps) && q.exp.steps.length ? q.exp.steps : null;
    const autoSteps = explicitSteps ? null : extractStepsFromCore(q.exp.core);
    const stepsList = explicitSteps || (autoSteps && autoSteps.length >= 2 ? autoSteps : null);

    const coreBlock = explicitSteps
      ? `<div class="exp-section"><strong>Bản chất bài toán:</strong> ${esc(q.exp.core)}</div>`
      : (stepsList ? '' : `<div class="exp-section"><strong>Bản chất &amp; Phân tích:</strong> ${esc(q.exp.core)}</div>`);

    const stepsHtml = stepsList
      ? `
        <ol class="exp-steps">
          ${stepsList.map((st, idx) => `
            <li class="exp-step-item">
              <span class="exp-step-num">${idx + 1}</span>
              <span class="exp-step-text">${esc(st)}</span>
            </li>
          `).join('')}
        </ol>
      `
      : '';

    const distractorsHtml = q.exp.distractors
      ? `
        <div class="exp-distractors">
          <strong>Phân tích bẫy &amp; phương án nhiễu:</strong>
          <div class="exp-distractor-lines">${esc(q.exp.distractors)}</div>
        </div>
      `
      : '';

    return `
      <div class="exp-box">
        <div class="exp-head">
          <span class="exp-title">Lời giải chi tiết từng bước</span>
          <span class="pill">${esc(q.source || q.lo || 'CO1023')}</span>
        </div>
        ${pdfBanner}
        ${coreBlock}
        ${stepsHtml}
        <div class="exp-tip"><strong>Mẹo làm nhanh 3 giây:</strong> ${esc(q.exp.tip)}</div>
        ${distractorsHtml}
      </div>
    `;
  }

  function renderPractice() {
    updatePracticeStats();
    const ids = getFilteredPracticeIds();
    const card = document.getElementById('practiceQuestionCard');
    const navGrid = document.getElementById('practiceNavGrid');
    document.getElementById('navCountLabel').textContent = `${ids.length} câu`;

    if (ids.length === 0) {
      card.innerHTML = `
        <div class="empty-state">
          <h3>Không có câu hỏi nào khớp bộ lọc hiện tại</h3>
          <p class="muted-text">Hãy đổi lại bộ lọc Dạng bài hoặc Trạng thái để tiếp tục luyện tập.</p>
          <button type="button" class="glass-btn btn-primary" id="clearFiltersBtn">Xoá bộ lọc</button>
        </div>
      `;
      navGrid.innerHTML = '';
      const btn = document.getElementById('clearFiltersBtn');
      if (btn) btn.addEventListener('click', () => {
        state.catFilter = 'all';
        state.statusFilter = 'all';
        document.getElementById('catFilter').value = 'all';
        document.getElementById('statusFilter').value = 'all';
        state.currentPos = 0;
        renderPractice();
      });
      return;
    }

    if (state.currentPos >= ids.length) state.currentPos = ids.length - 1;
    if (state.currentPos < 0) state.currentPos = 0;

    const q = getQById(ids[state.currentPos]);
    const chosen = state.answers[q.id];
    const isAnswered = chosen !== undefined;
    const isGraded = (isAnswered && state.instantGrade) || !!state.revealed[q.id];
    const isCorrect = isAnswered && chosen === q.answer;
    const isFlagged = !!state.flagged[q.id];
    const cat = CAT_MAP[q.cat];
    const svgHtml = q.diagram && window.DS_SVG ? window.DS_SVG.get(q.diagram) : '';

    const statusBadge = isGraded
      ? (isAnswered
        ? (isCorrect ? '<span class="pill pill-correct">✓ Chính xác</span>' : '<span class="pill pill-wrong">✕ Chưa đúng</span>')
        : '<span class="pill pill-accent">Đã mở đáp án</span>')
      : '';

    card.innerHTML = `
      <div class="q-header">
        <div class="q-pills">
          <span class="pill pill-num">Câu ${q.id} (${state.currentPos + 1}/${ids.length})</span>
          <span class="pill">${esc(cat ? cat.short : '')}</span>
          <span class="pill">${esc(q.lo)}</span>
          ${q.isExam2024 ? '<span class="pill pill-accent">Đề CK 2024</span>' : ''}
          ${q.isTrap ? '<span class="pill pill-trap">Bẫy / Boss</span>' : ''}
          ${q.isBlindIC ? '<span class="pill pill-accent">IC 74xx ẩn tên</span>' : ''}
          ${q.pdfFixed ? '<span class="pill pill-fixed">Đã sửa key PDF</span>' : ''}
          ${statusBadge}
        </div>
        <button type="button" class="bookmark-btn ${isFlagged ? 'flagged' : ''}" id="toggleFlagBtn" aria-pressed="${isFlagged}">
          <svg class="ic" viewBox="0 0 24 24" fill="${isFlagged ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          ${isFlagged ? 'Đã đánh dấu' : 'Đánh dấu'}
        </button>
      </div>

      <div class="q-source-line">
        <span>Nguồn: <strong>${esc(q.source)}</strong></span>
      </div>

      <p class="q-stem">${esc(q.stem)}</p>

      ${svgHtml ? `<div class="diagram-sheet">${svgHtml}</div>` : ''}

      <div class="options-list" role="radiogroup" aria-label="Các phương án trả lời">
        ${q.options.map((opt, idx) => {
          let cls = 'opt-btn';
          let tag = '';
          if (isGraded) {
            if (idx === q.answer) { cls += ' correct'; tag = '✓ Đúng'; }
            else if (idx === chosen) { cls += ' wrong'; tag = '✕ Bạn chọn'; }
          } else if (idx === chosen) {
            cls += ' selected';
            tag = 'Đã chọn';
          }
          const disabled = isGraded ? 'disabled' : '';
          return `
            <button type="button" class="${cls}" data-opt="${idx}" ${disabled} role="radio" aria-checked="${idx === chosen}">
              <span class="opt-letter">${LETTERS[idx]}</span>
              <span class="opt-text">${esc(opt)}</span>
              ${tag ? `<span class="opt-tag">${tag}</span>` : ''}
            </button>
          `;
        }).join('')}
      </div>

      ${isGraded ? renderExplanationHTML(q, true) : ''}

      <div class="q-footer">
        <div class="q-footer-left">
          <button type="button" class="glass-btn" id="prevQBtn" ${state.currentPos === 0 ? 'disabled' : ''}>← Câu trước</button>
          <button type="button" class="glass-btn btn-primary" id="nextQBtn" ${state.currentPos >= ids.length - 1 ? 'disabled' : ''}>Câu tiếp theo →</button>
        </div>
        <div class="q-footer-right">
          ${!isGraded ? '<button type="button" class="glass-btn btn-warning-soft" id="revealAnsBtn">Xem đáp án đúng</button>' : ''}
          <button type="button" class="glass-btn" id="retrySingleBtn">Làm lại câu này</button>
        </div>
      </div>

      <div class="kbd-hint">
        <span>Phím tắt:</span>
        <kbd>1</kbd>–<kbd>4</kbd> hoặc <kbd>A</kbd>–<kbd>D</kbd> chọn đáp án,
        <kbd>←</kbd> <kbd>→</kbd> chuyển câu,
        <kbd>F</kbd> đánh dấu.
      </div>
    `;

    // Wire events on question card
    card.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.opt);
        state.answers[q.id] = idx;
        if (state.instantGrade) state.revealed[q.id] = true;
        saveState();
        renderPractice();
      });
    });

    document.getElementById('toggleFlagBtn').addEventListener('click', () => {
      if (state.flagged[q.id]) delete state.flagged[q.id];
      else state.flagged[q.id] = true;
      saveState();
      renderPractice();
    });

    document.getElementById('prevQBtn').addEventListener('click', () => {
      if (state.currentPos > 0) { state.currentPos--; renderPractice(); }
    });
    document.getElementById('nextQBtn').addEventListener('click', () => {
      if (state.currentPos < ids.length - 1) { state.currentPos++; renderPractice(); }
    });

    const revBtn = document.getElementById('revealAnsBtn');
    if (revBtn) {
      revBtn.addEventListener('click', () => {
        state.revealed[q.id] = true;
        saveState();
        renderPractice();
      });
    }

    document.getElementById('retrySingleBtn').addEventListener('click', () => {
      delete state.answers[q.id];
      delete state.revealed[q.id];
      saveState();
      renderPractice();
    });

    // Render Right Navigator Grid
    navGrid.innerHTML = ids.map((id, pos) => {
      const qq = getQById(id);
      const a = state.answers[id];
      let cls = 'nav-cell';
      if (pos === state.currentPos) cls += ' current';
      if (a !== undefined) {
        if (a === qq.answer) cls += ' is-correct';
        else cls += ' is-wrong';
      }
      if (state.flagged[id]) cls += ' is-flagged';
      return `<button type="button" class="${cls}" data-pos="${pos}" title="Câu ${id}">${id}</button>`;
    }).join('');

    navGrid.querySelectorAll('.nav-cell').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.currentPos = Number(btn.dataset.pos);
        renderPractice();
      });
    });
  }

  // ==================== MOCK EXAM MODE ====================
  function setExamGuideLock(locked) {
    const tab = document.getElementById('guideModeTab');
    const lbl = document.getElementById('guideTabLabel');
    if (tab) tab.disabled = locked;
    if (lbl) lbl.textContent = locked ? 'IC 74xx (Khoá)' : 'IC 74xx & Bẫy';
    if (locked && state.mode === 'guide') switchMode('exam', false);
    syncSegmentedThumb('modeTabs', 'modeTabThumb', '.mode-tab.active', true);
  }

  function buildExamPaper(preset) {
    const shuffleOpts = document.getElementById('examShuffleOpts').checked;
    let pool = [];
    let minutes = 90;
    let title = '';

    if (preset === 'exam2024') {
      pool = ALL_QUESTIONS.filter((q) => q.isExam2024);
      minutes = 90;
      title = 'Đề CK 2024–2025 (Mã 2003 — 55 câu)';
    } else if (preset === 'full55') {
      // Stratified random across 8 categories summing to 55
      const quotas = { 1: 7, 2: 6, 3: 6, 4: 8, 5: 7, 6: 6, 7: 9, 8: 6 };
      Object.entries(quotas).forEach(([catId, count]) => {
        const catQs = shuffleArr(ALL_QUESTIONS.filter((q) => q.cat === Number(catId)));
        pool.push(...catQs.slice(0, count));
      });
      pool = shuffleArr(pool);
      minutes = 90;
      title = 'Đề Tổng Hợp Ngẫu Nhiên (55 câu)';
    } else if (preset === 'quick25') {
      const quotas = { 1: 3, 2: 3, 3: 3, 4: 4, 5: 3, 6: 3, 7: 3, 8: 3 };
      Object.entries(quotas).forEach(([catId, count]) => {
        const catQs = shuffleArr(ALL_QUESTIONS.filter((q) => q.cat === Number(catId)));
        pool.push(...catQs.slice(0, count));
      });
      pool = shuffleArr(pool);
      minutes = 40;
      title = 'Đề Tốc Chiến (25 câu)';
    } else {
      // traps30
      const trapPool = shuffleArr(ALL_QUESTIONS.filter((q) => q.isTrap || q.isBlindIC));
      pool = trapPool.slice(0, 30);
      minutes = 45;
      title = 'Đề Bẫy & IC 74xx Ẩn Tên (30 câu)';
    }

    const questions = pool.map((q) => {
      if (!shuffleOpts) return Object.assign({}, q);
      const idxs = shuffleArr([0, 1, 2, 3]);
      return Object.assign({}, q, {
        options: idxs.map((i) => q.options[i]),
        answer: idxs.indexOf(q.answer)
      });
    });

    return { questions, minutes, title };
  }

  function formatMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function startExam(customQuestions, customTitle, customMinutes) {
    const paper = customQuestions
      ? { questions: customQuestions, title: customTitle, minutes: customMinutes }
      : buildExamPaper(state.examPreset);

    state.examActive = true;
    state.examSubmitted = false;
    state.examQuestions = paper.questions;
    state.examAnswers = {};
    state.examTotalSec = paper.minutes * 60;
    state.examTimerSec = state.examTotalSec;
    state.examTitle = paper.title;

    setExamGuideLock(true);
    document.getElementById('examSetupView').hidden = true;
    document.getElementById('examResultsView').hidden = true;
    document.getElementById('examActiveView').hidden = false;
    document.getElementById('examActiveTitle').textContent = state.examTitle;

    renderExamSheet();
    updateExamTopBar();

    clearInterval(state.examInterval);
    state.examInterval = setInterval(() => {
      state.examTimerSec--;
      updateExamTopBar();
      if (state.examTimerSec <= 0) {
        clearInterval(state.examInterval);
        showToast('Hết giờ làm bài! Hệ thống tự động nộp và chấm điểm.');
        finishExam();
      }
    }, 1000);
  }

  function updateExamTopBar() {
    const answeredCount = Object.keys(state.examAnswers).length;
    document.getElementById('examTimerDisplay').textContent = formatMMSS(Math.max(0, state.examTimerSec));
    document.getElementById('examAnsweredDisplay').textContent = `Đã chọn: ${answeredCount}/${state.examQuestions.length} câu`;
  }

  function renderExamSheet() {
    const container = document.getElementById('examSheetContainer');
    container.innerHTML = state.examQuestions.map((q, idx) => {
      const cat = CAT_MAP[q.cat];
      const svgHtml = q.diagram && window.DS_SVG ? window.DS_SVG.get(q.diagram) : '';
      return `
        <article class="glass-panel exam-q-card" data-eidx="${idx}">
          <div class="q-header">
            <div class="q-pills">
              <span class="pill pill-num">Câu ${idx + 1}/${state.examQuestions.length}</span>
              <span class="pill">${esc(cat ? cat.short : '')}</span>
              <span class="pill">${esc(q.lo)}</span>
            </div>
          </div>
          <p class="q-stem">${esc(q.stem)}</p>
          ${svgHtml ? `<div class="diagram-sheet">${svgHtml}</div>` : ''}
          <div class="exam-opts-2x2" role="radiogroup">
            ${q.options.map((opt, oIdx) => `
              <button type="button" class="opt-btn ${state.examAnswers[idx] === oIdx ? 'selected' : ''}" data-eidx="${idx}" data-opt="${oIdx}">
                <span class="opt-letter">${LETTERS[oIdx]}</span>
                <span class="opt-text">${esc(opt)}</span>
              </button>
            `).join('')}
          </div>
        </article>
      `;
    }).join('');

    container.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const eidx = Number(btn.dataset.eidx);
        const opt = Number(btn.dataset.opt);
        state.examAnswers[eidx] = opt;
        const card = container.querySelector(`.exam-q-card[data-eidx="${eidx}"]`);
        card.querySelectorAll('.opt-btn').forEach((b) => {
          b.classList.toggle('selected', Number(b.dataset.opt) === opt);
        });
        updateExamTopBar();
      });
    });
  }

  function finishExam() {
    clearInterval(state.examInterval);
    state.examActive = false;
    state.examSubmitted = true;
    setExamGuideLock(false);

    const total = state.examQuestions.length;
    let right = 0, wrong = 0, blank = 0;
    const catStats = {};
    const missedQs = [];

    state.examQuestions.forEach((q, idx) => {
      if (!catStats[q.cat]) catStats[q.cat] = { right: 0, total: 0 };
      catStats[q.cat].total++;
      const pick = state.examAnswers[idx];
      if (pick === undefined) {
        blank++;
        missedQs.push(q);
      } else if (pick === q.answer) {
        right++;
        catStats[q.cat].right++;
      } else {
        wrong++;
        missedQs.push(q);
      }
    });

    const rawScore10 = total ? (right / total) * 10 : 0;
    const roundedScore = (Math.round(rawScore10 * 4) / 4).toFixed(2);
    const passed = Number(roundedScore) >= 5.0;
    const elapsedSec = state.examTotalSec - Math.max(0, state.examTimerSec);

    document.getElementById('examActiveView').hidden = true;
    const resView = document.getElementById('examResultsView');
    resView.hidden = false;

    resView.innerHTML = `
      <div class="glass-panel results-summary">
        <div class="score-hero">
          <div>
            <span class="pill ${passed ? 'pill-correct' : 'pill-wrong'}">${passed ? '✓ ĐẠT (≥ 5.0)' : '✕ CHƯA ĐẠT (< 5.0)'}</span>
            <h2 style="margin: 8px 0 4px;">Kết quả: ${esc(state.examTitle)}</h2>
            <p class="muted-text">Thời gian làm bài: <strong>${formatMMSS(elapsedSec)}</strong> • Đúng <strong>${right}/${total}</strong> • Sai <strong>${wrong}</strong> • Bỏ trống <strong>${blank}</strong></p>
          </div>
          <div style="text-align:right;">
            <div class="score-big ${passed ? 'val-correct' : 'val-wrong'}">${roundedScore}<span style="font-size:18px;opacity:0.6;">/10</span></div>
            <div class="muted-text" style="font-size:12px;">Làm tròn 0,25 (chuẩn HCMUT)</div>
          </div>
        </div>

        <div class="breakdown-grid">
          ${Object.entries(catStats).map(([cid, st]) => {
            const c = CAT_MAP[Number(cid)];
            const p = Math.round((st.right / st.total) * 100);
            return `
              <div class="bd-item">
                <div class="bd-row">
                  <span>${esc(c ? c.short : 'Dạng ' + cid)}</span>
                  <span class="mono-val">${st.right}/${st.total} (${p}%)</span>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${p}%"></div></div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="q-footer-left">
          <button type="button" class="glass-btn btn-primary" id="newExamBtn">Tạo đề thi mới</button>
          ${missedQs.length > 0 ? `<button type="button" class="glass-btn btn-warning-soft" id="retryWrongExamBtn">Làm lại ${missedQs.length} câu sai / bỏ trống</button>` : ''}
          <button type="button" class="glass-btn" id="expandAllExpBtn">Mở tất cả giải thích</button>
        </div>
      </div>

      <div class="exam-sheet" id="examReviewList">
        ${state.examQuestions.map((q, idx) => {
          const pick = state.examAnswers[idx];
          const isBlank = pick === undefined;
          const isOk = !isBlank && pick === q.answer;
          const badge = isBlank
            ? '<span class="pill pill-trap">Bỏ trống</span>'
            : (isOk ? '<span class="pill pill-correct">✓ Đúng</span>' : '<span class="pill pill-wrong">✕ Sai</span>');
          const svgHtml = q.diagram && window.DS_SVG ? window.DS_SVG.get(q.diagram) : '';
          return `
            <article class="glass-panel exam-q-card">
              <div class="q-header">
                <div class="q-pills">
                  <span class="pill pill-num">Câu ${idx + 1}</span>
                  ${badge}
                  <span class="pill">${esc(CAT_MAP[q.cat] ? CAT_MAP[q.cat].short : '')}</span>
                </div>
                <button type="button" class="glass-btn toggle-exp-btn" data-ridx="${idx}">Xem giải thích</button>
              </div>
              <p class="q-stem">${esc(q.stem)}</p>
              ${svgHtml ? `<div class="diagram-sheet">${svgHtml}</div>` : ''}
              <div class="exam-opts-2x2">
                ${q.options.map((opt, oIdx) => {
                  let cls = 'opt-btn';
                  let tag = '';
                  if (oIdx === q.answer) { cls += ' correct'; tag = '✓ Đúng'; }
                  else if (oIdx === pick) { cls += ' wrong'; tag = '✕ Bạn chọn'; }
                  return `
                    <button type="button" class="${cls}" disabled>
                      <span class="opt-letter">${LETTERS[oIdx]}</span>
                      <span class="opt-text">${esc(opt)}</span>
                      ${tag ? `<span class="opt-tag">${tag}</span>` : ''}
                    </button>
                  `;
                }).join('')}
              </div>
              <div class="rev-exp-slot" id="revExp-${idx}" hidden>${renderExplanationHTML(q, true)}</div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    document.getElementById('newExamBtn').addEventListener('click', () => {
      resView.hidden = true;
      document.getElementById('examSetupView').hidden = false;
    });

    const retryBtn = document.getElementById('retryWrongExamBtn');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        startExam(missedQs, `Ôn lại ${missedQs.length} câu sai`, Math.max(15, Math.ceil(missedQs.length * 1.5)));
      });
    }

    let allOpen = false;
    document.getElementById('expandAllExpBtn').addEventListener('click', (e) => {
      allOpen = !allOpen;
      e.target.textContent = allOpen ? 'Thu gọn tất cả giải thích' : 'Mở tất cả giải thích';
      resView.querySelectorAll('.rev-exp-slot').forEach((s) => { s.hidden = !allOpen; });
      resView.querySelectorAll('.toggle-exp-btn').forEach((b) => { b.textContent = allOpen ? 'Ẩn giải thích' : 'Xem giải thích'; });
    });

    resView.querySelectorAll('.toggle-exp-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const slot = document.getElementById('revExp-' + btn.dataset.ridx);
        slot.hidden = !slot.hidden;
        btn.textContent = slot.hidden ? 'Xem giải thích' : 'Ẩn giải thích';
      });
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== INFINITE GENERATOR MODE ====================
  function renderGeneratorPills() {
    const wrap = document.getElementById('genTypePills');
    const types = (window.DS_GENERATOR && window.DS_GENERATOR.types) || [];
    wrap.innerHTML = [
      `<button type="button" class="gen-pill ${state.genType === 'all' ? 'active' : ''}" data-gt="all">Trộn tất cả 10 dạng</button>`,
      ...types.map((t) => `<button type="button" class="gen-pill ${state.genType === t.id ? 'active' : ''}" data-gt="${t.id}">${esc(t.name)}</button>`)
    ].join('');

    wrap.querySelectorAll('.gen-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.genType = btn.dataset.gt;
        loadNextGeneratedQuestion();
        renderGenerator();
      });
    });
  }

  function loadNextGeneratedQuestion() {
    state.genCurrent = window.DS_GENERATOR.generate(state.genType);
    state.genChosen = null;
  }

  function renderGenerator() {
    renderGeneratorPills();
    document.getElementById('genStreak').textContent = String(state.genStreak);
    document.getElementById('genScore').textContent = `${state.genRight}/${state.genTotal}`;

    const q = state.genCurrent;
    const card = document.getElementById('genQuestionCard');
    if (!q) return;

    const answered = state.genChosen !== null;
    const isOk = answered && state.genChosen === q.answer;
    const svgHtml = q.diagram && window.DS_SVG ? window.DS_SVG.get(q.diagram) : '';

    card.innerHTML = `
      <div class="q-header">
        <div class="q-pills">
          <span class="pill pill-num">Sinh động ∞</span>
          <span class="pill pill-accent">${esc(q.badge)}</span>
          <span class="pill">${esc(q.lo)}</span>
          ${answered ? (isOk ? '<span class="pill pill-correct">✓ Chính xác!</span>' : '<span class="pill pill-wrong">✕ Sai rồi — xem lời giải bên dưới</span>') : ''}
        </div>
        <button type="button" class="glass-btn btn-primary" id="genNextBtn">Tạo câu mới →</button>
      </div>

      <p class="q-stem">${esc(q.stem)}</p>

      ${svgHtml ? `<div class="diagram-sheet">${svgHtml}</div>` : ''}

      <div class="options-list" role="radiogroup">
        ${q.options.map((opt, idx) => {
          let cls = 'opt-btn';
          let tag = '';
          if (answered) {
            if (idx === q.answer) { cls += ' correct'; tag = '✓ Đúng'; }
            else if (idx === state.genChosen) { cls += ' wrong'; tag = '✕ Bạn chọn'; }
          }
          return `
            <button type="button" class="${cls}" data-gopt="${idx}" ${answered ? 'disabled' : ''}>
              <span class="opt-letter">${LETTERS[idx]}</span>
              <span class="opt-text">${esc(opt)}</span>
              ${tag ? `<span class="opt-tag">${tag}</span>` : ''}
            </button>
          `;
        }).join('')}
      </div>

      ${answered ? renderExplanationHTML(q, false) : ''}
    `;

    card.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.genChosen !== null) return;
        const idx = Number(btn.dataset.gopt);
        state.genChosen = idx;
        state.genTotal++;
        const ok = idx === q.answer;
        if (ok) { state.genRight++; state.genStreak++; }
        else { state.genStreak = 0; }

        // Save solved problem into persistent history (newest first, cap 100)
        const now = new Date();
        const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        state.genHistory.unshift({
          uid: Date.now() + '_' + Math.random().toString(36).slice(2, 7),
          num: state.genTotal,
          time: timeStr,
          genId: q.genId,
          badge: q.badge,
          lo: q.lo,
          stem: q.stem,
          options: q.options.slice(),
          answer: q.answer,
          chosen: idx,
          isCorrect: ok,
          diagram: q.diagram || null,
          exp: q.exp
        });
        if (state.genHistory.length > 100) state.genHistory = state.genHistory.slice(0, 100);
        saveState();
        renderGenerator();
      });
    });

    document.getElementById('genNextBtn').addEventListener('click', () => {
      loadNextGeneratedQuestion();
      renderGenerator();
    });

    renderGeneratorHistory();
  }

  function renderGeneratorHistory() {
    const host = document.getElementById('genHistoryCard');
    if (!host) return;

    const totalSaved = state.genHistory.length;
    const wrongCount = state.genHistory.filter((h) => !h.isCorrect).length;
    const filtered = state.genHistoryFilter === 'wrong'
      ? state.genHistory.filter((h) => !h.isCorrect)
      : state.genHistory;

    host.innerHTML = `
      <div class="gen-history-head">
        <div class="gen-history-title-wrap">
          <h2 class="gen-history-title">Lịch sử bài tính toán đã làm</h2>
          <span class="pill">${totalSaved} câu đã lưu</span>
        </div>
        <div class="gen-history-controls">
          <button type="button" class="gen-pill ${state.genHistoryFilter === 'all' ? 'active' : ''}" data-ghf="all">Tất cả (${totalSaved})</button>
          <button type="button" class="gen-pill ${state.genHistoryFilter === 'wrong' ? 'active' : ''}" data-ghf="wrong">Chỉ câu sai (${wrongCount})</button>
          ${totalSaved > 0 ? '<button type="button" class="glass-btn btn-danger-soft" id="clearGenHistBtn">Xoá lịch sử</button>' : ''}
        </div>
      </div>
      ${filtered.length === 0 ? `
        <div class="empty-state" style="padding: 24px 12px;">
          <h3>${totalSaved === 0 ? 'Chưa có lịch sử làm bài tính toán vô hạn' : 'Tuyệt vời! Chưa có câu nào làm sai trong lịch sử'}</h3>
          <p class="muted-text">${totalSaved === 0 ? 'Mỗi câu bạn chọn đáp án ở phía trên sẽ tự động lưu vào đây (kèm đầy đủ sơ đồ và lời giải từng bước) để bạn xem lại bất cứ lúc nào.' : 'Chuyển sang tab "Tất cả" để xem lại toàn bộ các câu bạn đã giải đúng.'}</p>
        </div>
      ` : `
        <div class="gen-history-list">
          ${filtered.map((item) => {
            const isOpen = !!state.genHistoryOpen[item.uid];
            const svgHtml = isOpen && item.diagram && window.DS_SVG ? window.DS_SVG.get(item.diagram) : '';
            return `
              <article class="gen-hist-item">
                <div class="gen-hist-top">
                  <div class="q-pills">
                    <span class="pill pill-num">#${item.num}</span>
                    <span class="pill pill-accent">${esc(item.badge)}</span>
                    <span class="pill ${item.isCorrect ? 'pill-correct' : 'pill-wrong'}">${item.isCorrect ? '✓ Đúng' : '✕ Sai'}</span>
                  </div>
                  <span class="gen-hist-time">${esc(item.time || '')}</span>
                </div>
                <p class="gen-hist-stem">${esc(item.stem)}</p>
                <div class="gen-hist-answers">
                  <span>Bạn chọn: <strong class="${item.isCorrect ? 'val-correct' : 'val-wrong'}">${LETTERS[item.chosen]}. ${esc(item.options[item.chosen])}</strong></span>
                  ${!item.isCorrect ? `<span>Đáp án đúng: <strong class="val-correct">${LETTERS[item.answer]}. ${esc(item.options[item.answer])}</strong></span>` : ''}
                </div>
                <div class="gen-hist-actions">
                  <button type="button" class="glass-btn gh-toggle-btn" data-uid="${esc(item.uid)}">${isOpen ? 'Ẩn lời giải chi tiết' : 'Xem lời giải chi tiết'}</button>
                  <button type="button" class="glass-btn gh-retry-btn" data-gid="${esc(item.genId)}">Luyện tiếp dạng này →</button>
                </div>
                ${isOpen ? `
                  <div class="gen-hist-detail">
                    ${svgHtml ? `<div class="diagram-sheet">${svgHtml}</div>` : ''}
                    ${renderExplanationHTML(item, false)}
                  </div>
                ` : ''}
              </article>
            `;
          }).join('')}
        </div>
      `}
    `;

    host.querySelectorAll('[data-ghf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.genHistoryFilter = btn.dataset.ghf;
        renderGeneratorHistory();
      });
    });

    const clearBtn = document.getElementById('clearGenHistBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        openConfirmModal(
          'Xoá lịch sử tính toán vô hạn?',
          'Toàn bộ lịch sử các câu đã làm và bộ đếm chuỗi đúng trong mục Tính toán ∞ sẽ được đặt lại về 0.',
          'Xoá lịch sử',
          () => {
            state.genHistory = [];
            state.genHistoryOpen = {};
            state.genStreak = 0;
            state.genRight = 0;
            state.genTotal = 0;
            saveState();
            renderGenerator();
            showToast('Đã xoá lịch sử tính toán vô hạn!');
          }
        );
      });
    }

    host.querySelectorAll('.gh-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const uid = btn.dataset.uid;
        state.genHistoryOpen[uid] = !state.genHistoryOpen[uid];
        renderGeneratorHistory();
      });
    });

    host.querySelectorAll('.gh-retry-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.genType = btn.dataset.gid || 'all';
        loadNextGeneratedQuestion();
        renderGenerator();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  // ==================== BROWSE & QUICK REVIEW MODE ====================
  function renderBrowse() {
    const query = state.browseQuery.trim().toLowerCase();
    const list = ALL_QUESTIONS.filter((q) => {
      if (state.browseCat !== 'all' && String(q.cat) !== String(state.browseCat)) return false;
      if (state.browseTag === 'exam2024' && !q.isExam2024) return false;
      if (state.browseTag === 'trap' && !q.isTrap) return false;
      if (state.browseTag === 'blindIC' && !q.isBlindIC) return false;
      if (state.browseTag === 'pdfFixed' && !q.pdfFixed) return false;
      if (state.browseTag === 'svg' && !q.diagram) return false;
      if (query) {
        const hay = `${q.stem} ${q.options.join(' ')} ${q.source} ${q.exp.core} ${q.exp.tip}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    document.getElementById('browseCountMeta').textContent = `Hiển thị ${list.length} / ${ALL_QUESTIONS.length} câu hỏi`;
    const container = document.getElementById('browseListContainer');

    if (list.length === 0) {
      container.innerHTML = `<div class="glass-panel empty-state"><h3>Không tìm thấy câu hỏi nào khớp "${esc(state.browseQuery)}"</h3></div>`;
      return;
    }

    container.innerHTML = list.map((q) => {
      const pick = state.browseUserPick[q.id];
      const showAns = state.browseShowAns || pick !== undefined;
      const openExp = !!state.browseOpenExp[q.id];
      const svgHtml = q.diagram && window.DS_SVG ? window.DS_SVG.get(q.diagram) : '';
      return `
        <article class="glass-panel question-card" data-bid="${q.id}">
          <div class="q-header">
            <div class="q-pills">
              <span class="pill pill-num">Câu ${q.id}</span>
              <span class="pill">${esc(CAT_MAP[q.cat] ? CAT_MAP[q.cat].short : '')}</span>
              <span class="pill">${esc(q.lo)}</span>
              ${q.isExam2024 ? '<span class="pill pill-accent">Đề CK 2024</span>' : ''}
              ${q.isTrap ? '<span class="pill pill-trap">Bẫy</span>' : ''}
              ${q.isBlindIC ? '<span class="pill pill-accent">IC 74xx</span>' : ''}
              ${q.pdfFixed ? '<span class="pill pill-fixed">Đã sửa PDF</span>' : ''}
            </div>
            <button type="button" class="glass-btn browse-exp-btn" data-bid="${q.id}">${openExp ? 'Ẩn giải thích' : 'Giải thích'}</button>
          </div>
          <div class="q-source-line">${esc(q.source)}</div>
          <p class="q-stem">${esc(q.stem)}</p>
          ${svgHtml ? `<div class="diagram-sheet">${svgHtml}</div>` : ''}
          <div class="exam-opts-2x2">
            ${q.options.map((opt, idx) => {
              let cls = 'opt-btn';
              let tag = '';
              if (showAns) {
                if (idx === q.answer) { cls += ' correct'; tag = '✓ Đúng'; }
                else if (idx === pick) { cls += ' wrong'; tag = '✕ Bạn chọn'; }
              }
              return `
                <button type="button" class="${cls}" data-bid="${q.id}" data-bopt="${idx}">
                  <span class="opt-letter">${LETTERS[idx]}</span>
                  <span class="opt-text">${esc(opt)}</span>
                  ${tag ? `<span class="opt-tag">${tag}</span>` : ''}
                </button>
              `;
            }).join('')}
          </div>
          ${openExp ? renderExplanationHTML(q, true) : ''}
        </article>
      `;
    }).join('');

    container.querySelectorAll('.browse-exp-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.bid);
        state.browseOpenExp[id] = !state.browseOpenExp[id];
        renderBrowse();
      });
    });

    container.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.bid);
        state.browseUserPick[id] = Number(btn.dataset.bopt);
        state.browseOpenExp[id] = true;
        renderBrowse();
      });
    });
  }

  // ==================== DEDICATED IC 74xx & TRAPS FULL PAGE ====================
  function renderGuidePage(instantThumb) {
    const body = document.getElementById('guidePageBody');
    if (!body) return;
    const guide = window.DS_GUIDE || { ics: [], traps: [], formulas: [] };

    document.querySelectorAll('.guide-tab').forEach((t) => {
      const active = t.dataset.dtab === state.drawerTab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    syncSegmentedThumb('guidePageTabs', 'guideTabThumb', '.guide-tab.active', !!instantThumb);

    if (state.drawerTab === 'ics') {
      const families = ['all', ...Array.from(new Set(guide.ics.map((x) => x.family)))];
      const q = state.drawerIcQuery.trim().toLowerCase();
      const filtered = guide.ics.filter((ic) => {
        if (state.drawerIcFamily !== 'all' && ic.family !== state.drawerIcFamily) return false;
        if (q) {
          const hay = `${ic.code} ${ic.name} ${ic.pins} ${ic.active} ${ic.examTip}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      body.innerHTML = `
        <div class="glass-panel guide-toolbar">
          <div class="search-box-wrap">
            <svg class="ic search-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="search" id="icGuideSearch" class="glass-input" value="${esc(state.drawerIcQuery)}" placeholder="Tìm mã IC (7447, 74151, 74163, 7485, 74138...), chức năng hoặc chân...">
          </div>
          <div class="gen-pills">
            ${families.map((f) => `<button type="button" class="gen-pill ${state.drawerIcFamily === f ? 'active' : ''}" data-icfam="${esc(f)}">${f === 'all' ? 'Tất cả (' + guide.ics.length + ')' : esc(f)}</button>`).join('')}
          </div>
        </div>
        <div class="browse-meta-line">Hiển thị ${filtered.length} / ${guide.ics.length} IC 74xx</div>
        ${filtered.length === 0 ? `
          <div class="glass-panel empty-state"><h3>Không tìm thấy IC nào khớp "${esc(state.drawerIcQuery)}"</h3></div>
        ` : `
          <div class="guide-grid">
            ${filtered.map((ic) => `
              <article class="ic-card">
                <div class="ic-card-head">
                  <span class="ic-code">IC ${esc(ic.code)}</span>
                  <span class="pill">${esc(ic.family)}</span>
                </div>
                <div class="ic-name">${esc(ic.name)}</div>
                <div class="ic-detail"><strong>Chân &amp; Cấu trúc:</strong> ${esc(ic.pins)}</div>
                <div class="ic-detail"><strong>Mức tích cực:</strong> ${esc(ic.active)}</div>
                <div class="ic-detail"><strong>Kích xung:</strong> ${esc(ic.trigger)}</div>
                <div class="ic-tip"><strong>Mẹo đi thi:</strong> ${esc(ic.examTip)}</div>
              </article>
            `).join('')}
          </div>
        `}
      `;

      const inp = document.getElementById('icGuideSearch');
      inp.addEventListener('input', (e) => {
        state.drawerIcQuery = e.target.value;
        const pos = inp.selectionStart;
        renderGuidePage(true);
        const newInp = document.getElementById('icGuideSearch');
        newInp.focus();
        newInp.setSelectionRange(pos, pos);
      });
      body.querySelectorAll('[data-icfam]').forEach((b) => {
        b.addEventListener('click', () => {
          state.drawerIcFamily = b.dataset.icfam;
          renderGuidePage(true);
        });
      });
    } else if (state.drawerTab === 'traps') {
      const cats = ['all', ...Array.from(new Set(guide.traps.map((t) => t.cat)))];
      const filtered = guide.traps.filter((t) => state.drawerTrapCat === 'all' || t.cat === state.drawerTrapCat);
      body.innerHTML = `
        <div class="glass-panel guide-toolbar">
          <div class="gen-pills">
            ${cats.map((c) => `<button type="button" class="gen-pill ${state.drawerTrapCat === c ? 'active' : ''}" data-tcat="${esc(c)}">${c === 'all' ? 'Tất cả (' + guide.traps.length + ')' : esc(c)}</button>`).join('')}
          </div>
        </div>
        <div class="browse-meta-line">Hiển thị ${filtered.length} / ${guide.traps.length} bẫy thi thường gặp</div>
        <div class="guide-grid">
          ${filtered.map((t) => `
            <article class="trap-card">
              <div class="ic-card-head">
                <span class="pill pill-trap">Bẫy #${t.id}</span>
                <span class="pill">${esc(t.cat)}</span>
              </div>
              <div class="ic-name">${esc(t.title)}</div>
              <div class="ic-detail">${esc(t.detail)}</div>
            </article>
          `).join('')}
        </div>
      `;
      body.querySelectorAll('[data-tcat]').forEach((b) => {
        b.addEventListener('click', () => {
          state.drawerTrapCat = b.dataset.tcat;
          renderGuidePage(true);
        });
      });
    } else {
      body.innerHTML = `
        <div class="guide-grid formulas-grid">
          ${guide.formulas.map((fg) => `
            <article class="formula-card">
              <div class="ic-name" style="color:var(--accent-strong);margin-bottom:4px;">${esc(fg.group)}</div>
              ${fg.items.map((it) => `
                <div class="formula-row">
                  <span class="formula-k">${esc(it.k)}</span>
                  <span class="formula-v">${esc(it.v)}</span>
                </div>
              `).join('')}
            </article>
          `).join('')}
        </div>
      `;
    }
  }

  // ==================== EVENT BINDINGS & INIT ====================
  function bindGlobalEvents() {
    // Mode tabs
    document.querySelectorAll('.mode-tab').forEach((tab) => {
      tab.addEventListener('click', () => switchMode(tab.dataset.mode));
    });
    document.getElementById('brandHomeBtn').addEventListener('click', () => switchMode('practice'));

    // Theme & Appearance
    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyAppearance();
      saveState();
    });

    const appBtn = document.getElementById('appearanceBtn');
    const appPop = document.getElementById('appearancePopover');
    appBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = appPop.hidden;
      appPop.hidden = !willOpen;
      appBtn.setAttribute('aria-expanded', String(willOpen));
    });
    document.addEventListener('click', (e) => {
      if (!appPop.hidden && !appPop.contains(e.target) && !appBtn.contains(e.target)) {
        appPop.hidden = true;
        appBtn.setAttribute('aria-expanded', 'false');
      }
    });

    document.querySelectorAll('.wp-swatch').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.wallpaper = btn.dataset.wp;
        applyAppearance();
        saveState();
      });
    });

    document.getElementById('blurSlider').addEventListener('input', (e) => {
      state.blur = Number(e.target.value);
      applyAppearance();
      saveState();
    });

    document.getElementById('motionToggle').addEventListener('change', (e) => {
      state.motion = e.target.checked;
      applyAppearance();
      saveState();
    });

    // Practice filters & actions
    document.getElementById('catFilter').addEventListener('change', (e) => {
      state.catFilter = e.target.value;
      state.currentPos = 0;
      renderPractice();
    });
    document.getElementById('statusFilter').addEventListener('change', (e) => {
      state.statusFilter = e.target.value;
      state.currentPos = 0;
      renderPractice();
    });
    document.getElementById('instantGradeCheck').checked = state.instantGrade;
    document.getElementById('instantGradeCheck').addEventListener('change', (e) => {
      state.instantGrade = e.target.checked;
      saveState();
      renderPractice();
    });

    document.getElementById('shuffleQuestionsBtn').addEventListener('click', () => {
      state.order = shuffleArr(state.order);
      state.currentPos = 0;
      saveState();
      renderPractice();
      showToast('Đã trộn ngẫu nhiên thứ tự 200 câu hỏi!');
    });

    document.getElementById('resetProgressBtn').addEventListener('click', () => {
      openConfirmModal(
        'Làm lại từ đầu?',
        'Toàn bộ tiến độ trả lời, số câu đúng/sai và các câu đã đánh dấu trong chế độ Luyện tập sẽ được đặt lại về 0.',
        'Xác nhận làm lại',
        () => {
          state.answers = {};
          state.revealed = {};
          state.flagged = {};
          state.order = ALL_QUESTIONS.map((q) => q.id);
          state.currentPos = 0;
          saveState();
          renderPractice();
          showToast('Đã đặt lại toàn bộ tiến độ luyện tập!');
        }
      );
    });

    // Exam controls
    document.querySelectorAll('.preset-card').forEach((card) => {
      card.addEventListener('click', () => {
        state.examPreset = card.dataset.preset;
        document.querySelectorAll('.preset-card').forEach((c) => c.classList.toggle('active', c === card));
      });
    });

    document.getElementById('startExamBtn').addEventListener('click', () => startExam());
    document.getElementById('submitExamBtn').addEventListener('click', () => {
      const unanswered = state.examQuestions.length - Object.keys(state.examAnswers).length;
      if (unanswered > 0) {
        openConfirmModal(
          'Nộp bài sớm?',
          `Bạn vẫn còn ${unanswered} câu chưa chọn đáp án. Bạn có chắc chắn muốn nộp bài và chấm điểm ngay không?`,
          'Nộp bài ngay',
          finishExam
        );
      } else {
        finishExam();
      }
    });
    document.getElementById('cancelExamBtn').addEventListener('click', () => {
      openConfirmModal(
        'Huỷ bài thi hiện tại?',
        'Đề thi đang làm sẽ bị huỷ và quay lại màn hình chọn cấu trúc đề.',
        'Huỷ đề',
        () => {
          clearInterval(state.examInterval);
          state.examActive = false;
          setExamGuideLock(false);
          document.getElementById('examActiveView').hidden = true;
          document.getElementById('examSetupView').hidden = false;
        }
      );
    });

    // Browse controls
    document.getElementById('browseSearchInput').addEventListener('input', (e) => {
      state.browseQuery = e.target.value;
      renderBrowse();
    });
    document.getElementById('browseCatFilter').addEventListener('change', (e) => {
      state.browseCat = e.target.value;
      renderBrowse();
    });
    document.getElementById('browseTagFilter').addEventListener('change', (e) => {
      state.browseTag = e.target.value;
      renderBrowse();
    });
    document.getElementById('browseShowAnswers').addEventListener('change', (e) => {
      state.browseShowAns = e.target.checked;
      renderBrowse();
    });

    // Dedicated Guide Page sub-tabs
    document.querySelectorAll('.guide-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.drawerTab = tab.dataset.dtab;
        renderGuidePage(false);
      });
    });

    // Modal controls
    document.getElementById('modalCancelBtn').addEventListener('click', closeConfirmModal);
    document.getElementById('modalConfirmBtn').addEventListener('click', () => {
      const cb = modalConfirmCallback;
      closeConfirmModal();
      if (cb) cb();
    });

    // Keyboard shortcuts for Practice Mode
    document.addEventListener('keydown', (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.key === 'Escape') {
        closeConfirmModal();
        appPop.hidden = true;
        return;
      }
      if (state.mode !== 'practice' || !document.getElementById('confirmModal').hidden) return;

      const ids = getFilteredPracticeIds();
      if (!ids.length) return;
      const q = getQById(ids[state.currentPos]);
      const isGraded = (state.answers[q.id] !== undefined && state.instantGrade) || !!state.revealed[q.id];

      if (e.key === 'ArrowRight') {
        if (state.currentPos < ids.length - 1) { state.currentPos++; renderPractice(); }
      } else if (e.key === 'ArrowLeft') {
        if (state.currentPos > 0) { state.currentPos--; renderPractice(); }
      } else if (e.key.toLowerCase() === 'f') {
        if (state.flagged[q.id]) delete state.flagged[q.id];
        else state.flagged[q.id] = true;
        saveState();
        renderPractice();
      } else if (!isGraded) {
        const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
        const idx = keyMap[e.key.toLowerCase()];
        if (idx !== undefined) {
          state.answers[q.id] = idx;
          if (state.instantGrade) state.revealed[q.id] = true;
          saveState();
          renderPractice();
        }
      }
    });
  }

  function init() {
    loadState();
    populateCategoryDropdowns();
    applyAppearance();
    bindGlobalEvents();

    const hashMode = (window.location.hash || '').replace('#', '');
    switchMode(['practice', 'exam', 'generator', 'browse', 'guide'].includes(hashMode) ? hashMode : 'practice', false);

    const resyncThumbs = () => {
      syncSegmentedThumb('modeTabs', 'modeTabThumb', '.mode-tab.active', true);
      if (state.mode === 'guide') {
        syncSegmentedThumb('guidePageTabs', 'guideTabThumb', '.guide-tab.active', true);
      }
    };
    window.addEventListener('resize', resyncThumbs);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(resyncThumbs);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
