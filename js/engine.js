/* ============================================================
   ¡Hablemos! — движок: состояние, аудио, микрофон, упражнения
   Vanilla JS, без внешних библиотек. Работает офлайн.
   ============================================================ */
'use strict';
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function pick(a, n) { return shuffle(a).slice(0, n); }
function today() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function fmtDate(ts) { if (!ts) return '—'; var d = new Date(ts); return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) + ', ' + d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }); }
function pct(a, b) { return b ? Math.round(a * 100 / b) : 0; }
var DAY = 864e5;

/* ---------- Индексы данных ---------- */
var COURSE = window.COURSE, LESSONS = COURSE.lessons, LEVELS = COURSE.levels;
var lessonById = {}, TOPICS = [], topicById = {}, WORDS = [], wordByEs = {};
LESSONS.forEach(function (l, i) {
  l.idx = i; lessonById[l.id] = l;
  l.gr.forEach(function (g) { g.lesson = l.id; g.lv = l.lv; TOPICS.push(g); topicById[g.id] = g; g.drill.forEach(function (e) { e.topic = g.id; e.lesson = l.id; }); });
  l.ex.forEach(function (e) { if (!e.topic) e.topic = l.gr[l.gr.length - 1].id; e.lesson = l.id; });
  if (l.read) { l.read.q.forEach(function (e) { e.lesson = l.id; }); l.read.find.forEach(function (e) { e.lesson = l.id; }); }
  l.vocab.forEach(function (v) { var w = { es: v[0], ru: v[1], pr: v[2], exEs: v[3], exRu: v[4], em: v[5] || '📘', lesson: l.id, lv: l.lv }; WORDS.push(w); wordByEs[w.es] = w; });
});
function lessonsOfLevel(n) { return LESSONS.filter(function (l) { return l.lv === n; }); }
function levelInfo(n) { return LEVELS[n] || { code: 'FINAL', title: 'Итоговый экзамен', color: '#9b51e0', icon: '🏁' }; }

/* ---------- Состояние и сохранение ---------- */
var KEY = 'espanol_course_v1';
function defState() {
  return { v: 1, created: Date.now(), lastActive: null, lastLesson: null, lastSec: null, theme: document.documentElement.getAttribute('data-theme') || 'light', rate: 0.9, voice: '', unlocked: 0, level: 0, lessons: {}, grammar: {}, words: {}, exams: {}, mistakes: [], stats: { answered: 0, correct: 0, days: {}, speak: 0 }, finalPassed: false };
}
function loadState() {
  try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v) { var d = defState(); for (var k in s) d[k] = s[k]; d.stats = Object.assign(defState().stats, s.stats || {}); return d; } } catch (e) { }
  return defState();
}
var S = loadState();
var storageOK = true;
function save() {
  S.lastActive = Date.now(); S.stats.days[today()] = (S.stats.days[today()] || 0) + 0;
  if (!S.stats.days[today()]) S.stats.days[today()] = 1;
  try { localStorage.setItem(KEY, JSON.stringify(S)); storageOK = true; } catch (e) { if (storageOK) toast('⚠️ Браузер не разрешает сохранять данные. Прогресс может потеряться.'); storageOK = false; }
}
function LSt(id) { return S.lessons[id] || (S.lessons[id] = { sec: {}, score: null, done: false, date: null }); }
function markSec(id, sec) { var st = LSt(id); if (!st.sec[sec]) { st.sec[sec] = true; save(); } }
function lessonDone(id) { return !!(S.lessons[id] && S.lessons[id].done); }
function lessonUnlocked(l) { return l.lv <= S.unlocked; }

/* ---------- Интервальное повторение (Spaced Repetition) ---------- */
var INTERVALS = [0, 1, 3, 7, 16, 35];
function W(es) { return S.words[es] || (S.words[es] = { box: 0, due: 0, ok: 0, bad: 0, lapses: 0, fav: false, hard: false, seen: false }); }
function introduce(words) { var ch = false; words.forEach(function (w) { var x = W(w.es); if (!x.seen) { x.seen = true; x.due = Date.now(); ch = true; } }); if (ch) save(); }
function gradeWord(es, q) {
  var x = W(es); x.seen = true;
  if (q === 0) { x.box = 0; x.bad++; x.lapses++; if (x.lapses >= 2) x.hard = true; x.due = Date.now() + 5 * 60 * 1000; }
  else if (q === 1) { x.ok++; x.box = Math.max(1, x.box); x.due = Date.now() + DAY; }
  else { x.ok++; x.box = Math.min(5, x.box + 1); x.due = Date.now() + DAY * INTERVALS[x.box]; if (x.hard && x.box >= 3 && x.ok >= x.bad * 2) x.hard = false; }
  save();
}
function learnedWords() { return WORDS.filter(function (w) { var x = S.words[w.es]; return x && x.box >= 2; }); }
function seenWords() { return WORDS.filter(function (w) { var x = S.words[w.es]; return x && x.seen; }); }
function dueWords() {
  var now = Date.now();
  return seenWords().filter(function (w) { return S.words[w.es].due <= now; }).sort(function (a, b) { var A = S.words[a.es], B = S.words[b.es]; return (B.hard - A.hard) || (B.lapses - A.lapses) || (A.due - B.due); });
}
/* слова, которые часто забываются, выбираются чаще */
function weightedWords(pool, n) {
  var arr = []; pool.forEach(function (w) { var x = S.words[w.es]; var k = 1 + (x ? x.lapses * 2 + (x.hard ? 3 : 0) + (x.box < 2 ? 1 : 0) : 0); for (var i = 0; i < k; i++) arr.push(w); });
  var res = [], used = {}; arr = shuffle(arr);
  for (var i = 0; i < arr.length && res.length < n; i++) if (!used[arr[i].es]) { used[arr[i].es] = 1; res.push(arr[i]); }
  return res;
}

/* ---------- Журнал ошибок ---------- */
function logMistake(ex, r, ctx) {
  var q = ex.q || ex.ru || ex.a && ex.a[0] || '';
  if (ex.t === 'mc' && ex.audio) q = '🔊 ' + ex.audio;
  S.mistakes.unshift({ d: Date.now(), type: ex.t, q: String(q).slice(0, 200), given: String(r.given == null ? '' : r.given).slice(0, 200), correct: String(r.correct || '').slice(0, 200), exp: ex.e || '', topic: ex.topic || '', lesson: ex.lesson || '', word: ex.word || '', ctx: ctx || '', ex: ex.t === 'match' ? null : ex, fixed: false });
  if (S.mistakes.length > 400) S.mistakes.length = 400;
}
function countAnswer(ok) { S.stats.answered++; if (ok) S.stats.correct++; }

/* ---------- Мелкие UI-утилиты ---------- */
var toastTimer;
function toast(msg) { var t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); } t.textContent = msg; t.style.display = 'block'; clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.style.display = 'none'; }, 3200); }
function modal(html, buttons) {
  var bg = document.createElement('div'); bg.className = 'modal-bg';
  bg.innerHTML = '<div class="modal">' + html + '<div class="row" style="justify-content:flex-end;margin-top:16px">' + buttons.map(function (b, i) { return '<button class="btn ' + (b.cls || '') + '" data-i="' + i + '" type="button">' + b.text + '</button>'; }).join('') + '</div></div>';
  document.body.appendChild(bg);
  bg.addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) { var fn = buttons[+b.dataset.i].fn; bg.remove(); if (fn) fn(); } else if (e.target === bg) bg.remove(); });
  return bg;
}
function confirmBox(text, onYes, yesText) { modal('<h3>Подтвердите</h3><p>' + text + '</p>', [{ text: 'Отмена' }, { text: yesText || 'Да', cls: 'primary', fn: onYes }]); }
function progressBar(p, cls) { return '<div class="progress ' + (cls || '') + '"><i style="width:' + Math.max(0, Math.min(100, p)) + '%"></i></div>'; }
function levelPill(n) { var L = levelInfo(n); return '<span class="level-pill" style="background:' + L.color + '">' + L.icon + ' ' + L.code + '</span>'; }

