/* ===================== LEVEL 3 · B1 (часть 1) ===================== */
LS({
  id: 'b1-1', lv: 3, mod: 'Рассказываем истории', icon: '🎞️', title: 'Historias de vida — Все прошедшие времена',
  goal: 'Свободно рассказывать истории, используя четыре прошедших времени, включая Pluscuamperfecto.',
  vocab: [
    ['ya había …', 'уже (сделал) до того', 'йа абИа', 'Cuando llegué, la película ya había empezado.', 'Когда я пришёл, фильм уже начался.', '⏪'],
    ['antes de que / después de', 'до того как / после', 'Антес де ке', 'Después de terminar la carrera, me fui a Londres.', 'После окончания университета я уехал в Лондон.', '🔀'],
    ['la carrera', 'высшее образование, учёба в вузе', 'ла каррЕра', 'Estudié la carrera de Derecho.', 'Я учился на юриста.', '🎓'],
    ['graduarse', 'окончить вуз', 'градуАрсе', 'Me gradué en 2018.', 'Я окончил вуз в 2018 году.', '🎓'],
    ['conseguir', 'добиться, получить', 'консегИр', 'Conseguí mi primer trabajo a los 22.', 'Я получил первую работу в 22.', '🏅'],
    ['cambiar de vida', 'изменить жизнь', 'камбьЯр де бИда', 'Decidió cambiar de vida.', 'Он решил изменить жизнь.', '🔄'],
    ['a los … años', 'в … лет', 'а лос … Аньос', 'A los treinta años se casó.', 'В тридцать лет он женился.', '🎂'],
    ['al cabo de / … después', 'через (спустя)', 'аль кАбо де', 'Al cabo de un año, volvió.', 'Через год он вернулся.', '⏭️'],
    ['desde entonces', 'с тех пор', 'дЕсде энтОнθес', 'Desde entonces vivo aquí.', 'С тех пор я живу здесь.', '➡️'],
    ['la experiencia', 'опыт; переживание', 'экспериЭнθья', 'Fue una experiencia inolvidable.', 'Это был незабываемый опыт.', '✨'],
    ['acordarse de', 'помнить', 'акордАрсе де', '¿Te acuerdas de aquel viaje?', 'Ты помнишь ту поездку?', '🧠'],
    ['olvidar(se)', 'забыть', 'ольбидАр', 'Se me olvidó la contraseña.', 'Я забыл пароль.', '❓'],
    ['sorprender', 'удивлять', 'сорпрендЕр', 'Me sorprendió su respuesta.', 'Меня удивил его ответ.', '😮'],
    ['nunca había …', 'никогда раньше не', 'нУнка абИа', 'Nunca había visto el mar.', 'Я никогда раньше не видел море.', '🌊'],
    ['aquel / aquella', 'тот (далёкий во времени)', 'акЕль / акЕйя', 'Aquel verano fue increíble.', 'То лето было невероятным.', '📼']
  ],
  gr: [{
    id: 'g-past-system', title: 'Система прошедших времён + Pluscuamperfecto',
    rule: '<p>На уровне B1 нужно уверенно сочетать <b>четыре</b> прошедших времени:</p><ul><li><b>Perfecto</b> (he hecho) — прошлое, связанное с настоящим: hoy, este año, alguna vez.</li><li><b>Indefinido</b> (hice) — законченные события, «что произошло».</li><li><b>Imperfecto</b> (hacía) — фон, описание, привычки.</li><li><b>Pluscuamperfecto</b> (había hecho) — <b>«предпрошедшее»</b>: действие, которое произошло <b>раньше</b> другого действия в прошлом.</li></ul><p><b>Образование Pluscuamperfecto:</b> haber в Imperfecto (<b>había, habías, había, habíamos, habíais, habían</b>) + причастие.</p><p><i>Cuando llegué a la estación, el tren <b>ya había salido</b>.</i> — Когда я пришёл на вокзал, поезд уже ушёл (сначала ушёл поезд, потом пришёл я).</p><p>Также для опыта «до того момента»: <i>Antes de este viaje, nunca <b>había estado</b> en Asia.</i></p><p class="note">Временная линия: había salido → salí / salía → he salido → salgo</p>',
    struct: 'había / habías / había / habíamos / habíais / habían + -ado / -ido',
    conj: [C('salir', 'выходить', ['había salido', 'habías salido', 'había salido', 'habíamos salido', 'habíais salido', 'habían salido'], 'Pluscuamperfecto'), C('ver', 'видеть', ['había visto', 'habías visto', 'había visto', 'habíamos visto', 'habíais visto', 'habían visto'], 'Pluscuamperfecto')],
    ex: [['Cuando llegamos, la fiesta ya había terminado.', 'Когда мы пришли, вечеринка уже закончилась.'], ['Nunca había comido algo tan picante.', 'Я никогда раньше не ел ничего настолько острого.'], ['Me dijo que había perdido el pasaporte.', 'Он сказал мне, что потерял паспорт.'], ['Estaba cansado porque no había dormido.', 'Я был уставшим, потому что не спал.'], ['Hoy he visto a Laura; no la veía desde hacía años.', 'Сегодня я видел Лауру; я не видел её годами.'], ['A los veinte años me fui a Madrid y allí conocí a mi mujer.', 'В двадцать лет я уехал в Мадрид и там познакомился с женой.'], ['Aquel día llovía y yo había olvidado el paraguas.', 'В тот день шёл дождь, а я забыл зонт.']],
    err: [['Cuando llegué, el tren ya salió.', 'Cuando llegué, el tren ya había salido.', 'Действие раньше другого прошлого → Pluscuamperfecto.'], ['Había hacido…', 'Había hecho…', 'Неправильные причастия сохраняются.'], ['Nunca he visto el mar antes de aquel viaje.', 'Nunca había visto el mar antes de aquel viaje.', 'Опыт до момента в прошлом → Pluscuamperfecto.'], ['Tenía hecho', 'Había hecho', 'Вспомогательный глагол — haber.']],
    drill: [
      F('Cuando llegué, la clase ya ___ empezado.', ['había', 'habia'], ''),
      F('Nunca ___ (yo) visto la nieve antes de aquel invierno.', ['había', 'habia'], ''),
      F('Estaba triste porque ___ (perder) su trabajo.', ['había perdido', 'habia perdido'], ''),
      F('Ellos ya ___ (comer) cuando llamé.', ['habían comido', 'habian comido'], ''),
      F('Ayer ___ (yo, ir) al cine con Ana.', 'fui', 'Событие → Indefinido.'),
      F('Esta semana ___ (yo, trabajar) mucho.', 'he trabajado', 'Незаконченный период → Perfecto.'),
      F('De niña ___ (ella, tocar) el piano.', 'tocaba', 'Привычка → Imperfecto.'),
      M('«Когда мы приехали, магазин уже закрылся»:', ['Cuando llegamos, la tienda ya cerró.', 'Cuando llegamos, la tienda ya había cerrado.', 'Cuando llegábamos, la tienda ya cerraba.'], 1)
    ]
  }],
  read: {
    title: 'Биография: путь шеф-повара', img: '👩‍🍳📈',
    text: 'Lucía Fernández nació en Oviedo en 1985. De niña pasaba horas en la cocina con su abuela, que le enseñó los secretos de la cocina asturiana. Sin embargo, a los dieciocho años empezó la carrera de Economía porque sus padres querían que tuviera un trabajo estable. Cuando se graduó, consiguió un puesto en un banco, pero no era feliz. Al cabo de tres años, tomó una decisión: dejó el banco y se fue a París a estudiar cocina. Nunca había vivido sola en el extranjero y al principio fue muy difícil. En 2015 abrió su propio restaurante en Madrid. Desde entonces ha ganado dos estrellas Michelin. «Hoy mi abuela estaría orgullosa», dice.',
    tr: 'Лусия Фернандес родилась в Овьедо в 1985 году. В детстве она проводила часы на кухне с бабушкой, которая научила её секретам астурийской кухни. Однако в восемнадцать она поступила на экономический, потому что родители хотели, чтобы у неё была стабильная работа. После выпуска она получила должность в банке, но не была счастлива. Через три года она приняла решение: ушла из банка и уехала в Париж учиться кулинарии. Она никогда раньше не жила одна за границей, и сначала было очень трудно. В 2015 году она открыла собственный ресторан в Мадриде. С тех пор она получила две звезды Мишлен. «Сегодня моя бабушка гордилась бы мной», — говорит она.',
    expr: [['pasar horas', 'проводить часы'], ['estable', 'стабильный'], ['el puesto', 'должность'], ['en el extranjero', 'за границей'], ['al principio', 'вначале'], ['estar orgulloso', 'гордиться']],
    q: [M('Кто научил Лусию готовить?', ['Мама', 'Бабушка', 'Шеф в Париже'], 1), M('Почему она изучала экономику?', ['Ей нравились цифры', 'Родители хотели стабильности', 'Не было других вариантов'], 1), M('Сколько лет она проработала в банке?', ['1', '3', '5'], 1), M('Что случилось в 2015?', ['Она уехала в Париж', 'Открыла ресторан', 'Получила звезду'], 1), M('Почему в тексте «nunca había vivido»?', ['Опыт до момента переезда в прошлом', 'Привычка', 'Ошибка'], 0)],
    find: [F('Как в тексте «с тех пор»? desde ___', 'entonces'), F('Как в тексте «за границей»? en el ___', 'extranjero')]
  },
  listen: {
    title: 'Встреча старых друзей', scene: '🤗☕',
    lines: [['Sonia', '¡Álex! ¡Cuánto tiempo! ¿Qué ha sido de tu vida?', 'Алекс! Сколько лет! Как ты жил всё это время?'], ['Álex', 'Pues muchas cosas. Después de la universidad me fui a Canadá.', 'Да много всего. После университета я уехал в Канаду.'], ['Sonia', '¿A Canadá? ¡No lo sabía! ¿Y qué hacías allí?', 'В Канаду? Не знала! А что ты там делал?'], ['Álex', 'Trabajaba en una empresa de videojuegos. Allí conocí a mi mujer.', 'Работал в компании видеоигр. Там познакомился с женой.'], ['Sonia', '¿Y por qué volviste?', 'А почему вернулся?'], ['Álex', 'Porque mi padre se había puesto enfermo. Ahora ya está bien, y este año hemos abierto un estudio aquí.', 'Потому что отец заболел. Сейчас он уже здоров, а в этом году мы открыли студию здесь.']],
    q: [M('Куда уехал Алекс?', ['В США', 'В Канаду', 'В Англию'], 1), M('Где он познакомился с женой?', ['В университете', 'На работе в Канаде', 'Здесь'], 1), M('Почему он вернулся?', ['Потерял работу', 'Заболел отец', 'Жене не нравилось'], 1), M('Что они сделали в этом году?', ['Поженились', 'Открыли студию', 'Купили дом'], 1)]
  },
  speak: [
    S('about', 'Cuenta tu biografía en 6–8 frases.', 'Расскажите свою биографию: где родились, детство, учёба, работа, важные события, что делаете сейчас.', 'Nací en Almaty en 1990. De niño vivía con mis abuelos. A los diecisiete empecé la universidad. Cuando terminé, conseguí trabajo en un banco. En 2020 cambié de trabajo y desde entonces trabajo en una empresa de IT.', 'nací|naci;era|vivía|vivia|tenía|tenia;empecé|empece|terminé|termine|conseguí|consegui|fui|estudié|estudie'),
    S('answer', '¿Qué no habías hecho nunca antes de los 18 años?', 'Используйте nunca había + причастие.', 'Antes de los dieciocho, nunca había viajado solo.', 'nunca había|nunca habia'),
    S('reply', '¿Llegaste a tiempo al aeropuerto?', 'Скажите, что когда вы приехали, самолёт уже улетел.', 'No, cuando llegué, el avión ya había salido.', 'había|habia;cuando'),
    S('describe', 'Describe un día que cambió tu vida.', 'Опишите важный день (фон + события + что было до этого).', 'Era un día de verano. Había terminado mis exámenes y estaba en casa. De repente me llamaron de una empresa y me ofrecieron un trabajo.', 'era|estaba|había|habia;llamaron|fui|conocí|conoci|decidí|decidi')
  ],
  ex: [
    T('Когда я пришёл, они уже ушли.', ['cuando llegué, ya se habían ido', 'cuando llegué ellos ya se habían ido', 'cuando llegue ya se habian ido'], ''),
    T('Я никогда раньше не видел столько людей.', ['nunca había visto tanta gente', 'nunca antes había visto tanta gente', 'nunca habia visto tanta gente'], ''),
    X('Cuando llegué al cine, la película ya empezó.', 'Cuando llegué al cine, la película ya había empezado.', 'Предшествующее действие → Pluscuamperfecto.'),
    X('Había escribido una carta.', 'Había escrito una carta.', 'escribir → escrito.')
  ]
});

