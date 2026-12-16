/* ===================== LEVEL 2 · A2 (часть 2) ===================== */
LS({
  id: 'a2-7', lv: 2, mod: 'Путешествия', icon: '🛫', title: 'En el aeropuerto — Планы: ir a + infinitivo',
  goal: 'Говорить о планах и намерениях и справляться в аэропорту.',
  vocab: [
    ['el aeropuerto', 'аэропорт', 'аэропуЭрто', 'Voy a ir al aeropuerto en taxi.', 'Я поеду в аэропорт на такси.', '🛫'],
    ['el vuelo', 'рейс, полёт', 'эль буЭло', 'El vuelo sale a las seis.', 'Рейс вылетает в шесть.', '✈️'],
    ['el billete (de ida y vuelta)', 'билет (туда и обратно)', 'бийЕте де Ида и буЭльта', 'Un billete de ida y vuelta, por favor.', 'Билет туда и обратно, пожалуйста.', '🎫'],
    ['la tarjeta de embarque', 'посадочный талон', 'тархЕта де эмбАрке', 'Su tarjeta de embarque, por favor.', 'Ваш посадочный, пожалуйста.', '🎟️'],
    ['la puerta de embarque', 'выход на посадку', 'пуЭрта де эмбАрке', 'El embarque es por la puerta B12.', 'Посадка через выход B12.', '🚪'],
    ['facturar la maleta', 'сдать чемодан в багаж', 'фактурАр ла малЕта', 'Voy a facturar una maleta.', 'Я сдам один чемодан.', '🧳'],
    ['el equipaje de mano', 'ручная кладь', 'экипАхе де мАно', 'Solo llevo equipaje de mano.', 'У меня только ручная кладь.', '🎒'],
    ['el pasaporte', 'паспорт', 'пасапОрте', 'No olvides el pasaporte.', 'Не забудь паспорт.', '🛂'],
    ['el retraso', 'задержка', 'эль рретрАсо', 'El vuelo tiene una hora de retraso.', 'Рейс задерживается на час.', '⏳'],
    ['aterrizar / despegar', 'приземляться / взлетать', 'атерриθАр / деспегАр', 'Vamos a aterrizar en diez minutos.', 'Мы приземлимся через десять минут.', '🛬'],
    ['ir a + inf.', 'собираться', 'ир а', 'Voy a viajar a Chile.', 'Я собираюсь поехать в Чили.', '🎯'],
    ['pensar + inf.', 'планировать', 'пенсАр', 'Pienso quedarme una semana.', 'Я планирую остаться на неделю.', '🧠'],
    ['mañana / pasado mañana', 'завтра / послезавтра', 'маньЯна / пасАдо маньЯна', 'Pasado mañana vuelvo a casa.', 'Послезавтра возвращаюсь домой.', '📆'],
    ['la semana que viene', 'на следующей неделе', 'ла семАна ке бьЕне', 'La semana que viene voy a Roma.', 'На следующей неделе еду в Рим.', '➡️'],
    ['dentro de dos días', 'через два дня', 'дЕнтро де дос дИас', 'Salimos dentro de dos días.', 'Мы выезжаем через два дня.', '⏩']
  ],
  gr: [{
    id: 'g-ir-a', title: 'Futuro próximo: ir a + infinitivo',
    rule: '<p><b>Ir a + инфинитив</b> — самый частый способ говорить о будущем в разговоре. Выражает <b>планы, намерения</b> и то, что <b>вот-вот произойдёт</b> (по признакам).</p><ul><li>план: <i>Este verano voy a aprender a surfear.</i></li><li>прогноз по признакам: <i>¡Mira las nubes! Va a llover.</i></li></ul><p>Спрягается только <b>ir</b>, второй глагол — в инфинитиве. Предлог <b>a</b> обязателен!</p><p>Маркеры будущего: <i>mañana, pasado mañana, esta noche, el lunes que viene, la semana que viene, el próximo mes, dentro de dos horas, en el futuro</i>.</p><p>Помните, что <b>presente</b> тоже может выражать будущее, если это решённое дело по расписанию: <i>Mañana salgo a las ocho.</i></p><p>Возвратные глаголы: <i>Me voy a levantar temprano = Voy a levantarme temprano.</i></p>',
    struct: 'ir (voy, vas, va, vamos, vais, van) + a + ИНФИНИТИВ',
    conj: [C('ir a viajar', 'собираться путешествовать', ['voy a viajar', 'vas a viajar', 'va a viajar', 'vamos a viajar', 'vais a viajar', 'van a viajar'], 'Futuro próximo')],
    ex: [['Mañana voy a visitar a mis padres.', 'Завтра я навещу родителей.'], ['¿Qué vas a hacer este fin de semana?', 'Что ты собираешься делать на выходных?'], ['Vamos a perder el vuelo.', 'Мы опоздаем на самолёт.'], ['El avión va a aterrizar.', 'Самолёт сейчас приземлится.'], ['Este año no voy a ir de vacaciones.', 'В этом году я не поеду в отпуск.'], ['¿Vais a facturar las maletas?', 'Вы будете сдавать чемоданы?'], ['Me voy a quedar en un hotel céntrico.', 'Я остановлюсь в отеле в центре.']],
    err: [['Voy viajar.', 'Voy a viajar.', 'Предлог a обязателен.'], ['Voy a viajo.', 'Voy a viajar.', 'После a — инфинитив.'], ['Mañana voy a ir a ir a la playa.', 'Mañana voy a ir a la playa.', 'Одного ir a достаточно.'], ['Va a llover mañana? (без ¿)', '¿Va a llover mañana?', 'Знаки вопроса с двух сторон.']],
    drill: [
      F('Mañana ___ a llover. (ir)', 'va', 'Прогноз → va a.'),
      F('¿Qué ___ a hacer tú esta noche?', 'vas', ''),
      F('Nosotros vamos ___ viajar a México.', 'a', ''),
      F('Ellos van a ___ (comprar) los billetes.', 'comprar', 'Инфинитив.'),
      F('Yo ___ a facturar la maleta.', 'voy', ''),
      M('«Мы собираемся остаться дома»:', ['Vamos quedarnos en casa.', 'Vamos a quedarnos en casa.', 'Vamos a nos quedar en casa.'], 1),
      M('Смотрите на тёмные тучи:', ['Llueve mañana.', 'Va a llover.', 'Llovió.'], 1, 'Прогноз по признакам → ir a.')
    ]
  }],
  read: {
    title: 'Сообщение подруге перед поездкой', img: '📱🧳',
    text: '¡Hola, Marina! Por fin mañana empiezan mis vacaciones. Voy a volar a Buenos Aires. El vuelo sale de Madrid a las once de la noche y va a durar trece horas, ¡qué largo! Voy a llevar solo una maleta grande y una mochila. Pienso quedarme diez días. Primero voy a estar en la capital con mi primo y luego vamos a ir juntos a la Patagonia para ver los glaciares. No voy a trabajar nada, ¡lo prometo! Te voy a mandar muchas fotos. Un beso, Natalia.',
    tr: 'Привет, Марина! Наконец-то завтра начинается мой отпуск. Я полечу в Буэнос-Айрес. Рейс вылетает из Мадрида в одиннадцать вечера и будет лететь тринадцать часов, как долго! Возьму только один большой чемодан и рюкзак. Планирую остаться на десять дней. Сначала буду в столице с двоюродным братом, а потом мы вместе поедем в Патагонию смотреть ледники. Работать не буду совсем, обещаю! Пришлю тебе много фото. Целую, Наталья.',
    expr: [['por fin', 'наконец-то'], ['volar', 'лететь'], ['durar', 'длиться'], ['juntos', 'вместе'], ['lo prometo', 'обещаю'], ['mandar', 'посылать']],
    q: [M('Куда летит Наталья?', ['В Мехико', 'В Буэнос-Айрес', 'В Лиму'], 1), M('Сколько длится полёт?', ['11 часов', '13 часов', '10 часов'], 1), M('Сколько дней она там будет?', ['7', '10', '13'], 1), M('Что они будут смотреть в Патагонии?', ['Пингвинов', 'Ледники', 'Пустыню'], 1)],
    find: [F('Как в тексте «наконец-то»? por ___', 'fin'), F('Как в тексте «я планирую остаться»? ___ quedarme', 'pienso')]
  },
  listen: {
    title: 'На стойке регистрации', scene: '🛄👩‍✈️',
    lines: [['Empleada', 'Buenos días. ¿Adónde viaja?', 'Доброе утро. Куда летите?'], ['Pasajero', 'A Roma. Aquí tiene mi pasaporte.', 'В Рим. Вот мой паспорт.'], ['Empleada', '¿Va a facturar alguna maleta?', 'Будете сдавать багаж?'], ['Pasajero', 'Sí, esta. Y llevo esta mochila como equipaje de mano.', 'Да, этот. И этот рюкзак — ручная кладь.'], ['Empleada', 'Perfecto. Su vuelo tiene media hora de retraso. El embarque va a ser por la puerta C7.', 'Хорошо. Ваш рейс задерживается на полчаса. Посадка будет через выход C7.'], ['Pasajero', '¿A qué hora vamos a despegar, más o menos?', 'Во сколько примерно взлетим?'], ['Empleada', 'Sobre las doce y cuarto.', 'Около четверти первого.']],
    q: [M('Куда летит пассажир?', ['В Рим', 'В Париж', 'В Милан'], 0), M('На сколько задержка?', ['15 минут', '30 минут', '1 час'], 1), M('Какой выход?', ['B7', 'C7', 'C12'], 1)]
  },
  speak: [
    S('answer', '¿Qué vas a hacer este fin de semana?', 'Расскажите о 3 планах (voy a…).', 'Este fin de semana voy a descansar, voy a ver a mis amigos y voy a cocinar.', 'voy a'),
    S('answer', '¿Qué planes tienes para las próximas vacaciones?', 'Куда поедете, с кем, что будете делать.', 'En verano voy a ir a Turquía con mi familia. Vamos a estar en la playa.', 'voy a|vamos a'),
    R('Регистрация в аэропорту', 'Вы на стойке регистрации.', [['Hola, ¿su pasaporte, por favor?', 'aquí tiene|aqui tiene|sí|si|tome', 'Sí, aquí tiene.'], ['¿Va a facturar maletas?', 'sí|si|no|una|maleta|equipaje de mano', 'Sí, voy a facturar una maleta.'], ['¿Prefiere ventanilla o pasillo?', 'ventanilla|pasillo', 'Ventanilla, por favor.'], ['Muy bien. Embarque a las 10:40 por la puerta A5.', 'gracias', 'Muchas gracias.']]),
    S('build', 'a / vamos / perder / el / vuelo', 'Составьте «Мы опоздаем на рейс».', 'Vamos a perder el vuelo.', 'vamos a perder;vuelo')
  ],
  ex: [
    T('Я собираюсь учить испанский.', ['voy a estudiar español', 'voy a aprender español'], ''),
    T('Что ты будешь делать завтра?', ['¿qué vas a hacer mañana?', 'qué vas a hacer mañana', 'que vas a hacer manana'], ''),
    X('Mañana voy comprar los billetes.', 'Mañana voy a comprar los billetes.', 'ir a + infinitivo.'),
    X('Vamos a vamos a la playa.', 'Vamos a ir a la playa.', 'После a — инфинитив.')
  ]
});

