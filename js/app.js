(function () {
  'use strict';

  var SUBJECTS = [
    { id: 'all', name: 'সব বিষয়' },
    { id: 'ict', name: 'আইসিটি' },
    { id: 'bangla', name: 'বাংলা' },
    { id: 'english', name: 'English' },
    { id: 'math', name: 'গণিত' },
    { id: 'teaching', name: 'শিক্ষণ পদ্ধতি' }
  ];
  var SUBJ_NAME = {};
  SUBJECTS.forEach(function (s) { SUBJ_NAME[s.id] = s.name; });
  var TYPE_LABEL = { written: 'লিখিত', short: 'সংক্ষিপ্ত', mcq: 'MCQ' };
  var EXAM = new Date('2026-12-05T09:30:00+06:00');
  var STORE_KEY = 'rcpsc-ict-known-v1';

  var BN_DIGITS = '০১২৩৪৫৬৭৮৯';
  function bn(n) { return String(n).replace(/\d/g, function (d) { return BN_DIGITS[d]; }); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function stripTags(h) { return String(h || '').replace(/<[^>]+>/g, ' '); }
  function $(sel) { return document.querySelector(sel); }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // ---------- data ----------
  var perSubject = {};
  var DATA = (window.QA || []).map(function (x) {
    perSubject[x.s] = (perSubject[x.s] || 0) + 1;
    var item = Object.assign({ id: x.s + '-' + perSubject[x.s] }, x);
    item._text = [x.topic, stripTags(x.q), stripTags(x.a), (x.o || []).join(' '), x.code || '']
      .join(' ').toLowerCase();
    return item;
  });

  // ---------- storage ----------
  var known = new Set();
  try { known = new Set(JSON.parse(localStorage.getItem(STORE_KEY) || '[]')); } catch (e) { /* ignore */ }
  function saveKnown() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(Array.from(known))); } catch (e) { /* ignore */ }
  }

  var state = { subject: 'all', topic: 'all', src: 'all', type: 'all', q: '', hideKnown: false, expandAll: false };

  // ---------- countdown ----------
  function renderCountdown() {
    var el = $('#countdown');
    var ms = EXAM - new Date();
    if (ms <= 0) { el.innerHTML = 'পরীক্ষা শুরু হয়ে গেছে<br><small>শুভকামনা!</small>'; return; }
    var d = Math.floor(ms / 86400000);
    var h = Math.floor((ms % 86400000) / 3600000);
    el.innerHTML = '<b>' + bn(d) + ' দিন ' + bn(h) + ' ঘণ্টা</b><small>লিখিত পরীক্ষা বাকি</small>';
  }

  // ---------- views ----------
  function showView(v) {
    ['list', 'quiz', 'plan'].forEach(function (name) {
      $('#view-' + name).hidden = name !== v;
    });
    document.querySelectorAll('#viewNav button').forEach(function (b) {
      b.classList.toggle('active', b.dataset.view === v);
    });
    window.scrollTo(0, 0);
  }

  // ---------- progress ----------
  function renderProgress() {
    var html = SUBJECTS.map(function (s) {
      var items = DATA.filter(function (x) { return s.id === 'all' || x.s === s.id; });
      var k = items.filter(function (x) { return known.has(x.id); }).length;
      var pct = items.length ? Math.round((k / items.length) * 100) : 0;
      return '<div class="pcell"><div class="lbl"><span>' + s.name + '</span><b>' + bn(k) + '/' + bn(items.length) +
        '</b></div><div class="bar"><i style="width:' + pct + '%"></i></div></div>';
    }).join('');
    $('#progress').innerHTML = html;
  }

  // ---------- subject chips ----------
  function renderTabs() {
    $('#subjectTabs').innerHTML = SUBJECTS.map(function (s) {
      var n = s.id === 'all' ? DATA.length : DATA.filter(function (x) { return x.s === s.id; }).length;
      return '<button data-s="' + s.id + '" class="' + (state.subject === s.id ? 'active' : '') + '">' +
        s.name + '<span class="n">' + bn(n) + '</span></button>';
    }).join('');
  }

  // ---------- topic filter ----------
  function renderTopics() {
    var counts = {};
    DATA.forEach(function (x) {
      if (state.subject === 'all' || x.s === state.subject) counts[x.topic] = (counts[x.topic] || 0) + 1;
    });
    var topics = Object.keys(counts).sort(function (a, b) { return a.localeCompare(b, 'bn'); });
    if (topics.indexOf(state.topic) === -1) state.topic = 'all';
    $('#topicFilter').innerHTML = '<option value="all">সব টপিক</option>' + topics.map(function (t) {
      return '<option value="' + esc(t) + '"' + (t === state.topic ? ' selected' : '') + '>' +
        esc(t) + ' (' + bn(counts[t]) + ')</option>';
    }).join('');
  }

  // ---------- list ----------
  function filtered() {
    var q = state.q.trim().toLowerCase();
    return DATA.filter(function (x) {
      return (state.subject === 'all' || x.s === state.subject) &&
        (state.topic === 'all' || x.topic === state.topic) &&
        (state.src === 'all' || (x.src || 'core') === state.src) &&
        (state.type === 'all' || x.t === state.type) &&
        (!state.hideKnown || !known.has(x.id)) &&
        (!q || x._text.indexOf(q) !== -1);
    });
  }

  function cardHTML(x, i) {
    var open = state.expandAll;
    var opts = '';
    if (x.t === 'mcq') {
      opts = '<ol class="opts" type="a">' + x.o.map(function (o, k) {
        return '<li data-k="' + k + '" class="' + (open && k === x.c ? 'correct' : '') + '">' + esc(o) + '</li>';
      }).join('') + '</ol>';
    }
    var ans = '';
    if (x.t === 'mcq') {
      ans += '<p><b>সঠিক উত্তর:</b> ' + esc(x.o[x.c]) + '</p>';
    }
    if (x.a) ans += x.a;
    if (x.code) ans += '<pre><code>' + esc(x.code.replace(/^\n/, '')) + '</code></pre>';
    if (x.a2) ans += x.a2;

    return '<article class="card' + (known.has(x.id) ? ' known' : '') + '" data-s="' + x.s + '" data-id="' + x.id + '">' +
      '<div class="meta"><span class="tag subj">' + SUBJ_NAME[x.s] + '</span>' +
      '<span class="tag">' + esc(x.topic) + '</span>' +
      '<span class="tag type-' + x.t + '">' + TYPE_LABEL[x.t] + '</span>' +
      (x.src ? '<span class="tag src">' + esc(x.src) + '</span>' : '') +
      (x.verify ? '<span class="tag warn">যাচাই করুন</span>' : '') + '</div>' +
      '<h3 class="q"><span class="num">' + bn(i + 1) + '.</span>' + x.q + '</h3>' +
      opts +
      '<div class="actions"><button class="toggle" type="button">' + (open ? 'উত্তর লুকান' : 'উত্তর দেখুন') + '</button>' +
      '<label class="known-lbl"><input type="checkbox" class="known-cb"' + (known.has(x.id) ? ' checked' : '') +
      '> আয়ত্ত করেছি</label></div>' +
      '<div class="ans"' + (open ? '' : ' hidden') + '>' + ans + '</div>' +
      '</article>';
  }

  function renderList() {
    var items = filtered();
    $('#count').textContent = bn(items.length) + 'টি প্রশ্ন দেখানো হচ্ছে';
    $('#list').innerHTML = items.length
      ? items.map(cardHTML).join('')
      : '<p class="empty">কোনো প্রশ্ন পাওয়া যায়নি। ফিল্টার বা খোঁজার শব্দ বদলে দেখুন।</p>';
    // wrap wide tables so they scroll on mobile
    document.querySelectorAll('#list .ans table').forEach(function (t) {
      if (!t.parentElement.classList.contains('tablewrap')) {
        var w = document.createElement('div');
        w.className = 'tablewrap';
        t.parentNode.insertBefore(w, t);
        w.appendChild(t);
      }
    });
    $('#expandAll').textContent = state.expandAll ? 'সব উত্তর লুকান' : 'সব উত্তর খুলুন';
  }

  function refreshAll() { renderTabs(); renderTopics(); renderList(); renderProgress(); }

  // ---------- list events ----------
  $('#subjectTabs').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    state.subject = b.dataset.s;
    renderTabs(); renderTopics(); renderList();
  });
  $('#topicFilter').addEventListener('change', function (e) { state.topic = e.target.value; renderList(); });
  $('#srcFilter').addEventListener('change', function (e) { state.src = e.target.value; renderList(); });
  $('#typeFilter').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    state.type = b.dataset.type;
    document.querySelectorAll('#typeFilter button').forEach(function (x) { x.classList.toggle('active', x === b); });
    renderList();
  });
  var searchTimer;
  $('#search').addEventListener('input', function (e) {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () { state.q = e.target.value; renderList(); }, 150);
  });
  $('#hideKnown').addEventListener('change', function (e) { state.hideKnown = e.target.checked; renderList(); });
  $('#expandAll').addEventListener('click', function () { state.expandAll = !state.expandAll; renderList(); });

  $('#list').addEventListener('click', function (e) {
    var t = e.target.closest('.toggle');
    if (!t) return;
    var card = t.closest('.card');
    var ans = card.querySelector('.ans');
    ans.hidden = !ans.hidden;
    t.textContent = ans.hidden ? 'উত্তর দেখুন' : 'উত্তর লুকান';
    var item = DATA.find(function (x) { return x.id === card.dataset.id; });
    if (item && item.t === 'mcq') {
      var li = card.querySelector('.opts li[data-k="' + item.c + '"]');
      if (li) li.classList.toggle('correct', !ans.hidden);
    }
  });
  $('#list').addEventListener('change', function (e) {
    if (!e.target.classList.contains('known-cb')) return;
    var card = e.target.closest('.card');
    if (e.target.checked) known.add(card.dataset.id); else known.delete(card.dataset.id);
    card.classList.toggle('known', e.target.checked);
    saveKnown();
    renderProgress();
    if (state.hideKnown && e.target.checked) {
      setTimeout(renderList, 350);
    }
  });

  // ---------- theme ----------
  var themeBtn = $('#themeToggle');
  function renderThemeBtn() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.textContent = dark ? '☀ লাইট মোড' : '☾ ডার্ক মোড';
    themeBtn.title = dark ? 'লাইট মোডে যান' : 'ডার্ক মোডে যান';
  }
  themeBtn.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('rcpsc-theme', next); } catch (e) { /* ignore */ }
    renderThemeBtn();
  });
  renderThemeBtn();

  document.querySelector('#viewNav').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b === themeBtn) return;
    if (b) showView(b.dataset.view);
  });

  // ---------- quiz ----------
  var quiz = null;

  $('#quizSubject').innerHTML = SUBJECTS.map(function (s) {
    var n = DATA.filter(function (x) { return x.t === 'mcq' && (s.id === 'all' || x.s === s.id); }).length;
    return n ? '<option value="' + s.id + '">' + s.name + ' (' + bn(n) + ')</option>' : '';
  }).join('');

  $('#quizStart').addEventListener('click', startQuiz);

  function startQuiz() {
    var s = $('#quizSubject').value;
    var n = parseInt($('#quizCount').value, 10);
    var pool = shuffle(DATA.filter(function (x) { return x.t === 'mcq' && (s === 'all' || x.s === s); })).slice(0, n);
    quiz = { items: pool, i: 0, score: 0, wrong: [], answered: false };
    $('#quizSetup').hidden = true;
    $('#quizBox').hidden = false;
    renderQuiz();
  }

  function renderQuiz() {
    var box = $('#quizBox');
    if (quiz.i >= quiz.items.length) {
      var total = quiz.items.length;
      var pct = Math.round((quiz.score / total) * 100);
      box.innerHTML = '<h2>ফলাফল</h2><p class="score">' + bn(quiz.score) + ' / ' + bn(total) + '</p>' +
        '<p class="muted">' + bn(pct) + '% সঠিক। ' + (pct >= 80 ? 'চমৎকার!' : pct >= 60 ? 'ভালো, ভুলগুলো আবার দেখুন।' : 'ভুলগুলো ভালো করে পড়ে আবার চেষ্টা করুন।') + '</p>' +
        (quiz.wrong.length ? '<h3>যেগুলো ভুল হয়েছে</h3><ol class="review">' + quiz.wrong.map(function (x) {
          return '<li>' + x.q + '<br><b>সঠিক:</b> ' + esc(x.o[x.c]) + '</li>';
        }).join('') + '</ol>' : '') +
        '<div class="qz-foot"><button class="btn ghost" id="qzBack">বিষয় বদলান</button>&nbsp;<button class="btn" id="qzAgain">আবার শুরু</button></div>';
      $('#qzAgain').onclick = startQuiz;
      $('#qzBack').onclick = function () { $('#quizSetup').hidden = false; box.hidden = true; };
      return;
    }
    var x = quiz.items[quiz.i];
    quiz.answered = false;
    var order = shuffle(x.o.map(function (_, k) { return k; }));
    box.innerHTML = '<div class="qz-head"><span>' + SUBJ_NAME[x.s] + ' · ' + esc(x.topic) + '</span><span>প্রশ্ন ' +
      bn(quiz.i + 1) + '/' + bn(quiz.items.length) + ' · স্কোর ' + bn(quiz.score) + '</span></div>' +
      '<div class="qz-q">' + x.q + '</div>' +
      '<div class="qz-opts">' + order.map(function (k) {
        return '<button data-k="' + k + '">' + esc(x.o[k]) + '</button>';
      }).join('') + '</div>' +
      '<div class="qz-exp" id="qzExp"></div>' +
      '<div class="qz-foot"><button class="btn" id="qzNext" disabled>পরবর্তী →</button></div>';

    box.querySelector('.qz-opts').onclick = function (e) {
      var b = e.target.closest('button');
      if (!b || quiz.answered) return;
      quiz.answered = true;
      var k = parseInt(b.dataset.k, 10);
      var ok = k === x.c;
      if (ok) quiz.score++; else quiz.wrong.push(x);
      box.querySelectorAll('.qz-opts button').forEach(function (btn) {
        btn.disabled = true;
        if (parseInt(btn.dataset.k, 10) === x.c) btn.classList.add('right');
      });
      if (!ok) b.classList.add('wrong');
      $('#qzExp').innerHTML = (ok ? '<b style="color:var(--good)">সঠিক!</b> ' : '<b style="color:var(--bad)">ভুল।</b> ') + (x.a || '');
      var next = $('#qzNext');
      next.disabled = false;
      next.focus();
    };
    $('#qzNext').onclick = function () { quiz.i++; renderQuiz(); };
  }

  // ---------- init ----------
  renderCountdown();
  setInterval(renderCountdown, 60000);
  refreshAll();
})();