/* ---------- Озвучка: Speech Synthesis ---------- */
var TTS = {
  ok: 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined',
  voices: [], es: [], ready: false,
  init: function () {
    if (!this.ok) return;
    var self = this;
    function load() { self.voices = speechSynthesis.getVoices() || []; self.es = self.voices.filter(function (v) { return /^es([-_]|$)/i.test(v.lang); }); self.ready = true; document.dispatchEvent(new Event('voices')); }
    load(); if (speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', load); else speechSynthesis.onvoiceschanged = load;
  },
  hasSpanish: function () { return this.ok && this.es.length > 0; },
  voice: function (alt) {
    if (!this.es.length) return null;
    var chosen = this.es.filter(function (v) { return v.voiceURI === S.voice; })[0];
    var spain = this.es.filter(function (v) { return /es[-_]ES/i.test(v.lang); });
    var main = chosen || spain[0] || this.es[0];
    if (!alt) return main;
    var others = this.es.filter(function (v) { return v !== main; });
    var sameRegion = others.filter(function (v) { return v.lang === main.lang; });
    return sameRegion[0] || others[0] || main;
  },
  stop: function () { if (this.ok) speechSynthesis.cancel(); this.queue = []; },
  /* items: [{text, alt, onstart}] */
  play: function (items, opts) {
    opts = opts || {};
    if (!this.ok) { toast('🔇 Ваш браузер не поддерживает озвучку. Читайте текст.'); if (opts.onend) opts.onend(); return; }
    if (!this.es.length) { this.voices = speechSynthesis.getVoices() || []; this.es = this.voices.filter(function (v) { return /^es([-_]|$)/i.test(v.lang); }); }
    if (!this.es.length) toast('⚠️ Испанский голос не найден в системе — звучание может быть неправильным. См. Listening → настройки.');
    speechSynthesis.cancel();
    var self = this, rate = opts.rate || S.rate || 0.9, list = typeof items === 'string' ? [{ text: items }] : items;
    var i = 0; self.playing = true;
    function next() {
      if (i >= list.length) { self.playing = false; if (opts.onend) opts.onend(); return; }
      var it = list[i++]; var u = new SpeechSynthesisUtterance(it.text);
      var v = self.voice(it.alt); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'es-ES';
      u.rate = rate; u.pitch = it.alt && self.es.length < 2 ? 0.8 : 1;
      u.onstart = function () { if (it.onstart) it.onstart(); };
      u.onend = function () { if (it.onfinish) it.onfinish(); setTimeout(next, it.pause || 250); };
      u.onerror = function () { setTimeout(next, 50); };
      speechSynthesis.speak(u);
    }
    next();
  }
};
TTS.init();
function say(text, rate) { TTS.play([{ text: text }], { rate: rate }); }
function splitSentences(t) { return (t.match(/[^.!?…]+[.!?…]*["»]?\s*/g) || [t]).map(function (s) { return s.trim(); }).filter(Boolean); }
function spk(text) { return '<button class="speak-btn" type="button" title="Прослушать" data-say="' + esc(text) + '">🔊</button>'; }
document.addEventListener('click', function (e) { var b = e.target.closest('[data-say]'); if (b) { e.preventDefault(); say(b.getAttribute('data-say')); } });

/* ---------- Микрофон: Web Speech API ---------- */
var SRClass = window.SpeechRecognition || window.webkitSpeechRecognition || null;
var MIC = {
  ok: !!SRClass,
  isFile: location.protocol === 'file:',
  current: null,
  start: function (onText, onState) {
    if (!SRClass) { toast('🎙️ Распознавание речи не поддерживается этим браузером. Введите ответ вручную.'); return; }
    if (this.current) { try { this.current.stop(); } catch (e) { } this.current = null; onState('idle'); return; }
    var r = new SRClass(); r.lang = 'es-ES'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
    var self = this, finalText = '';
    r.onresult = function (ev) { var txt = ''; for (var i = 0; i < ev.results.length; i++) txt += ev.results[i][0].transcript; finalText = txt; onText(txt, false); };
    r.onerror = function (ev) {
      var m = { 'not-allowed': 'Доступ к микрофону запрещён. Разрешите микрофон в настройках браузера (при открытии через file:// некоторые браузеры его блокируют) — или введите ответ вручную.', 'service-not-allowed': 'Браузер запретил сервис распознавания. Введите ответ вручную.', 'network': 'Распознаванию речи нужен интернет (Chrome отправляет звук на сервер Google). Без сети введите ответ вручную.', 'no-speech': 'Речь не услышана. Попробуйте ещё раз ближе к микрофону.', 'audio-capture': 'Микрофон не найден.', 'language-not-supported': 'Испанский язык не поддерживается распознаванием в этом браузере.' }[ev.error] || ('Ошибка распознавания: ' + ev.error);
      toast('🎙️ ' + m);
    };
    r.onend = function () { self.current = null; onState('idle'); if (finalText) onText(finalText, true); };
    try { r.start(); this.current = r; onState('rec'); S.stats.speak++; } catch (e) { toast('🎙️ Не удалось запустить микрофон: ' + e.message); onState('idle'); }
  }
};

/* ---------- Сравнение ответов ---------- */
function normA(s) { return String(s == null ? '' : s).toLowerCase().replace(/[¿?¡!.,;:«»"“”()…]/g, ' ').replace(/[—–]/g, ' ').replace(/\s+/g, ' ').trim(); }
function deacc(s) { return s.replace(/ñ/g, '\u0001').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\u0001/g, 'ñ'); }
var PRON_RE = /^(yo|tú|tu|él|el|ella|usted|nosotros|nosotras|vosotros|vosotras|ellos|ellas|ustedes) /;
function compareAns(given, answers) {
  var g = normA(given); if (!g) return { ok: false };
  var A = answers.map(normA);
  for (var i = 0; i < A.length; i++) if (A[i] === g) return { ok: true };
  var g2 = g.replace(PRON_RE, '');
  for (i = 0; i < A.length; i++) if (A[i].replace(PRON_RE, '') === g2 && g2.split(' ').length > 1) return { ok: true };
  for (i = 0; i < A.length; i++) if (deacc(A[i]) === deacc(g) || deacc(A[i].replace(PRON_RE, '')) === deacc(g2)) return { ok: true, note: 'Засчитано, но проверьте знаки ударения/тильду: «' + answers[i] + '». В испанском они меняют смысл (hablo — говорю, habló — он сказал).' };
  return { ok: false };
}

/* ---------- Проверка грамматики в свободных ответах ---------- */
var GRAM_RULES = [
  [/[а-яё]{3,}/i, 'Ответ должен быть на испанском языке (найдены русские слова).'],
  [/\byo (es|eres|son|somos)\b/, 'С «yo» глагол ser имеет форму «soy».'],
  [/\b(tú|tu) (es|soy|son)\b/, 'С «tú» глагол ser имеет форму «eres».'],
  [/\b(soy|eres|es|somos|son) (cansad|enferm|nervios|content|trist|ocupad|enfadad|resfriad)\w*/, 'Временные состояния (устал, болен, грустный) выражаются через estar: estoy cansado.'],
  [/\b(estoy|estás|estas|está|estamos|están|estan) (médic|medic|profesor|ingenier|estudiante|abogad|programador|camarer|enfermer|diseñador)/, 'Профессия выражается через ser: soy médico.'],
  [/\b(soy|eres|es|somos|son) (\d+|veinte|treinta|cuarenta|cincuenta|sesenta|dieci\w+|veinti\w+) años/, 'Возраст выражается через tener: tengo 30 años.'],
  [/\bsoy en\b/, 'Местонахождение — через estar: estoy en…'],
  [/\b(yo|tú|tu|él|ella|nosotros) gust\w*/, 'Gustar строится как «мне нравится»: me gusta, te gusta, le gusta.'],
  [/\b(me|te|le|nos|os|les) gusta (los|las|mis|tus|sus) /, 'Если нравится множественное число — gustan: me gustan los perros.'],
  [/\b(me|te|le|nos|os|les) encanta (los|las|mis|tus|sus) /, 'Если обожаете множественное — encantan.'],
  [/\b(es|está|esta) calor\b|^(es|está) frío/, 'Погода выражается через hacer: hace calor, hace frío.'],
  [/\bla (problema|día|mapa|idioma|tema|programa|sistema)\b/, 'Это слово мужского рода: el problema, el día, el idioma.'],
  [/\bel (mano|foto|moto)\b/, 'Это слово женского рода: la mano, la foto, la moto.'],
  [/\bmás (bueno|buena|buenos|buenas)\b/, 'Сравнение bueno → mejor (а не «más bueno»).'],
  [/\bmás (malo|mala|malos|malas)\b/, 'Сравнение malo → peor.'],
  [/\bhay (el|la|los|las|mi|tu|su) /, 'После hay не ставят el/la: hay un/una… Для известного предмета — está.'],
  [/\ba el\b/, 'a + el = al (voy al cine).'],
  [/\bde el\b/, 'de + el = del.'],
  [/\b(hacido|escribido|decido|ponido|volvido|abrido|rompido|morido|vido)\b/, 'Неправильное причастие: hecho, escrito, dicho, puesto, vuelto, abierto, roto, muerto, visto.'],
  [/(?<!(pregunt\w*|sé|se|sabe|sabía|saber|idea de|ver) )\bsi \w+(ré|rás|rá|remos|réis|rán)\b/, 'После «si» (если) не используется Futuro: si llueve…, а не «si lloverá».'],
  [/(?<!(pregunt\w*|sé|se|sabe|sabía|saber|idea de|ver) )\bsi (tendría|sería|podría|haría|habría|querría|diría|sabría|pondría|saldría|vendría|iría|\w+aría|\w+iría)(s|mos|is|n)?\b/, 'После «si» (если) не используется Condicional: si tuviera…, а не «si tendría».'],
  [/\b(cuando|en cuanto) \w+(ré|rás|rá|remos|rán)\b/, 'После cuando о будущем — subjuntivo: cuando llegue, а не «cuando llegaré».'],
  [/\b(quiero|quieres|quiere|espero|esperamos|necesito|ojalá|ojala) que (\w+ )?(vienes|tienes|haces|vas|eres|estás|puedes|sabes|dices|viene|tiene|hace|va|es|está|puede)\b/, 'После quiero que / espero que / ojalá — subjuntivo: quiero que vengas.'],
  [/\bno (creo|pienso) que (\w+ )?(es|está|tiene|hay|puede|va|son|están)\b/, 'После «no creo que» — subjuntivo: no creo que sea…'],
  [/(?<!no )\b(creo|pienso) que (\w+ )?(sea|esté|tenga|haya|pueda|vaya)\b/, 'После утвердительного «creo que» — индикатив: creo que es…'],
  [/\bes (importante|necesario|mejor|normal|una pena) que (\w+ )?(es|está|tienes|tiene|hay|puedes|vas|haces|duermes|estudias|hablas)\b/, 'После «es importante que» — subjuntivo.'],
  [/\b(sabo|cabo|hací|hació|hizó|tuví|estuví|teneré|tenería|poneré|haceré|deciré|poderé|saliré|veniré|quereré|sabré́)\b/, 'Неправильная форма глагола — проверьте таблицы спряжения.'],
  [/\b(puedemos|quieremos|duermimos|vuelvemos|piensamos|empiezamos)\b/, 'У nosotros гласная корня не меняется: podemos, queremos, dormimos.'],
  [/\bcon (ti|mí)\b/, 'con + ti = contigo, con + mí = conmigo.'],
  [/\btengo de\b/, 'Необходимость: tener que + инфинитив.'],
  [/\b(voy|vas|va|vamos|vais|van) (?!a\b|al\b|en\b|de\b|con\b|bien\b|mal\b|para\b|por\b|muy\b|mejor\b|peor\b|todo\b|allí\b|aquí\b|ahora\b)\w+(ar|er|ir)\b/, 'Будущее с ir: ir A + инфинитив (voy a comprar).'],
  [/\bmuy \w+ísim[oa]s?\b/, '-ísimo уже значит «очень» — muy не нужно.'],
  [/\b(nunca|nadie|nada) no\b/, 'Если nunca/nadie/nada стоит перед глаголом, «no» не нужно.'],
  [/\btambién no\b/, '«Тоже не» = tampoco.'],
  [/\bayer (he|has|ha|hemos|habéis|han) \w*(ado|ido|to|cho)\b/, 'С «ayer» (законченный период) в Испании используется Indefinido: ayer fui…'],
  [/\bme llamo es\b/, '«Me llamo» уже значит «меня зовут» — es не нужно.'],
  [/\bllevo \w+ (años|meses|días|semanas) que\b/, 'llevar + время + gerundio: llevo dos años estudiando.']
];
var WB = '(?:(?<![a-z0-9áéíóúñü])(?=[a-z0-9áéíóúñü])|(?<=[a-z0-9áéíóúñü])(?![a-z0-9áéíóúñü]))';
GRAM_RULES = GRAM_RULES.map(function (r) { return [new RegExp(r[0].source.replace(/\\b/g, WB).replace(/\\w/g, '[a-z0-9áéíóúñü]'), r[0].flags), r[1]]; });
function grammarCheck(text) {
  var t = ' ' + String(text).toLowerCase().replace(/[¿?¡!.,;:«»"“”()]/g, ' ').replace(/\s+/g, ' ') + ' ';
  var issues = []; GRAM_RULES.forEach(function (r) { if (r[0].test(t.trim()) && issues.indexOf(r[1]) < 0) issues.push(r[1]); });
  return issues;
}
function wordsOf(t) { return normA(t).split(' ').filter(Boolean); }
var STOP = { el: 1, la: 1, los: 1, las: 1, un: 1, una: 1, de: 1, y: 1, a: 1, en: 1, que: 1, es: 1, me: 1, mi: 1, por: 1, con: 1, no: 1, se: 1, lo: 1, al: 1, del: 1, o: 1 };
function keyGroups(k) { return String(k || '').split(';').map(function (g) { return g.split('|').map(function (x) { return normA(x); }).filter(Boolean); }).filter(function (g) { return g.length; }); }
function groupHit(text, g) {
  var t = normA(text), ws = t.split(' '), td = ' ' + deacc(t) + ' ';
  return g.some(function (alt) {
    if (alt.charAt(0) === '-') { var suf = alt.slice(1); return ws.some(function (w) { return w.length > suf.length + 1 && w.slice(-suf.length) === suf; }); }
    return td.indexOf(' ' + deacc(alt) + ' ') >= 0;
  });
}
var MINW = { answer: 2, reply: 2, repeat: 2, build: 2, describe: 8, about: 8, role: 2 };
/* Оценка свободного ответа: 4 критерия по 0..1 */
function evalSpeech(task, text, keys, models) {
  var words = wordsOf(text), issues = grammarCheck(text), tips = [];
  var groups = keyGroups(keys != null ? keys : task.k), hits = groups.filter(function (g) { return groupHit(text, g); }).length;
  var relevance = groups.length ? hits / groups.length : (words.length ? 1 : 0);
  var minw = MINW[task.t] || 2, len = words.length;
  var grammar = Math.max(0, 1 - issues.length * 0.34);
  if (/[а-яё]/i.test(text)) grammar = Math.min(grammar, 0.3);
  // словарь: разнообразие и пересечение с образцом
  var mw = {}; (models || task.m || []).forEach(function (m) { wordsOf(m).forEach(function (w) { if (!STOP[w]) mw[deacc(w)] = 1; }); });
  var content = words.filter(function (w) { return !STOP[w]; }), uniq = {}; content.forEach(function (w) { uniq[w] = 1; });
  var overlap = content.filter(function (w) { return mw[deacc(w)]; }).length;
  var variety = content.length ? Object.keys(uniq).length / content.length : 0;
  var vocab = len === 0 ? 0 : Math.min(1, 0.45 + Math.min(0.35, overlap * 0.12) + (variety > 0.7 ? 0.2 : variety * 0.2) + (len >= minw * 1.5 ? 0.1 : 0));
  var structure = len === 0 ? 0 : Math.min(1, (len >= minw ? 0.6 : 0.6 * len / minw) + (relevance > 0 ? 0.25 : 0) + (issues.length === 0 ? 0.15 : 0));
  if (task.t === 'repeat' || task.t === 'build') {
    var target = deacc(normA(task.m[0])), got = deacc(normA(text));
    var tw = target.split(' '), gw = got.split(' '), same = tw.filter(function (w, i) { return gw[i] === w; }).length;
    structure = tw.length ? same / tw.length : 0;
    if (task.t === 'build' && structure < 1) tips.push('Сравните порядок слов с образцом.');
  }
  if (len < minw) tips.push('Ответ слишком короткий — постарайтесь сказать минимум ' + minw + ' слов(а).');
  if (relevance < 1 && groups.length) tips.push('Ответ не полностью соответствует заданию. Ключевые элементы: ' + groups.filter(function (g) { return !groupHit(text, g); }).map(function (g) { return '«' + g[0] + '»'; }).join(', ') + '.');
  var total = (grammar + structure + vocab + relevance) / 4;
  return { grammar: grammar, structure: structure, vocab: vocab, relevance: relevance, total: total, issues: issues, tips: tips, len: len };
}
function scoreTxt(x) { var p = Math.round(x * 100); return '<span style="color:' + (p >= 75 ? 'var(--ok)' : p >= 50 ? '#d98a00' : 'var(--bad)') + '">' + p + '%</span>'; }
function evalHtml(r, models, usedMic) {
  var h = '<div class="eval"><div class="c"><b>Грамматика</b>' + scoreTxt(r.grammar) + '</div><div class="c"><b>Построение</b>' + scoreTxt(r.structure) + '</div><div class="c"><b>Лексика</b>' + scoreTxt(r.vocab) + '</div><div class="c"><b>Соответствие</b>' + scoreTxt(r.relevance) + '</div></div>';
  var all = r.issues.concat(r.tips);
  h += '<div class="fb ' + (r.total >= 0.6 ? 'ok' : 'bad') + '"><div class="t">' + (r.total >= 0.85 ? '🌟 Отлично!' : r.total >= 0.6 ? '✅ Хорошо' : '🔧 Нужно доработать') + ' — ' + Math.round(r.total * 100) + '%</div>';
  if (all.length) h += '<ul class="issues">' + all.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; else h += '<div>Ошибок по нашим правилам не найдено.</div>';
  if (models && models.length) h += '<div style="margin-top:6px"><b>Образец ответа:</b> ' + models.map(function (m) { return esc(m) + ' ' + spk(m); }).join(' <span class="muted">или</span> ') + '</div>';
  if (usedMic) h += '<div class="small muted" style="margin-top:6px">ℹ️ Оценивается распознанный текст, а не произношение. Распознавание может ошибаться, особенно с акцентом — если текст распознан неверно, исправьте его вручную и проверьте снова.</div>';
  return h + '</div>';
}
/* Оценка письменной работы */
function evalWriting(task, text) {
  var words = wordsOf(text), issues = grammarCheck(text), tips = [];
  var lenScore = Math.min(1, words.length / task.min);
  var groups = task.keys.map(function (k) { return keyGroups(k)[0]; });
  var hits = groups.filter(function (g) { return groupHit(text, g); }).length;
  var cover = hits / groups.length;
  var conns = ['además', 'sin embargo', 'por eso', 'aunque', 'por un lado', 'por otro', 'en conclusión', 'en resumen', 'porque', 'como', 'así que', 'también', 'pero', 'en cambio', 'por lo tanto', 'luego', 'después', 'finalmente', 'primero'].filter(function (c) { return (' ' + normA(text) + ' ').indexOf(' ' + c + ' ') >= 0; });
  var coh = Math.min(1, conns.length / 4);
  var grammar = Math.max(0, 1 - issues.length * 0.2);
  if (words.length < task.min) tips.push('Объём: ' + words.length + ' слов. Нужно минимум ' + task.min + '.');
  if (cover < 1) tips.push('Не все требуемые элементы использованы (времена/структура задания).');
  if (conns.length < 4) tips.push('Используйте больше связующих слов (además, sin embargo, por eso, en conclusión…). Найдено: ' + (conns.join(', ') || 'нет') + '.');
  return { total: (lenScore + cover + coh + grammar) / 4, len: lenScore, cover: cover, coh: coh, grammar: grammar, issues: issues, tips: tips, words: words.length, conns: conns };
}

/* ---------- Генераторы упражнений ---------- */
function stripArt(es) { return es.replace(/^(el|la|los|las|un|una)\s+/i, '').trim(); }
function distractors(w, field, n, pool) {
  pool = (pool || WORDS).filter(function (x) { return x[field] !== w[field] && x.lv <= Math.max(w.lv, 0) + 1; });
  var same = pool.filter(function (x) { return x.lesson === w.lesson; }), other = pool.filter(function (x) { return x.lesson !== w.lesson; });
  var res = pick(same, n); if (res.length < n) res = res.concat(pick(other, n - res.length));
  return res.map(function (x) { return x[field]; });
}
function vocabMC(w, dir) {
  var right = dir === 'es2ru' ? w.ru : w.es, field = dir === 'es2ru' ? 'ru' : 'es';
  var o = shuffle([right].concat(distractors(w, field, 3)));
  return { t: 'mc', q: dir === 'es2ru' ? w.em + '  ' + w.es : w.em + '  ' + w.ru, sayQ: dir === 'es2ru' ? w.es : '', o: o, a: o.indexOf(right), e: w.es + ' — ' + w.ru + '. Пример: ' + w.exEs + ' (' + w.exRu + ')', word: w.es, lesson: w.lesson, kind: 'vocab' };
}
function listenMC(w) {
  var o = shuffle([w.ru].concat(distractors(w, 'ru', 3)));
  return { t: 'mc', audio: w.es, q: 'Прослушайте и выберите перевод', o: o, a: o.indexOf(w.ru), e: w.es + ' — ' + w.ru, word: w.es, lesson: w.lesson, kind: 'vocab' };
}
function clozeEx(w) {
  var core = stripArt(w.es);
  if (/[\/,…+]|\.\.\./.test(core) || core.split(' ').length > 2) return null;
  var re = new RegExp('(^|[^a-záéíóúñü])(' + core.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?=[^a-záéíóúñü]|$)', 'i');
  if (!re.test(w.exEs)) return null;
  var q = w.exEs.replace(re, '$1___');
  var others = shuffle(WORDS.filter(function (x) { return x.lv === w.lv && x.es !== w.es; })).map(function (x) { return stripArt(x.es); }).filter(function (c) { return !/[\/,…+]/.test(c) && c.split(' ').length <= 2 && c !== core; });
  var o = shuffle([core].concat(others.slice(0, 3)));
  return { t: 'fill', q: q + '  (' + w.exRu + ')', a: [core], o: o, e: w.es + ' — ' + w.ru, word: w.es, lesson: w.lesson, kind: 'vocab' };
}
function matchEx(ws) { return { t: 'match', pairs: ws.map(function (w) { return [w.es, w.ru]; }), words: ws.map(function (w) { return w.es; }), kind: 'vocab' }; }
function conjEx(topic) {
  if (!topic.conj || !topic.conj.length) return null;
  var c = topic.conj[Math.floor(Math.random() * topic.conj.length)], i = Math.floor(Math.random() * 6);
  return { t: 'conj', q: c.v + ' (' + c.ru + ') → ' + P6[i] + ' · ' + c.tn, a: [c.f[i]], e: c.v + ', ' + c.tn + ': ' + c.f.join(', '), topic: topic.id, lesson: topic.lesson };
}
function buildEx(w) {
  var s = w.exEs.replace(/^[—–-]/, '').trim(); if (/—/.test(s)) return null;
  var n = s.split(/\s+/).length; if (n < 3 || n > 9) return null;
  return { t: 'build', a: [s], ru: w.exRu, lesson: w.lesson, kind: 'vocab' };
}
function dictEx(text, tr, lesson) { return { t: 'dict', audio: text, a: [text], ru: tr, lesson: lesson, e: tr ? 'Перевод: ' + tr : '' }; }
function makePractice(l) {
  var ws = WORDS.filter(function (w) { return w.lesson === l.id; }), items = [];
  var es2ru = weightedWords(ws, 3), used = {}; es2ru.forEach(function (w) { used[w.es] = 1; items.push(vocabMC(w, 'es2ru')); });
  weightedWords(ws.filter(function (w) { return !used[w.es]; }), 2).forEach(function (w) { used[w.es] = 1; items.push(vocabMC(w, 'ru2es')); });
  items.push(matchEx(pick(ws, 5)));
  var lw = pick(ws.filter(function (w) { return !used[w.es]; }), 1)[0]; if (lw) items.push(listenMC(lw));
  var drills = []; l.gr.forEach(function (g) { drills = drills.concat(g.drill); });
  pick(drills, 3).forEach(function (d) { items.push(d); });
  l.gr.forEach(function (g) { var c = conjEx(g); if (c) items.push(c); });
  var b = null; shuffle(ws).some(function (w) { b = buildEx(w); return !!b; }); if (b) items.push(b);
  l.ex.forEach(function (e) { items.push(e); });
  return items;
}
/* банк заданий уровня для экзаменов и тестов */
function grammarPool(lv) { var p = []; LESSONS.forEach(function (l) { if (l.lv === lv || lv === 'all3' && l.lv <= 3) { l.gr.forEach(function (g) { p = p.concat(g.drill); }); p = p.concat(l.ex); } }); return p; }
function pickByTopic(pool, n) {
  var byT = {}; pool.forEach(function (e) { (byT[e.topic] = byT[e.topic] || []).push(e); });
  var keys = shuffle(Object.keys(byT)); keys.forEach(function (k) { byT[k] = shuffle(byT[k]); });
  var res = [], i = 0; while (res.length < n && keys.some(function (k) { return byT[k].length; })) { var k = keys[i++ % keys.length]; if (byT[k].length) res.push(byT[k].pop()); }
  return res;
}
function vocabExamItems(lvs, n) {
  var pool = WORDS.filter(function (w) { return lvs.indexOf(w.lv) >= 0; }), res = [], ws = weightedWords(pool, pool.length);
  var plan = []; for (var i = 0; i < n; i++) plan.push(i % 10 < 4 ? 'es2ru' : i % 10 < 7 ? 'ru2es' : 'cloze');
  var wi = 0;
  plan.forEach(function (kind) {
    while (wi < ws.length) {
      var w = ws[wi++], ex = kind === 'cloze' ? clozeEx(w) : vocabMC(w, kind);
      if (ex) { res.push(ex); break; }
    }
  });
  return shuffle(res);
}

/* ---------- Компонент упражнения ---------- */
var EX_TITLE = { mc: 'Выберите ответ', fill: 'Вставьте пропущенное', tr: 'Переведите на испанский', fix: 'Исправьте ошибку', build: 'Составьте предложение', match: 'Соедините пары', conj: 'Спряжение глагола', dict: 'Диктант: запишите услышанное' };
function accentBar() { return '<div class="accents">' + ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'].map(function (c) { return '<button type="button" tabindex="-1" data-ch="' + c + '">' + c + '</button>'; }).join('') + '</div>'; }
document.addEventListener('mousedown', function (e) { if (e.target.closest('.accents button')) e.preventDefault(); });
document.addEventListener('click', function (e) {
  var b = e.target.closest('.accents button'); if (!b) return;
  var box = b.closest('.ex, .speak-task, .card'); var inp = box && (box.querySelector('input:focus, textarea:focus') || box.querySelector('input[type=text], textarea'));
  if (!inp || inp.disabled) return;
  var s = inp.selectionStart != null ? inp.selectionStart : inp.value.length, en = inp.selectionEnd != null ? inp.selectionEnd : s;
  inp.value = inp.value.slice(0, s) + b.dataset.ch + inp.value.slice(en); inp.focus(); inp.selectionStart = inp.selectionEnd = s + 1;
  inp.dispatchEvent(new Event('input'));
});
function fbHtml(r, ex) {
  var h = '<div class="fb ' + (r.ok ? 'ok' : 'bad') + '"><div class="t">' + (r.ok ? (r.note ? '✅ Верно (с замечанием)' : '✅ Верно!') : '❌ Неверно') + '</div>';
  if (!r.ok && r.given !== '' && r.given != null) h += '<div>Ваш ответ: <b>' + esc(r.given) + '</b></div>';
  if (!r.ok || r.note) h += '<div>Правильный ответ: <b>' + esc(r.correct) + '</b> ' + (/[a-záéíóúñ]/i.test(r.correct) && !/[а-я]/i.test(r.correct) ? spk(r.correct) : '') + '</div>';
  if (r.note) h += '<div>' + esc(r.note) + '</div>';
  if (r.extra) h += '<div>' + esc(r.extra) + '</div>';
  if (ex.e) h += '<div>💡 ' + esc(ex.e) + '</div>';
  if (!r.ok && ex.topic && topicById[ex.topic]) h += '<div class="small">📘 Правило: <a href="#/grammar/' + ex.topic + '">' + esc(topicById[ex.topic].title) + '</a></div>';
  return h + '</div>';
}
/* opts: {mode:'learn'|'exam', num, onAnswer(r), onChange(given), initial, ctx} */
function Ex(ex, opts) {
  opts = opts || {}; var mode = opts.mode || 'learn';
  var el = document.createElement('div'); el.className = 'ex';
  var given = opts.initial != null ? opts.initial : null, answered = false, result = null, matchErrors = 0;
  var head = '<div class="qn">' + (opts.num ? '<span>№ ' + opts.num + '</span>' : '') + '<span>' + (ex.audio && ex.t === 'mc' ? 'Аудирование' : EX_TITLE[ex.t] || 'Задание') + '</span>' + (ex.topic && topicById[ex.topic] && mode === 'learn' ? '<span class="badge">' + esc(topicById[ex.topic].title) + '</span>' : '') + '</div>';
  var choices = null, correctIdx = [];
  if (ex.t === 'mc') { choices = ex.o; correctIdx = [ex.a]; }
  else if (ex.t === 'fill' && ex.o) { choices = ex.o; ex.o.forEach(function (o, i) { if (ex.a.some(function (a) { return normA(a) === normA(o); })) correctIdx.push(i); }); }
  var qhtml = '';
  if (ex.t === 'fill' || (ex.t === 'mc' && ex.q && ex.q.indexOf('___') >= 0)) qhtml = esc(ex.q).replace(/___/g, '<span class="blank"></span>');
  else if (ex.t === 'tr') qhtml = '🇷🇺 ' + esc(ex.ru);
  else if (ex.t === 'fix') qhtml = '<span style="color:var(--bad)">✗</span> ' + esc(ex.q);
  else if (ex.t === 'build') qhtml = '🇷🇺 ' + esc(ex.ru);
  else if (ex.t === 'dict') qhtml = '<button class="btn sm" type="button" data-play>🔊 Слушать</button> <button class="btn sm ghost" type="button" data-slow>🐢 Медленно</button>';
  else if (ex.t === 'match') qhtml = 'Нажмите испанское слово, затем его перевод.';
  else qhtml = esc(ex.q);
  if (ex.t === 'mc' && ex.audio) qhtml = '<button class="btn sm" type="button" data-play>🔊 Слушать</button> <button class="btn sm ghost" type="button" data-slow>🐢 Медленно</button> <span class="muted small">' + esc(ex.q) + '</span>';
  if (ex.t === 'mc' && ex.sayQ) qhtml += ' ' + spk(ex.sayQ);
  var body = '';
  if (choices) body = '<div class="opts">' + choices.map(function (o, i) { return '<button class="opt" type="button" data-i="' + i + '">' + esc(o) + '</button>'; }).join('') + '</div>';
  else if (ex.t === 'build') {
    var toks = ex.a[0].replace(/[¿?¡!.,]/g, '').split(/\s+/).filter(Boolean);
    body = '<div class="chips ans" data-ans></div><div class="chips" data-pool>' + shuffle(toks).map(function (t, i) { return '<button class="chip" type="button" data-t="' + esc(t) + '">' + esc(t) + '</button>'; }).join('') + '</div>' + (mode === 'learn' ? '<div class="row"><button class="btn sm ghost" type="button" data-reset>↺ Сбросить</button><button class="btn primary sm" type="button" data-check>Проверить</button></div>' : '');
  } else if (ex.t === 'match') {
    var L = ex.pairs.map(function (p, i) { return i; }), R = shuffle(L);
    body = '<div class="match"><div class="opts" style="grid-template-columns:1fr">' + L.map(function (i) { return '<button class="opt" type="button" data-l="' + i + '">' + esc(ex.pairs[i][0]) + ' </button>'; }).join('') + '</div><div class="opts" style="grid-template-columns:1fr">' + R.map(function (i) { return '<button class="opt" type="button" data-r="' + i + '">' + esc(ex.pairs[i][1]) + '</button>'; }).join('') + '</div></div>';
  } else {
    var pre = ex.t === 'fix' ? ex.q : (given || '');
    body = '<div class="inrow"><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + esc(given != null ? given : pre) + '" placeholder="' + (ex.t === 'conj' ? 'форма глагола' : 'Ваш ответ…') + '">' + (mode === 'learn' ? '<button class="btn primary" type="button" data-check>Проверить</button>' : '') + '</div>' + accentBar();
  }
  el.innerHTML = head + '<div class="q">' + qhtml + '</div>' + body + '<div data-fb></div>';
  function correctText() { if (choices) return choices[correctIdx[0]]; if (ex.t === 'match') return ex.pairs.map(function (p) { return p[0] + ' — ' + p[1]; }).join('; '); return ex.a[0]; }
  function grade() {
    var r;
    if (ex.t === 'match') r = { ok: matchErrors <= 1, given: matchErrors ? 'ошибок: ' + matchErrors : '', correct: correctText() };
    else if (choices) r = { ok: given != null && correctIdx.indexOf(+given) >= 0, given: given != null ? choices[given] : '', correct: correctText() };
    else if (ex.t === 'build') { var g = $$('[data-ans] .chip', el).map(function (c) { return c.dataset.t; }).join(' '); r = compareAns(g, ex.a); r.given = g; r.correct = ex.a[0]; }
    else { var v = $('input', el).value; r = compareAns(v, ex.a); r.given = v; r.correct = ex.a[0]; if (ex.t === 'fix' && normA(v) === normA(ex.q)) r.ok = false; }
    return r;
  }
  function finish() {
    if (answered) return; answered = true; result = grade();
    $('[data-fb]', el).innerHTML = fbHtml(result, ex);
    if (choices) $$('.opt', el).forEach(function (b, i) { b.disabled = true; if (correctIdx.indexOf(i) >= 0) b.classList.add('right'); else if (+given === i) b.classList.add('wrong'); });
    $$('input, [data-check], .chip, [data-reset]', el).forEach(function (x) { x.disabled = true; });
    countAnswer(result.ok);
    if (ex.word) gradeWord(ex.word, result.ok ? 2 : 0);
    if (ex.t === 'match') ex.words.forEach(function (w) { W(w).seen = true; });
    if (!result.ok) logMistake(ex, result, opts.ctx);
    save();
    if (opts.onAnswer) opts.onAnswer(result);
  }
  el.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest('[data-play]')) { say(ex.audio); return; }
    if (t.closest('[data-slow]')) { say(ex.audio, 0.6); return; }
    var o = t.closest('.opt[data-i]');
    if (o && choices && !answered) {
      given = +o.dataset.i;
      if (mode === 'exam') { $$('.opt', el).forEach(function (b) { b.classList.remove('sel'); }); o.classList.add('sel'); if (opts.onChange) opts.onChange(given); }
      else finish();
      return;
    }
    var ch = t.closest('.chip');
    if (ch && !answered) {
      var ans = $('[data-ans]', el), pool = $('[data-pool]', el);
      (ch.parentNode === pool ? ans : pool).appendChild(ch);
      if (mode === 'exam' && opts.onChange) opts.onChange($$('[data-ans] .chip', el).map(function (c) { return c.dataset.t; }).join(' '));
      return;
    }
    if (t.closest('[data-reset]')) { $$('[data-ans] .chip', el).forEach(function (c) { $('[data-pool]', el).appendChild(c); }); return; }
    if (t.closest('[data-check]')) {
      if (ex.t === 'build' && !$$('[data-ans] .chip', el).length) { toast('Сначала составьте предложение'); return; }
      if (ex.t !== 'build' && !normA($('input', el).value)) { toast('Введите ответ'); return; }
      finish(); return;
    }
    // match
    if (ex.t === 'match' && !answered) {
      var lb = t.closest('[data-l]'), rb = t.closest('[data-r]');
      if (lb && !lb.classList.contains('done')) { $$('[data-l]', el).forEach(function (b) { b.classList.remove('sel'); }); lb.classList.add('sel'); say(ex.pairs[+lb.dataset.l][0]); }
      if (rb && !rb.classList.contains('done')) {
        var sel = $('[data-l].sel', el); if (!sel) { toast('Сначала выберите испанское слово'); return; }
        if (sel.dataset.l === rb.dataset.r) { sel.classList.remove('sel'); sel.classList.add('done'); rb.classList.add('done'); sel.disabled = rb.disabled = true; gradeWord(ex.words[+sel.dataset.l], 2); if (!$$('[data-l]:not(.done)', el).length) finish(); }
        else { matchErrors++; rb.classList.add('wrong'); gradeWord(ex.words[+sel.dataset.l], 0); setTimeout(function () { rb.classList.remove('wrong'); }, 600); }
      }
    }
  });
  el.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && mode === 'learn') { e.preventDefault(); var b = $('[data-check]', el); if (b && !b.disabled) b.click(); } });
  el.addEventListener('input', function (e) { if (mode === 'exam' && e.target.tagName === 'INPUT') { given = e.target.value; if (opts.onChange) opts.onChange(given); } });
  if (mode === 'exam' && given != null) {
    if (choices) { var b = $$('.opt', el)[given]; if (b) b.classList.add('sel'); }
    else if (ex.t === 'build' && given) { String(given).split(' ').forEach(function (t) { var c = $$('[data-pool] .chip', el).filter(function (x) { return x.dataset.t === t; })[0]; if (c) $('[data-ans]', el).appendChild(c); }); }
  }
  el._ex = ex;
  return { el: el, grade: grade, ex: ex, isAnswered: function () { return answered; } };
}
/* Набор упражнений со счётом */
function ExSet(container, items, opts) {
  opts = opts || {}; var total = items.length, done = 0, right = 0, results = [];
  var head = document.createElement('div'); head.className = 'row between'; head.style.marginBottom = '10px';
  head.innerHTML = '<span class="muted small" data-cnt>Выполнено 0 из ' + total + '</span><span class="badge" data-sc>0 ✓</span>';
  if (!opts.noHead) container.appendChild(head);
  items.forEach(function (ex, i) {
    var c = Ex(ex, { mode: 'learn', num: i + 1, ctx: opts.ctx, onAnswer: function (r) { done++; if (r.ok) right++; results[i] = r; $('[data-cnt]', head).textContent = 'Выполнено ' + done + ' из ' + total; $('[data-sc]', head).textContent = right + ' ✓'; if (done === total && opts.onComplete) opts.onComplete(right, total, results); } });
    container.appendChild(c.el);
  });
}

/* ---------- Компонент разговорного задания ---------- */
var SP_TITLE = { answer: 'Ответьте на вопрос', reply: 'Ответьте на реплику', repeat: 'Повторите вслух', build: 'Составьте предложение', describe: 'Опишите', about: 'Расскажите о себе', role: 'Ролевой диалог', continue: 'Продолжите диалог' };
function micBtn() { return MIC.ok ? '<button class="icon-btn" type="button" data-mic title="Говорить (испанский)">🎙️</button>' : '<span class="small muted">🎙️ недоступен — введите текст</span>'; }
function isSpanishPrompt(p) { return !/[а-яё]/i.test(p); }
/* opts: {mode:'learn'|'exam', initial, onChange(text), onEval(score)} */
function SpeakTask(task, opts) {
  opts = opts || {}; var el = document.createElement('div'); el.className = 'ex speak-task'; var usedMic = false;
  var head = '<div class="qn"><span>🎙️ ' + (SP_TITLE[task.t] || 'Говорение') + '</span></div>';
  if (task.t === 'role') return RoleTask(task, opts);
  var prompt = isSpanishPrompt(task.p) ? '<span>' + esc(task.p) + '</span> ' + spk(task.p) : esc(task.p);
  var words = task.t === 'build' ? '<div class="chips">' + task.p.split(' / ').map(function (w) { return '<span class="chip">' + esc(w) + '</span>'; }).join('') + '</div>' : '';
  el.innerHTML = head + '<div class="q">' + (task.t === 'build' ? '' : prompt) + '</div>' + words + (task.ru ? '<div class="muted" style="margin-bottom:8px">📝 ' + esc(task.ru) + '</div>' : '') +
    (task.t === 'repeat' ? '<div class="row" style="margin-bottom:8px"><button class="btn sm" type="button" data-say="' + esc(task.m[0]) + '">🔊 Образец</button></div>' : '') +
    '<div class="mic-row">' + micBtn() + '<span class="small muted" data-st>' + (MIC.ok ? 'Нажмите 🎙️ и говорите по-испански, или напишите ответ' : '') + '</span></div>' +
    '<textarea rows="' + (task.t === 'about' || task.t === 'describe' ? 4 : 2) + '" placeholder="Ваш ответ по-испански…">' + esc(opts.initial || '') + '</textarea>' + accentBar() +
    (opts.mode === 'exam' ? '' : '<div class="row" style="margin-top:8px"><button class="btn primary" type="button" data-check>Проверить</button><button class="btn ghost sm" type="button" data-model>Показать образец</button></div>') + '<div data-fb></div>';
  var ta = $('textarea', el);
  el.addEventListener('input', function () { if (opts.onChange) opts.onChange(ta.value, usedMic); });
  el.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest('[data-mic]')) {
      var b = t.closest('[data-mic]');
      MIC.start(function (txt, fin) { ta.value = txt; usedMic = true; if (opts.onChange) opts.onChange(txt, true); }, function (st) { b.classList.toggle('rec', st === 'rec'); $('[data-st]', el).textContent = st === 'rec' ? '🔴 Слушаю… говорите по-испански' : 'Готово. Можно исправить текст вручную.'; });
    }
    if (t.closest('[data-model]')) { $('[data-fb]', el).innerHTML = '<div class="fb ok"><b>Образец:</b> ' + task.m.map(function (m) { return esc(m) + ' ' + spk(m); }).join(' <span class="muted">или</span> ') + '</div>'; }
    if (t.closest('[data-check]')) {
      if (!normA(ta.value)) { toast('Сначала скажите или напишите ответ'); return; }
      var r = evalSpeech(task, ta.value); $('[data-fb]', el).innerHTML = evalHtml(r, task.m, usedMic);
      if (opts.onEval) opts.onEval(r.total); save();
    }
  });
  return { el: el, evaluate: function () { return evalSpeech(task, ta.value); }, text: function () { return ta.value; }, usedMic: function () { return usedMic; } };
}
function RoleTask(task, opts) {
  var el = document.createElement('div'); el.className = 'ex speak-task'; var step = 0, scores = [], answers = opts.initial ? opts.initial.slice() : [];
  el.innerHTML = '<div class="qn"><span>🎭 Ролевой диалог</span></div><div class="q">' + esc(task.p) + '</div><div class="muted">📝 ' + esc(task.ru) + '</div><div class="chat" data-chat></div><div data-input></div><div data-fb></div>';
  var chat = $('[data-chat]', el), box = $('[data-input]', el);
  function showStep() {
    if (step >= task.steps.length) { box.innerHTML = ''; finishRole(); return; }
    var s = task.steps[step];
    chat.insertAdjacentHTML('beforeend', '<div class="bubble them">🗣️ ' + esc(s.say) + ' ' + spk(s.say) + '</div>');
    if (opts.mode !== 'exam') say(s.say);
    box.innerHTML = '<div class="mic-row">' + micBtn() + '<span class="small muted" data-st></span></div><div class="inrow"><input type="text" placeholder="Ваша реплика по-испански…" value="' + esc(answers[step] || '') + '"><button class="btn primary" type="button" data-send>' + (opts.mode === 'exam' ? 'Ответить' : 'Ответить') + '</button></div>' + accentBar();
  }
  function finishRole() {
    var avg = scores.length ? scores.reduce(function (a, b) { return a + b; }, 0) / scores.length : 0;
    if (opts.mode !== 'exam') { $('[data-fb]', el).insertAdjacentHTML('beforeend', '<div class="fb ' + (avg >= 0.6 ? 'ok' : 'bad') + '"><div class="t">Диалог завершён — ' + Math.round(avg * 100) + '%</div>' + (avg >= 0.6 ? 'Отличная работа! Повторите диалог ещё раз, отвечая быстрее.' : 'Посмотрите образцы ответов выше и попробуйте ещё раз.') + ' <button class="btn sm" type="button" data-again>↺ Заново</button></div>'); if (opts.onEval) opts.onEval(avg); }
    else $('[data-fb]', el).innerHTML = '<div class="fb ok">Диалог записан. Оценка — после завершения экзамена.</div>';
    save();
  }
  el.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest('[data-mic]')) { var b = t.closest('[data-mic]'), inp = $('input', box); MIC.start(function (txt) { inp.value = txt; }, function (st) { b.classList.toggle('rec', st === 'rec'); $('[data-st]', box).textContent = st === 'rec' ? '🔴 Слушаю…' : ''; }); }
    if (t.closest('[data-send]')) {
      var inp = $('input', box), v = inp.value.trim(); if (!v) { toast('Скажите или напишите реплику'); return; }
      var s = task.steps[step]; answers[step] = v;
      var r = evalSpeech({ t: 'reply', m: [s.m] }, v, s.k, [s.m]); scores.push(r.total);
      chat.insertAdjacentHTML('beforeend', '<div class="bubble me">' + esc(v) + '</div>');
      if (opts.mode !== 'exam') {
        var probs = r.issues.concat(r.relevance < 1 ? ['Реплика не совсем отвечает собеседнику.'] : []);
        chat.insertAdjacentHTML('beforeend', '<div class="small ' + (r.total >= 0.6 ? '' : '') + '" style="align-self:flex-end;max-width:85%">' + (r.total >= 0.6 ? '✅' : '🔧') + ' ' + esc(probs.join(' ') || 'Хорошо!') + ' <span class="muted">Образец: ' + esc(s.m) + '</span></div>');
      }
      if (opts.onChange) opts.onChange(answers.slice());
      step++; showStep();
    }
    if (t.closest('[data-again]')) { step = 0; scores = []; answers = []; chat.innerHTML = ''; $('[data-fb]', el).innerHTML = ''; showStep(); }
  });
  el.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); var b = $('[data-send]', el); if (b) b.click(); } });
  showStep();
  return { el: el, evaluate: function () { var sc = task.steps.map(function (s, i) { return answers[i] ? evalSpeech({ t: 'reply', m: [s.m] }, answers[i], s.k, [s.m]).total : 0; }); return { total: sc.reduce(function (a, b) { return a + b; }, 0) / sc.length, issues: [], tips: [] }; }, text: function () { return answers.join(' / '); } };
}