LS({
  id: 'a2-8', lv: 2, mod: 'Путешествия', icon: '🏨', title: 'En el hotel — Местоимения lo, la, le, se lo',
  goal: 'Бронировать жильё, решать проблемы в отеле и не повторять одни и те же слова.',
  vocab: [
    ['reservar', 'бронировать', 'рресербАр', 'He reservado una habitación doble.', 'Я забронировал двухместный номер.', '📝'],
    ['la habitación individual / doble', 'одноместный / двухместный номер', 'индибидуАль / дОбле', 'Quería una habitación doble.', 'Я бы хотел двухместный номер.', '🛏️'],
    ['la recepción', 'ресепшн', 'ла рреθепθьОн', 'Deja la llave en recepción.', 'Оставь ключ на ресепшене.', '🛎️'],
    ['el desayuno incluido', 'завтрак включён', 'десайУно инклуИдо', '¿El desayuno está incluido?', 'Завтрак включён?', '🍳'],
    ['la llave / la tarjeta', 'ключ / ключ-карта', 'йЯбе / тархЕта', 'La tarjeta no funciona.', 'Карта не работает.', '🔑'],
    ['funcionar', 'работать (о технике)', 'фунθьонАр', 'El aire acondicionado no funciona.', 'Кондиционер не работает.', '⚙️'],
    ['la toalla', 'полотенце', 'ла тоАйя', '¿Me puede traer otra toalla?', 'Можете принести мне ещё полотенце?', '🧺'],
    ['la queja', 'жалоба', 'ла кЕха', 'Quiero poner una queja.', 'Я хочу подать жалобу.', '😤'],
    ['el ruido', 'шум', 'эль ррУидо', 'Hay mucho ruido en la calle.', 'На улице много шума.', '🔊'],
    ['alquilar', 'арендовать', 'алькилАр', 'Alquilamos un apartamento.', 'Мы сняли апартаменты.', '🏘️'],
    ['el propietario', 'владелец', 'пропьетАрьо', 'El propietario nos dio las llaves.', 'Владелец дал нам ключи.', '🧑‍💼'],
    ['dejar', 'оставлять; позволять', 'дехАр', '¿Puedo dejar aquí la maleta?', 'Можно оставить здесь чемодан?', '📥'],
    ['traer / llevar', 'приносить / относить', 'траЭр / йебАр', 'Te lo traigo ahora.', 'Сейчас тебе его принесу.', '🔄'],
    ['la estancia', 'пребывание', 'ла эстАнθья', '¡Que disfrute de su estancia!', 'Приятного пребывания!', '🌟'],
    ['dar / devolver', 'давать / возвращать', 'дар / деболбЕр', 'Le devuelvo la llave.', 'Возвращаю вам ключ.', '🤲']
  ],
  gr: [{
    id: 'g-pronouns-od-oi', title: 'Местоимения прямого и косвенного дополнения',
    rule: '<p>Чтобы не повторять существительное, заменяем его местоимением.</p><p><b>Прямое дополнение (кого? что?)</b>: <b>me, te, lo / la, nos, os, los / las</b>. <i>¿Tienes la llave? — Sí, <b>la</b> tengo.</i> <i>¿Has visto a Juan? — No, no <b>lo</b> he visto.</i></p><p><b>Косвенное дополнение (кому?)</b>: <b>me, te, le, nos, os, les</b>. <i><b>Le</b> doy la llave al recepcionista.</i> В испанском косвенное местоимение часто дублируется даже при наличии существительного: <i><b>Le</b> escribo <b>a mi madre</b>.</i></p><p><b>Место:</b> перед спрягаемым глаголом (<i>Lo compro</i>) или слитно в конце инфинитива, герундия и утвердительного повелительного: <i>Voy a comprarlo. Estoy leyéndolo. ¡Cómpralo!</i></p><p><b>Два местоимения:</b> сначала косвенное, потом прямое: <i>Me lo das</i>. Если оба в 3-м лице, <b>le / les → se</b>: <i>Le doy el libro → <b>Se lo</b> doy</i> (а не «le lo»).</p><p class="note">🇪🇸 В Испании о мужчине часто говорят <b>le</b> вместо lo в прямом дополнении: <i>A Juan le veo mucho</i> (лейсмо — допустимо для людей мужского рода).</p>',
    struct: '(no) + косвенное + прямое + глагол → No se lo he dicho · инфинитив + местоимения → Voy a decírselo',
    tbl: { h: ['Лицо', 'Прямое (кого/что)', 'Косвенное (кому)'], r: [['yo', 'me', 'me'], ['tú', 'te', 'te'], ['él / ella / usted', 'lo / la', 'le (→ se перед lo/la)'], ['nosotros', 'nos', 'nos'], ['vosotros', 'os', 'os'], ['ellos / ellas / ustedes', 'los / las', 'les (→ se перед lo/la)']] },
    ex: [['—¿Dónde está la llave? —La tengo yo.', '— Где ключ? — Он у меня.'], ['¿Las toallas? Se las traigo ahora mismo.', 'Полотенца? Сейчас вам их принесу.'], ['Le he dejado un mensaje al propietario.', 'Я оставил сообщение владельцу.'], ['¿Me puede ayudar con la maleta?', 'Вы можете помочь мне с чемоданом?'], ['Voy a llamarte mañana.', 'Я позвоню тебе завтра.'], ['—¿Le diste el pasaporte? —Sí, se lo di.', '— Ты отдал ему паспорт? — Да, отдал.'], ['No los conozco.', 'Я их не знаю.']],
    err: [['Le lo doy.', 'Se lo doy.', 'le + lo → se lo.'], ['Yo veo lo.', 'Yo lo veo.', 'Местоимение перед спрягаемым глаголом.'], ['Voy a lo comprar.', 'Voy a comprarlo. / Lo voy a comprar.', 'Либо перед всей группой, либо слитно в конце.'], ['La digo la verdad (ей).', 'Le digo la verdad.', 'Кому? → le (косвенное).'], ['Tengo la llave. — Sí, tengo.', 'Sí, la tengo.', 'Прямое дополнение нельзя опускать.']],
    drill: [
      F('—¿Tienes el pasaporte? —Sí, ___ tengo.', 'lo', 'el pasaporte → lo.'),
      F('—¿Has visto a María? —No, no ___ he visto.', 'la', 'María → la.'),
      F('___ escribo un correo a mis padres. (им)', 'les', 'Кому (им) → les.'),
      F('—¿Le das la llave? —Sí, ___ la doy.', 'se', 'le + la → se la.'),
      F('Las toallas… voy a ___ ahora. (traer + las)', 'traerlas', 'Слитно с инфинитивом.'),
      F('¿___ puedes ayudar? (мне)', 'me', ''),
      M('«Я вам его (чемодан) принесу»:', ['Le lo traigo.', 'Se lo traigo.', 'Lo le traigo.'], 1),
      M('—¿Compraste los billetes? —', ['Sí, los compré.', 'Sí, compré.', 'Sí, les compré.'], 0)
    ]
  }],
  read: {
    title: 'Отзыв об отеле', img: '⭐🏨',
    text: 'Reservamos este hotel para tres noches. La ubicación es perfecta: está a cinco minutos de la playa. La recepcionista, Lucía, fue muy amable: nos explicó todo y nos dio un mapa de la ciudad. Sin embargo, la primera noche el aire acondicionado no funcionaba y hacía muchísimo calor. Llamamos a recepción y nos lo arreglaron en media hora. Además, pedimos más toallas y nos las trajeron enseguida. El desayuno estaba incluido y era muy variado. Lo recomiendo. Puntuación: 4 de 5.',
    tr: 'Мы забронировали этот отель на три ночи. Расположение идеальное: в пяти минутах от пляжа. Администратор Лусия была очень любезна: всё нам объяснила и дала карту города. Однако в первую ночь не работал кондиционер и было ужасно жарко. Мы позвонили на ресепшн, и нам его починили за полчаса. Кроме того, мы попросили больше полотенец, и нам их сразу принесли. Завтрак был включён и очень разнообразный. Рекомендую. Оценка: 4 из 5.',
    expr: [['la ubicación', 'расположение'], ['sin embargo', 'однако'], ['arreglar', 'чинить'], ['enseguida', 'сразу'], ['variado', 'разнообразный'], ['lo recomiendo', 'рекомендую (его)']],
    q: [M('Как далеко отель от пляжа?', ['5 минут', '15 минут', '30 минут'], 0), M('Что не работало?', ['Душ', 'Кондиционер', 'Wifi'], 1), M('Как быстро починили?', ['Сразу', 'За полчаса', 'На следующий день'], 1), M('Какая оценка?', ['3', '4', '5'], 1)],
    find: [F('«nos lo arreglaron» — что означает lo? el aire ___', 'acondicionado'), F('Как в тексте «однако»? sin ___', 'embargo')]
  },
  listen: {
    title: 'Проблема в номере', scene: '🛎️📞',
    lines: [['Recepción', 'Recepción, buenas noches.', 'Ресепшн, добрый вечер.'], ['Huésped', 'Hola, llamo de la habitación 304. La tarjeta no abre la puerta.', 'Здравствуйте, звоню из номера 304. Карта не открывает дверь.'], ['Recepción', 'Lo siento mucho. ¿Puede bajar? Se la cambio ahora mismo.', 'Очень сожалею. Можете спуститься? Сейчас вам её заменю.'], ['Huésped', 'Vale. Y otra cosa: no hay toallas en el baño.', 'Хорошо. И ещё: в ванной нет полотенец.'], ['Recepción', 'Ahora se las subimos. Disculpe las molestias.', 'Сейчас вам их принесём. Извините за неудобства.']],
    q: [M('Какой номер?', ['204', '304', '340'], 1), M('Какая первая проблема?', ['Нет полотенец', 'Карта не открывает дверь', 'Шумно'], 1), M('Что сделают с полотенцами?', ['Принесут наверх', 'Купят', 'Ничего'], 0)]
  },
  speak: [
    R('Бронирование отеля', 'Позвоните в отель и забронируйте номер.', [['Hotel Mar Azul, ¿dígame?', 'quería|quiero|reservar|habitación|habitacion', 'Hola, quería reservar una habitación doble.'], ['¿Para qué fechas?', 'del|de|para|noches|al|hasta', 'Del cinco al ocho de julio.'], ['Muy bien. Son noventa euros por noche. ¿Se la reservo?', 'sí|si|resérvemela|reservemela|vale|claro', 'Sí, resérvemela, por favor.'], ['¿El desayuno lo quiere incluido?', 'sí|si|no|incluido', 'Sí, con desayuno, por favor.']]),
    S('reply', '¿Tienes las llaves del coche?', 'Ответьте, заменив llaves местоимением.', 'Sí, las tengo. / No, no las tengo.', 'las tengo'),
    S('reply', '¿Le has dado el regalo a tu madre?', 'Ответьте с se lo.', 'Sí, ya se lo he dado.', 'se lo'),
    S('answer', 'Пожалуйтесь, что в номере не работает кондиционер.', '', 'Perdone, el aire acondicionado de mi habitación no funciona.', 'no funciona')
  ],
  ex: [
    T('Я дам ему ключ. (используйте le)', ['le doy la llave', 'le voy a dar la llave', 'voy a darle la llave'], ''),
    T('— Ты купил хлеб? — Да, купил его.', ['sí, lo he comprado', 'sí, lo compré', 'si lo he comprado', 'si lo compre'], ''),
    X('Le lo digo mañana.', 'Se lo digo mañana.', 'le + lo → se lo.'),
    X('Voy a lo hacer ahora.', 'Voy a hacerlo ahora.', 'Местоимение слитно с инфинитивом.')
  ]
});

