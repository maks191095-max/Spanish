/* ===================== LEVEL 3 · B1 (часть 2) ===================== */
LS({
  id: 'b1-6', lv: 3, mod: 'Гипотезы и связная речь', icon: '🔀', title: 'Si… — Условные предложения',
  goal: 'Говорить о реальных и воображаемых условиях: «если будет…», «если бы…».',
  vocab: [
    ['si', 'если', 'си', 'Si llueve, no salgo.', 'Если идёт дождь, я не выхожу.', '❓'],
    ['en caso de que', 'в случае если', 'эн кАсо де ке', 'En caso de que no venga, llámame.', 'Если он не придёт, позвони мне.', '🆘'],
    ['a no ser que', 'если только не', 'а но сер ке', 'Iré, a no ser que llueva.', 'Пойду, если только не будет дождя.', '🚫'],
    ['siempre que', 'при условии, что', 'сьЕмпре ке', 'Puedes salir siempre que vuelvas pronto.', 'Можешь пойти, если вернёшься рано.', '✅'],
    ['la lotería', 'лотерея', 'ла лотерИа', 'Si me tocara la lotería, dejaría de trabajar.', 'Если бы я выиграл в лотерею, бросил бы работу.', '🎰'],
    ['tocar (la lotería)', 'выиграть (в лотерею)', 'токАр', 'Nunca me toca nada.', 'Мне никогда ничего не выпадает.', '🍀'],
    ['ser rico', 'быть богатым', 'сер ррИко', 'Si fuera rico, compraría una isla.', 'Если бы я был богат, купил бы остров.', '💰'],
    ['el superpoder', 'суперсила', 'суперподЕр', 'Si tuviera un superpoder, volaría.', 'Если бы у меня была суперсила, я бы летал.', '🦸'],
    ['aprobar / suspender', 'сдать / провалить (экзамен)', 'апробАр / суспендЕр', 'Si estudias, aprobarás.', 'Если будешь учиться, сдашь.', '📝'],
    ['la condición', 'условие', 'ла кондиθьОн', 'Con una condición: me ayudas.', 'С одним условием: ты мне помогаешь.', '📜'],
    ['imaginar', 'представлять', 'имахинАр', 'Imagina que vives en una isla.', 'Представь, что ты живёшь на острове.', '💭'],
    ['de lo contrario / si no', 'иначе', 'де ло контрАрьо', 'Date prisa; si no, perderemos el tren.', 'Поторопись, иначе опоздаем на поезд.', '⚠️'],
    ['valer la pena', 'стоить того', 'балЕр ла пЕна', 'Si vas a Granada, vale la pena ver la Alhambra.', 'Если поедешь в Гранаду, стоит увидеть Альгамбру.', '💎'],
    ['arrepentirse', 'сожалеть', 'аррепентИрсе', 'Si no lo haces, te arrepentirás.', 'Если не сделаешь, пожалеешь.', '😣'],
    ['¿Qué harías si…?', 'Что бы ты сделал, если бы…?', 'ке арИас си', '¿Qué harías si perdieras el trabajo?', 'Что бы ты сделал, если бы потерял работу?', '🤷']
  ],
  gr: [{
    id: 'g-conditionals', title: 'Условные предложения',
    rule: '<p><b>Тип 1 — реальное условие</b> (возможно в настоящем/будущем):<br><b>Si + presente</b> → presente / futuro / imperativo / ir a<br><i>Si tengo tiempo, te <b>llamo</b> / te <b>llamaré</b>. Si tienes hambre, <b>come</b> algo.</i></p><p class="note">⚠️ После <b>si</b> («если») никогда не ставится Futuro и Presente de Subjuntivo: <i>Si <b>llueve</b></i>, а не «si lloverá» / «si llueva».</p><p><b>Тип 2 — нереальное / маловероятное условие</b> в настоящем («если бы»):<br><b>Si + Pretérito Imperfecto de Subjuntivo</b> → <b>Condicional</b><br><i>Si <b>tuviera</b> dinero, <b>viajaría</b> más.</i> — Если бы у меня были деньги, я бы больше путешествовал.</p><p><b>Imperfecto de Subjuntivo</b> (на B1 — для этой конструкции): берём форму <b>ellos</b> Indefinido, убираем <b>-ron</b> и добавляем <b>-ra, -ras, -ra, -ramos, -rais, -ran</b>:</p><ul><li>hablaron → habla<b>ra</b> · comieron → comie<b>ra</b> · vivieron → vivie<b>ra</b></li><li>tuvieron → tuviera · fueron → <b>fuera</b> (ser/ir) · hicieron → hiciera · pudieron → pudiera · estuvieron → estuviera · dijeron → dijera · hubo → hubiera</li></ul><p>Частое: <b>Si yo fuera tú…</b> = Yo que tú… (на твоём месте).</p><p>Порядок частей свободный: <i>Viajaría más si tuviera dinero.</i></p><p>Другие союзы условия (<b>en caso de que, a no ser que, siempre que</b>) требуют <b>subjuntivo</b>: <i>en caso de que llueva</i>.</p>',
    struct: 'Si + presente → presente / futuro / imperativo · Si + imperfecto de subjuntivo (-ra) → condicional (-ía)',
    conj: [C('tener', 'иметь', ['tuviera', 'tuvieras', 'tuviera', 'tuviéramos', 'tuvierais', 'tuvieran'], 'Imperfecto de Subjuntivo'), C('ser / ir', 'быть / идти', ['fuera', 'fueras', 'fuera', 'fuéramos', 'fuerais', 'fueran'], 'Imperfecto de Subjuntivo'), C('hablar', 'говорить', ['hablara', 'hablaras', 'hablara', 'habláramos', 'hablarais', 'hablaran'], 'Imperfecto de Subjuntivo')],
    ex: [['Si mañana hace sol, iremos a la playa.', 'Если завтра будет солнце, поедем на пляж.'], ['Si te duele, toma una pastilla.', 'Если болит, прими таблетку.'], ['Si hablas con ella, dile que la llamo luego.', 'Если поговоришь с ней, скажи, что я ей потом позвоню.'], ['Si tuviera más tiempo, aprendería a bailar.', 'Если бы у меня было больше времени, я бы научился танцевать.'], ['Si fuera tú, aceptaría la oferta.', 'На твоём месте я бы принял предложение.'], ['¿Qué harías si te tocara la lotería?', 'Что бы ты сделал, если бы выиграл в лотерею?'], ['Si vivieras en España, hablarías español todos los días.', 'Если бы ты жил в Испании, говорил бы по-испански каждый день.']],
    err: [['Si lloverá, no saldré.', 'Si llueve, no saldré.', 'После si нельзя Futuro.'], ['Si tendría dinero, viajaría.', 'Si tuviera dinero, viajaría.', 'После si нельзя Condicional — нужно -ra.'], ['Si tengo dinero, viajaría.', 'Si tuviera dinero, viajaría. / Si tengo dinero, viajaré.', 'Не смешивайте типы.'], ['Si yo sería tú…', 'Si yo fuera tú…', 'ser → fuera.']],
    drill: [
      F('Si ___ (llover), no iremos.', 'llueve', 'Тип 1: si + presente.'),
      F('Si tienes tiempo, ___ (llamar, imperativo tú) a tu abuela.', 'llama', ''),
      F('Si estudias, ___ (aprobar, futuro).', ['aprobarás', 'aprobaras'], ''),
      F('Si ___ (yo, tener) dinero, compraría una casa.', 'tuviera', 'Тип 2: -ra.'),
      F('Si fuera rico, ___ (viajar, yo) por todo el mundo.', ['viajaría', 'viajaria'], 'Тип 2 → condicional.'),
      F('Si yo ___ (ser) tú, hablaría con él.', 'fuera', ''),
      F('¿Qué ___ (tú, hacer) si perdieras el trabajo?', ['harías', 'harias'], ''),
      M('«Если бы я знал, я бы тебе сказал»:', ['Si sabría, te lo diría.', 'Si supiera, te lo diría.', 'Si sé, te lo diría.'], 1)
    ]
  }],
  read: {
    title: 'Опрос: если бы вы могли…', img: '📋✨',
    text: 'Preguntamos a cuatro personas: «¿Qué cambiarías en tu vida si pudieras?» // CARMEN, 45 años: «Si tuviera más tiempo libre, volvería a estudiar. Me encantaría hacer una carrera de Historia.» // DAVID, 23 años: «Si me tocara la lotería, no dejaría de trabajar, pero me compraría un piso. Ahora vivo con mis padres y es imposible ahorrar.» // AMPARO, 70 años: «Yo no cambiaría casi nada. Si volviera a nacer, me casaría con el mismo hombre.» // RAÚL, 35 años: «Si pudiera, viviría cerca del mar. Pero, si no encuentro trabajo allí, me quedaré en Madrid.»',
    tr: 'Мы спросили четырёх человек: «Что бы вы изменили в своей жизни, если бы могли?» // КАРМЕН, 45 лет: «Если бы у меня было больше свободного времени, я бы снова пошла учиться. Я бы с удовольствием получила историческое образование». // ДАВИД, 23 года: «Если бы я выиграл в лотерею, я бы не бросил работу, но купил бы квартиру. Сейчас я живу с родителями, и копить невозможно». // АМПАРО, 70 лет: «Я бы почти ничего не меняла. Если бы я родилась снова, вышла бы замуж за того же мужчину». // РАУЛЬ, 35 лет: «Если бы мог, жил бы у моря. Но если не найду там работу, останусь в Мадриде».',
    expr: [['volver a estudiar', 'снова учиться'], ['dejar de trabajar', 'бросить работу'], ['volver a nacer', 'родиться заново'], ['casarse con', 'жениться на / выйти замуж за'], ['quedarse', 'остаться']],
    q: [M('Что сделала бы Кармен?', ['Путешествовала бы', 'Снова пошла бы учиться', 'Переехала бы'], 1), M('Бросил бы Давид работу?', ['Да', 'Нет'], 1), M('Что изменила бы Ампаро?', ['Почти ничего', 'Мужа', 'Город'], 0), M('Почему Рауль говорит «si no encuentro… me quedaré» (тип 1)?', ['Это реальная возможность', 'Это нереальная мечта', 'Это прошлое'], 0)],
    find: [F('Как в тексте «если бы я мог» (Рауль)? si ___', 'pudiera'), F('Как в тексте «копить»? ___', 'ahorrar')]
  },
  listen: {
    title: 'Планы на выходные зависят от погоды', scene: '⛅🚲',
    lines: [['Eva', '¿Qué hacemos el sábado?', 'Что делаем в субботу?'], ['Toni', 'Si hace buen tiempo, podemos ir en bici a la sierra.', 'Если будет хорошая погода, можем поехать на велосипедах в горы.'], ['Eva', '¿Y si llueve?', 'А если пойдёт дождь?'], ['Toni', 'Si llueve, vamos al cine o nos quedamos en casa jugando.', 'Если дождь — идём в кино или остаёмся дома играть.'], ['Eva', 'Vale. Aunque, la verdad, si yo pudiera elegir, me iría a la playa todo el fin de semana.', 'Ладно. Хотя, честно, если бы я могла выбирать, уехала бы на пляж на все выходные.'], ['Toni', 'Y yo, si tuviera vacaciones, también. Pero el lunes trabajamos.', 'И я, если бы у меня был отпуск. Но в понедельник мы работаем.']],
    q: [M('Что они сделают при хорошей погоде?', ['Пойдут в кино', 'Поедут на велосипедах в горы', 'Поедут на пляж'], 1), M('А если дождь?', ['Кино или дома', 'Музей', 'Ресторан'], 0), M('Почему они не могут поехать на пляж?', ['Нет денег', 'В понедельник работа', 'Дождь'], 1)]
  },
  speak: [
    S('answer', '¿Qué harías si te tocara la lotería?', 'Ответьте 3–4 предложениями (condicional).', 'Si me tocara la lotería, compraría una casa para mis padres, viajaría por Latinoamérica y ahorraría el resto.', 'compraría|compraria|viajaría|viajaria|haría|haria|-ía'),
    S('answer', '¿Qué haces si no puedes dormir?', 'Тип 1: si + presente → presente.', 'Si no puedo dormir, leo un libro o escucho música tranquila.', 'si;leo|escucho|tomo|hago|veo|me levanto'),
    S('reply', 'Mi amigo me ha pedido dinero otra vez. No sé qué hacer.', 'Дайте совет: Si yo fuera tú…', 'Si yo fuera tú, hablaría con él claramente.', 'si yo fuera tú|si yo fuera tu|si fuera tú|si fuera tu'),
    S('answer', '¿Dónde vivirías si pudieras elegir cualquier lugar?', 'Ответьте с объяснением.', 'Si pudiera elegir, viviría en Valencia porque hace buen tiempo y está cerca del mar.', 'viviría|viviria')
  ],
  ex: [
    T('Если завтра будет дождь, я останусь дома.', ['si mañana llueve, me quedaré en casa', 'si llueve mañana, me quedaré en casa', 'si mañana llueve me quedo en casa', 'si manana llueve me quedare en casa'], ''),
    T('Если бы у меня было время, я бы читал больше.', ['si tuviera tiempo, leería más', 'si tuviera tiempo leeria mas', 'si tuviera tiempo, leería más libros'], ''),
    X('Si tendría tiempo, te ayudaría.', 'Si tuviera tiempo, te ayudaría.', 'После si — imperfecto de subjuntivo.'),
    X('Si mañana hará frío, me pondré el abrigo.', 'Si mañana hace frío, me pondré el abrigo.', 'После si — presente.')
  ]
});