/* ---------- Карточки (flashcards) ---------- */
function Flashcards(container, words, onDone) {
  var i = 0, stats = [0, 0, 0]; words = words.slice();
  function render() {
    if (i >= words.length) {
      container.innerHTML = '<div class="card" style="text-align:center"><div style="font-size:3rem">🎉</div><h2>Серия завершена!</h2><p>Помню: <b>' + stats[2] + '</b> · С трудом: <b>' + stats[1] + '</b> · Не помню: <b>' + stats[0] + '</b></p><p class="muted small">Слова, которые вы не вспомнили, появятся снова уже сегодня и будут чаще встречаться в упражнениях.</p><button class="btn primary" type="button" data-fin>Готово</button></div>';
      $('[data-fin]', container).onclick = function () { if (onDone) onDone(stats); };
      return;
    }
    var w = words[i], x = W(w.es);
    container.innerHTML = '<div class="row between" style="max-width:460px;margin:0 auto"><span class="muted small">Карточка ' + (i + 1) + ' из ' + words.length + '</span><span>' + (x.hard ? '<span class="badge bad">сложное</span>' : '') + ' <button class="star ' + (x.fav ? 'on' : '') + '" type="button" data-fav>★</button></span></div>' +
      '<div class="flash"><div class="inner"><div class="face"><div class="big">' + w.em + '</div><div class="w">' + esc(w.es) + '</div><div class="muted small">' + esc(w.pr) + '</div><div class="muted small" style="margin-top:10px">Нажмите, чтобы перевернуть</div></div>' +
      '<div class="face back"><div class="big">' + w.em + '</div><div class="w">' + esc(w.ru) + '</div><div><i>' + esc(w.exEs) + '</i></div><div class="muted small">' + esc(w.exRu) + '</div></div></div></div>' +
      '<div class="row" style="justify-content:center"><button class="btn" type="button" data-say="' + esc(w.es) + '">🔊</button><button class="btn" type="button" data-g="0" style="border-color:var(--bad)">😕 Не помню</button><button class="btn" type="button" data-g="1">🤔 С трудом</button><button class="btn ok" type="button" data-g="2">😎 Помню</button></div>';
    var f = $('.flash', container); f.onclick = function () { f.classList.toggle('flipped'); if (f.classList.contains('flipped')) say(w.exEs); };
    $('[data-fav]', container).onclick = function (e) { x.fav = !x.fav; e.target.classList.toggle('on', x.fav); save(); };
    $$('[data-g]', container).forEach(function (b) { b.onclick = function () { var g = +b.dataset.g; stats[g]++; gradeWord(w.es, g); if (g === 0) words.push(w); if (words.length > 60) words.length = 60; i++; render(); }; });
    say(w.es);
  }
  render();
}

