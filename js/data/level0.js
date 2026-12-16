LV({ n: 0, code: 'A0', title: 'Level 0 — Подготовка', sub: 'Звуки, приветствия, числа и первые фразы', icon: '🌱', color: '#22a06b' });
LV({ n: 1, code: 'A1', title: 'Level 1 — Beginner', sub: 'Рассказ о себе, семья, день, город, покупки', icon: '🚀', color: '#2f80ed' });
LV({ n: 2, code: 'A2', title: 'Level 2 — Elementary', sub: 'Прошлое, планы, путешествия, здоровье', icon: '✈️', color: '#f2994a' });
LV({ n: 3, code: 'B1', title: 'Level 3 — Intermediate', sub: 'Мнение, гипотезы, сложная речь, свободный разговор', icon: '🏆', color: '#9b51e0' });

/* ===================== LEVEL 0 ===================== */
LS({
  id: 'a0-1', lv: 0, mod: 'Первые шаги', icon: '🔤', title: 'Алфавит и произношение',
  goal: 'Научиться читать любое испанское слово и ставить ударение.',
  vocab: [
    ['hola', 'привет', 'Ола', '¡Hola, Ana!', 'Привет, Ана!', '👋'],
    ['la casa', 'дом', 'ла кАса', 'Mi casa es pequeña.', 'Мой дом маленький.', '🏠'],
    ['el gato', 'кот', 'эль гАто', 'El gato es negro.', 'Кот чёрный.', '🐈'],
    ['la gente', 'люди', 'ла хЕнте', 'La gente es simpática.', 'Люди приятные.', '👥'],
    ['el queso', 'сыр', 'эль кЕсо', 'Me gusta el queso.', 'Мне нравится сыр.', '🧀'],
    ['la cena', 'ужин', 'ла θЕна', 'La cena está lista.', 'Ужин готов.', '🍽️'],
    ['la llave', 'ключ', 'ла йЯбе', '¿Dónde está la llave?', 'Где ключ?', '🔑'],
    ['el año', 'год', 'эль Аньо', 'Un año tiene doce meses.', 'В году двенадцать месяцев.', '📅'],
    ['el perro', 'собака', 'эль пЭрро', 'El perro corre en el parque.', 'Собака бегает в парке.', '🐕'],
    ['el vino', 'вино', 'эль бИно', 'Un vino tinto, por favor.', 'Красное вино, пожалуйста.', '🍷'],
    ['el agua', 'вода', 'эль Агуа', 'Agua sin gas, por favor.', 'Воду без газа, пожалуйста.', '💧'],
    ['la guitarra', 'гитара', 'ла гитАрра', 'Toco la guitarra.', 'Я играю на гитаре.', '🎸'],
    ['el zumo', 'сок', 'эль θУмо', 'Un zumo de naranja, por favor.', 'Апельсиновый сок, пожалуйста.', '🧃'],
    ['el jamón', 'хамон, ветчина', 'эль хамОн', 'El jamón español es famoso.', 'Испанский хамон знаменит.', '🍖']
  ],
  gr: [{
    id: 'g-pron', title: 'Правила чтения и ударение',
    rule: '<p>Испанский читается почти так же, как пишется. Если вы знаете 10 правил ниже, вы прочитаете любое слово.</p><ul><li>Гласные <b>a, e, i, o, u</b> всегда звучат чётко: «а, э, и, о, у». Безударная <b>o</b> не превращается в «а», как в русском.</li><li><b>h</b> никогда не читается: <i>hola</i> = «Ола».</li><li><b>c</b> перед e, i и буква <b>z</b> — межзубный звук θ (как английское th в <i>think</i>). В Латинской Америке и на юге Испании — просто «с».</li><li><b>c</b> перед a, o, u = «к»; <b>qu</b> перед e, i = «к» (u не читается).</li><li><b>g</b> перед e, i и буква <b>j</b> = хриплое «х»; <b>gu</b> перед e, i = «г».</li><li><b>ll</b> и <b>y</b> = «й» (иногда ближе к «дж»).</li><li><b>ñ</b> = «нь»: <i>año</i> = «Аньо».</li><li><b>r</b> в начале слова и <b>rr</b> — раскатистое «рр»; одиночная r внутри слова — один удар языка.</li><li><b>b</b> и <b>v</b> звучат одинаково, как мягкое «б».</li></ul><p><b>Ударение.</b> Если слово кончается на гласную, <b>n</b> или <b>s</b> — ударение на предпоследний слог (<i>casa, hablan</i>). Если на другую согласную — на последний (<i>hablar, ciudad</i>). Если стоит знак ´ — ударение там, где знак (<i>café, jamón, música</i>).</p><p class="note">В транскрипциях этого курса ударная гласная выделена ЗАГЛАВНОЙ буквой: <i>грАсиас</i>.</p>',
    struct: 'Окончание на гласную / n / s → ударение на предпоследний слог · иначе → на последний · знак ´ → там, где знак',
    tbl: { h: ['Буквы', 'Звук', 'Пример'], r: [['h', 'не читается', 'hotel — отЭль'], ['ce, ci, z', 'θ (Испания) / с', 'cine — θИне, zumo — θУмо'], ['ca, co, cu, que, qui', 'к', 'casa, queso, aquí'], ['ge, gi, j', 'х', 'gente, jamón'], ['gue, gui', 'г', 'guitarra — гитАрра'], ['ll, y', 'й', 'llave — йЯбе, yo — йо'], ['ñ', 'нь', 'España — эспАнья'], ['rr, r- в начале', 'рр (раскатистое)', 'perro, Roma'], ['b, v', 'б', 'vino — бИно']] },
    ex: [['Hola, ¿qué tal?', 'Привет, как дела? (Ола, ке таль)'], ['Me llamo Javier.', 'Меня зовут Хавьер. (ме йЯмо хабьЕр)'], ['Gracias, muy amable.', 'Спасибо, очень любезно. (грАθиас)'], ['El chico come queso.', 'Парень ест сыр. (эль чИко кОме кЕсо)'], ['Mañana voy a España.', 'Завтра я еду в Испанию. (маньЯна)'], ['La gente de la ciudad.', 'Люди города. (хЕнте, θьюдАд)']],
    err: [['«хола» вместо hola', 'Ола', 'Буква h в испанском всегда немая.'], ['«кЕсуо» — читать u в queso', 'кЕсо', 'В сочетаниях que/qui буква u не читается.'], ['«кАса» с редуцированным «а» → «кАсъ»', 'кАса', 'Безударные гласные звучат так же чётко, как ударные.'], ['«гуитАрра»', 'гитАрра', 'gui = «ги», u не читается.']],
    drill: [
      M('Как читается слово «hola»?', ['хола', 'ола', 'гола'], 1, 'Буква h не читается.'),
      M('Как читается «queso»?', ['куэсо', 'кесо', 'квесо'], 1, 'qu перед e = «к», u не читается.'),
      M('Как читается «gente»?', ['генте', 'хенте', 'джента'], 1, 'g перед e/i читается как «х».'),
      M('Как читается «llave»?', ['лаве', 'йябе', 'ллаве'], 1, 'll = «й», v = «б».'),
      M('Где ударение в слове «hablan»?', ['HA-blan', 'ha-BLAN'], 0, 'Слово кончается на n → ударение на предпоследний слог.'),
      M('Где ударение в слове «ciudad»?', ['CIU-dad', 'ciu-DAD'], 1, 'Слово кончается на d (не n, не s) → ударение на последний слог.'),
      M('Где ударение в слове «música»?', ['MÚ-si-ca', 'mu-SI-ca'], 0, 'Знак ´ показывает ударный слог.'),
      M('Какая буква звучит как «нь»?', ['n', 'ñ', 'll'], 1, 'ñ — особая испанская буква: España, año.')
    ]
  }],
  read: {
    title: 'Меня зовут Ана', img: '👩🏻🏠🐈',
    text: 'Hola. Me llamo Ana. Soy de Madrid. Mi casa es pequeña, pero bonita. Tengo un gato y un perro. El gato se llama Coco. El perro se llama Rayo. Me gusta el queso y el zumo de naranja.',
    tr: 'Привет. Меня зовут Ана. Я из Мадрида. Мой дом маленький, но красивый. У меня есть кот и собака. Кота зовут Коко. Собаку зовут Райо. Я люблю сыр и апельсиновый сок.',
    expr: [['me llamo', 'меня зовут'], ['soy de', 'я из'], ['pero', 'но'], ['tengo', 'у меня есть'], ['se llama', 'его/её зовут'], ['me gusta', 'мне нравится']],
    q: [M('Откуда Ана?', ['Из Барселоны', 'Из Мадрида', 'Из Севильи'], 1), M('Какой у Аны дом?', ['Большой', 'Маленький и красивый', 'Старый'], 1), M('Как зовут кота?', ['Rayo', 'Coco', 'Ana'], 1), M('Что Ана любит?', ['Сыр и сок', 'Вино и хамон', 'Кофе'], 0)],
    find: [F('Найдите в тексте: «у меня есть» = ___', 'tengo'), F('Найдите в тексте: «но» = ___', 'pero')]
  },
  listen: {
    title: 'Первое знакомство', scene: '🧑🏻‍🦱👩🏼',
    lines: [['Pablo', '¡Hola! Me llamo Pablo. ¿Y tú?', 'Привет! Меня зовут Пабло. А тебя?'], ['Lucía', 'Hola, Pablo. Me llamo Lucía.', 'Привет, Пабло. Меня зовут Лусия.'], ['Pablo', '¿Eres de Madrid?', 'Ты из Мадрида?'], ['Lucía', 'No, soy de Sevilla. ¿Y tú?', 'Нет, я из Севильи. А ты?'], ['Pablo', 'Yo soy de Valencia.', 'Я из Валенсии.'], ['Lucía', '¡Encantada!', 'Очень приятно!']],
    q: [M('Как зовут девушку?', ['Lucía', 'Laura', 'Ana'], 0), M('Откуда Лусия?', ['Из Мадрида', 'Из Севильи', 'Из Валенсии'], 1), M('Откуда Пабло?', ['Из Валенсии', 'Из Мадрида', 'Из Севильи'], 0)]
  },
  speak: [
    S('repeat', 'Hola, me llamo Ana.', 'Повторите вслух фразу. Следите за немой h.', 'Hola, me llamo Ana.', 'hola;llamo'),
    S('repeat', 'La gente come queso y jamón.', 'Повторите: «х» в gente и jamón, «к» в queso.', 'La gente come queso y jamón.', 'gente;queso;jamón|jamon'),
    S('repeat', 'El perro de Roberto corre.', 'Тренируем раскатистое rr.', 'El perro de Roberto corre.', 'perro;roberto;corre'),
    S('answer', '¿Cómo te llamas?', 'Ответьте, как вас зовут.', ['Me llamo Maksat.', 'Soy Maksat.'], 'me llamo|soy')
  ],
  ex: [
    M('Какое слово читается «гитАрра»?', ['guitarra', 'gitarra', 'jitarra'], 0, 'gui = «ги».'),
    M('Как читается «zumo» в Испании?', ['зумо', 'θумо (межзубный)', 'цумо'], 1, 'z в Испании — межзубный θ, в Латинской Америке — «с».'),
    M('В каком слове ударение падает на последний слог?', ['casa', 'hablar', 'gato'], 1, 'hablar кончается на r → ударение на последний слог.'),
    F('Hola, me ___ Pablo. (меня зовут)', 'llamo', 'me llamo — меня зовут.')
  ]
});