LS({
  id: 'b1-7', lv: 3, mod: 'Гипотезы и связная речь', icon: '🧵', title: 'Frases complejas — Сложные предложения',
  goal: 'Строить длинные предложения: que, donde, lo que, cuando + subjuntivo, para que.',
  vocab: [
    ['que', 'который, что', 'ке', 'El libro que me dejaste es genial.', 'Книга, которую ты мне дал, классная.', '🔗'],
    ['donde', 'где (в котором)', 'дОнде', 'Es el bar donde nos conocimos.', 'Это бар, где мы познакомились.', '📍'],
    ['lo que', 'то, что', 'ло ке', 'Lo que más me gusta es viajar.', 'Что мне нравится больше всего — путешествовать.', '💡'],
    ['el que / la que', 'тот, который', 'эль ке', 'El que llega tarde paga.', 'Кто опаздывает, тот платит.', '👆'],
    ['quien', 'кто (тот, кто)', 'кьен', 'Es la persona con quien trabajo.', 'Это человек, с которым я работаю.', '🧑'],
    ['cuando + subj.', 'когда (в будущем)', 'куАндо', 'Cuando tenga tiempo, te llamaré.', 'Когда будет время, позвоню.', '⏳'],
    ['en cuanto', 'как только', 'эн куАнто', 'En cuanto llegue, te escribo.', 'Как только приеду, напишу.', '⚡'],
    ['hasta que', 'пока не, до тех пор пока', 'Аста ке', 'Espera aquí hasta que vuelva.', 'Жди здесь, пока я не вернусь.', '🛑'],
    ['antes de que', 'до того как', 'Антес де ке', 'Sal antes de que empiece a llover.', 'Выйди до того, как начнётся дождь.', '⏮️'],
    ['para que', 'чтобы (кто-то другой)', 'пАра ке', 'Te lo explico para que lo entiendas.', 'Объясняю, чтобы ты понял.', '🎯'],
    ['aunque', 'хотя; даже если', 'аУнке', 'Aunque está cansado, sigue trabajando.', 'Хотя он устал, продолжает работать.', '↔️'],
    ['mientras', 'пока, в то время как', 'мьЕнтрас', 'Mientras tú cocinas, yo pongo la mesa.', 'Пока ты готовишь, я накрою на стол.', '⏱️'],
    ['el sitio / el lugar', 'место', 'эль сИтьо', 'Busco un sitio donde pueda trabajar tranquilo.', 'Ищу место, где можно спокойно работать.', '🗺️'],
    ['alguien que', 'кто-то, кто', 'Альгьен ке', 'Busco a alguien que hable chino.', 'Ищу кого-то, кто говорит по-китайски.', '🔍'],
    ['tan pronto como', 'как только', 'тан прОнто кОмо', 'Tan pronto como lo sepa, te aviso.', 'Как только узнаю, сообщу.', '📣']
  ],
  gr: [{
    id: 'g-complex', title: 'Сложные предложения: относительные и временные',
    rule: '<p><b>1. Относительные слова</b> соединяют два предложения о одном предмете:</p><ul><li><b>que</b> — самое частое: <i>la chica que vive aquí</i> (девушка, которая), <i>el coche que compré</i>.</li><li><b>donde</b> — для места: <i>la ciudad donde nací</i>.</li><li><b>lo que</b> — «то, что» (абстрактно): <i>No entiendo lo que dices.</i></li><li>с предлогом: <b>el/la/los/las que</b> или <b>quien</b> для людей: <i>la amiga con la que viajé = con quien viajé</i>.</li></ul><p><b>2. Индикатив или subjuntivo в относительном предложении:</b> если предмет <b>известен / существует</b> — индикатив: <i>Tengo un amigo que <b>habla</b> chino.</i> Если предмет <b>неизвестен / ищем / не существует</b> — subjuntivo: <i>Busco a alguien que <b>hable</b> chino. No hay nadie que lo <b>sepa</b>.</i></p><p><b>3. Временные союзы</b> (cuando, en cuanto, hasta que, mientras, tan pronto como):</p><ul><li>о <b>будущем</b> → <b>subjuntivo</b>: <i>Cuando <b>llegue</b> a casa, te llamaré.</i></li><li>о привычке или прошлом → индикатив: <i>Cuando <b>llego</b> a casa, ceno. Cuando <b>llegué</b>, cené.</i></li><li><b>antes de que</b> — всегда subjuntivo.</li></ul><p class="note">⚠️ В вопросе «¿Cuándo vienes?» — индикатив. Subjuntivo только в придаточном о будущем: «Cuando vengas, …».</p><p><b>4. Цель:</b> <b>para + инфинитив</b> (тот же человек): <i>Estudio para aprobar.</i> <b>para que + subjuntivo</b> (другой человек): <i>Te ayudo para que apruebes.</i></p><p><b>5. Aunque</b> + индикатив (факт: «хотя») / + subjuntivo (гипотеза: «даже если»): <i>Aunque llueve, salgo</i> (дождь идёт) / <i>Aunque llueva, saldré</i> (даже если пойдёт).</p>',
    struct: 'cuando / en cuanto / hasta que + subjuntivo → будущее · para que + subjuntivo · busco algo que + subjuntivo',
    tbl: { h: ['Конструкция', 'Индикатив (факт)', 'Subjuntivo (будущее / неизвестное)'], r: [['cuando', 'Cuando llego, ceno.', 'Cuando llegue, cenaré.'], ['que (относит.)', 'Tengo un piso que tiene terraza.', 'Busco un piso que tenga terraza.'], ['aunque', 'Aunque llueve, salgo.', 'Aunque llueva, saldré.'], ['para', 'para + inf.: Vengo para ayudar.', 'para que: Vengo para que me ayudes.']] },
    ex: [['El restaurante donde cenamos ayer era muy caro.', 'Ресторан, где мы ужинали вчера, был очень дорогим.'], ['Lo que necesito es descansar.', 'Что мне нужно — это отдохнуть.'], ['Busco un piso que tenga balcón.', 'Ищу квартиру с балконом (которая имела бы).'], ['Cuando termine el proyecto, me iré de vacaciones.', 'Когда закончу проект, уйду в отпуск.'], ['Te lo repito para que no lo olvides.', 'Повторяю, чтобы ты не забыл.'], ['No me iré hasta que me lo expliques.', 'Не уйду, пока ты мне это не объяснишь.'], ['Aunque no me guste, lo haré.', 'Даже если мне не понравится, я это сделаю.']],
    err: [['Cuando llegaré a casa, te llamo.', 'Cuando llegue a casa, te llamo.', 'cuando + будущее → subjuntivo, не futuro.'], ['Busco un piso que tiene jardín (любой).', 'Busco un piso que tenga jardín.', 'Неизвестный предмет → subjuntivo.'], ['Te lo explico para que entender.', 'Te lo explico para que lo entiendas.', 'para que + subjuntivo.'], ['No entiendo que dices.', 'No entiendo lo que dices.', '«то, что» = lo que.'], ['El chico que con él trabajo', 'El chico con el que trabajo', 'Предлог ставится перед относительным словом.']],
    drill: [
      F('Cuando ___ (yo, terminar), te llamo.', 'termine', 'Будущее → subjuntivo.'),
      F('En cuanto ___ (tú, llegar), avísame.', 'llegues', 'g → gu.'),
      F('Busco a alguien que ___ (saber) inglés.', 'sepa', 'Неизвестный человек → subjuntivo.'),
      F('Tengo un amigo que ___ (saber) cinco idiomas.', 'sabe', 'Существующий → индикатив.'),
      F('No entiendo ___ que dices.', 'lo', '«то, что».'),
      F('Es la ciudad ___ nací.', 'donde', ''),
      F('Te lo explico para que lo ___ (tú, entender).', 'entiendas', ''),
      F('Cuando ___ (yo, ser) niño, vivía en Almaty.', 'era', 'Прошлое → индикатив.')
    ]
  }],
  read: {
    title: 'Объявление: ищем соседа по квартире', img: '🏠🔎',
    text: 'Somos dos chicas de 27 y 29 años que trabajamos en el centro de Málaga. Buscamos a una persona que sea tranquila, ordenada y que no fume. La habitación que alquilamos es exterior y tiene un armario grande. El piso está en un barrio donde hay de todo: tiendas, bares y una parada de autobús que va directamente a la playa. Lo que más valoramos es la buena convivencia. Si te interesa, escríbenos. Cuando recibamos tu mensaje, te llamaremos para que vengas a ver el piso. La habitación estará libre en cuanto termine el mes.',
    tr: 'Мы две девушки 27 и 29 лет, работаем в центре Малаги. Ищем человека, который был бы спокойным, аккуратным и не курил. Комната, которую мы сдаём, выходит окнами на улицу, в ней большой шкаф. Квартира в районе, где есть всё: магазины, бары и автобусная остановка, откуда автобус идёт прямо на пляж. Больше всего мы ценим хорошее совместное проживание. Если интересно, напиши нам. Когда получим твоё сообщение, позвоним, чтобы ты пришёл посмотреть квартиру. Комната освободится, как только закончится месяц.',
    expr: [['ordenado', 'аккуратный'], ['exterior', 'с окнами на улицу'], ['hay de todo', 'есть всё'], ['valorar', 'ценить'], ['la convivencia', 'совместное проживание']],
    q: [M('Каким должен быть сосед?', ['Весёлым и общительным', 'Спокойным, аккуратным, некурящим', 'Студентом'], 1), M('Что есть рядом с домом?', ['Университет', 'Остановка автобуса до пляжа', 'Метро'], 1), M('Когда освободится комната?', ['Сразу', 'В конце месяца', 'Через год'], 1), M('Почему «que sea tranquila», а не «que es»?', ['Человек пока неизвестен → subjuntivo', 'Это прошлое', 'Это вопрос'], 0)],
    find: [F('Как в тексте «то, что больше всего мы ценим»? ___ que más valoramos', 'lo'), F('Как в тексте «как только закончится»? en cuanto ___', 'termine')]
  },
  listen: {
    title: 'Сообщение на автоответчике', scene: '📞📝',
    lines: [['Jaime', 'Hola, Clara, soy Jaime. Te llamo por lo del viaje.', 'Привет, Клара, это Хайме. Звоню насчёт поездки.'], ['Jaime', 'He encontrado un hotel que está justo en el centro y que no es muy caro.', 'Я нашёл отель, который прямо в центре и не очень дорогой.'], ['Jaime', 'Pero necesito que me confirmes las fechas antes de que se acaben las habitaciones.', 'Но мне нужно, чтобы ты подтвердила даты, пока не закончились номера.'], ['Jaime', 'Cuando escuches este mensaje, llámame, ¿vale? Estaré en casa hasta que salga a trabajar, a las cuatro.', 'Когда прослушаешь это сообщение, позвони мне, ладно? Я буду дома, пока не уйду на работу, в четыре.']],
    q: [M('Что нашёл Хайме?', ['Квартиру', 'Отель в центре', 'Билеты'], 1), M('Что нужно от Клары?', ['Подтвердить даты', 'Заплатить', 'Забронировать самой'], 0), M('До скольки Хайме будет дома?', ['До 2', 'До 4', 'До 6'], 1)]
  },
  speak: [
    S('describe', 'Describe tu casa ideal.', 'Используйте: quiero una casa que + subjuntivo, donde…, lo que más…', 'Quiero una casa que tenga jardín y que esté cerca del mar. Lo que más me importa es la luz.', 'que tenga|que esté|que este|que sea|donde|lo que'),
    S('answer', '¿Qué harás cuando termines este curso?', 'Cuando + subjuntivo, futuro.', 'Cuando termine este curso, viajaré a España y hablaré con la gente.', 'cuando termine|cuando acabe'),
    S('answer', '¿Qué es lo que más te gusta de tu trabajo?', 'Начните с Lo que más me gusta…', 'Lo que más me gusta de mi trabajo es que aprendo cosas nuevas.', 'lo que más|lo que mas'),
    S('build', 'en cuanto / llegue / te / llamo', 'Составьте «Как только приеду, позвоню тебе».', 'En cuanto llegue, te llamo.', 'en cuanto llegue;te llamo')
  ],
  ex: [
    T('Когда у меня будет время, я тебе позвоню.', ['cuando tenga tiempo, te llamaré', 'cuando tenga tiempo te llamo', 'cuando tenga tiempo te llamaré', 'cuando tenga tiempo, te llamo'], ''),
    T('Ищу работу, которая была бы интересной.', ['busco un trabajo que sea interesante'], ''),
    X('Cuando llegaré, te escribo.', 'Cuando llegue, te escribo.', 'cuando + будущее → subjuntivo.'),
    X('No entiendo que quieres.', 'No entiendo lo que quieres.', '«то, что» = lo que.')
  ]
});