LS({
  id: 'b1-2', lv: 3, mod: 'Планы и будущее', icon: '🔮', title: 'El futuro — Futuro Simple',
  goal: 'Говорить о будущем, прогнозах, обещаниях и предположениях.',
  vocab: [
    ['el año que viene', 'в следующем году', 'эль Аньо ке бьЕне', 'El año que viene viviré en España.', 'В следующем году я буду жить в Испании.', '📅'],
    ['dentro de diez años', 'через десять лет', 'дЕнтро де дьеθ Аньос', 'Dentro de diez años todo será diferente.', 'Через десять лет всё будет иначе.', '⏩'],
    ['algún día', 'когда-нибудь', 'альгУн дИа', 'Algún día hablaré español perfectamente.', 'Когда-нибудь я буду говорить по-испански идеально.', '🌟'],
    ['seguramente / probablemente', 'наверняка / вероятно', 'сегурамЕнте / пробаблемЕнте', 'Probablemente lloverá.', 'Вероятно, пойдёт дождь.', '🎲'],
    ['prometer', 'обещать', 'прометЕр', 'Te prometo que te llamaré.', 'Обещаю, что позвоню тебе.', '🤞'],
    ['el futuro', 'будущее', 'эль футУро', 'Nadie sabe qué pasará en el futuro.', 'Никто не знает, что будет в будущем.', '🔭'],
    ['la predicción', 'прогноз, предсказание', 'ла предикθьОн', 'Las predicciones no siempre se cumplen.', 'Прогнозы не всегда сбываются.', '📊'],
    ['cumplir', 'выполнять; исполняться (о годах)', 'кумплИр', 'Cumpliré cuarenta en mayo.', 'В мае мне исполнится сорок.', '🎂'],
    ['ahorrar', 'копить, экономить', 'аоррАр', 'Ahorraré para comprar un piso.', 'Буду копить на квартиру.', '🐷'],
    ['jubilarse', 'выходить на пенсию', 'хубилАрсе', 'Me jubilaré a los 65.', 'Я выйду на пенсию в 65.', '👴'],
    ['la tecnología', 'технология', 'текнолохИа', 'La tecnología cambiará nuestras vidas.', 'Технологии изменят нашу жизнь.', '🤖'],
    ['el robot / la inteligencia artificial', 'робот / искусственный интеллект', 'интелихЭнθья артифиθьАль', 'La inteligencia artificial hará muchos trabajos.', 'ИИ будет выполнять много работ.', '🧠'],
    ['el cambio climático', 'изменение климата', 'кАмбьо климАтико', 'El cambio climático será un gran problema.', 'Изменение климата будет большой проблемой.', '🌍'],
    ['quizás / tal vez', 'может быть', 'киθАс / таль бэθ', 'Quizás vaya, no lo sé.', 'Может, пойду, не знаю.', '🤷'],
    ['¿dónde estará?', 'где же он (может быть)?', 'дОнде эстарА', '¿Dónde estará mi móvil?', 'Где же мой телефон?', '🔍']
  ],
  gr: [{
    id: 'g-futuro', title: 'Futuro Simple',
    rule: '<p><b>Образование</b> — самое простое в испанском: к <b>целому инфинитиву</b> добавляем окончания (одинаковые для -ar, -er, -ir): <b>-é, -ás, -á, -emos, -éis, -án</b>. <i>hablar → hablaré, comer → comeré, vivir → viviré.</i></p><p><b>12 неправильных основ</b> (окончания те же):</p><ul><li>выпадает гласная: poder → <b>podr-</b>, saber → <b>sabr-</b>, querer → <b>querr-</b>, haber → <b>habr-</b> (habrá = будет)</li><li>появляется d: tener → <b>tendr-</b>, poner → <b>pondr-</b>, salir → <b>saldr-</b>, venir → <b>vendr-</b>, valer → <b>valdr-</b></li><li>особые: hacer → <b>har-</b>, decir → <b>dir-</b></li></ul><p><b>Употребление:</b></p><ul><li>прогнозы и будущее вообще: <i>Mañana lloverá.</i></li><li>обещания: <i>Te lo devolveré mañana.</i></li><li>планы в далёком будущем: <i>Algún día viviré en la playa.</i></li><li><b>предположение о настоящем</b>: <i>¿Qué hora es? — Serán las cinco</i> (наверное, пять). <i>¿Dónde estará Juan?</i> (где же Хуан?)</li></ul><p><b>Ir a + inf.</b> vs <b>Futuro</b>: ir a — более разговорно, намерения и близкое будущее; Futuro — более формально, прогнозы, обещания, далёкое будущее.</p>',
    struct: 'инфинитив + -é / -ás / -á / -emos / -éis / -án · tener → tendré, hacer → haré',
    conj: [C('hablar', 'говорить', ['hablaré', 'hablarás', 'hablará', 'hablaremos', 'hablaréis', 'hablarán'], 'Futuro Simple'), C('tener', 'иметь', ['tendré', 'tendrás', 'tendrá', 'tendremos', 'tendréis', 'tendrán'], 'Futuro Simple'), C('hacer', 'делать', ['haré', 'harás', 'hará', 'haremos', 'haréis', 'harán'], 'Futuro Simple'), C('poder', 'мочь', ['podré', 'podrás', 'podrá', 'podremos', 'podréis', 'podrán'], 'Futuro Simple')],
    ex: [['El año que viene estudiaré en Salamanca.', 'В следующем году я буду учиться в Саламанке.'], ['Te prometo que no lo diré a nadie.', 'Обещаю, что никому не скажу.'], ['Mañana hará sol en todo el país.', 'Завтра по всей стране будет солнечно.'], ['¿Vendrás a mi boda?', 'Ты придёшь на мою свадьбу?'], ['En el futuro habrá coches sin conductor.', 'В будущем будут машины без водителя.'], ['—¿Cuántos años tiene? —Tendrá unos cuarenta.', '— Сколько ему лет? — Наверное, около сорока.'], ['Si estudias, aprobarás.', 'Если будешь учиться, сдашь.']],
    err: [['Teneré / poneré', 'tendré / pondré', 'Неправильные основы с d.'], ['Haceré / deciré', 'haré / diré', 'Особые основы.'], ['Hablaré mañana? без ударения: hablare', 'hablaré', 'Окончания (кроме -emos) с ударением.'], ['Habrán muchas personas.', 'Habrá muchas personas.', 'haber в значении «будет (существовать)» — только ед. ч.']],
    drill: [
      F('Mañana ___ (yo, llamar) a mi madre.', ['llamaré', 'llamare'], ''),
      F('El año que viene ___ (nosotros, vivir) en Chile.', 'viviremos', ''),
      F('¿___ (tú, venir) a la fiesta?', ['vendrás', 'vendras'], 'venir → vendr-.'),
      F('No te preocupes, lo ___ (yo, hacer) mañana.', ['haré', 'hare'], 'hacer → har-.'),
      F('En el futuro ___ (haber) más robots.', ['habrá', 'habra'], 'haber → habrá (ед. ч.).'),
      F('Ellos no ___ (poder) venir.', ['podrán', 'podran'], ''),
      F('Te ___ (decir) la verdad, lo prometo.', ['diré', 'dire'], 'decir → dir-.'),
      M('«Наверное, сейчас около трёх» (предположение):', ['Son las tres.', 'Serán las tres.', 'Fueron las tres.'], 1)
    ]
  }],
  read: {
    title: 'Как мы будем жить в 2050 году?', img: '🌆🤖',
    text: '¿Cómo será la vida en 2050? Según muchos expertos, las ciudades serán más verdes y habrá menos coches privados. Seguramente usaremos vehículos eléctricos y autónomos que nos llevarán al trabajo mientras leemos o descansamos. Muchas personas no irán a la oficina: trabajarán desde casa o desde cualquier lugar del mundo. La inteligencia artificial hará las tareas repetitivas, pero también aparecerán profesiones nuevas que hoy no podemos imaginar. Por otro lado, el cambio climático será uno de los mayores retos: tendremos que consumir menos y reciclar más. ¿Estaremos preparados?',
    tr: 'Какой будет жизнь в 2050 году? По мнению многих экспертов, города станут зеленее, а личных машин будет меньше. Наверняка мы будем пользоваться электрическими беспилотными автомобилями, которые будут возить нас на работу, пока мы читаем или отдыхаем. Многие люди не будут ходить в офис: будут работать из дома или из любой точки мира. Искусственный интеллект будет выполнять рутинные задачи, но появятся и новые профессии, которые сегодня мы не можем представить. С другой стороны, изменение климата станет одним из главных вызовов: нам придётся меньше потреблять и больше перерабатывать. Будем ли мы готовы?',
    expr: [['según', 'согласно, по мнению'], ['cualquier lugar', 'любое место'], ['las tareas repetitivas', 'рутинные задачи'], ['aparecer', 'появляться'], ['por otro lado', 'с другой стороны'], ['el reto', 'вызов, задача']],
    q: [M('Какими будут города?', ['Более зелёными', 'Более шумными', 'Более высокими'], 0), M('Где будут работать многие люди?', ['Только в офисах', 'Из дома или любой точки мира', 'На заводах'], 1), M('Что будет делать ИИ?', ['Все работы', 'Рутинные задачи', 'Ничего'], 1), M('Что нам придётся делать из-за изменения климата?', ['Меньше потреблять, больше перерабатывать', 'Переехать', 'Больше летать'], 0), M('«habrá menos coches» — какая форма haber?', ['Futuro Simple, ед. ч.', 'Presente', 'Condicional'], 0)],
    find: [F('Как в тексте «по мнению многих экспертов»? ___ muchos expertos', ['según', 'segun']), F('Как в тексте «вызов»? el ___', 'reto')]
  },
  listen: {
    title: 'Новогодние обещания', scene: '🎆📝',
    lines: [['Pedro', 'Bueno, ¿cuáles son tus propósitos para el año nuevo?', 'Ну, какие у тебя планы на новый год?'], ['Inés', 'Este año haré deporte tres veces por semana y dejaré el azúcar.', 'В этом году буду заниматься спортом три раза в неделю и откажусь от сахара.'], ['Pedro', 'Eso dijiste el año pasado…', 'Ты это говорила в прошлом году…'], ['Inés', 'Ya, pero esta vez lo cumpliré. ¿Y tú?', 'Да, но в этот раз выполню. А ты?'], ['Pedro', 'Yo aprenderé a cocinar y ahorraré para un viaje a Japón.', 'Я научусь готовить и буду копить на поездку в Японию.'], ['Inés', '¡Qué bien! Si quieres, te enseñaré algunas recetas.', 'Здорово! Если хочешь, научу тебя нескольким рецептам.']],
    q: [M('Сколько раз в неделю Инес будет заниматься спортом?', ['2', '3', '5'], 1), M('От чего она откажется?', ['От кофе', 'От сахара', 'От мяса'], 1), M('Куда хочет поехать Педро?', ['В Китай', 'В Японию', 'В Корею'], 1)]
  },
  speak: [
    S('describe', '¿Cómo será tu vida dentro de diez años?', 'Опишите свою жизнь через 10 лет: 5 предложений в Futuro Simple.', 'Dentro de diez años viviré en una casa con jardín. Tendré dos hijos. Hablaré español muy bien y trabajaré en una empresa internacional.', '-é|-á|tendré|tendre|viviré|vivire|seré|sere|haré|hare|trabajaré|trabajare|hablaré|hablare'),
    S('answer', '¿Qué harás el próximo verano?', 'Ответьте в Futuro Simple.', 'El próximo verano viajaré a la playa y descansaré.', '-é|-á|viajaré|viajare|iré|ire|haré|hare|estaré|estare'),
    S('reply', 'Necesito tu ayuda con la mudanza.', 'Пообещайте помочь (Futuro).', 'No te preocupes, te ayudaré. Iré el sábado por la mañana.', 'ayudaré|ayudare|iré|ire'),
    S('answer', 'Tu amigo no contesta al teléfono. ¿Dónde estará?', 'Выскажите предположение с Futuro.', 'Estará en el trabajo o tendrá el móvil sin batería.', 'estará|estara|tendrá|tendra')
  ],
  ex: [
    T('Завтра будет дождь.', ['mañana lloverá', 'manana llovera'], ''),
    T('Я позвоню тебе завтра, обещаю.', ['te llamaré mañana, te lo prometo', 'te llamaré mañana, lo prometo', 'te llamare manana lo prometo', 'te llamaré mañana lo prometo'], ''),
    X('Mañana teneré tiempo.', 'Mañana tendré tiempo.', 'tener → tendré.'),
    X('En la fiesta habrán muchos invitados.', 'En la fiesta habrá muchos invitados.', 'haber (существование) — ед. ч.')
  ]
});