LS({
  id: 'a0-2', lv: 0, mod: 'Первые шаги', icon: '🤝', title: 'Приветствия и вежливость',
  goal: 'Здороваться, прощаться, благодарить и извиняться в любой ситуации.',
  vocab: [
    ['buenos días', 'доброе утро / добрый день (до обеда)', 'буЭнос дИас', 'Buenos días, señora.', 'Доброе утро, сеньора.', '🌅'],
    ['buenas tardes', 'добрый день (после обеда)', 'буЭнас тАрдес', 'Buenas tardes, ¿qué desea?', 'Добрый день, что желаете?', '☀️'],
    ['buenas noches', 'добрый вечер / спокойной ночи', 'буЭнас нОчес', 'Buenas noches, hasta mañana.', 'Спокойной ночи, до завтра.', '🌙'],
    ['¿qué tal?', 'как дела?', 'ке тАль', 'Hola, Marta, ¿qué tal?', 'Привет, Марта, как дела?', '🙂'],
    ['bien / muy bien', 'хорошо / очень хорошо', 'бьен / муй бьен', 'Estoy muy bien, gracias.', 'У меня всё очень хорошо, спасибо.', '👍'],
    ['gracias', 'спасибо', 'грАθиас', 'Muchas gracias por todo.', 'Большое спасибо за всё.', '🙏'],
    ['de nada', 'не за что', 'де нАда', '—Gracias. —De nada.', '— Спасибо. — Не за что.', '😊'],
    ['por favor', 'пожалуйста (просьба)', 'пор фабОр', 'Un café, por favor.', 'Кофе, пожалуйста.', '☕'],
    ['perdón / perdone', 'извините', 'пердОн / пердОне', 'Perdone, ¿dónde está el baño?', 'Извините, где туалет?', '🙇'],
    ['lo siento', 'мне жаль, простите', 'ло сьЕнто', 'Lo siento, no hablo bien español.', 'Простите, я плохо говорю по-испански.', '😔'],
    ['adiós', 'до свидания, пока', 'адьОс', 'Adiós, hasta luego.', 'Пока, до встречи.', '👋'],
    ['hasta luego', 'до встречи, пока', 'Аста луЭго', 'Hasta luego, chicos.', 'Пока, ребята.', '🚶'],
    ['hasta mañana', 'до завтра', 'Аста маньЯна', 'Hasta mañana, profe.', 'До завтра, учитель.', '📆'],
    ['encantado / encantada', 'очень приятно', 'энкантАдо / энкантАда', 'Encantada de conocerte.', 'Рада с тобой познакомиться.', '😃'],
    ['sí / no', 'да / нет', 'си / но', 'Sí, claro. No, gracias.', 'Да, конечно. Нет, спасибо.', '✅'],
    ['vale', 'хорошо, ладно (Испания)', 'бАле', '—¿Vamos? —¡Vale!', '— Идём? — Давай!', '👌']
  ],
  gr: [{
    id: 'g-tu-usted', title: 'Tú и usted: на «ты» и на «вы»',
    rule: '<p>В испанском есть две формы обращения:</p><ul><li><b>tú</b> — «ты»: друзья, семья, коллеги, ровесники. В Испании на «ты» переходят очень быстро.</li><li><b>usted</b> — вежливое «Вы»: пожилые люди, официальные ситуации, клиенты. Глагол с <b>usted</b> стоит в форме 3-го лица (как с «он/она»).</li></ul><p>Во множественном числе: в Испании <b>vosotros</b> (вы, неформально) и <b>ustedes</b> (Вы, вежливо). <b>В Латинской Америке vosotros не используется</b> — там всегда <b>ustedes</b>.</p><p>Приветствие зависит от времени: <b>buenos días</b> — до обеда (примерно до 14:00), <b>buenas tardes</b> — после обеда до темноты, <b>buenas noches</b> — вечером и перед сном.</p>',
    struct: '¿Cómo estás? (tú) · ¿Cómo está usted? (usted) · ¿Cómo estáis? (vosotros) · ¿Cómo están ustedes? (ustedes)',
    tbl: { h: ['Ситуация', 'Tú (неформально)', 'Usted (вежливо)'], r: [['Как дела?', '¿Cómo estás?', '¿Cómo está usted?'], ['Как тебя/Вас зовут?', '¿Cómo te llamas?', '¿Cómo se llama usted?'], ['Откуда ты/Вы?', '¿De dónde eres?', '¿De dónde es usted?'], ['Говоришь/Говорите по-английски?', '¿Hablas inglés?', '¿Habla usted inglés?']] },
    ex: [['¿Cómo estás, Juan?', 'Как дела, Хуан?'], ['¿Cómo está usted, señor López?', 'Как Вы поживаете, сеньор Лопес?'], ['Buenos días, ¿cómo se llama usted?', 'Добрый день, как Вас зовут?'], ['¿Cómo te llamas?', 'Как тебя зовут?'], ['Chicos, ¿cómo estáis?', 'Ребята, как вы?'], ['Señores, ¿cómo están ustedes?', 'Господа, как Вы поживаете?']],
    err: [['¿Cómo estás, usted?', '¿Cómo está usted?', 'С usted глагол стоит в 3-м лице: está.'], ['Buenos tardes', 'Buenas tardes', 'tardes — женский род, поэтому buenas.'], ['Gracias por favor', 'Gracias / De nada', 'por favor — только для просьб, а не в ответ на спасибо.']],
    drill: [
      M('Вы обращаетесь к пожилому сеньору. Что сказать?', ['¿Cómo estás?', '¿Cómo está usted?'], 1, 'К незнакомым пожилым людям обращаются на usted.'),
      M('Сейчас 18:00. Как поздороваться?', ['Buenos días', 'Buenas tardes', 'Buenas noches'], 1, 'После обеда и до темноты — buenas tardes.'),
      M('Ответ на «Gracias»:', ['Por favor', 'De nada', 'Perdón'], 1, 'De nada — «не за что».'),
      F('¿Cómo ___ usted? (está/estás)', 'está', 'usted + 3-е лицо: está.', ['está', 'estás']),
      F('¿Cómo te ___? (как тебя зовут)', 'llamas', '¿Cómo te llamas? — Как тебя зовут?'),
      M('В Мексике к группе друзей обращаются:', ['vosotros', 'ustedes'], 1, 'В Латинской Америке vosotros не используется.')
    ]
  }],
  read: {
    title: 'В офисе утром', img: '🏢☕',
    text: 'Son las nueve de la mañana. Marta llega a la oficina. —¡Buenos días, señor Ruiz! ¿Cómo está usted? —Muy bien, gracias, Marta. ¿Y tú? —Bien, gracias. Perdone, ¿dónde está el café? —Allí, a la derecha. —¡Muchas gracias! —De nada.',
    tr: 'Девять часов утра. Марта приходит в офис. — Доброе утро, сеньор Руис! Как Вы поживаете? — Очень хорошо, спасибо, Марта. А ты? — Хорошо, спасибо. Извините, где кофе? — Там, справа. — Большое спасибо! — Не за что.',
    expr: [['son las nueve', 'сейчас девять часов'], ['llega a', 'приходит в'], ['¿dónde está…?', 'где находится…?'], ['allí', 'там'], ['a la derecha', 'справа']],
    q: [M('Какое время суток?', ['Утро', 'Вечер', 'Ночь'], 0), M('Как Марта обращается к сеньору Руису?', ['На «ты»', 'На «Вы» (usted)'], 1), M('Что ищет Марта?', ['Туалет', 'Кофе', 'Ключ'], 1), M('Где это находится?', ['Слева', 'Справа', 'Прямо'], 1)],
    find: [F('Как в тексте сказано «справа»? a la ___', 'derecha'), F('Как Марта извиняется? ___', ['perdone', 'perdón'])]
  },
  listen: {
    title: 'Вечером в кафе', scene: '☕🌙',
    lines: [['Camarero', 'Buenas noches. ¿Qué desean?', 'Добрый вечер. Что желаете?'], ['Clara', 'Un té, por favor.', 'Чай, пожалуйста.'], ['Luis', 'Y para mí, un agua sin gas.', 'А мне воду без газа.'], ['Camarero', 'Muy bien. Ahora mismo.', 'Хорошо. Сейчас же.'], ['Clara', '¡Muchas gracias!', 'Большое спасибо!'], ['Camarero', 'De nada.', 'Не за что.']],
    q: [M('Какое время суток?', ['Утро', 'Вечер'], 1), M('Что заказывает Клара?', ['Кофе', 'Чай', 'Воду'], 1), M('Что заказывает Луис?', ['Воду без газа', 'Сок', 'Вино'], 0)]
  },
  speak: [
    S('reply', '¡Buenos días! ¿Qué tal?', 'Ответьте на приветствие и скажите, что у вас всё хорошо.', ['¡Buenos días! Muy bien, gracias. ¿Y tú?', 'Bien, gracias, ¿y tú?'], 'bien;gracias'),
    S('reply', 'Muchas gracias.', 'Ответьте на благодарность.', 'De nada.', 'de nada'),
    S('answer', 'Вы хотите попросить кофе. Скажите это вежливо.', 'Попросите кофе с «пожалуйста».', 'Un café, por favor.', 'café|cafe;por favor'),
    S('answer', 'Вы случайно толкнули человека. Что вы скажете?', 'Извинитесь.', ['¡Perdón!', 'Lo siento.', 'Perdone.'], 'perdón|perdon|perdone|lo siento'),
    R('Знакомство с соседом', 'Поздоровайтесь с новым соседом и попрощайтесь.', [['¡Hola! Soy Carlos, tu vecino.', 'hola|buenas|buenos;soy|me llamo', 'Hola, Carlos. Soy Maksat.'], ['Encantado. ¿Qué tal?', 'encantado|encantada|bien', 'Encantado. Muy bien, gracias.'], ['Bueno, me voy. ¡Hasta luego!', 'adiós|adios|hasta luego|hasta mañana', '¡Adiós! Hasta luego.']])
  ],
  ex: [
    T('Спасибо большое.', ['muchas gracias', 'gracias'], 'muchas gracias — большое спасибо.'),
    T('Пожалуйста, воду.', ['agua por favor', 'un agua por favor', 'por favor agua'], 'por favor — пожалуйста при просьбе.'),
    X('Buenos noches.', 'Buenas noches.', 'noches — женский род → buenas.'),
    M('«Lo siento» означает:', ['Мне жаль / простите', 'Я сижу', 'Добро пожаловать'], 0)
  ]
});

