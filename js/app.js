/* Srpski Lab — Main SPA Application */
(function (ns) {
  'use strict';

  const {
    fmtSr,
    escapeHtml,
    renderInlineSr,
    renderSrMarkup,
    normalizeAnswer,
    loadState,
    saveState,
    defaultState,
    recordAnswer,
    isDue,
    shuffle,
  } = ns.utils;

  const {
    modules,
    allExercises,
    moduleById,
    exerciseById,
    getLessonExercises,
    getLessonGroups,
    getDiagnosticExercises,
    getTotalLessons,
  } = ns.registry;

  const state = loadState();

  // Ephemeral UI / router state
  const ui = {
    view: 'home',         // 'home' | 'module' | 'quiz' | 'review' | 'reference' | 'settings'
    moduleId: null,
    moduleTab: 'theory',  // 'theory' | 'practice'
    lessonId: null,
    quiz: null,           // active quiz session object
    miniAnswers: {},      // { [exId]: { answered, correct, selectedIndex, inputVal, inputError } }
  };

  // --- Helpers ---
  function lang() { return state.prefs.lang; }
  function script() { return state.prefs.script; }

  function tr(key, vars) {
    const dict = ns.i18n[lang()] || ns.i18n.de;
    let s = dict[key] || ns.i18n.de[key] || key;
    if (vars) {
      for (const k of Object.keys(vars)) {
        s = s.split(`{${k}}`).join(vars[k]);
      }
    }
    return lang() === 'sr' ? fmtSr(s, script()) : s;
  }

  // Render rich bilingual prose supporting **bold**, *italic* and [[Serbian]] spans
  function rich(val) {
    if (val == null) return '';
    let raw = typeof val === 'string'
      ? val
      : (val[lang()] !== undefined ? val[lang()] : (val.de !== undefined ? val.de : val.sr));

    let html = lang() === 'sr'
      ? renderSrMarkup(raw, script())
      : renderInlineSr(raw, script());

    // Bold **...**, italic *...*, and inline `...` Serbian letter/preposition lists
    html = html.replace(/`([^`]+)`/g, (_, inner) => `<span class="sr-inline">${fmtSr(inner, script())}</span>`);
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return html;
  }

  function plainBilingual(val) {
    if (val == null) return '';
    const raw = typeof val === 'string'
      ? val
      : (val[lang()] !== undefined ? val[lang()] : (val.de !== undefined ? val.de : val.sr));
    return escapeHtml(lang() === 'sr' ? fmtSr(raw, script()) : raw);
  }

  function srText(text) {
    return escapeHtml(fmtSr(text, script()));
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function getDueExercises() {
    return allExercises.filter((ex) => isDue(state.exerciseStats[ex.id]));
  }

  function getWeakExercises() {
    return allExercises.filter((ex) => {
      const s = state.exerciseStats[ex.id];
      if (!s || s.attempts === 0) return false;
      return (s.correct / s.attempts) < 0.75 || s.wrongCount > 0;
    });
  }

  function getModuleStats(mod) {
    const exs = mod.exercises || [];
    let attempts = 0;
    let correct = 0;
    let due = 0;
    let attemptedCount = 0;
    for (const ex of exs) {
      const s = state.exerciseStats[ex.id];
      if (s && s.attempts > 0) {
        attemptedCount += 1;
        attempts += s.attempts;
        correct += s.correct;
        if (isDue(s)) due += 1;
      }
    }
    const doneLessons = (mod.lessons || []).filter((l) => state.lessonsDone[l.id]).length;
    const totalLessons = (mod.lessons || []).length;
    const accuracy = attempts > 0 ? Math.round((correct / attempts) * 100) : null;
    const coverage = exs.length > 0 ? Math.round((attemptedCount / exs.length) * 100) : 0;
    return { attempts, correct, accuracy, due, attemptedCount, totalEx: exs.length, doneLessons, totalLessons, coverage };
  }

  function getGlobalStats() {
    let attempts = 0;
    let correct = 0;
    for (const id of Object.keys(state.exerciseStats)) {
      const s = state.exerciseStats[id];
      if (s) {
        attempts += s.attempts || 0;
        correct += s.correct || 0;
      }
    }
    const mastery = attempts > 0 ? Math.round((correct / attempts) * 100) : 0;
    const totalLessons = getTotalLessons();
    const doneLessons = Object.keys(state.lessonsDone).filter((k) => state.lessonsDone[k]).length;
    const dueCount = getDueExercises().length;
    return { attempts, mastery, totalLessons, doneLessons, dueCount };
  }

  // --- Theme / Prefs application ---
  function applyPrefs() {
    document.documentElement.setAttribute('data-theme', state.prefs.theme);
    document.documentElement.setAttribute('lang', lang());

    const brandSub = document.getElementById('brand-sub');
    if (brandSub) brandSub.textContent = tr('brandSub');
    const lblScript = document.getElementById('label-script');
    if (lblScript) lblScript.textContent = tr('scriptLabel');
    const lblLang = document.getElementById('label-lang');
    if (lblLang) lblLang.textContent = tr('langLabel');

    const themeLabel = document.getElementById('theme-label');
    if (themeLabel) themeLabel.textContent = state.prefs.theme === 'dark' ? tr('themeLight') : tr('themeDark');

    document.querySelectorAll('[data-set-script]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-set-script') === script());
    });
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-set-lang') === lang());
    });

    const mScript = document.getElementById('mobile-script-toggle');
    if (mScript) mScript.textContent = script() === 'cyr' ? 'Ћир' : 'Lat';
    const mLang = document.getElementById('mobile-lang-toggle');
    if (mLang) mLang.textContent = lang().toUpperCase();
  }

  // --- Navigation chrome ---
  function renderNav() {
    const dueCount = getDueExercises().length;
    const side = document.getElementById('sidebar-nav');
    if (side) {
      const modLinks = modules.map((m) => {
        const ms = getModuleStats(m);
        const active = ui.view === 'module' && ui.moduleId === m.id;
        return `
          <button type="button" class="nav-item ${active ? 'active' : ''}" data-nav="module" data-mod="${m.id}">
            <span class="nav-item-left">
              <span class="nav-icon">${srText(m.glyph)}</span>
              <span>${plainBilingual(m.title)}</span>
            </span>
            ${ms.due > 0 ? `<span class="nav-badge">${ms.due}</span>` : ''}
          </button>
        `;
      }).join('');

      side.innerHTML = `
        <button type="button" class="nav-item ${ui.view === 'home' ? 'active' : ''}" data-nav="home">
          <span class="nav-item-left"><span class="nav-icon">⌂</span><span>${escapeHtml(tr('navHome'))}</span></span>
        </button>
        <div class="nav-section-label">${escapeHtml(tr('navModules'))}</div>
        ${modLinks}
        <div class="nav-section-label">${escapeHtml(tr('navTools'))}</div>
        <button type="button" class="nav-item ${ui.view === 'quiz' && ui.quiz && ui.quiz.mode === 'diagnostic' ? 'active' : ''}" data-nav="diagnostic">
          <span class="nav-item-left"><span class="nav-icon">◎</span><span>${escapeHtml(tr('navDiagnostic'))}</span></span>
        </button>
        <button type="button" class="nav-item ${ui.view === 'review' ? 'active' : ''}" data-nav="review">
          <span class="nav-item-left"><span class="nav-icon">↻</span><span>${escapeHtml(tr('navReview'))}</span></span>
          ${dueCount > 0 ? `<span class="nav-badge">${dueCount}</span>` : ''}
        </button>
        <button type="button" class="nav-item ${ui.view === 'reference' ? 'active' : ''}" data-nav="reference">
          <span class="nav-item-left"><span class="nav-icon">§</span><span>${escapeHtml(tr('navReference'))}</span></span>
        </button>
        <button type="button" class="nav-item ${ui.view === 'settings' ? 'active' : ''}" data-nav="settings">
          <span class="nav-item-left"><span class="nav-icon">⚙</span><span>${escapeHtml(tr('navSettings'))}</span></span>
        </button>
      `;
    }

    const bottom = document.getElementById('bottom-nav');
    if (bottom) {
      const items = [
        { nav: 'home', icon: '⌂', label: lang() === 'sr' ? fmtSr('Početna', script()) : 'Start', active: ui.view === 'home' || ui.view === 'module' },
        { nav: 'review', icon: '↻', label: lang() === 'sr' ? fmtSr('Ponovi', script()) : 'Üben', active: ui.view === 'review' || (ui.view === 'quiz') },
        { nav: 'reference', icon: '§', label: lang() === 'sr' ? fmtSr('Priručnik', script()) : 'Regeln', active: ui.view === 'reference' },
        { nav: 'settings', icon: '⚙', label: lang() === 'sr' ? fmtSr('Opcije', script()) : 'Setup', active: ui.view === 'settings' },
      ];
      bottom.innerHTML = items.map((it) => `
        <button type="button" class="bnav-btn ${it.active ? 'active' : ''}" data-nav="${it.nav}">
          <span class="bnav-icon">${it.icon}</span>
          <span>${escapeHtml(it.label)}</span>
        </button>
      `).join('');
    }
  }

  // --- Quiz launcher ---
  function startQuiz(mode, exercises, titleObj, extraMeta) {
    if (!exercises || exercises.length === 0) return;
    ui.quiz = Object.assign({
      mode,         // 'diagnostic' | 'module' | 'review' | 'mixed'
      title: titleObj,
      exercises,
      index: 0,
      results: [],  // { exId, moduleId, correct, userVal }
      answered: false,
      lastCorrect: false,
      selectedIndex: null,
      finished: false,
      inputError: '',
    }, extraMeta || {});
    ui.view = 'quiz';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // --- Views ---
  function renderHome() {
    const g = getGlobalStats();
    let heroTitle, heroDesc, heroButtons;

    if (!state.diagnostic) {
      heroTitle = tr('heroDiagTitle');
      heroDesc = tr('heroDiagDesc');
      heroButtons = `
        <button type="button" class="btn btn-primary" data-action="start-diag">${escapeHtml(tr('heroDiagCta'))}</button>
        <button type="button" class="btn btn-secondary" data-action="start-mixed">${escapeHtml(tr('heroMixedCta'))}</button>
      `;
    } else if (g.dueCount > 0) {
      heroTitle = `${tr('heroReviewTitle')} (${g.dueCount})`;
      heroDesc = tr('heroReviewDesc');
      heroButtons = `
        <button type="button" class="btn btn-primary" data-action="start-due">${escapeHtml(tr('heroReviewCta'))}</button>
        <button type="button" class="btn btn-secondary" data-action="start-mixed">${escapeHtml(tr('heroMixedCta'))}</button>
      `;
    } else {
      heroTitle = tr('heroContinueTitle');
      heroDesc = tr('heroContinueDesc');
      heroButtons = `
        <button type="button" class="btn btn-primary" data-action="start-mixed">${escapeHtml(tr('heroMixedCta'))}</button>
        <button type="button" class="btn btn-secondary" data-action="start-diag">${escapeHtml(tr('navDiagnostic'))}</button>
      `;
    }

    const moduleCards = modules.map((m) => {
      const ms = getModuleStats(m);
      const barClass = ms.accuracy == null ? '' : (ms.accuracy >= 80 ? 'ok' : (ms.accuracy >= 55 ? 'warn' : 'err'));
      const badge = ms.due > 0
        ? `<span class="module-tag due">${ms.due} ${escapeHtml(tr('dueBadge'))}</span>`
        : (ms.accuracy != null
            ? `<span class="module-tag ${ms.accuracy >= 80 ? 'good' : ''}">${ms.accuracy}%</span>`
            : `<span class="module-tag">${escapeHtml(tr('notStarted'))}</span>`);

      const pct = ms.accuracy != null ? ms.accuracy : Math.round((ms.doneLessons / Math.max(1, ms.totalLessons)) * 100);
      return `
        <button type="button" class="module-card" data-nav="module" data-mod="${m.id}">
          <div class="module-card-top">
            <div class="module-glyph">${srText(m.glyph)}</div>
            ${badge}
          </div>
          <div>
            <h3>${plainBilingual(m.title)}</h3>
            <p>${plainBilingual(m.subtitle)}</p>
          </div>
          <div>
            <div class="progress-track">
              <div class="progress-fill ${barClass}" style="width: ${pct}%"></div>
            </div>
            <div class="module-meta">
              <span>${getLessonGroups(m).length} ${escapeHtml(tr('sectionsUnit'))} · ${ms.doneLessons}/${ms.totalLessons} ${escapeHtml(tr('stepsUnit'))}</span>
              <span>${ms.attemptedCount}/${ms.totalEx} ${escapeHtml(tr('exercisesUnit'))}</span>
            </div>
          </div>
        </button>
      `;
    }).join('');

    let diagBanner = '';
    if (state.diagnostic) {
      const d = state.diagnostic;
      const rows = modules.map((m) => {
        const bm = (d.byModule && d.byModule[m.id]) || { correct: 0, total: 0 };
        const pct = bm.total ? Math.round((bm.correct / bm.total) * 100) : 0;
        const cls = pct >= 80 ? 'ok' : (pct >= 55 ? 'warn' : 'err');
        return `
          <div class="breakdown-row">
            <div class="breakdown-label">${plainBilingual(m.title)}</div>
            <div class="progress-track"><div class="progress-fill ${cls}" style="width:${pct}%"></div></div>
            <div class="breakdown-pct">${pct}%</div>
          </div>
        `;
      }).join('');
      diagBanner = `
        <section class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:8px;">
            <strong>${escapeHtml(tr('navDiagnostic'))}: ${d.score}/${d.total} (${Math.round((d.score / d.total) * 100)}%)</strong>
            <button type="button" class="btn btn-ghost btn-sm" data-action="start-diag">↻ ${escapeHtml(tr('newRound'))}</button>
          </div>
          ${rows}
        </section>
      `;
    }

    return `
      <div class="stack-lg">
        <header class="page-head" style="margin-bottom:0;">
          <div class="eyebrow">${escapeHtml(tr('homeEyebrow'))}</div>
          <h1 class="page-title">${escapeHtml(tr('homeTitle'))}</h1>
          <p class="page-sub">${escapeHtml(tr('homeSub'))}</p>
        </header>

        <section class="hero-card">
          <div>
            <h2>${escapeHtml(heroTitle)}</h2>
            <p>${escapeHtml(heroDesc)}</p>
          </div>
          <div class="hero-actions">${heroButtons}</div>
        </section>

        <section class="grid-4">
          <div class="stat-card">
            <div class="stat-value">${g.attempts > 0 ? g.mastery + '%' : '—'}</div>
            <div class="stat-label">${escapeHtml(tr('statMastery'))}</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${g.doneLessons}/${g.totalLessons}</div>
            <div class="stat-label">${escapeHtml(tr('statLessons'))}</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${g.dueCount}</div>
            <div class="stat-label">${escapeHtml(tr('statDue'))}</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">${state.streak.count || 0}</div>
            <div class="stat-label">${escapeHtml(tr('statStreak'))}</div>
          </div>
        </section>

        ${diagBanner}

        <section>
          <h2 style="font-family:var(--font-serif);font-size:21px;margin:0 0 14px;">${escapeHtml(tr('sectionModules'))}</h2>
          <div class="grid-2">${moduleCards}</div>
        </section>
      </div>
    `;
  }

  function renderLessonBlock(b) {
    switch (b.type) {
      case 'p':
        return `<p>${rich(b.text)}</p>`;
      case 'h3':
        return `<h3>${rich(b.text)}</h3>`;
      case 'ul':
        return `<ul>${b.items.map((it) => `<li>${rich(it)}</li>`).join('')}</ul>`;
      case 'callout': {
        const cls = b.variant === 'trap' ? 'trap' : 'rule';
        const title = b.title ? plainBilingual(b.title) : (b.variant === 'trap' ? tr('trapLabel') : tr('ruleLabel'));
        return `
          <div class="callout ${cls}">
            <div class="callout-title">${escapeHtml(title)}</div>
            <div>${rich(b.text)}</div>
          </div>
        `;
      }
      case 'compare':
        return `
          <div class="compare-grid">
            <div class="compare-box wrong">
              <div class="compare-label">✗ ${escapeHtml(tr('wrongLabel'))}</div>
              <div class="compare-sr">${srText(b.wrong)}</div>
              ${b.wrongNote ? `<div class="compare-note">${plainBilingual(b.wrongNote)}</div>` : ''}
            </div>
            <div class="compare-box right">
              <div class="compare-label">✓ ${escapeHtml(tr('rightLabel'))}</div>
              <div class="compare-sr">${srText(b.right)}</div>
              ${b.rightNote ? `<div class="compare-note">${plainBilingual(b.rightNote)}</div>` : ''}
            </div>
          </div>
        `;
      case 'table': {
        const ths = b.headers.map((h) => `<th>${typeof h === 'object' ? plainBilingual(h) : escapeHtml(fmtSr(h, script()))}</th>`).join('');
        const trs = b.rows.map((row) => `
          <tr>
            ${row.map((cell) => {
              if (typeof cell === 'object') return `<td>${rich(cell)}</td>`;
              return `<td class="mono-sr">${escapeHtml(fmtSr(cell, script()))}</td>`;
            }).join('')}
          </tr>
        `).join('');
        return `<div class="table-wrap"><table class="data-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
      }
      default:
        return '';
    }
  }

  function renderMiniCheckSection(mod, lesson, nextLesson) {
    const miniExs = getLessonExercises(mod, lesson);
    if (!miniExs.length) return '';

    let answeredCount = 0;
    let correctCount = 0;
    const cardsHtml = miniExs.map((ex, i) => {
      const ma = ui.miniAnswers[ex.id] || null;
      const isDone = !!(ma && ma.answered);
      if (isDone) {
        answeredCount += 1;
        if (ma.correct) correctCount += 1;
      }
      const cardCls = isDone ? (ma.correct ? 'is-correct' : 'is-wrong') : '';
      const levelClass = ex.level === 'C2' ? 'level-c2' : 'level-c1';

      let body = '';
      if (ex.type === 'mc') {
        body = `<div class="mini-options">${ex.options.map((opt, idx) => {
          let cls = '';
          if (isDone) {
            if (idx === ex.answerIndex) cls = ma.selectedIndex === idx ? 'selected-correct' : 'reveal-correct';
            else if (idx === ma.selectedIndex) cls = 'selected-wrong';
          }
          return `
            <button type="button" class="option-btn ${cls}" data-action="mini-opt" data-ex-id="${ex.id}" data-lesson-id="${lesson.id}" data-opt="${idx}" ${isDone ? 'disabled' : ''}>
              <span class="option-key">${idx + 1}</span>
              <span>${srText(opt)}</span>
            </button>
          `;
        }).join('')}</div>`;
      } else {
        const dias = script() === 'cyr'
          ? ['ч', 'ћ', 'џ', 'ђ', 'ш', 'ж']
          : ['č', 'ć', 'dž', 'đ', 'š', 'ž'];
        const inputId = `mini-input-${ex.id}`;
        body = `
          <form class="mini-input-form" data-ex-id="${ex.id}" data-lesson-id="${lesson.id}" autocomplete="off">
            <div class="input-row">
              <input type="text" id="${inputId}" class="text-input" placeholder="${escapeHtml(tr('inputPlaceholder'))}" value="${escapeHtml((ma && ma.inputVal) || '')}" ${isDone ? 'disabled' : ''} />
              ${!isDone ? `<button type="submit" class="btn btn-primary btn-sm">${escapeHtml(tr('checkMiniBtn'))}</button>` : ''}
            </div>
            ${!isDone ? `<div class="diacritic-bar">${dias.map((ch) => `<button type="button" class="dia-btn" data-insert-target="${inputId}" data-insert="${ch}">${ch}</button>`).join('')}</div>` : ''}
            ${ma && ma.inputError ? `<div style="color:var(--err);font-size:13px;margin-top:6px;">${escapeHtml(ma.inputError)}</div>` : ''}
          </form>
        `;
      }

      let feedback = '';
      if (isDone) {
        const correctDisplay = ex.type === 'mc' ? ex.options[ex.answerIndex] : ex.displayAnswer;
        feedback = `
          <div class="feedback-box ${ma.correct ? 'correct' : 'wrong'}" style="margin-top:12px;">
            <div class="feedback-head">${ma.correct ? '✓ ' + escapeHtml(tr('whyCorrectHead')) : '✗ ' + escapeHtml(tr('wrongHead'))}</div>
            ${!ma.correct ? `<div class="feedback-answer">${escapeHtml(tr('correctAnswerWas'))} ${srText(correctDisplay)}</div>` : ''}
            <div>${rich(ex.explanation)}</div>
          </div>
        `;
      }

      return `
        <div class="mini-card ${cardCls}">
          <div class="mini-q-top">
            <span class="mini-q-num">${escapeHtml(tr('questionOf', { cur: i + 1, total: miniExs.length }))}</span>
            <span class="pill ${levelClass}">${escapeHtml(ex.level)}</span>
          </div>
          <p class="mini-prompt">${rich(ex.prompt)}</p>
          ${ex.sentence ? `<div class="mini-sentence">${srText(ex.sentence)}</div>` : ''}
          ${body}
          ${feedback}
        </div>
      `;
    }).join('');

    const showReset = answeredCount > 0;
    const allCorrect = answeredCount === miniExs.length && correctCount === miniExs.length;

    return `
      <section class="mini-section">
        <div class="mini-header">
          <div>
            <h3>${escapeHtml(tr('applyNowTitle'))}</h3>
            <p>${escapeHtml(tr('applyNowSub', { count: miniExs.length }))}</p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${answeredCount > 0 ? `<span class="pill ${allCorrect ? 'accent' : ''}">${escapeHtml(tr('miniCheckScore', { correct: correctCount, total: miniExs.length }))}</span>` : ''}
            ${showReset ? `<button type="button" class="btn btn-ghost btn-sm" data-action="mini-reset" data-lesson-id="${lesson.id}">↻ ${escapeHtml(tr('miniCheckRetry'))}</button>` : ''}
          </div>
        </div>
        ${cardsHtml}
        ${allCorrect ? `
          <div class="mini-banner-done">
            <span>✓ ${escapeHtml(tr('miniCheckAllDone'))}</span>
            ${nextLesson ? `<button type="button" class="btn btn-primary btn-sm" data-lesson="${nextLesson.id}">${escapeHtml(tr('nextLesson'))} →</button>` : ''}
          </div>
        ` : ''}
      </section>
    `;
  }

  function renderModule() {
    const mod = moduleById[ui.moduleId] || modules[0];
    if (!mod) return renderHome();
    ui.moduleId = mod.id;

    const ms = getModuleStats(mod);
    const activeLesson = mod.lessons.find((l) => l.id === ui.lessonId) || mod.lessons[0];
    ui.lessonId = activeLesson ? activeLesson.id : null;
    const groups = getLessonGroups(mod);

    let bodyHtml = '';
    if (ui.moduleTab === 'theory' && activeLesson) {
      const lIdx = mod.lessons.findIndex((l) => l.id === activeLesson.id);
      const isDone = !!state.lessonsDone[activeLesson.id];
      const prevLesson = mod.lessons[lIdx - 1];
      const nextLesson = mod.lessons[lIdx + 1];
      const stepPct = Math.round(((lIdx + 1) / mod.lessons.length) * 100);

      const listHtml = groups.map((grp) => `
        <div class="lesson-group">
          <div class="lesson-group-title">${plainBilingual(grp.label)}</div>
          <div class="lesson-group-items">
            ${grp.items.map(({ lesson: l, index }) => {
              const done = !!state.lessonsDone[l.id];
              const lExs = getLessonExercises(mod, l);
              const solvedCount = lExs.filter((ex) => {
                const st = state.exerciseStats[ex.id];
                return st && st.correct > 0;
              }).length;
              return `
                <button type="button" class="lesson-item ${l.id === activeLesson.id ? 'active' : ''}" data-lesson="${l.id}">
                  <span class="lesson-dot ${done ? 'done' : ''}">${done ? '✓' : (index + 1)}</span>
                  <span style="min-width:0;">
                    <div class="lesson-item-title">${plainBilingual(l.title)}</div>
                    <div class="lesson-item-sub">${escapeHtml(l.readTime || '2 min')}${lExs.length ? ` · ${solvedCount}/${lExs.length}` : ''}</div>
                  </span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `).join('');

      const mobileOptions = groups.map((grp) => `
        <optgroup label="${escapeHtml(lang() === 'sr' ? fmtSr(grp.label.sr, script()) : grp.label.de)}">
          ${grp.items.map(({ lesson: l, index }) => {
            const doneMark = state.lessonsDone[l.id] ? '✓ ' : '';
            const titleText = lang() === 'sr' ? fmtSr(l.title.sr, script()) : l.title.de;
            return `<option value="${l.id}" ${l.id === activeLesson.id ? 'selected' : ''}>${doneMark}${index + 1}. ${escapeHtml(titleText)}</option>`;
          }).join('')}
        </optgroup>
      `).join('');

      bodyHtml = `
        <div class="mobile-step-picker">
          <select id="mobile-step-select" class="step-select" aria-label="${escapeHtml(tr('chooseStepMobile'))}">
            ${mobileOptions}
          </select>
        </div>

        <div class="lesson-layout">
          <div class="lesson-list">${listHtml}</div>
          <article class="card lesson-article">
            <div class="step-banner">
              <span class="step-kicker">${escapeHtml(tr('stepOf', { cur: lIdx + 1, total: mod.lessons.length }))}${activeLesson.group ? ' · ' + plainBilingual(activeLesson.group) : ''}</span>
              <span style="font-size:12.5px;color:var(--ink-soft);">${escapeHtml(activeLesson.readTime || '2 min')}</span>
            </div>
            <div class="progress-track" style="margin-bottom:16px;height:5px;">
              <div class="progress-fill" style="width:${stepPct}%"></div>
            </div>

            <h2>${plainBilingual(activeLesson.title)}</h2>
            ${activeLesson.blocks.map(renderLessonBlock).join('')}

            ${renderMiniCheckSection(mod, activeLesson, nextLesson)}

            <div class="quiz-actions" style="border-top:1px solid var(--border);padding-top:16px;margin-top:24px;">
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${prevLesson ? `<button type="button" class="btn btn-ghost btn-sm" data-lesson="${prevLesson.id}">← ${escapeHtml(tr('prevLesson'))}</button>` : ''}
                <button type="button" class="btn ${isDone ? 'btn-secondary' : 'btn-ghost'} btn-sm" data-action="toggle-lesson" data-lesson-id="${activeLesson.id}">
                  ${isDone ? '✓ ' + escapeHtml(tr('markedDone')) : escapeHtml(tr('markDone'))}
                </button>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${nextLesson
                  ? `<button type="button" class="btn btn-primary" data-lesson="${nextLesson.id}">${escapeHtml(tr('nextLesson'))} →</button>`
                  : `<button type="button" class="btn btn-primary" data-action="start-module-quiz" data-mod="${mod.id}">${escapeHtml(tr('startPractice'))} →</button>`
                }
              </div>
            </div>
          </article>
        </div>
      `;
    } else {
      const exRows = mod.exercises.map((ex, i) => {
        const s = state.exerciseStats[ex.id];
        const status = !s ? `<span class="pill">${escapeHtml(tr('notStarted'))}</span>`
          : (isDue(s)
              ? `<span class="module-tag due">${escapeHtml(tr('dueBadge'))}</span>`
              : `<span class="module-tag good">${Math.round((s.correct / s.attempts) * 100)}%</span>`);
        return `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid var(--border);">
            <div style="min-width:0;">
              <div style="font-weight:600;font-size:14.5px;">${i + 1}. ${escapeHtml(fmtSr(ex.topic, script()))}</div>
              <div style="font-size:12.5px;color:var(--ink-soft);margin-top:2px;">${ex.type === 'input' ? (lang() === 'sr' ? fmtSr('Upis odgovora', script()) : 'Freie Eingabe') : (lang() === 'sr' ? fmtSr('Višestruki izbor', script()) : 'Multiple Choice')} · ${escapeHtml(ex.level)}</div>
            </div>
            ${status}
          </div>
        `;
      }).join('');

      bodyHtml = `
        <div class="stack-md">
          <div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;">
            <div>
              <h3 style="margin:0 0 4px;font-family:var(--font-serif);font-size:20px;">${plainBilingual(mod.title)} — ${ms.totalEx} ${escapeHtml(tr('exercisesUnit'))}</h3>
              <p style="margin:0;color:var(--ink-muted);font-size:14px;">${plainBilingual(mod.description)}</p>
            </div>
            <button type="button" class="btn btn-primary" data-action="start-module-quiz" data-mod="${mod.id}">${escapeHtml(tr('startPractice'))}</button>
          </div>
          <div class="card flush">${exRows}</div>
        </div>
      `;
    }

    return `
      <div>
        <button type="button" class="back-link" data-nav="home">← ${escapeHtml(tr('backHome'))}</button>
        <header class="page-head">
          <div class="eyebrow">${escapeHtml(groups.length + ' ' + tr('sectionsUnit') + ' · ' + ms.doneLessons + '/' + ms.totalLessons + ' ' + tr('stepsUnit'))}${ms.accuracy != null ? ' · ' + ms.accuracy + '%' : ''}</div>
          <h1 class="page-title">${plainBilingual(mod.title)}</h1>
          <p class="page-sub">${plainBilingual(mod.description)}</p>
        </header>

        <div class="tabs" role="tablist">
          <button type="button" class="tab-btn ${ui.moduleTab === 'theory' ? 'active' : ''}" data-mod-tab="theory">${escapeHtml(tr('tabTheory'))}</button>
          <button type="button" class="tab-btn ${ui.moduleTab === 'practice' ? 'active' : ''}" data-mod-tab="practice">${escapeHtml(tr('tabPractice'))} (${ms.totalEx})</button>
        </div>

        ${bodyHtml}
      </div>
    `;
  }

  function renderQuiz() {
    const q = ui.quiz;
    if (!q) return renderHome();

    if (q.finished) {
      const total = q.results.length;
      const correct = q.results.filter((r) => r.correct).length;
      const pct = total ? Math.round((correct / total) * 100) : 0;
      const wrongIds = q.results.filter((r) => !r.correct).map((r) => r.exId);

      // Breakdown per module
      const byMod = {};
      for (const r of q.results) {
        if (!byMod[r.moduleId]) byMod[r.moduleId] = { correct: 0, total: 0 };
        byMod[r.moduleId].total += 1;
        if (r.correct) byMod[r.moduleId].correct += 1;
      }

      let weakestId = null;
      let weakestPct = 101;
      const modRows = Object.keys(byMod).map((mid) => {
        const m = moduleById[mid];
        const bm = byMod[mid];
        const mp = Math.round((bm.correct / bm.total) * 100);
        if (mp < weakestPct) { weakestPct = mp; weakestId = mid; }
        const cls = mp >= 80 ? 'ok' : (mp >= 55 ? 'warn' : 'err');
        return `
          <div class="breakdown-row">
            <div class="breakdown-label">${m ? plainBilingual(m.title) : mid}</div>
            <div class="progress-track"><div class="progress-fill ${cls}" style="width:${mp}%"></div></div>
            <div class="breakdown-pct">${mp}%</div>
          </div>
        `;
      }).join('');

      return `
        <div class="quiz-shell stack-md">
          <button type="button" class="back-link" data-nav="home">← ${escapeHtml(tr('backHome'))}</button>
          <div class="card stack-md">
            <div>
              <div class="eyebrow">${plainBilingual(q.title)}</div>
              <h1 class="page-title" style="margin-bottom:6px;">${escapeHtml(tr('resultTitle'))}</h1>
              <p class="page-sub">${escapeHtml(q.mode === 'diagnostic' ? tr('resultDiagSub') : tr('resultPracticeSub'))}</p>
            </div>
            <div style="display:flex;align-items:baseline;gap:14px;">
              <div class="result-score">${pct}%</div>
              <div style="color:var(--ink-muted);font-size:16px;">${correct} / ${total}</div>
            </div>
            <div>${modRows}</div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;padding-top:6px;">
              ${wrongIds.length > 0 ? `<button type="button" class="btn btn-primary" data-action="retry-wrong">${escapeHtml(tr('retryWrong'))} (${wrongIds.length})</button>` : ''}
              ${weakestId ? `<button type="button" class="btn btn-secondary" data-nav="module" data-mod="${weakestId}">${escapeHtml(tr('openWeakest'))}</button>` : ''}
              <button type="button" class="btn btn-ghost" data-nav="home">${escapeHtml(tr('backHome'))}</button>
            </div>
          </div>
        </div>
      `;
    }

    const ex = q.exercises[q.index];
    const mod = moduleById[ex.moduleId];
    const progressPct = Math.round(((q.index + (q.answered ? 1 : 0)) / q.exercises.length) * 100);
    const levelClass = ex.level === 'C2' ? 'level-c2' : 'level-c1';

    let answerUi = '';
    if (ex.type === 'mc') {
      answerUi = `<div class="options-list">${ex.options.map((opt, idx) => {
        let cls = '';
        if (q.answered) {
          if (idx === ex.answerIndex) cls = q.selectedIndex === idx ? 'selected-correct' : 'reveal-correct';
          else if (idx === q.selectedIndex) cls = 'selected-wrong';
        }
        return `
          <button type="button" class="option-btn ${cls}" data-action="choose-opt" data-opt="${idx}" ${q.answered ? 'disabled' : ''}>
            <span class="option-key">${idx + 1}</span>
            <span>${srText(opt)}</span>
          </button>
        `;
      }).join('')}</div>`;
    } else {
      const dias = script() === 'cyr'
        ? ['ч', 'ћ', 'џ', 'ђ', 'ш', 'ж']
        : ['č', 'ć', 'dž', 'đ', 'š', 'ž'];
      answerUi = `
        <form id="quiz-input-form" autocomplete="off">
          <div class="input-row">
            <input type="text" id="quiz-text-input" class="text-input" placeholder="${escapeHtml(tr('inputPlaceholder'))}" value="${escapeHtml(q.inputVal || '')}" ${q.answered ? 'disabled' : ''} />
            ${!q.answered ? `<button type="submit" class="btn btn-primary">${escapeHtml(tr('checkAnswer'))}</button>` : ''}
          </div>
          ${!q.answered ? `<div class="diacritic-bar">${dias.map((ch) => `<button type="button" class="dia-btn" data-insert="${ch}">${ch}</button>`).join('')}</div>` : ''}
          ${q.inputError ? `<div style="color:var(--err);font-size:13px;margin-top:6px;">${escapeHtml(q.inputError)}</div>` : ''}
        </form>
      `;
    }

    let feedbackHtml = '';
    if (q.answered) {
      const correctDisplay = ex.type === 'mc' ? ex.options[ex.answerIndex] : ex.displayAnswer;
      feedbackHtml = `
        <div class="feedback-box ${q.lastCorrect ? 'correct' : 'wrong'}">
          <div class="feedback-head">${q.lastCorrect ? '✓ ' + escapeHtml(tr('correctHead')) : '✗ ' + escapeHtml(tr('wrongHead'))}</div>
          ${!q.lastCorrect ? `<div class="feedback-answer">${escapeHtml(tr('correctAnswerWas'))} ${srText(correctDisplay)}</div>` : ''}
          <div>${rich(ex.explanation)}</div>
        </div>
      `;
    }

    const isLast = q.index >= q.exercises.length - 1;

    return `
      <div class="quiz-shell">
        <button type="button" class="back-link" data-nav="home">← ${escapeHtml(tr('backHome'))}</button>
        <div class="quiz-progress-row">
          <span><strong>${plainBilingual(q.title)}</strong></span>
          <span>${escapeHtml(tr('questionOf', { cur: q.index + 1, total: q.exercises.length }))}</span>
        </div>
        <div class="progress-track" style="margin-bottom:16px;">
          <div class="progress-fill" style="width:${progressPct}%"></div>
        </div>

        <div class="card">
          <div class="quiz-tags">
            ${mod ? `<span class="pill accent">${plainBilingual(mod.title)}</span>` : ''}
            <span class="pill">${escapeHtml(fmtSr(ex.topic, script()))}</span>
            <span class="pill ${levelClass}">${escapeHtml(ex.level)}</span>
          </div>

          <p class="quiz-prompt">${rich(ex.prompt)}</p>
          ${ex.sentence ? `<div class="quiz-sentence">${srText(ex.sentence)}</div>` : ''}

          ${answerUi}
          ${feedbackHtml}

          <div class="quiz-actions">
            <span style="font-size:12px;color:var(--ink-soft);">${ex.type === 'mc' ? escapeHtml(tr('keyHint')) : ''}</span>
            <div style="display:flex;gap:8px;">
              ${!q.answered
                ? `<button type="button" class="btn btn-ghost btn-sm" data-action="skip-q">${escapeHtml(tr('hintSkip'))}</button>`
                : `<button type="button" class="btn btn-primary" data-action="next-q">${escapeHtml(isLast ? tr('finishQuiz') : tr('nextQuestion'))} →</button>`
              }
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderReview() {
    const due = getDueExercises();
    const weak = getWeakExercises();

    const modButtons = modules.map((m) => `
      <button type="button" class="btn btn-secondary" data-action="start-module-quiz" data-mod="${m.id}">
        ${srText(m.glyph)} · ${plainBilingual(m.title)} (${m.exercises.length})
      </button>
    `).join('');

    return `
      <div class="stack-lg">
        <header class="page-head" style="margin-bottom:0;">
          <h1 class="page-title">${escapeHtml(tr('reviewTitle'))}</h1>
          <p class="page-sub">${escapeHtml(tr('reviewSub'))}</p>
        </header>

        <section class="hero-card">
          <div>
            <h2>${due.length > 0 ? `${escapeHtml(tr('heroReviewTitle'))} (${due.length})` : escapeHtml(tr('reviewEmptyTitle'))}</h2>
            <p>${escapeHtml(due.length > 0 ? tr('heroReviewDesc') : tr('reviewEmptyDesc'))}</p>
          </div>
          <div class="hero-actions">
            ${due.length > 0 ? `<button type="button" class="btn btn-primary" data-action="start-due">${escapeHtml(tr('heroReviewCta'))} (${due.length})</button>` : ''}
            <button type="button" class="btn ${due.length > 0 ? 'btn-secondary' : 'btn-primary'}" data-action="start-mixed">${escapeHtml(tr('startMixed'))}</button>
            ${weak.length > 0 ? `<button type="button" class="btn btn-secondary" data-action="start-weak">${escapeHtml(tr('startWeakOnly'))} (${weak.length})</button>` : ''}
          </div>
        </section>

        <section class="card stack-sm">
          <h3 style="margin:0;font-family:var(--font-serif);font-size:19px;">${escapeHtml(tr('startByModule'))}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:10px;padding-top:4px;">${modButtons}</div>
        </section>
      </div>
    `;
  }

  function renderReference() {
    const sheets = (ns.referenceSheets || []).map((s) => {
      const ths = s.headers.map((h) => `<th>${typeof h === 'object' ? plainBilingual(h) : escapeHtml(fmtSr(h, script()))}</th>`).join('');
      const trs = s.rows.map((row) => `
        <tr>
          ${row.map((cell) => {
            if (typeof cell === 'object') return `<td>${rich(cell)}</td>`;
            return `<td class="mono-sr">${escapeHtml(fmtSr(cell, script()))}</td>`;
          }).join('')}
        </tr>
      `).join('');
      return `
        <section class="card stack-sm">
          <h2 style="margin:0;font-family:var(--font-serif);font-size:20px;">${plainBilingual(s.title)}</h2>
          <div class="table-wrap" style="margin:6px 0 0;"><table class="data-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>
        </section>
      `;
    }).join('');

    return `
      <div class="stack-lg">
        <header class="page-head" style="margin-bottom:0;">
          <h1 class="page-title">${escapeHtml(tr('refTitle'))}</h1>
          <p class="page-sub">${escapeHtml(tr('refSub'))}</p>
        </header>
        ${sheets}
      </div>
    `;
  }

  function renderSettings() {
    return `
      <div class="stack-lg" style="max-width:720px;">
        <header class="page-head" style="margin-bottom:0;">
          <h1 class="page-title">${escapeHtml(tr('settingsTitle'))}</h1>
          <p class="page-sub">${escapeHtml(tr('settingsSub'))}</p>
        </header>

        <section class="card stack-md">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;">
            <div>
              <strong>${escapeHtml(tr('prefScriptTitle'))}</strong>
              <div style="font-size:13.5px;color:var(--ink-muted);">${escapeHtml(tr('prefScriptDesc'))}</div>
            </div>
            <div class="segmented">
              <button type="button" class="seg-btn ${script() === 'lat' ? 'active' : ''}" data-set-script="lat">Latinica</button>
              <button type="button" class="seg-btn ${script() === 'cyr' ? 'active' : ''}" data-set-script="cyr">Ћирилица</button>
            </div>
          </div>

          <div style="border-top:1px solid var(--border);padding-top:14px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;">
            <div>
              <strong>${escapeHtml(tr('prefLangTitle'))}</strong>
              <div style="font-size:13.5px;color:var(--ink-muted);">${escapeHtml(tr('prefLangDesc'))}</div>
            </div>
            <div class="segmented">
              <button type="button" class="seg-btn ${lang() === 'de' ? 'active' : ''}" data-set-lang="de">Deutsch</button>
              <button type="button" class="seg-btn ${lang() === 'sr' ? 'active' : ''}" data-set-lang="sr">${srText('Srpski')}</button>
            </div>
          </div>

          <div style="border-top:1px solid var(--border);padding-top:14px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;">
            <div>
              <strong>${escapeHtml(tr('prefThemeTitle'))}</strong>
              <div style="font-size:13.5px;color:var(--ink-muted);">${escapeHtml(tr('prefThemeDesc'))}</div>
            </div>
            <div class="segmented">
              <button type="button" class="seg-btn ${state.prefs.theme === 'light' ? 'active' : ''}" data-set-theme="light">${escapeHtml(tr('themeLight'))}</button>
              <button type="button" class="seg-btn ${state.prefs.theme === 'dark' ? 'active' : ''}" data-set-theme="dark">${escapeHtml(tr('themeDark'))}</button>
            </div>
          </div>
        </section>

        <section class="card" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="btn btn-secondary" data-action="export-data">${escapeHtml(tr('exportBtn'))}</button>
          <label class="btn btn-secondary" style="cursor:pointer;">
            ${escapeHtml(tr('importBtn'))}
            <input type="file" id="import-file-input" accept="application/json" style="display:none;" />
          </label>
          <button type="button" class="btn btn-danger" data-action="reset-data">${escapeHtml(tr('resetBtn'))}</button>
        </section>
      </div>
    `;
  }

  function render() {
    applyPrefs();
    renderNav();

    const root = document.getElementById('app-root');
    if (!root) return;

    let html = '';
    switch (ui.view) {
      case 'module': html = renderModule(); break;
      case 'quiz': html = renderQuiz(); break;
      case 'review': html = renderReview(); break;
      case 'reference': html = renderReference(); break;
      case 'settings': html = renderSettings(); break;
      default: html = renderHome();
    }
    root.innerHTML = html;

    // Auto-focus input in input-type quiz questions
    if (ui.view === 'quiz' && ui.quiz && !ui.quiz.answered && !ui.quiz.finished) {
      const inp = document.getElementById('quiz-text-input');
      if (inp) inp.focus();
    }
  }

  // --- Answer Evaluation ---
  function answerCurrentMc(optIndex) {
    const q = ui.quiz;
    if (!q || q.answered || q.finished) return;
    const ex = q.exercises[q.index];
    const isCorrect = optIndex === ex.answerIndex;
    q.selectedIndex = optIndex;
    q.answered = true;
    q.lastCorrect = isCorrect;
    q.results.push({ exId: ex.id, moduleId: ex.moduleId, correct: isCorrect });
    recordAnswer(state, ex.id, isCorrect);
    render();
  }

  function answerCurrentInput(val) {
    const q = ui.quiz;
    if (!q || q.answered || q.finished) return;
    const trimmed = (val || '').trim();
    if (!trimmed) {
      q.inputError = tr('emptyInput');
      render();
      return;
    }
    q.inputError = '';
    q.inputVal = trimmed;
    const ex = q.exercises[q.index];
    const normUser = normalizeAnswer(trimmed);
    const isCorrect = (ex.answers || []).some((a) => normalizeAnswer(a) === normUser);
    q.answered = true;
    q.lastCorrect = isCorrect;
    q.results.push({ exId: ex.id, moduleId: ex.moduleId, correct: isCorrect });
    recordAnswer(state, ex.id, isCorrect);
    render();
  }

  function advanceQuiz(skip) {
    const q = ui.quiz;
    if (!q) return;
    if (skip && !q.answered) {
      const ex = q.exercises[q.index];
      q.results.push({ exId: ex.id, moduleId: ex.moduleId, correct: false });
      recordAnswer(state, ex.id, false);
    }
    if (q.index >= q.exercises.length - 1) {
      q.finished = true;
      if (q.mode === 'diagnostic') {
        const byModule = {};
        let score = 0;
        for (const r of q.results) {
          if (!byModule[r.moduleId]) byModule[r.moduleId] = { correct: 0, total: 0 };
          byModule[r.moduleId].total += 1;
          if (r.correct) {
            byModule[r.moduleId].correct += 1;
            score += 1;
          }
        }
        state.diagnostic = {
          date: new Date().toISOString(),
          score,
          total: q.results.length,
          byModule,
        };
        saveState(state);
      }
    } else {
      q.index += 1;
      q.answered = false;
      q.lastCorrect = false;
      q.selectedIndex = null;
      q.inputVal = '';
      q.inputError = '';
    }
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // --- Event Delegation ---
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;

    // Script toggle
    const setScript = btn.getAttribute('data-set-script');
    if (setScript) {
      state.prefs.script = setScript;
      saveState(state);
      render();
      return;
    }

    // Language toggle
    const setLang = btn.getAttribute('data-set-lang');
    if (setLang) {
      state.prefs.lang = setLang;
      saveState(state);
      render();
      return;
    }

    // Theme toggle
    const setTheme = btn.getAttribute('data-set-theme');
    if (setTheme) {
      state.prefs.theme = setTheme;
      saveState(state);
      render();
      return;
    }

    if (btn.id === 'theme-toggle' || btn.id === 'mobile-theme-toggle') {
      state.prefs.theme = state.prefs.theme === 'dark' ? 'light' : 'dark';
      saveState(state);
      render();
      return;
    }
    if (btn.id === 'mobile-script-toggle') {
      state.prefs.script = script() === 'cyr' ? 'lat' : 'cyr';
      saveState(state);
      render();
      return;
    }
    if (btn.id === 'mobile-lang-toggle') {
      state.prefs.lang = lang() === 'de' ? 'sr' : 'de';
      saveState(state);
      render();
      return;
    }

    // Diacritic helper buttons (works for both main quiz and inline mini-checks!)
    const ins = btn.getAttribute('data-insert');
    if (ins) {
      const targetId = btn.getAttribute('data-insert-target') || 'quiz-text-input';
      const inp = document.getElementById(targetId);
      if (inp) {
        const start = inp.selectionStart != null ? inp.selectionStart : inp.value.length;
        const end = inp.selectionEnd != null ? inp.selectionEnd : inp.value.length;
        inp.value = inp.value.slice(0, start) + ins + inp.value.slice(end);
        inp.focus();
        inp.setSelectionRange(start + ins.length, start + ins.length);
      }
      return;
    }

    // Navigation
    const nav = btn.getAttribute('data-nav');
    if (nav) {
      if (nav === 'module') {
        const mid = btn.getAttribute('data-mod');
        ui.view = 'module';
        ui.moduleId = mid;
        ui.moduleTab = 'theory';
        const mod = moduleById[mid];
        ui.lessonId = mod && mod.lessons[0] ? mod.lessons[0].id : null;
      } else if (nav === 'diagnostic') {
        startQuiz('diagnostic', getDiagnosticExercises(), { de: 'Einstufungstest', sr: 'Dijagnostički test' });
        return;
      } else {
        ui.view = nav;
      }
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Module tabs & lessons
    const modTab = btn.getAttribute('data-mod-tab');
    if (modTab) {
      ui.moduleTab = modTab;
      render();
      return;
    }
    const lesson = btn.getAttribute('data-lesson');
    if (lesson) {
      ui.lessonId = lesson;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Actions
    const action = btn.getAttribute('data-action');
    if (!action) return;

    if (action === 'start-diag') {
      startQuiz('diagnostic', getDiagnosticExercises(), { de: 'Einstufungstest', sr: 'Dijagnostički test' });
    } else if (action === 'start-mixed') {
      startQuiz('mixed', shuffle(allExercises).slice(0, 10), { de: 'Gemischtes Training', sr: 'Mešoviti trening' });
    } else if (action === 'start-due') {
      startQuiz('review', shuffle(getDueExercises()), { de: 'Wiederholung', sr: 'Ponavljanje' });
    } else if (action === 'start-weak') {
      startQuiz('review', shuffle(getWeakExercises()), { de: 'Schwierige Fragen', sr: 'Teža pitanja' });
    } else if (action === 'start-module-quiz') {
      const mod = moduleById[btn.getAttribute('data-mod')];
      if (mod) {
        const list = shuffle(mod.exercises.map((e) => Object.assign({}, e, { moduleId: mod.id })));
        startQuiz('module', list, mod.title);
      }
    } else if (action === 'toggle-lesson') {
      const lid = btn.getAttribute('data-lesson-id');
      state.lessonsDone[lid] = !state.lessonsDone[lid];
      saveState(state);
      if (state.lessonsDone[lid]) showToast(tr('toastLessonDone'));
      render();
    } else if (action === 'mini-opt') {
      const exId = btn.getAttribute('data-ex-id');
      const lessonId = btn.getAttribute('data-lesson-id');
      const optIdx = Number(btn.getAttribute('data-opt'));
      const ex = exerciseById[exId];
      if (!ex || (ui.miniAnswers[exId] && ui.miniAnswers[exId].answered)) return;
      const isCorrect = optIdx === ex.answerIndex;
      ui.miniAnswers[exId] = { answered: true, correct: isCorrect, selectedIndex: optIdx };
      recordAnswer(state, exId, isCorrect);
      checkAutoCompleteLesson(lessonId);
      render();
    } else if (action === 'mini-reset') {
      const lessonId = btn.getAttribute('data-lesson-id');
      const mod = moduleById[ui.moduleId];
      const lesson = mod && mod.lessons.find((l) => l.id === lessonId);
      if (lesson && lesson.exerciseIds) {
        lesson.exerciseIds.forEach((id) => { delete ui.miniAnswers[id]; });
      }
      render();
    } else if (action === 'choose-opt') {
      answerCurrentMc(Number(btn.getAttribute('data-opt')));
    } else if (action === 'next-q') {
      advanceQuiz(false);
    } else if (action === 'skip-q') {
      advanceQuiz(true);
    } else if (action === 'retry-wrong') {
      const q = ui.quiz;
      if (!q) return;
      const wrongSet = new Set(q.results.filter((r) => !r.correct).map((r) => r.exId));
      const exs = q.exercises.filter((e) => wrongSet.has(e.id));
      startQuiz('review', shuffle(exs), { de: 'Fehler wiederholen', sr: 'Ponavljanje grešaka' });
    } else if (action === 'export-data') {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `srpski-lab-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(tr('toastExported'));
    } else if (action === 'reset-data') {
      if (window.confirm(tr('resetConfirm'))) {
        const fresh = defaultState();
        fresh.prefs = state.prefs;
        Object.keys(state).forEach((k) => { state[k] = fresh[k]; });
        saveState(state);
        showToast(tr('toastReset'));
        ui.view = 'home';
        render();
      }
    }
  });

  function checkAutoCompleteLesson(lessonId) {
    const mod = moduleById[ui.moduleId];
    const lesson = mod && mod.lessons.find((l) => l.id === lessonId);
    if (!lesson || !lesson.exerciseIds || !lesson.exerciseIds.length) return;
    const allOk = lesson.exerciseIds.every((id) => ui.miniAnswers[id] && ui.miniAnswers[id].correct);
    if (allOk && !state.lessonsDone[lessonId]) {
      state.lessonsDone[lessonId] = true;
      saveState(state);
      showToast(tr('toastLessonDone'));
    }
  }

  // Form submit for typed quiz answers & inline mini-check inputs
  document.addEventListener('submit', (e) => {
    if (e.target && e.target.id === 'quiz-input-form') {
      e.preventDefault();
      const inp = document.getElementById('quiz-text-input');
      answerCurrentInput(inp ? inp.value : '');
      return;
    }
    if (e.target && e.target.classList && e.target.classList.contains('mini-input-form')) {
      e.preventDefault();
      const exId = e.target.getAttribute('data-ex-id');
      const lessonId = e.target.getAttribute('data-lesson-id');
      const inp = document.getElementById(`mini-input-${exId}`);
      const trimmed = ((inp && inp.value) || '').trim();
      if (!trimmed) {
        ui.miniAnswers[exId] = { answered: false, inputVal: '', inputError: tr('emptyInput') };
        render();
        return;
      }
      const ex = exerciseById[exId];
      if (!ex) return;
      const normUser = normalizeAnswer(trimmed);
      const isCorrect = (ex.answers || []).some((a) => normalizeAnswer(a) === normUser);
      ui.miniAnswers[exId] = { answered: true, correct: isCorrect, inputVal: trimmed, inputError: '' };
      recordAnswer(state, exId, isCorrect);
      checkAutoCompleteLesson(lessonId);
      render();
    }
  });

  // Mobile step selector & Import JSON backup
  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'mobile-step-select') {
      ui.lessonId = e.target.value;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (e.target && e.target.id === 'import-file-input') {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || typeof parsed !== 'object') throw new Error('Invalid');
          const merged = Object.assign(defaultState(), parsed);
          Object.keys(state).forEach((k) => { state[k] = merged[k]; });
          saveState(state);
          showToast(tr('toastImported'));
          render();
        } catch {
          showToast(tr('toastImportErr'));
        }
      };
      reader.readAsText(file);
    }
  });

  // Keyboard shortcuts during quiz (1-4 & Enter)
  document.addEventListener('keydown', (e) => {
    if (ui.view !== 'quiz' || !ui.quiz || ui.quiz.finished) return;
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;

    const ex = ui.quiz.exercises[ui.quiz.index];
    if (!ui.quiz.answered && ex.type === 'mc' && ['1', '2', '3', '4'].includes(e.key)) {
      const idx = Number(e.key) - 1;
      if (idx < ex.options.length) {
        answerCurrentMc(idx);
      }
    } else if (ui.quiz.answered && e.key === 'Enter') {
      e.preventDefault();
      advanceQuiz(false);
    }
  });

  // Initial render
  render();
})(window.SrpskiLab);
