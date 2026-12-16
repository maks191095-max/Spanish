/* ============================================================
   ¡Hablemos! — страницы и навигация
   ============================================================ */
var VIEW = document.getElementById('view');
var SECS = [['vocab', '📚 Слова'], ['grammar', '🧩 Грамматика'], ['read', '📖 Чтение'], ['listen', '🎧 Аудирование'], ['speak', '🎙️ Говорение'], ['practice', '✍️ Практика']];
var TOTAL_LESSONS = LESSONS.length;
var FIRST_VISIT = !S.lastActive;

function setTitle(t) { document.title = t + ' · ¡Hablemos!'; $('#topTitle').textContent = t; }
function overallProgress() { var done = LESSONS.filter(function (l) { return lessonDone(l.id); }).length; var ex = [0, 1, 2, 3].filter(examPassed).length + (S.finalPassed ? 1 : 0); return pct(done + ex * 2, TOTAL_LESSONS + 10); }
function examPassed(n) { return (S.exams[n] || []).some(function (a) { return a.pass; }); }
function examBest(n) { var a = S.exams[n] || []; return a.length ? Math.max.apply(null, a.map(function (x) { return x.pct; })) : null; }
function masteredTopics() { return TOPICS.filter(function (t) { return S.grammar[t.id] && S.grammar[t.id].best >= 80; }); }
function nextLesson() { for (var i = 0; i < LESSONS.length; i++) { var l = LESSONS[i]; if (l.lv <= S.unlocked && !lessonDone(l.id)) return l; } return null; }
function sideLevel() { $('#sideLevel').innerHTML = '<div class="small muted" style="margin-bottom:4px">Текущий уровень</div>' + levelPill(Math.min(S.unlocked, 3)) + '<div style="margin-top:8px">' + progressBar(overallProgress()) + '</div><div class="small muted" style="margin-top:4px">Общий прогресс: ' + overallProgress() + '%</div>'; }