/* ---------- Плеер диалогов ---------- */
function dialogItems(lines, hl) {
  var names = []; lines.forEach(function (l) { if (names.indexOf(l[0]) < 0) names.push(l[0]); });
  return lines.map(function (l, i) { return { text: l[1], alt: names.indexOf(l[0]) % 2 === 1, onstart: function () { if (hl) hl(i); }, pause: 450 }; });
}
function playerHtml() { return '<div class="player"><button class="btn primary sm" type="button" data-pplay>▶ Слушать</button><button class="btn sm" type="button" data-pstop>⏹</button><label class="small muted">Скорость</label><select data-prate><option value="0.6">0.6× медленно</option><option value="0.75">0.75×</option><option value="0.9">0.9× обычно</option><option value="1.05">1.05× быстро</option></select>' + (TTS.ok ? '' : '<span class="badge bad">озвучка недоступна</span>') + '</div>'; }
function bindPlayer(root, getItems) {
  var sel = $('[data-prate]', root); sel.value = String(S.rate || 0.9); if (!sel.value) sel.value = '0.9';
  sel.onchange = function () { S.rate = +sel.value; save(); };
  $('[data-pplay]', root).onclick = function () { TTS.play(getItems(), { rate: +sel.value, onend: function () { $$('.line.speaking', root).forEach(function (x) { x.classList.remove('speaking'); }); } }); };
  $('[data-pstop]', root).onclick = function () { TTS.stop(); $$('.line.speaking', root).forEach(function (x) { x.classList.remove('speaking'); }); };
}
function ttsWarning() {
  if (!TTS.ok) return '<div class="fb bad">🔇 Этот браузер не поддерживает синтез речи. Текст аудио показан ниже — читайте его вслух сами.</div>';
  if (TTS.ready && !TTS.es.length) return '<div class="fb bad">⚠️ В системе не найден испанский голос. Озвучка будет звучать с неправильным произношением. Установите испанский голос в настройках ОС (см. Listening → «Голос и скорость»). Текст можно открыть кнопкой «Показать текст».</div>';
  return '';
}