LS({
  id: 'b1-8', lv: 3, mod: 'Гипотезы и связная речь', icon: '🔗', title: 'Conectores — Связующие слова',
  goal: 'Связно и логично строить рассказ и аргументацию: además, sin embargo, por eso, aunque…',
  vocab: [
    ['además', 'кроме того', 'адемАс', 'Es barato y, además, está cerca.', 'Это дёшево и к тому же близко.', '➕'],
    ['sin embargo', 'однако', 'син эмбАрго', 'Es caro; sin embargo, vale la pena.', 'Это дорого; однако оно того стоит.', '↩️'],
    ['por eso', 'поэтому', 'пор Эсо', 'Llovía, por eso no salimos.', 'Шёл дождь, поэтому мы не вышли.', '➡️'],
    ['por lo tanto / así que', 'следовательно / так что', 'пор ло тАнто / асИ ке', 'No hay tiempo, así que date prisa.', 'Времени нет, так что поторопись.', '∴'],
    ['porque / como', 'потому что / так как (в начале)', 'пОрке / кОмо', 'Como no tenía dinero, no fui.', 'Так как у меня не было денег, я не пошёл.', '❔'],
    ['ya que / puesto que', 'поскольку', 'йа ке / пуЭсто ке', 'Ya que estás aquí, ayúdame.', 'Раз уж ты здесь, помоги мне.', '🧩'],
    ['en cambio', 'зато, напротив', 'эн кАмбьо', 'Yo soy tímido; mi hermana, en cambio, es muy abierta.', 'Я застенчивый, а моя сестра, напротив, очень открытая.', '🔄'],
    ['aunque', 'хотя', 'аУнке', 'Aunque es tarde, seguimos trabajando.', 'Хотя поздно, мы продолжаем работать.', '〰️'],
    ['primero / luego / finalmente', 'сначала / потом / наконец', 'примЕро / луЭго / финальмЕнте', 'Finalmente, encontramos el hotel.', 'Наконец мы нашли отель.', '🔢'],
    ['por un lado / por otro (lado)', 'с одной стороны / с другой', 'пор ун лАдо', 'Por un lado es útil; por otro, es caro.', 'С одной стороны, полезно; с другой — дорого.', '⚖️'],
    ['es decir', 'то есть', 'эс деθИр', 'Llego el día 5, es decir, el lunes.', 'Приезжаю 5-го, то есть в понедельник.', '🟰'],
    ['por ejemplo', 'например', 'пор эхЭмпло', 'Me gustan los deportes, por ejemplo, el tenis.', 'Я люблю спорт, например теннис.', '📌'],
    ['en resumen / en conclusión', 'итак / в заключение', 'эн рресУмен', 'En resumen, fue un buen año.', 'Итак, это был хороший год.', '🏁'],
    ['de hecho', 'на самом деле, фактически', 'де Эчо', 'De hecho, ya lo sabía.', 'На самом деле я уже знал.', '📊'],
    ['a pesar de', 'несмотря на', 'а песАр де', 'A pesar de la lluvia, fuimos a la playa.', 'Несмотря на дождь, мы пошли на пляж.', '🌧️']
  ],
  gr: [{
    id: 'g-connectors', title: 'Связующие слова (conectores)',
    rule: '<p>Коннекторы делают речь связной и «взрослой». Разделим их по функциям:</p><ul><li><b>Добавление:</b> y, también, además, incluso (даже), no solo… sino también.</li><li><b>Противопоставление:</b> pero, sin embargo, en cambio, aunque, a pesar de (+ сущ./инф.), mientras que.</li><li><b>Причина:</b> porque (в середине), <b>como</b> (только в начале фразы!), ya que, puesto que, debido a (+ сущ.).</li><li><b>Следствие:</b> por eso, así que, por lo tanto, por consiguiente.</li><li><b>Порядок:</b> primero, en primer lugar, después, luego, a continuación, finalmente, por último.</li><li><b>Пример / пояснение:</b> por ejemplo, es decir, o sea.</li><li><b>Вывод:</b> en resumen, en conclusión, en definitiva, al fin y al cabo.</li></ul><p><b>Важные нюансы:</b></p><ul><li><b>Pero vs sino:</b> после отрицания и замены — <b>sino</b>: <i>No es rojo, <b>sino</b> azul.</i> Иначе — pero: <i>No es caro, pero es feo.</i></li><li><b>Porque vs como:</b> <i>No fui <b>porque</b> estaba cansado</i> = <i><b>Como</b> estaba cansado, no fui.</i> «Porque» в начале фразы звучит как ответ на вопрос.</li><li><b>A pesar de</b> + существительное / инфинитив: <i>a pesar del frío, a pesar de estar cansado</i>; <b>aunque</b> + предложение.</li></ul>',
    struct: 'Идея 1. + Además / Sin embargo / Por eso + идея 2. · Como + причина, следствие. · No X, sino Y.',
    tbl: { h: ['Функция', 'Коннекторы', 'Пример'], r: [['добавить', 'además, también, incluso', 'Es bonito y, además, barato.'], ['противопоставить', 'pero, sin embargo, en cambio, aunque', 'Es caro; sin embargo, lo compro.'], ['причина', 'porque, como, ya que', 'Como llovía, nos quedamos.'], ['следствие', 'por eso, así que, por lo tanto', 'Estaba cansado, así que me acosté.'], ['порядок', 'primero, luego, por último', 'Primero leemos y luego hablamos.'], ['вывод', 'en resumen, en conclusión', 'En conclusión, es una buena idea.']] },
    ex: [['El piso es pequeño; sin embargo, es muy luminoso.', 'Квартира маленькая; однако очень светлая.'], ['Como no sabía la dirección, llamé a Pablo.', 'Так как я не знал адрес, позвонил Пабло.'], ['No vive en Madrid, sino en Toledo.', 'Он живёт не в Мадриде, а в Толедо.'], ['A pesar del tráfico, llegamos a tiempo.', 'Несмотря на пробки, мы приехали вовремя.'], ['Estudia mucho; por eso habla tan bien.', 'Он много учится, поэтому так хорошо говорит.'], ['Además de trabajar, estudia por las noches.', 'Помимо работы, он учится по вечерам.'], ['En resumen, el viaje fue un éxito.', 'Итак, поездка удалась.']],
    err: [['No es rojo, pero azul.', 'No es rojo, sino azul.', 'Замена после отрицания → sino.'], ['Porque estaba cansado, no fui.', 'Como estaba cansado, no fui.', 'В начале фразы причина — como.'], ['A pesar de que el frío…', 'A pesar del frío…', 'a pesar de + существительное.'], ['Sin embargo que es caro…', 'Aunque es caro…', 'sin embargo не присоединяет придаточное.']],
    drill: [
      F('No es mi hermano, ___ mi primo.', 'sino', ''),
      F('___ no tenía dinero, no compré nada. (так как)', 'como', 'Причина в начале → como.'),
      F('Hacía frío; ___, fuimos a la playa. (однако)', 'sin embargo', ''),
      F('Estaba muy cansado, ___ me acosté pronto. (поэтому)', ['por eso', 'así que', 'asi que'], ''),
      F('A pesar ___ la lluvia, salimos.', 'de', ''),
      F('Es barato y, ___, está muy cerca. (кроме того)', ['además', 'ademas'], ''),
      M('Выберите правильно:', ['Aunque llovía, fuimos al parque.', 'Sin embargo llovía, fuimos al parque.'], 0),
      M('«Я, напротив, люблю зиму» (контраст):', ['Yo, por eso, prefiero el invierno.', 'Yo, en cambio, prefiero el invierno.'], 1)
    ]
  }],
  read: {
    title: 'Эссе: плюсы и минусы туризма', img: '📝🌍',
    text: 'El turismo es una de las industrias más importantes de España. Por un lado, crea millones de puestos de trabajo y, además, permite que muchas personas conozcan otras culturas. De hecho, en muchas regiones es la principal fuente de ingresos. Sin embargo, el turismo masivo también tiene consecuencias negativas. En primer lugar, los alquileres en el centro de las ciudades han subido muchísimo, ya que muchos pisos se alquilan a turistas. Por eso, los vecinos tienen que mudarse a otros barrios. En segundo lugar, algunos lugares naturales sufren por el exceso de visitantes. En conclusión, el turismo no es bueno ni malo en sí mismo, sino que necesita una buena gestión.',
    tr: 'Туризм — одна из важнейших отраслей Испании. С одной стороны, он создаёт миллионы рабочих мест и, кроме того, позволяет многим людям познавать другие культуры. На самом деле во многих регионах это главный источник дохода. Однако массовый туризм имеет и негативные последствия. Во-первых, аренда в центре городов сильно выросла, поскольку многие квартиры сдаются туристам. Поэтому жителям приходится переезжать в другие районы. Во-вторых, некоторые природные места страдают от избытка посетителей. В заключение: туризм сам по себе ни хорош, ни плох — ему нужно хорошее управление.',
    expr: [['el puesto de trabajo', 'рабочее место'], ['la fuente de ingresos', 'источник дохода'], ['masivo', 'массовый'], ['subir', 'расти, подниматься'], ['el exceso', 'избыток'], ['la gestión', 'управление']],
    q: [M('Какой плюс туризма упоминается первым?', ['Чистота городов', 'Рабочие места', 'Низкие цены'], 1), M('Почему выросла аренда?', ['Квартиры сдают туристам', 'Мало домов', 'Инфляция'], 0), M('Что происходит с жителями?', ['Переезжают в другие районы', 'Богатеют', 'Открывают бизнес'], 0), M('Какой вывод автора?', ['Туризм плох', 'Туризм хорош', 'Нужно хорошее управление'], 2), M('Какой коннектор вводит противопоставление?', ['además', 'sin embargo', 'de hecho'], 1)],
    find: [F('Как в тексте «во-первых»? en primer ___', 'lugar'), F('Как в тексте «поскольку»? ___ que', 'ya')]
  },
  listen: {
    title: 'Почему ты переехал?', scene: '📦🚚',
    lines: [['Paula', '¿Y por qué te mudaste a Barcelona?', 'А почему ты переехал в Барселону?'], ['Hugo', 'Bueno, como en mi ciudad no había trabajo de lo mío, empecé a buscar fuera.', 'Ну, так как в моём городе не было работы по специальности, я начал искать в другом месте.'], ['Hugo', 'Además, mi novia ya vivía aquí, así que la decisión fue fácil.', 'Кроме того, моя девушка уже жила здесь, так что решение было простым.'], ['Paula', '¿Y no echas de menos tu pueblo?', 'А не скучаешь по своему городку?'], ['Hugo', 'Sí, a veces. Sin embargo, aquí tengo muchas más oportunidades. En resumen, estoy contento.', 'Иногда. Однако здесь у меня гораздо больше возможностей. В общем, я доволен.']],
    q: [M('Первая причина переезда:', ['Не было работы по специальности', 'Климат', 'Учёба'], 0), M('Вторая причина:', ['Девушка жила там', 'Родители', 'Друзья'], 0), M('Доволен ли Уго?', ['Да', 'Нет', 'Не знает'], 0)]
  },
  speak: [
    S('describe', '¿Ventajas y desventajas de vivir en una gran ciudad?', 'Мини-эссе устно: por un lado…, además…, sin embargo…, en conclusión…', 'Por un lado, en una gran ciudad hay muchas oportunidades y, además, mucha cultura. Sin embargo, la vida es cara y hay mucho ruido. En conclusión, depende de lo que busques.', 'por un lado|además|ademas;sin embargo|pero|en cambio;en conclusión|en conclusion|en resumen'),
    S('answer', '¿Por qué estudias español?', 'Объясните 2 причины с como / porque / además.', 'Estudio español porque me encanta viajar. Además, mi empresa trabaja con clientes de Latinoamérica.', 'porque|como|ya que;además|ademas|también|tambien'),
    S('reply', '¿Tu jefe es de Madrid?', 'Ответьте отрицательно, используя sino.', 'No, no es de Madrid, sino de Sevilla.', 'sino'),
    S('answer', 'Cuenta qué hiciste ayer usando conectores de orden.', 'Primero…, luego…, después…, finalmente…', 'Primero desayuné, luego fui a trabajar, después comí con un amigo y finalmente estudié español.', 'primero;luego|después|despues;finalmente|por último|por ultimo|al final')
  ],
  ex: [
    T('Это не мой телефон, а твой.', ['no es mi móvil, sino el tuyo', 'no es mi teléfono, sino el tuyo', 'no es mi movil sino el tuyo'], ''),
    T('Так как было поздно, мы взяли такси.', ['como era tarde, cogimos un taxi', 'como era tarde, tomamos un taxi', 'como era tarde cogimos un taxi', 'como era tarde tomamos un taxi'], ''),
    X('No quiero té, pero café.', 'No quiero té, sino café.', 'Замена после отрицания → sino.'),
    X('Porque llovía, no salimos.', 'Como llovía, no salimos.', 'Причина в начале → como.')
  ]
});

