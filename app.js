/* ============================================================
   Human Circulatory System Quiz — Cream Land Academy
   - 1 minute per question, auto-advance on timeout
   - No going back, Next only after answering
   - Graded on the server (Google Apps Script) so the answer key
     never reaches the learner's browser
   - One attempt per Student ID (checked on the server + this device)
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- SETTINGS (teacher edits this part) ---------------- */
  var CONFIG = Object.freeze({
    // Paste your Google Apps Script "Web app" URL between the quotes.
    // Leave it empty to run in PREVIEW mode (for testing only).
    SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbyJJdu2GALTrkCzriKkqb6DzmxrSzW0Xwf4W9kG-aCUEVqI4EjcW3DKtRoQK7pMnoWflw/exec',
    QUIZ_ID: 'CLA-SCI-CIRCULATORY-2026',   // must match QUIZ_ID in Code.gs
    SECONDS_PER_QUESTION: 60,
    MARKS_PER_QUESTION: 2,
    SHUFFLE_QUESTIONS: true,
    SHUFFLE_OPTIONS: true,
    REQUEST_TIMEOUT_MS: 25000
  });

  /* ---------------- QUESTIONS (no answers here) ---------------- */
  var TF = [{ k: 'T', t: 'True' }, { k: 'F', t: 'False' }];
  var QUESTIONS = [
    { id: 1, topic: 'general', type: 'single', text: 'What is the main job of the human circulatory system?',
      options: [{ k: 'A', t: 'To help the body digest food' }, { k: 'B', t: 'To transport blood, oxygen and nutrients around the body' }, { k: 'C', t: 'To make bones grow' }, { k: 'D', t: 'To control body movement' }] },
    { id: 2, topic: 'general', type: 'single', text: 'Which organ pumps blood around the body?',
      options: [{ k: 'A', t: 'Lungs' }, { k: 'B', t: 'Brain' }, { k: 'C', t: 'Heart' }, { k: 'D', t: 'Stomach' }] },
    { id: 3, topic: 'general', type: 'tf', text: 'The heart is a muscular organ that pumps blood.', options: TF },
    { id: 4, topic: 'vessels', type: 'single', text: 'Which blood vessels carry blood away from the heart?',
      options: [{ k: 'A', t: 'Veins' }, { k: 'B', t: 'Arteries' }, { k: 'C', t: 'Capillaries' }, { k: 'D', t: 'Nerves' }] },
    { id: 5, topic: 'vessels', type: 'single', text: 'Which blood vessels carry blood back towards the heart?',
      options: [{ k: 'A', t: 'Veins' }, { k: 'B', t: 'Arteries' }, { k: 'C', t: 'Capillaries' }, { k: 'D', t: 'Bones' }] },
    { id: 6, topic: 'vessels', type: 'single', text: 'What is the main function of capillaries?',
      options: [{ k: 'A', t: 'They pump blood' }, { k: 'B', t: 'They store blood' }, { k: 'C', t: 'They allow substances to pass between blood and body cells' }, { k: 'D', t: 'They make blood' }] },
    { id: 7, topic: 'vessels', type: 'tf', text: 'Arteries usually have thick, strong and elastic walls because blood flows through them under high pressure.', options: TF },
    { id: 8, topic: 'vessels', type: 'single', text: 'What is the main use of valves in veins?',
      options: [{ k: 'A', t: 'To make blood red' }, { k: 'B', t: 'To stop blood from flowing backwards' }, { k: 'C', t: 'To pump blood out of the heart' }, { k: 'D', t: 'To carry air' }] },
    { id: 9, topic: 'vessels', type: 'tf', text: 'Most veins contain valves that help blood move in one direction towards the heart.', options: TF },
    { id: 10, topic: 'general', type: 'multi', text: 'Which are functions of the circulatory system?',
      options: [{ k: 'A', t: 'Carrying oxygen to body cells' }, { k: 'B', t: 'Carrying nutrients to body cells' }, { k: 'C', t: 'Breaking food into smaller pieces in the stomach' }, { k: 'D', t: 'Making the body\u2019s bones' }] },
    { id: 11, topic: 'blood', type: 'single', text: 'Which part of the blood carries oxygen around the body?',
      options: [{ k: 'A', t: 'Red blood cells' }, { k: 'B', t: 'White blood cells' }, { k: 'C', t: 'Platelets' }, { k: 'D', t: 'Plasma' }] },
    { id: 12, topic: 'blood', type: 'single', text: 'Which blood component helps the body fight germs and infections?',
      options: [{ k: 'A', t: 'Red blood cells' }, { k: 'B', t: 'White blood cells' }, { k: 'C', t: 'Platelets' }, { k: 'D', t: 'Plasma' }] },
    { id: 13, topic: 'blood', type: 'single', text: 'Which blood component helps blood to clot and stop bleeding?',
      options: [{ k: 'A', t: 'Plasma' }, { k: 'B', t: 'Red blood cells' }, { k: 'C', t: 'Platelets' }, { k: 'D', t: 'White blood cells' }] },
    { id: 14, topic: 'blood', type: 'single', text: 'What is the liquid part of blood called?',
      options: [{ k: 'A', t: 'Plasma' }, { k: 'B', t: 'Platelets' }, { k: 'C', t: 'Haemoglobin' }, { k: 'D', t: 'Capillary' }] },
    { id: 15, topic: 'blood', type: 'multi', text: 'Which are parts of blood?',
      options: [{ k: 'A', t: 'Red blood cells' }, { k: 'B', t: 'White blood cells' }, { k: 'C', t: 'Platelets' }, { k: 'D', t: 'Plasma' }] },
    { id: 16, topic: 'disorders', type: 'tf', text: 'Anaemia can happen when a person has too little haemoglobin or too few healthy red blood cells.', options: TF },
    { id: 17, topic: 'disorders', type: 'single', text: 'Which disease affects the way blood sugar is controlled, rather than being a disease of the blood itself?',
      options: [{ k: 'A', t: 'Sickle cell disease' }, { k: 'B', t: 'Haemophilia' }, { k: 'C', t: 'Anaemia' }, { k: 'D', t: 'Diabetes' }] },
    { id: 18, topic: 'disorders', type: 'single', text: 'What is sickle cell disease?',
      options: [{ k: 'A', t: 'A condition in which some red blood cells become hard and sickle-shaped' }, { k: 'B', t: 'An infection caused by a virus in the lungs' }, { k: 'C', t: 'A disease that makes bones disappear' }, { k: 'D', t: 'A condition in which the heart stops growing' }] },
    { id: 19, topic: 'disorders', type: 'tf', text: 'Haemophilia is a condition in which blood does not clot properly, so bleeding may last longer.', options: TF },
    { id: 20, topic: 'general', type: 'multi', text: 'Which habits help keep the heart and circulatory system healthy?',
      options: [{ k: 'A', t: 'Being physically active' }, { k: 'B', t: 'Eating a balanced diet' }, { k: 'C', t: 'Smoking cigarettes' }, { k: 'D', t: 'Eating only sugary foods' }] }
  ];
  var TOTAL_MARKS = QUESTIONS.length * CONFIG.MARKS_PER_QUESTION;
  var QMAP = {};
  QUESTIONS.forEach(function (q) { QMAP[q.id] = q; });

  /* ---------------- STORAGE ---------------- */
  var STATE_KEY = 'cla_quiz_state_' + CONFIG.QUIZ_ID;
  var DONE_KEY = 'cla_quiz_done_' + CONFIG.QUIZ_ID;
  // When the page is served by Apps Script itself, call the server directly
  var GAS = typeof google !== 'undefined' && google.script && google.script.run;
  var PREVIEW = !GAS && !CONFIG.SCRIPT_URL;

  function load(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
  }
  function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* private mode */ } }
  function drop(key) { try { localStorage.removeItem(key); } catch (e) { } }

  /* ---------------- HELPERS ---------------- */
  var $ = function (id) { return document.getElementById(id); };
  function show(screenId) {
    ['screen-start', 'screen-quiz', 'screen-result'].forEach(function (s) {
      $(s).classList.toggle('active', s === screenId);
    });
    window.scrollTo(0, 0);
  }
  // Strong random numbers (crypto) so every learner gets a truly different order
  function randInt(n) {
    if (window.crypto && crypto.getRandomValues) {
      var buf = new Uint32Array(1), limit = Math.floor(4294967296 / n) * n;
      do { crypto.getRandomValues(buf); } while (buf[0] >= limit);
      return buf[0] % n;
    }
    return Math.floor(Math.random() * n);
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = randInt(i + 1);
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  // Shuffle the questions so that questions on the same topic, and True/False
  // questions, are never next to each other (one cannot give a hint for the next).
  function shuffleQuestions(qs) {
    var ids = qs.map(function (q) { return q.id; });
    function ok(order) {
      for (var i = 1; i < order.length; i++) {
        var a = QMAP[order[i - 1]], b = QMAP[order[i]];
        if (a.topic === b.topic) return false;
        if (a.type === 'tf' && b.type === 'tf') return false;
      }
      return true;
    }
    for (var tries = 0; tries < 20000; tries++) {
      var order = shuffle(ids);
      if (ok(order)) return order;
    }
    return shuffle(ids); // fallback (practically never needed)
  }
  function cleanSpaces(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function titleCase(s) { return s.toLowerCase().replace(/(^|[\s'-])(\p{L})/gu, function (m, p, c) { return p + c.toUpperCase(); }); }
  function prettyDate(d) { return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }); }
  function isoDate(d) {
    var m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }
  function fmtDuration(sec) {
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + ' min ' + String(s).padStart(2, '0') + ' s';
  }
  var toastTimer;
  function toast(msg, ms) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, ms || 2600);
  }
  function normalizeAnswer(sel) {
    if (!sel || !sel.length) return '';
    return sel.slice().sort().join(',');
  }

  /* ---------------- SERVER ---------------- */
  function callServer(payload) {
    if (GAS) {
      return new Promise(function (resolve, reject) {
        var t = setTimeout(function () { reject(new Error('timeout')); }, CONFIG.REQUEST_TIMEOUT_MS);
        google.script.run
          .withSuccessHandler(function (res) { clearTimeout(t); resolve(res); })
          .withFailureHandler(function (err) { clearTimeout(t); reject(err); })
          .api(payload);
      });
    }
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, CONFIG.REQUEST_TIMEOUT_MS) : null;
    return fetch(CONFIG.SCRIPT_URL, {
      method: 'POST',
      // text/plain avoids a CORS pre-flight, which Apps Script cannot answer
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      redirect: 'follow',
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).finally(function () { if (timer) clearTimeout(timer); });
  }

  // Preview mode only: the key is loaded from preview-key.js, which you do
  // NOT need to upload once the Google Sheet is connected.
  var previewKey = null;
  function loadPreviewKey() {
    return new Promise(function (resolve) {
      if (previewKey) return resolve(previewKey);
      var s = document.createElement('script');
      s.src = 'preview-key.js';
      s.onload = function () {
        try { previewKey = JSON.parse(atob(window.__CLA_PREVIEW_KEY || '')); } catch (e) { previewKey = {}; }
        try { delete window.__CLA_PREVIEW_KEY; } catch (e) { window.__CLA_PREVIEW_KEY = undefined; }
        resolve(previewKey);
      };
      s.onerror = function () { previewKey = {}; resolve(previewKey); };
      document.head.appendChild(s);
    });
  }
  function gradeLocally(answers) {
    return loadPreviewKey().then(function (key) {
      var score = 0;
      Object.keys(answers).forEach(function (id) {
        if (answers[id] && key[id] && answers[id] === key[id]) score += CONFIG.MARKS_PER_QUESTION;
      });
      return { ok: true, score: score, total: TOTAL_MARKS, percent: Math.round(score / TOTAL_MARKS * 100), preview: true };
    });
  }

  /* ---------------- STATE ---------------- */
  var state = null;      // the attempt in progress
  var tick = null;       // timer interval
  var advancing = false; // guards against double advance

  function persist() { if (state) save(STATE_KEY, state); }

  /* ================================================================
     START SCREEN
     ================================================================ */
  var today = new Date();
  $('f-date').value = prettyDate(today);
  if (PREVIEW) {
    var note = $('mode-note');
    note.hidden = false;
    note.textContent = 'Preview mode: Google Sheets is not connected yet, so answers are only marked on this device. Add your Web app URL in app.js before giving the quiz to learners.';
  }

  $('f-id').addEventListener('input', function () {
    var pos = this.selectionStart;
    this.value = this.value.toUpperCase().replace(/[^A-Z0-9-]/g, '');
    try { this.setSelectionRange(pos, pos); } catch (e) { }
  });

  function setErr(field, msg) {
    $('e-' + field).textContent = msg || '';
    var input = $('f-' + field);
    if (input && input.tagName === 'INPUT' && input.type !== 'checkbox') input.classList.toggle('invalid', !!msg);
  }

  function validate() {
    var name = cleanSpaces($('f-name').value);
    var cls = cleanSpaces($('f-class').value).toUpperCase();
    var id = $('f-id').value.trim().toUpperCase();
    var ok = true;

    if (name.length < 3 || !/^[\p{L}][\p{L} .'-]*$/u.test(name) || name.split(' ').length < 2) {
      setErr('name', 'Write your full name (first name and last name, letters only).'); ok = false;
    } else setErr('name');

    if (!/^[A-Z0-9][A-Z0-9 .\/-]{0,19}$/.test(cls)) { setErr('class', 'Write your class, e.g. P6 A.'); ok = false; }
    else setErr('class');

    if (!/^[A-Z]{2,5}-\d{2,6}$/.test(id)) { setErr('id', 'Use the format CLA-560.'); ok = false; }
    else setErr('id');

    if (!$('f-agree').checked) { setErr('agree', 'Please tick the box to confirm you have read the rules.'); ok = false; }
    else setErr('agree');

    return ok ? { name: titleCase(name), cls: cls, id: id } : null;
  }

  function formMsg(msg, info) {
    var el = $('form-msg');
    el.textContent = msg || '';
    el.classList.toggle('info', !!info);
  }

  $('start-form').addEventListener('submit', function (e) {
    e.preventDefault();
    formMsg('');
    var who = validate();
    if (!who) return;

    var done = load(DONE_KEY, {});
    if (done[who.id]) {
      formMsg('Student ID ' + who.id + ' has already done this quiz. You can do it only once.');
      return;
    }

    var btn = $('btn-start');
    btn.disabled = true; btn.classList.add('loading');
    $('btn-start').querySelector('.btn-label').textContent = 'Checking';

    var check = PREVIEW
      ? Promise.resolve({ ok: true, exists: false })
      : callServer({ action: 'check', quizId: CONFIG.QUIZ_ID, studentId: who.id, name: who.name });

    check.then(function (res) {
      if (!res || !res.ok) throw new Error((res && res.error) || 'Server error');
      if (res.exists) {
        done[who.id] = { name: who.name, blocked: true };
        save(DONE_KEY, done);
        formMsg('Student ID ' + who.id + ' has already done this quiz. You can do it only once.');
        return;
      }
      beginAttempt(who);
    }).catch(function () {
      formMsg('Could not connect. Check your internet connection and try again.');
    }).finally(function () {
      btn.disabled = false; btn.classList.remove('loading');
      btn.querySelector('.btn-label').textContent = 'Start quiz';
    });
  });

  /* ================================================================
     QUIZ
     ================================================================ */
  function beginAttempt(who) {
    var order = QUESTIONS.map(function (q) { return q.id; });
    if (CONFIG.SHUFFLE_QUESTIONS) order = shuffleQuestions(QUESTIONS);
    var optOrder = {};
    QUESTIONS.forEach(function (q) {
      var keys = q.options.map(function (o) { return o.k; });
      optOrder[q.id] = (CONFIG.SHUFFLE_OPTIONS && q.type !== 'tf') ? shuffle(keys) : keys;
    });
    var now = Date.now();
    state = {
      phase: 'quiz',
      student: { name: who.name, cls: who.cls, id: who.id, date: isoDate(today), dateText: prettyDate(today) },
      order: order,
      optOrder: optOrder,
      idx: 0,
      sel: [],
      answers: {},
      timedOut: [],
      startedAt: now,
      deadline: now + CONFIG.SECONDS_PER_QUESTION * 1000,
      tabSwitches: 0
    };
    persist();
    enterQuiz();
  }

  function enterQuiz() {
    document.body.classList.add('in-quiz');
    try { history.pushState({ quiz: true }, '', location.href); } catch (e) { /* inside a sandboxed frame */ }
    $('q-who').textContent = state.student.name;
    $('q-meta').textContent = state.student.cls + ' \u00b7 ' + state.student.id;
    show('screen-quiz');
    renderQuestion(false);
  }

  function currentQ() { return QMAP[state.order[state.idx]]; }

  function renderQuestion(animate) {
    var q = currentQ();
    var n = state.idx + 1, total = state.order.length;
    $('q-num').textContent = 'Question ' + n + ' of ' + total;
    $('progress-fill').style.width = ((n - 1) / total * 100) + '%';

    var badge = $('q-type');
    badge.className = 'badge' + (q.type === 'multi' ? ' multi' : q.type === 'tf' ? ' tf' : '');
    badge.textContent = q.type === 'multi' ? 'Choose all correct answers'
      : q.type === 'tf' ? 'True or False' : 'Choose one';

    $('q-text').textContent = n + '. ' + q.text;

    var box = $('q-options');
    box.innerHTML = '';
    box.className = 'options' + (q.type === 'tf' ? ' tf' : '');
    box.setAttribute('role', q.type === 'multi' ? 'group' : 'radiogroup');
    box.setAttribute('aria-label', 'Answer options');

    var labels = ['A', 'B', 'C', 'D', 'E', 'F'];
    state.optOrder[q.id].forEach(function (key, i) {
      var opt = q.options.filter(function (o) { return o.k === key; })[0];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt' + (q.type === 'multi' ? ' square' : '');
      b.setAttribute('role', q.type === 'multi' ? 'checkbox' : 'radio');
      b.dataset.key = key;
      var k = document.createElement('span'); k.className = 'key'; k.textContent = labels[i];
      var t = document.createElement('span'); t.className = 'txt'; t.textContent = opt.t;
      b.appendChild(k); b.appendChild(t);
      b.addEventListener('click', function () { choose(key); });
      box.appendChild(b);
    });

    $('btn-next').querySelector('.btn-label').textContent = n === total ? 'Submit quiz' : 'Next question';
    refreshSelection();

    var card = $('qcard');
    card.classList.remove('swap', 'timeout');
    if (animate) { void card.offsetWidth; card.classList.add('swap'); }

    advancing = false;
    startTimer();
  }

  function choose(key) {
    if (advancing || !state || state.phase !== 'quiz') return;
    var q = currentQ();
    var sel = state.sel.slice();
    if (q.type === 'multi') {
      var at = sel.indexOf(key);
      if (at >= 0) sel.splice(at, 1);
      else sel.push(key);
    } else {
      sel = [key];
    }
    state.sel = sel;
    persist();
    refreshSelection();
  }

  function isAnswered(q, sel) {
    return q.type === 'multi' ? sel.length >= 1 : sel.length === 1;
  }

  function refreshSelection() {
    var q = currentQ();
    var sel = state.sel;
    Array.prototype.forEach.call($('q-options').children, function (b) {
      var on = sel.indexOf(b.dataset.key) >= 0;
      b.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    var ok = isAnswered(q, sel);
    $('btn-next').disabled = !ok;
    var hint = '';
    // The number of correct answers is never shown
    if (q.type === 'multi') hint = 'More than one answer may be correct. Tick every correct answer.';
    else if (!ok) hint = 'Choose an answer to continue.';
    $('q-hint').textContent = hint;
  }

  /* ---------- Timer ---------- */
  var RING = 2 * Math.PI * 19;
  function startTimer() {
    stopTimer();
    updateTimer();
    tick = setInterval(updateTimer, 200);
  }
  function stopTimer() { if (tick) { clearInterval(tick); tick = null; } }
  function updateTimer() {
    if (!state || state.phase !== 'quiz') return stopTimer();
    var leftMs = state.deadline - Date.now();
    var left = Math.max(0, Math.ceil(leftMs / 1000));
    var frac = Math.max(0, Math.min(1, leftMs / (CONFIG.SECONDS_PER_QUESTION * 1000)));
    $('timer-text').textContent = left;
    $('timer-bar').style.strokeDashoffset = (RING * (1 - frac)).toFixed(2);
    var t = $('timer');
    t.classList.toggle('warn', left <= 20 && left > 10);
    t.classList.toggle('danger', left <= 10);
    t.setAttribute('aria-label', left + ' seconds left');
    if (left === 10 && !t.dataset.warned) { t.dataset.warned = '1'; if (navigator.vibrate) navigator.vibrate(150); }
    if (leftMs <= 0) onTimeout();
  }

  function onTimeout() {
    if (advancing) return;
    advancing = true;
    stopTimer();
    var q = currentQ();
    // Keep whatever was selected; an incomplete answer simply earns no marks.
    state.answers[q.id] = normalizeAnswer(state.sel);
    state.timedOut.push(q.id);
    persist();
    toast('\u23F0 Time is up for question ' + (state.idx + 1) + '!');
    var card = $('qcard');
    card.classList.remove('swap');
    void card.offsetWidth;
    card.classList.add('timeout');
    setTimeout(goNext, 450);
  }

  $('btn-next').addEventListener('click', function () {
    if (advancing || !state || state.phase !== 'quiz') return;
    var q = currentQ();
    if (!isAnswered(q, state.sel)) return;
    advancing = true;
    stopTimer();
    state.answers[q.id] = normalizeAnswer(state.sel);
    persist();
    goNext();
  });

  function goNext() {
    delete $('timer').dataset.warned;
    state.sel = [];
    state.idx += 1;
    if (state.idx >= state.order.length) {
      finishQuiz();
      return;
    }
    state.deadline = Date.now() + CONFIG.SECONDS_PER_QUESTION * 1000;
    persist();
    renderQuestion(true);
  }

  /* ================================================================
     SUBMIT & RESULT
     ================================================================ */
  function finishQuiz() {
    stopTimer();
    state.phase = 'submitting';
    state.finishedAt = Date.now();
    $('progress-fill').style.width = '100%';
    persist();
    document.body.classList.remove('in-quiz');
    show('screen-result');
    submit();
  }

  var retryTimer = null;
  function submit() {
    $('result-sending').hidden = false;
    $('result-done').hidden = true;
    $('btn-retry').hidden = true;
    $('send-msg').textContent = '';
    clearTimeout(retryTimer);

    var answers = {};
    QUESTIONS.forEach(function (q) { answers[q.id] = state.answers[q.id] || ''; });
    var payload = {
      action: 'submit',
      quizId: CONFIG.QUIZ_ID,
      name: state.student.name,
      className: state.student.cls,
      studentId: state.student.id,
      date: state.student.date,
      startedAt: new Date(state.startedAt).toISOString(),
      finishedAt: new Date(state.finishedAt).toISOString(),
      durationSec: Math.round((state.finishedAt - state.startedAt) / 1000),
      tabSwitches: state.tabSwitches,
      timedOut: state.timedOut.length,
      answers: answers
    };

    var job = PREVIEW ? gradeLocally(answers) : callServer(payload);
    job.then(function (res) {
      if (res && res.ok) return showResult(res);
      if (res && res.error === 'ALREADY_SUBMITTED') {
        $('send-msg').textContent = 'This Student ID has already done the quiz. This attempt was not saved.';
        markDone({ blocked: true });
        drop(STATE_KEY);
        state = null;
        $('result-sending').querySelector('h2').textContent = 'Quiz already done';
        $('result-sending').querySelector('.spinner').hidden = true;
        return;
      }
      throw new Error((res && res.error) || 'Server error');
    }).catch(function () {
      $('send-msg').textContent = 'Could not send your answers. Check your internet connection. Trying again automatically\u2026';
      $('btn-retry').hidden = false;
      retryTimer = setTimeout(submit, 15000);
    });
  }
  $('btn-retry').addEventListener('click', submit);

  function markDone(extra) {
    var done = load(DONE_KEY, {});
    var rec = { name: state.student.name, cls: state.student.cls, date: state.student.date };
    for (var k in extra) rec[k] = extra[k];
    done[state.student.id] = rec;
    save(DONE_KEY, done);
  }

  function showResult(res) {
    var score = Number(res.score) || 0;
    var total = Number(res.total) || TOTAL_MARKS;
    var pct = Math.round(score / total * 100);
    var answered = QUESTIONS.filter(function (q) { return state.answers[q.id]; }).length;
    var secs = Math.round((state.finishedAt - state.startedAt) / 1000);

    if (!res.preview) markDone({ score: score, total: total });
    else markDone({ score: score, total: total, preview: true });

    $('r-who').textContent = state.student.name + ' \u00b7 ' + state.student.cls + ' \u00b7 ' + state.student.id;
    $('r-total').textContent = '/ ' + total + ' marks';
    $('r-percent').textContent = pct + '%';
    $('r-answered').textContent = answered + ' / ' + QUESTIONS.length;
    $('r-time').textContent = fmtDuration(secs);
    $('r-date').textContent = new Date(state.startedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

    var band = pct >= 80 ? ['\uD83C\uDFC6', 'Excellent work!', 'Outstanding! You know the circulatory system very well.']
      : pct >= 60 ? ['\uD83C\uDF89', 'Well done!', 'Good job! Keep revising to reach the top.']
      : pct >= 40 ? ['\uD83D\uDC4D', 'Good effort!', 'You are getting there. Revise your notes on blood and blood vessels.']
      : ['\uD83D\uDCDA', 'Keep trying!', 'Spend more time revising the circulatory system with your teacher.'];
    $('r-emoji').textContent = band[0];
    $('r-title').textContent = band[1];
    $('r-msg').textContent = band[2];
    $('r-note').textContent = res.preview
      ? 'Preview mode: these marks were NOT sent to Google Sheets.'
      : 'Your answers have been sent to your teacher.';

    $('result-sending').hidden = true;
    $('result-done').hidden = false;

    // animate score
    var bar = $('score-bar'), C = 2 * Math.PI * 52;
    bar.style.strokeDashoffset = C;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { bar.style.strokeDashoffset = (C * (1 - score / total)).toFixed(2); });
    });
    var el = $('r-score'), start = performance.now();
    (function count(now) {
      var p = Math.min(1, (now - start) / 1200);
      el.textContent = Math.round(score * p);
      if (p < 1) requestAnimationFrame(count);
    })(start);

    drop(STATE_KEY);
    state = null;
  }

  /* ================================================================
     PROTECTION
     ================================================================ */
  // No going back with the browser Back button
  window.addEventListener('popstate', function () {
    if (state && state.phase === 'quiz') {
      try { history.pushState({ quiz: true }, '', location.href); } catch (e) { /* inside a sandboxed frame */ }
      toast('You cannot go back to a previous question.');
    }
  });

  // Warn before closing or reloading during the quiz
  window.addEventListener('beforeunload', function (e) {
    if (state && (state.phase === 'quiz' || state.phase === 'submitting')) {
      e.preventDefault(); e.returnValue = '';
    }
  });

  // Record leaving the page / switching tabs (a reload is not counted)
  var unloading = false;
  window.addEventListener('pagehide', function () { unloading = true; });
  window.addEventListener('pageshow', function () { unloading = false; });
  document.addEventListener('visibilitychange', function () {
    if (unloading || !state || state.phase !== 'quiz') return;
    if (document.hidden) { state.tabSwitches += 1; persist(); }
    else toast('\u26A0\uFE0F Leaving the quiz page is recorded (' + state.tabSwitches + ').', 3500);
  });

  // Block copy, right-click and common shortcuts while the quiz runs
  ['copy', 'cut', 'contextmenu', 'dragstart'].forEach(function (ev) {
    document.addEventListener(ev, function (e) { if (state && state.phase === 'quiz') e.preventDefault(); });
  });
  document.addEventListener('keydown', function (e) {
    if (!state || state.phase !== 'quiz') return;
    var k = (e.key || '').toLowerCase();
    if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'p', 's', 'u', 'a'].indexOf(k) >= 0) { e.preventDefault(); return; }
    if (e.altKey && k === 'arrowleft') { e.preventDefault(); return; }
    // Keyboard answering: A–D or 1–4, Enter for next
    var labels = ['a', 'b', 'c', 'd'], nums = ['1', '2', '3', '4'];
    var i = labels.indexOf(k); if (i < 0) i = nums.indexOf(k);
    var q = currentQ();
    if (i >= 0 && i < state.optOrder[q.id].length && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (q.type === 'tf' && i > 1) return;
      choose(state.optOrder[q.id][i]);
    } else if (q.type === 'tf' && (k === 't' || k === 'f')) {
      choose(k.toUpperCase());
    } else if (k === 'enter' && !$('btn-next').disabled) {
      e.preventDefault(); $('btn-next').click();
    }
  });

  /* ================================================================
     RESUME AFTER RELOAD
     ================================================================ */
  (function resume() {
    var saved = load(STATE_KEY, null);
    if (!saved || !saved.student || !Array.isArray(saved.order)) return;
    state = saved;
    if (state.phase === 'quiz') {
      if (state.idx >= state.order.length) { finishQuiz(); return; }
      toast('Welcome back, ' + state.student.name.split(' ')[0] + '. Your quiz continues.');
      enterQuiz(); // the timer keeps its original deadline, so reloading does not give extra time
    } else if (state.phase === 'submitting') {
      show('screen-result');
      submit();
    } else {
      drop(STATE_KEY); state = null;
    }
  })();
})();
