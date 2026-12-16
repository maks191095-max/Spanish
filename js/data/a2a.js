/* ===================== LEVEL 2 · A2 (часть 1) ===================== */
LS({
  id: 'a2-1', lv: 2, mod: 'Работа и распорядок', icon: '🛁', title: 'Mi rutina — Возвратные глаголы',
  goal: 'Подробно описывать свой день с возвратными глаголами: levantarse, ducharse, acostarse.',
  vocab: [
    ['levantarse', 'вставать', 'лебантАрсе', 'Me levanto a las siete.', 'Я встаю в семь.', '⏰'],
    ['despertarse', 'просыпаться', 'деспертАрсе', 'Me despierto antes que el despertador.', 'Я просыпаюсь раньше будильника.', '🌅'],
    ['ducharse', 'принимать душ', 'дучАрсе', 'Se ducha por la noche.', 'Он принимает душ вечером.', '🚿'],
    ['vestirse', 'одеваться', 'бестИрсе', 'Los niños se visten solos.', 'Дети одеваются сами.', '👔'],
    ['lavarse los dientes', 'чистить зубы', 'лабАрсе лос дьЕнтес', 'Me lavo los dientes tres veces al día.', 'Я чищу зубы три раза в день.', '🪥'],
    ['afeitarse / maquillarse', 'бриться / краситься', 'афейтАрсе / макийАрсе', 'Mi padre se afeita cada mañana.', 'Мой отец бреется каждое утро.', '🪒'],
    ['acostarse', 'ложиться спать', 'акостАрсе', '¿A qué hora te acuestas?', 'Во сколько ты ложишься?', '🛌'],
    ['irse', 'уходить', 'Ирсе', 'Me voy, ¡hasta mañana!', 'Я ухожу, до завтра!', '🚪'],
    ['quedarse', 'оставаться', 'кедАрсе', 'Hoy me quedo en casa.', 'Сегодня я остаюсь дома.', '🏠'],
    ['llamarse', 'называться, зваться', 'йамАрсе', '¿Cómo se llama tu perro?', 'Как зовут твою собаку?', '🏷️'],
    ['sentirse', 'чувствовать себя', 'сентИрсе', 'Me siento mucho mejor.', 'Я чувствую себя намного лучше.', '🙂'],
    ['ponerse', 'надевать', 'понЕрсе', 'Ponte el abrigo, hace frío.', 'Надень пальто, холодно.', '🧥'],
    ['dormirse', 'засыпать', 'дормИрсе', 'Me duermo viendo la tele.', 'Я засыпаю перед телевизором.', '😪'],
    ['primero / después / al final', 'сначала / потом / в конце', 'примЕро / деспуЭс / аль финАль', 'Primero me ducho, después desayuno.', 'Сначала моюсь, потом завтракаю.', '🔢'],
    ['temprano / tarde', 'рано / поздно', 'темпрАно / тАрде', 'Los domingos me levanto tarde.', 'По воскресеньям я встаю поздно.', '🕰️']
  ],
  gr: [{
    id: 'g-reflexive', title: 'Возвратные глаголы',
    rule: '<p>Возвратный глагол — действие направлено на самого себя (как русское <b>-ся</b>: мыться, одеваться). В инфинитиве он кончается на <b>-se</b>: <i>levantarse, ducharse</i>.</p><p>При спряжении <b>se</b> превращается в местоимение по лицу и ставится <b>перед</b> глаголом: <b>me, te, se, nos, os, se</b>.</p><p>С инфинитивом и герундием местоимение можно ставить <b>в конец</b>, слитно: <i>Voy a ducharme = Me voy a duchar. Estoy duchándome = Me estoy duchando.</i></p><p>С частями тела и одеждой используется <b>артикль</b>, а не притяжательное: <i>Me lavo <b>las</b> manos</i> (а не «mis manos»).</p><p>Не все русские «-ся» = испанские -se, и наоборот: <i>estudiar</i> (учиться), но <i>llamarse</i> (называться) и <i>quedarse</i> (оставаться). Некоторые глаголы меняют смысл: <b>ir</b> — идти / <b>irse</b> — уходить; <b>dormir</b> — спать / <b>dormirse</b> — засыпать; <b>llamar</b> — звать, звонить / <b>llamarse</b> — зваться.</p>',
    struct: 'me / te / se / nos / os / se + глагол · инфинитив + местоимение: Tengo que levantarme.',
    conj: [C('levantarse', 'вставать', ['me levanto', 'te levantas', 'se levanta', 'nos levantamos', 'os levantáis', 'se levantan']), C('acostarse (o→ue)', 'ложиться спать', ['me acuesto', 'te acuestas', 'se acuesta', 'nos acostamos', 'os acostáis', 'se acuestan']), C('vestirse (e→i)', 'одеваться', ['me visto', 'te vistes', 'se viste', 'nos vestimos', 'os vestís', 'se visten'])],
    ex: [['Me levanto a las siete y me ducho.', 'Я встаю в семь и принимаю душ.'], ['Mis hijos se acuestan a las nueve.', 'Мои дети ложатся в девять.'], ['¿A qué hora te despiertas?', 'Во сколько ты просыпаешься?'], ['Nos vamos de vacaciones mañana.', 'Мы уезжаем в отпуск завтра.'], ['Tengo que irme, es tarde.', 'Мне пора уходить, уже поздно.'], ['Lávate las manos antes de comer.', 'Помой руки перед едой.'], ['No me siento bien.', 'Я неважно себя чувствую.']],
    err: [['Yo levanto a las siete.', 'Me levanto a las siete.', 'Без me получится «поднимаю (что-то)».'], ['Me lavo mis manos.', 'Me lavo las manos.', 'С частями тела — артикль.'], ['Voy a me duchar.', 'Voy a ducharme. / Me voy a duchar.', 'Местоимение либо перед всей группой, либо слитно в конце инфинитива.'], ['Me estudio español.', 'Estudio español.', 'estudiar — не возвратный глагол.']],
    drill: [
      F('Yo ___ levanto a las siete.', 'me', ''),
      F('¿A qué hora ___ acuestas?', 'te', ''),
      F('Mi hermano ___ ducha por la noche.', 'se', ''),
      F('Nosotros ___ vamos mañana.', 'nos', ''),
      F('Ella se ___ muy rápido. (vestirse)', 'viste', 'e → i: se viste.'),
      F('Ellos se ___ tarde. (acostarse)', 'acuestan', 'o → ue.'),
      F('Tengo que ___ temprano. (levantarse, инфинитив)', 'levantarme', 'Местоимение слитно с инфинитивом.'),
      M('«Я мою руки»:', ['Lavo mis manos.', 'Me lavo las manos.', 'Me lavo mis manos.'], 1)
    ]
  }],
  read: {
    title: 'Утро двух соседей', img: '🌞🌚',
    text: 'Raúl y Nacho comparten piso, pero tienen rutinas muy diferentes. Raúl es enfermero y trabaja por la mañana. Se despierta a las seis, se ducha con agua fría, se viste rápido y se va sin desayunar. Nacho es músico. Se acuesta a las tres de la madrugada y nunca se levanta antes de las doce. Por la tarde ensaya con su grupo. Los domingos, los dos se quedan en casa, cocinan juntos y se ríen mucho. Son muy diferentes, pero se llevan muy bien.',
    tr: 'Рауль и Начо снимают квартиру вместе, но у них совсем разный распорядок. Рауль — медбрат и работает утром. Он просыпается в шесть, принимает холодный душ, быстро одевается и уходит без завтрака. Начо — музыкант. Он ложится в три часа ночи и никогда не встаёт раньше двенадцати. Днём репетирует со своей группой. По воскресеньям оба остаются дома, вместе готовят и много смеются. Они очень разные, но прекрасно ладят.',
    expr: [['compartir piso', 'снимать квартиру вместе'], ['la madrugada', 'раннее утро, ночь (после полуночи)'], ['ensayar', 'репетировать'], ['reírse', 'смеяться'], ['llevarse bien', 'ладить']],
    q: [M('Кем работает Рауль?', ['Музыкантом', 'Медбратом', 'Поваром'], 1), M('Завтракает ли Рауль?', ['Да', 'Нет'], 1), M('Когда встаёт Начо?', ['В 6', 'Не раньше 12', 'В 3 ночи'], 1), M('Что они делают по воскресеньям?', ['Работают', 'Готовят вместе дома', 'Ходят в горы'], 1)],
    find: [F('Как в тексте «ладят»? se llevan ___', 'bien'), F('Как в тексте «уходит»? se ___', 'va')]
  },
  listen: {
    title: 'Тяжёлое утро', scene: '😴⏰',
    lines: [['Madre', '¡Pablo! ¡Son las ocho! ¿Todavía no te levantas?', 'Пабло! Уже восемь! Ты ещё не встаёшь?'], ['Pablo', 'Cinco minutos más, mamá…', 'Ещё пять минут, мама…'], ['Madre', '¡No! Tienes que ducharte y vestirte. El autobús pasa a las ocho y media.', 'Нет! Тебе нужно помыться и одеться. Автобус в половине девятого.'], ['Pablo', 'Vale, vale. Me levanto. ¿Dónde está mi camiseta azul?', 'Ладно, ладно. Встаю. Где моя синяя футболка?'], ['Madre', 'En la silla. Y no te olvides de lavarte los dientes.', 'На стуле. И не забудь почистить зубы.']],
    q: [M('Сколько времени?', ['7:30', '8:00', '8:30'], 1), M('Когда автобус?', ['В 8:00', 'В 8:30', 'В 9:00'], 1), M('Где футболка?', ['На кровати', 'На стуле', 'В шкафу'], 1)]
  },
  speak: [
    S('about', 'Describe tu rutina de la mañana.', 'Опишите утро: 5 действий по порядку (primero, después, luego…).', 'Primero me despierto a las siete. Después me ducho y me visto. Luego desayuno y me voy al trabajo.', 'me levanto|me despierto|me ducho|me visto;primero|después|despues|luego'),
    S('answer', '¿A qué hora te acuestas normalmente?', 'Ответьте с acostarse.', 'Normalmente me acuesto a las once.', 'me acuesto'),
    S('answer', '¿Qué haces los domingos por la mañana?', 'Используйте 2 возвратных глагола.', 'Los domingos me levanto tarde y me quedo en casa.', 'me levanto|me quedo|me ducho|me visto'),
    S('build', 'tengo / temprano / que / levantarme / mañana', 'Составьте «Завтра мне нужно рано встать».', 'Mañana tengo que levantarme temprano.', 'tengo que levantarme;temprano')
  ],
  ex: [
    T('Я встаю в семь.', ['me levanto a las siete'], ''),
    T('Как зовут твою сестру?', ['¿cómo se llama tu hermana?', 'cómo se llama tu hermana', 'como se llama tu hermana'], ''),
    X('Nosotros se levantamos temprano.', 'Nosotros nos levantamos temprano.', 'nosotros → nos.'),
    X('Me pongo mi abrigo.', 'Me pongo el abrigo.', 'С одеждой — артикль.')
  ]
});

