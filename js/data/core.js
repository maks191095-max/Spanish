/* Каркас данных курса. Все материалы хранятся локально в js/data/*.js */
window.COURSE = { levels: [], lessons: [], exams: {} };
function LV(o) { COURSE.levels.push(o); }
function LS(o) { COURSE.lessons.push(o); }
/* Упражнения:
   M  – выбор ответа (a = индекс правильного варианта)
   F  – вставить слово (___ в вопросе), a – строка или массив допустимых ответов, o – варианты (необязательно)
   T  – перевод с русского на испанский
   X  – исправить ошибку
*/
function M(q, o, a, e) { return { t: 'mc', q: q, o: o, a: a, e: e || '' }; }
function F(q, a, e, o) { return { t: 'fill', q: q, a: [].concat(a), e: e || '', o: o }; }
function T(ru, a, e) { return { t: 'tr', ru: ru, a: [].concat(a), e: e || '' }; }
function X(q, a, e) { return { t: 'fix', q: q, a: [].concat(a), e: e || '' }; }
/* Говорение: S(тип, реплика/вопрос по-испански, задание по-русски, образцы ответа, ключевые слова)
   ключи: группы через ';', варианты внутри группы через '|' */
function S(t, p, ru, m, k) { return { t: t, p: p, ru: ru, m: [].concat(m), k: k || '' }; }
/* Ролевой диалог: шаги [реплика собеседника, ключи, образец] */
function R(title, ru, steps) { return { t: 'role', p: title, ru: ru, steps: steps.map(function (s) { return { say: s[0], k: s[1], m: s[2] }; }) }; }
var P6 = ['yo', 'tú', 'él / ella / usted', 'nosotros/as', 'vosotros/as', 'ellos / ellas / ustedes'];
/* Таблица спряжения: C(инфинитив, перевод, [6 форм], время) — генерирует таблицу и тренажёр */
function C(v, ru, f, tn) { return { v: v, ru: ru, f: f, tn: tn || 'Presente' }; }