LS({
  id: 'a2-9', lv: 2, mod: 'Путешествия', icon: '🚇', title: 'Transporte y direcciones — Повелительное наклонение',
  goal: 'Спрашивать и объяснять дорогу, пользоваться транспортом, давать инструкции.',
  vocab: [
    ['el metro / el autobús', 'метро / автобус', 'мЕтро / аутобУс', '¿Qué autobús va al centro?', 'Какой автобус идёт в центр?', '🚌'],
    ['la parada', 'остановка', 'ла парАда', 'La parada está enfrente.', 'Остановка напротив.', '🚏'],
    ['la línea', 'линия', 'ла лИнеа', 'Coge la línea 3.', 'Садись на третью линию.', '〰️'],
    ['coger / tomar', 'садиться на (транспорт)', 'кохЕр / томАр', 'Toma el metro hasta Sol.', 'Поезжай на метро до Соль.', '🚇'],
    ['bajarse (en)', 'выходить (на остановке)', 'бахАрсе', 'Bájate en la segunda parada.', 'Выйди на второй остановке.', '⬇️'],
    ['hacer transbordo', 'делать пересадку', 'аθЕр трансбОрдо', 'Haz transbordo en Atocha.', 'Сделай пересадку на Аточе.', '🔀'],
    ['seguir todo recto', 'идти прямо', 'сегИр тОдо ррЕкто', 'Siga todo recto.', 'Идите прямо.', '⬆️'],
    ['girar / torcer', 'поворачивать', 'хирАр / торθЕр', 'Gire a la derecha.', 'Поверните направо.', '↪️'],
    ['cruzar', 'переходить', 'круθАр', 'Cruza la calle.', 'Перейди улицу.', '🚸'],
    ['la esquina', 'угол', 'ла эскИна', 'Está en la esquina.', 'Это на углу.', '📐'],
    ['el semáforo', 'светофор', 'эль семАфоро', 'En el semáforo, a la izquierda.', 'На светофоре налево.', '🚦'],
    ['el billete sencillo / el abono', 'разовый билет / проездной', 'сенθИйо / абОно', 'Un abono mensual, por favor.', 'Месячный проездной, пожалуйста.', '🎫'],
    ['tardar', 'занимать (время)', 'тардАр', '¿Cuánto se tarda en llegar?', 'Сколько времени добираться?', '⏱️'],
    ['perderse', 'заблудиться', 'пердЕрсе', 'Me he perdido.', 'Я заблудился.', '🗺️'],
    ['¿me podría decir…?', 'не могли бы вы сказать…?', 'ме подрИа деθИр', '¿Me podría decir cómo llegar a la catedral?', 'Не подскажете, как пройти к собору?', '🙏']
  ],
  gr: [{
    id: 'g-imperative', title: 'Повелительное наклонение (Imperativo)',
    rule: '<p><b>Утвердительный imperativo для tú</b> = форма <b>él</b> настоящего времени: hablar → <b>habla</b>, comer → <b>come</b>, seguir → <b>sigue</b>.</p><p>8 неправильных форм tú: <b>di</b> (decir), <b>haz</b> (hacer), <b>ve</b> (ir), <b>pon</b> (poner), <b>sal</b> (salir), <b>sé</b> (ser), <b>ten</b> (tener), <b>ven</b> (venir).</p><p><b>Usted / ustedes</b> — «противоположная» гласная: -ar → <b>-e / -en</b> (gire, giren), -er/-ir → <b>-a / -an</b> (coma, suba). Основа берётся от формы yo: tener (tengo) → <b>tenga</b>, hacer (hago) → <b>haga</b>, seguir (sigo) → <b>siga</b>. Неправильные: ir → <b>vaya</b>, ser → <b>sea</b>.</p><p><b>Vosotros</b>: инфинитив -r → <b>-d</b>: hablad, comed, venid.</p><p><b>Отрицательный imperativo</b> (no + …) использует форму subjuntivo: <i>no hables, no comas, no vayas, no gires</i> (подробно — в B1).</p><p><b>Местоимения</b> присоединяются к утвердительной форме слитно (с ударением!): <i>dímelo, siéntate, cómpralo</i>; при отрицании стоят перед глаголом: <i>no me lo digas</i>.</p><p class="note">Для вежливой просьбы испанцы часто используют вопрос: <i>¿Me pasas la sal?</i> вместо «Pásame la sal».</p>',
    struct: 'tú: habla / come / sigue · usted: hable / coma / siga · no + subjuntivo: no hables',
    tbl: { h: ['Глагол', 'tú', 'usted', 'vosotros', 'ustedes', 'no (tú)'], r: [['girar', 'gira', 'gire', 'girad', 'giren', 'no gires'], ['coger', 'coge', 'coja', 'coged', 'cojan', 'no cojas'], ['seguir', 'sigue', 'siga', 'seguid', 'sigan', 'no sigas'], ['ir', 've', 'vaya', 'id', 'vayan', 'no vayas'], ['hacer', 'haz', 'haga', 'haced', 'hagan', 'no hagas'], ['venir', 'ven', 'venga', 'venid', 'vengan', 'no vengas'], ['decir', 'di', 'diga', 'decid', 'digan', 'no digas']] },
    ex: [['Sigue todo recto y gira a la izquierda.', 'Иди прямо и поверни налево.'], ['Coja la línea 1 y bájese en Sol.', 'Садитесь на линию 1 и выходите на Соль.'], ['Cruce la plaza y allí está el museo.', 'Перейдите площадь — там музей.'], ['¡Ven aquí!', 'Иди сюда!'], ['Dime la verdad.', 'Скажи мне правду.'], ['No cojas el autobús, ve andando.', 'Не садись на автобус, иди пешком.'], ['Siéntese, por favor.', 'Садитесь, пожалуйста.']],
    err: [['Hace los deberes! (приказ)', '¡Haz los deberes!', 'hacer → haz (tú).'], ['No gira a la derecha.', 'No gires a la derecha.', 'Отрицание — форма subjuntivo.'], ['Me lo di.', 'Dímelo.', 'К утвердительной форме местоимения присоединяются слитно.'], ['Vaya (tú) al centro.', 'Ve al centro.', 'vaya — для usted, ve — для tú.']],
    drill: [
      F('___ todo recto. (seguir, tú)', 'sigue', ''),
      F('___ a la derecha, por favor. (girar, usted)', 'gire', ''),
      F('¡___ aquí! (venir, tú)', 'ven', ''),
      F('___ los deberes. (hacer, tú)', 'haz', ''),
      F('No ___ la calle aquí. (cruzar, tú)', 'cruces', 'z → c перед e.'),
      F('___ el metro hasta Sol. (coger, usted)', 'coja', 'g → j.'),
      F('___ al centro en autobús. (ir, tú)', 've', ''),
      M('«Скажи мне это»:', ['Me lo dices.', 'Dímelo.', 'Di lo me.'], 1)
    ]
  }],
  read: {
    title: 'Как добраться до нас', img: '🗺️📍',
    text: 'Querido Iker: ¡Te esperamos el sábado! Es muy fácil llegar a nuestra casa. Cuando salgas del aeropuerto, no cojas un taxi, es muy caro. Toma la línea 8 del metro hasta Nuevos Ministerios. Allí haz transbordo a la línea 10 y bájate en Plaza de España. Sal por la salida «Calle Princesa». Sigue todo recto unos doscientos metros y en el segundo semáforo gira a la izquierda. Nuestra casa es el número 14, enfrente de una panadería. Se tarda unos cuarenta minutos. Si te pierdes, llámame. ¡Un abrazo!',
    tr: 'Дорогой Икер! Ждём тебя в субботу! До нашего дома очень легко добраться. Когда выйдешь из аэропорта, не бери такси, это очень дорого. Садись на 8-ю линию метро до Нуэвос Министериос. Там сделай пересадку на 10-ю линию и выйди на Пласа-де-Эспанья. Выходи через выход «Калле Принсеса». Иди прямо метров двести и на втором светофоре поверни налево. Наш дом — номер 14, напротив пекарни. Дорога занимает минут сорок. Если заблудишься, звони. Обнимаю!',
    expr: [['te esperamos', 'ждём тебя'], ['cuando salgas', 'когда выйдешь'], ['la salida', 'выход'], ['unos doscientos metros', 'около двухсот метров'], ['la panadería', 'пекарня'], ['un abrazo', 'обнимаю']],
    q: [M('Почему не стоит брать такси?', ['Долго', 'Дорого', 'Опасно'], 1), M('Где пересадка?', ['Plaza de España', 'Nuevos Ministerios', 'Sol'], 1), M('Где повернуть налево?', ['На первом светофоре', 'На втором светофоре', 'На углу'], 1), M('Что напротив дома?', ['Аптека', 'Пекарня', 'Банк'], 1)],
    find: [F('Как в тексте «поверни» (tú)? ___', 'gira'), F('Как в тексте «выйди (из транспорта)»? ___', ['bájate', 'bajate'])]
  },
  listen: {
    title: 'Турист спрашивает дорогу', scene: '🧭🏛️',
    lines: [['Turista', 'Perdone, ¿me podría decir cómo llegar al Museo del Prado?', 'Извините, не подскажете, как пройти к музею Прадо?'], ['Señor', 'Sí, claro. Siga esta calle todo recto hasta la plaza.', 'Да, конечно. Идите по этой улице прямо до площади.'], ['Señor', 'En la plaza, gire a la derecha y cruce el paseo. El museo está allí, a la izquierda.', 'На площади поверните направо и перейдите бульвар. Музей там, слева.'], ['Turista', '¿Está lejos?', 'Это далеко?'], ['Señor', 'No, a unos diez minutos andando.', 'Нет, минут десять пешком.']],
    q: [M('Куда хочет попасть турист?', ['В музей Прадо', 'На вокзал', 'В собор'], 0), M('Что делать на площади?', ['Повернуть налево', 'Повернуть направо', 'Сесть на автобус'], 1), M('Сколько идти?', ['5 минут', '10 минут', '20 минут'], 1)]
  },
  speak: [
    S('describe', 'Explica cómo llegar de tu casa a tu trabajo.', 'Объясните дорогу (imperativo для tú): 3–4 инструкции.', 'Sal de mi casa, gira a la derecha, coge el autobús 12 y bájate en la tercera parada.', 'sal|gira|coge|toma|sigue|cruza|bájate|bajate|ve'),
    S('answer', 'Спросите вежливо, как добраться до вокзала.', '¿Me podría decir…?', '¿Me podría decir cómo llegar a la estación?', 'cómo llegar|como llegar|dónde está|donde esta'),
    S('reply', 'Estoy perdido. ¿Qué hago?', 'Дайте 2 совета другу (imperativo tú).', 'Tranquilo. Mira el mapa en el móvil y pregunta a alguien.', 'mira|pregunta|llama|coge|ve|busca|toma'),
    S('build', 'línea / coja / la / tres', 'Составьте «Садитесь на линию 3» (usted).', 'Coja la línea tres.', 'coja;línea|linea')
  ],
  ex: [
    T('Поверни направо (tú).', ['gira a la derecha', 'tuerce a la derecha'], ''),
    T('Не садись на этот автобус (tú).', ['no cojas este autobús', 'no tomes este autobús', 'no cojas ese autobús', 'no tomes ese autobús'], ''),
    X('¡Hace la cama! (приказ ребёнку)', '¡Haz la cama!', 'hacer → haz.'),
    X('No cruza la calle con el semáforo en rojo.', 'No cruces la calle con el semáforo en rojo.', 'Отрицательный imperativo → subjuntivo.')
  ]
});