LS({
  id: 'a2-2', lv: 2, mod: 'Работа и распорядок', icon: '💼', title: 'En el trabajo — Работа и коллеги',
  goal: 'Говорить об обязанностях и намерениях: tener que, hay que, deber, poder, acabar de, volver a.',
  vocab: [
    ['la reunión', 'совещание, встреча', 'ла рреуньОн', 'Tengo una reunión a las diez.', 'У меня совещание в десять.', '👥'],
    ['el jefe / la jefa', 'начальник / начальница', 'хЕфе / хЕфа', 'Mi jefa es muy exigente.', 'Моя начальница очень требовательная.', '🧑‍💼'],
    ['el horario', 'график, расписание', 'эль орАрьо', 'Tengo horario flexible.', 'У меня гибкий график.', '🗓️'],
    ['el sueldo', 'зарплата', 'эль суЭльдо', 'El sueldo es bueno.', 'Зарплата хорошая.', '💶'],
    ['el proyecto', 'проект', 'эль пройЕкто', 'Acabamos de terminar el proyecto.', 'Мы только что закончили проект.', '📊'],
    ['enviar un correo', 'отправить письмо (e-mail)', 'эмбьЯр ун коррЕо', 'Te envío el correo ahora.', 'Отправляю тебе письмо сейчас.', '📧'],
    ['tener que', 'быть должным, надо', 'тенЕр ке', 'Tengo que terminar el informe.', 'Мне нужно закончить отчёт.', '❗'],
    ['hay que', 'нужно (всем, безлично)', 'Ай ке', 'Hay que llegar puntual.', 'Нужно приходить вовремя.', '📌'],
    ['deber', 'быть должным (моральный долг, совет)', 'дебЕр', 'Debes descansar más.', 'Тебе стоит больше отдыхать.', '⚖️'],
    ['acabar de', 'только что (сделать)', 'акабАр де', 'Acabo de llegar a la oficina.', 'Я только что пришёл в офис.', '⏱️'],
    ['volver a', 'снова (сделать)', 'больбЕр а', 'Vuelve a llamar mañana.', 'Перезвони завтра.', '🔁'],
    ['empezar a / dejar de', 'начать / перестать', 'эмпеθАр а / дехАр де', 'He dejado de fumar.', 'Я бросил курить.', '🚭'],
    ['estar a punto de', 'вот-вот (что-то сделать)', 'эстАр а пУнто де', 'Estoy a punto de salir.', 'Я вот-вот выйду.', '⏳'],
    ['el compañero de trabajo', 'коллега', 'компаньЕро де трабАхо', 'Mis compañeros son majos.', 'Мои коллеги славные.', '🤝'],
    ['ayudar', 'помогать', 'айудАр', '¿Te puedo ayudar?', 'Могу тебе помочь?', '🆘']
  ],
  gr: [{
    id: 'g-infinitive', title: 'Частые конструкции с инфинитивом',
    rule: '<p>Многие важные смыслы выражаются схемой <b>глагол + (предлог) + инфинитив</b>. Первый глагол спрягается, второй остаётся в инфинитиве.</p><ul><li><b>tener que</b> + inf. — должен, надо (личная необходимость): <i>Tengo que trabajar.</i></li><li><b>hay que</b> + inf. — нужно (всем, безлично): <i>Hay que reservar.</i></li><li><b>deber</b> + inf. — должен (совет, моральный долг): <i>Debes dormir más.</i></li><li><b>poder</b> + inf. — мочь; <b>querer</b> + inf. — хотеть; <b>saber</b> + inf. — уметь</li><li><b>ir a</b> + inf. — собираться (урок 2-7)</li><li><b>acabar de</b> + inf. — только что сделал: <i>Acabo de comer.</i></li><li><b>volver a</b> + inf. — сделать снова: <i>Vuelvo a leer el libro.</i></li><li><b>empezar a / ponerse a</b> + inf. — начать; <b>dejar de</b> + inf. — перестать</li><li><b>estar a punto de</b> + inf. — вот-вот</li><li><b>pensar</b> + inf. — планировать: <i>Pienso cambiar de trabajo.</i></li></ul><p>После предлогов (para, sin, antes de, después de, al) всегда инфинитив: <i>Antes de salir, apago la luz. Al llegar, te llamo.</i></p>',
    struct: 'спрягаемый глагол + (que / a / de) + ИНФИНИТИВ → Acabo de llegar · Tienes que venir',
    tbl: { h: ['Конструкция', 'Значение', 'Пример'], r: [['tener que + inf.', 'надо (мне)', 'Tengo que llamar al cliente.'], ['hay que + inf.', 'нужно (вообще)', 'Hay que firmar aquí.'], ['deber + inf.', 'следует', 'Deberías descansar.'], ['acabar de + inf.', 'только что', 'Acaba de salir.'], ['volver a + inf.', 'снова', 'No vuelvas a llegar tarde.'], ['dejar de + inf.', 'перестать', 'Deja de mirar el móvil.'], ['empezar a + inf.', 'начать', 'Empecé a trabajar aquí en mayo.'], ['estar a punto de + inf.', 'вот-вот', 'El tren está a punto de salir.']] },
    ex: [['Tengo que enviar este correo hoy.', 'Мне нужно отправить это письмо сегодня.'], ['En esta empresa hay que llevar traje.', 'В этой компании нужно носить костюм.'], ['Debes hablar con el jefe.', 'Тебе стоит поговорить с начальником.'], ['La reunión acaba de empezar.', 'Совещание только что началось.'], ['¿Puedes volver a explicarlo?', 'Можешь объяснить ещё раз?'], ['Mi compañera ha dejado de trabajar aquí.', 'Моя коллега перестала здесь работать.'], ['Antes de salir, apaga el ordenador.', 'Перед уходом выключи компьютер.']],
    err: [['Tengo de trabajar.', 'Tengo que trabajar.', 'tener que, а не de.'], ['Hay que yo trabajo.', 'Tengo que trabajar.', 'hay que — безличное, без подлежащего.'], ['Acabo llegar.', 'Acabo de llegar.', 'acabar de — с предлогом.'], ['Antes de salgo…', 'Antes de salir…', 'После предлога — инфинитив.'], ['Puedo que ayudar.', 'Puedo ayudar.', 'После poder — сразу инфинитив.']],
    drill: [
      F('Mañana tengo ___ trabajar.', 'que', ''),
      F('___ que reservar mesa los sábados. (безлично)', 'hay', ''),
      F('Acabo ___ llegar a casa.', 'de', ''),
      F('Vuelve ___ llamar, por favor.', 'a', ''),
      F('Mi padre ha dejado ___ fumar.', 'de', ''),
      F('El tren está a punto ___ salir.', 'de', ''),
      M('Совет «Тебе стоит больше спать»:', ['Hay que dormir más.', 'Debes dormir más.', 'Acabas de dormir más.'], 1),
      F('Después de ___ (comer), descanso.', 'comer', 'После предлога — инфинитив.')
    ]
  }],
  read: {
    title: 'Письмо новому сотруднику', img: '📧🏢',
    text: 'Hola, Andrea: ¡Bienvenida al equipo! Te explico algunas cosas importantes. Aquí empezamos a trabajar a las nueve, pero el horario es flexible: puedes llegar entre las ocho y las diez. Hay que fichar al entrar y al salir. Los lunes tenemos una reunión de equipo a las diez; no debes llegar tarde, porque el jefe se enfada. Acabamos de empezar un proyecto nuevo con un cliente de México y vas a trabajar conmigo. Si tienes dudas, puedes escribirme cuando quieras. Un saludo, Óscar.',
    tr: 'Привет, Андреа! Добро пожаловать в команду! Объясню тебе несколько важных вещей. Мы начинаем работать в девять, но график гибкий: можешь приходить с восьми до десяти. Нужно отмечаться при входе и выходе. По понедельникам в десять у нас совещание команды; опаздывать нельзя, потому что начальник сердится. Мы только что начали новый проект с клиентом из Мексики, и ты будешь работать со мной. Если будут вопросы, можешь писать мне когда угодно. С уважением, Оскар.',
    expr: [['¡Bienvenida!', 'Добро пожаловать!'], ['fichar', 'отмечаться (на работе)'], ['al entrar', 'при входе'], ['enfadarse', 'сердиться'], ['cuando quieras', 'когда захочешь'], ['un saludo', 'с уважением (в письме)']],
    q: [M('Когда можно приходить на работу?', ['Строго в 9', 'С 8 до 10', 'После 10'], 1), M('Что нужно делать при входе и выходе?', ['Звонить начальнику', 'Отмечаться', 'Писать отчёт'], 1), M('Когда совещание?', ['По понедельникам в 10', 'По пятницам', 'Каждый день'], 0), M('С кем новый проект?', ['С клиентом из Мексики', 'С клиентом из Испании', 'С банком'], 0)],
    find: [F('Как в тексте «мы только что начали»? ___ de empezar', 'acabamos'), F('Как в тексте «нужно отмечаться»? ___ que fichar', 'hay')]
  },
  listen: {
    title: 'Разговор коллег', scene: '☕💻',
    lines: [['Bea', 'Luis, ¿tienes un momento?', 'Луис, у тебя есть минутка?'], ['Luis', 'Ahora no, estoy a punto de entrar en una reunión.', 'Сейчас нет, я вот-вот иду на совещание.'], ['Bea', 'Es que acaba de llamar el cliente. Hay que cambiar el presupuesto.', 'Просто только что звонил клиент. Нужно изменить смету.'], ['Luis', 'Vaya. Tenemos que hablar con Marta primero.', 'Вот как. Сначала нужно поговорить с Мартой.'], ['Bea', 'Vale. ¿Puedes volver a llamarlo después de la reunión?', 'Хорошо. Можешь перезвонить ему после совещания?'], ['Luis', 'Sí, claro. Te aviso.', 'Да, конечно. Я тебе сообщу.']],
    q: [M('Почему Луис занят?', ['Обедает', 'Идёт на совещание', 'Говорит по телефону'], 1), M('Кто только что звонил?', ['Начальник', 'Клиент', 'Марта'], 1), M('Что нужно изменить?', ['График', 'Смету (бюджет)', 'Договор'], 1)]
  },
  speak: [
    S('describe', '¿Cómo es tu trabajo?', 'Опишите работу: где, график, что нужно делать (tener que / hay que).', 'Trabajo en una empresa de software. Tengo horario flexible. Tengo que hablar con clientes y escribir informes.', 'trabajo;tengo que|hay que|debo'),
    S('reply', '¿Vienes a tomar algo después del trabajo?', 'Откажитесь: вам надо закончить проект.', 'Lo siento, no puedo. Tengo que terminar un proyecto.', 'tengo que|no puedo'),
    S('answer', 'Что вы только что сделали? (acabar de)', 'Скажите, что вы только что сделали.', 'Acabo de comer.', 'acabo de'),
    S('answer', 'Дайте совет коллеге, который очень устал.', 'Используйте deber.', 'Debes descansar más y dormir bien.', 'debes|deberías|deberias'),
    R('Звонок от клиента', 'Вы на работе, звонит клиент.', [['Buenos días, quería hablar con el señor Pérez.', 'acaba de|no está|un momento|ahora', 'Lo siento, acaba de salir.'], ['¿Puede llamarme él más tarde?', 'sí|si|claro|puede', 'Sí, claro. ¿Cuál es su número?'], ['Es el 612 345 678. Es urgente.', 'vale|de acuerdo|entendido|gracias', 'De acuerdo. Le digo que tiene que llamarle hoy.']])
  ],
  ex: [
    T('Мне нужно работать в субботу.', ['tengo que trabajar el sábado', 'el sábado tengo que trabajar', 'tengo que trabajar el sabado'], ''),
    T('Я только что пришёл.', ['acabo de llegar'], ''),
    X('Tengo de llamar al cliente.', 'Tengo que llamar al cliente.', 'tener que.'),
    X('Antes de salgo, apago la luz.', 'Antes de salir, apago la luz.', 'После предлога — инфинитив.')
  ]
});