LS({
  id: 'a0-3', lv: 0, mod: 'Первые шаги', icon: '🔢', title: 'Числа 0–20 и вопросы',
  goal: 'Считать до двадцати, называть номер телефона и задавать простые вопросы.',
  vocab: [
    ['cero, uno, dos, tres', '0, 1, 2, 3', 'θЕро, Уно, дос, трес', 'Mi número es dos, tres, cero.', 'Мой номер — два, три, ноль.', '0️⃣'],
    ['cuatro, cinco, seis', '4, 5, 6', 'куАтро, θИнко, сэйс', 'Tengo cinco euros.', 'У меня пять евро.', '5️⃣'],
    ['siete, ocho, nueve, diez', '7, 8, 9, 10', 'сьЕте, Очо, нуЭбе, дьеθ', 'Son las diez.', 'Сейчас десять часов.', '🔟'],
    ['once, doce, trece', '11, 12, 13', 'Онθе, дОθе, трЭθе', 'Tengo doce años.', 'Мне двенадцать лет.', '1️⃣'],
    ['catorce, quince', '14, 15', 'катОрθе, кИнθе', 'Quince minutos, por favor.', 'Пятнадцать минут, пожалуйста.', '⏱️'],
    ['dieciséis … diecinueve', '16 … 19', 'дьеθисЭйс … дьеθинуЭбе', 'Mi hermano tiene diecisiete años.', 'Моему брату семнадцать лет.', '🧒'],
    ['veinte', '20', 'бЭйнте', 'Son veinte euros.', 'Это двадцать евро.', '💶'],
    ['¿cuánto cuesta?', 'сколько стоит?', 'куАнто куЭста', '¿Cuánto cuesta el pan?', 'Сколько стоит хлеб?', '🏷️'],
    ['¿cuántos años tienes?', 'сколько тебе лет?', 'куАнтос Аньос тьЕнес', '—¿Cuántos años tienes? —Tengo veinte.', '— Сколько тебе лет? — Двадцать.', '🎂'],
    ['el número de teléfono', 'номер телефона', 'эль нУмеро де телЕфоно', '¿Cuál es tu número de teléfono?', 'Какой у тебя номер телефона?', '📱'],
    ['¿qué?', 'что?', 'ке', '¿Qué es esto?', 'Что это?', '❓'],
    ['¿quién?', 'кто?', 'кьен', '¿Quién es?', 'Кто это?', '🧑'],
    ['¿dónde?', 'где?', 'дОнде', '¿Dónde está el hotel?', 'Где гостиница?', '📍'],
    ['¿cómo?', 'как?', 'кОмо', '¿Cómo se dice «спасибо» en español?', 'Как сказать «спасибо» по-испански?', '💬'],
    ['más despacio', 'медленнее', 'мас деспАθьо', 'Más despacio, por favor.', 'Медленнее, пожалуйста.', '🐢'],
    ['no entiendo', 'я не понимаю', 'но энтьЕндо', 'Perdón, no entiendo.', 'Простите, я не понимаю.', '🤷']
  ],
  gr: [{
    id: 'g-q-signs', title: 'Вопросы и восклицания: ¿…? ¡…!',
    rule: '<p>В испанском вопрос и восклицание обозначаются <b>двумя знаками</b>: перевёрнутый в начале и обычный в конце: <b>¿Cómo estás?</b> <b>¡Qué bien!</b></p><p>Вопросительные слова всегда пишутся <b>со знаком ударения</b>: qué, quién, dónde, cómo, cuánto, cuándo, cuál. Без знака это другие слова: <i>que</i> = «что/который» (союз), <i>como</i> = «как/я ем».</p><p>Вопрос «да/нет» можно задать просто интонацией, не меняя порядок слов: <i>Eres de Madrid.</i> → <i>¿Eres de Madrid?</i></p><p><b>Числа:</b> 16–19 пишутся одним словом: dieci + seis = <b>dieciséis</b>. <b>Uno</b> перед существительным мужского рода превращается в <b>un</b>: <i>un euro</i>, перед женским — <b>una</b>: <i>una casa</i>.</p>',
    struct: '¿ + (вопросительное слово) + глагол + …? → ¿Dónde vives? · ¿Hablas español?',
    tbl: { h: ['Слово', 'Значение', 'Пример'], r: [['¿Qué?', 'что? какой?', '¿Qué es esto?'], ['¿Quién?', 'кто?', '¿Quién es él?'], ['¿Dónde?', 'где?', '¿Dónde vives?'], ['¿Cómo?', 'как?', '¿Cómo te llamas?'], ['¿Cuánto?', 'сколько?', '¿Cuánto cuesta?'], ['¿Cuándo?', 'когда?', '¿Cuándo es la clase?'], ['¿Cuál?', 'какой (из)?', '¿Cuál es tu número?']] },
    ex: [['¿Qué es esto? — Es un libro.', 'Что это? — Это книга.'], ['¿Quién es? — Es mi amiga.', 'Кто это? — Это моя подруга.'], ['¿Dónde está el metro?', 'Где метро?'], ['¿Cuánto cuesta? — Doce euros.', 'Сколько стоит? — Двенадцать евро.'], ['¡Qué bonito!', 'Как красиво!'], ['¿Hablas inglés?', 'Ты говоришь по-английски?']],
    err: [['Donde está el baño?', '¿Dónde está el baño?', 'Нужны оба знака вопроса и ударение в dónde.'], ['diez y seis', 'dieciséis', '16–19 пишутся одним словом.'], ['uno euro', 'un euro', 'Перед существительным uno → un.']],
    drill: [
      M('Как спросить «где?»', ['¿Cómo?', '¿Dónde?', '¿Quién?'], 1),
      M('Как спросить цену?', ['¿Cuánto cuesta?', '¿Cuántos años?', '¿Qué hora?'], 0),
      F('¿___ te llamas? (как)', ['cómo', 'como'], '¿Cómo te llamas?'),
      F('¿___ es? — Es mi hermano. (кто)', ['quién', 'quien'], 'quién — кто.'),
      M('Число 17:', ['diez y siete', 'diecisiete', 'setenta'], 1, '16–19 — одним словом.'),
      M('8 + 7 = ?', ['quince', 'catorce', 'dieciséis'], 0),
      F('Tengo ___ hermano. (один)', 'un', 'uno перед существительным → un.', ['un', 'uno'])
    ]
  }],
  read: {
    title: 'В магазине', img: '🛒🍞',
    text: '—Buenos días. ¿Cuánto cuesta el pan? —Un euro. —¿Y el queso? —El queso cuesta siete euros. —Vale. Un pan y un queso, por favor. —Son ocho euros. —Perdón, ¿cuánto? No entiendo. —Ocho euros. —Ah, gracias. Aquí tiene diez. —Y dos de cambio. ¡Adiós!',
    tr: '— Доброе утро. Сколько стоит хлеб? — Один евро. — А сыр? — Сыр стоит семь евро. — Хорошо. Хлеб и сыр, пожалуйста. — С вас восемь евро. — Простите, сколько? Я не понимаю. — Восемь евро. — А, спасибо. Вот десять. — И два сдачи. До свидания!',
    expr: [['aquí tiene', 'вот, возьмите'], ['de cambio', 'сдачи'], ['son … euros', 'с вас … евро']],
    q: [M('Сколько стоит хлеб?', ['1 евро', '7 евро', '8 евро'], 0), M('Сколько стоит сыр?', ['5 евро', '7 евро', '10 евро'], 1), M('Сколько денег даёт покупатель?', ['8', '10', '20'], 1), M('Сколько сдачи?', ['1 евро', '2 евро', '3 евро'], 1)],
    find: [F('Как в тексте «я не понимаю»? No ___', 'entiendo'), F('Как в тексте «вот, возьмите»? Aquí ___', 'tiene')]
  },
  listen: {
    title: 'Номер телефона', scene: '📱👫',
    lines: [['Javi', 'Elena, ¿cuál es tu número de teléfono?', 'Елена, какой у тебя номер телефона?'], ['Elena', 'Seis, uno, cinco, tres, ocho, dos, nueve, cero, cuatro.', 'Шесть, один, пять, три, восемь, два, девять, ноль, четыре.'], ['Javi', 'Más despacio, por favor.', 'Медленнее, пожалуйста.'], ['Elena', 'Seis… uno… cinco… tres… ocho… dos… nueve… cero… cuatro.', 'Шесть… один… пять… три… восемь… два… девять… ноль… четыре.'], ['Javi', '¡Gracias! ¿Y cuántos años tienes?', 'Спасибо! А сколько тебе лет?'], ['Elena', 'Tengo diecinueve. ¿Y tú?', 'Девятнадцать. А тебе?'], ['Javi', 'Veinte.', 'Двадцать.']],
    q: [M('Номер Елены начинается с…', ['6-1-5', '6-5-1', '5-1-6'], 0), M('Сколько лет Елене?', ['18', '19', '20'], 1), M('Что просит Хави?', ['Повторить громче', 'Говорить медленнее', 'Написать номер'], 1)]
  },
  speak: [
    S('answer', '¿Cuántos años tienes?', 'Скажите свой возраст (числом до 20 или любым словом).', ['Tengo veinte años.', 'Tengo … años.'], 'tengo'),
    S('answer', '¿Cuál es tu número de teléfono?', 'Продиктуйте любой номер цифрами по-испански.', 'Mi número es seis, uno, cinco…', 'uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|cero'),
    S('answer', 'Вы не поняли собеседника. Попросите говорить медленнее.', 'Скажите «Я не понимаю, медленнее, пожалуйста».', 'No entiendo. Más despacio, por favor.', 'no entiendo|despacio'),
    S('answer', 'Спросите, сколько стоит кофе.', 'Задайте вопрос о цене.', '¿Cuánto cuesta el café?', 'cuánto|cuanto;cuesta')
  ],
  ex: [
    M('3 + 9 = ?', ['doce', 'trece', 'once'], 0),
    M('20 — это…', ['veinte', 'doce', 'diecinueve'], 0),
    T('Сколько стоит?', ['¿cuánto cuesta?', 'cuánto cuesta'], ''),
    X('¿Cuantos años tienes?', '¿Cuántos años tienes?', 'Вопросительное cuántos пишется с ударением.')
  ]
});