LS({
  id: 'a2-10', lv: 2, mod: 'Здоровье', icon: '🩺', title: 'En el médico — Por и para',
  goal: 'Объяснить врачу, что болит, понять рекомендации и не путать por и para.',
  vocab: [
    ['me duele / me duelen', 'у меня болит / болят', 'ме дуЭле', 'Me duele la cabeza.', 'У меня болит голова.', '🤕'],
    ['la cabeza / la garganta', 'голова / горло', 'кабЕθа / гаргАнта', 'Me duele la garganta.', 'У меня болит горло.', '🗣️'],
    ['el estómago / la espalda', 'желудок / спина', 'эстОмаго / эспАльда', 'Tengo dolor de espalda.', 'У меня боль в спине.', '🫃'],
    ['la fiebre', 'температура, жар', 'ла фьЕбре', 'Tengo fiebre desde ayer.', 'У меня жар со вчерашнего дня.', '🌡️'],
    ['la tos', 'кашель', 'ла тос', 'Tengo mucha tos.', 'У меня сильный кашель.', '😷'],
    ['estar resfriado', 'быть простуженным', 'эстАр рресфрьЯдо', 'Estoy resfriado.', 'Я простужен.', '🤧'],
    ['la receta', 'рецепт', 'ла ррэθЕта', 'Necesita una receta.', 'Нужен рецепт.', '📄'],
    ['la pastilla / el jarabe', 'таблетка / сироп', 'пастИйя / харАбе', 'Tome una pastilla cada ocho horas.', 'Принимайте по таблетке каждые восемь часов.', '💊'],
    ['la cita', 'приём, запись', 'ла θИта', 'Quería pedir cita con el médico.', 'Я хотел бы записаться к врачу.', '📅'],
    ['la alergia', 'аллергия', 'ла алЕрхья', 'Soy alérgico a la penicilina.', 'У меня аллергия на пенициллин.', '🌼'],
    ['el seguro médico', 'медицинская страховка', 'сегУро мЕдико', '¿Tiene seguro médico?', 'У вас есть медстраховка?', '🏥'],
    ['por', 'из-за, через, по, за (обмен)', 'пор', 'No fui por la fiebre.', 'Я не пошёл из-за температуры.', '🔀'],
    ['para', 'для, чтобы, к (сроку), в (направлении)', 'пАра', 'Es un jarabe para la tos.', 'Это сироп от кашля.', '🎯'],
    ['ponerse bien / mejorarse', 'выздороветь', 'понЕрсе бьен', '¡Que te mejores!', 'Выздоравливай!', '💚'],
    ['urgencias', 'неотложка, приёмный покой', 'урхЕнθьяс', 'Tuvimos que ir a urgencias.', 'Нам пришлось ехать в неотложку.', '🚑']
  ],
  gr: [{
    id: 'g-por-para', title: 'Por и para',
    rule: '<p>Оба предлога часто переводятся как «для / за / по», но смысл разный.</p><p><b>PARA</b> — <b>цель и направление вперёд</b> (→):</p><ul><li>цель: <b>para</b> + инфинитив = чтобы: <i>Estudio para trabajar en España.</i></li><li>получатель: <i>Este regalo es para ti.</i></li><li>направление: <i>Salgo para Madrid.</i></li><li>срок: <i>Lo necesito para el lunes.</i></li><li>назначение: <i>un jarabe para la tos</i> (от кашля), <i>una taza para café</i></li><li>мнение: <i>Para mí, es fácil.</i></li></ul><p><b>POR</b> — <b>причина и путь</b> (←, ↔):</p><ul><li>причина: <i>Cancelaron el vuelo por la niebla.</i> <i>Gracias por todo.</i></li><li>движение через / по: <i>Paseamos por el parque. Pasé por tu casa.</i></li><li>обмен, цена: <i>Lo compré por 20 euros.</i></li><li>средство: <i>por teléfono, por email</i></li><li>время суток и приблизительное время: <i>por la mañana, por aquí</i></li><li>частота: <i>dos veces por semana</i></li><li>в пассиве: <i>escrito por Cervantes</i></li></ul><p>Устойчивые: <b>por favor, por eso, por fin, por ejemplo, por supuesto, por cierto</b>.</p>',
    struct: 'PARA → цель, адресат, срок, направление · POR ← причина, путь, обмен, средство',
    tbl: { h: ['Смысл', 'por / para', 'Пример'], r: [['чтобы', 'para + inf.', 'Voy al médico para hacerme un análisis.'], ['из-за', 'por', 'No vine por la lluvia.'], ['для кого', 'para', 'Esta receta es para usted.'], ['по, через', 'por', 'Caminamos por la ciudad.'], ['к сроку', 'para', 'Para mañana.'], ['за (цена)', 'por', 'Por 10 euros.'], ['способ', 'por', 'Por teléfono.'], ['от (лекарство)', 'para', 'Pastillas para el dolor.']] },
    ex: [['Tome este jarabe para la tos.', 'Принимайте этот сироп от кашля.'], ['No fui a trabajar por la fiebre.', 'Я не пошёл на работу из-за температуры.'], ['Tómelo tres veces por día.', 'Принимайте трижды в день.'], ['Necesito los resultados para el viernes.', 'Мне нужны результаты к пятнице.'], ['Llamé al médico por teléfono.', 'Я позвонил врачу по телефону.'], ['Hago ejercicio para estar sano.', 'Я делаю упражнения, чтобы быть здоровым.'], ['Gracias por su ayuda, doctor.', 'Спасибо за помощь, доктор.']],
    err: [['Estudio español por vivir en España.', 'Estudio español para vivir en España.', 'Цель → para.'], ['Gracias para todo.', 'Gracias por todo.', 'Благодарность за что-то → por.'], ['Lo compré para 20 euros.', 'Lo compré por 20 euros.', 'Цена/обмен → por.'], ['Me duele mi cabeza.', 'Me duele la cabeza.', 'С частями тела — артикль.'], ['Tengo dolor en la cabeza (калька «болит в»)', 'Me duele la cabeza. / Tengo dolor de cabeza.', 'Устойчивые формы: me duele / dolor de.']],
    drill: [
      F('Este jarabe es ___ la tos.', 'para', 'Назначение → para.', ['por', 'para']),
      F('Gracias ___ venir.', 'por', 'Благодарность → por.', ['por', 'para']),
      F('No salí ___ la lluvia.', 'por', 'Причина → por.', ['por', 'para']),
      F('Necesito el informe ___ el lunes.', 'para', 'Срок → para.', ['por', 'para']),
      F('Paseamos ___ el centro.', 'por', 'Движение по → por.', ['por', 'para']),
      F('Voy al médico ___ pedir una receta.', 'para', 'Цель → para.', ['por', 'para']),
      F('Me ___ las piernas. (doler)', 'duelen', 'Мн. ч. → duelen.', ['duele', 'duelen']),
      F('Tome la pastilla dos veces ___ día.', 'por', 'Частота → por.', ['por', 'para'])
    ]
  }],
  read: {
    title: 'Инструкция к лекарству', img: '💊📄',
    text: 'GRIPALIV — comprimidos. Para el tratamiento de los síntomas del resfriado y la gripe: dolor de cabeza, fiebre y dolor de garganta. Adultos: tome un comprimido cada ocho horas, no más de tres por día. Tómelo después de las comidas, con un vaso de agua. No lo tome si es alérgico al paracetamol. No conduzca después de tomarlo, porque puede producir sueño. Si los síntomas no mejoran en tres días, consulte a su médico. Mantener fuera del alcance de los niños.',
    tr: 'ГРИПАЛИВ — таблетки. Для лечения симптомов простуды и гриппа: головной боли, температуры и боли в горле. Взрослым: принимайте одну таблетку каждые восемь часов, не более трёх в день. Принимайте после еды, запивая стаканом воды. Не принимайте при аллергии на парацетамол. Не садитесь за руль после приёма, так как препарат может вызывать сонливость. Если симптомы не улучшатся за три дня, обратитесь к врачу. Хранить в недоступном для детей месте.',
    expr: [['el tratamiento', 'лечение'], ['el comprimido', 'таблетка'], ['cada ocho horas', 'каждые восемь часов'], ['conducir', 'водить машину'], ['producir sueño', 'вызывать сонливость'], ['fuera del alcance', 'вне досягаемости']],
    q: [M('Как часто принимать?', ['Каждые 4 часа', 'Каждые 8 часов', 'Раз в день'], 1), M('Максимум в день:', ['2', '3', '4'], 1), M('Чего нельзя делать после приёма?', ['Есть', 'Водить машину', 'Пить воду'], 1), M('Когда идти к врачу?', ['Сразу', 'Если через 3 дня не лучше', 'Через неделю'], 1)],
    find: [F('Как в тексте «не более трёх в день»? no más de tres ___ día', 'por'), F('Как в тексте «для лечения»? ___ el tratamiento', 'para')]
  },
  listen: {
    title: 'На приёме у врача', scene: '👨‍⚕️🤒',
    lines: [['Médica', 'Buenos días. ¿Qué le pasa?', 'Доброе утро. Что вас беспокоит?'], ['Paciente', 'Me duele mucho la garganta y tengo fiebre desde el martes.', 'У меня сильно болит горло и температура со вторника.'], ['Médica', '¿Tiene tos?', 'Кашель есть?'], ['Paciente', 'Un poco, sobre todo por la noche.', 'Немного, особенно ночью.'], ['Médica', 'Es una infección. Le voy a dar un antibiótico. Tómelo cada doce horas durante una semana.', 'Это инфекция. Я выпишу вам антибиотик. Принимайте каждые двенадцать часов в течение недели.'], ['Paciente', '¿Puedo ir a trabajar?', 'Можно ходить на работу?'], ['Médica', 'No, descanse dos o tres días y beba mucha agua.', 'Нет, отдохните два-три дня и пейте много воды.']],
    q: [M('С какого дня температура?', ['С понедельника', 'Со вторника', 'Со среды'], 1), M('Когда кашель сильнее?', ['Утром', 'Ночью', 'Днём'], 1), M('Как принимать антибиотик?', ['Каждые 8 часов, 5 дней', 'Каждые 12 часов, неделю', 'Раз в день'], 1)]
  },
  speak: [
    R('У врача', 'Вы пришли к врачу с простудой.', [['Hola, siéntese. ¿Qué le pasa?', 'me duele|tengo|estoy', 'Me duele la cabeza y tengo fiebre.'], ['¿Desde cuándo?', 'desde|hace', 'Desde hace dos días.'], ['¿Es alérgico a algún medicamento?', 'no|sí|si|alérgico|alergico', 'No, no soy alérgico a nada.'], ['Bien. Tome estas pastillas cada ocho horas.', 'gracias|vale|de acuerdo|cuántos|cuantos', 'De acuerdo. Muchas gracias, doctora.']]),
    S('answer', '¿Qué haces para estar sano?', 'Ответьте с para + infinitivo.', 'Para estar sano, hago deporte y como fruta.', 'para'),
    S('answer', 'Скажите, что не пришли на работу из-за болезни.', 'Используйте por.', 'No fui a trabajar por la fiebre.', 'por'),
    S('reply', 'Estoy enfermo, tengo gripe.', 'Пожелайте выздоровления и дайте совет.', '¡Que te mejores! Descansa y bebe mucha agua.', 'mejores|descansa|bebe|toma')
  ],
  ex: [
    T('У меня болит спина.', ['me duele la espalda'], ''),
    T('Это подарок для тебя.', ['es un regalo para ti', 'este regalo es para ti'], ''),
    X('Estudio por ser médico.', 'Estudio para ser médico.', 'Цель → para.'),
    X('Me duelen la cabeza.', 'Me duele la cabeza.', 'Одна голова → duele.')
  ]
});