LS({
  id: 'a2-3', lv: 2, mod: 'Прошлое', icon: '✅', title: '¿Qué has hecho hoy? — Pretérito Perfecto',
  goal: 'Рассказывать о том, что вы сделали сегодня, на этой неделе, и о жизненном опыте.',
  vocab: [
    ['hoy / esta mañana', 'сегодня / сегодня утром', 'ой / Эста маньЯна', 'Esta mañana he ido al médico.', 'Сегодня утром я ходил к врачу.', '🌤️'],
    ['esta semana / este año', 'на этой неделе / в этом году', 'Эста семАна', 'Este año he viajado mucho.', 'В этом году я много путешествовал.', '📅'],
    ['ya', 'уже', 'йа', 'Ya he terminado.', 'Я уже закончил.', '✔️'],
    ['todavía no / aún no', 'ещё не', 'тодабИа но', 'Todavía no he comido.', 'Я ещё не ел.', '⌛'],
    ['alguna vez', 'когда-нибудь', 'альгУна бэθ', '¿Has estado alguna vez en Perú?', 'Ты когда-нибудь был в Перу?', '❓'],
    ['nunca', 'никогда', 'нУнка', 'Nunca he visto la nieve.', 'Я никогда не видел снег.', '🚫'],
    ['muchas veces', 'много раз', 'мУчас бЭθес', 'He estado en Madrid muchas veces.', 'Я много раз был в Мадриде.', '🔁'],
    ['últimamente', 'в последнее время', 'УльтимамЕнте', 'Últimamente he dormido poco.', 'В последнее время я мало сплю.', '📉'],
    ['hacer (hecho)', 'делать (сделано)', 'Эчо', '¿Qué has hecho?', 'Что ты сделал?', '🛠️'],
    ['ver (visto)', 'видеть (увиденный)', 'бИсто', '¿Has visto mis gafas?', 'Ты видел мои очки?', '👀'],
    ['decir (dicho)', 'сказать (сказанный)', 'дИчо', '¿Qué te ha dicho?', 'Что он тебе сказал?', '💬'],
    ['escribir (escrito)', 'писать (написанный)', 'эскрИто', 'He escrito un correo.', 'Я написал письмо.', '✍️'],
    ['volver (vuelto)', 'вернуться', 'буЭльто', 'Ha vuelto a casa.', 'Он вернулся домой.', '🔙'],
    ['romper (roto)', 'сломать (сломанный)', 'рОто', 'Se ha roto el móvil.', 'Сломался телефон.', '💔'],
    ['perder', 'терять', 'пердЕр', 'He perdido las llaves.', 'Я потерял ключи.', '🔑']
  ],
  gr: [{
    id: 'g-perfecto', title: 'Pretérito Perfecto',
    rule: '<p><b>Образование:</b> haber в настоящем (he, has, ha, hemos, habéis, han) + <b>причастие</b>.</p><p>Причастие: <b>-ar → -ado</b> (hablado), <b>-er/-ir → -ido</b> (comido, vivido). Причастие <b>не меняется</b> по роду и числу: <i>Ella ha comido.</i></p><p><b>Неправильные причастия:</b> hacer → hecho, ver → visto, decir → dicho, escribir → escrito, poner → puesto, volver → vuelto, abrir → abierto, romper → roto, morir → muerto, descubrir → descubierto.</p><p><b>Когда используется</b> (в Испании):</p><ul><li>действие в период, который <b>ещё не закончился</b>: hoy, esta mañana, esta semana, este mes, este año;</li><li><b>жизненный опыт</b> без указания времени: <i>¿Has estado alguna vez en Cuba?</i>, nunca, muchas veces;</li><li>с <b>ya</b> / <b>todavía no</b>.</li></ul><p class="note">🌎 В Латинской Америке вместо Perfecto в этих случаях обычно используют Indefinido: <i>Hoy comí</i> вместо <i>Hoy he comido</i>. Оба варианта понятны.</p><p>Ничего не ставится между haber и причастием: <i>No lo he visto</i> (а не «he no visto»).</p>',
    struct: 'haber (he, has, ha, hemos, habéis, han) + -ado / -ido',
    conj: [C('hablar', 'говорить', ['he hablado', 'has hablado', 'ha hablado', 'hemos hablado', 'habéis hablado', 'han hablado'], 'Pretérito Perfecto'), C('hacer', 'делать', ['he hecho', 'has hecho', 'ha hecho', 'hemos hecho', 'habéis hecho', 'han hecho'], 'Pretérito Perfecto')],
    ex: [['Hoy he trabajado mucho.', 'Сегодня я много работал.'], ['Esta semana hemos ido dos veces al cine.', 'На этой неделе мы два раза ходили в кино.'], ['¿Has estado alguna vez en México?', 'Ты когда-нибудь был в Мексике?'], ['Nunca he comido pulpo.', 'Я никогда не ел осьминога.'], ['Ya he hecho los deberes.', 'Я уже сделал домашнее задание.'], ['Todavía no han llegado.', 'Они ещё не пришли.'], ['¿Qué te ha dicho el médico?', 'Что тебе сказал врач?']],
    err: [['He hacido la comida.', 'He hecho la comida.', 'hacer → hecho (неправильное причастие).'], ['Ella ha comida.', 'Ella ha comido.', 'Причастие не согласуется с подлежащим.'], ['He no visto la película.', 'No he visto la película.', 'no ставится перед haber.'], ['Ayer he ido al cine.', 'Ayer fui al cine.', 'С ayer (законченный период) — Indefinido.'], ['Tengo comido.', 'He comido.', 'Вспомогательный глагол — haber, не tener.']],
    drill: [
      F('Hoy ___ trabajado mucho. (yo)', 'he', ''),
      F('¿___ estado alguna vez en Cuba? (tú)', 'has', ''),
      F('Nosotros ___ comido paella esta semana.', 'hemos', ''),
      F('He ___ un correo a mi jefe. (escribir)', 'escrito', 'escribir → escrito.'),
      F('¿Qué has ___ hoy? (hacer)', 'hecho', 'hacer → hecho.'),
      F('Mis padres han ___ de vacaciones. (volver)', 'vuelto', 'volver → vuelto.'),
      F('¿Has ___ mis gafas? (ver)', 'visto', 'ver → visto.'),
      M('Правильный порядок:', ['No he visto nada.', 'He no visto nada.', 'He visto no nada.'], 0)
    ]
  }],
  read: {
    title: 'Ужасный день', img: '😫☔',
    text: '¡Qué día! Esta mañana no ha sonado el despertador y me he levantado tarde. No he desayunado y he salido corriendo de casa. En la calle ha empezado a llover y, claro, no he cogido el paraguas. He llegado a la oficina mojado y tarde. Mi jefe me ha mirado muy serio. Luego se me ha roto el ordenador y he perdido un documento importante. Por la tarde, por suerte, mi compañera me ha ayudado a recuperarlo. Ahora estoy en casa y solo quiero dormir. ¡Nunca he tenido un día tan malo!',
    tr: 'Ну и день! Сегодня утром не прозвенел будильник, и я встал поздно. Я не позавтракал и выбежал из дома. На улице начался дождь, и, конечно, я не взял зонт. Я пришёл в офис мокрым и с опозданием. Начальник посмотрел на меня очень серьёзно. Потом у меня сломался компьютер и я потерял важный документ. Днём, к счастью, коллега помогла мне его восстановить. Сейчас я дома и хочу только спать. У меня никогда не было такого плохого дня!',
    expr: [['sonar', 'звенеть'], ['salir corriendo', 'выбежать'], ['coger el paraguas', 'взять зонт'], ['mojado', 'мокрый'], ['por suerte', 'к счастью'], ['se me ha roto', 'у меня сломался']],
    q: [M('Почему он встал поздно?', ['Не прозвенел будильник', 'Болел', 'Поздно лёг'], 0), M('Что он забыл взять?', ['Ключи', 'Зонт', 'Телефон'], 1), M('Что случилось с компьютером?', ['Его украли', 'Он сломался', 'Он потерялся'], 1), M('Кто ему помог?', ['Начальник', 'Коллега', 'Жена'], 1)],
    find: [F('Как в тексте «к счастью»? por ___', 'suerte'), F('Как в тексте «я потерял»? he ___', 'perdido')]
  },
  listen: {
    title: 'Опыт путешествий', scene: '🌎✈️',
    lines: [['Nerea', '¿Has estado alguna vez en Latinoamérica?', 'Ты когда-нибудь был в Латинской Америке?'], ['Timur', 'Sí, he estado en México dos veces. ¿Y tú?', 'Да, я был в Мексике два раза. А ты?'], ['Nerea', 'Yo nunca he estado allí, pero este año he viajado mucho por Europa.', 'Я там никогда не была, но в этом году много путешествовала по Европе.'], ['Timur', '¿Ah, sí? ¿Adónde has ido?', 'Да? Куда ездила?'], ['Nerea', 'He ido a Italia, a Portugal y a Grecia. Ya he comprado billetes para Noruega.', 'В Италию, Португалию и Грецию. Уже купила билеты в Норвегию.']],
    q: [M('Сколько раз Тимур был в Мексике?', ['Ни разу', 'Один', 'Два'], 2), M('Была ли Нерея в Латинской Америке?', ['Да', 'Никогда'], 1), M('Куда Нерея уже купила билеты?', ['В Грецию', 'В Норвегию', 'В Мексику'], 1)]
  },
  speak: [
    S('answer', '¿Qué has hecho hoy?', 'Расскажите 3–4 вещи, которые вы сделали сегодня.', 'Hoy me he levantado a las siete, he trabajado y he estudiado español.', 'he|has|ha|hemos'),
    S('answer', '¿Has estado alguna vez en España?', 'Ответьте про опыт (sí, he estado… / no, nunca he estado…).', 'No, nunca he estado en España, pero quiero ir.', 'he estado|nunca'),
    S('answer', 'Назовите что-то, чего вы никогда не делали.', 'Nunca he…', 'Nunca he comido sushi.', 'nunca he'),
    S('reply', '¿Ya has terminado el informe?', 'Скажите, что ещё не закончили.', 'Todavía no lo he terminado.', 'todavía no|todavia no|aún no|aun no')
  ],
  ex: [
    T('Сегодня я много работал.', ['hoy he trabajado mucho', 'he trabajado mucho hoy'], ''),
    T('Ты когда-нибудь был в Испании?', ['¿has estado alguna vez en españa?', 'has estado alguna vez en españa', 'has estado alguna vez en espana'], ''),
    X('He escribido una carta.', 'He escrito una carta.', 'escribir → escrito.'),
    X('Nosotros hemos no comido.', 'Nosotros no hemos comido.', 'no ставится перед haber.')
  ]
});