LS({
  id: 'b1-3', lv: 3, mod: 'Планы и будущее', icon: '☎️', title: 'Al teléfono — Condicional Simple',
  goal: 'Вежливо просить, давать советы и вести телефонные разговоры.',
  vocab: [
    ['¿Diga? / ¿Dígame?', 'Алло? / Слушаю', 'дИга / дИгаме', '¿Dígame? —Hola, ¿está Carmen?', '— Слушаю. — Здравствуйте, Кармен дома?', '☎️'],
    ['¿De parte de quién?', 'Кто её/его спрашивает?', 'де пАрте де кьен', '—¿De parte de quién? —De Luis.', '— Кто спрашивает? — Луис.', '🙋'],
    ['ponerse (al teléfono)', 'подойти к телефону', 'понЕрсе', 'Ahora se pone.', 'Сейчас подойдёт.', '📞'],
    ['dejar un mensaje / recado', 'оставить сообщение', 'дехАр ун мэнсАхе', '¿Quiere dejar un mensaje?', 'Хотите оставить сообщение?', '📝'],
    ['volver a llamar', 'перезвонить', 'больбЕр а йамАр', 'Volveré a llamar más tarde.', 'Перезвоню позже.', '🔁'],
    ['estar comunicando', 'быть занятым (линия)', 'эстАр комуникАндо', 'Está comunicando todo el rato.', 'Всё время занято.', '🚫'],
    ['colgar', 'повесить трубку', 'кольгАр', 'No cuelgues, por favor.', 'Не вешай трубку, пожалуйста.', '📴'],
    ['la llamada perdida', 'пропущенный звонок', 'ла йамАда пердИда', 'Tengo tres llamadas perdidas.', 'У меня три пропущенных.', '📵'],
    ['no se oye bien', 'плохо слышно', 'но се Ойе бьен', 'Perdona, no se oye bien.', 'Извини, плохо слышно.', '🔇'],
    ['¿Podría…?', 'Не могли бы вы…?', 'подрИа', '¿Podría hablar más despacio?', 'Не могли бы вы говорить медленнее?', '🙏'],
    ['me gustaría', 'я бы хотел', 'ме густарИа', 'Me gustaría pedir una cita.', 'Я бы хотел записаться.', '💭'],
    ['deberías', 'тебе бы следовало', 'деберИас', 'Deberías llamarla.', 'Тебе стоило бы ей позвонить.', '☝️'],
    ['yo que tú / yo en tu lugar', 'на твоём месте я бы', 'йо ке ту', 'Yo que tú, no lo haría.', 'На твоём месте я бы этого не делал.', '🔄'],
    ['¿Te importaría…?', 'Ты не против…?', 'те импортарИа', '¿Te importaría cerrar la ventana?', 'Ты не против закрыть окно?', '🪟'],
    ['en este momento', 'в данный момент', 'эн Эсте момЕнто', 'En este momento no está.', 'В данный момент его нет.', '⏱️']
  ],
  gr: [{
    id: 'g-condicional', title: 'Condicional Simple',
    rule: '<p><b>Образование:</b> как Futuro — к <b>целому инфинитиву</b> добавляем окончания: <b>-ía, -ías, -ía, -íamos, -íais, -ían</b>. Неправильные основы — <b>те же, что в Futuro</b>: tendr-ía, podr-ía, har-ía, dir-ía, saldr-ía, vendr-ía, querr-ía, sabr-ía, habr-ía, pondr-ía.</p><p><b>Употребление:</b></p><ul><li><b>Вежливость</b>: <i>¿Podría ayudarme? Me gustaría un café. ¿Te importaría…?</i></li><li><b>Советы</b>: <i>Deberías descansar. Yo que tú, iría al médico.</i></li><li><b>Желания и гипотезы</b>: <i>Me encantaría vivir en Barcelona. Con más dinero, viajaría más.</i></li><li><b>Предположение о прошлом</b>: <i>—¿Qué hora era? —Serían las diez</i> (наверное, было десять).</li><li><b>Будущее в прошлом</b> (косвенная речь): <i>Dijo que vendría</i> — Он сказал, что придёт.</li></ul><p>По-русски Condicional обычно передаётся частицей <b>«бы»</b>.</p>',
    struct: 'инфинитив + -ía / -ías / -ía / -íamos / -íais / -ían · tener → tendría, hacer → haría',
    conj: [C('hablar', 'говорить', ['hablaría', 'hablarías', 'hablaría', 'hablaríamos', 'hablaríais', 'hablarían'], 'Condicional'), C('poder', 'мочь', ['podría', 'podrías', 'podría', 'podríamos', 'podríais', 'podrían'], 'Condicional'), C('hacer', 'делать', ['haría', 'harías', 'haría', 'haríamos', 'haríais', 'harían'], 'Condicional')],
    ex: [['¿Podría hablar con el señor Martín?', 'Могу ли я поговорить с сеньором Мартином?'], ['Me gustaría dejar un mensaje.', 'Я бы хотел оставить сообщение.'], ['Deberías llamar a tu madre más a menudo.', 'Тебе стоило бы чаще звонить маме.'], ['Yo que tú, no aceptaría ese trabajo.', 'На твоём месте я бы не согласился на эту работу.'], ['Con más tiempo, aprendería a tocar el piano.', 'Будь у меня больше времени, я бы научился играть на пианино.'], ['Me dijo que me llamaría el lunes.', 'Он сказал, что позвонит мне в понедельник.'], ['¿Te importaría repetirlo?', 'Ты не мог бы повторить?']],
    err: [['¿Puedes ayudarme? (к незнакомому начальнику)', '¿Podría ayudarme?', 'Для вежливости — condicional + usted.'], ['Teneríamos / poderías', 'tendríamos / podrías', 'Основы как в Futuro.'], ['Me gustaría que vienes.', 'Me gustaría que vinieras.', 'После «me gustaría que» — subjuntivo (B1+). На уровне B1 лучше: Me gustaría verte.'], ['Yo que tú, no lo hago.', 'Yo que tú, no lo haría.', 'Совет-гипотеза → condicional.']],
    drill: [
      F('¿___ (usted, poder) repetir, por favor?', ['podría', 'podria'], ''),
      F('Me ___ (gustar) hablar con la directora.', ['gustaría', 'gustaria'], ''),
      F('___ (tú, deber) descansar más.', ['deberías', 'deberias'], ''),
      F('Yo que tú, no lo ___ (hacer).', ['haría', 'haria'], 'hacer → har-.'),
      F('Con más dinero, ___ (nosotros, viajar) por el mundo.', ['viajaríamos', 'viajariamos'], ''),
      F('Me dijo que ___ (venir) a las ocho.', ['vendría', 'vendria'], 'Будущее в прошлом.'),
      F('¿Te ___ (importar) cerrar la puerta?', ['importaría', 'importaria'], ''),
      M('«Я бы хотел кофе» (вежливо):', ['Quiero un café.', 'Querría un café.', 'Quise un café.'], 1)
    ]
  }],
  read: {
    title: 'Совет из журнала', img: '📰💬',
    text: 'Querida Elena: Tengo 32 años y trabajo en una empresa de marketing. Me pagan bien, pero trabajo doce horas al día y nunca tengo tiempo para mí. Me han ofrecido un puesto en una ONG: ganaría menos, pero tendría un horario normal. ¿Qué harías tú? — Javier. // Querido Javier: Yo en tu lugar, primero pensaría en lo que es importante para ti. Si el dinero no es lo más importante, deberías aceptar la oferta. Podrías hacer una lista con las ventajas y los inconvenientes. También te recomendaría hablar con alguien que trabaje en esa ONG. ¡Ánimo! — Elena.',
    tr: 'Дорогая Елена! Мне 32 года, я работаю в маркетинговой компании. Мне хорошо платят, но я работаю по двенадцать часов в день и никогда не имею времени на себя. Мне предложили должность в НКО: я бы зарабатывал меньше, но у меня был бы нормальный график. Что бы ты сделала? — Хавьер. // Дорогой Хавьер! На твоём месте я бы сначала подумала о том, что для тебя важно. Если деньги не самое главное, тебе стоило бы принять предложение. Ты мог бы составить список плюсов и минусов. Ещё я бы посоветовала тебе поговорить с кем-нибудь, кто работает в этой НКО. Держись! — Елена.',
    expr: [['me pagan bien', 'мне хорошо платят'], ['la ONG', 'НКО, некоммерческая организация'], ['ganar', 'зарабатывать'], ['las ventajas y los inconvenientes', 'плюсы и минусы'], ['¡Ánimo!', 'Держись! Не унывай!']],
    q: [M('Сколько часов работает Хавьер?', ['8', '10', '12'], 2), M('Что будет на новой работе?', ['Больше денег', 'Меньше денег, нормальный график', 'Больше часов'], 1), M('Что советует Елена в первую очередь?', ['Сразу уволиться', 'Подумать, что для него важно', 'Остаться'], 1), M('С кем ему стоит поговорить?', ['С начальником', 'С кем-то из НКО', 'С семьёй'], 1)],
    find: [F('Как в тексте «на твоём месте»? yo en tu ___', 'lugar'), F('Как в тексте «я бы зарабатывал»? ___ menos', 'ganaría')]
  },
  listen: {
    title: 'Звонок в офис', scene: '🏢☎️',
    lines: [['Secretaria', 'Editorial Planeta, ¿dígame?', 'Издательство «Планета», слушаю.'], ['Cliente', 'Buenos días. ¿Podría hablar con la señora Ortiz?', 'Доброе утро. Могу я поговорить с сеньорой Ортис?'], ['Secretaria', '¿De parte de quién?', 'Кто спрашивает?'], ['Cliente', 'De Daniel Vega, de la revista Lectura.', 'Даниэль Вега из журнала «Лектура».'], ['Secretaria', 'Lo siento, en este momento está en una reunión. ¿Quiere dejarle un mensaje?', 'Извините, сейчас она на совещании. Хотите оставить ей сообщение?'], ['Cliente', 'Sí. ¿Le importaría decirle que me llame? Me gustaría hablar con ella antes del viernes.', 'Да. Не могли бы вы передать, чтобы она мне перезвонила? Я хотел бы поговорить с ней до пятницы.'], ['Secretaria', 'Por supuesto. Se lo diré en cuanto salga.', 'Конечно. Передам, как только выйдет.']],
    q: [M('Кому звонит Даниэль?', ['Секретарю', 'Сеньоре Ортис', 'Директору журнала'], 1), M('Почему она не может подойти?', ['Её нет на работе', 'Она на совещании', 'Она в отпуске'], 1), M('До какого дня он хочет поговорить?', ['До понедельника', 'До пятницы', 'Сегодня'], 1)]
  },
  speak: [
    R('Телефонный звонок', 'Вы звоните в клинику, чтобы записаться к врачу.', [['Clínica Salud, ¿dígame?', 'me gustaría|me gustaria|quería|queria|podría|podria|cita', 'Buenos días, me gustaría pedir una cita con el dentista.'], ['¿Para qué día le vendría bien?', 'lunes|martes|miércoles|miercoles|jueves|viernes|mañana|manana|semana', 'El jueves por la tarde, si es posible.'], ['El jueves a las cinco. ¿Su nombre, por favor?', 'me llamo|soy|nombre', 'Me llamo Maksat Beisenov.'], ['Perfecto. ¿Algo más?', 'no|gracias|podría|podria', 'No, muchas gracias. Hasta el jueves.']]),
    S('reply', 'Mi jefe me grita todos los días. ¿Qué harías tú?', 'Дайте совет (yo que tú / deberías).', 'Yo que tú, hablaría con él. Y si no cambia, buscaría otro trabajo.', 'yo que tú|yo que tu|deberías|deberias|haría|haria|hablaría|hablaria'),
    S('answer', '¿Qué harías con un millón de euros?', 'Ответьте 3–4 предложениями в condicional.', 'Con un millón de euros, compraría una casa, viajaría por todo el mundo y ayudaría a mi familia.', '-ía|compraría|compraria|viajaría|viajaria'),
    S('answer', 'Попросите очень вежливо повторить номер.', '¿Podría…?', '¿Podría repetir el número, por favor?', 'podría|podria|importaría|importaria')
  ],
  ex: [
    T('Не могли бы вы мне помочь?', ['¿podría ayudarme?', 'podría ayudarme', 'podria ayudarme', '¿me podría ayudar?'], ''),
    T('На твоём месте я бы ей позвонил.', ['yo que tú, la llamaría', 'yo en tu lugar, la llamaría', 'yo que tu la llamaria', 'yo que tú la llamaría'], ''),
    X('Yo que tú, no lo hago.', 'Yo que tú, no lo haría.', 'Совет → condicional.'),
    X('¿Poderías cerrar la ventana?', '¿Podrías cerrar la ventana?', 'poder → podr-.')
  ]
});