LS({
  id: 'a0-4', lv: 0, mod: 'Первые шаги', icon: '🧩', title: 'Первые предложения',
  goal: 'Сказать, кто вы, откуда, где живёте и что говорите на языках.',
  vocab: [
    ['yo soy', 'я (есть)', 'йо сой', 'Yo soy Maksat.', 'Я — Максат.', '🙋'],
    ['me llamo', 'меня зовут', 'ме йЯмо', 'Me llamo Elena.', 'Меня зовут Елена.', '🏷️'],
    ['soy de…', 'я из…', 'сой де', 'Soy de Kazajistán.', 'Я из Казахстана.', '🌍'],
    ['vivo en…', 'я живу в…', 'бИбо эн', 'Vivo en Almaty.', 'Я живу в Алматы.', '🏙️'],
    ['hablo', 'я говорю', 'Абло', 'Hablo ruso e inglés.', 'Я говорю по-русски и по-английски.', '🗣️'],
    ['un poco', 'немного', 'ун пОко', 'Hablo un poco de español.', 'Я немного говорю по-испански.', '🤏'],
    ['el español', 'испанский язык', 'эль эспаньОль', 'Estudio español.', 'Я изучаю испанский.', '🇪🇸'],
    ['el ruso', 'русский язык', 'эль рУсо (р раскатистое)', 'Mi madre habla ruso.', 'Моя мама говорит по-русски.', '📖'],
    ['y', 'и', 'и', 'Pan y queso.', 'Хлеб и сыр.', '➕'],
    ['pero', 'но', 'пЕро', 'Hablo inglés, pero no hablo francés.', 'Я говорю по-английски, но не говорю по-французски.', '↔️'],
    ['también', 'тоже', 'тамбьЕн', 'Yo también soy estudiante.', 'Я тоже студент.', '🤝'],
    ['muy', 'очень', 'муй', 'Es muy bonito.', 'Это очень красиво.', '💯'],
    ['el amigo / la amiga', 'друг / подруга', 'амИго / амИга', 'Ella es mi amiga.', 'Она моя подруга.', '👭'],
    ['el / la estudiante', 'студент(ка)', 'эстудьЯнте', 'Soy estudiante de español.', 'Я изучаю испанский (студент испанского).', '🎓']
  ],
  gr: [{
    id: 'g-word-order', title: 'Порядок слов, «я» без местоимения и род слов',
    rule: '<p>1. Базовый порядок слов — как в русском: <b>кто + что делает + остальное</b>: <i>Ana vive en Madrid.</i></p><p>2. Местоимение <b>yo</b> (я), <b>tú</b> (ты) обычно <b>не говорят</b>: окончание глагола уже показывает, кто действует. <i>Hablo español</i> = «Я говорю по-испански». Местоимение добавляют для акцента или контраста: <i>Yo soy de Rusia, y tú?</i></p><p>3. Каждое существительное имеет <b>род</b>: мужской (обычно на <b>-o</b>: el amigo) или женский (обычно на <b>-a</b>: la amiga). Это мы подробно разберём в A1.</p><p>4. Отрицание — просто <b>no</b> перед глаголом: <i>No hablo francés.</i></p><p>5. Союз <b>y</b> перед словом на i-/hi- меняется на <b>e</b>: <i>ruso <b>e</b> inglés</i>.</p>',
    struct: '(Подлежащее) + глагол + дополнение → (Yo) vivo en Almaty. · No + глагол → No hablo francés.',
    tbl: { h: ['Фраза', 'Перевод'], r: [['Me llamo…', 'Меня зовут…'], ['Soy de…', 'Я из…'], ['Vivo en…', 'Я живу в…'], ['Hablo…', 'Я говорю на…'], ['Soy estudiante / profesor / ingeniero', 'Я студент / учитель / инженер'], ['No hablo…', 'Я не говорю на…']] },
    ex: [['Me llamo Maksat y soy de Kazajistán.', 'Меня зовут Максат, я из Казахстана.'], ['Vivo en Madrid, pero soy de Kiev.', 'Живу в Мадриде, но я из Киева.'], ['Hablo ruso, inglés y un poco de español.', 'Говорю по-русски, по-английски и немного по-испански.'], ['No hablo francés.', 'Я не говорю по-французски.'], ['Mi amiga también es estudiante.', 'Моя подруга тоже студентка.'], ['Hablo ruso e inglés.', 'Я говорю по-русски и по-английски.']],
    err: [['Yo me llamo es Ana.', 'Me llamo Ana.', 'Me llamo уже значит «меня зовут», es не нужно.'], ['Yo no hablo no francés.', 'No hablo francés.', 'Достаточно одного no перед глаголом.'], ['Soy un estudiante.', 'Soy estudiante.', 'С профессией после ser артикль обычно не ставят.'], ['ruso y inglés', 'ruso e inglés', 'Перед i-/hi- союз y → e.']],
    drill: [
      F('___ llamo Maksat.', 'me', 'Me llamo — меня зовут.'),
      F('Soy ___ Kazajistán. (из)', 'de', 'ser de — быть откуда-то.'),
      F('Vivo ___ Almaty. (в)', 'en', 'vivir en — жить в.'),
      M('Как сказать «Я не говорю по-французски»?', ['No hablo francés.', 'Hablo no francés.', 'Yo hablo francés no.'], 0, 'no ставится перед глаголом.'),
      M('Выберите правильно:', ['Soy un profesor.', 'Soy profesor.'], 1, 'Профессия после ser — без артикля.'),
      F('Hablo ruso ___ inglés.', 'e', 'Перед i- союз y → e.', ['y', 'e'])
    ]
  }],
  read: {
    title: 'Анкета участника курса', img: '📝🌍',
    text: 'Me llamo Dimitri. Soy de Rusia, pero vivo en Barcelona. Soy ingeniero. Hablo ruso, inglés y un poco de español. Mi amiga Sara es de Italia. Ella también vive en Barcelona. Sara habla italiano, inglés y español muy bien. No hablo italiano, pero Sara habla un poco de ruso.',
    tr: 'Меня зовут Дмитрий. Я из России, но живу в Барселоне. Я инженер. Я говорю по-русски, по-английски и немного по-испански. Моя подруга Сара из Италии. Она тоже живёт в Барселоне. Сара отлично говорит по-итальянски, по-английски и по-испански. Я не говорю по-итальянски, но Сара немного говорит по-русски.',
    expr: [['soy ingeniero', 'я инженер'], ['muy bien', 'очень хорошо'], ['un poco de', 'немного (чего-то)'], ['ella también', 'она тоже']],
    q: [M('Где живёт Дмитрий?', ['В России', 'В Барселоне', 'В Италии'], 1), M('Кем работает Дмитрий?', ['Учителем', 'Инженером', 'Врачом'], 1), M('Откуда Сара?', ['Из Италии', 'Из Испании', 'Из России'], 0), M('Говорит ли Дмитрий по-итальянски?', ['Да', 'Нет', 'Немного'], 1)],
    find: [F('Как в тексте «но»? ___', 'pero'), F('Как в тексте «тоже»? ___', ['también', 'tambien'])]
  },
  listen: {
    title: 'На курсах испанского', scene: '🏫🙋',
    lines: [['Profesora', 'Hola a todos. Yo me llamo Isabel. ¿Y tú?', 'Всем привет. Меня зовут Исабель. А тебя?'], ['Omar', 'Me llamo Omar. Soy de Marruecos.', 'Меня зовут Омар. Я из Марокко.'], ['Profesora', '¿Dónde vives, Omar?', 'Где ты живёшь, Омар?'], ['Omar', 'Vivo en Granada.', 'Живу в Гранаде.'], ['Profesora', '¿Qué lenguas hablas?', 'На каких языках ты говоришь?'], ['Omar', 'Hablo árabe, francés y un poco de español.', 'Говорю по-арабски, по-французски и немного по-испански.']],
    q: [M('Как зовут преподавателя?', ['Isabel', 'Inés', 'Irene'], 0), M('Где живёт Омар?', ['В Марокко', 'В Гранаде', 'В Мадриде'], 1), M('Какие языки знает Омар?', ['Арабский, французский, немного испанский', 'Только испанский', 'Английский и арабский'], 0)]
  },
  speak: [
    S('about', 'Preséntate.', 'Представьтесь: имя, откуда вы, где живёте (3 предложения).', 'Me llamo Maksat. Soy de Kazajistán. Vivo en Almaty.', 'llamo|soy;de;vivo'),
    S('answer', '¿Qué lenguas hablas?', 'Скажите, на каких языках вы говорите.', 'Hablo ruso, inglés y un poco de español.', 'hablo'),
    S('build', 'no / hablo / francés', 'Составьте предложение «Я не говорю по-французски».', 'No hablo francés.', 'no hablo;francés|frances'),
    S('reply', 'Yo soy estudiante. ¿Y tú?', 'Скажите, что вы тоже студент(ка) — или назовите свою профессию.', ['Yo también soy estudiante.', 'Yo soy ingeniero.'], 'soy')
  ],
  ex: [
    T('Я живу в Мадриде.', ['vivo en madrid', 'yo vivo en madrid'], 'vivir en — жить в.'),
    T('Меня зовут Анна.', ['me llamo anna', 'me llamo ana'], ''),
    X('Yo soy de Rusia y vivo a Madrid.', 'Yo soy de Rusia y vivo en Madrid.', 'Жить в городе — vivir en.'),
    X('Hablo ruso y inglés.', 'Hablo ruso e inglés.', 'y перед i- → e.')
  ]
});