LS({
  id: 'a2-11', lv: 2, mod: 'Здоровье', icon: '⚖️', title: 'Comparar — Сравнения',
  goal: 'Сравнивать товары, города, людей: más… que, tan… como, el mejor.',
  vocab: [
    ['más … que', 'более … чем', 'мас … ке', 'Madrid es más grande que Toledo.', 'Мадрид больше Толедо.', '➕'],
    ['menos … que', 'менее … чем', 'мЕнос … ке', 'Este móvil es menos caro que el otro.', 'Этот телефон дешевле, чем другой.', '➖'],
    ['tan … como', 'такой же … как', 'тан … кОмо', 'Es tan alto como su padre.', 'Он такой же высокий, как отец.', '🟰'],
    ['mejor / peor', 'лучше / хуже', 'мехОр / пеОр', 'Este restaurante es mejor.', 'Этот ресторан лучше.', '👍'],
    ['mayor / menor', 'старше / младше', 'майОр / менОр', 'Soy mayor que mi hermano.', 'Я старше брата.', '🎂'],
    ['el más … de', 'самый … из/в', 'эль мас … де', 'Es el edificio más alto de la ciudad.', 'Это самое высокое здание в городе.', '🏆'],
    ['-ísimo', 'очень-очень', 'Исимо', 'La comida está buenísima.', 'Еда очень-очень вкусная.', '🔥'],
    ['la calidad / el precio', 'качество / цена', 'калидАд / прЕθьо', 'Buena relación calidad-precio.', 'Хорошее соотношение цены и качества.', '🏷️'],
    ['cómodo / incómodo', 'удобный / неудобный', 'кОмодо', 'Estos zapatos son más cómodos.', 'Эти туфли удобнее.', '🛋️'],
    ['moderno / antiguo', 'современный / старинный', 'модЕрно / антигуо', 'El barrio antiguo es precioso.', 'Старый квартал прекрасен.', '🏛️'],
    ['tranquilo / ruidoso', 'тихий / шумный', 'транкИло / ррудОсо', 'Mi barrio es más tranquilo que el tuyo.', 'Мой район тише твоего.', '🔇'],
    ['preferir', 'предпочитать', 'преферИр', 'Prefiero el tren al avión.', 'Предпочитаю поезд самолёту.', '💭'],
    ['tanto/a/os/as … como', 'столько же … сколько', 'тАнто … кОмо', 'Tengo tantos libros como tú.', 'У меня столько же книг, сколько у тебя.', '📚'],
    ['igual que', 'так же, как', 'игуАль ке', 'Pienso igual que tú.', 'Я думаю так же, как ты.', '🤝'],
    ['la diferencia', 'разница', 'ла диферЭнθья', '¿Cuál es la diferencia?', 'В чём разница?', '🔍']
  ],
  gr: [{
    id: 'g-comparatives', title: 'Сравнительные конструкции',
    rule: '<ul><li><b>Превосходство:</b> más + прил./сущ./нареч. + <b>que</b>: <i>Es más caro que el otro.</i></li><li><b>Меньшая степень:</b> menos + … + <b>que</b>: <i>Es menos cómodo que mi coche.</i></li><li><b>Равенство:</b> <b>tan</b> + прил./нареч. + <b>como</b>: <i>Es tan caro como el otro.</i> <b>tanto/a/os/as</b> + сущ. + <b>como</b>: <i>Tengo tanto trabajo como tú.</i> Глагол + <b>tanto como</b>: <i>Trabajo tanto como tú.</i></li><li><b>Неправильные:</b> bueno → <b>mejor</b>, malo → <b>peor</b>, grande (возраст) → <b>mayor</b>, pequeño (возраст) → <b>menor</b>. Не говорят «más bueno» в значении «лучше».</li><li><b>Превосходная степень:</b> <b>el / la / los / las + más</b> + прил. + <b>de</b>: <i>Es la ciudad más bonita de España</i> (в — de!). <i>Es el mejor restaurante del barrio.</i></li><li><b>Абсолютная:</b> прил. + <b>-ísimo</b>: caro → carísimo, bueno → buenísimo, fácil → facilísimo. Не сочетается с muy.</li></ul><p>С числами: <b>más de</b>: <i>Cuesta más de cien euros.</i></p><p>После que — личные местоимения: <i>más alto que <b>yo</b></i>, <i>tan alto como <b>tú</b></i>.</p>',
    struct: 'más / menos + прил. + que · tan + прил. + como · el/la más + прил. + de',
    tbl: { h: ['Тип', 'Формула', 'Пример'], r: [['больше', 'más … que', 'Sevilla es más calurosa que Bilbao.'], ['меньше', 'menos … que', 'El tren es menos rápido que el avión.'], ['равенство', 'tan … como', 'Es tan interesante como el libro.'], ['количество', 'tanto/a/os/as + сущ. + como', 'No tengo tanto dinero como él.'], ['самый', 'el/la más … de', 'El Everest es la montaña más alta del mundo.'], ['лучше/хуже', 'mejor / peor que', 'Este es mejor que ese.'], ['очень-очень', '-ísimo', 'Es carísimo.']] },
    ex: [['Este hotel es más barato que el otro.', 'Этот отель дешевле, чем тот.'], ['Mi hermana es mayor que yo.', 'Моя сестра старше меня.'], ['El metro es tan rápido como el coche en el centro.', 'В центре метро такое же быстрое, как машина.'], ['Es la mejor paella de Valencia.', 'Это лучшая паэлья в Валенсии.'], ['Hoy hace menos calor que ayer.', 'Сегодня не так жарко, как вчера.'], ['No hay tanta gente como en verano.', 'Здесь не так много людей, как летом.'], ['El examen fue facilísimo.', 'Экзамен был очень лёгким.']],
    err: [['más bueno que', 'mejor que', 'Сравнение bueno → mejor.'], ['más grande que (о возрасте)', 'mayor que', 'О возрасте — mayor.'], ['la ciudad más bonita en España', 'la ciudad más bonita de España', 'Превосходная степень + de.'], ['tan … que', 'tan … como', 'Равенство — tan … como.'], ['muy buenísimo', 'buenísimo', '-ísimo уже значит «очень».'], ['más que cien euros', 'más de cien euros', 'С числами — más de.']],
    drill: [
      F('Madrid es más grande ___ Valencia.', 'que', ''),
      F('Mi coche es tan rápido ___ el tuyo.', 'como', ''),
      F('Este vino es ___ que ese. (bueno)', 'mejor', 'bueno → mejor.'),
      F('Mi hermano es ___ que yo. (pequeño — возраст)', 'menor', ''),
      F('Es el museo más famoso ___ mundo.', 'del', 'de + el = del.'),
      F('No tengo ___ tiempo como tú.', 'tanto', 'tiempo — м. р. ед. ч.'),
      F('Cuesta más ___ cincuenta euros.', 'de', 'С числами — más de.'),
      F('La película es ___. (muy buena → -ísima)', ['buenísima', 'buenisima'], '')
    ]
  }],
  read: {
    title: 'Где лучше жить: в городе или в деревне?', img: '🏙️🌾',
    text: 'Hace dos años Marcos y Ana se mudaron de Madrid a un pueblo de Asturias. «La vida aquí es mucho más tranquila que en la capital», dice Ana. «Los alquileres son más baratos y el aire es más limpio.» Sin embargo, no todo es mejor. Hay menos tiendas y el hospital más cercano está a cuarenta minutos. «En invierno llueve muchísimo y los días son más cortos», explica Marcos. «Pero la comida es buenísima y la gente es tan amable como en ningún otro sitio.» Para ellos, fue la mejor decisión de su vida.',
    tr: 'Два года назад Маркос и Ана переехали из Мадрида в деревню в Астурии. «Жизнь здесь гораздо спокойнее, чем в столице, — говорит Ана. — Аренда дешевле, а воздух чище». Однако не всё лучше. Здесь меньше магазинов, а ближайшая больница в сорока минутах. «Зимой идут очень сильные дожди, а дни короче, — объясняет Маркос. — Но еда отменная, а люди такие любезные, как нигде больше». Для них это было лучшее решение в жизни.',
    expr: [['mudarse', 'переехать'], ['el alquiler', 'аренда'], ['el más cercano', 'ближайший'], ['como en ningún otro sitio', 'как нигде больше'], ['la decisión', 'решение']],
    q: [M('Откуда они переехали?', ['Из Барселоны', 'Из Мадрида', 'Из Астурии'], 1), M('Что в деревне дешевле?', ['Еда', 'Аренда', 'Транспорт'], 1), M('Что хуже в деревне?', ['Еда', 'Мало магазинов и больница далеко', 'Люди'], 1), M('Довольны ли они переездом?', ['Да, лучшее решение', 'Нет, жалеют', 'Не знают'], 0)],
    find: [F('Как в тексте «ближайшая больница»? el hospital más ___', 'cercano'), F('Как в тексте «чем в столице»? ___ en la capital', 'que')]
  },
  listen: {
    title: 'Выбор телефона', scene: '📱🛒',
    lines: [['Vendedor', '¿Qué modelo le interesa?', 'Какая модель вас интересует?'], ['Clienta', 'No sé. ¿Cuál es la diferencia entre estos dos?', 'Не знаю. В чём разница между этими двумя?'], ['Vendedor', 'El negro tiene mejor cámara, pero es más caro: cuesta seiscientos euros.', 'У чёрного камера лучше, но он дороже: стоит шестьсот евро.'], ['Vendedor', 'El blanco es más barato, cuatrocientos, y la batería dura tanto como la del negro.', 'Белый дешевле — четыреста, а батарея держит столько же, сколько у чёрного.'], ['Clienta', 'Para mí la cámara no es tan importante. Me llevo el blanco.', 'Для меня камера не так важна. Беру белый.']],
    q: [M('Чем лучше чёрный телефон?', ['Батареей', 'Камерой', 'Ценой'], 1), M('Сколько стоит белый?', ['400 €', '600 €', '500 €'], 0), M('Какой телефон она берёт?', ['Чёрный', 'Белый'], 1)]
  },
  speak: [
    S('describe', 'Compara tu ciudad con otra ciudad.', 'Сравните два города (más/menos… que, tan… como, el más…).', 'Almaty es más grande que Astaná, pero Astaná es más moderna. En Almaty hace menos frío.', 'más|mas|menos|tan;que|como'),
    S('answer', '¿Qué prefieres: el tren o el avión? ¿Por qué?', 'Ответьте с сравнением.', 'Prefiero el tren porque es más cómodo y menos estresante que el avión.', 'prefiero;más|mas|menos'),
    S('answer', '¿Quién es mayor en tu familia?', 'Сравните возраст членов семьи.', 'Mi hermano es mayor que yo. Yo soy el menor.', 'mayor|menor'),
    S('answer', '¿Cuál es el mejor restaurante de tu ciudad?', 'Ответьте с превосходной степенью.', 'Para mí, el mejor restaurante de mi ciudad es Navat.', 'el mejor|la mejor|el más|el mas')
  ],
  ex: [
    T('Мой брат старше меня.', ['mi hermano es mayor que yo'], ''),
    T('Это самый дорогой ресторан в городе.', ['es el restaurante más caro de la ciudad', 'este es el restaurante más caro de la ciudad'], ''),
    X('Este café es más bueno que el otro.', 'Este café es mejor que el otro.', 'bueno → mejor.'),
    X('Ana es tan alta que María.', 'Ana es tan alta como María.', 'tan … como.')
  ]
});