/* ---------- Роутер ---------- */
var ROUTES = {};
function route() {
  TTS.stop();
  if (MIC.current) { try { MIC.current.stop(); } catch (e) { } }
  var h = location.hash.replace(/^#\/?/, '') || 'dashboard', parts = h.split('/'), name = parts[0];
  var fn = ROUTES[name] || ROUTES.dashboard;
  if (name !== 'exam' && name !== 'result') { S.lastRoute = '#/' + h; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
  $$('#nav a').forEach(function (a) { a.classList.toggle('active', a.dataset.r === (name === 'lesson' ? 'learn' : name === 'exam' || name === 'result' || name === 'quiz' ? 'tests' : name === 'topic' ? 'grammar' : name)); });
  $('#sidebar').classList.remove('open'); $('#overlay').classList.remove('show');
  VIEW.innerHTML = ''; window.scrollTo(0, 0);
  try { fn.apply(null, parts.slice(1).map(decodeURIComponent)); }
  catch (err) {
    console.error(err);
    VIEW.innerHTML = '<div class="card"><h2>😕 Не удалось открыть эту страницу</h2><p class="muted">Ваш прогресс сохранён. Вернитесь на главную и продолжите обучение.</p><a class="btn primary" href="#/dashboard">На главную</a></div>';
    S.lastRoute = '#/dashboard'; save();
  }
  try { sideLevel(); } catch (e) { }
}
window.addEventListener('hashchange', route);
function go(h) { if (location.hash === h) route(); else location.hash = h; }

/* ---------- Dashboard ---------- */
var HERO_SVG = '<svg width="150" height="120" viewBox="0 0 150 120" aria-hidden="true"><circle cx="112" cy="30" r="20" fill="#fff6" /><circle cx="112" cy="30" r="13" fill="#fff" /><path d="M0 120 L40 62 L70 95 L95 70 L150 120 Z" fill="#ffffff40"/><rect x="20" y="78" width="46" height="34" rx="4" fill="#fff"/><path d="M15 80 L43 58 L71 80 Z" fill="#fff"/><rect x="38" y="92" width="10" height="20" fill="#e4572e"/><rect x="26" y="86" width="8" height="8" fill="#f2a541"/><rect x="52" y="86" width="8" height="8" fill="#f2a541"/><text x="92" y="100" font-size="30">💃</text></svg>';
var TIPS = ['Говорите вслух каждый день хотя бы 5 минут — даже сами с собой.', 'Учите не слова, а фразы: «Me gustaría…», «¿Podría…?», «Acabo de…».', 'Ошибки — это нормально. Раздел Revision покажет, что повторить.', 'Слушайте диалоги на скорости 0.75×, потом на обычной.', 'В Испании говорят «vosotros», в Латинской Америке — «ustedes».', 'Ser — что/кто это; estar — где и в каком состоянии.', 'Повторяйте слова в Revision: забытые слова появляются чаще.', 'После каждого урока расскажите о теме 3–4 предложениями в разделе Speaking.'];
ROUTES.dashboard = function () {
  setTitle('Dashboard');
  var nl = nextLesson(), last = S.lastLesson && lessonById[S.lastLesson], cont = last && !lessonDone(last.id) ? last : nl;
  var lvl = Math.min(S.unlocked, 3), lvLessons = lessonsOfLevel(lvl), lvDone = lvLessons.filter(function (l) { return lessonDone(l.id); }).length;
  var due = dueWords().length, learned = learnedWords().length, mt = masteredTopics().length;
  var accuracy = S.stats.answered ? pct(S.stats.correct, S.stats.answered) : 0;
  var h = '<div class="hero"><div style="flex:1"><h1>¡Hola! 👋 ' + (!FIRST_VISIT ? 'С возвращением!' : 'Добро пожаловать в курс!') + '</h1><p>' + (cont ? 'Продолжим: <b>' + esc(cont.title) + '</b>' : (S.unlocked >= 4 ? 'Все уровни пройдены — сдайте итоговый экзамен!' : 'Все уроки уровня пройдены — пора на экзамен!')) + '</p>' +
    (cont ? '<a class="btn lg" href="#/lesson/' + cont.id + '/' + (cont === last && S.lastSec ? S.lastSec : 'vocab') + '">▶ ' + (cont === last ? 'Продолжить урок' : 'Начать урок') + '</a>' : '<a class="btn lg" href="#/tests">📝 К экзаменам</a>') + '</div>' + HERO_SVG + '</div>';
  h += '<div class="grid g4 keep2" style="margin-bottom:16px">' +
    stat('🎯', levelInfo(lvl).code, 'Текущий уровень') + stat('📘', LESSONS.filter(function (l) { return lessonDone(l.id); }).length + ' / ' + TOTAL_LESSONS, 'Пройдено уроков') +
    stat('🧠', learned, 'Изучено слов') + stat('🧩', mt + ' / ' + TOPICS.length, 'Освоено тем грамматики') + '</div>';
  h += '<div class="grid g2">';
  h += '<div class="card"><div class="row between"><h3>' + levelInfo(lvl).icon + ' ' + esc(levelInfo(lvl).title) + '</h3><span class="badge">' + lvDone + ' / ' + lvLessons.length + '</span></div><p class="muted small">' + esc(levelInfo(lvl).sub || '') + '</p>' + progressBar(pct(lvDone, lvLessons.length)) +
    '<div class="row" style="margin-top:12px"><a class="btn sm" href="#/learn">Все уроки</a>' + (lvl <= 3 ? '<a class="btn sm ' + (lvDone === lvLessons.length ? 'primary' : '') + '" href="#/exam/' + lvl + '">📝 Экзамен ' + levelInfo(lvl).code + '</a>' : '') + '</div>' +
    (lvDone === lvLessons.length && !examPassed(lvl) ? '<p class="small" style="margin-top:10px">🎉 Все уроки уровня пройдены! Сдайте экзамен (≥ 80%), чтобы открыть следующий уровень.</p>' : '') + '</div>';
  h += '<div class="card"><h3>🔁 Повторение на сегодня</h3>' + (due ? '<p>Слов к повторению: <b>' + due + '</b></p><a class="btn primary sm" href="#/revision">Повторить сейчас</a>' : '<p class="muted">Нет слов к повторению. ' + (seenWords().length ? 'Отлично! Следующие появятся позже.' : 'Начните первый урок — слова появятся здесь.') + '</p>') +
    '<p class="small muted" style="margin-top:10px">Точность ответов: <b>' + accuracy + '%</b> · Последнее занятие: ' + fmtDate(S.lastActive) + '</p></div>';
  h += '</div>';
  var recent = S.mistakes.filter(function (m) { return !m.fixed; }).slice(0, 4);
  h += '<div class="grid g2"><div class="card"><h3>💡 Совет дня</h3><p>' + TIPS[new Date().getDate() % TIPS.length] + '</p></div>';
  h += '<div class="card"><h3>⚠️ Последние ошибки</h3>' + (recent.length ? '<ul class="list-plain small">' + recent.map(function (m) { return '<li><span class="muted">' + esc(m.q) + '</span><br>✗ ' + esc(m.given || '—') + ' → <b style="color:var(--ok)">' + esc(m.correct) + '</b></li>'; }).join('') + '</ul><a class="btn sm" href="#/revision/mistakes" style="margin-top:8px">Работа над ошибками</a>' : '<p class="muted">Ошибок пока нет.</p>') + '</div></div>';
  h += '<div class="card flat small muted">🔊 Озвучка: ' + (TTS.ok ? (TTS.es.length ? 'испанский голос найден (' + esc(TTS.voice().name) + ')' : 'испанский голос не найден — см. Listening') : 'не поддерживается') + ' · 🎙️ Микрофон: ' + (MIC.ok ? 'распознавание поддерживается (нужен интернет в Chrome)' : 'не поддерживается этим браузером — отвечайте текстом') + '</div>';
  VIEW.innerHTML = h;
};
function stat(e, v, l) { return '<div class="stat"><span class="e">' + e + '</span><div class="v">' + v + '</div><div class="l">' + l + '</div></div>'; }

/* ---------- My Learning ---------- */
ROUTES.learn = function (lv) {
  setTitle('My Learning');
  var cur = lv != null && lv !== '' ? +lv : Math.min(S.unlocked, 3);
  var h = '<h1>🎓 My Learning</h1><p class="muted">Курс состоит из 4 уровней. Следующий уровень открывается после экзамена текущего уровня (проходной балл 80%).</p>';
  h += '<div class="tabs">' + LEVELS.map(function (L) { var locked = L.n > S.unlocked; return '<button class="tab ' + (L.n === cur ? 'active' : '') + '" type="button" data-lv="' + L.n + '">' + (locked ? '🔒 ' : L.icon + ' ') + L.code + '</button>'; }).join('') + '</div>';
  var L = levelInfo(cur), locked = cur > S.unlocked, ls = lessonsOfLevel(cur), done = ls.filter(function (l) { return lessonDone(l.id); }).length;
  h += '<div class="card"><div class="row between"><div><h2 style="margin:0">' + L.icon + ' ' + esc(L.title) + '</h2><div class="muted">' + esc(L.sub) + '</div></div>' + levelPill(cur) + '</div><div style="margin-top:12px">' + progressBar(pct(done, ls.length)) + '</div><div class="row between small muted" style="margin-top:6px"><span>Уроков пройдено: ' + done + ' из ' + ls.length + '</span><span>Экзамен: ' + (examPassed(cur) ? '✅ сдан (' + examBest(cur) + '%)' : examBest(cur) != null ? 'лучший результат ' + examBest(cur) + '%' : 'не сдавался') + '</span></div>' +
    (locked ? '<div class="fb bad" style="margin-top:12px">🔒 Уровень закрыт. Сдайте экзамен уровня ' + levelInfo(cur - 1).code + ' на 80% или выше. <a href="#/exam/' + (cur - 1) + '">Перейти к экзамену</a></div>' : '') + '</div>';
  var mods = []; ls.forEach(function (l) { if (mods.indexOf(l.mod) < 0) mods.push(l.mod); });
  mods.forEach(function (m) {
    h += '<div class="module-title">Модуль: ' + esc(m) + '</div><div class="grid gauto">';
    ls.filter(function (l) { return l.mod === m; }).forEach(function (l) {
      var st = S.lessons[l.id], secs = st ? Object.keys(st.sec).length : 0;
      h += '<div class="lcard ' + (lessonDone(l.id) ? 'done ' : '') + (locked ? 'locked' : '') + '" data-lesson="' + l.id + '"><div class="em">' + l.icon + '</div><div style="flex:1;min-width:0"><div class="small muted">Урок ' + (lessonsOfLevel(cur).indexOf(l) + 1) + '</div><h3>' + esc(l.title) + '</h3><div class="small muted">' + esc(l.goal) + '</div><div style="margin-top:8px">' + progressBar(pct(secs, 6), lessonDone(l.id) ? 'ok' : '') + '</div><div class="small muted" style="margin-top:4px">' + (st && st.score != null ? 'Практика: ' + st.score + '% · ' : '') + secs + '/6 разделов</div></div>' + (lessonDone(l.id) ? '<span class="check">✅</span>' : locked ? '<span class="check">🔒</span>' : '') + '</div>';
    });
    h += '</div>';
  });
  if (!locked) h += '<div class="card" style="margin-top:20px"><div class="row between"><div><h3 style="margin:0">📝 Экзамен уровня ' + L.code + '</h3><div class="muted small">Grammar · Vocabulary · Reading · Listening · Speaking · проходной балл 80%</div></div><a class="btn primary" href="#/exam/' + cur + '">Перейти к экзамену</a></div></div>';
  VIEW.innerHTML = h;
  VIEW.onclick = function (e) {
    var t = e.target.closest('[data-lv]'); if (t) { go('#/learn/' + t.dataset.lv); return; }
    var c = e.target.closest('[data-lesson]'); if (c) { if (c.classList.contains('locked')) { toast('🔒 Сначала сдайте экзамен предыдущего уровня'); return; } go('#/lesson/' + c.dataset.lesson + '/vocab'); }
  };
};

/* ---------- Урок ---------- */
ROUTES.lesson = function (id, sec) {
  var l = lessonById[id]; if (!l) { go('#/learn'); return; }
  if (!lessonUnlocked(l)) { toast('🔒 Этот уровень ещё закрыт'); go('#/learn/' + l.lv); return; }
  VIEW.onclick = null;
  sec = sec || 'vocab'; S.lastLesson = id; S.lastSec = sec; S.level = l.lv; save();
  setTitle(l.title);
  var st = LSt(id), si = SECS.map(function (s) { return s[0]; }).indexOf(sec);
  var h = '<div class="row small" style="margin-bottom:8px"><a href="#/learn/' + l.lv + '">← ' + levelInfo(l.lv).code + ' · ' + esc(l.mod) + '</a></div>' +
    '<div class="row" style="gap:14px;margin-bottom:6px"><div class="lcard" style="padding:0;border:none;background:none;cursor:default"><div class="em" style="width:60px;height:60px;font-size:2rem">' + l.icon + '</div></div><div style="flex:1"><h1 style="margin:0">' + esc(l.title) + '</h1><div class="muted">🎯 ' + esc(l.goal) + '</div></div>' + (st.done ? '<span class="badge ok">✅ Урок пройден</span>' : '') + '</div>';
  h += '<div class="tabs" style="margin-top:12px">' + SECS.map(function (s) { return '<a class="tab ' + (s[0] === sec ? 'active' : '') + '" href="#/lesson/' + id + '/' + s[0] + '"><span class="dot ' + (st.sec[s[0]] ? 'done' : '') + '"></span>' + s[1] + '</a>'; }).join('') + '</div><div id="sec"></div>';
  var prev = SECS[si - 1], next = SECS[si + 1], nl = LESSONS[l.idx + 1];
  h += '<div class="row between" style="margin-top:18px">' + (prev ? '<a class="btn" href="#/lesson/' + id + '/' + prev[0] + '">← ' + prev[1] + '</a>' : '<span></span>') + (next ? '<a class="btn primary" href="#/lesson/' + id + '/' + next[0] + '">Далее: ' + next[1] + ' →</a>' : (nl && lessonUnlocked(nl) ? '<a class="btn primary" href="#/lesson/' + nl.id + '/vocab">Следующий урок →</a>' : '<a class="btn primary" href="#/exam/' + l.lv + '">📝 К экзамену уровня</a>')) + '</div>';
  VIEW.innerHTML = h;
  var box = $('#sec');
  ({ vocab: secVocab, grammar: secGrammar, read: secRead, listen: secListen, speak: secSpeak, practice: secPractice }[sec] || secVocab)(l, box);
};
function wordCard(w) { var x = S.words[w.es] || {}; return '<div class="wcard"><div class="top"><div class="emo">' + w.em + '</div><div style="flex:1;min-width:0"><div class="es">' + esc(w.es) + ' ' + spk(w.es) + '</div><div class="ru">' + esc(w.ru) + '</div><div class="pr">[' + esc(w.pr) + ']</div></div><button class="star ' + (x.fav ? 'on' : '') + '" type="button" data-fav="' + esc(w.es) + '" title="В избранное">★</button></div><div class="exm">' + esc(w.exEs) + ' ' + spk(w.exEs) + '<div class="tr">' + esc(w.exRu) + '</div></div></div>'; }
document.addEventListener('click', function (e) { var b = e.target.closest('[data-fav]'); if (b && b.dataset.fav) { var x = W(b.dataset.fav); x.fav = !x.fav; b.classList.toggle('on', x.fav); save(); toast(x.fav ? '★ Добавлено в избранное' : 'Убрано из избранного'); } });
function secVocab(l, box) {
  var ws = WORDS.filter(function (w) { return w.lesson === l.id; }); introduce(ws); markSec(l.id, 'vocab');
  box.innerHTML = '<div class="card flat"><div class="row between"><div><h2 style="margin:0">📚 Словарь урока</h2><div class="muted small">' + ws.length + ' слов и выражений. Нажмите 🔊, чтобы услышать. Ударная гласная в транскрипции — ЗАГЛАВНАЯ.</div></div><div class="row"><button class="btn sm" type="button" id="playAll">▶ Все слова</button><button class="btn sm primary" type="button" id="cards">🃏 Карточки</button><button class="btn sm" type="button" id="vtest">✍️ Мини-тест</button></div></div></div><div id="vbody" class="grid gauto"></div>';
  $('#vbody').innerHTML = ws.map(wordCard).join('');
  $('#playAll').onclick = function () { TTS.play(ws.map(function (w) { return { text: w.es, pause: 700 }; })); };
  $('#cards').onclick = function () { var b = $('#vbody'); b.className = ''; Flashcards(b, shuffle(ws), function () { secVocab(l, box); }); };
  $('#vtest').onclick = function () { var b = $('#vbody'); b.className = ''; b.innerHTML = ''; var items = pick(ws, 6).map(function (w, i) { return i % 2 ? vocabMC(w, 'ru2es') : vocabMC(w, 'es2ru'); }); items.push(matchEx(pick(ws, 5))); ExSet(b, items, { ctx: 'vocab', onComplete: function (r, t) { b.insertAdjacentHTML('beforeend', '<div class="fb ' + (r / t >= .8 ? 'ok' : 'bad') + '"><div class="t">Результат: ' + r + ' из ' + t + '</div>' + (r / t >= .8 ? 'Отлично! Переходите к грамматике.' : 'Повторите слова с карточками и попробуйте ещё раз.') + '</div>'); } }); };
}
function topicHtml(g) {
  var h = '<div class="card"><h2>🧩 ' + esc(g.title) + '</h2><div class="rule">' + g.rule + '</div>';
  if (g.struct) h += '<div class="struct">📐 Структура: ' + esc(g.struct) + '</div>';
  if (g.tbl) h += '<div class="tbl-wrap"><table class="tbl"><thead><tr>' + g.tbl.h.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' + g.tbl.r.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  if (g.conj) h += '<h3 style="margin-top:14px">Таблицы спряжения</h3><div class="grid gauto">' + g.conj.map(function (c) { return '<div class="conj"><div class="hd"><span>' + esc(c.v) + ' — ' + esc(c.ru) + '</span><span style="opacity:.85;font-weight:500">' + esc(c.tn) + '</span></div><table>' + c.f.map(function (f, i) { return '<tr><td>' + P6[i] + '</td><td>' + esc(f) + ' ' + spk(f) + '</td></tr>'; }).join('') + '</table></div>'; }).join('') + '</div>';
  h += '<h3 style="margin-top:16px">Примеры</h3><ul class="ex-list">' + g.ex.map(function (e) { return '<li>' + spk(e[0]) + '<div><div class="es">' + esc(e[0]) + '</div><div class="ru">' + esc(e[1]) + '</div></div></li>'; }).join('') + '</ul>';
  h += '<h3 style="margin-top:16px">⚠️ Типичные ошибки русскоговорящих</h3>' + g.err.map(function (m) { return '<div class="mist"><div class="w">✗ ' + esc(m[0]) + '</div><div class="r">✓ ' + esc(m[1]) + '</div><div class="y">' + esc(m[2]) + '</div></div>'; }).join('');
  return h + '<h3 style="margin-top:18px">✍️ Упражнения на закрепление</h3><div data-drill="' + g.id + '"></div></div>';
}
function mountDrill(g, root, onAll) {
  var c = $('[data-drill="' + g.id + '"]', root), items = g.drill.slice();
  var conj = conjEx(g); if (conj) items.push(conj);
  ExSet(c, items, { ctx: 'grammar', onComplete: function (r, t) {
    var p = pct(r, t), gs = S.grammar[g.id] || (S.grammar[g.id] = { best: 0, tries: 0 }); gs.tries++; gs.last = p; gs.best = Math.max(gs.best, p); save();
    c.insertAdjacentHTML('beforeend', '<div class="fb ' + (p >= 80 ? 'ok' : 'bad') + '"><div class="t">Результат: ' + r + ' из ' + t + ' (' + p + '%)</div>' + (p >= 80 ? 'Тема освоена! 🎉' : 'Перечитайте правило и типичные ошибки, затем повторите упражнения.') + ' <button class="btn sm" type="button" data-redo="' + g.id + '">↺ Повторить</button></div>');
    if (onAll) onAll();
  } });
  c.addEventListener('click', function (e) { if (e.target.closest('[data-redo]')) { c.innerHTML = ''; mountDrill(g, root, onAll); } });
}
function secGrammar(l, box) {
  box.innerHTML = l.gr.map(topicHtml).join('');
  var left = l.gr.length; l.gr.forEach(function (g) { mountDrill(g, box, function () { left--; if (left <= 0) markSec(l.id, 'grammar'); }); });
}
function secRead(l, box) {
  var r = l.read, sents = splitSentences(r.text);
  box.innerHTML = '<div class="card"><div class="scene">' + r.img + '</div><h2>📖 ' + esc(r.title) + '</h2><div class="row" style="margin-bottom:8px"><button class="btn sm primary" type="button" id="rd">▶ Прослушать текст</button><button class="btn sm" type="button" id="rds">🐢 Медленно</button><button class="btn sm" type="button" id="rstop">⏹</button><button class="btn sm ghost" type="button" id="trB">👁 Показать перевод</button></div><div class="reading-text">' + sents.map(function (s) { return '<span class="s" data-say="' + esc(s) + '">' + esc(s) + '</span> '; }).join('') + '</div><div class="small muted" style="margin-top:6px">Нажмите на предложение, чтобы услышать его.</div><div id="tr" class="hidden note" style="margin-top:10px">' + esc(r.tr) + '</div>' +
    '<h3 style="margin-top:16px">🗝️ Новые выражения</h3><div class="tbl-wrap"><table class="tbl"><tbody>' + r.expr.map(function (e) { return '<tr><td><b>' + esc(e[0]) + '</b> ' + spk(e[0]) + '</td><td>' + esc(e[1]) + '</td></tr>'; }).join('') + '</tbody></table></div></div>' +
    '<h3>❓ Вопросы на понимание</h3><div id="rq"></div><h3>🔎 Найдите в тексте</h3><div id="rf"></div>';
  $('#rd').onclick = function () { TTS.play(sents.map(function (s) { return { text: s }; })); };
  $('#rds').onclick = function () { TTS.play(sents.map(function (s) { return { text: s }; }), { rate: 0.65 }); };
  $('#rstop').onclick = function () { TTS.stop(); };
  $('#trB').onclick = function () { $('#tr').classList.toggle('hidden'); };
  var left = 2; function one() { if (--left === 0) markSec(l.id, 'read'); }
  ExSet($('#rq'), r.q, { ctx: 'reading', onComplete: one }); ExSet($('#rf'), r.find, { ctx: 'reading', onComplete: one });
}
function secListen(l, box) {
  var d = l.listen, shown = false;
  box.innerHTML = '<div class="card"><div class="scene">' + d.scene + '</div><h2>🎧 ' + esc(d.title) + '</h2><p class="muted small">Сначала послушайте диалог (можно несколько раз и медленнее), ответьте на вопросы, затем проверьте себя по тексту.</p>' + ttsWarning() + playerHtml() + '<div class="row"><button class="btn sm ghost" type="button" id="showT">👁 Показать текст</button></div><div id="dlg" class="dialog hidden" style="margin-top:10px"></div></div><h3>❓ Вопросы после прослушивания</h3><div id="lq"></div><h3>✍️ Диктант</h3><p class="muted small">Прослушайте фразу и запишите её.</p><div id="ld"></div>';
  $('#dlg').innerHTML = d.lines.map(function (x, i) { return '<div class="line" data-ln="' + i + '"><span class="who">' + esc(x[0]) + '</span><div style="flex:1"><div>' + esc(x[1]) + ' ' + spk(x[1]) + '</div><div class="tr">' + esc(x[2] || '') + '</div></div></div>'; }).join('');
  if (!TTS.ok) { $('#dlg').classList.remove('hidden'); shown = true; }
  bindPlayer(box, function () { return dialogItems(d.lines, function (i) { $$('.line', box).forEach(function (x) { x.classList.toggle('speaking', +x.dataset.ln === i); }); }); });
  $('#showT').onclick = function () { $('#dlg').classList.toggle('hidden'); };
  var left = 2; function one() { if (--left === 0) { markSec(l.id, 'listen'); $('#dlg').classList.remove('hidden'); } }
  ExSet($('#lq'), d.q, { ctx: 'listening', onComplete: one });
  var dl = d.lines.filter(function (x) { var n = x[1].split(' ').length; return n >= 3 && n <= 9; }); if (dl.length < 2) dl = d.lines.slice(0, 2);
  ExSet($('#ld'), pick(dl, 2).map(function (x) { return dictEx(x[1], x[2], l.id); }), { ctx: 'listening', onComplete: one });
}
function micInfo() {
  return '<div class="card flat small"><b>🎙️ Как работает разговорная практика.</b> ' + (MIC.ok ? 'Нажмите 🎙️ и говорите по-испански — браузер превратит речь в текст, а курс проверит грамматику, построение, лексику и соответствие заданию. В Chrome распознавание работает через интернет; без сети или при запрете микрофона (бывает при открытии через file://) просто печатайте ответ.' : 'Ваш браузер не поддерживает распознавание речи — печатайте ответы, а затем обязательно произнесите их вслух: это тоже тренирует речь. Распознавание есть в Chrome, Edge и Safari.') + ' <b>Важно:</b> автоматическая проверка оценивает текст, а не произношение — для произношения сравнивайте себя с образцом 🔊.</div>';
}
function secSpeak(l, box) {
  box.innerHTML = micInfo() + '<div id="sp"></div>';
  var done = 0, need = Math.ceil(l.speak.length / 2);
  l.speak.forEach(function (t) { $('#sp').appendChild(SpeakTask(t, { onEval: function () { done++; if (done >= need) markSec(l.id, 'speak'); } }).el); });
}
function secPractice(l, box) {
  var items = makePractice(l), st = LSt(l.id);
  box.innerHTML = '<div class="card flat"><h2 style="margin:0">✍️ Практика урока</h2><div class="muted small">' + items.length + ' заданий: слова, аудирование, грамматика, спряжение, построение предложений, перевод и исправление ошибок. Урок засчитывается при результате от 60%.' + (st.score != null ? ' Лучший результат: <b>' + st.score + '%</b>.' : '') + '</div></div><div id="pr"></div>';
  ExSet($('#pr'), items, { ctx: 'practice', onComplete: function (r, t) {
    var p = pct(r, t), first = !st.done; st.score = Math.max(st.score || 0, p); st.sec.practice = true; st.date = Date.now();
    if (p >= 60) st.done = true; save();
    var nl = LESSONS[l.idx + 1];
    $('#pr').insertAdjacentHTML('beforeend', '<div class="card" style="text-align:center"><div style="font-size:3rem">' + (p >= 80 ? '🏆' : p >= 60 ? '👍' : '💪') + '</div><h2>' + r + ' из ' + t + ' — ' + p + '%</h2><p>' + (p >= 60 ? (first && st.done ? 'Урок пройден! ' : '') + (p >= 80 ? 'Отличный результат.' : 'Хорошо! Ошибки сохранены в Revision → «Мои ошибки».') : 'Нужно минимум 60%. Повторите слова и грамматику и пройдите практику снова.') + '</p><div class="row" style="justify-content:center"><button class="btn" type="button" id="again">↺ Ещё раз</button>' + (nl && lessonUnlocked(nl) && nl.lv === l.lv ? '<a class="btn primary" href="#/lesson/' + nl.id + '/vocab">Следующий урок →</a>' : '<a class="btn primary" href="#/exam/' + l.lv + '">📝 Экзамен уровня</a>') + '</div></div>');
    $('#again').onclick = function () { secPractice(l, box); window.scrollTo(0, box.offsetTop - 80); };
    sideLevel();
  } });
}

/* ---------- Vocabulary ---------- */
ROUTES.vocab = function () {
  setTitle('Vocabulary'); VIEW.onclick = null;
  var h = '<h1>📚 Vocabulary</h1><p class="muted">Все слова открытых уровней с примерами. ★ — избранное. Статус: новое → изучается → выучено (по системе интервального повторения).</p>' +
    '<div class="card flat"><div class="grid g4"><input id="vq" type="search" placeholder="Поиск (исп. или рус.)"><select id="vl"><option value="all">Все открытые уровни</option>' + LEVELS.filter(function (L) { return L.n <= S.unlocked; }).map(function (L) { return '<option value="' + L.n + '">' + L.code + '</option>'; }).join('') + '</select><select id="vs"><option value="all">Все слова</option><option value="new">Новые (ещё не открытые)</option><option value="learning">Изучаются</option><option value="learned">Выученные</option><option value="fav">★ Избранные</option><option value="hard">Сложные</option></select><select id="vlesson"><option value="all">Все уроки</option></select></div><div class="row" style="margin-top:10px"><button class="btn sm primary" type="button" id="vc">🃏 Карточки по фильтру</button><button class="btn sm" type="button" id="vt">✍️ Тест по фильтру</button><span class="muted small" id="vn"></span></div></div><div id="vbody"></div>';
  VIEW.innerHTML = h;
  function fillLessons() { var lv = $('#vl').value; $('#vlesson').innerHTML = '<option value="all">Все уроки</option>' + LESSONS.filter(function (l) { return l.lv <= S.unlocked && (lv === 'all' || l.lv === +lv); }).map(function (l) { return '<option value="' + l.id + '">' + levelInfo(l.lv).code + ' · ' + esc(l.title) + '</option>'; }).join(''); }
  function filtered() {
    var q = deacc(normA($('#vq').value)), lv = $('#vl').value, s = $('#vs').value, ls = $('#vlesson').value;
    return WORDS.filter(function (w) {
      if (w.lv > S.unlocked) return false; if (lv !== 'all' && w.lv !== +lv) return false; if (ls !== 'all' && w.lesson !== ls) return false;
      var x = S.words[w.es];
      if (s === 'new' && x && x.seen) return false; if (s === 'learning' && !(x && x.seen && x.box < 2)) return false; if (s === 'learned' && !(x && x.box >= 2)) return false; if (s === 'fav' && !(x && x.fav)) return false; if (s === 'hard' && !(x && x.hard)) return false;
      if (q && deacc(normA(w.es + ' ' + w.ru)).indexOf(q) < 0) return false; return true;
    });
  }
  function status(w) { var x = S.words[w.es]; if (!x || !x.seen) return '<span class="badge">новое</span>'; if (x.box >= 2) return '<span class="badge ok">выучено</span>'; return '<span class="badge info">изучается</span>'; }
  function render() {
    var ws = filtered(); $('#vn').textContent = 'Найдено: ' + ws.length;
    $('#vbody').innerHTML = ws.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th></th><th>Испанский</th><th>Перевод</th><th class="hide-sm">Пример</th><th>Статус</th><th></th></tr></thead><tbody>' + ws.slice(0, 400).map(function (w) { var x = S.words[w.es] || {}; return '<tr><td style="font-size:1.4rem">' + w.em + '</td><td><b>' + esc(w.es) + '</b> ' + spk(w.es) + '<div class="small" style="color:var(--accent)">[' + esc(w.pr) + ']</div></td><td>' + esc(w.ru) + '</td><td class="small">' + esc(w.exEs) + ' ' + spk(w.exEs) + '<div class="muted">' + esc(w.exRu) + '</div></td><td>' + status(w) + (x.hard ? ' <span class="badge bad">сложное</span>' : '') + '</td><td><button class="star ' + (x.fav ? 'on' : '') + '" type="button" data-fav="' + esc(w.es) + '">★</button></td></tr>'; }).join('') + '</tbody></table></div>' : '<div class="empty"><div class="e">🔍</div>Ничего не найдено</div>';
  }
  fillLessons(); render();
  $('#vq').oninput = render; $('#vs').onchange = render; $('#vlesson').onchange = render; $('#vl').onchange = function () { fillLessons(); render(); };
  $('#vc').onclick = function () { var ws = filtered(); if (!ws.length) { toast('Нет слов по фильтру'); return; } introduce(ws.slice(0, 30)); Flashcards($('#vbody'), weightedWords(ws, 20), function () { render(); }); };
  $('#vt').onclick = function () { var ws = filtered(); if (ws.length < 4) { toast('Нужно минимум 4 слова'); return; } var b = $('#vbody'); b.innerHTML = ''; ExSet(b, weightedWords(ws, 10).map(function (w, i) { return i % 3 === 2 ? listenMC(w) : vocabMC(w, i % 2 ? 'ru2es' : 'es2ru'); }), { ctx: 'vocab', onComplete: function (r, t) { b.insertAdjacentHTML('beforeend', '<div class="fb ' + (r / t >= .8 ? 'ok' : 'bad') + '"><div class="t">Результат: ' + r + '/' + t + '</div><button class="btn sm" type="button" onclick="route()">Готово</button></div>'); } }); };
};

/* ---------- Grammar ---------- */
ROUTES.grammar = function (id) {
  VIEW.onclick = null;
  if (id) {
    var g = topicById[id]; if (!g) { go('#/grammar'); return; }
    setTitle(g.title);
    if (g.lv > S.unlocked) { VIEW.innerHTML = '<div class="empty"><div class="e">🔒</div>Тема уровня ' + levelInfo(g.lv).code + ' откроется после экзамена предыдущего уровня.<br><br><a class="btn" href="#/grammar">← К списку тем</a></div>'; return; }
    VIEW.innerHTML = '<div class="row small" style="margin-bottom:8px"><a href="#/grammar">← Все темы грамматики</a><span class="spacer"></span><a href="#/lesson/' + g.lesson + '/vocab">Урок: ' + esc(lessonById[g.lesson].title) + ' →</a></div>' + topicHtml(g);
    mountDrill(g, VIEW); return;
  }
  setTitle('Grammar');
  var h = '<h1>🧩 Grammar</h1><p class="muted">Все обязательные темы грамматики по уровням. Тема считается освоенной при результате упражнений от 80%.</p>';
  LEVELS.forEach(function (L) {
    var ts = TOPICS.filter(function (t) { return t.lv === L.n; }), locked = L.n > S.unlocked;
    h += '<div class="module-title">' + L.icon + ' ' + L.code + ' — ' + esc(L.title.replace(/^Level \d — /, '')) + (locked ? ' 🔒' : '') + '</div><div class="grid gauto">';
    ts.forEach(function (t) { var gs = S.grammar[t.id]; h += '<a class="lcard ' + (locked ? 'locked' : '') + (gs && gs.best >= 80 ? ' done' : '') + '" href="' + (locked ? 'javascript:void(0)' : '#/grammar/' + t.id) + '"' + (locked ? ' data-locked="1"' : '') + '><div class="em">🧩</div><div style="flex:1"><h3>' + esc(t.title) + '</h3><div class="small muted">' + esc(lessonById[t.lesson].title) + '</div><div style="margin-top:6px">' + (gs ? '<span class="badge ' + (gs.best >= 80 ? 'ok' : 'info') + '">лучший: ' + gs.best + '%</span>' : '<span class="badge">не начато</span>') + '</div></div></a>'; });
    h += '</div>';
  });
  VIEW.innerHTML = h;
  VIEW.onclick = function (e) { if (e.target.closest('[data-locked]')) { e.preventDefault(); toast('🔒 Откроется после экзамена предыдущего уровня'); } };
};

/* ---------- Listening ---------- */
function voiceSettingsHtml() {
  var opts = TTS.es.map(function (v) { return '<option value="' + esc(v.voiceURI) + '"' + (v.voiceURI === S.voice ? ' selected' : '') + '>' + esc(v.name + ' (' + v.lang + ')') + '</option>'; }).join('');
  return '<div class="card"><h3>🔊 Голос и скорость</h3>' + (TTS.ok ? (TTS.es.length ? '<div class="grid g2"><label>Испанский голос<select id="vsel"><option value="">Автоматически (предпочтительно es-ES)</option>' + opts + '</select></label><label>Скорость по умолчанию<select id="rsel"><option value="0.6">0.6× медленно</option><option value="0.75">0.75×</option><option value="0.9">0.9× обычно</option><option value="1.05">1.05× быстро</option></select></label></div><div class="row" style="margin-top:10px"><button class="btn sm" type="button" id="vtest2">▶ Проверить: «Hola, ¿qué tal? Me llamo Lucía.»</button></div><p class="small muted">Найдено испанских голосов: ' + TTS.es.length + '. Голоса берутся из вашей операционной системы и работают офлайн (кроме некоторых «онлайн»-голосов браузера).</p>' :
    '<div class="fb bad">⚠️ Испанский голос не найден.</div><p class="small">Наличие голоса зависит от операционной системы: <b>Windows</b> — Параметры → Время и язык → Речь → Добавить голоса → Español (España). <b>macOS</b> — Системные настройки → Универсальный доступ → Устная речь → Системный голос → Управлять голосами → Spanish. <b>Android</b> — Настройки → Синтез речи → Google → установить испанский. <b>iOS</b> — Настройки → Универсальный доступ → Устная речь → Голоса → Español. После установки перезапустите браузер. Пока голоса нет, тексты аудиозаданий можно открыть кнопкой «Показать текст».</p>') : '<div class="fb bad">Браузер не поддерживает синтез речи. Используйте Chrome, Edge, Safari или Firefox последних версий.</div>') + '</div>';
}
function bindVoiceSettings() {
  var vs = $('#vsel'); if (vs) vs.onchange = function () { S.voice = vs.value; save(); say('Hola, ¿qué tal?'); };
  var rs = $('#rsel'); if (rs) { rs.value = String(S.rate || 0.9); rs.onchange = function () { S.rate = +rs.value; save(); }; }
  var t = $('#vtest2'); if (t) t.onclick = function () { say('Hola, ¿qué tal? Me llamo Lucía.'); };
}
ROUTES.listening = function (mode) {
  setTitle('Listening'); VIEW.onclick = null;
  var ls = LESSONS.filter(lessonUnlocked);
  if (mode === 'dict') {
    var pool = WORDS.filter(function (w) { return w.lv <= S.unlocked && w.exEs.split(' ').length <= 9 && !/—/.test(w.exEs); });
    VIEW.innerHTML = '<div class="row small"><a href="#/listening">← Listening</a></div><h1>✍️ Диктант</h1><p class="muted">10 фраз из пройденных уровней. Слушайте сколько угодно раз, затем пишите.</p><div id="db"></div>';
    ExSet($('#db'), pick(pool, 10).map(function (w) { return dictEx(w.exEs, w.exRu, w.lesson); }), { ctx: 'listening', onComplete: function (r, t) { $('#db').insertAdjacentHTML('beforeend', '<div class="fb ' + (r / t >= .8 ? 'ok' : 'bad') + '"><div class="t">' + r + ' из ' + t + '</div><a class="btn sm" href="#/listening/dict" onclick="setTimeout(route,0)">↺ Новый диктант</a></div>'); } }); return;
  }
  if (mode === 'words') {
    var pw = WORDS.filter(function (w) { return w.lv <= S.unlocked; });
    VIEW.innerHTML = '<div class="row small"><a href="#/listening">← Listening</a></div><h1>👂 Аудио-тест слов</h1><p class="muted">Прослушайте слово и выберите перевод.</p><div id="db"></div>';
    ExSet($('#db'), weightedWords(pw, 12).map(listenMC), { ctx: 'listening', onComplete: function (r, t) { $('#db').insertAdjacentHTML('beforeend', '<div class="fb ' + (r / t >= .8 ? 'ok' : 'bad') + '"><div class="t">' + r + ' из ' + t + '</div><a class="btn sm" href="#/listening/words" onclick="setTimeout(route,0)">↺ Ещё раз</a></div>'); } }); return;
  }
  var h = '<h1>🎧 Listening</h1><p class="muted">Диалоги из всех открытых уроков, диктанты и аудио-тесты. Тексты озвучиваются голосом вашей системы — без интернета.</p>' + voiceSettingsHtml();
  h += '<div class="grid g2"><a class="lcard" href="#/listening/dict"><div class="em">✍️</div><div><h3>Диктант</h3><div class="small muted">10 фраз: слушайте и записывайте</div></div></a><a class="lcard" href="#/listening/words"><div class="em">👂</div><div><h3>Аудио-тест слов</h3><div class="small muted">Узнайте слово на слух</div></div></a></div>';
  h += '<div class="module-title">Диалоги уроков</div><div class="grid gauto">' + ls.map(function (l) { return '<a class="lcard ' + (LSt(l.id).sec.listen ? 'done' : '') + '" href="#/lesson/' + l.id + '/listen"><div class="em">' + l.listen.scene.slice(0, 2) + '</div><div><div class="small muted">' + levelInfo(l.lv).code + ' · ' + esc(l.title) + '</div><h3>' + esc(l.listen.title) + '</h3><div class="small muted">' + l.listen.lines.length + ' реплик · ' + l.listen.q.length + ' вопроса</div></div></a>'; }).join('') + '</div>';
  VIEW.innerHTML = h; bindVoiceSettings();
};
document.addEventListener('voices', function () { if (/^#\/listening\/?$/.test(location.hash)) route(); });

/* ---------- Speaking ---------- */
ROUTES.speaking = function (mode) {
  setTitle('Speaking'); VIEW.onclick = null;
  var ls = LESSONS.filter(lessonUnlocked), pool = []; ls.forEach(function (l) { l.speak.forEach(function (t) { pool.push({ t: t, l: l }); }); });
  if (mode === 'free') {
    var cur = LESSONS.filter(function (l) { return l.lv === Math.min(S.unlocked, 3); }), sub = pool.filter(function (p) { return cur.indexOf(p.l) >= 0; });
    var it = pick(sub.length ? sub : pool, 1)[0];
    VIEW.innerHTML = '<div class="row small"><a href="#/speaking">← Speaking</a></div><h1>🎲 Свободная практика</h1><p class="muted">Случайное разговорное задание вашего уровня. Тема: ' + esc(it.l.title) + '</p><div id="fs"></div><button class="btn primary" type="button" id="nxt">🎲 Следующее задание</button>';
    $('#fs').appendChild(SpeakTask(it.t, {}).el); $('#nxt').onclick = function () { route(); }; return;
  }
  var h = '<h1>🎙️ Speaking</h1>' + micInfo() + '<div class="grid g2"><a class="lcard" href="#/speaking/free"><div class="em">🎲</div><div><h3>Свободная практика</h3><div class="small muted">Случайный вопрос вашего уровня</div></div></a><a class="lcard" href="#/speaking/role"><div class="em">🎭</div><div><h3>Ролевые диалоги</h3><div class="small muted">Все ролевые игры открытых уровней</div></div></a></div>';
  if (mode === 'role') {
    VIEW.innerHTML = '<div class="row small"><a href="#/speaking">← Speaking</a></div><h1>🎭 Ролевые диалоги</h1><div id="rl"></div>';
    pool.filter(function (p) { return p.t.t === 'role'; }).forEach(function (p) { var d = document.createElement('div'); d.innerHTML = '<div class="module-title">' + levelInfo(p.l.lv).code + ' · ' + esc(p.l.title) + '</div>'; $('#rl').appendChild(d); $('#rl').appendChild(SpeakTask(p.t, {}).el); });
    return;
  }
  h += '<div class="module-title">Разговорная практика по урокам</div><div class="grid gauto">' + ls.map(function (l) { return '<a class="lcard ' + (LSt(l.id).sec.speak ? 'done' : '') + '" href="#/lesson/' + l.id + '/speak"><div class="em">' + l.icon + '</div><div><div class="small muted">' + levelInfo(l.lv).code + '</div><h3>' + esc(l.title) + '</h3><div class="small muted">' + l.speak.length + ' заданий</div></div></a>'; }).join('') + '</div>';
  VIEW.innerHTML = h;
};

/* ---------- Tests & Exams ---------- */
ROUTES.tests = function () {
  setTitle('Tests & Exams'); VIEW.onclick = null;
  var h = '<h1>📝 Tests &amp; Exams</h1><p class="muted">Экзамен в конце каждого уровня: Grammar (20), Vocabulary (20), Reading (10), Listening (10), Speaking (5). Ограничение по времени, проходной балл — 80%. Задания Grammar и Vocabulary выбираются случайно из банка, поэтому пересдача — это новый вариант.</p>';
  h += '<div class="grid g2">';
  LEVELS.forEach(function (L) {
    var n = L.n, locked = n > S.unlocked, att = S.exams[n] || [], ls = lessonsOfLevel(n), d = ls.filter(function (l) { return lessonDone(l.id); }).length;
    h += '<div class="card"><div class="row between"><h3 style="margin:0">' + L.icon + ' Экзамен ' + L.code + '</h3>' + (examPassed(n) ? '<span class="badge ok">✅ Сдан</span>' : locked ? '<span class="badge">🔒</span>' : '<span class="badge acc">Доступен</span>') + '</div><p class="small muted">' + COURSE.exams[n].time + ' мин · попыток: ' + att.length + (att.length ? ' · лучший: ' + examBest(n) + '%' : '') + ' · уроков пройдено ' + d + '/' + ls.length + '</p>' +
      (locked ? '<p class="small">Откроется после экзамена ' + levelInfo(n - 1).code + '.</p>' : '<div class="row"><a class="btn ' + (examPassed(n) ? '' : 'primary') + '" href="#/exam/' + n + '">' + (att.length ? 'Пересдать' : 'Начать экзамен') + '</a>' + (att.length ? '<a class="btn ghost sm" href="#/result/' + n + '">Последний результат</a>' : '') + '</div>') + '</div>';
  });
  var fl = S.unlocked < 4, fa = S.exams.final || [];
  h += '<div class="card" style="grid-column:1/-1;border:2px solid #9b51e0"><div class="row between"><h3 style="margin:0">🏁 Итоговый экзамен B1</h3>' + (S.finalPassed ? '<span class="badge ok">✅ Сдан</span>' : fl ? '<span class="badge">🔒</span>' : '<span class="badge acc">Доступен</span>') + '</div><p class="small muted">Grammar (30), Vocabulary (25), Reading (12), Listening (11), Speaking (5), Writing (2). ' + COURSE.exams.final.time + ' минут. В конце — отчёт с оценкой уровня и списком навыков для улучшения.</p>' + (fl ? '<p class="small">Откроется после экзамена уровня B1.</p>' : '<div class="row"><a class="btn primary" href="#/exam/final">' + (fa.length ? 'Пересдать' : 'Начать итоговый экзамен') + '</a>' + (fa.length ? '<a class="btn ghost sm" href="#/result/final">Отчёт</a>' : '') + '</div>') + '</div>';
  h += '</div><div class="card"><h3>🎲 Случайный тест по пройденным темам</h3><p class="muted small">15 заданий: грамматика пройденных уроков и изученные слова. С мгновенной проверкой и объяснениями.</p><a class="btn primary" href="#/quiz">Начать тест</a></div>';
  VIEW.innerHTML = h;
};
ROUTES.quiz = function () {
  setTitle('Случайный тест'); VIEW.onclick = null;
  var done = LESSONS.filter(function (l) { return lessonDone(l.id) || Object.keys(LSt(l.id).sec).length >= 2; });
  if (!done.length) done = LESSONS.filter(function (l) { return l.lv <= S.unlocked; }).slice(0, 3);
  var pool = []; done.forEach(function (l) { l.gr.forEach(function (g) { pool = pool.concat(g.drill); }); pool = pool.concat(l.ex); });
  var ws = WORDS.filter(function (w) { return done.some(function (l) { return l.id === w.lesson; }); });
  var items = pickByTopic(pool, 9).concat(weightedWords(ws, 6).map(function (w, i) { return i % 3 === 0 ? listenMC(w) : vocabMC(w, i % 2 ? 'ru2es' : 'es2ru'); }));
  VIEW.innerHTML = '<div class="row small"><a href="#/tests">← Tests &amp; Exams</a></div><h1>🎲 Случайный тест</h1><p class="muted">Темы: ' + done.map(function (l) { return esc(l.title); }).join(', ') + '</p><div id="qz"></div>';
  ExSet($('#qz'), shuffle(items), { ctx: 'quiz', onComplete: function (r, t) { $('#qz').insertAdjacentHTML('beforeend', '<div class="card" style="text-align:center"><h2>' + r + ' из ' + t + ' — ' + pct(r, t) + '%</h2><div class="row" style="justify-content:center"><button class="btn primary" type="button" onclick="route()">↺ Новый тест</button><a class="btn" href="#/revision/mistakes">Работа над ошибками</a></div></div>'); } });
};

/* ---------- Экзамен ---------- */
var EXAM_KEY = 'espanol_exam_run';
var EXAM_SECS = [['grammar', 'Grammar'], ['vocab', 'Vocabulary'], ['reading', 'Reading'], ['listening', 'Listening'], ['speaking', 'Speaking'], ['writing', 'Writing']];
var examTimer = null;
function loadRun() { try { return JSON.parse(localStorage.getItem(EXAM_KEY)); } catch (e) { return null; } }
function saveRun(r) { try { localStorage.setItem(EXAM_KEY, JSON.stringify(r)); } catch (e) { } }
function buildRun(key) {
  var isF = key === 'final', E = isF ? COURSE.exams.final : COURSE.exams[key], lv = isF ? 3 : +key;
  var gp = isF ? grammarPool('all3').filter(function (e) { return lessonById[e.lesson].lv >= 1; }) : grammarPool(lv);
  var run = { key: String(key), start: Date.now(), time: E.time, grammar: pickByTopic(gp, isF ? E.gramN : 20), vocab: vocabExamItems(isF ? [1, 2, 3] : [lv], isF ? E.vocN : 20), ans: {}, sp: {}, wr: {}, sec: 'grammar' };
  return run;
}
ROUTES.exam = function (key) {
  VIEW.onclick = null; clearInterval(examTimer);
  var isF = key === 'final', E = isF ? COURSE.exams.final : COURSE.exams[key];
  if (!E) { go('#/tests'); return; }
  var lv = isF ? 4 : +key;
  if (isF ? S.unlocked < 4 : lv > S.unlocked) { VIEW.innerHTML = '<div class="empty"><div class="e">🔒</div>Экзамен пока закрыт. Сначала сдайте экзамен предыдущего уровня.<br><br><a class="btn" href="#/tests">← Назад</a></div>'; return; }
  setTitle(isF ? 'Итоговый экзамен' : 'Экзамен ' + levelInfo(lv).code);
  var run = loadRun();
  if (run && run.key === String(key) && Date.now() - run.start < run.time * 60000) return examUI(run);
  var ls = isF ? LESSONS : lessonsOfLevel(lv), d = ls.filter(function (l) { return lessonDone(l.id); }).length;
  var secs = isF ? 'Grammar (30) · Vocabulary (25) · Reading (12) · Listening (11) · Speaking (5) · Writing (2)' : 'Grammar (20) · Vocabulary (20) · Reading (10) · Listening (10) · Speaking (5)';
  VIEW.innerHTML = '<div class="row small"><a href="#/tests">← Tests &amp; Exams</a></div><div class="card" style="max-width:720px"><h1>' + (isF ? '🏁 Итоговый экзамен B1' : levelInfo(lv).icon + ' Экзамен уровня ' + levelInfo(lv).code) + '</h1><p><b>Разделы:</b> ' + secs + '</p><ul><li>⏱ Время: <b>' + E.time + ' минут</b>. Когда время закончится, экзамен завершится автоматически.</li><li>🎯 Проходной балл: <b>80%</b>.</li><li>🎧 В Listening текст диалогов скрыт до конца экзамена. Можно слушать повторно и медленнее.</li><li>🎙️ В Speaking отвечайте голосом (если доступно) или текстом.</li>' + (isF ? '<li>✍️ Writing: два текста по 80+ слов.</li>' : '') + '<li>💾 Ответы сохраняются автоматически — можно случайно закрыть вкладку и продолжить.</li><li>Результаты, анализ ошибок и рекомендации — после завершения.</li></ul>' + (d < ls.length ? '<div class="fb bad">Вы прошли ' + d + ' из ' + ls.length + ' уроков. Рекомендуем сначала пройти все уроки, но сдать экзамен можно и сейчас (например, если вы уже знаете материал).</div>' : '') + (TTS.ok && TTS.ready && !TTS.es.length ? ttsWarning() : '') + '<button class="btn primary lg" type="button" id="startEx" style="margin-top:12px">Начать экзамен</button></div>';
  $('#startEx').onclick = function () { var r = buildRun(key); saveRun(r); examUI(r); };
};
function examUI(run) {
  var isF = run.key === 'final', E = isF ? COURSE.exams.final : COURSE.exams[run.key];
  var secs = EXAM_SECS.filter(function (s) { return s[0] !== 'writing' || isF; });
  function counts() {
    var a = run.ans, g = run.grammar.filter(function (x, i) { return a['g' + i] != null && a['g' + i] !== ''; }).length, v = run.vocab.filter(function (x, i) { return a['v' + i] != null && a['v' + i] !== ''; }).length;
    var r = E.reading.q.filter(function (x, i) { return a['r' + i] != null; }).length, lq = 0, ln = 0; E.listening.forEach(function (d, di) { d.q.forEach(function (q, qi) { ln++; if (a['l' + di + '_' + qi] != null) lq++; }); });
    var sp = E.speaking.filter(function (t, i) { var x = run.sp[i]; return x && (Array.isArray(x.text) ? x.text.length : normA(x.text)); }).length, wr = isF ? E.writing.filter(function (t, i) { return normA(run.wr[i] || ''); }).length : 0;
    return { grammar: [g, run.grammar.length], vocab: [v, run.vocab.length], reading: [r, E.reading.q.length], listening: [lq, ln], speaking: [sp, E.speaking.length], writing: [wr, isF ? E.writing.length : 0] };
  }
  VIEW.innerHTML = '<div class="exam-bar"><b>' + (isF ? '🏁 Итоговый экзамен' : '📝 Экзамен ' + levelInfo(+run.key).code) + '</b><span class="timer" id="tm">--:--</span><span class="spacer"></span><button class="btn primary sm" type="button" id="fin">Завершить экзамен</button></div><div class="tabs" id="etabs"></div><div id="esec"></div><div class="row between" style="margin-top:14px"><button class="btn" type="button" id="eprev">← Назад</button><button class="btn primary" type="button" id="enext">Далее →</button></div>';
  function tabs() { var c = counts(); $('#etabs').innerHTML = secs.map(function (s) { var x = c[s[0]]; return '<button class="tab ' + (run.sec === s[0] ? 'active' : '') + '" type="button" data-s="' + s[0] + '"><span class="dot ' + (x[0] === x[1] ? 'done' : '') + '"></span>' + s[1] + ' ' + x[0] + '/' + x[1] + '</button>'; }).join(''); }
  function store() { saveRun(run); tabs(); }
  function showSec() {
    TTS.stop(); var b = $('#esec'); b.innerHTML = ''; tabs();
    var si = secs.map(function (s) { return s[0]; }).indexOf(run.sec);
    $('#eprev').style.visibility = si > 0 ? 'visible' : 'hidden'; $('#enext').textContent = si < secs.length - 1 ? 'Далее: ' + secs[si + 1][1] + ' →' : 'Завершить экзамен';
    if (run.sec === 'grammar' || run.sec === 'vocab') {
      var list = run[run.sec], p = run.sec === 'grammar' ? 'g' : 'v';
      b.insertAdjacentHTML('beforeend', '<div class="card flat"><h2 style="margin:0">' + (run.sec === 'grammar' ? '🧩 Grammar' : '📚 Vocabulary') + '</h2><div class="muted small">' + list.length + ' заданий. Ответы можно менять до завершения экзамена.</div></div>');
      list.forEach(function (ex, i) { var c = Ex(ex, { mode: 'exam', num: i + 1, initial: run.ans[p + i], onChange: function (v) { run.ans[p + i] = v; store(); } }); b.appendChild(c.el); });
    } else if (run.sec === 'reading') {
      b.insertAdjacentHTML('beforeend', '<div class="card"><h2>📖 ' + esc(E.reading.title) + '</h2><div class="reading-text">' + esc(E.reading.text) + '</div></div>');
      E.reading.q.forEach(function (q, i) { b.appendChild(Ex(q, { mode: 'exam', num: i + 1, initial: run.ans['r' + i], onChange: function (v) { run.ans['r' + i] = v; store(); } }).el); });
    } else if (run.sec === 'listening') {
      b.insertAdjacentHTML('beforeend', '<div class="card flat"><h2 style="margin:0">🎧 Listening</h2><div class="muted small">Текст скрыт до конца экзамена. Можно слушать несколько раз.</div>' + ttsWarning() + '</div>');
      var n = 0;
      E.listening.forEach(function (d, di) {
        var card = document.createElement('div'); card.className = 'card';
        card.innerHTML = '<h3>' + esc(d.title) + '</h3>' + playerHtml() + (TTS.ok ? '' : '<div class="dialog">' + d.lines.map(function (x) { return '<div class="line"><span class="who">' + esc(x[0]) + '</span><div>' + esc(x[1]) + '</div></div>'; }).join('') + '</div>') + '<div data-qs></div>';
        b.appendChild(card); bindPlayer(card, function () { return dialogItems(d.lines); });
        d.q.forEach(function (q, qi) { n++; $('[data-qs]', card).appendChild(Ex(q, { mode: 'exam', num: n, initial: run.ans['l' + di + '_' + qi], onChange: function (v) { run.ans['l' + di + '_' + qi] = v; store(); } }).el); });
      });
    } else if (run.sec === 'speaking') {
      b.insertAdjacentHTML('beforeend', '<div class="card flat"><h2 style="margin:0">🎙️ Speaking</h2><div class="muted small">5 заданий. Говорите (🎙️) или пишите. Оценка — после завершения: грамматика, построение, лексика, соответствие заданию. Произношение автоматически не оценивается.</div></div>');
      E.speaking.forEach(function (t, i) { var x = run.sp[i] || {}; b.appendChild(SpeakTask(t, { mode: 'exam', initial: x.text, onChange: function (txt, mic) { run.sp[i] = { text: txt, mic: !!mic }; store(); } }).el); });
    } else if (run.sec === 'writing') {
      b.insertAdjacentHTML('beforeend', '<div class="card flat"><h2 style="margin:0">✍️ Writing</h2><div class="muted small">Напишите два текста. Используйте разные времена и связующие слова.</div></div>');
      E.writing.forEach(function (t, i) {
        var c = document.createElement('div'); c.className = 'card';
        c.innerHTML = '<h3>Задание ' + (i + 1) + '</h3><p><b>' + esc(t.p) + '</b></p><p class="muted small">' + esc(t.ru) + '</p><textarea rows="9" placeholder="Escribe aquí…">' + esc(run.wr[i] || '') + '</textarea>' + accentBar() + '<div class="small muted" data-wc></div>';
        var ta = $('textarea', c), wc = $('[data-wc]', c); function upd() { wc.textContent = 'Слов: ' + wordsOf(ta.value).length + ' (минимум ' + t.min + ')'; }
        ta.oninput = function () { run.wr[i] = ta.value; upd(); store(); }; upd(); b.appendChild(c);
      });
    }
    store();
  }
  $('#etabs').onclick = function (e) { var t = e.target.closest('[data-s]'); if (t) { run.sec = t.dataset.s; showSec(); window.scrollTo(0, 0); } };
  $('#eprev').onclick = function () { var i = secs.map(function (s) { return s[0]; }).indexOf(run.sec); if (i > 0) { run.sec = secs[i - 1][0]; showSec(); window.scrollTo(0, 0); } };
  $('#enext').onclick = function () { var i = secs.map(function (s) { return s[0]; }).indexOf(run.sec); if (i < secs.length - 1) { run.sec = secs[i + 1][0]; showSec(); window.scrollTo(0, 0); } else askFinish(); };
  function askFinish() { var c = counts(), left = 0; Object.keys(c).forEach(function (k) { left += c[k][1] - c[k][0]; }); confirmBox(left ? 'Без ответа осталось заданий: <b>' + left + '</b>. Они будут засчитаны как неверные. Завершить экзамен?' : 'Завершить экзамен и посмотреть результаты?', function () { finishExam(run); }, 'Завершить'); }
  $('#fin').onclick = askFinish;
  function tick() {
    var left = run.start + run.time * 60000 - Date.now();
    if (!document.getElementById('tm')) { clearInterval(examTimer); return; }
    if (left <= 0) { clearInterval(examTimer); toast('⏱ Время вышло — экзамен завершён'); finishExam(run); return; }
    var m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000); $('#tm').textContent = '⏱ ' + m + ':' + String(s).padStart(2, '0'); $('#tm').classList.toggle('low', left < 5 * 60000);
  }
  tick(); clearInterval(examTimer); examTimer = setInterval(tick, 1000);
  showSec();
}
function gradeItem(ex, given) {
  var r;
  if (ex.t === 'mc') r = { ok: given != null && given !== '' && +given === ex.a, given: given != null && given !== '' ? ex.o[+given] : '', correct: ex.o[ex.a] };
  else if (ex.t === 'fill' && ex.o) { var g = given != null && given !== '' ? ex.o[+given] : ''; r = { ok: !!g && ex.a.some(function (a) { return normA(a) === normA(g); }), given: g, correct: ex.a[0] }; }
  else { var c = compareAns(given || '', ex.a); r = { ok: c.ok, note: c.note, given: given || '', correct: ex.a[0] }; if (ex.t === 'fix' && normA(given) === normA(ex.q)) r.ok = false; }
  return r;
}
function finishExam(run) {
  clearInterval(examTimer); TTS.stop();
  var isF = run.key === 'final', E = isF ? COURSE.exams.final : COURSE.exams[run.key], wrong = [], sec = {};
  function sc(name, list, prefix) { var ok = 0; list.forEach(function (ex, i) { var r = gradeItem(ex, run.ans[prefix + i]); if (r.ok) ok++; else { wrong.push({ s: name, q: ex.q || ex.ru || '', given: r.given, correct: r.correct, e: ex.e || '', topic: ex.topic || '', word: ex.word || '' }); logMistake(ex, r, 'exam'); if (ex.word) gradeWord(ex.word, 0); } if (r.ok && ex.word) gradeWord(ex.word, 2); }); sec[name] = [ok, list.length]; }
  sc('grammar', run.grammar, 'g'); sc('vocab', run.vocab, 'v'); sc('reading', E.reading.q, 'r');
  var lok = 0, ln = 0; E.listening.forEach(function (d, di) { d.q.forEach(function (q, qi) { ln++; var r = gradeItem(q, run.ans['l' + di + '_' + qi]); if (r.ok) lok++; else wrong.push({ s: 'listening', q: d.title + ': ' + q.q, given: r.given, correct: r.correct, e: '' }); }); }); sec.listening = [lok, ln];
  var spRes = E.speaking.map(function (t, i) {
    var x = run.sp[i] || {}, txt = x.text || '';
    if (t.t === 'role') { var arr = Array.isArray(txt) ? txt : []; var scs = t.steps.map(function (s, k) { return arr[k] ? evalSpeech({ t: 'reply', m: [s.m] }, arr[k], s.k, [s.m]).total : 0; }); return { p: t.p, text: arr.join(' / '), r: { total: scs.reduce(function (a, b) { return a + b; }, 0) / scs.length, grammar: 0, structure: 0, vocab: 0, relevance: 0, issues: [], tips: [] }, m: t.steps.map(function (s) { return s.m; }), mic: x.mic }; }
    return { p: t.p, text: txt, r: normA(txt) ? evalSpeech(t, txt) : { total: 0, grammar: 0, structure: 0, vocab: 0, relevance: 0, issues: ['Нет ответа'], tips: [] }, m: t.m, mic: x.mic };
  });
  var spPts = spRes.reduce(function (a, x) { return a + (x.r.total >= 0.75 ? 1 : x.r.total >= 0.5 ? 0.5 : 0); }, 0); sec.speaking = [spPts, E.speaking.length];
  var wrRes = [];
  if (isF) { wrRes = E.writing.map(function (t, i) { var txt = run.wr[i] || ''; return { p: t.p, text: txt, r: evalWriting(t, txt), model: t.model }; }); var wp = wrRes.reduce(function (a, x) { return a + (x.r.total >= 0.75 ? 1 : x.r.total >= 0.5 ? 0.5 : 0); }, 0); sec.writing = [wp, E.writing.length]; }
  var tot = 0, max = 0; Object.keys(sec).forEach(function (k) { tot += sec[k][0]; max += sec[k][1]; });
  var p = pct(tot, max), pass = p >= 80;
  var attempt = { date: Date.now(), pct: p, pass: pass, sec: sec, wrong: wrong.slice(0, 80), sp: spRes.map(function (x) { return { p: x.p, text: x.text, total: Math.round(x.r.total * 100), issues: x.r.issues.concat(x.r.tips), m: x.m }; }), wr: wrRes.map(function (x) { return { p: x.p, words: x.r.words, total: Math.round(x.r.total * 100), issues: x.r.issues.concat(x.r.tips), conns: x.r.conns, model: x.model }; }), dur: Math.round((Date.now() - run.start) / 60000) };
  var arr = S.exams[run.key] || (S.exams[run.key] = []); arr.push(attempt); arr.forEach(function (a, i) { if (i < arr.length - 3) { delete a.wrong; delete a.sp; delete a.wr; } });
  if (pass) { if (isF) S.finalPassed = true; else if (+run.key === S.unlocked) { S.unlocked = Math.min(4, +run.key + 1); S.level = Math.min(3, S.unlocked); } }
  save(); localStorage.removeItem(EXAM_KEY);
  go('#/result/' + run.key);
}
var SEC_RU = { grammar: 'Grammar', vocab: 'Vocabulary', reading: 'Reading', listening: 'Listening', speaking: 'Speaking', writing: 'Writing' };
ROUTES.result = function (key) {
  VIEW.onclick = null;
  var arr = S.exams[key] || [], a = arr[arr.length - 1]; if (!a) { go('#/tests'); return; }
  var isF = key === 'final'; setTitle('Результаты экзамена');
  var h = '<div class="row small"><a href="#/tests">← Tests &amp; Exams</a></div><div class="card" style="text-align:center"><div style="font-size:3.4rem">' + (a.pass ? '🏆' : '📚') + '</div><div class="result-big" style="color:' + (a.pass ? 'var(--ok)' : 'var(--bad)') + '">' + a.pct + '%</div><h2>' + (a.pass ? (isF ? 'Итоговый экзамен сдан!' : 'Экзамен сдан! ' + (+key < 3 ? 'Уровень ' + levelInfo(+key + 1).code + ' открыт 🎉' : 'Доступен итоговый экзамен 🏁')) : 'Пока не сдан — нужно 80%') + '</h2><p class="muted">' + fmtDate(a.date) + ' · время: ' + a.dur + ' мин · попытка №' + arr.length + '</p><div class="row" style="justify-content:center">' + (a.pass && !isF && +key < 3 ? '<a class="btn primary" href="#/learn/' + (+key + 1) + '">Перейти к уровню ' + levelInfo(+key + 1).code + ' →</a>' : '') + (a.pass && +key === 3 ? '<a class="btn primary" href="#/exam/final">🏁 Итоговый экзамен</a>' : '') + '<a class="btn ' + (a.pass ? '' : 'primary') + '" href="#/exam/' + key + '">↺ Пересдать</a></div></div>';
  h += '<div class="card"><h3>📊 Результаты по разделам</h3><div class="bars">' + Object.keys(a.sec).map(function (k) { var s = a.sec[k], pp = pct(s[0], s[1]); return '<div class="b"><div class="row between"><b>' + SEC_RU[k] + '</b><span>' + s[0] + ' / ' + s[1] + ' · ' + pp + '%</span></div>' + progressBar(pp, pp >= 80 ? 'ok' : '') + '</div>'; }).join('') + '</div></div>';
  // рекомендации
  var weakSecs = Object.keys(a.sec).filter(function (k) { return pct(a.sec[k][0], a.sec[k][1]) < 80; });
  var topics = {}; (a.wrong || []).forEach(function (w) { if (w.topic) topics[w.topic] = (topics[w.topic] || 0) + 1; });
  var tl = Object.keys(topics).sort(function (x, y) { return topics[y] - topics[x]; });
  var recs = { grammar: 'Повторите темы грамматики ниже и выполните упражнения в разделе Grammar до 80%+.', vocab: 'Повторяйте слова в Revision каждый день (карточки и тест). Ошибочные слова уже отмечены как сложные.', reading: 'Перечитайте тексты уроков, сначала без перевода, отвечая на вопросы; ищите ключевые слова.', listening: 'Слушайте диалоги уроков на скорости 0.75×, затем 0.9×; делайте диктанты в Listening.', speaking: 'Отвечайте полными предложениями, используйте нужное время и ключевые слова вопроса; тренируйтесь в Speaking → Свободная практика.', writing: 'Пишите тексты с чёткой структурой: введение, 2–3 аргумента с коннекторами, вывод.' };
  h += '<div class="card"><h3>🧭 Рекомендации по повторению</h3>' + (weakSecs.length ? '<ul>' + weakSecs.map(function (k) { return '<li><b>' + SEC_RU[k] + ':</b> ' + recs[k] + '</li>'; }).join('') + '</ul>' : '<p>Все разделы выше 80%. Отличная работа! 🎉</p>') +
    (tl.length ? '<h4>Темы грамматики с ошибками</h4><div class="grid gauto">' + tl.map(function (t) { var g = topicById[t]; return g ? '<a class="lcard" href="#/grammar/' + t + '"><div class="em">🧩</div><div><h3>' + esc(g.title) + '</h3><div class="small muted">ошибок: ' + topics[t] + ' · урок: ' + esc(lessonById[g.lesson].title) + '</div></div></a>' : ''; }).join('') + '</div>' : '') + '</div>';
  if (isF) {
    var lvl = a.pct >= 90 ? 'уверенный B1' : a.pct >= 80 ? 'B1' : a.pct >= 65 ? 'A2+ (на пути к B1)' : a.pct >= 50 ? 'A2' : 'A1–A2';
    var skills = { grammar: 'Грамматика', vocab: 'Словарный запас', reading: 'Понимание текста', listening: 'Понимание на слух', speaking: 'Устная речь', writing: 'Письменная речь' };
    var strong = Object.keys(a.sec).filter(function (k) { return pct(a.sec[k][0], a.sec[k][1]) >= 85; }), weak = Object.keys(a.sec).filter(function (k) { return pct(a.sec[k][0], a.sec[k][1]) < 80; });
    h += '<div class="card" style="border:2px solid #9b51e0"><h2>🎓 Отчёт об уровне</h2><p style="font-size:1.2rem">Оценка уровня: <b>' + lvl + '</b></p><p><b>Сильные стороны:</b> ' + (strong.map(function (k) { return skills[k]; }).join(', ') || '—') + '</p><p><b>Навыки, которые нужно улучшить:</b> ' + (weak.map(function (k) { return skills[k]; }).join(', ') || 'серьёзных пробелов нет — переходите к уровню B2: больше аутентичных материалов (сериалы, подкасты, книги) и живого общения') + '</p>' + (tl.length ? '<p><b>Грамматика для доработки:</b> ' + tl.slice(0, 6).map(function (t) { return topicById[t] ? esc(topicById[t].title) : ''; }).join(', ') + '</p>' : '') + '<p class="small muted">Оценка автоматическая и ориентировочная. Произношение и спонтанная речь лучше всего проверяются в разговоре с живым собеседником.</p></div>';
  }
  if (a.sp && a.sp.length) h += '<div class="card"><h3>🎙️ Speaking — разбор</h3>' + a.sp.map(function (x, i) { return '<div style="padding:10px 0;border-bottom:1px solid var(--line)"><b>' + (i + 1) + '. ' + esc(x.p) + '</b> — <span class="badge ' + (x.total >= 75 ? 'ok' : x.total >= 50 ? 'info' : 'bad') + '">' + x.total + '%</span><div class="small">Ваш ответ: ' + (esc(x.text) || '<i>нет ответа</i>') + '</div>' + (x.issues.length ? '<ul class="issues small">' + x.issues.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' : '') + '<div class="small muted">Образец: ' + esc(x.m.join(' / ')) + '</div></div>'; }).join('') + '<p class="small muted">Автоматическая оценка не проверяет произношение — она анализирует текст ответа.</p></div>';
  if (a.wr && a.wr.length) h += '<div class="card"><h3>✍️ Writing — разбор</h3>' + a.wr.map(function (x, i) { return '<div style="padding:10px 0;border-bottom:1px solid var(--line)"><b>Задание ' + (i + 1) + '</b> — <span class="badge ' + (x.total >= 75 ? 'ok' : 'bad') + '">' + x.total + '%</span> · слов: ' + x.words + '<ul class="issues small">' + (x.issues.length ? x.issues.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') : '<li>Замечаний нет</li>') + '</ul><details><summary>Образец текста</summary><p class="small">' + esc(x.model) + '</p></details></div>'; }).join('') + '</div>';
  if (a.wrong && a.wrong.length) h += '<div class="card"><h3>🔍 Анализ ошибок (' + a.wrong.length + ')</h3>' + a.wrong.map(function (w) { return '<div style="padding:8px 0;border-bottom:1px dashed var(--line)"><span class="badge">' + SEC_RU[w.s] + '</span> ' + esc(w.q) + '<div class="small">✗ ' + esc(w.given || 'нет ответа') + ' → <b style="color:var(--ok)">' + esc(w.correct) + '</b></div>' + (w.e ? '<div class="small muted">💡 ' + esc(w.e) + '</div>' : '') + (w.topic && topicById[w.topic] ? '<div class="small">📘 <a href="#/grammar/' + w.topic + '">' + esc(topicById[w.topic].title) + '</a></div>' : '') + '</div>'; }).join('') + '</div>';
  VIEW.innerHTML = h;
};

/* ---------- My Progress ---------- */
ROUTES.progress = function () {
  setTitle('My Progress'); VIEW.onclick = null;
  var done = LESSONS.filter(function (l) { return lessonDone(l.id); }).length, days = Object.keys(S.stats.days).length;
  var h = '<h1>📈 My Progress</h1><div class="grid g4 keep2" style="margin-bottom:16px">' + stat('🎯', levelInfo(Math.min(S.unlocked, 3)).code, 'Текущий уровень') + stat('📊', overallProgress() + '%', 'Общий прогресс') + stat('📘', done + ' / ' + TOTAL_LESSONS, 'Уроков пройдено') + stat('🧠', learnedWords().length + ' / ' + WORDS.length, 'Слов изучено') + stat('🧩', masteredTopics().length + ' / ' + TOPICS.length, 'Тем грамматики') + stat('✅', S.stats.answered ? pct(S.stats.correct, S.stats.answered) + '%' : '—', 'Точность (' + S.stats.answered + ' ответов)') + stat('📅', days, 'Дней занятий') + stat('🕒', S.lastActive ? new Date(S.lastActive).toLocaleDateString('ru-RU') : '—', 'Последнее занятие') + '</div>';
  h += '<div class="card"><h3>Прогресс по уровням</h3>' + LEVELS.map(function (L) { var ls = lessonsOfLevel(L.n), d = ls.filter(function (l) { return lessonDone(l.id); }).length; return '<div style="margin:10px 0"><div class="row between"><span>' + L.icon + ' <b>' + L.code + '</b> ' + esc(L.title.replace(/^Level \d — /, '')) + (L.n > S.unlocked ? ' 🔒' : '') + '</span><span class="small">' + d + '/' + ls.length + ' · экзамен: ' + (examPassed(L.n) ? '✅ ' + examBest(L.n) + '%' : examBest(L.n) != null ? examBest(L.n) + '%' : '—') + '</span></div>' + progressBar(pct(d, ls.length), d === ls.length ? 'ok' : '') + '</div>'; }).join('') + '</div>';
  var all = []; Object.keys(S.exams).forEach(function (k) { (S.exams[k] || []).forEach(function (a) { all.push({ k: k, a: a }); }); }); all.sort(function (x, y) { return y.a.date - x.a.date; });
  h += '<div class="card"><h3>📝 Результаты тестов и экзаменов</h3>' + (all.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Экзамен</th><th>Дата</th><th>Результат</th><th>По разделам</th><th></th></tr></thead><tbody>' + all.map(function (x) { return '<tr><td>' + (x.k === 'final' ? '🏁 Итоговый' : levelInfo(+x.k).code) + '</td><td class="small">' + fmtDate(x.a.date) + '</td><td><span class="badge ' + (x.a.pass ? 'ok' : 'bad') + '">' + x.a.pct + '%</span></td><td class="small">' + Object.keys(x.a.sec).map(function (s) { return SEC_RU[s].slice(0, 4) + ' ' + pct(x.a.sec[s][0], x.a.sec[s][1]) + '%'; }).join(' · ') + '</td><td><a class="small" href="#/result/' + x.k + '">разбор</a></td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="muted">Экзамены ещё не сдавались.</p>') + '</div>';
  h += '<div class="card"><h3>📘 Уроки</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Урок</th><th>Разделы</th><th>Практика</th><th>Статус</th></tr></thead><tbody>' + LESSONS.filter(function (l) { return S.lessons[l.id]; }).map(function (l) { var s = S.lessons[l.id]; return '<tr><td><a href="#/lesson/' + l.id + '/vocab">' + levelInfo(l.lv).code + ' · ' + esc(l.title) + '</a></td><td>' + Object.keys(s.sec).length + '/6</td><td>' + (s.score != null ? s.score + '%' : '—') + '</td><td>' + (s.done ? '<span class="badge ok">пройден</span>' : '<span class="badge info">в процессе</span>') + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
  var types = {}; S.mistakes.forEach(function (m) { var k = m.ctx || 'other'; types[k] = (types[k] || 0) + 1; });
  var ctxRu = { practice: 'Практика', grammar: 'Грамматика', vocab: 'Слова', reading: 'Чтение', listening: 'Аудирование', exam: 'Экзамены', quiz: 'Тесты', revision: 'Повторение', other: 'Другое' };
  h += '<div class="card"><h3>⚠️ История ошибок (' + S.mistakes.length + ')</h3><p class="small muted">' + Object.keys(types).map(function (k) { return (ctxRu[k] || k) + ': ' + types[k]; }).join(' · ') + '</p>' + (S.mistakes.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Дата</th><th>Задание</th><th>Ваш ответ</th><th>Правильно</th><th>Тема</th></tr></thead><tbody>' + S.mistakes.slice(0, 60).map(function (m) { return '<tr><td class="small">' + new Date(m.d).toLocaleDateString('ru-RU') + '</td><td class="small">' + esc(m.q) + '</td><td class="small" style="color:var(--bad)">' + esc(m.given || '—') + '</td><td class="small" style="color:var(--ok)"><b>' + esc(m.correct) + '</b></td><td class="small">' + (m.topic && topicById[m.topic] ? '<a href="#/grammar/' + m.topic + '">' + esc(topicById[m.topic].title) + '</a>' : m.word ? 'слово' : '—') + '</td></tr>'; }).join('') + '</tbody></table></div><a class="btn sm" href="#/revision/mistakes" style="margin-top:10px">Работа над ошибками</a>' : '<p class="muted">Ошибок нет.</p>') + '</div>';
  h += '<div class="card"><h3>💾 Сохранение прогресса</h3><p class="small muted">Прогресс автоматически сохраняется в этом браузере (localStorage) и не теряется после закрытия. Чтобы перенести его на другой компьютер или браузер, сделайте экспорт в файл JSON и импортируйте там.</p><div class="row"><button class="btn primary" type="button" id="exp">⬇️ Экспорт в JSON</button><label class="btn" style="cursor:pointer">⬆️ Импорт из JSON<input type="file" id="imp" accept=".json,application/json" class="hidden"></label><button class="btn ghost" type="button" id="rst" style="color:var(--bad)">🗑 Сбросить прогресс</button></div></div>';
  h += voiceSettingsHtml();
  VIEW.innerHTML = h; bindVoiceSettings();
  $('#exp').onclick = function () { var blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }); var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'espanol-progreso-' + today() + '.json'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); toast('Файл прогресса сохранён'); };
  $('#imp').onchange = function (e) { var f = e.target.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function () { try { var d = JSON.parse(rd.result); if (!d || d.v !== 1 || typeof d.lessons !== 'object') throw new Error('format'); confirmBox('Заменить текущий прогресс данными из файла?', function () { var n = defState(); for (var k in d) n[k] = d[k]; S = n; save(); toast('✅ Прогресс импортирован'); route(); }, 'Импортировать'); } catch (err) { toast('❌ Это не файл прогресса курса'); } }; rd.readAsText(f); };
  $('#rst').onclick = function () { confirmBox('Удалить весь прогресс, слова, результаты экзаменов и историю ошибок? Это нельзя отменить (сначала можно сделать экспорт).', function () { var th = S.theme; S = defState(); S.theme = th; save(); localStorage.removeItem(EXAM_KEY); toast('Прогресс сброшен'); go('#/dashboard'); }, 'Удалить всё'); };
};

/* ---------- Revision ---------- */
ROUTES.revision = function (tab) {
  setTitle('Revision'); VIEW.onclick = null; tab = tab || 'srs';
  var T = [['srs', '🔁 Повторение слов'], ['fav', '★ Избранные'], ['hard', '🧱 Сложные слова'], ['mistakes', '⚠️ Мои ошибки'], ['review', '📚 Повторение материала']];
  var h = '<h1>🔁 Revision</h1><div class="tabs">' + T.map(function (t) { return '<a class="tab ' + (t[0] === tab ? 'active' : '') + '" href="#/revision/' + t[0] + '">' + t[1] + '</a>'; }).join('') + '<a class="tab" href="#/quiz">🎲 Случайный тест</a></div><div id="rv"></div>';
  VIEW.innerHTML = h; var b = $('#rv');
  if (tab === 'srs') {
    var due = dueWords(), seen = seenWords();
    b.innerHTML = '<div class="card"><h3>Интервальное повторение</h3><p>Слов к повторению сейчас: <b>' + due.length + '</b> · всего в изучении: ' + seen.length + ' · выучено: ' + learnedWords().length + '</p><p class="small muted">Слова, которые вы забываете, возвращаются через несколько минут и чаще появляются в упражнениях. Слова, которые вы помните, появляются через 1 → 3 → 7 → 16 → 35 дней.</p><div class="row">' + (due.length ? '<button class="btn primary" type="button" id="go1">🃏 Карточки (' + Math.min(due.length, 20) + ')</button><button class="btn" type="button" id="go2">✍️ Тест по словам</button>' : (seen.length ? '<button class="btn" type="button" id="go3">Повторить случайные изученные слова</button>' : '<a class="btn primary" href="#/learn">Начать первый урок</a>')) + '</div></div><div id="rvb"></div>';
    if ($('#go1')) $('#go1').onclick = function () { Flashcards($('#rvb'), due.slice(0, 20), function () { route(); }); };
    if ($('#go2')) $('#go2').onclick = function () { var x = $('#rvb'); x.innerHTML = ''; var ws = due.slice(0, 12); if (ws.length < 4) ws = ws.concat(weightedWords(seen, 4)); ExSet(x, ws.slice(0, 12).map(function (w, i) { return i % 3 === 2 ? listenMC(w) : vocabMC(w, i % 2 ? 'ru2es' : 'es2ru'); }), { ctx: 'revision', onComplete: function (r, t) { x.insertAdjacentHTML('beforeend', '<div class="fb ' + (r / t >= .8 ? 'ok' : 'bad') + '"><div class="t">' + r + ' из ' + t + '</div><button class="btn sm" type="button" onclick="route()">Готово</button></div>'); } }); };
    if ($('#go3')) $('#go3').onclick = function () { Flashcards($('#rvb'), weightedWords(seen, 15), function () { route(); }); };
  } else if (tab === 'fav' || tab === 'hard') {
    var ws = WORDS.filter(function (w) { var x = S.words[w.es]; return x && x[tab]; });
    b.innerHTML = ws.length ? '<div class="row" style="margin-bottom:12px"><button class="btn primary" type="button" id="fc">🃏 Карточки</button><button class="btn" type="button" id="ft">✍️ Тест</button>' + (tab === 'hard' ? '<span class="small muted">Слово перестаёт быть «сложным», когда вы несколько раз подряд его вспомните.</span>' : '') + '</div><div id="fwb" class="grid gauto">' + ws.map(wordCard).join('') + '</div>' : '<div class="empty"><div class="e">' + (tab === 'fav' ? '★' : '🧱') + '</div>' + (tab === 'fav' ? 'Нет избранных слов. Нажимайте ★ на карточках слов.' : 'Сложных слов нет. Слово попадает сюда, если вы ошиблись в нём 2+ раза.') + '</div>';
    if (ws.length) { $('#fc').onclick = function () { var x = $('#fwb'); x.className = ''; Flashcards(x, shuffle(ws).slice(0, 25), function () { route(); }); }; $('#ft').onclick = function () { if (ws.length < 2) { toast('Нужно хотя бы 2 слова'); return; } var x = $('#fwb'); x.className = ''; x.innerHTML = ''; ExSet(x, shuffle(ws).slice(0, 12).map(function (w, i) { return vocabMC(w, i % 2 ? 'ru2es' : 'es2ru'); }), { ctx: 'revision' }); }; }
  } else if (tab === 'mistakes') {
    var ms = S.mistakes.filter(function (m) { return !m.fixed && m.ex; }), seenQ = {}, uniq = [];
    ms.forEach(function (m) { var k = m.q + '|' + m.correct; if (!seenQ[k]) { seenQ[k] = 1; uniq.push(m); } });
    b.innerHTML = '<div class="card"><h3>Работа над ошибками</h3><p class="small muted">Задания, в которых вы ошиблись. Выполните их снова — правильно решённые задания уберутся из списка. Неисправленных: <b>' + uniq.length + '</b>.</p>' + (uniq.length ? '<button class="btn primary" type="button" id="mg">Исправить ошибки (' + Math.min(uniq.length, 12) + ')</button>' : '') + '</div><div id="mb"></div>' + (uniq.length ? '' : '<div class="empty"><div class="e">🎉</div>Нет неисправленных ошибок!</div>');
    if ($('#mg')) $('#mg').onclick = function () {
      var x = $('#mb'), list = uniq.slice(0, 12); x.innerHTML = '';
      list.forEach(function (m, i) { var ex = Object.assign({}, m.ex); if (ex.t === 'mc' && ex.o && !ex.audio) { var right = ex.o[ex.a], o = shuffle(ex.o); ex.o = o; ex.a = o.indexOf(right); } var c = Ex(ex, { num: i + 1, ctx: 'revision', onAnswer: function (r) { if (r.ok) S.mistakes.forEach(function (mm) { if (mm.q === m.q && mm.correct === m.correct) mm.fixed = true; }); save(); } }); x.appendChild(c.el); });
    };
  } else if (tab === 'review') {
    var ls = LESSONS.filter(function (l) { return S.lessons[l.id] && Object.keys(S.lessons[l.id].sec).length; });
    b.innerHTML = ls.length ? '<p class="muted">Пройденные уроки: откройте грамматику, перечитайте текст или пройдите практику ещё раз. Темы с результатом ниже 80% отмечены.</p><div class="grid gauto">' + ls.map(function (l) { var weak = l.gr.filter(function (g) { return !S.grammar[g.id] || S.grammar[g.id].best < 80; }); return '<div class="lcard" style="cursor:default"><div class="em">' + l.icon + '</div><div style="flex:1"><div class="small muted">' + levelInfo(l.lv).code + '</div><h3>' + esc(l.title) + '</h3>' + (weak.length ? '<div class="small" style="color:var(--bad)">Повторить: ' + weak.map(function (g) { return esc(g.title); }).join(', ') + '</div>' : '<div class="small" style="color:var(--ok)">Грамматика освоена</div>') + '<div class="row" style="margin-top:8px"><a class="btn sm" href="#/lesson/' + l.id + '/grammar">🧩</a><a class="btn sm" href="#/lesson/' + l.id + '/read">📖</a><a class="btn sm" href="#/lesson/' + l.id + '/listen">🎧</a><a class="btn sm primary" href="#/lesson/' + l.id + '/practice">✍️ Практика</a></div></div></div>'; }).join('') + '</div>' : '<div class="empty"><div class="e">📚</div>Здесь появятся пройденные уроки.</div>';
  }
};

/* ---------- Инициализация ---------- */
function applyTheme() { document.documentElement.setAttribute('data-theme', S.theme || 'light'); }
function toggleTheme() { S.theme = S.theme === 'dark' ? 'light' : 'dark'; applyTheme(); save(); }
$('#themeBtn').onclick = toggleTheme; $('#themeBtn2').onclick = toggleTheme;
$('#menuBtn').onclick = function () { $('#sidebar').classList.add('open'); $('#overlay').classList.add('show'); };
$('#overlay').onclick = function () { $('#sidebar').classList.remove('open'); $('#overlay').classList.remove('show'); };
applyTheme();
/* Сохранение при закрытии/сворачивании вкладки */
window.addEventListener('pagehide', save);
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') save(); });
/* Просим браузер не удалять данные курса */
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }
/* При повторном открытии без адреса — возвращаемся туда, где остановились */
if (!location.hash && S.lastRoute && S.lastRoute !== '#/dashboard' && S.lastActive) { history.replaceState(null, '', S.lastRoute); }
save(); route();