LS({
  id: 'a2-4', lv: 2, mod: 'Прошлое', icon: '🧳', title: 'El fin de semana pasado — Pretérito Indefinido',
  goal: 'Рассказывать о законченных событиях в прошлом: вчера, в прошлом году, в 2015 году.',
  vocab: [
    ['ayer / anteayer', 'вчера / позавчера', 'айЕр / антеайЕр', 'Ayer fui al cine.', 'Вчера я ходил в кино.', '⏪'],
    ['anoche', 'вчера вечером', 'анОче', 'Anoche cené con Ana.', 'Вчера вечером я ужинал с Аной.', '🌃'],
    ['la semana pasada', 'на прошлой неделе', 'ла семАна пасАда', 'La semana pasada estuve enfermo.', 'На прошлой неделе я болел.', '📆'],
    ['el año pasado', 'в прошлом году', 'эль Аньо пасАдо', 'El año pasado viajé a Perú.', 'В прошлом году я ездил в Перу.', '🗓️'],
    ['hace dos días', 'два дня назад', 'Аθе дос дИас', 'Llegué hace dos días.', 'Я приехал два дня назад.', '⏮️'],
    ['en 2015', 'в 2015 году', 'эн дос миль кИнθе', 'Nací en 1995.', 'Я родился в 1995 году.', '📜'],
    ['viajar', 'путешествовать', 'бьяхАр', 'Viajamos en tren.', 'Мы ехали на поезде.', '🚆'],
    ['visitar', 'посещать', 'беситАр', 'Visité el museo del Prado.', 'Я посетил музей Прадо.', '🏛️'],
    ['conocer (pasado)', 'познакомиться', 'коноθЕр', 'Conocí a mi mujer en Roma.', 'Я познакомился с женой в Риме.', '💞'],
    ['pasarlo bien / mal', 'хорошо / плохо провести время', 'пасАрло бьен', '¡Lo pasamos genial!', 'Мы отлично провели время!', '🥳'],
    ['alquilar un coche', 'арендовать машину', 'алькилАр ун кОче', 'Alquilamos un coche en el aeropuerto.', 'Мы арендовали машину в аэропорту.', '🚗'],
    ['la playa / la montaña', 'пляж / горы', 'плАйя / монтАнья', 'Fuimos a la montaña.', 'Мы ездили в горы.', '🏔️'],
    ['de repente', 'вдруг', 'де рРепЭнте', 'De repente empezó a llover.', 'Вдруг пошёл дождь.', '⚡'],
    ['luego / más tarde', 'потом / позже', 'луЭго / мас тАрде', 'Luego fuimos a cenar.', 'Потом мы пошли ужинать.', '➡️'],
    ['durante', 'в течение', 'дурАнте', 'Estuve allí durante una semana.', 'Я был там неделю.', '⏳']
  ],
  gr: [{
    id: 'g-indefinido', title: 'Pretérito Indefinido',
    rule: '<p><b>Indefinido</b> — законченное действие в <b>законченный период</b> прошлого: ayer, anoche, el lunes pasado, el año pasado, en 2010, hace tres días. Это «что произошло» — главная линия рассказа.</p><p><b>Правильные окончания:</b></p><ul><li>-ar: <b>-é, -aste, -ó, -amos, -asteis, -aron</b></li><li>-er/-ir: <b>-í, -iste, -ió, -imos, -isteis, -ieron</b></li></ul><p>Ударение важно: <i>hablo</i> (я говорю) ≠ <i>habló</i> (он сказал).</p><p><b>Главные неправильные:</b></p><ul><li><b>ser / ir</b> — одинаковые формы: fui, fuiste, fue, fuimos, fuisteis, fueron (смысл понятен из контекста).</li><li>основа + <b>-e, -iste, -o, -imos, -isteis, -ieron</b> (без ударения!): tener → <b>tuv-</b>, estar → <b>estuv-</b>, hacer → <b>hic-</b> (él hizo), poder → <b>pud-</b>, poner → <b>pus-</b>, querer → <b>quis-</b>, venir → <b>vin-</b>, saber → <b>sup-</b>.</li><li>decir → dije, dijiste, dijo, dijimos, dijisteis, <b>dijeron</b>; traer → traje…</li><li>Орфография yo: llegar → lle<b>gué</b>, buscar → bus<b>qué</b>, empezar → empe<b>cé</b>.</li><li>e→i, o→u в 3-м лице: pedir → pidió, pidieron; dormir → durmió.</li></ul>',
    struct: 'ayer / el año pasado / en 2015 / hace + время → Indefinido',
    conj: [C('viajar', 'путешествовать', ['viajé', 'viajaste', 'viajó', 'viajamos', 'viajasteis', 'viajaron'], 'Indefinido'), C('comer', 'есть', ['comí', 'comiste', 'comió', 'comimos', 'comisteis', 'comieron'], 'Indefinido'), C('ir / ser', 'идти / быть', ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'], 'Indefinido'), C('tener', 'иметь', ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron'], 'Indefinido'), C('hacer', 'делать', ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'], 'Indefinido'), C('estar', 'быть', ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron'], 'Indefinido')],
    ex: [['Ayer trabajé hasta las ocho.', 'Вчера я работал до восьми.'], ['El verano pasado fuimos a Italia.', 'Прошлым летом мы ездили в Италию.'], ['¿Qué hiciste el fin de semana?', 'Что ты делал на выходных?'], ['Nací en Almaty en 1994.', 'Я родился в Алматы в 1994 году.'], ['Estuvimos en la playa todo el día.', 'Мы весь день были на пляже.'], ['Mis padres se conocieron en la universidad.', 'Мои родители познакомились в университете.'], ['No pude venir porque tuve un problema.', 'Я не смог прийти, потому что у меня была проблема.']],
    err: [['Ayer he ido al cine.', 'Ayer fui al cine.', 'С ayer — Indefinido (в Испании).'], ['Yo hací la cena.', 'Yo hice la cena.', 'hacer → hice.'], ['Él hació / Él hizó', 'Él hizo', 'hizo — без ударения, с z.'], ['Tuví / estuví', 'tuve / estuve', 'У неправильных форм нет ударения на конце.'], ['Ellos dijieron', 'Ellos dijeron', 'После j окончание -eron.']],
    drill: [
      F('Ayer yo ___ al cine. (ir)', 'fui', ''),
      F('El año pasado nosotros ___ a Perú. (viajar)', 'viajamos', ''),
      F('¿Qué ___ tú el sábado? (hacer)', 'hiciste', ''),
      F('Mi hermano ___ en 1998. (nacer)', ['nació', 'nacio'], '-er: él → -ió.'),
      F('Ayer ___ (yo) en casa todo el día. (estar)', 'estuve', ''),
      F('Ellos no ___ venir. (poder)', 'pudieron', ''),
      F('Yo ___ a casa a las diez. (llegar)', ['llegué', 'llegue'], 'g → gu перед e.'),
      F('Ella me ___ la verdad. (decir)', 'dijo', '')
    ]
  }],
  read: {
    title: 'Выходные в Толедо', img: '🏰📸',
    text: 'El sábado pasado mi novio y yo fuimos a Toledo. Salimos de Madrid a las nueve en tren y llegamos en solo media hora. Primero visitamos la catedral, que es impresionante. Luego caminamos por las calles estrechas del casco antiguo y compramos mazapán, el dulce típico de la ciudad. Comimos en un restaurante pequeño con vistas al río. Por la tarde hizo mucho calor, así que descansamos en un parque. Volvimos a Madrid a las ocho. Lo pasamos muy bien, pero llegamos muy cansados.',
    tr: 'В прошлую субботу мы с моим парнем ездили в Толедо. Мы выехали из Мадрида в девять на поезде и доехали всего за полчаса. Сначала мы посетили собор, который впечатляет. Потом гуляли по узким улочкам старого города и купили марципан — типичную сладость города. Пообедали в маленьком ресторане с видом на реку. Днём было очень жарко, так что мы отдыхали в парке. Вернулись в Мадрид в восемь. Мы отлично провели время, но приехали очень уставшими.',
    expr: [['el casco antiguo', 'старый город'], ['estrecho', 'узкий'], ['el dulce típico', 'типичная сладость'], ['hizo calor', 'было жарко'], ['lo pasamos bien', 'хорошо провели время']],
    q: [M('Как они добрались до Толедо?', ['На машине', 'На поезде', 'На автобусе'], 1), M('Сколько длилась поездка?', ['Полчаса', 'Час', 'Два часа'], 0), M('Что они купили?', ['Сувенир', 'Марципан', 'Вино'], 1), M('Почему они отдыхали в парке?', ['Устали', 'Было жарко', 'Шёл дождь'], 1)],
    find: [F('Как в тексте «мы вернулись»? ___', 'volvimos'), F('Как в тексте «было жарко»? ___ mucho calor', 'hizo')]
  },
  listen: {
    title: 'Как прошли выходные?', scene: '🗣️🏖️',
    lines: [['Rocío', '¡Hola, Iván! ¿Qué tal el fin de semana?', 'Привет, Иван! Как выходные?'], ['Iván', 'Genial. Fui a Valencia con unos amigos.', 'Отлично. Ездил в Валенсию с друзьями.'], ['Rocío', '¡Qué bien! ¿Qué hicisteis?', 'Здорово! Что делали?'], ['Iván', 'El sábado estuvimos en la playa y por la noche comimos paella. El domingo visitamos la Ciudad de las Artes.', 'В субботу были на пляже, а вечером ели паэлью. В воскресенье посетили Город искусств.'], ['Rocío', '¿Y cómo volvisteis?', 'А как вернулись?'], ['Iván', 'En coche. Tardamos cuatro horas por el tráfico.', 'На машине. Ехали четыре часа из-за пробок.']],
    q: [M('Куда ездил Иван?', ['В Барселону', 'В Валенсию', 'В Севилью'], 1), M('Что они ели в субботу вечером?', ['Тапас', 'Паэлью', 'Пиццу'], 1), M('Сколько они ехали обратно?', ['2 часа', '3 часа', '4 часа'], 2)]
  },
  speak: [
    S('about', '¿Qué hiciste el fin de semana pasado?', 'Расскажите о прошлых выходных: 4–5 действий в Indefinido.', 'El sábado me levanté tarde, fui al centro y comí con amigos. El domingo estuve en casa y vi una película.', 'fui|estuve|comí|comi|vi|hice|visité|visite|me levanté|me levante'),
    S('answer', '¿Dónde y cuándo naciste?', 'Скажите, где и когда родились.', 'Nací en Almaty en 1995.', 'nací|naci'),
    S('describe', 'Cuenta tu último viaje.', 'Расскажите о последней поездке: куда, когда, с кем, что делали.', 'El año pasado fui a Estambul con mi mujer. Visitamos muchos museos y comimos muy bien.', 'fui|viajé|viaje|estuve;el año pasado|el verano pasado|hace|en'),
    S('reply', 'Ayer te llamé y no contestaste.', 'Объясните, почему не ответили (Indefinido).', 'Perdona, estuve en una reunión y no vi el móvil.', 'estuve|tuve|fui|no pude|no vi')
  ],
  ex: [
    T('Вчера я ходил в кино.', ['ayer fui al cine'], ''),
    T('Что ты делал в субботу?', ['¿qué hiciste el sábado?', 'qué hiciste el sábado', 'que hiciste el sabado'], ''),
    X('El año pasado he viajado a Perú.', 'El año pasado viajé a Perú.', 'Законченный период → Indefinido.'),
    X('Ayer yo hací deporte.', 'Ayer yo hice deporte.', 'hacer → hice.')
  ]
});

