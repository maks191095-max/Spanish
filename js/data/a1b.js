/* ===================== LEVEL 1 · A1 (часть 2) ===================== */
LS({
  id: 'a1-7', lv: 1, mod: 'Повседневная жизнь', icon: '🕒', title: 'Числа, даты и время',
  goal: 'Называть время, дни недели, месяцы, даты и числа до 1000.',
  vocab: [
    ['¿qué hora es?', 'который час?', 'ке Ора эс', '—¿Qué hora es? —Son las tres.', '— Который час? — Три часа.', '🕒'],
    ['es la una / son las dos', 'час / два часа', 'эс ла Уна / сон лас дос', 'Es la una y media.', 'Половина второго.', '🕐'],
    ['y cuarto / menos cuarto', 'с четвертью / без четверти', 'и куАрто / мЕнос куАрто', 'Son las cinco menos cuarto.', 'Без четверти пять.', '⏲️'],
    ['¿a qué hora…?', 'во сколько…?', 'а ке Ора', '¿A qué hora abre el banco?', 'Во сколько открывается банк?', '⏰'],
    ['lunes, martes, miércoles', 'пн, вт, ср', 'лУнес, мАртес, мьЕрколес', 'El lunes tengo clase.', 'В понедельник у меня урок.', '📅'],
    ['jueves, viernes, sábado, domingo', 'чт, пт, сб, вс', 'хуЭбес, бьЕрнес, сАбадо, домИнго', 'Los domingos descanso.', 'По воскресеньям я отдыхаю.', '🗓️'],
    ['enero … diciembre', 'январь … декабрь', 'энЕро … диθьЕмбре', 'Mi cumpleaños es en mayo.', 'Мой день рождения в мае.', '🎉'],
    ['hoy / mañana / ayer', 'сегодня / завтра / вчера', 'ой / маньЯна / айЕр', 'Hoy es martes.', 'Сегодня вторник.', '📍'],
    ['treinta, cuarenta, cincuenta', '30, 40, 50', 'трЭйнта, куарЭнта, θинкуЭнта', 'Treinta y cinco euros.', 'Тридцать пять евро.', '🔢'],
    ['sesenta, setenta, ochenta, noventa', '60, 70, 80, 90', 'сесЕнта, сетЕнта, очЕнта, нобЕнта', 'Mi abuelo tiene ochenta años.', 'Моему дедушке восемьдесят.', '💯'],
    ['cien / ciento', '100', 'θьен / θьЕнто', 'Cien euros. Ciento veinte euros.', 'Сто евро. Сто двадцать евро.', '💶'],
    ['mil', 'тысяча', 'миль', 'Dos mil veintiséis.', 'Две тысячи двадцать шестой.', '🏦'],
    ['la fecha', 'дата', 'ла фЕча', '¿Qué fecha es hoy?', 'Какое сегодня число?', '📆'],
    ['el cumpleaños', 'день рождения', 'эль кумплеАньос', '¡Feliz cumpleaños!', 'С днём рождения!', '🎂'],
    ['la semana / el mes', 'неделя / месяц', 'семАна / мес', 'Dos veces a la semana.', 'Два раза в неделю.', '📊']
  ],
  gr: [{
    id: 'g-time', title: 'Числа, даты и время',
    rule: '<p><b>Время.</b> Спрашиваем <i>¿Qué hora es?</i> Отвечаем: <b>Es la una</b> (только час), во всех остальных случаях <b>Son las…</b>: <i>son las dos, son las ocho</i>. Минуты до 30 — <b>y</b>: <i>las tres y diez</i>; после 30 — <b>menos</b> от следующего часа: <i>las cuatro menos diez</i> (15:50). <b>y cuarto</b> = :15, <b>y media</b> = :30, <b>menos cuarto</b> = :45.</p><p>«Во сколько?» — <b>¿A qué hora…?</b> → <b>a las</b> ocho, <b>a la</b> una. Уточнения: <i>de la mañana / de la tarde / de la noche</i>.</p><p><b>Дни и месяцы</b> пишутся с маленькой буквы. «В понедельник» = <b>el lunes</b> (без предлога!), «по понедельникам» = <b>los lunes</b>. «В мае» = <b>en mayo</b>.</p><p><b>Даты:</b> <i>Hoy es (el) 15 de marzo de 2026.</i> Годы читаются как числа: <i>dos mil veintiséis</i>.</p><p><b>Числа:</b> 21–29 одним словом (veintiuno, veintidós…), с 31 — через <b>y</b>: treinta y uno. Только между десятками и единицами! 100 = <b>cien</b>, 101–199 = <b>ciento</b> + …: ciento cinco. Сотни согласуются с родом: <i>doscientas personas</i>. 500 = <b>quinientos</b>, 700 = <b>setecientos</b>, 900 = <b>novecientos</b>.</p>',
    struct: 'Es la una / Son las + число (+ y / menos + минуты) · a las + час · el lunes · en mayo · el 5 de mayo',
    tbl: { h: ['Время', 'По-испански'], r: [['1:00', 'Es la una.'], ['2:10', 'Son las dos y diez.'], ['3:15', 'Son las tres y cuarto.'], ['4:30', 'Son las cuatro y media.'], ['5:45', 'Son las seis menos cuarto.'], ['7:50', 'Son las ocho menos diez.'], ['12:00', 'Son las doce. / Es mediodía.']] },
    ex: [['Son las nueve y veinte.', 'Девять двадцать.'], ['La tienda abre a las diez.', 'Магазин открывается в десять.'], ['El lunes voy al médico.', 'В понедельник я иду к врачу.'], ['Los sábados trabajo por la mañana.', 'По субботам я работаю утром.'], ['Nací el 3 de junio de 1995.', 'Я родился 3 июня 1995 года.'], ['Cuesta trescientos cincuenta euros.', 'Стоит триста пятьдесят евро.'], ['Hay doscientas personas.', 'Там двести человек.']],
    err: [['Son la una.', 'Es la una.', 'С одним часом — es la.'], ['En lunes voy al médico.', 'El lunes voy al médico.', 'С днями недели предлог en не нужен.'], ['treinta y uno → «treintiuno»', 'treinta y uno', 'Одним словом пишутся только 16–29.'], ['ciento euros', 'cien euros', 'Ровно 100 — cien.'], ['Lunes, Mayo с большой буквы', 'lunes, mayo', 'Дни и месяцы — со строчной.']],
    drill: [
      M('13:15 —', ['Son la una y cuarto.', 'Es la una y cuarto.', 'Son las trece cuarto.'], 1, 'Один час — es la una.'),
      M('6:45 —', ['Son las seis y cuarenta y cinco.', 'Son las siete menos cuarto.', 'Ambas son correctas.'], 2, 'В разговоре чаще говорят «las siete menos cuarto».'),
      F('La clase empieza ___ las nueve.', 'a', '«во столько-то» — a las.'),
      F('___ sábado voy a la playa. (в эту субботу)', 'el', 'el sábado — в субботу.'),
      F('Mi cumpleaños es ___ octubre.', 'en', 'en + месяц.'),
      M('45 =', ['cuarenta y cinco', 'cuarentaycinco', 'cuatrocientos cinco'], 0),
      M('100 euros =', ['ciento euros', 'cien euros'], 1),
      M('500 =', ['cincocientos', 'quinientos'], 1, 'Исключение: quinientos.')
    ]
  }],
  read: {
    title: 'Расписание спортзала', img: '🏋️📋',
    text: 'El gimnasio «Activa» abre de lunes a viernes de siete de la mañana a diez de la noche. Los sábados abre de nueve a dos, y los domingos está cerrado. Las clases de yoga son los martes y los jueves a las siete y media de la tarde. La clase de natación es los miércoles a las seis. La cuota mensual cuesta cuarenta y cinco euros. En enero hay una oferta especial: ¡el primer mes cuesta solo veinte euros!',
    tr: 'Спортзал «Актива» открыт с понедельника по пятницу с семи утра до десяти вечера. По субботам — с девяти до двух, а по воскресеньям закрыт. Занятия йогой — по вторникам и четвергам в половине восьмого вечера. Плавание — по средам в шесть. Ежемесячный абонемент стоит сорок пять евро. В январе специальное предложение: первый месяц стоит всего двадцать евро!',
    expr: [['abre / está cerrado', 'открыт / закрыт'], ['de … a …', 'с … до …'], ['la cuota mensual', 'ежемесячный взнос'], ['la oferta', 'предложение, акция'], ['el primer mes', 'первый месяц']],
    q: [M('Когда спортзал закрыт?', ['В субботу', 'В воскресенье', 'В понедельник'], 1), M('Когда йога?', ['Пн и ср', 'Вт и чт в 19:30', 'Сб в 9'], 1), M('Сколько стоит абонемент?', ['20 €', '45 €', '55 €'], 1), M('Какое предложение в январе?', ['Первый месяц за 20 €', 'Бесплатная йога', 'Скидка 50 %'], 0)],
    find: [F('Как в тексте «закрыт»? está ___', 'cerrado'), F('Во сколько закрывается в будни? a las ___ de la noche', 'diez')]
  },
  listen: {
    title: 'Запись к парикмахеру', scene: '💇📞',
    lines: [['Peluquería', 'Peluquería Sol, ¿dígame?', 'Парикмахерская «Соль», слушаю.'], ['Cliente', 'Hola, quiero una cita para el jueves.', 'Здравствуйте, я хочу записаться на четверг.'], ['Peluquería', 'El jueves… ¿a las once y media?', 'В четверг… в половине двенадцатого?'], ['Cliente', 'Por la mañana no puedo. ¿Por la tarde?', 'Утром не могу. А днём?'], ['Peluquería', 'Sí, a las cinco menos cuarto.', 'Да, без четверти пять.'], ['Cliente', 'Perfecto. ¿Cuánto cuesta un corte?', 'Отлично. Сколько стоит стрижка?'], ['Peluquería', 'Dieciocho euros.', 'Восемнадцать евро.']],
    q: [M('На какой день запись?', ['Вторник', 'Четверг', 'Пятница'], 1), M('Во сколько запись?', ['11:30', '16:45', '17:15'], 1), M('Сколько стоит стрижка?', ['8 €', '18 €', '80 €'], 1)]
  },
  speak: [
    S('answer', '¿Qué hora es ahora? (Son las 8:30)', 'Скажите время: 8:30.', 'Son las ocho y media.', 'son las ocho;media'),
    S('answer', '¿Cuándo es tu cumpleaños?', 'Назовите дату своего дня рождения.', 'Mi cumpleaños es el doce de mayo.', 'de;es|el'),
    S('answer', '¿Qué días trabajas?', 'Скажите, в какие дни вы работаете.', 'Trabajo de lunes a viernes.', 'trabajo;lunes|martes|miércoles|miercoles|jueves|viernes|sábado|sabado|domingo'),
    S('answer', '¿A qué hora te levantas? (7:15)', 'Ответьте: в 7:15.', 'A las siete y cuarto.', 'a las siete;cuarto|quince')
  ],
  ex: [
    T('Сейчас час дня.', ['es la una', 'es la una de la tarde'], ''),
    T('В понедельник я работаю.', ['el lunes trabajo', 'el lunes yo trabajo'], 'el lunes — без предлога.'),
    X('Son la una y media.', 'Es la una y media.', 'С одним часом — es la una.'),
    M('250 =', ['doscientos cincuenta', 'dos cien cincuenta', 'doscientos y cincuenta'], 0, 'y — только между десятками и единицами.')
  ]
});

