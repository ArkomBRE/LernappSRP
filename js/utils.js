/* Srpski Lab — Utilities: Transliteration, Storage, SRS, Normalization */
window.SrpskiLab = window.SrpskiLab || {};

(function (ns) {
  'use strict';

  const STORAGE_KEY = 'srpski_lab_state_v1';

  // Exact Serbian Latin -> Cyrillic map (handling digraphs first)
  const DIGRAPH_MAP = [
    ['DŽ', 'Џ'], ['Dž', 'Џ'], ['dŽ', 'Џ'], ['dž', 'џ'],
    ['LJ', 'Љ'], ['Lj', 'Љ'], ['lJ', 'Љ'], ['lj', 'љ'],
    ['NJ', 'Њ'], ['Nj', 'Њ'], ['nJ', 'Њ'], ['nj', 'њ'],
  ];

  // Exceptions where n+j / d+ž / l+j are NOT digraphs in Serbian (e.g. nadživeti, injekcija, konjunkcija, podžanr)
  const DIGRAPH_EXCEPTIONS = [
    ['nadživ', 'наджив'],
    ['odživ', 'оджив'],
    ['podžanr', 'поджанр'],
    ['nadžet', 'наджет'],
    ['injekc', 'инјекц'],
    ['konjug', 'конјуг'],
    ['konjunk', 'конјунк'],
    ['tanjug', 'танјуг'],
    ['objek', 'објек'],
    ['subjek', 'субјек'],
    ['adjunkt', 'адјункт'],
  ];

  const SINGLE_MAP = {
    A: 'А', a: 'а',
    B: 'Б', b: 'б',
    V: 'В', v: 'в',
    G: 'Г', g: 'г',
    D: 'Д', d: 'д',
    Đ: 'Ђ', đ: 'ђ',
    E: 'Е', e: 'е',
    Ž: 'Ж', ž: 'ж',
    Z: 'З', z: 'з',
    I: 'И', i: 'и',
    J: 'Ј', j: 'ј',
    K: 'К', k: 'к',
    L: 'Л', l: 'л',
    M: 'М', m: 'м',
    N: 'Н', n: 'н',
    O: 'О', o: 'о',
    P: 'П', p: 'п',
    R: 'Р', r: 'р',
    S: 'С', s: 'с',
    T: 'Т', t: 'т',
    Ć: 'Ћ', ć: 'ћ',
    U: 'У', u: 'у',
    F: 'Ф', f: 'ф',
    H: 'Х', h: 'х',
    C: 'Ц', c: 'ц',
    Č: 'Ч', č: 'ч',
    Š: 'Ш', š: 'ш',
  };

  function preserveCaseReplace(match, cyrLower) {
    if (match === match.toUpperCase()) return cyrLower.toUpperCase();
    if (match[0] === match[0].toUpperCase()) {
      return cyrLower[0].toUpperCase() + cyrLower.slice(1);
    }
    return cyrLower;
  }

  function toCyrillic(text) {
    if (!text) return '';
    let out = String(text);

    // Protect known non-digraph morpheme boundaries
    for (const [lat, cyr] of DIGRAPH_EXCEPTIONS) {
      const re = new RegExp(lat, 'gi');
      out = out.replace(re, (m) => preserveCaseReplace(m, cyr));
    }

    // Replace digraphs
    for (const [lat, cyr] of DIGRAPH_MAP) {
      out = out.split(lat).join(cyr);
    }

    // Replace single characters
    let res = '';
    for (let i = 0; i < out.length; i++) {
      const ch = out[i];
      res += SINGLE_MAP[ch] || ch;
    }
    return res;
  }

  // Inverse: Cyrillic -> Latin (for comparing user input regardless of script!)
  const CYR_TO_LAT = {
    'Џ': 'dž', 'џ': 'dž', 'Љ': 'lj', 'љ': 'lj', 'Њ': 'nj', 'њ': 'nj',
    'А': 'a', 'а': 'a', 'Б': 'b', 'б': 'b', 'В': 'v', 'в': 'v',
    'Г': 'g', 'г': 'g', 'Д': 'd', 'д': 'd', 'Ђ': 'đ', 'ђ': 'đ',
    'Е': 'e', 'е': 'e', 'Ж': 'ž', 'ж': 'ž', 'З': 'z', 'з': 'z',
    'И': 'i', 'и': 'i', 'Ј': 'j', 'ј': 'j', 'К': 'k', 'к': 'k',
    'Л': 'l', 'л': 'l', 'М': 'm', 'м': 'm', 'Н': 'n', 'н': 'n',
    'О': 'o', 'о': 'o', 'П': 'p', 'п': 'p', 'Р': 'r', 'р': 'r',
    'С': 's', 'с': 's', 'Т': 't', 'т': 't', 'Ћ': 'ć', 'ћ': 'ć',
    'У': 'u', 'у': 'u', 'Ф': 'f', 'ф': 'f', 'Х': 'h', 'х': 'h',
    'Ц': 'c', 'ц': 'c', 'Ч': 'č', 'ч': 'č', 'Ш': 'š', 'ш': 'š',
  };

  function toLatinLower(text) {
    let res = '';
    const s = String(text || '');
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      res += CYR_TO_LAT[ch] || ch.toLowerCase();
    }
    return res;
  }

  function normalizeAnswer(text) {
    return toLatinLower(text)
      .replace(/[.,!?;:"'„“”()]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Format Serbian string according to current script
  function fmtSr(text, script) {
    if (!text) return '';
    return script === 'cyr' ? toCyrillic(text) : String(text);
  }

  // Pick bilingual field { de, sr }. When lang==='sr' and script==='cyr', transliterate!
  // When lang==='de', keep German intact (any Serbian terms should be wrapped with {{sr:...}}).
  function tField(val, lang, script) {
    if (val == null) return '';
    if (typeof val === 'string') {
      return lang === 'sr' ? fmtSr(val, script) : renderInlineSr(val, script);
    }
    const chosen = val[lang] !== undefined ? val[lang] : (val.de !== undefined ? val.de : val.sr);
    if (lang === 'sr') {
      return fmtSr(chosen, script);
    }
    return renderInlineSr(chosen, script);
  }

  // Escapes HTML and converts [[...]] Serbian spans into transliterated .sr-inline spans
  function renderInlineSr(raw, script) {
    const str = String(raw == null ? '' : raw);
    const parts = str.split(/(\[\[[^\]]+\]\])/g);
    return parts.map((part) => {
      if (part.startsWith('[[') && part.endsWith(']]')) {
        const inner = part.slice(2, -2);
        return `<span class="sr-inline">${escapeHtml(fmtSr(inner, script))}</span>`;
      }
      return escapeHtml(part);
    }).join('');
  }

  function renderText(val, lang, script) {
    if (val == null) return '';
    if (typeof val === 'string') {
      return lang === 'sr' ? escapeHtml(fmtSr(val, script)) : renderInlineSr(val, script);
    }
    const chosen = val[lang] !== undefined ? val[lang] : (val.de !== undefined ? val.de : val.sr);
    if (lang === 'sr') {
      return renderSrMarkup(chosen, script);
    }
    return renderInlineSr(chosen, script);
  }

  // Allows [[...]] inside SR text too (just unwraps and transliterates)
  function renderSrMarkup(raw, script) {
    const cleaned = String(raw == null ? '' : raw).replace(/\[\[([^\]]+)\]\]/g, '$1');
    return escapeHtml(fmtSr(cleaned, script));
  }

  // Default persisted state
  function defaultState() {
    return {
      prefs: {
        lang: 'de',       // 'de' | 'sr'
        script: 'lat',    // 'lat' | 'cyr'
        theme: 'light',   // 'light' | 'dark'
      },
      lessonsDone: {},    // { [lessonId]: true }
      exerciseStats: {},  // { [exId]: { attempts, correct, lastSeen, nextDue, interval, ease, wrongCount } }
      diagnostic: null,   // { date, score, total, byModule: { [modId]: { correct, total } } }
      streak: { count: 0, lastDate: null },
      totalAnswered: 0,
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed, {
        prefs: Object.assign(defaultState().prefs, parsed.prefs || {}),
        streak: Object.assign(defaultState().streak, parsed.streak || {}),
      });
    } catch {
      return defaultState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function bumpStreak(state) {
    const today = todayStr();
    if (state.streak.lastDate === today) return;
    const yesterday = new Date(Date.now() - 86400000);
    const yStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
    if (state.streak.lastDate === yStr) {
      state.streak.count += 1;
    } else {
      state.streak.count = 1;
    }
    state.streak.lastDate = today;
  }

  // Lightweight SM-2 inspired scheduling
  function recordAnswer(state, exId, isCorrect) {
    const now = Date.now();
    const DAY = 86400000;
    const cur = state.exerciseStats[exId] || {
      attempts: 0,
      correct: 0,
      wrongCount: 0,
      interval: 0,
      ease: 2.3,
      lastSeen: 0,
      nextDue: 0,
    };

    cur.attempts += 1;
    cur.lastSeen = now;
    if (isCorrect) {
      cur.correct += 1;
      if (cur.interval === 0) cur.interval = 1;
      else if (cur.interval === 1) cur.interval = 3;
      else cur.interval = Math.round(cur.interval * cur.ease);
      cur.ease = Math.min(2.9, cur.ease + 0.08);
      cur.nextDue = now + cur.interval * DAY;
    } else {
      cur.wrongCount += 1;
      cur.interval = 0;
      cur.ease = Math.max(1.5, cur.ease - 0.2);
      // Review again soon (10 minutes)
      cur.nextDue = now + 600000;
    }

    state.exerciseStats[exId] = cur;
    state.totalAnswered = (state.totalAnswered || 0) + 1;
    bumpStreak(state);
    saveState(state);
  }

  function isDue(stat) {
    if (!stat) return false;
    return stat.nextDue > 0 && stat.nextDue <= Date.now();
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  ns.utils = {
    toCyrillic,
    toLatinLower,
    normalizeAnswer,
    escapeHtml,
    fmtSr,
    tField,
    renderInlineSr,
    renderText,
    renderSrMarkup,
    defaultState,
    loadState,
    saveState,
    recordAnswer,
    isDue,
    shuffle,
  };
})(window.SrpskiLab);