LS({
  id: 'b1-4', lv: 3, mod: 'Желания и мнения', icon: '🌠', title: 'Deseos y consejos — Presente de Subjuntivo',
  goal: 'Выражать желания, просьбы и советы другим людям: quiero que, espero que, ojalá.',
  vocab: [
    ['querer que', 'хотеть, чтобы', 'керЕр ке', 'Quiero que vengas.', 'Я хочу, чтобы ты пришёл.', '🙏'],
    ['esperar que', 'надеяться, что', 'эсперАр ке', 'Espero que te guste.', 'Надеюсь, тебе понравится.', '🤞'],
    ['ojalá', 'хоть бы, дай бог', 'охалА', '¡Ojalá haga buen tiempo!', 'Хоть бы была хорошая погода!', '🌈'],
    ['pedir que', 'просить, чтобы', 'педИр ке', 'Te pido que me escuches.', 'Прошу тебя меня выслушать.', '🗣️'],
    ['recomendar que', 'рекомендовать', 'рекомендАр ке', 'Te recomiendo que vayas al médico.', 'Советую тебе пойти к врачу.', '👍'],
    ['aconsejar que', 'советовать', 'аконсехАр ке', 'Le aconsejo que descanse.', 'Советую вам отдохнуть.', '💡'],
    ['necesitar que', 'нуждаться, чтобы', 'неθеситАр ке', 'Necesito que me ayudes.', 'Мне нужно, чтобы ты мне помог.', '🆘'],
    ['¡Que te vaya bien!', 'Удачи! Всего хорошего!', 'ке те бАйя бьен', '¡Adiós y que te vaya bien!', 'Пока, удачи тебе!', '🍀'],
    ['¡Que aproveche!', 'Приятного аппетита!', 'ке апробЕче', '¡Que aproveche, chicos!', 'Приятного аппетита, ребята!', '🍽️'],
    ['¡Que lo pases bien!', 'Хорошо тебе провести время!', 'ке ло пАсес бьен', '¡Que lo pases bien en la fiesta!', 'Хорошо повеселиться на вечеринке!', '🎉'],
    ['¡Que te mejores!', 'Поправляйся!', 'ке те мехОрес', 'Descansa y que te mejores.', 'Отдыхай и поправляйся.', '💚'],
    ['¡Que cumplas muchos más!', 'Многих лет (на день рождения)!', 'ке кУмплас мУчос мас', '¡Feliz cumpleaños y que cumplas muchos más!', 'С днём рождения, многих лет!', '🎂'],
    ['la boda', 'свадьба', 'ла бОда', 'Espero que la boda salga perfecta.', 'Надеюсь, свадьба пройдёт идеально.', '💒'],
    ['el deseo', 'желание', 'эль десЕо', 'Pide un deseo.', 'Загадай желание.', '⭐'],
    ['prohibir / permitir', 'запрещать / разрешать', 'проибИр / пермитИр', 'Mis padres no me permiten que salga.', 'Родители не разрешают мне гулять.', '🚦']
  ],
  gr: [{
    id: 'g-subjuntivo', title: 'Presente de Subjuntivo — формы и желания',
    rule: '<p><b>Subjuntivo</b> — это наклонение для того, что <b>не является фактом</b>: желания, просьбы, советы, эмоции, сомнения.</p><p><b>Образование:</b> берём форму <b>yo</b> настоящего времени, убираем -o и добавляем «противоположные» окончания:</p><ul><li>-ar → <b>-e, -es, -e, -emos, -éis, -en</b>: hablo → hable</li><li>-er/-ir → <b>-a, -as, -a, -amos, -áis, -an</b>: como → coma, vivo → viva</li></ul><p>Неправильная форма yo сохраняется: tengo → <b>tenga</b>, hago → <b>haga</b>, salgo → <b>salga</b>, digo → <b>diga</b>, vengo → <b>venga</b>, conozco → <b>conozca</b>. Смена гласной как в presente: quiero → <b>quiera</b> (но queramos), puedo → <b>pueda</b>.</p><p>6 полностью неправильных: <b>ser → sea, ir → vaya, estar → esté, saber → sepa, haber → haya, dar → dé</b>.</p><p><b>Главное правило:</b> когда один человек хочет / просит / советует, чтобы <b>другой</b> что-то сделал: <b>глагол желания + que + subjuntivo</b>.</p><ul><li><i>Quiero ir</i> (я хочу пойти — тот же человек → инфинитив)</li><li><i>Quiero que <b>vayas</b></i> (я хочу, чтобы ты пошёл — разные люди → subjuntivo)</li></ul><p><b>Ojalá</b> (+ que) + subjuntivo — «хоть бы»: <i>Ojalá apruebe.</i></p><p>Пожелания с <b>que</b>: <i>¡Que tengas buen viaje! ¡Que descanses!</i></p><p>Отрицательный imperativo — тоже subjuntivo: <i>No vengas. No lo hagas.</i></p>',
    struct: 'querer / esperar / pedir / recomendar + QUE + subjuntivo (если субъекты разные) · Ojalá + subjuntivo',
    conj: [C('hablar', 'говорить', ['hable', 'hables', 'hable', 'hablemos', 'habléis', 'hablen'], 'Presente de Subjuntivo'), C('comer', 'есть', ['coma', 'comas', 'coma', 'comamos', 'comáis', 'coman'], 'Presente de Subjuntivo'), C('tener', 'иметь', ['tenga', 'tengas', 'tenga', 'tengamos', 'tengáis', 'tengan'], 'Presente de Subjuntivo'), C('ir', 'идти', ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'], 'Presente de Subjuntivo'), C('ser', 'быть', ['sea', 'seas', 'sea', 'seamos', 'seáis', 'sean'], 'Presente de Subjuntivo')],
    ex: [['Quiero que me llames esta noche.', 'Я хочу, чтобы ты позвонил мне сегодня вечером.'], ['Espero que tengas un buen viaje.', 'Надеюсь, у тебя будет хорошая поездка.'], ['El médico me recomienda que haga más deporte.', 'Врач советует мне больше заниматься спортом.'], ['¡Ojalá no llueva mañana!', 'Хоть бы завтра не было дождя!'], ['Mis padres quieren que estudie Medicina.', 'Родители хотят, чтобы я изучал медицину.'], ['Te pido que seas puntual.', 'Прошу тебя быть пунктуальным.'], ['¡Que te lo pases genial!', 'Желаю тебе отлично провести время!']],
    err: [['Quiero que vienes.', 'Quiero que vengas.', 'После querer que (разные лица) — subjuntivo.'], ['Quiero que yo vaya.', 'Quiero ir.', 'Один и тот же человек → инфинитив.'], ['Espero que tienes suerte.', 'Espero que tengas suerte.', 'esperar que + subjuntivo.'], ['Ojalá hace sol.', 'Ojalá haga sol.', 'ojalá + subjuntivo.'], ['Te recomiendo de ir.', 'Te recomiendo ir. / Te recomiendo que vayas.', 'Без de.']],
    drill: [
      F('Quiero que tú ___ (venir) a mi fiesta.', 'vengas', 'vengo → venga-.'),
      F('Espero que ___ (ella, estar) bien.', ['esté', 'este'], 'estar → esté.'),
      F('Ojalá ___ (hacer) buen tiempo mañana.', 'haga', 'hago → haga.'),
      F('Te recomiendo que ___ (ir) al médico.', 'vayas', 'ir → vaya.'),
      F('Mis padres quieren que yo ___ (ser) médico.', 'sea', 'ser → sea.'),
      F('Necesito que me ___ (tú, ayudar).', 'ayudes', '-ar → -e.'),
      F('Quiero ___ (ir) a la playa. (я сам)', 'ir', 'Тот же человек → инфинитив.'),
      M('«Надеюсь, тебе понравится»:', ['Espero que te gusta.', 'Espero que te guste.', 'Espero te gustar.'], 1)
    ]
  }],
  read: {
    title: 'Письмо сыну, который уезжает учиться', img: '✉️🎒',
    text: 'Querido Hugo: Mañana empiezas una nueva etapa en Salamanca y quiero que sepas que estamos muy orgullosos de ti. Tu padre y yo esperamos que disfrutes mucho de esta experiencia. Te pido solo algunas cosas: que comas bien, que no te acuestes demasiado tarde y que nos llames por lo menos una vez a la semana. Te recomiendo que conozcas a gente de otros países y que aproveches para viajar. Y, sobre todo, ojalá encuentres algo que te apasione de verdad. Te vamos a echar mucho de menos. ¡Que te vaya muy bien! Un beso enorme, mamá.',
    tr: 'Дорогой Уго! Завтра ты начинаешь новый этап в Саламанке, и я хочу, чтобы ты знал, что мы очень тобой гордимся. Мы с папой надеемся, что ты получишь много удовольствия от этого опыта. Прошу тебя только о нескольких вещах: чтобы ты хорошо питался, не ложился слишком поздно и звонил нам хотя бы раз в неделю. Советую тебе знакомиться с людьми из других стран и пользоваться возможностью путешествовать. И, главное, пусть ты найдёшь то, что тебя по-настоящему увлечёт. Мы будем очень по тебе скучать. Удачи тебе! Крепко целую, мама.',
    expr: [['la etapa', 'этап'], ['disfrutar de', 'наслаждаться'], ['por lo menos', 'по крайней мере'], ['aprovechar', 'воспользоваться'], ['apasionar', 'увлекать'], ['echar de menos', 'скучать по']],
    q: [M('Куда уезжает Уго?', ['В Мадрид', 'В Саламанку', 'За границу'], 1), M('Как часто он должен звонить?', ['Каждый день', 'Хотя бы раз в неделю', 'Раз в месяц'], 1), M('Что мама советует?', ['Знакомиться с людьми из других стран', 'Только учиться', 'Работать'], 0), M('Почему «que comas», а не «que comes»?', ['Это просьба → subjuntivo', 'Это прошлое', 'Ошибка'], 0)],
    find: [F('Как в тексте «будем скучать»? te vamos a echar de ___', 'menos'), F('Как в тексте «по крайней мере»? por lo ___', 'menos')]
  },
  listen: {
    title: 'Перед экзаменом', scene: '📚😬',
    lines: [['Marta', 'Mañana tengo el examen de conducir. ¡Estoy muy nerviosa!', 'Завтра у меня экзамен по вождению. Я очень нервничаю!'], ['Óscar', 'Tranquila. Te recomiendo que duermas bien esta noche.', 'Спокойно. Советую тебе хорошо выспаться сегодня.'], ['Marta', 'Ya, pero el examinador es muy estricto. Ojalá no me toque él.', 'Да, но экзаменатор очень строгий. Хоть бы мне не попался он.'], ['Óscar', 'Seguro que lo haces bien. ¿Quieres que te lleve en coche?', 'Уверен, у тебя всё получится. Хочешь, я тебя отвезу?'], ['Marta', 'Sí, por favor. Necesito que estés allí a las ocho.', 'Да, пожалуйста. Мне нужно, чтобы ты был там в восемь.'], ['Óscar', 'Hecho. ¡Que tengas mucha suerte!', 'Договорились. Удачи тебе!']],
    q: [M('Какой экзамен у Марты?', ['По английскому', 'По вождению', 'В университете'], 1), M('Что советует Оскар?', ['Повторить правила', 'Хорошо выспаться', 'Выпить кофе'], 1), M('Во сколько Оскар должен быть там?', ['В 7', 'В 8', 'В 9'], 1)]
  },
  speak: [
    S('answer', '¿Qué quieres que haga tu familia por ti?', 'Скажите 2 желания с quiero que + subjuntivo.', 'Quiero que mis padres estén sanos y que mi hermano me visite más.', 'quiero que|espero que'),
    S('reply', 'Me voy de viaje a Japón mañana.', 'Пожелайте хорошей поездки (que + subjuntivo).', '¡Qué bien! Que tengas buen viaje y que lo pases genial.', 'que tengas|que lo pases|que te vaya|que disfrutes'),
    S('reply', 'Últimamente duermo muy mal.', 'Дайте 2 совета: te recomiendo que / te aconsejo que.', 'Te recomiendo que no tomes café por la tarde y que hagas deporte.', 'te recomiendo que|te aconsejo que|es mejor que'),
    S('answer', 'Скажите, на что вы надеетесь в этом году (ojalá).', '', 'Ojalá pueda viajar a España este año.', 'ojalá|ojala'),
    S('build', 'espero / que / pronto / te / mejores', 'Составьте «Надеюсь, ты скоро поправишься».', 'Espero que te mejores pronto.', 'espero que;mejores')
  ],
  ex: [
    T('Я хочу, чтобы ты пришёл.', ['quiero que vengas'], ''),
    T('Хоть бы завтра было солнечно!', ['¡ojalá haga sol mañana!', 'ojalá haga sol mañana', 'ojala haga sol manana', 'ojalá mañana haga sol'], ''),
    X('Espero que tienes un buen día.', 'Espero que tengas un buen día.', 'esperar que + subjuntivo.'),
    X('Quiero que yo aprenda español.', 'Quiero aprender español.', 'Один субъект → инфинитив.')
  ]
});

LS({
  id: 'b1-5', lv: 3, mod: 'Желания и мнения', icon: '💬', title: 'Dar tu opinión — Мнение и эмоции',
  goal: 'Высказывать и аргументировать мнение, соглашаться и спорить, выражать эмоции.',
  vocab: [
    ['creo que / pienso que', 'я думаю, что', 'крЕо ке', 'Creo que tienes razón.', 'Думаю, ты прав.', '🤔'],
    ['no creo que', 'не думаю, что', 'но крЕо ке', 'No creo que sea buena idea.', 'Не думаю, что это хорошая идея.', '🙅'],
    ['en mi opinión / para mí', 'по моему мнению / для меня', 'эн ми опиньОн', 'En mi opinión, es demasiado caro.', 'По-моему, это слишком дорого.', '🗨️'],
    ['estoy de acuerdo', 'я согласен', 'эстОй де акуЭрдо', 'Estoy de acuerdo contigo.', 'Я с тобой согласен.', '🤝'],
    ['no estoy de acuerdo', 'я не согласен', 'но эстОй де акуЭрдо', 'No estoy de acuerdo en eso.', 'В этом я не согласен.', '✋'],
    ['es verdad que / es cierto que', 'правда, что', 'эс бердАд ке', 'Es verdad que es difícil.', 'Правда, что это сложно.', '✔️'],
    ['es importante que', 'важно, чтобы', 'эс импортАнте ке', 'Es importante que todos participen.', 'Важно, чтобы все участвовали.', '❗'],
    ['es mejor que', 'лучше, чтобы', 'эс мехОр ке', 'Es mejor que lo hablemos mañana.', 'Лучше обсудим это завтра.', '👌'],
    ['me alegra que', 'я рад, что', 'ме алЕгра ке', 'Me alegra que estés aquí.', 'Я рад, что ты здесь.', '😊'],
    ['me molesta que', 'меня раздражает, что', 'ме молЕста ке', 'Me molesta que llegue tarde.', 'Меня раздражает, что он опаздывает.', '😤'],
    ['me da miedo que', 'я боюсь, что', 'ме да мьЕдо ке', 'Me da miedo que se pierda.', 'Боюсь, что он потеряется.', '😨'],
    ['es una pena que', 'жаль, что', 'эс Уна пЕна ке', 'Es una pena que no puedas venir.', 'Жаль, что ты не можешь прийти.', '😞'],
    ['depende de', 'зависит от', 'депЭнде де', 'Depende del precio.', 'Зависит от цены.', '⚖️'],
    ['tener razón', 'быть правым', 'тенЕр рраθОн', 'Puede que tengas razón.', 'Возможно, ты прав.', '🎯'],
    ['por un lado… por otro lado', 'с одной стороны… с другой', 'пор ун лАдо', 'Por un lado es barato; por otro, es lejos.', 'С одной стороны, дёшево; с другой — далеко.', '🔀']
  ],
  gr: [{
    id: 'g-subj-opinion', title: 'Subjuntivo: мнение, оценка, эмоции',
    rule: '<p><b>1. Мнение.</b> Утвердительное мнение — <b>индикатив</b>: <i>Creo que <b>es</b> verdad. Pienso que <b>tienes</b> razón. Me parece que <b>va</b> a llover.</i> Отрицательное мнение — <b>subjuntivo</b>: <i>No creo que <b>sea</b> verdad. No pienso que <b>tengas</b> razón.</i></p><p><b>2. Оценка (es + прил. + que):</b> <i>es importante, es necesario, es mejor, es normal, es una pena, es increíble que</i> + <b>subjuntivo</b>: <i>Es importante que <b>duermas</b> bien.</i> Но констатация факта — индикатив: <i>es verdad / es cierto / es evidente / está claro que</i> + <b>индикатив</b>: <i>Es verdad que <b>es</b> caro.</i></p><p><b>3. Эмоции:</b> <i>me alegra, me molesta, me preocupa, me da miedo, me encanta, odio que</i> + <b>subjuntivo</b>: <i>Me alegra que <b>vengas</b>.</i> Если субъект тот же — инфинитив: <i>Me alegra verte.</i></p><p><b>4. Вероятность:</b> <i>quizás, tal vez, puede que</i> + subjuntivo: <i>Puede que <b>llegue</b> tarde.</i></p><p class="note">Формула: факт/утверждение → индикатив; отрицание мнения, оценка, эмоция, желание → subjuntivo.</p>',
    struct: 'Creo que + индикатив · No creo que + subjuntivo · Es importante que + subjuntivo · Me alegra que + subjuntivo · Es verdad que + индикатив',
    tbl: { h: ['Выражение', 'Наклонение', 'Пример'], r: [['creo / pienso / me parece que', 'индикатив', 'Creo que es una buena idea.'], ['no creo / no pienso que', 'subjuntivo', 'No creo que sea una buena idea.'], ['es verdad / es cierto / está claro que', 'индикатив', 'Está claro que tiene problemas.'], ['es importante / necesario / mejor que', 'subjuntivo', 'Es necesario que hablemos.'], ['me alegra / me molesta / me preocupa que', 'subjuntivo', 'Me preocupa que no coma.'], ['puede que / quizás', 'subjuntivo', 'Puede que tengas razón.']] },
    ex: [['Creo que el teletrabajo es el futuro.', 'Думаю, что удалёнка — это будущее.'], ['No creo que el gobierno cambie la ley.', 'Не думаю, что правительство изменит закон.'], ['Es importante que los niños lean.', 'Важно, чтобы дети читали.'], ['Me alegra que te guste el regalo.', 'Рад, что тебе нравится подарок.'], ['Es verdad que vivir en la ciudad es caro.', 'Правда, что жить в городе дорого.'], ['Me molesta que la gente hable por el móvil en el cine.', 'Меня раздражает, когда люди говорят по телефону в кино.'], ['Es una pena que no puedas venir.', 'Жаль, что ты не можешь прийти.']],
    err: [['Creo que sea verdad.', 'Creo que es verdad.', 'Утвердительное мнение → индикатив.'], ['No creo que es verdad.', 'No creo que sea verdad.', 'Отрицание мнения → subjuntivo.'], ['Es importante que duermes.', 'Es importante que duermas.', 'Оценка → subjuntivo.'], ['Me alegro que vienes.', 'Me alegro de que vengas. / Me alegra que vengas.', 'Эмоция → subjuntivo; alegrarse de que.'], ['Estoy de acuerdo con ti.', 'Estoy de acuerdo contigo.', 'con + ti = contigo.']],
    drill: [
      F('Creo que ___ (tú, tener) razón.', 'tienes', 'Утверждение → индикатив.'),
      F('No creo que ___ (ser) tan difícil.', 'sea', 'Отрицание → subjuntivo.'),
      F('Es importante que ___ (nosotros, hablar).', 'hablemos', ''),
      F('Me alegra que ___ (tú, estar) aquí.', ['estés', 'estes'], ''),
      F('Es verdad que ___ (ser) caro.', 'es', 'Факт → индикатив.'),
      F('Me molesta que mi vecino ___ (poner) la música alta.', 'ponga', 'pongo → ponga.'),
      F('Puede que ___ (llover) esta tarde.', 'llueva', ''),
      M('«Я с тобой согласен»:', ['Estoy de acuerdo con ti.', 'Estoy de acuerdo contigo.', 'Soy de acuerdo contigo.'], 1)
    ]
  }],
  read: {
    title: 'Дебаты: работать из дома или в офисе?', img: '🏠🆚🏢',
    text: 'ROSA: En mi opinión, el teletrabajo es mucho mejor. Creo que la gente es más productiva en casa porque no pierde tiempo en el transporte. Además, es importante que podamos conciliar la vida laboral y familiar. // MIGUEL: No estoy de acuerdo del todo. Es verdad que ahorramos tiempo, pero no creo que sea bueno trabajar siempre solo. Me preocupa que los jóvenes no aprendan de sus compañeros con experiencia. Para mí, es necesario que haya contacto humano. // ROSA: Puede que tengas razón en eso. Quizás lo ideal sea un modelo mixto: dos días en casa y tres en la oficina. // MIGUEL: Eso sí me parece una buena solución.',
    tr: 'РОСА: По-моему, удалённая работа гораздо лучше. Думаю, люди продуктивнее дома, потому что не теряют время на дорогу. Кроме того, важно, чтобы мы могли совмещать работу и семью. // МИГЕЛЬ: Я не совсем согласен. Правда, что мы экономим время, но не думаю, что хорошо всегда работать одному. Меня беспокоит, что молодые не учатся у опытных коллег. Для меня необходим человеческий контакт. // РОСА: Возможно, в этом ты прав. Может, идеальна смешанная модель: два дня дома и три в офисе. // МИГЕЛЬ: Вот это мне кажется хорошим решением.',
    expr: [['conciliar', 'совмещать'], ['la vida laboral', 'рабочая жизнь'], ['del todo', 'полностью'], ['el contacto humano', 'человеческое общение'], ['un modelo mixto', 'смешанная модель']],
    q: [M('Почему Роса за удалёнку?', ['Больше платят', 'Не теряют время на дорогу', 'Меньше работы'], 1), M('Что беспокоит Мигеля?', ['Что молодые не учатся у опытных', 'Что дома шумно', 'Деньги'], 0), M('К какому решению они приходят?', ['Только офис', 'Только дом', 'Смешанная модель'], 2), M('Почему «no creo que sea»?', ['Отрицание мнения → subjuntivo', 'Это прошлое', 'Это вопрос'], 0)],
    find: [F('Как в тексте «я не совсем согласен»? no estoy de acuerdo del ___', 'todo'), F('Как в тексте «возможно, ты прав»? puede que ___ razón', 'tengas')]
  },
  listen: {
    title: 'Спор о кино', scene: '🎬🍿',
    lines: [['Leo', '¿Qué te ha parecido la película?', 'Как тебе фильм?'], ['Nuria', 'Me ha encantado. Creo que es la mejor del año.', 'Мне очень понравился. Думаю, лучший в этом году.'], ['Leo', '¿En serio? No creo que sea tan buena. El final es muy previsible.', 'Серьёзно? Не думаю, что он такой хороший. Концовка очень предсказуемая.'], ['Nuria', 'Bueno, es verdad que el final no sorprende, pero los actores son fantásticos.', 'Ну, правда, что концовка не удивляет, но актёры потрясающие.'], ['Leo', 'En eso estoy de acuerdo contigo. Es una pena que el guion sea tan flojo.', 'Тут я с тобой согласен. Жаль, что сценарий такой слабый.']],
    q: [M('Что думает Нурия о фильме?', ['Лучший в году', 'Скучный', 'Средний'], 0), M('Что не нравится Лео?', ['Актёры', 'Предсказуемая концовка', 'Музыка'], 1), M('В чём они согласны?', ['Актёры потрясающие', 'Концовка хорошая', 'Сценарий сильный'], 0)]
  },
  speak: [
    S('answer', '¿Qué opinas de las redes sociales?', 'Выскажите мнение: creo que…, pero no creo que… + аргумент (3–4 предложения).', 'Creo que las redes sociales son útiles para comunicarse, pero no creo que sea sano usarlas todo el día. Es importante que los niños no pasen muchas horas con el móvil.', 'creo que|pienso que|en mi opinión|en mi opinion;que'),
    S('reply', 'Creo que aprender idiomas con aplicaciones es suficiente.', 'Не согласитесь и аргументируйте (no estoy de acuerdo / no creo que + subj).', 'No estoy de acuerdo. No creo que sea suficiente; es necesario que hables con personas reales.', 'no estoy de acuerdo|no creo que'),
    S('answer', '¿Qué te molesta de tu ciudad?', 'Me molesta que + subjuntivo.', 'Me molesta que haya tanto tráfico y que la gente no respete las normas.', 'me molesta que'),
    S('answer', '¿Qué es importante para aprender bien un idioma?', 'Es importante que + subjuntivo (2 идеи).', 'Es importante que practiques todos los días y que no tengas miedo de equivocarte.', 'es importante que|es necesario que|es mejor que'),
    R('Дискуссия', 'Обсудите с коллегой, стоит ли запрещать машины в центре города.', [['Yo creo que hay que prohibir los coches en el centro.', 'creo|estoy de acuerdo|no estoy de acuerdo|en mi opinión|en mi opinion', 'Estoy de acuerdo en parte, pero creo que depende de la ciudad.'], ['Pero la contaminación es un problema muy grave.', 'es verdad|tienes razón|tienes razon|sin embargo|pero', 'Es verdad, pero es importante que haya buen transporte público.'], ['Entonces, ¿qué propones?', 'propongo|creo que|sería|seria|es mejor que', 'Propongo que primero mejoren el metro y luego limiten los coches.']])
  ],
  ex: [
    T('Не думаю, что это правда.', ['no creo que sea verdad', 'no creo que sea cierto'], ''),
    T('Важно, чтобы ты пришёл.', ['es importante que vengas'], ''),
    X('Creo que sea una buena idea.', 'Creo que es una buena idea.', 'Утвердительное мнение → индикатив.'),
    X('No pienso que tienes razón.', 'No pienso que tengas razón.', 'Отрицание мнения → subjuntivo.')
  ]
});