LS({
  id: 'b1-9', lv: 3, mod: 'Поддерживаем разговор', icon: '🗯️', title: 'Me dijo que… — Косвенная речь',
  goal: 'Передавать чужие слова, вопросы и просьбы: dice que, me preguntó si, me pidió que.',
  vocab: [
    ['decir que', 'сказать, что', 'деθИр ке', 'Ana dice que viene luego.', 'Ана говорит, что придёт позже.', '💬'],
    ['contar', 'рассказывать', 'контАр', 'Me contó que se había casado.', 'Он рассказал мне, что женился.', '📢'],
    ['explicar', 'объяснять', 'эксплькАр', 'Nos explicó que el vuelo estaba cancelado.', 'Он объяснил нам, что рейс отменён.', '👨‍🏫'],
    ['preguntar si', 'спросить, ли', 'прегунтАр си', 'Me preguntó si quería café.', 'Он спросил, хочу ли я кофе.', '❓'],
    ['pedir que', 'попросить, чтобы', 'педИр ке', 'Me pidió que la llamara.', 'Она попросила, чтобы я ей позвонил.', '🙏'],
    ['comentar', 'заметить, сказать', 'коментАр', 'Comentó que estaba cansado.', 'Он заметил, что устал.', '🗨️'],
    ['avisar', 'предупредить, сообщить', 'абисАр', 'Me avisó de que llegaría tarde.', 'Он предупредил, что опоздает.', '📣'],
    ['quejarse de', 'жаловаться на', 'кехАрсе де', 'Se quejó de que había mucho ruido.', 'Он жаловался, что очень шумно.', '😤'],
    ['el rumor / el cotilleo', 'слух / сплетня', 'ррумОр / котийЕо', 'Es solo un cotilleo.', 'Это просто сплетня.', '🤫'],
    ['según él / ella', 'по его / её словам', 'сегУн эль', 'Según ella, el examen fue fácil.', 'По её словам, экзамен был лёгким.', '📎'],
    ['al parecer', 'по-видимому', 'аль парэθЕр', 'Al parecer, se van a mudar.', 'По-видимому, они переезжают.', '👀'],
    ['¿qué te ha dicho?', 'что он тебе сказал?', 'ке те а дИчо', '¿Qué te ha dicho el médico?', 'Что тебе сказал врач?', '🩺'],
    ['ese día / al día siguiente', 'в тот день / на следующий день', 'Эсе дИа / аль дИа сигьЕнте', 'Dijo que vendría al día siguiente.', 'Он сказал, что придёт на следующий день.', '📆'],
    ['allí / aquel', 'там / тот', 'айИ / акЕль', 'Dijo que allí hacía calor.', 'Сказал, что там жарко.', '👉'],
    ['repetir', 'повторять', 'ррепетИр', '¿Me lo puedes repetir?', 'Можешь мне это повторить?', '🔁']
  ],
  gr: [{
    id: 'g-reported', title: 'Косвенная речь — основы',
    rule: '<p><b>1. Если глагол-вводка в настоящем</b> (dice, pregunta) — времена <b>не меняются</b>: «Estoy cansado» → <i>Dice que <b>está</b> cansado.</i></p><p><b>2. Если вводка в прошлом</b> (dijo, me contó, explicó) — времена «сдвигаются назад»:</p><ul><li>presente → <b>imperfecto</b>: «Vivo aquí» → <i>Dijo que <b>vivía</b> allí.</i></li><li>perfecto / indefinido → <b>pluscuamperfecto</b> (indefinido можно оставить): «He terminado» → <i>Dijo que <b>había terminado</b>.</i></li><li>futuro → <b>condicional</b>: «Iré» → <i>Dijo que <b>iría</b>.</i></li><li>ir a + inf. → <b>iba a</b> + inf.: «Voy a llamar» → <i>Dijo que <b>iba a</b> llamar.</i></li><li>imperfecto, pluscuamperfecto, condicional — <b>не меняются</b>.</li></ul><p><b>3. Вопросы:</b> да/нет → <b>preguntar si</b>: «¿Tienes hambre?» → <i>Me preguntó <b>si</b> tenía hambre.</i> С вопросительным словом — сохраняем его (с ударением!): «¿Dónde vives?» → <i>Me preguntó <b>dónde</b> vivía.</i></p><p><b>4. Просьбы и приказы:</b> imperativo → <b>que + subjuntivo</b>: «Llámame» → <i>Me pide <b>que</b> lo <b>llame</b></i> (presente subj.) / <i>Me pidió que lo <b>llamara</b></i> (imperfecto subj.).</p><p><b>5. Меняются также:</b> местоимения (yo → él), указатели (aquí → allí, hoy → ese día, mañana → al día siguiente, este → ese/aquel).</p>',
    struct: 'Dice que + без изменений · Dijo que + сдвиг (presente → imperfecto, futuro → condicional, perfecto → pluscuamperfecto) · Me preguntó si… · Me pidió que + subjuntivo',
    tbl: { h: ['Прямая речь', 'Косвенная (dijo que…)'], r: [['«Trabajo en un banco.»', 'Dijo que trabajaba en un banco.'], ['«He visto la película.»', 'Dijo que había visto la película.'], ['«Fui a Roma.»', 'Dijo que fue / había ido a Roma.'], ['«Te llamaré.»', 'Dijo que me llamaría.'], ['«Voy a salir.»', 'Dijo que iba a salir.'], ['«¿Estás bien?»', 'Me preguntó si estaba bien.'], ['«¿Cuándo vuelves?»', 'Me preguntó cuándo volvía.'], ['«Cierra la puerta.»', 'Me pidió que cerrara la puerta.']] },
    ex: [['Marta dice que no puede venir hoy.', 'Марта говорит, что не может прийти сегодня.'], ['Me dijo que estaba muy ocupado.', 'Он сказал мне, что очень занят.'], ['Nos contó que había conocido a alguien.', 'Он рассказал нам, что с кем-то познакомился.'], ['El profesor dijo que el examen sería el lunes.', 'Учитель сказал, что экзамен будет в понедельник.'], ['Me preguntó si quería ir con ellos.', 'Он спросил, хочу ли я пойти с ними.'], ['Le pregunté dónde vivía.', 'Я спросил его, где он живёт.'], ['Mi madre me pidió que comprara pan.', 'Мама попросила меня купить хлеб.']],
    err: [['Me dijo que está cansado (о прошлом разговоре).', 'Me dijo que estaba cansado.', 'Вводка в прошлом → imperfecto.'], ['Me preguntó que si quería café.', 'Me preguntó si quería café.', 'В письменной речи «que si» лишнее.'], ['Me pidió que la llamo.', 'Me pidió que la llamara.', 'Просьба → subjuntivo.'], ['Dijo que vendrá (о прошлом разговоре).', 'Dijo que vendría.', 'Futuro → condicional.'], ['Me preguntó dónde vivo yo.', 'Me preguntó dónde vivía.', 'Сдвиг времени и после вопросительного слова.']],
    drill: [
      F('«Estoy cansado» → Dijo que ___ cansado.', 'estaba', 'presente → imperfecto.'),
      F('«Te llamaré» → Dijo que me ___.', ['llamaría', 'llamaria'], 'futuro → condicional.'),
      F('«He perdido las llaves» → Dijo que ___ perdido las llaves.', ['había', 'habia'], 'perfecto → pluscuamperfecto.'),
      F('«¿Tienes hambre?» → Me preguntó ___ tenía hambre.', 'si', ''),
      F('«Voy a salir» → Dijo que ___ a salir.', 'iba', ''),
      F('«Cierra la ventana» → Me pidió que ___ la ventana.', 'cerrara', 'imperativo → imperfecto de subjuntivo.'),
      F('«Vivo en Lima» → Ana dice que ___ en Lima. (вводка в настоящем)', 'vive', 'Без изменений.'),
      M('«¿Dónde trabajas?» →', ['Me preguntó dónde trabajaba.', 'Me preguntó si dónde trabajo.', 'Me preguntó que trabajaba.'], 0)
    ]
  }],
  read: {
    title: 'Пересказ разговора', img: '🗣️📲',
    text: 'Ayer me llamó mi prima Raquel desde Argentina. Me contó que estaba muy contenta porque había encontrado trabajo en una editorial. Me explicó que el sueldo no era muy alto, pero que el trabajo le encantaba. También me dijo que el mes que viene se mudaría a un piso más grande con su novio. Después me preguntó si yo seguía estudiando español y cuándo iba a visitarla. Le dije que pensaba ir en verano. Al final, me pidió que le llevara turrón, porque allí no se encuentra fácilmente. ¡Le prometí que se lo llevaría!',
    tr: 'Вчера мне позвонила двоюродная сестра Ракель из Аргентины. Она рассказала, что очень довольна, потому что нашла работу в издательстве. Объяснила, что зарплата не очень высокая, но работа ей очень нравится. Ещё она сказала, что в следующем месяце переедет со своим парнем в квартиру побольше. Потом спросила, продолжаю ли я учить испанский и когда я собираюсь её навестить. Я сказал, что думаю поехать летом. В конце она попросила меня привезти туррон, потому что там его нелегко найти. Я пообещал, что привезу!',
    expr: [['la editorial', 'издательство'], ['seguir + gerundio', 'продолжать делать'], ['pensar + inf.', 'собираться'], ['el turrón', 'туррон (испанская сладость)'], ['prometer', 'обещать']],
    q: [M('Где Ракель нашла работу?', ['В банке', 'В издательстве', 'В школе'], 1), M('Что она сказала о зарплате?', ['Очень высокая', 'Не очень высокая', 'Её нет'], 1), M('Что она сделает в следующем месяце?', ['Переедет', 'Выйдет замуж', 'Приедет в Испанию'], 0), M('О чём она попросила?', ['Привезти туррон', 'Позвонить', 'Прислать книги'], 0)],
    find: [F('«Me mudaré» в косвенной речи в тексте: se ___', ['mudaría', 'mudaria']), F('Просьба в тексте: me pidió que le ___ turrón', 'llevara')]
  },
  listen: {
    title: 'Передай сообщение', scene: '📩👥',
    lines: [['Rubén', '¿Has hablado con Lola?', 'Ты говорил с Лолой?'], ['Silvia', 'Sí, me ha dicho que no puede venir a la cena porque tiene fiebre.', 'Да, она сказала, что не может прийти на ужин, потому что у неё температура.'], ['Rubén', 'Vaya. ¿Y qué más te ha dicho?', 'Вот как. А что ещё она сказала?'], ['Silvia', 'Me ha preguntado si podemos cambiar la cena al sábado que viene.', 'Спросила, можем ли мы перенести ужин на следующую субботу.'], ['Silvia', 'Y me ha pedido que te diga que lo siente mucho.', 'И попросила передать тебе, что ей очень жаль.']],
    q: [M('Почему Лола не придёт?', ['Работает', 'У неё температура', 'Уехала'], 1), M('Что предлагает Лола?', ['Отменить ужин', 'Перенести на следующую субботу', 'Встретиться в кафе'], 1), M('Что Лола просила передать?', ['Что ей очень жаль', 'Что она позвонит', 'Что она злится'], 0)]
  },
  speak: [
    S('describe', 'Reproduce una conversación reciente.', 'Перескажите недавний разговор: me dijo que…, me preguntó si…, me pidió que… (4 предложения).', 'Ayer hablé con mi madre. Me dijo que estaba bien, pero que estaba cansada. Me preguntó si iría a verla el domingo. Me pidió que le llevara unas flores.', 'me dijo que|dijo que;me preguntó|me pregunto|me pidió|me pidio'),
    S('reply', 'Tu jefe dijo: «Mañana no habrá reunión». ¿Qué dijo tu jefe?', 'Передайте в косвенной речи.', 'Mi jefe dijo que al día siguiente no habría reunión.', 'dijo que;habría|habria'),
    S('reply', 'Tu amiga te preguntó: «¿Vienes al cine?». ¿Qué te preguntó?', 'Используйте me preguntó si…', 'Me preguntó si iba al cine.', 'me preguntó si|me pregunto si'),
    S('reply', 'El médico te dijo: «Descansa y bebe agua». ¿Qué te pidió?', 'Me pidió que + subjuntivo.', 'Me pidió que descansara y bebiera agua.', 'me pidió que|me pidio que|me dijo que')
  ],
  ex: [
    T('Он сказал, что устал.', ['dijo que estaba cansado', 'me dijo que estaba cansado'], ''),
    T('Она спросила, где я живу.', ['me preguntó dónde vivía', 'preguntó dónde vivía', 'me pregunto donde vivia'], ''),
    X('Me dijo que vendrá mañana.', 'Me dijo que vendría al día siguiente.', 'futuro → condicional; mañana → al día siguiente.'),
    X('Me pidió que lo ayudo.', 'Me pidió que lo ayudara.', 'Просьба в прошлом → imperfecto de subjuntivo.')
  ]
});