LS({
  id: 'a2-5', lv: 2, mod: 'Прошлое', icon: '🧸', title: 'Cuando era pequeño — Pretérito Imperfecto',
  goal: 'Описывать прошлое: привычки, детство, обстановку и как было раньше.',
  vocab: [
    ['de pequeño / de niño', 'в детстве', 'де пекЕньо / де нИньо', 'De pequeño vivía en un pueblo.', 'В детстве я жил в деревне.', '🧒'],
    ['antes', 'раньше', 'Антес', 'Antes fumaba, ahora no.', 'Раньше я курил, теперь нет.', '⏮️'],
    ['siempre / a menudo', 'всегда / часто', 'сьЕмпре / а менУдо', 'A menudo jugábamos en la calle.', 'Мы часто играли на улице.', '🔁'],
    ['todos los veranos', 'каждое лето', 'тОдос лос берАнос', 'Todos los veranos íbamos al mar.', 'Каждое лето мы ездили на море.', '🏖️'],
    ['el pueblo', 'деревня, городок', 'эль пуЭбло', 'Mis abuelos tenían una casa en el pueblo.', 'У бабушки с дедушкой был дом в деревне.', '🏡'],
    ['el colegio', 'школа', 'эль колЕхьо', 'Iba al colegio andando.', 'Я ходил в школу пешком.', '🏫'],
    ['el juguete', 'игрушка', 'эль хугЕте', 'Mi juguete favorito era un tren.', 'Моей любимой игрушкой был поезд.', '🧸'],
    ['jugar', 'играть', 'хугАр', 'Jugaba al fútbol todos los días.', 'Я играл в футбол каждый день.', '⚽'],
    ['travieso', 'озорной', 'трабьЕсо', 'Era un niño muy travieso.', 'Я был очень озорным ребёнком.', '😜'],
    ['tener miedo', 'бояться', 'тенЕр мьЕдо', 'Tenía miedo de los perros.', 'Я боялся собак.', '😨'],
    ['soler + inf.', 'обычно (делать)', 'солЕр', 'Solía leer antes de dormir.', 'Я обычно читал перед сном.', '📚'],
    ['ya no', 'больше не', 'йа но', 'Ya no vivo allí.', 'Я больше там не живу.', '🚫'],
    ['el recuerdo', 'воспоминание', 'эль рРекуЭрдо', 'Tengo buenos recuerdos de mi infancia.', 'У меня хорошие воспоминания о детстве.', '💭'],
    ['la infancia', 'детство', 'ла инфАнθья', 'Tuve una infancia feliz.', 'У меня было счастливое детство.', '🎈'],
    ['mientras', 'пока, в то время как', 'мьЕнтрас', 'Mientras cocinaba, escuchaba música.', 'Пока готовил, слушал музыку.', '🎧']
  ],
  gr: [{
    id: 'g-imperfecto', title: 'Pretérito Imperfecto',
    rule: '<p><b>Imperfecto</b> описывает прошлое как «картинку» или «фон», без начала и конца:</p><ul><li><b>привычки</b> в прошлом: <i>De niño jugaba al fútbol</i> (раньше / обычно);</li><li><b>описания</b> людей, мест, обстановки: <i>La casa era grande y tenía un jardín.</i></li><li><b>время, возраст</b> в прошлом: <i>Eran las diez. Tenía cinco años.</i></li><li>действие <b>в процессе</b>, которое было прервано: <i>Dormía cuando sonó el teléfono.</i></li><li>вежливая просьба: <i>Quería un café.</i></li></ul><p>Маркеры: antes, de pequeño, siempre, todos los días, a menudo, normalmente, mientras.</p><p><b>Образование</b> — очень простое:</p><ul><li>-ar: <b>-aba, -abas, -aba, -ábamos, -abais, -aban</b></li><li>-er/-ir: <b>-ía, -ías, -ía, -íamos, -íais, -ían</b></li></ul><p>Всего <b>три неправильных</b> глагола: <b>ser</b> (era), <b>ir</b> (iba), <b>ver</b> (veía).</p><p>По-русски Imperfecto часто соответствует <b>несовершенному виду</b>: «играл, жил, ходил».</p>',
    struct: 'основа + -aba / -ía · антес / в детстве / обычно → Imperfecto',
    conj: [C('jugar', 'играть', ['jugaba', 'jugabas', 'jugaba', 'jugábamos', 'jugabais', 'jugaban'], 'Imperfecto'), C('tener', 'иметь', ['tenía', 'tenías', 'tenía', 'teníamos', 'teníais', 'tenían'], 'Imperfecto'), C('ser', 'быть', ['era', 'eras', 'era', 'éramos', 'erais', 'eran'], 'Imperfecto'), C('ir', 'идти', ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'], 'Imperfecto'), C('ver', 'видеть', ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'], 'Imperfecto')],
    ex: [['Cuando era pequeño, vivía en un pueblo.', 'Когда я был маленьким, жил в деревне.'], ['Mi abuela siempre hacía pan los domingos.', 'Моя бабушка всегда пекла хлеб по воскресеньям.'], ['Antes no había móviles.', 'Раньше не было мобильных телефонов.'], ['Era una noche fría y llovía.', 'Была холодная ночь, шёл дождь.'], ['Tenía diez años cuando aprendí a nadar.', 'Мне было десять, когда я научился плавать.'], ['Mientras yo estudiaba, mi hermano veía la tele.', 'Пока я учился, брат смотрел телевизор.'], ['Ya no fumo, pero antes fumaba mucho.', 'Я больше не курю, но раньше курил много.']],
    err: [['De pequeño jugué al fútbol todos los días.', 'De pequeño jugaba al fútbol todos los días.', 'Привычка в прошлом → Imperfecto.'], ['Yo era cinco años.', 'Yo tenía cinco años.', 'Возраст — tener, в прошлом — tenía.'], ['Íba / ibámos', 'iba / íbamos', 'iba без ударения, íbamos — с ударением.'], ['Antes yo veo mucha tele.', 'Antes yo veía mucha tele.', 'Antes → прошедшее время.']],
    drill: [
      F('De niño yo ___ en un pueblo. (vivir)', ['vivía', 'vivia'], ''),
      F('Todos los veranos ___ (nosotros) a la playa. (ir)', ['íbamos', 'ibamos'], 'ir → íbamos.'),
      F('Mi abuelo ___ muy simpático. (ser)', 'era', ''),
      F('Antes yo ___ mucho. (fumar)', 'fumaba', ''),
      F('Cuando ___ (yo) ocho años, me gustaban los dinosaurios. (tener)', ['tenía', 'tenia'], ''),
      F('Los niños ___ en la calle. (jugar)', 'jugaban', ''),
      F('¿Qué programas ___ (tú) de pequeño? (ver)', ['veías', 'veias'], 'ver → veía.'),
      M('«Раньше я жил в Москве»:', ['Antes viví en Moscú.', 'Antes vivía en Moscú.'], 1, 'Длительное состояние раньше → Imperfecto.')
    ]
  }],
  read: {
    title: 'Детство моей бабушки', img: '👵📻',
    text: 'Mi abuela Carmen nació en un pueblo pequeño de Andalucía en 1950. Me cuenta que la vida entonces era muy diferente. En su casa no había televisión ni teléfono. Todos los días iba al colegio andando, tres kilómetros. Por las tardes ayudaba a su madre en casa y luego jugaba con sus hermanos en la plaza. Los domingos toda la familia iba a misa y después comían juntos. No tenían mucho dinero, pero ella dice que era feliz. Lo que más le gustaba era escuchar la radio por la noche.',
    tr: 'Моя бабушка Кармен родилась в маленькой деревне в Андалусии в 1950 году. Она рассказывает, что жизнь тогда была совсем другой. В доме не было ни телевизора, ни телефона. Каждый день она ходила в школу пешком, три километра. Днём помогала маме по дому, а потом играла с братьями и сёстрами на площади. По воскресеньям вся семья ходила на мессу, а потом обедала вместе. Денег было немного, но она говорит, что была счастлива. Больше всего ей нравилось слушать радио по вечерам.',
    expr: [['me cuenta que', 'она мне рассказывает, что'], ['entonces', 'тогда'], ['andando', 'пешком'], ['ir a misa', 'ходить на мессу'], ['lo que más le gustaba', 'что ей больше всего нравилось']],
    q: [M('Когда родилась бабушка?', ['В 1950', 'В 1960', 'В 1940'], 0), M('Как она ходила в школу?', ['На автобусе', 'Пешком', 'На велосипеде'], 1), M('Чего не было в доме?', ['Радио', 'Телевизора и телефона', 'Кухни'], 1), M('Что ей больше всего нравилось?', ['Слушать радио', 'Ходить в школу', 'Помогать маме'], 0)],
    find: [F('Как в тексте «тогда»? ___', 'entonces'), F('Как в тексте «не было»? no ___', ['había', 'habia'])]
  },
  listen: {
    title: 'Старые фотографии', scene: '🖼️👦',
    lines: [['Hija', 'Papá, ¿este niño eres tú?', 'Папа, этот мальчик — ты?'], ['Padre', 'Sí, tenía siete años. Vivíamos en Bilbao.', 'Да, мне было семь. Мы жили в Бильбао.'], ['Hija', '¡Qué pelo tan largo llevabas!', 'Какие длинные волосы ты носил!'], ['Padre', 'Ja, ja. Era la moda. Y siempre llevaba esa camiseta del Athletic.', 'Ха-ха. Такая была мода. И я всегда носил эту футболку «Атлетика».'], ['Hija', '¿Eras buen estudiante?', 'Ты хорошо учился?'], ['Padre', 'No mucho. Era muy travieso y no me gustaban las matemáticas.', 'Не особо. Был очень озорным, и мне не нравилась математика.']],
    q: [M('Сколько лет было папе на фото?', ['5', '7', '10'], 1), M('Где они жили?', ['В Мадриде', 'В Бильбао', 'В Валенсии'], 1), M('Каким он был в школе?', ['Отличником', 'Озорным', 'Тихим'], 1)]
  },
  speak: [
    S('about', '¿Cómo era tu infancia?', 'Опишите детство: где жили, каким были, что делали (Imperfecto, 4–5 предложений).', 'De pequeño vivía en Almaty. Era un niño muy activo. Todos los veranos iba a casa de mis abuelos y jugaba con mis primos.', 'vivía|vivia|era|iba|jugaba|tenía|tenia'),
    S('answer', '¿Qué hacías antes que ya no haces?', 'Скажите, что вы делали раньше и больше не делаете.', 'Antes jugaba al fútbol, pero ya no juego.', 'antes;-aba|-ía|-ia'),
    S('describe', 'Describe tu colegio.', 'Опишите свою школу (era, tenía, había).', 'Mi colegio era grande y tenía un patio enorme. Había muchos profesores simpáticos.', 'era|tenía|tenia|había|habia'),
    S('build', 'pequeño / cuando / era / vivía / en un pueblo', 'Составьте «Когда я был маленьким, я жил в деревне».', 'Cuando era pequeño, vivía en un pueblo.', 'cuando era pequeño|cuando era pequeno;vivía|vivia')
  ],
  ex: [
    T('В детстве я жил в деревне.', ['de pequeño vivía en un pueblo', 'de niño vivía en un pueblo', 'cuando era pequeño vivía en un pueblo'], ''),
    T('Раньше я много читал.', ['antes leía mucho', 'antes yo leía mucho', 'antes leia mucho'], ''),
    X('Cuando era niño, iba a la playa cada verano y nadé mucho.', 'Cuando era niño, iba a la playa cada verano y nadaba mucho.', 'Привычка в прошлом → Imperfecto.'),
    X('Yo era diez años.', 'Yo tenía diez años.', 'Возраст — tener.')
  ]
});