LS({
  id: 'a1-8', lv: 1, mod: 'Город и дом', icon: '🏘️', title: '¿Dónde está? — Город и квартира',
  goal: 'Сказать, что где находится: hay vs está/están и предлоги места.',
  vocab: [
    ['la calle', 'улица', 'ла кАйе', 'Vivo en la calle Mayor.', 'Я живу на улице Майор.', '🛣️'],
    ['la plaza', 'площадь', 'ла плАθа', 'El bar está en la plaza.', 'Бар на площади.', '⛲'],
    ['el banco', 'банк; скамейка', 'эль бАнко', '¿Hay un banco por aquí?', 'Здесь поблизости есть банк?', '🏦'],
    ['la farmacia', 'аптека', 'ла фармАθья', 'La farmacia está abierta.', 'Аптека открыта.', '💊'],
    ['el supermercado', 'супермаркет', 'эль супермеркАдо', 'Hay un supermercado al lado.', 'Рядом есть супермаркет.', '🛒'],
    ['la estación', 'вокзал, станция', 'ла эстаθьОн', 'La estación está lejos.', 'Вокзал далеко.', '🚉'],
    ['el piso', 'квартира; этаж', 'эль пИсо', 'Mi piso tiene dos habitaciones.', 'В моей квартире две комнаты.', '🏢'],
    ['la habitación', 'комната', 'ла абитаθьОн', 'La habitación es luminosa.', 'Комната светлая.', '🛏️'],
    ['la cocina / el baño', 'кухня / ванная', 'коθИна / бАньо', 'El baño está al final del pasillo.', 'Ванная в конце коридора.', '🚿'],
    ['cerca (de) / lejos (de)', 'близко (от) / далеко (от)', 'θЕрка / лЕхос', 'Mi casa está cerca del metro.', 'Мой дом рядом с метро.', '📏'],
    ['al lado de', 'рядом с', 'аль лАдо де', 'El banco está al lado de la farmacia.', 'Банк рядом с аптекой.', '↔️'],
    ['enfrente de', 'напротив', 'энфрЭнте де', 'El hotel está enfrente del museo.', 'Отель напротив музея.', '🔁'],
    ['encima de / debajo de', 'на / под', 'энθИма де / дебАхо де', 'El gato está debajo de la mesa.', 'Кот под столом.', '⬇️'],
    ['entre', 'между', 'Энтре', 'La tienda está entre el bar y el banco.', 'Магазин между баром и банком.', '↕️'],
    ['a la derecha / izquierda', 'справа / слева', 'а ла дерЕча / иθкьЕрда', 'El ascensor está a la izquierda.', 'Лифт слева.', '⬅️']
  ],
  gr: [{
    id: 'g-hay-esta', title: 'Hay, está, están',
    rule: '<p>Русское «есть / находится» переводится двумя способами:</p><ul><li><b>Hay</b> — говорим, что что-то <b>существует</b> в месте (новая информация). После hay: <b>un, una, unos, unas</b>, числа, mucho/poco или существительное без артикля. <i>¿Hay un banco por aquí?</i> — Здесь есть банк?</li><li><b>Está / están</b> (глагол estar) — говорим, <b>где находится</b> конкретный, известный предмет или человек. Перед существительным: <b>el, la, los, las</b>, имена, mi/tu. <i>¿Dónde está el banco?</i> — Где (этот) банк?</li></ul><p>Формула: <b>hay + un</b> (что есть?) / <b>el + está</b> (где оно?).</p><p>Предлоги с <b>de</b>: cerca de, lejos de, al lado de, enfrente de, encima de, debajo de, delante de, detrás de. Не забывайте: <b>de + el = del</b>.</p>',
    struct: 'En + место + hay + un/una + сущ. · El/La + сущ. + está + en/предлог + место · Los/Las + сущ. + están…',
    tbl: { h: ['', 'HAY', 'ESTÁ / ESTÁN'], r: [['Вопрос', '¿Hay una farmacia cerca?', '¿Dónde está la farmacia?'], ['Смысл', 'существует ли?', 'где находится?'], ['После/перед', 'un, una, unos, dos, muchos…', 'el, la, los, mi, имя'], ['Ед./мн.', 'hay (всегда)', 'está / están']] },
    ex: [['En mi barrio hay dos parques.', 'В моём районе два парка.'], ['El parque está al lado del río.', 'Парк рядом с рекой.'], ['¿Hay wifi en el hotel?', 'В отеле есть wifi?'], ['Las llaves están encima de la mesa.', 'Ключи на столе.'], ['No hay pan.', 'Хлеба нет.'], ['Mis padres están en casa.', 'Мои родители дома.'], ['La farmacia está entre el banco y el bar.', 'Аптека между банком и баром.']],
    err: [['Hay la farmacia en la calle.', 'Hay una farmacia en la calle.', 'После hay — un/una.'], ['¿Dónde hay el metro?', '¿Dónde está el metro?', 'Где находится известный объект — está.'], ['El banco está cerca la plaza.', 'El banco está cerca de la plaza.', 'cerca de — с de.'], ['Las llaves está en la mesa.', 'Las llaves están en la mesa.', 'Мн. ч. → están.']],
    drill: [
      F('En la calle ___ un restaurante chino.', 'hay', 'un + сущ. → hay.', ['hay', 'está']),
      F('¿Dónde ___ el baño?', ['está', 'esta'], 'Известный объект → está.', ['hay', 'está']),
      F('Los niños ___ en el parque.', ['están', 'estan'], 'Мн. ч. → están.', ['hay', 'está', 'están']),
      F('¿___ una farmacia por aquí?', 'hay', ''),
      F('El hotel está enfrente ___ museo.', 'del', 'de + el = del.'),
      F('El gato está ___ de la cama. (под)', 'debajo', 'debajo de — под.'),
      M('«На столе есть книга»:', ['En la mesa está un libro.', 'En la mesa hay un libro.'], 1)
    ]
  }],
  read: {
    title: 'Объявление: квартира в аренду', img: '🏢🔑',
    text: 'Se alquila piso en el centro de Valencia. El piso está en la tercera planta y hay ascensor. Tiene dos habitaciones, un salón grande, una cocina moderna y un baño. Hay balcón con vistas a la plaza. El edificio está muy cerca del metro y al lado hay un supermercado y una farmacia. La playa está a veinte minutos en bicicleta. Precio: setecientos cincuenta euros al mes.',
    tr: 'Сдаётся квартира в центре Валенсии. Квартира на третьем этаже, есть лифт. Две спальни, большая гостиная, современная кухня и ванная. Есть балкон с видом на площадь. Дом очень близко к метро, а рядом есть супермаркет и аптека. Пляж в двадцати минутах на велосипеде. Цена: семьсот пятьдесят евро в месяц.',
    expr: [['se alquila', 'сдаётся'], ['la planta', 'этаж'], ['el ascensor', 'лифт'], ['el salón', 'гостиная'], ['con vistas a', 'с видом на'], ['al mes', 'в месяц']],
    q: [M('На каком этаже квартира?', ['На втором', 'На третьем', 'На первом'], 1), M('Сколько спален?', ['Одна', 'Две', 'Три'], 1), M('Что рядом с домом?', ['Пляж', 'Супермаркет и аптека', 'Школа'], 1), M('Сколько стоит аренда?', ['570 €', '750 €', '705 €'], 1)],
    find: [F('Как в тексте «лифт»? ___', 'ascensor'), F('Как в тексте «сдаётся»? se ___', 'alquila')]
  },
  listen: {
    title: 'Как пройти?', scene: '🗺️🚶',
    lines: [['Turista', 'Perdone, ¿hay un cajero automático por aquí?', 'Извините, здесь есть банкомат?'], ['Señora', 'Sí, hay uno en la plaza, al lado del banco.', 'Да, есть на площади, рядом с банком.'], ['Turista', '¿Y dónde está la plaza?', 'А где площадь?'], ['Señora', 'Muy cerca. Todo recto y luego a la izquierda.', 'Очень близко. Прямо, а потом налево.'], ['Turista', '¿Y el museo también está cerca?', 'А музей тоже близко?'], ['Señora', 'No, el museo está bastante lejos. Mejor en autobús.', 'Нет, музей довольно далеко. Лучше на автобусе.']],
    q: [M('Что ищет турист?', ['Аптеку', 'Банкомат', 'Метро'], 1), M('Где он находится?', ['На площади рядом с банком', 'Напротив музея', 'На вокзале'], 0), M('Как лучше добраться до музея?', ['Пешком', 'На автобусе', 'На такси'], 1)]
  },
  speak: [
    S('describe', '¿Cómo es tu piso o tu casa?', 'Опишите своё жильё: сколько комнат, что есть, где кухня (hay / está).', 'Mi piso tiene tres habitaciones. Hay una cocina pequeña. El baño está al lado de mi habitación.', 'hay;está|esta|tiene'),
    S('answer', '¿Qué hay cerca de tu casa?', 'Скажите, что есть рядом с вашим домом.', 'Cerca de mi casa hay un parque y un supermercado.', 'hay'),
    S('answer', 'Спросите, где находится вокзал.', 'Задайте вопрос.', 'Perdone, ¿dónde está la estación?', 'dónde|donde;está|esta'),
    S('answer', 'Спросите, есть ли рядом аптека.', 'Задайте вопрос с hay.', '¿Hay una farmacia por aquí?', 'hay;farmacia')
  ],
  ex: [
    T('Где ключи?', ['¿dónde están las llaves?', 'dónde están las llaves', 'donde estan las llaves'], 'Мн. ч. → están.'),
    T('В моём городе есть метро.', ['en mi ciudad hay metro', 'en mi ciudad hay un metro'], ''),
    X('¿Dónde hay el hotel Sol?', '¿Dónde está el hotel Sol?', 'Конкретный объект → está.'),
    X('Hay los libros en la mesa.', 'Los libros están en la mesa.', 'С определённым артиклем → están.')
  ]
});