LS({
  id: 'b1-10', lv: 3, mod: 'Поддерживаем разговор', icon: '🎙️', title: 'Conversación fluida — Глагольные конструкции',
  goal: 'Поддерживать долгий разговор: llevar + gerundio, seguir + gerundio, dejar de, ponerse a, и разговорные реакции.',
  vocab: [
    ['llevar + tiempo + gerundio', 'делать уже (столько-то)', 'йебАр', 'Llevo dos años estudiando español.', 'Я учу испанский уже два года.', '⏳'],
    ['seguir + gerundio', 'продолжать делать', 'сегИр', '¿Sigues viviendo en el centro?', 'Ты всё ещё живёшь в центре?', '▶️'],
    ['estar + gerundio', 'делать сейчас', 'эстАр', 'Estoy leyendo un libro buenísimo.', 'Я сейчас читаю отличную книгу.', '🔄'],
    ['ponerse a + inf.', 'начать (внезапно)', 'понЕрсе а', 'Se puso a llorar.', 'Он вдруг заплакал.', '⚡'],
    ['dejar de + inf.', 'перестать', 'дехАр де', 'He dejado de comer azúcar.', 'Я перестал есть сахар.', '🛑'],
    ['volver a + inf.', 'снова делать', 'больбЕр а', 'Nunca volveré a confiar en él.', 'Никогда больше ему не поверю.', '🔁'],
    ['acabar de + inf.', 'только что', 'акабАр де', 'Acabo de enterarme.', 'Я только что узнал.', '🆕'],
    ['tardar … en + inf.', 'потратить время на', 'тардАр эн', 'Tardé una hora en llegar.', 'Я добирался час.', '⏱️'],
    ['¿En serio?', 'Серьёзно?', 'эн сЕрьо', '—Me caso. —¿En serio?', '— Я женюсь. — Серьёзно?', '😲'],
    ['¡No me digas!', 'Да ты что!', 'но ме дИгас', '¡No me digas! ¿Y qué pasó?', 'Да ты что! И что случилось?', '😮'],
    ['¡Qué fuerte!', 'Ничего себе! Жесть!', 'ке фуЭрте', '¡Qué fuerte lo que me cuentas!', 'Ничего себе, что ты рассказываешь!', '🤯'],
    ['o sea', 'то есть, в смысле', 'о сЕа', 'O sea, que no vienes.', 'То есть ты не придёшь.', '💭'],
    ['bueno / pues', 'ну / ну так вот', 'буЭно / пуэс', 'Pues mira, te cuento.', 'Ну смотри, рассказываю.', '🗣️'],
    ['por cierto', 'кстати', 'пор θьЕрто', 'Por cierto, ¿qué tal tu madre?', 'Кстати, как твоя мама?', '📌'],
    ['¿Y tú qué opinas?', 'А ты что думаешь?', 'и ту ке опИнас', 'Yo creo que sí. ¿Y tú qué opinas?', 'Я думаю, да. А ты что думаешь?', '🤝']
  ],
  gr: [{
    id: 'g-periphrasis', title: 'Устойчивые глагольные конструкции (perífrasis)',
    rule: '<p>Перифразы — связки «вспомогательный глагол + инфинитив / герундий», которые добавляют оттенок: начало, продолжение, повтор, окончание.</p><p><b>Герундий:</b> -ar → <b>-ando</b> (hablando), -er/-ir → <b>-iendo</b> (comiendo, viviendo). Особые: leer → leyendo, ir → yendo, oír → oyendo, dormir → durmiendo, decir → diciendo, pedir → pidiendo, seguir → siguiendo.</p><ul><li><b>estar + gerundio</b> — действие в процессе: <i>Estoy trabajando.</i> (Не используется для будущих планов, как в английском!)</li><li><b>llevar + время + gerundio</b> — «уже столько-то делаю»: <i>Llevo tres años viviendo aquí</i> = Vivo aquí desde hace tres años.</li><li><b>seguir + gerundio</b> — «всё ещё, продолжать»: <i>Sigue lloviendo.</i></li><li><b>ponerse a + inf.</b> — начать (часто внезапно): <i>Se puso a llover.</i></li><li><b>empezar a + inf.</b> — начать: <i>Empecé a trabajar a los 20.</i></li><li><b>dejar de + inf.</b> — перестать: <i>Deja de quejarte.</i></li><li><b>volver a + inf.</b> — снова: <i>Vuelve a llamar.</i></li><li><b>acabar de + inf.</b> — только что: <i>Acaba de salir.</i></li><li><b>estar a punto de + inf.</b> — вот-вот.</li><li><b>tener que / deber / hay que + inf.</b> — необходимость.</li></ul><p><b>Поддержание разговора:</b> реагируйте (<i>¿En serio? ¡No me digas! ¡Qué bien! ¡Qué pena!</i>), уточняйте (<i>O sea que…, ¿quieres decir que…?</i>), переходите к теме (<i>Por cierto…, Hablando de…</i>), возвращайте вопрос (<i>¿Y tú?</i>), выигрывайте время (<i>Bueno…, Pues…, A ver…, Es que…</i>).</p>',
    struct: 'llevar + время + gerundio · seguir + gerundio · dejar de / volver a / ponerse a / acabar de + infinitivo',
    tbl: { h: ['Конструкция', 'Значение', 'Пример'], r: [['estar + ger.', 'сейчас', 'Estoy cocinando.'], ['llevar + tiempo + ger.', 'уже … делаю', 'Llevo un año trabajando aquí.'], ['seguir + ger.', 'всё ещё', 'Sigo pensando lo mismo.'], ['ponerse a + inf.', 'начать (резко)', 'Se puso a gritar.'], ['dejar de + inf.', 'перестать', 'Dejé de fumar en 2020.'], ['volver a + inf.', 'снова', 'No vuelvas a hacerlo.'], ['acabar de + inf.', 'только что', 'Acabo de llegar.'], ['estar a punto de + inf.', 'вот-вот', 'Está a punto de llover.']] },
    ex: [['Llevo media hora esperándote.', 'Я жду тебя уже полчаса.'], ['¿Sigues trabajando en la misma empresa?', 'Ты всё ещё работаешь в той же компании?'], ['Cuando oyó la noticia, se puso a llorar.', 'Когда она услышала новость, расплакалась.'], ['He dejado de usar redes sociales.', 'Я перестал пользоваться соцсетями.'], ['Tengo que volver a hacer el examen.', 'Мне нужно пересдать экзамен.'], ['—¿Sabes que Ana se ha ido a vivir a Chile? —¡No me digas!', '— Знаешь, что Ана уехала жить в Чили? — Да ты что!'], ['Por cierto, ¿sigues jugando al pádel?', 'Кстати, ты всё ещё играешь в падел?']],
    err: [['Llevo dos años que estudio español.', 'Llevo dos años estudiando español.', 'llevar + время + gerundio.'], ['Sigo a vivir aquí.', 'Sigo viviendo aquí.', 'seguir + gerundio.'], ['Estoy yendo a Madrid mañana (план).', 'Mañana voy a Madrid. / Voy a ir a Madrid.', 'estar + gerundio не для планов.'], ['Dejé fumar.', 'Dejé de fumar.', 'dejar de + inf.'], ['Estoy leiendo.', 'Estoy leyendo.', 'leer → leyendo.']],
    drill: [
      F('Llevo tres años ___ (vivir) en Madrid.', 'viviendo', ''),
      F('¿Sigues ___ (trabajar) en el banco?', 'trabajando', ''),
      F('He dejado ___ fumar.', 'de', ''),
      F('Cuando la vio, se puso ___ reír.', 'a', ''),
      F('Estoy ___ (leer) una novela.', 'leyendo', 'leer → leyendo.'),
      F('No vuelvas ___ llegar tarde.', 'a', ''),
      F('Sigue ___ (llover).', 'lloviendo', ''),
      M('Реакция на удивительную новость:', ['¡No me digas!', 'Por cierto.', 'O sea.'], 0)
    ]
  }],
  read: {
    title: 'Чат двух подруг', img: '💬📱',
    text: 'NOA: ¡Hola, guapa! ¡Cuánto tiempo! ¿Qué tal todo? // IRENE: ¡Hola! Bien, bien. Pues mira, te cuento: llevo seis meses trabajando en una startup y me encanta. // NOA: ¿En serio? ¿Y sigues viviendo en Valencia? // IRENE: Sí, pero estoy a punto de mudarme a Madrid. La empresa acaba de abrir oficina allí. // NOA: ¡No me digas! ¡Entonces vamos a ser vecinas! Por cierto, ¿sigues haciendo yoga? // IRENE: Qué va, lo dejé hace un año. Pero quiero volver a empezar. // NOA: Pues yo llevo dos meses yendo a un centro genial. ¿Te vienes un día conmigo? // IRENE: ¡Vale! Cuando llegue a Madrid, te escribo.',
    tr: 'НОА: Привет, красотка! Сколько лет! Как всё? // ИРЕНЕ: Привет! Хорошо. Слушай, рассказываю: я уже полгода работаю в стартапе, и мне очень нравится. // НОА: Серьёзно? И ты всё ещё живёшь в Валенсии? // ИРЕНЕ: Да, но вот-вот перееду в Мадрид. Компания только что открыла там офис. // НОА: Да ты что! Значит, будем соседками! Кстати, ты всё ещё занимаешься йогой? // ИРЕНЕ: Да куда там, бросила год назад. Но хочу снова начать. // НОА: А я уже два месяца хожу в отличный центр. Пойдёшь со мной как-нибудь? // ИРЕНЕ: Давай! Когда приеду в Мадрид, напишу.',
    expr: [['¡Cuánto tiempo!', 'Сколько лет, сколько зим!'], ['te cuento', 'рассказываю'], ['¡Qué va!', 'Да куда там! Нет!'], ['¿Te vienes?', 'Пойдёшь со мной?'], ['vecinas', 'соседки']],
    q: [M('Сколько Ирене работает в стартапе?', ['2 месяца', '6 месяцев', '1 год'], 1), M('Куда переезжает Ирене?', ['В Валенсию', 'В Мадрид', 'В Барселону'], 1), M('Занимается ли Ирене йогой сейчас?', ['Да', 'Нет, бросила год назад'], 1), M('Что значит «llevo dos meses yendo»?', ['Хожу уже два месяца', 'Пойду через два месяца', 'Ходила два месяца назад'], 0)],
    find: [F('Как в тексте «вот-вот перееду»? estoy a punto ___ mudarme', 'de'), F('Как в тексте «снова начать»? volver a ___', 'empezar')]
  },
  listen: {
    title: 'Долгий разговор в кафе', scene: '☕🗨️',
    lines: [['Marcos', 'Bueno, ¿y qué tal el nuevo trabajo?', 'Ну, а как новая работа?'], ['Lena', 'Pues bien, aunque llevo solo dos semanas y todavía me estoy adaptando.', 'Хорошо, хотя я там всего две недели и ещё привыкаю.'], ['Marcos', 'Ya. ¿Y sigues yendo en bici al trabajo?', 'Понятно. А ты всё ещё ездишь на работу на велосипеде?'], ['Lena', 'No, he dejado de ir en bici porque la oficina está lejísimos. Ahora tardo cuarenta minutos en metro.', 'Нет, перестала ездить на велике, потому что офис очень далеко. Теперь добираюсь сорок минут на метро.'], ['Marcos', '¡Qué rollo! Por cierto, ¿te has enterado de lo de Pedro?', 'Какая тоска! Кстати, ты слышала про Педро?'], ['Lena', 'No, ¿qué ha pasado?', 'Нет, что случилось?'], ['Marcos', 'Se ha puesto a estudiar chino. ¡Lleva un mes yendo a clases!', 'Он начал учить китайский. Уже месяц ходит на занятия!'], ['Lena', '¡No me digas! ¡Qué fuerte!', 'Да ты что! Ничего себе!']],
    q: [M('Сколько Лена работает на новом месте?', ['2 недели', '2 месяца', '1 месяц'], 0), M('Почему она перестала ездить на велосипеде?', ['Сломался', 'Офис очень далеко', 'Холодно'], 1), M('Что начал делать Педро?', ['Учить китайский', 'Ездить на велосипеде', 'Работать'], 0)]
  },
  speak: [
    S('answer', '¿Cuánto tiempo llevas estudiando español?', 'Llevo + время + gerundio.', 'Llevo seis meses estudiando español.', 'llevo;estudiando|aprendiendo'),
    S('answer', '¿Qué has dejado de hacer en los últimos años? ¿Qué sigues haciendo?', 'dejar de + inf., seguir + gerundio.', 'He dejado de comer comida rápida, pero sigo bebiendo mucho café.', 'dejado de|dejé de|deje de;sigo'),
    S('reply', '¡Me han ofrecido un trabajo en Barcelona!', 'Отреагируйте эмоционально и задайте 2 уточняющих вопроса.', '¡No me digas! ¡Qué bien! ¿Y cuándo empiezas? ¿Vas a mudarte?', 'no me digas|en serio|qué bien|que bien|enhorabuena;¿|cuándo|cuando|qué|que'),
    R('Свободный разговор', 'Поговорите со старой знакомой, которую давно не видели. Реагируйте, задавайте вопросы.', [['¡Hola! ¡Cuánto tiempo! ¿Qué es de tu vida?', 'llevo|sigo|estoy|trabajo|vivo', 'Pues bien. Llevo un año trabajando en una empresa nueva.'], ['¿Ah, sí? ¿Y te gusta?', 'sí|si|me gusta|me encanta|bueno|aunque', 'Sí, me encanta, aunque trabajo mucho. ¿Y tú?'], ['Yo me he mudado a Lisboa hace tres meses.', 'en serio|no me digas|qué bien|que bien|qué|que|cómo|como', '¡No me digas! ¿Y qué tal la vida allí?'], ['Genial, aunque echo de menos a mis amigos. Por cierto, ¿sigues estudiando español?', 'sigo|llevo|sí|si', 'Sí, sigo estudiando. Llevo casi dos años.']]),
    S('about', 'Habla 1 minuto sobre ti sin parar.', 'Свободный монолог: кто вы, что делаете, как давно, что изменилось, планы. Используйте коннекторы и перифразы.', 'Me llamo Maksat y llevo dos años estudiando español. Trabajo en IT y, además, me encanta viajar. Hace un año dejé de fumar y empecé a correr. Sigo viviendo en Almaty, pero el año que viene me gustaría vivir en España. Por eso estudio todos los días.', 'llevo|sigo|dejé de|deje de|empecé a|empece a;además|ademas|por eso|pero|aunque')
  ],
  ex: [
    T('Я живу здесь уже пять лет.', ['llevo cinco años viviendo aquí', 'vivo aquí desde hace cinco años'], ''),
    T('Ты всё ещё работаешь в банке?', ['¿sigues trabajando en el banco?', 'sigues trabajando en el banco', 'todavía trabajas en el banco'], ''),
    X('Llevo un año que trabajo aquí.', 'Llevo un año trabajando aquí.', 'llevar + время + gerundio.'),
    X('Sigo a estudiar español.', 'Sigo estudiando español.', 'seguir + gerundio.')
  ]
});