LS({
  id: 'a2-6', lv: 2, mod: 'Прошлое', icon: '📖', title: 'Contar una historia — Прошедшие времена вместе',
  goal: 'Строить рассказ о прошлом, правильно сочетая Perfecto, Indefinido и Imperfecto.',
  vocab: [
    ['pasar', 'происходить; проводить', 'пасАр', '¿Qué te pasó?', 'Что с тобой случилось?', '❓'],
    ['ocurrir', 'случаться', 'окуррИр', 'Ocurrió algo muy raro.', 'Случилось кое-что очень странное.', '⚠️'],
    ['darse cuenta (de)', 'заметить, осознать', 'дАрсе куЭнта', 'Me di cuenta de que no tenía la cartera.', 'Я заметил, что у меня нет кошелька.', '💡'],
    ['de repente', 'вдруг', 'де рРепЭнте', 'De repente se fue la luz.', 'Вдруг погас свет.', '⚡'],
    ['en ese momento', 'в тот момент', 'эн Эсе момЕнто', 'En ese momento entró mi jefe.', 'В этот момент вошёл мой начальник.', '⏱️'],
    ['al final', 'в конце концов', 'аль финАль', 'Al final todo salió bien.', 'В конце концов всё закончилось хорошо.', '🏁'],
    ['por suerte / por desgracia', 'к счастью / к сожалению', 'пор суЭрте / пор десгрАθья', 'Por suerte, nadie se hizo daño.', 'К счастью, никто не пострадал.', '🍀'],
    ['encontrar', 'находить', 'энконтрАр', 'Encontré las llaves en el coche.', 'Я нашёл ключи в машине.', '🔍'],
    ['robar', 'красть', 'рробАр', 'Me robaron el móvil en el metro.', 'У меня украли телефон в метро.', '🦹'],
    ['caerse', 'падать', 'каЭрсе', 'Me caí en la calle.', 'Я упал на улице.', '🤕'],
    ['enamorarse', 'влюбиться', 'энаморАрсе', 'Se enamoró de ella en un viaje.', 'Он влюбился в неё в поездке.', '😍'],
    ['mudarse', 'переезжать', 'мудАрсе', 'Nos mudamos a Madrid en 2019.', 'Мы переехали в Мадрид в 2019.', '📦'],
    ['mientras', 'пока, в то время как', 'мьЕнтрас', 'Mientras esperaba, leí el periódico.', 'Пока ждал, прочитал газету.', '⏳'],
    ['cuando', 'когда', 'куАндо', 'Cuando llegué, todos dormían.', 'Когда я пришёл, все спали.', '🕰️'],
    ['¡Qué susto!', 'Какой испуг!', 'ке сУсто', '¡Qué susto me diste!', 'Как ты меня напугал!', '😱']
  ],
  gr: [{
    id: 'g-past-contrast', title: 'Различия между прошедшими временами',
    rule: '<p>Представьте рассказ как фильм:</p><ul><li><b>Imperfecto</b> — <b>декорации и фон</b>: какая была погода, где мы были, что происходило, как себя чувствовали. <i>Hacía sol. Estábamos en la playa.</i></li><li><b>Indefinido</b> — <b>события</b>, которые двигают сюжет: что случилось, однократные законченные действия. <i>De repente empezó a llover.</i></li><li><b>Perfecto</b> — события в <b>периоде, связанном с настоящим</b> (hoy, esta semana) или жизненный опыт. <i>Hoy he visto a Ana.</i></li></ul><p><b>Схема прерывания:</b> <i>Imperfecto (шло действие) + cuando + Indefinido (случилось)</i>: <i>Dormía cuando sonó el teléfono.</i></p><p><b>Сравните:</b></p><ul><li><i>Ayer <b>llovía</b></i> (вчера шёл дождь — фон) / <i>Ayer <b>llovió</b> mucho</i> (вчера был сильный дождь — факт, итог).</li><li><i><b>Tenía</b> un perro</i> (у меня была собака — состояние) / <i><b>Tuve</b> un accidente</i> (со мной произошла авария — событие).</li><li><i><b>Conocía</b> a Ana</i> (я знал Ану) / <i><b>Conocí</b> a Ana</i> (я познакомился с Аной).</li><li><i><b>Hoy he comido</b> paella</i> / <i><b>Ayer comí</b> paella</i>.</li></ul><p>Русская подсказка: совершенный вид («сделал») → чаще Indefinido; несовершенный («делал», «бывало») → чаще Imperfecto. Но проверяйте смысл: «я жил там три года» (законченный период с границами) → <i>Viví allí tres años</i> (Indefinido!).</p>',
    struct: 'ФОН (Imperfecto) + cuando / de repente + СОБЫТИЕ (Indefinido) · hoy / esta semana / alguna vez → Perfecto',
    tbl: { h: ['Время', 'Функция', 'Маркеры', 'Пример'], r: [['Perfecto', 'период не закончен, опыт', 'hoy, este año, ya, nunca', 'Este año he viajado poco.'], ['Indefinido', 'событие, законченный период', 'ayer, en 2010, de repente, durante 3 años', 'Ayer conocí a tu hermano.'], ['Imperfecto', 'фон, описание, привычка', 'antes, siempre, mientras, de niño', 'Hacía frío y no había nadie.']] },
    ex: [['Estaba en la ducha cuando llamaste.', 'Я был в душе, когда ты позвонил.'], ['Hacía sol y de repente empezó a llover.', 'Светило солнце, и вдруг пошёл дождь.'], ['Viví en Londres tres años.', 'Я прожил в Лондоне три года.'], ['Cuando era joven, vivía en Londres.', 'Когда я был молод, я жил в Лондоне.'], ['Hoy he llegado tarde porque había mucho tráfico.', 'Сегодня я опоздал, потому что были пробки.'], ['Conocí a mi mujer cuando estudiaba en la universidad.', 'Я познакомился с женой, когда учился в университете.'], ['Mientras yo cocinaba, los niños pusieron la mesa.', 'Пока я готовил, дети накрыли на стол.']],
    err: [['Cuando llegué, todos durmieron.', 'Cuando llegué, todos dormían.', 'Фон, процесс → Imperfecto.'], ['Ayer estaba en el cine y vi una película (как полный факт «был в кино»)', 'Ayer fui al cine y vi una película.', 'Законченное событие → Indefinido.'], ['Viví en Moscú cuando fui niño.', 'Vivía en Moscú cuando era niño.', 'Описание детства → Imperfecto.'], ['Estuve cansado, por eso me acosté.', 'Estaba cansado, por eso me acosté.', 'Состояние-причина → Imperfecto.']],
    drill: [
      F('Yo ___ (dormir) cuando sonó el teléfono.', ['dormía', 'dormia'], 'Прерванное действие → Imperfecto.'),
      F('Mientras cocinaba, ___ (llegar) mi hermano.', ['llegó', 'llego'], 'Событие → Indefinido.'),
      F('Ayer ___ (yo, conocer) a tu primo.', ['conocí', 'conoci'], 'Познакомился → Indefinido.'),
      F('Hoy ___ (yo, levantarse) tarde. (Perfecto)', 'me he levantado', 'hoy → Perfecto.'),
      F('Cuando ___ (yo, ser) niño, tenía un perro.', 'era', ''),
      F('___ (hacer) frío y no había nadie en la calle.', ['hacía', 'hacia'], 'Фон → Imperfecto.'),
      M('«Я прожил в Мадриде пять лет»:', ['Vivía en Madrid cinco años.', 'Viví en Madrid cinco años.'], 1, 'Законченный период с границами → Indefinido.'),
      M('«Вчера я устал и рано лёг»:', ['Ayer estaba cansado y me acosté pronto.', 'Ayer estuve cansado y me acostaba pronto.'], 0)
    ]
  }],
  read: {
    title: 'Как я потерял паспорт', img: '🛂😰',
    text: 'El verano pasado viajé a Lisboa. Era mi primer viaje solo y estaba muy emocionado. El segundo día hacía mucho calor y decidí tomar un tranvía para ir a la playa. El tranvía iba lleno de turistas. Cuando bajé, me di cuenta de que no tenía la mochila. ¡Dentro estaban mi pasaporte y mi cartera! Estaba muy nervioso y no sabía qué hacer. Fui a la policía, pero allí nadie hablaba inglés. Por suerte, una chica portuguesa me ayudó. Al final, una señora encontró mi mochila en el tranvía y la llevó a la estación. ¡Qué alivio! Hoy he contado esta historia a mis compañeros y se han reído mucho.',
    tr: 'Прошлым летом я ездил в Лиссабон. Это была моя первая поездка в одиночку, и я был очень взволнован. На второй день было очень жарко, и я решил сесть на трамвай, чтобы поехать на пляж. Трамвай был полон туристов. Когда я вышел, понял, что у меня нет рюкзака. Внутри были паспорт и кошелёк! Я очень нервничал и не знал, что делать. Пошёл в полицию, но там никто не говорил по-английски. К счастью, мне помогла девушка-португалка. В итоге одна сеньора нашла мой рюкзак в трамвае и отнесла его на станцию. Какое облегчение! Сегодня я рассказал эту историю коллегам, и они много смеялись.',
    expr: [['emocionado', 'взволнованный (радостно)'], ['el tranvía', 'трамвай'], ['bajar', 'выходить (из транспорта)'], ['la cartera', 'кошелёк'], ['¡Qué alivio!', 'Какое облегчение!']],
    q: [M('Куда ездил рассказчик?', ['В Порту', 'В Лиссабон', 'В Мадрид'], 1), M('Почему он сел на трамвай?', ['Было жарко, хотел на пляж', 'Опаздывал', 'Шёл дождь'], 0), M('Что было в рюкзаке?', ['Телефон и ключи', 'Паспорт и кошелёк', 'Билеты'], 1), M('Кто нашёл рюкзак?', ['Полиция', 'Девушка-португалка', 'Одна сеньора'], 2)],
    find: [F('Как в тексте «я понял, заметил»? me di ___', 'cuenta'), F('Как в тексте «внутри»? ___', 'dentro')]
  },
  listen: {
    title: 'Почему ты опоздал?', scene: '⏰🚇',
    lines: [['Jefa', 'Jorge, ¿por qué has llegado tan tarde hoy?', 'Хорхе, почему ты сегодня так поздно пришёл?'], ['Jorge', 'Lo siento. Estaba en el metro cuando el tren se paró.', 'Простите. Я был в метро, когда поезд остановился.'], ['Jefa', '¿Y cuánto tiempo estuvisteis parados?', 'И сколько вы стояли?'], ['Jorge', 'Casi una hora. Hacía mucho calor y no había cobertura.', 'Почти час. Было очень жарко, и не было связи.'], ['Jefa', 'Vale, no pasa nada. Pero la reunión empezó a las nueve.', 'Ладно, ничего страшного. Но совещание началось в девять.']],
    q: [M('Где был Хорхе, когда поезд остановился?', ['В автобусе', 'В метро', 'В такси'], 1), M('Сколько они стояли?', ['10 минут', 'Полчаса', 'Почти час'], 2), M('Почему он не позвонил?', ['Не было связи', 'Сел телефон', 'Забыл'], 0)]
  },
  speak: [
    S('describe', 'Cuenta una anécdota de un viaje.', 'Расскажите случай из поездки: фон (Imperfecto) + события (Indefinido), 5–6 предложений.', 'Hace dos años estaba en Roma con mi mujer. Hacía mucho calor. De repente vimos a un actor famoso. Le pedimos una foto y fue muy simpático.', 'estaba|hacía|hacia|era|había|habia;fui|vi|vimos|fuimos|pasó|paso|de repente'),
    S('answer', '¿Qué hacías cuando te llamó tu amigo por última vez?', 'Скажите, что вы делали (Imperfecto), когда позвонил друг.', 'Estaba cocinando cuando me llamó.', 'estaba|cocinaba|trabajaba|dormía|dormia|veía|veia'),
    S('answer', '¿Cómo conociste a tu mejor amigo?', 'Расскажите, как познакомились (Indefinido + фон).', 'Lo conocí en la universidad. Estudiábamos en el mismo grupo.', 'conocí|conoci'),
    S('reply', '¿Por qué no viniste ayer a la fiesta?', 'Объясните причину (Imperfecto для состояния, Indefinido для события).', 'Estaba muy cansado y me quedé en casa.', 'estaba|tenía|tenia|tuve|me quedé|me quede')
  ],
  ex: [
    T('Я спал, когда ты позвонил.', ['dormía cuando llamaste', 'yo dormía cuando llamaste', 'estaba durmiendo cuando llamaste', 'dormia cuando llamaste'], 'Фон + событие.'),
    T('Вчера я познакомился с твоим братом.', ['ayer conocí a tu hermano', 'ayer conoci a tu hermano'], ''),
    X('Cuando era pequeño, viví en un pueblo.', 'Cuando era pequeño, vivía en un pueblo.', 'Описание детства → Imperfecto.'),
    X('Mientras veía la tele, se iba la luz.', 'Mientras veía la tele, se fue la luz.', 'Событие, прерывающее фон → Indefinido.')
  ]
});