LS({
  id: 'a1-9', lv: 1, mod: 'Город и дом', icon: '⚖️', title: 'Ser и estar',
  goal: 'Безошибочно выбирать между ser и estar — главная трудность испанского.',
  vocab: [
    ['estar', 'быть, находиться (состояние, место)', 'эстАр', 'Estoy en casa.', 'Я дома.', '📍'],
    ['cansado', 'уставший', 'кансАдо', 'Estoy muy cansado hoy.', 'Я сегодня очень устал.', '🥱'],
    ['contento / feliz', 'довольный / счастливый', 'контЭнто / фелИθ', 'Estamos contentos con el piso.', 'Мы довольны квартирой.', '😄'],
    ['triste', 'грустный', 'трИсте', '¿Por qué estás triste?', 'Почему ты грустишь?', '😢'],
    ['enfermo', 'больной', 'энфЕрмо', 'Mi hijo está enfermo.', 'Мой сын болен.', '🤒'],
    ['nervioso', 'нервный, взволнованный', 'нербьОсо', 'Estoy nervioso por el examen.', 'Я волнуюсь из-за экзамена.', '😬'],
    ['ocupado / libre', 'занят / свободен', 'окупАдо / лИбре', '¿Estás libre esta tarde?', 'Ты свободен сегодня днём?', '📵'],
    ['enfadado', 'сердитый', 'энфадАдо', 'Mi jefe está enfadado.', 'Мой начальник сердится.', '😠'],
    ['listo', 'готовый (estar) / умный (ser)', 'лИсто', 'La comida está lista.', 'Еда готова.', '✅'],
    ['abierto / cerrado', 'открыт / закрыт', 'абьЕрто / θеррАдо', 'El museo está cerrado los lunes.', 'Музей закрыт по понедельникам.', '🚪'],
    ['rico', 'богатый (ser) / вкусный (estar)', 'рИко', '¡La paella está muy rica!', 'Паэлья очень вкусная!', '😋'],
    ['aburrido', 'скучный (ser) / скучающий (estar)', 'абуррИдо', 'Estoy aburrido en casa.', 'Мне скучно дома.', '😑'],
    ['¿cómo estás?', 'как ты?', 'кОмо эстАс', 'Hola, ¿cómo estás hoy?', 'Привет, как ты сегодня?', '❓'],
    ['estar de vacaciones', 'быть в отпуске', 'эстАр де бакаθьОнес', 'Estamos de vacaciones en Ibiza.', 'Мы в отпуске на Ибице.', '🏝️']
  ],
  gr: [{
    id: 'g-ser-estar', title: 'Ser vs estar',
    rule: '<p>Оба глагола переводятся как «быть», но смысл разный.</p><p><b>SER</b> — что это / кто это / какой по сути (<b>постоянное, сущность</b>):</p><ul><li>имя, профессия, национальность, происхождение: <i>Es médica. Es de Perú.</i></li><li>характер, внешность, материал: <i>Es alto. Es de madera.</i></li><li>время, даты, цена в итоге: <i>Son las tres. Hoy es lunes.</i></li><li>где проходит событие: <i>La fiesta es en mi casa.</i></li></ul><p><b>ESTAR</b> — как и где (<b>состояние, место, результат</b>):</p><ul><li>местонахождение: <i>Estoy en Madrid. El banco está aquí.</i></li><li>временное состояние, настроение, здоровье: <i>Estoy cansado. Está enferma.</i></li><li>результат действия: <i>La puerta está abierta.</i></li><li>estar + gerundio (сейчас делаю): <i>Estoy comiendo.</i></li></ul><p>Некоторые прилагательные меняют смысл: <b>ser listo</b> — умный / <b>estar listo</b> — готов; <b>ser aburrido</b> — скучный / <b>estar aburrido</b> — скучать; <b>ser rico</b> — богатый / <b>estar rico</b> — вкусный.</p><p class="note">Подсказка: если по-русски можно сказать «находится» или «сейчас чувствует себя», почти всегда это estar.</p>',
    struct: 'SER: кто? что? какой по природе? откуда? · ESTAR: где? как себя чувствует? в каком состоянии?',
    conj: [C('estar', 'быть, находиться', ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están']), C('ser', 'быть', ['soy', 'eres', 'es', 'somos', 'sois', 'son'])],
    ex: [['Soy ingeniero, pero hoy estoy de vacaciones.', 'Я инженер, но сегодня я в отпуске.'], ['Madrid es una ciudad grande. Está en el centro de España.', 'Мадрид — большой город. Он в центре Испании.'], ['Mi hermana es muy alegre, pero hoy está triste.', 'Моя сестра очень весёлая, но сегодня грустная.'], ['La sopa está fría.', 'Суп остыл (холодный).'], ['El concierto es en el estadio.', 'Концерт проходит на стадионе.'], ['¿Estás listo? Nos vamos.', 'Ты готов? Мы уходим.'], ['Es un chico muy listo.', 'Он очень умный парень.']],
    err: [['Soy cansado.', 'Estoy cansado.', 'Усталость — временное состояние → estar.'], ['Estoy médico.', 'Soy médico.', 'Профессия → ser.'], ['Madrid es en España.', 'Madrid está en España.', 'Местонахождение → estar.'], ['La fiesta está en mi casa.', 'La fiesta es en mi casa.', 'Где проходит событие → ser.'], ['Soy aburrido (имея в виду «мне скучно»).', 'Estoy aburrido.', 'ser aburrido = быть скучным человеком.']],
    drill: [
      F('Hoy ___ muy cansada. (yo)', 'estoy', 'Состояние → estar.', ['soy', 'estoy']),
      F('Mi padre ___ profesor.', 'es', 'Профессия → ser.', ['es', 'está']),
      F('El banco ___ en la plaza.', ['está', 'esta'], 'Место → estar.', ['es', 'está']),
      F('La reunión ___ en la sala 3.', 'es', 'Событие → ser.', ['es', 'está']),
      F('Nosotros ___ de Kazajistán.', 'somos', 'Происхождение → ser.', ['somos', 'estamos']),
      F('La puerta ___ abierta.', ['está', 'esta'], 'Результат → estar.', ['es', 'está']),
      F('Este pastel ___ muy rico. (вкусный)', ['está', 'esta'], 'Вкусный (сейчас) → estar rico.', ['es', 'está']),
      M('«Он очень умный»:', ['Está muy listo.', 'Es muy listo.'], 1, 'ser listo — умный.')
    ]
  }],
  read: {
    title: 'Письмо из отпуска', img: '✉️🏝️',
    text: '¡Hola, Sara! ¿Cómo estás? Nosotros estamos de vacaciones en Tenerife. El hotel es pequeño pero muy bonito y está al lado de la playa. Hoy hace sol y estamos muy contentos. Los niños están en la piscina todo el día. Mi marido está un poco enfermo, pero no es nada grave. La comida aquí es muy buena y el pescado siempre está muy rico. La gente es muy simpática. ¡Besos! Elena',
    tr: 'Привет, Сара! Как ты? Мы в отпуске на Тенерифе. Отель маленький, но очень красивый, и он рядом с пляжем. Сегодня солнечно, и мы очень довольны. Дети целый день в бассейне. Мой муж немного приболел, но ничего серьёзного. Еда здесь очень хорошая, а рыба всегда очень вкусная. Люди очень приятные. Целую! Елена',
    expr: [['hace sol', 'солнечно'], ['la piscina', 'бассейн'], ['no es nada grave', 'ничего серьёзного'], ['todo el día', 'весь день'], ['¡besos!', 'целую!']],
    q: [M('Где отдыхает Елена?', ['На Мальорке', 'На Тенерифе', 'В Мадриде'], 1), M('Где находится отель?', ['В центре', 'Рядом с пляжем', 'В горах'], 1), M('Что с мужем?', ['Он устал', 'Немного болен', 'Сердится'], 1), M('Почему «el pescado está rico», а не «es rico»?', ['Рыба богатая', 'Рыба вкусная (впечатление)', 'Ошибка'], 1)],
    find: [F('Найдите: «мы в отпуске» = ___ de vacaciones', 'estamos'), F('Найдите: «люди очень приятные» = la gente ___ muy simpática', 'es')]
  },
  listen: {
    title: 'Телефонный звонок маме', scene: '📱👩‍👦',
    lines: [['Madre', 'Hola, hijo. ¿Dónde estás?', 'Привет, сынок. Где ты?'], ['Hijo', 'Estoy en la biblioteca. Mañana tengo un examen.', 'В библиотеке. Завтра у меня экзамен.'], ['Madre', '¿Y cómo estás? ¿Nervioso?', 'И как ты? Волнуешься?'], ['Hijo', 'Un poco. Y estoy muy cansado.', 'Немного. И я очень устал.'], ['Madre', 'Tranquilo, eres muy inteligente. ¿A qué hora es el examen?', 'Спокойно, ты очень умный. Во сколько экзамен?'], ['Hijo', 'Es a las nueve.', 'В девять.']],
    q: [M('Где сын?', ['Дома', 'В библиотеке', 'В университете'], 1), M('Как он себя чувствует?', ['Спокоен и бодр', 'Немного нервничает и устал', 'Болен'], 1), M('Во сколько экзамен?', ['В 9', 'В 10', 'В 8'], 0)]
  },
  speak: [
    S('answer', '¿Cómo estás hoy?', 'Скажите, как вы себя чувствуете сегодня (estar + прилагательное).', 'Hoy estoy un poco cansado, pero contento.', 'estoy'),
    S('describe', 'Describe tu ciudad.', 'Опишите свой город: какой он (ser) и где находится (estar).', 'Almaty es una ciudad grande y bonita. Está en el sur de Kazajistán, cerca de las montañas.', 'es;está|esta'),
    S('reply', 'Te veo triste. ¿Qué te pasa?', 'Объясните, почему вы грустите или устали.', 'Estoy triste porque mi amigo está enfermo.', 'estoy'),
    S('build', 'es / la / fiesta / mi / en / casa', 'Составьте «Вечеринка у меня дома».', 'La fiesta es en mi casa.', 'la fiesta es;mi casa')
  ],
  ex: [
    T('Я устал.', ['estoy cansado', 'estoy cansada'], 'Состояние → estar.'),
    T('Она из Перу.', ['es de perú', 'ella es de perú', 'es de peru'], 'Происхождение → ser.'),
    X('Mi hermano es enfermo hoy.', 'Mi hermano está enfermo hoy.', 'Болезнь (временное состояние) → estar.'),
    X('Barcelona es en Cataluña.', 'Barcelona está en Cataluña.', 'Местонахождение → estar.')
  ]
});

LS({
  id: 'a1-10', lv: 1, mod: 'Покупки и еда', icon: '🍽️', title: 'En el restaurante — В кафе',
  goal: 'Заказывать еду и задавать любые вопросы: вопросительные слова и порядок слов.',
  vocab: [
    ['la carta / el menú del día', 'меню / комплексный обед', 'ла кАрта / эль менУ дэль дИа', '¿Nos trae la carta, por favor?', 'Принесите нам меню, пожалуйста.', '📜'],
    ['de primero / de segundo', 'на первое / на второе', 'де примЕро / де сегУндо', 'De primero, una ensalada.', 'На первое — салат.', '🥗'],
    ['el postre', 'десерт', 'эль пОстре', 'De postre, flan.', 'На десерт — флан.', '🍮'],
    ['la cuenta', 'счёт', 'ла куЭнта', 'La cuenta, por favor.', 'Счёт, пожалуйста.', '🧾'],
    ['tomar', 'брать, пить, есть', 'томАр', '¿Qué vas a tomar?', 'Что будешь заказывать?', '🥤'],
    ['pedir', 'заказывать, просить', 'педИр', 'Pido una tortilla.', 'Я закажу тортилью.', '🙋'],
    ['quería / me pone…', 'я бы хотел / дайте мне…', 'кЕрИа / ме пОне', 'Quería un café con leche.', 'Я бы хотел кофе с молоком.', '☕'],
    ['el pescado / la carne', 'рыба / мясо', 'эль пескАдо / ла кАрне', 'No como carne, solo pescado.', 'Я не ем мясо, только рыбу.', '🐟'],
    ['el pollo', 'курица', 'эль пОйо', 'Pollo asado con patatas.', 'Жареная курица с картошкой.', '🍗'],
    ['las verduras', 'овощи', 'лас бердУрас', '¿El plato lleva verduras?', 'В блюде есть овощи?', '🥦'],
    ['el pan', 'хлеб', 'эль пан', '¿Nos trae más pan?', 'Принесёте нам ещё хлеба?', '🥖'],
    ['la tapa / la ración', 'закуска / порция', 'ла тАпа / ла раθьОн', 'Una ración de calamares.', 'Порцию кальмаров.', '🍤'],
    ['¿cuál?', 'какой (из нескольких)?', 'куАль', '¿Cuál es el plato del día?', 'Какое блюдо дня?', '🤔'],
    ['¿por qué? / porque', 'почему? / потому что', 'пор кЕ / пОрке', '¿Por qué no comes? —Porque no tengo hambre.', '— Почему не ешь? — Потому что не голоден.', '❔'],
    ['¿para llevar?', 'с собой?', 'пАра йебАр', '¿Es para llevar o para tomar aquí?', 'С собой или здесь?', '🥡']
  ],
  gr: [{
    id: 'g-questions', title: 'Вопросительные предложения',
    rule: '<p><b>1. Вопрос «да/нет».</b> Порядок слов можно не менять — работает интонация: <i>¿Tienes hambre?</i> Подлежащее часто ставится после глагола: <i>¿Habla usted inglés?</i></p><p><b>2. Вопрос с вопросительным словом:</b> вопросительное слово + <b>глагол</b> + (подлежащее): <i>¿Dónde vive tu hermano?</i> (а не «¿Dónde tu hermano vive?»).</p><p><b>3. С предлогом</b> — предлог ставится <b>в начало</b>: <i>¿<b>De</b> dónde eres? ¿<b>Con</b> quién vives? ¿<b>A</b> qué hora…? ¿<b>Para</b> qué…?</i> (Нельзя оставлять предлог в конце, как в английском.)</p><p><b>4. ¿Qué? vs ¿Cuál?</b> <i>¿Qué?</i> + существительное: <i>¿Qué vino quieres?</i>; <i>¿Cuál?</i> — выбор из известных вариантов, перед глаголом ser: <i>¿Cuál es tu número?</i> (не «¿Qué es tu número?»).</p><p><b>5. ¿Cuánto?</b> согласуется: cuánto dinero, cuánta agua, cuántos años, cuántas personas.</p><p><b>6. ¿Por qué?</b> (почему?) — раздельно с ударением; <b>porque</b> (потому что) — слитно без ударения.</p>',
    struct: '(Предлог) + вопросительное слово + глагол + подлежащее + …? → ¿Con quién vive tu hermana?',
    tbl: { h: ['Вопрос', 'Значение', 'Пример'], r: [['¿Qué…?', 'что, какой', '¿Qué quieres tomar?'], ['¿Cuál / cuáles?', 'какой (из)', '¿Cuál prefieres?'], ['¿Quién / quiénes?', 'кто', '¿Quiénes son ellos?'], ['¿Dónde / adónde / de dónde?', 'где / куда / откуда', '¿Adónde vas?'], ['¿Cuándo?', 'когда', '¿Cuándo llegas?'], ['¿Cuánto/a/os/as?', 'сколько', '¿Cuántas personas sois?'], ['¿Cómo?', 'как', '¿Cómo se dice…?'], ['¿Por qué?', 'почему', '¿Por qué estudias español?']] },
    ex: [['¿Qué van a tomar?', 'Что будете заказывать?'], ['¿Cuál es el plato del día?', 'Какое сегодня блюдо дня?'], ['¿Con quién vives?', 'С кем ты живёшь?'], ['¿Cuántas personas sois?', 'Сколько вас человек?'], ['¿Adónde vamos después?', 'Куда мы пойдём потом?'], ['¿Lleva gluten este plato?', 'В этом блюде есть глютен?'], ['¿Por qué no pedimos pescado?', 'Почему бы нам не заказать рыбу?']],
    err: [['¿Qué es tu nombre?', '¿Cuál es tu nombre?', 'Перед ser при выборе/запросе данных — cuál.'], ['¿Quién vives con?', '¿Con quién vives?', 'Предлог — в начале вопроса.'], ['¿Dónde tu hermano vive?', '¿Dónde vive tu hermano?', 'После вопросительного слова сразу идёт глагол.'], ['¿Porque no vienes?', '¿Por qué no vienes?', 'В вопросе — раздельно с ударением.'], ['¿Cuántos personas?', '¿Cuántas personas?', 'cuánto согласуется с родом.']],
    drill: [
      F('¿___ es tu número de teléfono?', ['cuál', 'cual'], 'Перед es для данных — cuál.', ['qué', 'cuál']),
      F('¿___ quién vives? (с кем)', 'con', 'Предлог в начале.'),
      F('¿___ personas hay en tu familia?', ['cuántas', 'cuantas'], 'personas — ж. р. мн. ч.'),
      F('¿___ vas? —Al cine. (куда)', ['adónde', 'adonde', 'a dónde'], 'Направление — adónde.'),
      F('¿___ dónde eres?', 'de', '¿De dónde? — откуда.'),
      M('Правильный порядок:', ['¿Dónde tu padre trabaja?', '¿Dónde trabaja tu padre?'], 1),
      F('—¿Por qué estudias español? —___ quiero vivir en España.', 'porque', 'Ответ — porque (слитно).')
    ]
  }],
  read: {
    title: 'Меню дня', img: '🍲🍷',
    text: 'Restaurante «La Abuela». Menú del día: 13,50 €. Incluye primero, segundo, postre, pan y bebida. De primero: gazpacho, ensalada mixta o sopa de pescado. De segundo: pollo asado con patatas, merluza a la plancha o paella de verduras. De postre: flan casero, fruta del tiempo o helado. Bebida: agua, vino o refresco. El café no está incluido. Horario: de 13:00 a 16:00, de lunes a viernes.',
    tr: 'Ресторан «Бабушка». Комплексный обед: 13,50 €. Включает первое, второе, десерт, хлеб и напиток. На первое: гаспачо, смешанный салат или рыбный суп. На второе: жареная курица с картошкой, хек на гриле или овощная паэлья. На десерт: домашний флан, сезонные фрукты или мороженое. Напиток: вода, вино или газировка. Кофе не включён. Часы: с 13:00 до 16:00, с понедельника по пятницу.',
    expr: [['incluye', 'включает'], ['a la plancha', 'на гриле (плите)'], ['casero', 'домашний'], ['la fruta del tiempo', 'сезонные фрукты'], ['el refresco', 'газировка']],
    q: [M('Сколько стоит меню дня?', ['13,50 €', '15,30 €', '10 €'], 0), M('Что НЕ входит в цену?', ['Хлеб', 'Кофе', 'Десерт'], 1), M('Какое второе блюдо подойдёт вегетарианцу?', ['Pollo asado', 'Merluza', 'Paella de verduras'], 2), M('Когда можно заказать меню дня?', ['Каждый день', 'Пн–пт, 13–16', 'Только по выходным'], 1)],
    find: [F('Как в тексте «домашний»? ___', 'casero'), F('Как в тексте «включает»? ___', 'incluye')]
  },
  listen: {
    title: 'Заказ в ресторане', scene: '🧑‍🍳🍽️',
    lines: [['Camarero', 'Buenas tardes. ¿Qué van a tomar?', 'Добрый день. Что будете заказывать?'], ['Clienta', 'Yo, de primero, gazpacho. Y de segundo, merluza.', 'Мне на первое гаспачо. А на второе хек.'], ['Cliente', 'Para mí, ensalada y pollo asado. ¿El pollo lleva salsa?', 'Мне салат и жареную курицу. Курица с соусом?'], ['Camarero', 'No, solo patatas. ¿Y para beber?', 'Нет, только с картошкой. А пить?'], ['Clienta', 'Agua sin gas, por favor.', 'Воду без газа, пожалуйста.'], ['Cliente', 'Y para mí, una cerveza. ¿Nos trae más pan, por favor?', 'А мне пиво. Принесёте ещё хлеба, пожалуйста?'], ['Camarero', 'Ahora mismo.', 'Сейчас же.']],
    q: [M('Что женщина заказывает на второе?', ['Курицу', 'Хек', 'Паэлью'], 1), M('Что подают с курицей?', ['Соус', 'Картошку', 'Овощи'], 1), M('Что ещё просит мужчина?', ['Меню', 'Хлеб', 'Счёт'], 1)]
  },
  speak: [
    R('В ресторане', 'Вы обедаете в ресторане. Отвечайте официанту.', [['Hola, buenas. ¿Qué va a tomar de primero?', 'de primero|quería|quiero|una|un', 'De primero, una ensalada, por favor.'], ['¿Y de segundo?', 'de segundo|pollo|pescado|carne|paella|quería|quiero', 'De segundo, pollo con patatas.'], ['¿Para beber?', 'agua|vino|cerveza|zumo|refresco|café', 'Agua sin gas, por favor.'], ['¿Algo de postre?', 'flan|helado|fruta|no|café', 'Un flan, por favor. Y la cuenta.']]),
    S('answer', 'Спросите, какое сегодня блюдо дня.', 'Используйте cuál.', '¿Cuál es el plato del día?', 'cuál|cual;plato'),
    S('answer', 'Попросите счёт.', '', 'La cuenta, por favor.', 'cuenta'),
    S('answer', 'Спросите, есть ли в блюде мясо.', 'Используйте llevar.', '¿Este plato lleva carne?', 'lleva|tiene;carne')
  ],
  ex: [
    T('С кем ты живёшь?', ['¿con quién vives?', 'con quién vives', 'con quien vives'], 'Предлог в начале.'),
    T('Какой твой адрес?', ['¿cuál es tu dirección?', 'cuál es tu dirección', 'cual es tu direccion'], 'cuál + ser.'),
    X('¿Qué es tu apellido?', '¿Cuál es tu apellido?', 'Для данных — cuál es.'),
    X('¿Dónde tu madre trabaja?', '¿Dónde trabaja tu madre?', 'Глагол сразу после вопросительного слова.')
  ]
});

LS({
  id: 'a1-11', lv: 1, mod: 'Покупки и еда', icon: '🛍️', title: 'De compras — Покупки',
  goal: 'Покупать одежду и продукты, указывать на предметы и строить отрицания.',
  vocab: [
    ['comprar', 'покупать', 'компрАр', 'Quiero comprar una camiseta.', 'Я хочу купить футболку.', '🛒'],
    ['la tienda', 'магазин', 'ла тьЕнда', 'La tienda cierra a las nueve.', 'Магазин закрывается в девять.', '🏪'],
    ['la ropa', 'одежда', 'ла рОпа (р раскатистое)', 'Necesito ropa de invierno.', 'Мне нужна зимняя одежда.', '👕'],
    ['los pantalones / la falda', 'брюки / юбка', 'панталОнес / фАльда', 'Estos pantalones son caros.', 'Эти брюки дорогие.', '👖'],
    ['los zapatos', 'туфли, обувь', 'θапАтос', '¿Tienen estos zapatos en el 42?', 'У вас есть эти туфли 42-го размера?', '👞'],
    ['la talla', 'размер (одежды)', 'ла тАйя', '¿Qué talla usa?', 'Какой у вас размер?', '📐'],
    ['probarse', 'примерять', 'пробАрсе', '¿Puedo probármelo?', 'Можно примерить?', '🪞'],
    ['caro / barato', 'дорогой / дешёвый', 'кАро / барАто', 'Es muy barato.', 'Это очень дёшево.', '💰'],
    ['este / ese / aquel', 'этот / тот / вон тот', 'Эсте / Эсе / акЕль', 'Me gusta esta camisa, no esa.', 'Мне нравится эта рубашка, а не та.', '👉'],
    ['pagar con tarjeta / en efectivo', 'платить картой / наличными', 'пагАр кон тархЕта', '¿Puedo pagar con tarjeta?', 'Можно оплатить картой?', '💳'],
    ['un kilo de / medio kilo', 'кило / полкило', 'ун кИло де', 'Un kilo de tomates, por favor.', 'Килограмм помидоров, пожалуйста.', '🍅'],
    ['nada / nadie', 'ничего / никто', 'нАда / нАдье', 'No hay nadie en la tienda.', 'В магазине никого нет.', '🫥'],
    ['nunca / tampoco', 'никогда / тоже не', 'нУнка / тампОко', 'Yo tampoco tengo dinero.', 'У меня тоже нет денег.', '🙅'],
    ['algo / alguien', 'что-то / кто-то', 'Альго / Альгьен', '¿Algo más? —No, nada más.', '— Что-нибудь ещё? — Нет, ничего.', '❓'],
    ['necesitar', 'нуждаться', 'неθеситАр', 'Necesito una bolsa.', 'Мне нужен пакет.', '🛍️']
  ],
  gr: [{
    id: 'g-negation', title: 'Отрицание: no, nada, nadie, nunca, tampoco',
    rule: '<p>Простое отрицание — <b>no</b> перед глаголом (и перед местоимениями me, te, lo…): <i>No <b>me</b> gusta. No lo sé.</i></p><p><b>Двойное отрицание</b> в испанском — норма, как в русском: <i>No veo <b>nada</b></i> — Я ничего не вижу. <i>No viene <b>nadie</b></i> — Никто не приходит.</p><p>Если отрицательное слово стоит <b>перед</b> глаголом, <b>no</b> не нужно: <i><b>Nunca</b> como carne</i> = <i>No como carne <b>nunca</b></i>. <i><b>Nadie</b> sabe</i> = <i>No sabe nadie</i>.</p><ul><li>algo ↔ <b>nada</b> (что-то / ничего)</li><li>alguien ↔ <b>nadie</b> (кто-то / никто)</li><li>siempre ↔ <b>nunca</b> (всегда / никогда)</li><li>también ↔ <b>tampoco</b> (тоже / тоже не)</li><li>alguno ↔ <b>ninguno</b> (какой-то / ни один)</li></ul><p><b>Tampoco:</b> —No me gusta. —A mí <b>tampoco</b>. (А не «a mí también no».)</p><p><b>Указательные:</b> <b>este</b> (этот, рядом со мной), <b>ese</b> (тот, рядом с тобой), <b>aquel</b> (вон тот, далеко). Формы: este/esta/estos/estas, ese/esa/esos/esas. <i>Esto / eso</i> — «это» о неизвестном предмете: <i>¿Qué es esto?</i></p>',
    struct: 'no + глагол + nada/nadie/nunca · ИЛИ nada/nadie/nunca + глагол (без no)',
    tbl: { h: ['Утвердительное', 'Отрицательное', 'Пример'], r: [['algo', 'nada', 'No compro nada.'], ['alguien', 'nadie', 'No hay nadie.'], ['siempre', 'nunca', 'Nunca pago en efectivo.'], ['también', 'tampoco', 'Yo tampoco.'], ['alguno/a', 'ninguno/a (ningún)', 'No tengo ningún problema.']] },
    ex: [['No quiero nada, gracias.', 'Я ничего не хочу, спасибо.'], ['Aquí no conozco a nadie.', 'Здесь я никого не знаю.'], ['Nunca compro ropa por internet.', 'Я никогда не покупаю одежду в интернете.'], ['—No tengo efectivo. —Yo tampoco.', '— У меня нет наличных. — У меня тоже.'], ['Nadie quiere esa camisa.', 'Никто не хочет ту рубашку.'], ['No tengo ningún problema.', 'У меня нет никаких проблем.'], ['¿Cuánto cuestan estos zapatos?', 'Сколько стоят эти туфли?']],
    err: [['Quiero nada.', 'No quiero nada.', 'Если nada после глагола, нужно no перед глаголом.'], ['Nunca no como carne.', 'Nunca como carne.', 'Если отрицание стоит перед глаголом, no не нужно.'], ['Yo también no.', 'Yo tampoco.', '«Тоже не» = tampoco.'], ['No tengo ninguno problema.', 'No tengo ningún problema.', 'ninguno → ningún перед м. р. ед. ч.'], ['Estos camisa', 'Esta camisa', 'Указательное согласуется в роде и числе.']],
    drill: [
      F('No compro ___. (ничего)', 'nada', ''),
      F('No hay ___ en casa. (никого)', 'nadie', ''),
      F('—No me gustan los zapatos. —A mí ___.', 'tampoco', '«тоже не» = tampoco.'),
      M('«Я никогда не плачу картой»:', ['Nunca no pago con tarjeta.', 'Nunca pago con tarjeta.', 'No nunca pago con tarjeta.'], 1),
      F('¿Cuánto cuesta ___ falda? (эта)', 'esta', 'falda — ж. р.'),
      F('¿Cuánto cuestan ___ pantalones? (эти)', 'estos', 'pantalones — м. р. мн. ч.'),
      M('«Никто не знает»:', ['Nadie sabe.', 'Nadie no sabe.', 'No nadie sabe.'], 0)
    ]
  }],
  read: {
    title: 'Покупки на распродаже', img: '🏷️👗',
    text: 'En enero empiezan las rebajas en España y todas las tiendas están llenas. Hoy Irene quiere comprar unos zapatos y un abrigo. En la primera tienda no hay nada en su talla. En la segunda, ve un abrigo azul precioso, pero es muy caro: ¡doscientos euros! «No necesito un abrigo tan caro», piensa. Al final compra unos zapatos negros por treinta euros y una bufanda de regalo para su madre. Paga con tarjeta. Irene está contenta, pero no tiene abrigo.',
    tr: 'В январе в Испании начинаются распродажи, и все магазины полны. Сегодня Ирене хочет купить туфли и пальто. В первом магазине нет ничего её размера. Во втором она видит чудесное синее пальто, но оно очень дорогое: двести евро! «Мне не нужно такое дорогое пальто», — думает она. В итоге она покупает чёрные туфли за тридцать евро и шарф в подарок маме. Платит картой. Ирене довольна, но пальто у неё нет.',
    expr: [['las rebajas', 'распродажи'], ['lleno/a', 'полный, переполненный'], ['tan caro', 'такой дорогой'], ['al final', 'в итоге'], ['de regalo', 'в подарок'], ['la bufanda', 'шарф']],
    q: [M('Когда начинаются распродажи в Испании?', ['В декабре', 'В январе', 'В марте'], 1), M('Почему Ирене не покупает пальто?', ['Нет размера', 'Слишком дорогое', 'Не нравится цвет'], 1), M('Что она покупает маме?', ['Шарф', 'Туфли', 'Пальто'], 0), M('Как она платит?', ['Наличными', 'Картой'], 1)],
    find: [F('Как в тексте «распродажи»? las ___', 'rebajas'), F('Как в тексте «в итоге»? al ___', 'final')]
  },
  listen: {
    title: 'В магазине одежды', scene: '👕🪞',
    lines: [['Dependienta', 'Hola, ¿puedo ayudarle?', 'Здравствуйте, вам помочь?'], ['Cliente', 'Sí, busco una camisa blanca.', 'Да, я ищу белую рубашку.'], ['Dependienta', '¿Qué talla usa?', 'Какой у вас размер?'], ['Cliente', 'La M. ¿Puedo probarme esta?', 'M. Можно примерить эту?'], ['Dependienta', 'Claro, los probadores están al fondo.', 'Конечно, примерочные в глубине зала.'], ['Cliente', 'Me queda bien. ¿Cuánto cuesta?', 'Сидит хорошо. Сколько стоит?'], ['Dependienta', 'Veinticinco euros. ¿Algo más?', 'Двадцать пять евро. Что-нибудь ещё?'], ['Cliente', 'No, nada más, gracias.', 'Нет, больше ничего, спасибо.']],
    q: [M('Что ищет покупатель?', ['Белую рубашку', 'Синюю футболку', 'Брюки'], 0), M('Какой размер?', ['S', 'M', 'L'], 1), M('Сколько стоит?', ['15 €', '25 €', '35 €'], 1)]
  },
  speak: [
    R('В магазине одежды', 'Купите свитер в магазине.', [['Hola, ¿qué busca?', 'busco|quiero|quería|necesito', 'Busco un jersey negro.'], ['¿Qué talla usa?', 'talla|la|uso|m|l|s', 'La talla L.'], ['Aquí tiene. ¿Quiere probárselo?', 'sí|si|claro|vale', 'Sí, gracias. ¿Dónde están los probadores?'], ['Son cuarenta euros. ¿Cómo va a pagar?', 'tarjeta|efectivo', 'Con tarjeta, por favor.']]),
    S('reply', 'No me gusta este color.', 'Скажите, что вам тоже не нравится.', 'A mí tampoco.', 'tampoco'),
    S('answer', '¿Qué compras normalmente en el supermercado?', 'Перечислите 3–4 продукта.', 'Normalmente compro pan, leche, fruta y pollo.', 'compro'),
    S('answer', 'Скажите, что вы никогда не покупаете одежду в интернете.', '', 'Nunca compro ropa por internet.', 'nunca;compro')
  ],
  ex: [
    T('Я ничего не понимаю.', ['no entiendo nada', 'no comprendo nada'], 'Двойное отрицание.'),
    T('Сколько стоят эти туфли?', ['¿cuánto cuestan estos zapatos?', 'cuánto cuestan estos zapatos', 'cuanto cuestan estos zapatos'], ''),
    X('Nadie no viene.', 'Nadie viene.', 'Отрицание перед глаголом — без no.'),
    X('Yo también no tengo tarjeta.', 'Yo tampoco tengo tarjeta.', 'тоже не = tampoco.')
  ]
});

LS({
  id: 'a1-12', lv: 1, mod: 'Свободное время', icon: '🎨', title: 'Hobbies y tiempo — Хобби и погода',
  goal: 'Говорить о том, что нравится, о хобби и погоде: gustar, encantar, hace calor.',
  vocab: [
    ['me gusta / me gustan', 'мне нравится / нравятся', 'ме гУста / ме гУстан', 'Me gusta leer. Me gustan los perros.', 'Я люблю читать. Мне нравятся собаки.', '❤️'],
    ['me encanta', 'обожаю', 'ме энкАнта', 'Me encanta viajar.', 'Я обожаю путешествовать.', '😍'],
    ['jugar al fútbol / tenis', 'играть в футбол / теннис', 'хугАр аль фУтболь', 'Los niños juegan al fútbol.', 'Дети играют в футбол.', '⚽'],
    ['tocar la guitarra / el piano', 'играть на гитаре / пианино', 'токАр', 'Toco el piano desde niño.', 'Играю на пианино с детства.', '🎹'],
    ['nadar', 'плавать', 'надАр', 'Nado dos veces a la semana.', 'Я плаваю два раза в неделю.', '🏊'],
    ['bailar', 'танцевать', 'байлАр', '¿Te gusta bailar salsa?', 'Ты любишь танцевать сальсу?', '💃'],
    ['cocinar', 'готовить', 'коθинАр', 'Mi padre cocina muy bien.', 'Мой отец отлично готовит.', '👨‍🍳'],
    ['viajar', 'путешествовать', 'бьяхАр', 'Quiero viajar a México.', 'Я хочу поехать в Мексику.', '🧳'],
    ['hacer deporte', 'заниматься спортом', 'аθЕр депОрте', 'Hago deporte por las mañanas.', 'Я занимаюсь спортом по утрам.', '🏃'],
    ['hace calor / frío', 'жарко / холодно', 'Аθе калОр / фрИо', 'En verano hace mucho calor.', 'Летом очень жарко.', '🌡️'],
    ['hace sol / viento', 'солнечно / ветрено', 'Аθе соль / бьЕнто', 'Hoy hace sol.', 'Сегодня солнечно.', '☀️'],
    ['llueve / nieva', 'идёт дождь / снег', 'йуЭбе / ньЕба', 'En Londres llueve mucho.', 'В Лондоне часто идёт дождь.', '🌧️'],
    ['está nublado', 'облачно', 'эстА ноблАдо', 'Hoy está nublado.', 'Сегодня облачно.', '☁️'],
    ['la primavera / el verano', 'весна / лето', 'примабЕра / берАно', 'En primavera hay muchas flores.', 'Весной много цветов.', '🌸'],
    ['el otoño / el invierno', 'осень / зима', 'отОньо / инбьЕрно', 'En invierno nieva en Almaty.', 'Зимой в Алматы идёт снег.', '❄️']
  ],
  gr: [{
    id: 'g-gustar', title: 'Gustar и encantar; погода',
    rule: '<p><b>Gustar</b> работает как русское «нравиться»: то, что нравится, — подлежащее, а человек — в дательном падеже (<b>мне, тебе…</b>).</p><ul><li><b>me / te / le / nos / os / les</b> + <b>gusta</b> + ед. ч. или глагол: <i>Me gusta el café. Me gusta nadar.</i></li><li><b>gustan</b> + мн. ч.: <i>Me gustan los gatos.</i></li></ul><p>Для акцента или ясности добавляют <b>a mí, a ti, a él, a Ana…</b>: <i>A mí me gusta, pero a él no.</i> Это не заменяет me/le — оба элемента вместе!</p><p>Реакции: <i>—Me gusta. —A mí también.</i> / <i>—No me gusta. —A mí tampoco.</i> / <i>—A mí no.</i> / <i>—A mí sí.</i></p><p>Так же работают: <b>encantar</b> (обожать — без muy!), <b>interesar</b>, <b>doler</b> (болеть): <i>Me duele la cabeza.</i></p><p><b>Погода:</b> <b>hace</b> + сущ.: hace calor, hace frío, hace sol, hace viento, hace buen/mal tiempo. Глаголы: <b>llueve, nieva</b>. <b>Está</b> + прил.: está nublado. <b>Hay</b> + сущ.: hay niebla, hay tormenta.</p>',
    struct: '(A mí) + me + gusta + ед. ч. / инфинитив · (A mí) + me + gustan + мн. ч.',
    tbl: { h: ['Кому', 'Местоимение', 'Пример'], r: [['a mí', 'me', 'Me gusta el cine.'], ['a ti', 'te', '¿Te gustan las series?'], ['a él / ella / usted', 'le', 'Le encanta bailar.'], ['a nosotros', 'nos', 'Nos gusta viajar.'], ['a vosotros', 'os', '¿Os gusta la paella?'], ['a ellos / ustedes', 'les', 'Les gustan los animales.']] },
    ex: [['Me gusta mucho el cine español.', 'Мне очень нравится испанское кино.'], ['¿Te gustan las películas de terror?', 'Тебе нравятся фильмы ужасов?'], ['A mi hermano le encanta el fútbol.', 'Мой брат обожает футбол.'], ['Nos gusta pasear por la playa.', 'Нам нравится гулять по пляжу.'], ['—No me gusta el frío. —A mí tampoco.', '— Я не люблю холод. — Я тоже.'], ['En verano hace calor y en invierno nieva.', 'Летом жарко, а зимой идёт снег.'], ['Hoy hace mal tiempo: llueve y hace viento.', 'Сегодня плохая погода: дождь и ветер.']],
    err: [['Yo gusto el café.', 'Me gusta el café.', 'Gustar строится как «мне нравится».'], ['Me gusta los perros.', 'Me gustan los perros.', 'Мн. ч. → gustan.'], ['Me encanta mucho.', 'Me encanta.', 'Encantar уже означает «очень нравится».'], ['A mí gusta bailar.', 'A mí me gusta bailar.', 'a mí не заменяет me.'], ['Es frío hoy.', 'Hace frío hoy.', 'Погода — hace.']],
    drill: [
      F('Me ___ los gatos. (gustar)', 'gustan', 'Мн. ч. → gustan.', ['gusta', 'gustan']),
      F('A mi madre ___ gusta cocinar.', 'le', 'a ella → le.'),
      F('¿A ti ___ gusta el fútbol?', 'te', 'a ti → te.'),
      F('Nos ___ viajar. (encantar)', 'encanta', 'Инфинитив → ед. ч.'),
      F('—No me gusta el invierno. —A mí ___.', 'tampoco', ''),
      F('En agosto ___ mucho calor.', 'hace', 'Погода — hace.', ['hace', 'es', 'está']),
      F('Hoy ___ nublado.', ['está', 'esta'], 'está nublado.', ['hace', 'está', 'hay']),
      M('«Мы любим танцевать»:', ['Nosotros gustamos bailar.', 'Nos gusta bailar.', 'Nos gustan bailar.'], 1)
    ]
  }],
  read: {
    title: 'Анкета на сайте знакомств по интересам', img: '🎸🌦️',
    text: 'Hola, soy Mateo, tengo 31 años y vivo en Bilbao. En mi tiempo libre me encanta hacer senderismo en la montaña, pero aquí llueve mucho, así que a veces me quedo en casa. Entonces toco la guitarra o cocino para mis amigos. Me gustan mucho las películas de ciencia ficción, pero no me gustan nada las comedias románticas. Mi estación favorita es el otoño, porque no hace ni frío ni calor. Busco gente para jugar al pádel los domingos. ¿A ti también te gusta el deporte?',
    tr: 'Привет, я Матео, мне 31 год, живу в Бильбао. В свободное время обожаю ходить в походы в горы, но здесь часто идёт дождь, поэтому иногда остаюсь дома. Тогда играю на гитаре или готовлю для друзей. Очень люблю научную фантастику, но совсем не люблю романтические комедии. Моё любимое время года — осень, потому что не холодно и не жарко. Ищу людей для игры в падел по воскресеньям. Тебе тоже нравится спорт?',
    expr: [['el tiempo libre', 'свободное время'], ['hacer senderismo', 'ходить в походы'], ['así que', 'так что, поэтому'], ['me quedo en casa', 'остаюсь дома'], ['ni … ni …', 'ни … ни …'], ['no me gustan nada', 'совсем не нравятся']],
    q: [M('Что Матео обожает?', ['Походы в горы', 'Комедии', 'Танцы'], 0), M('Почему он иногда остаётся дома?', ['Жарко', 'Часто идёт дождь', 'Устаёт'], 1), M('Какое время года он любит?', ['Лето', 'Зиму', 'Осень'], 2), M('Что он ищет?', ['Девушку', 'Партнёров по паделу', 'Работу'], 1)],
    find: [F('Как в тексте «свободное время»? el tiempo ___', 'libre'), F('Как в тексте «так что»? así ___', 'que')]
  },
  listen: {
    title: 'Прогноз погоды', scene: '📺🌤️',
    lines: [['Presentadora', 'Buenas noches. Mañana, en el norte de España, va a llover mucho.', 'Добрый вечер. Завтра на севере Испании будет сильный дождь.'], ['Presentadora', 'En Madrid hace sol, pero hace frío: solo ocho grados.', 'В Мадриде солнечно, но холодно: всего восемь градусов.'], ['Presentadora', 'En el sur, en Sevilla y Málaga, hace buen tiempo: veinte grados.', 'На юге, в Севилье и Малаге, хорошая погода: двадцать градусов.'], ['Presentadora', 'Y en los Pirineos nieva. ¡Buen fin de semana para esquiar!', 'А в Пиренеях идёт снег. Отличные выходные для лыж!']],
    q: [M('Какая погода на севере?', ['Солнечно', 'Дождь', 'Снег'], 1), M('Сколько градусов в Мадриде?', ['8', '18', '20'], 0), M('Где идёт снег?', ['В Севилье', 'В Пиренеях', 'В Мадриде'], 1)]
  },
  speak: [
    S('answer', '¿Qué te gusta hacer en tu tiempo libre?', 'Расскажите о 2–3 хобби (me gusta / me encanta).', 'Me encanta leer y me gusta mucho nadar. También toco la guitarra.', 'me gusta|me encanta'),
    S('answer', '¿Qué tiempo hace hoy en tu ciudad?', 'Опишите погоду сегодня.', 'Hoy hace frío y está nublado.', 'hace|llueve|nieva|está|esta'),
    S('reply', 'Me encanta el fútbol. ¿Y a ti?', 'Отреагируйте: a mí también / a mí no + что нравится вам.', 'A mí no, prefiero el baloncesto.', 'a mí|a mi'),
    S('describe', '¿Cuál es tu estación favorita y por qué?', 'Назовите любимое время года и объясните (porque + погода).', 'Mi estación favorita es el verano porque hace calor y puedo nadar.', 'favorita|me gusta;porque'),
    S('build', 'gustan / me / las / películas / no / de terror', 'Составьте «Мне не нравятся фильмы ужасов».', 'No me gustan las películas de terror.', 'no me gustan;películas|peliculas')
  ],
  ex: [
    T('Мне нравятся собаки.', ['me gustan los perros'], 'Мн. ч. → gustan.'),
    T('Сегодня жарко.', ['hoy hace calor', 'hace calor hoy'], 'Погода — hace.'),
    X('Yo gusto la música.', 'Me gusta la música.', 'Конструкция «мне нравится».'),
    X('A ella le gusta los animales.', 'A ella le gustan los animales.', 'Мн. ч. → gustan.')
  ]
});
