/* ===================== LEVEL 1 · A1 (часть 1) ===================== */
LS({
  id: 'a1-1', lv: 1, mod: 'Знакомство', icon: '🙋', title: '¿Quién eres? — Кто ты?',
  goal: 'Представиться и рассказать о других людях с помощью глагола ser.',
  vocab: [
    ['yo', 'я', 'йо', 'Yo soy Marta.', 'Я — Марта.', '🙋'],
    ['tú', 'ты', 'ту', '¿Tú eres Pedro?', 'Ты Педро?', '👉'],
    ['él / ella', 'он / она', 'эль / Эйя', 'Él es médico y ella es abogada.', 'Он врач, а она юрист.', '👫'],
    ['usted', 'Вы (вежливо)', 'устЕд', '¿Usted es el señor Gómez?', 'Вы сеньор Гомес?', '🎩'],
    ['nosotros / nosotras', 'мы', 'носОтрос', 'Nosotros somos amigos.', 'Мы друзья.', '👨‍👩‍👦'],
    ['vosotros / vosotras', 'вы (неформально, Испания)', 'босОтрос', '¿Vosotros sois de aquí?', 'Вы отсюда?', '👥'],
    ['ellos / ellas', 'они', 'Эйос / Эйас', 'Ellos son mis padres.', 'Это мои родители.', '👪'],
    ['ser', 'быть (кем-то, каким-то)', 'сер', 'Quiero ser profesor.', 'Я хочу быть учителем.', '🧬'],
    ['el nombre', 'имя', 'эль нОмбре', '¿Cuál es tu nombre?', 'Как твоё имя?', '🪪'],
    ['el apellido', 'фамилия', 'эль апейИдо', 'Mi apellido es Petrov.', 'Моя фамилия Петров.', '📇'],
    ['el señor / la señora', 'господин / госпожа', 'сеньОр / сеньОра', 'La señora García es mi jefa.', 'Сеньора Гарсия — моя начальница.', '👔'],
    ['el compañero', 'коллега, одноклассник', 'компаньЕро', 'Es mi compañero de trabajo.', 'Это мой коллега по работе.', '🧑‍💼'],
    ['este / esta es…', 'это (о человеке)…', 'Эсте / Эста эс', 'Esta es mi amiga Laura.', 'Это моя подруга Лаура.', '👈'],
    ['mucho gusto', 'очень приятно', 'мУчо гУсто', 'Mucho gusto, Laura.', 'Очень приятно, Лаура.', '🤝']
  ],
  gr: [{
    id: 'g-pronouns', title: 'Личные местоимения',
    rule: '<p>Личные местоимения в испанском:</p><ul><li><b>yo</b> — я, <b>tú</b> — ты, <b>él / ella / usted</b> — он / она / Вы</li><li><b>nosotros / nosotras</b> — мы (nosotras — только женщины)</li><li><b>vosotros / vosotras</b> — вы (неформально, только Испания)</li><li><b>ellos / ellas / ustedes</b> — они / они (только женщины) / Вы (мн. ч.)</li></ul><p>Если в группе есть хотя бы один мужчина — используется мужская форма: <i>nosotros</i>, <i>ellos</i>.</p><p>Обратите внимание: <b>tú</b> (ты) — со знаком ударения, <b>tu</b> (твой) — без. <b>Él</b> (он) — со знаком, <b>el</b> (артикль) — без.</p><p>Обычно местоимение опускается, если и так понятно, кто действует: <i>Soy médico</i> (= Yo soy médico).</p>',
    struct: 'Местоимение (часто опускается) + глагол: (Nosotros) somos amigos.',
    tbl: { h: ['Лицо', 'Ед. число', 'Мн. число'], r: [['1-е', 'yo — я', 'nosotros/as — мы'], ['2-е', 'tú — ты', 'vosotros/as — вы (Испания)'], ['3-е', 'él, ella — он, она', 'ellos, ellas — они'], ['вежливое', 'usted — Вы', 'ustedes — Вы (мн.)']] },
    ex: [['Yo soy Ana y él es Marco.', 'Я — Ана, а он — Марко.'], ['Ella es mi hermana.', 'Она — моя сестра.'], ['Nosotras somos estudiantes.', 'Мы (девушки) студентки.'], ['Ellos son de Chile.', 'Они из Чили.'], ['¿Ustedes son turistas?', 'Вы туристы?'], ['Tú eres muy simpático.', 'Ты очень симпатичный.']],
    err: [['Tu eres Pedro.', 'Tú eres Pedro.', 'Местоимение «ты» пишется со знаком: tú.'], ['Ellas son Juan y María.', 'Ellos son Juan y María.', 'В смешанной группе — мужская форма ellos.'], ['Yo soy, yo vivo, yo hablo… (в каждом предложении)', 'Soy…, vivo…, hablo…', 'Местоимение yo постоянно повторять неестественно.']],
    drill: [
      M('Хуан и Мария — это…', ['ellos', 'ellas'], 0, 'Смешанная группа → ellos.'),
      M('«Вы» вежливо к одному человеку:', ['vosotros', 'usted', 'tú'], 1),
      M('Лаура и Сара — это…', ['ellos', 'ellas'], 1, 'Только женщины → ellas.'),
      F('___ somos amigos. (мы)', 'nosotros', 'nosotros — мы.'),
      M('Где «ты»?', ['tu', 'tú'], 1, 'tú — ты; tu — твой.')
    ]
  }, {
    id: 'g-ser', title: 'Глагол SER — быть',
    rule: '<p><b>Ser</b> — один из главных глаголов. Он неправильный, формы нужно выучить. Используем ser, чтобы сказать:</p><ul><li><b>кто</b> человек: <i>Soy Maksat.</i></li><li><b>откуда</b>: <i>Soy de Kazajistán.</i></li><li><b>профессию</b>: <i>Es médica.</i></li><li><b>национальность</b>: <i>Somos rusos.</i></li><li><b>характер и постоянные качества</b>: <i>Eres simpático.</i></li></ul><p>В русском «быть» в настоящем времени пропадает («Я — врач»), а в испанском глагол <b>обязателен</b>: <i>Yo <b>soy</b> médico.</i></p>',
    struct: 'Подлежащее + ser + существительное / прилагательное / de + место',
    conj: [C('ser', 'быть', ['soy', 'eres', 'es', 'somos', 'sois', 'son'])],
    ex: [['Soy de Kazajistán.', 'Я из Казахстана.'], ['¿Eres estudiante?', 'Ты студент?'], ['Ella es profesora de inglés.', 'Она преподаватель английского.'], ['Somos compañeros de trabajo.', 'Мы коллеги по работе.'], ['¿De dónde sois?', 'Откуда вы?'], ['Mis padres son muy simpáticos.', 'Мои родители очень приятные.'], ['¿Quién es usted?', 'Кто Вы?']],
    err: [['Yo médico.', 'Yo soy médico.', 'Глагол ser нельзя пропускать.'], ['Yo es de Rusia.', 'Yo soy de Rusia.', 'С yo — форма soy.'], ['Ellos es amigos.', 'Ellos son amigos.', 'С ellos — форма son.'], ['Soy en Madrid (= я в Мадриде).', 'Estoy en Madrid.', 'Для местонахождения нужен estar (урок 9).']],
    drill: [
      F('Yo ___ de Rusia.', 'soy', 'yo → soy.', ['soy', 'es', 'eres']),
      F('Tú ___ muy simpático.', 'eres', 'tú → eres.'),
      F('Nosotros ___ estudiantes.', 'somos', 'nosotros → somos.'),
      F('¿De dónde ___ vosotros?', 'sois', 'vosotros → sois.'),
      F('Ellas ___ médicas.', 'son', 'ellas → son.'),
      F('Usted ___ el señor López, ¿verdad?', 'es', 'usted → 3-е лицо: es.'),
      M('«Мы из Испании»:', ['Somos de España.', 'Estamos de España.', 'Son de España.'], 0, 'Происхождение — ser de.')
    ]
  }],
  read: {
    title: 'Новые коллеги', img: '🏢🤝',
    text: 'Hola, me llamo Laura y soy de Valencia. Soy diseñadora y trabajo en una empresa en Madrid. Esta es mi compañera Ingrid. Ella no es española, es alemana, de Berlín. Ingrid es programadora. Y este es Tomás. Él es mexicano, de Guadalajara. Tomás es el jefe. Nosotros somos un equipo internacional y somos buenos amigos.',
    tr: 'Привет, меня зовут Лаура, я из Валенсии. Я дизайнер и работаю в компании в Мадриде. Это моя коллега Ингрид. Она не испанка, она немка, из Берлина. Ингрид — программист. А это Томас. Он мексиканец, из Гвадалахары. Томас — начальник. Мы международная команда и хорошие друзья.',
    expr: [['trabajo en', 'я работаю в'], ['la empresa', 'компания'], ['el jefe', 'начальник'], ['el equipo', 'команда'], ['no es…, es…', 'она не…, она…']],
    q: [M('Откуда Лаура?', ['Из Мадрида', 'Из Валенсии', 'Из Берлина'], 1), M('Какой национальности Ингрид?', ['Испанка', 'Немка', 'Мексиканка'], 1), M('Кто начальник?', ['Laura', 'Ingrid', 'Tomás'], 2), M('Кем работает Ингрид?', ['Программистом', 'Дизайнером', 'Учителем'], 0)],
    find: [F('Найдите: «Он мексиканец» = Él es ___', 'mexicano'), F('Найдите: «команда» = el ___', 'equipo')]
  },
  listen: {
    title: 'На вечеринке', scene: '🎉🥂',
    lines: [['Marcos', 'Hola, soy Marcos. ¿Cómo te llamas?', 'Привет, я Маркос. Как тебя зовут?'], ['Irina', 'Me llamo Irina. Mucho gusto.', 'Меня зовут Ирина. Очень приятно.'], ['Marcos', 'Igualmente. ¿Eres rusa?', 'Взаимно. Ты русская?'], ['Irina', 'Sí, soy de Moscú. ¿Y tú, de dónde eres?', 'Да, я из Москвы. А ты откуда?'], ['Marcos', 'Soy argentino, de Buenos Aires. Y esta es mi novia, Carla. Es italiana.', 'Я аргентинец, из Буэнос-Айреса. А это моя девушка Карла. Она итальянка.'], ['Carla', '¡Hola, Irina! Encantada.', 'Привет, Ирина! Очень приятно.']],
    q: [M('Откуда Ирина?', ['Из Москвы', 'Из Буэнос-Айреса', 'Из Рима'], 0), M('Национальность Маркоса:', ['Испанец', 'Аргентинец', 'Итальянец'], 1), M('Кто такая Карла?', ['Сестра Маркоса', 'Девушка Маркоса', 'Коллега Ирины'], 1)]
  },
  speak: [
    S('answer', '¿De dónde eres?', 'Скажите, откуда вы.', 'Soy de Kazajistán.', 'soy de'),
    S('answer', '¿Cuál es tu profesión?', 'Назовите свою профессию.', ['Soy ingeniero.', 'Soy estudiante.'], 'soy'),
    S('describe', 'Presenta a un amigo.', 'Представьте друга: имя, откуда, профессия (3 предложения).', 'Este es mi amigo Arman. Es de Astaná. Es programador.', 'este es|esta es|se llama;es de;es'),
    S('build', 'somos / nosotros / amigos / buenos', 'Составьте «Мы хорошие друзья».', 'Nosotros somos buenos amigos.', 'somos;buenos amigos'),
    R('Знакомство на вечеринке', 'Поговорите с Хулией на вечеринке.', [['¡Hola! Soy Julia. ¿Y tú?', 'soy|me llamo', 'Hola, Julia. Soy Maksat.'], ['¿De dónde eres?', 'soy de', 'Soy de Kazajistán. ¿Y tú?'], ['Yo soy de Sevilla. ¿Eres estudiante?', 'soy|no', 'No, soy ingeniero.']])
  ],
  ex: [
    T('Они мои друзья.', ['son mis amigos', 'ellos son mis amigos'], 'ellos → son.'),
    T('Ты из Мадрида?', ['¿eres de madrid?', 'tú eres de madrid', 'eres de madrid'], 'tú → eres.'),
    X('Nosotros sois de Rusia.', 'Nosotros somos de Rusia.', 'nosotros → somos.'),
    X('Ella médica.', 'Ella es médica.', 'В испанском глагол ser обязателен.')
  ]
});

LS({
  id: 'a1-2', lv: 1, mod: 'Знакомство', icon: '🌍', title: 'Страны, профессии и вещи',
  goal: 'Понять род и число существительных и правильно ставить артикли.',
  vocab: [
    ['el libro', 'книга', 'эль лИбро', 'El libro es interesante.', 'Книга интересная.', '📕'],
    ['la mesa', 'стол', 'ла мЕса', 'Las llaves están en la mesa.', 'Ключи на столе.', '🪑'],
    ['el móvil', 'мобильный телефон', 'эль мОбиль', 'Mi móvil es nuevo.', 'Мой телефон новый.', '📱'],
    ['la ciudad', 'город', 'ла θьюдАд', 'Madrid es una ciudad grande.', 'Мадрид — большой город.', '🏙️'],
    ['el país', 'страна', 'эль паИс', 'España es un país bonito.', 'Испания — красивая страна.', '🗺️'],
    ['el idioma', 'язык (иностранный)', 'эль идьОма', 'El español es un idioma bonito.', 'Испанский — красивый язык.', '🗣️'],
    ['el trabajo', 'работа', 'эль трабАхо', 'Mi trabajo es interesante.', 'Моя работа интересная.', '💼'],
    ['el médico / la médica', 'врач', 'мЕдико', 'La médica es muy amable.', 'Врач очень любезная.', '🩺'],
    ['el profesor / la profesora', 'учитель', 'професОр', 'Los profesores son jóvenes.', 'Учителя молодые.', '👩‍🏫'],
    ['el camarero / la camarera', 'официант(ка)', 'камарЕро', 'El camarero es muy rápido.', 'Официант очень быстрый.', '🤵'],
    ['el ingeniero', 'инженер', 'инхеньЕро', 'Mi padre es ingeniero.', 'Мой отец инженер.', '👷'],
    ['el día', 'день', 'эль дИа', 'Hoy es un día bonito.', 'Сегодня прекрасный день.', '🌞'],
    ['la mano', 'рука (кисть)', 'ла мАно', 'Tengo las manos frías.', 'У меня холодные руки.', '✋'],
    ['la foto', 'фотография', 'ла фОто', 'Es una foto de mi familia.', 'Это фото моей семьи.', '📷']
  ],
  gr: [{
    id: 'g-gender', title: 'Род и число существительных',
    rule: '<p>В испанском <b>два рода</b>: мужской и женский (среднего нет).</p><ul><li>Обычно <b>-o</b> → мужской: el libro, el chico; <b>-a</b> → женский: la mesa, la chica.</li><li>Женский род: слова на <b>-ción, -sión, -dad, -tad</b>: la canción, la ciudad.</li><li>Мужской род: многие слова на <b>-ma</b> (греческие): el problema, el idioma, el tema, el programa.</li><li>Исключения: <b>el día, el mapa</b> (м. р.), <b>la mano, la foto, la radio, la moto</b> (ж. р.).</li><li>Профессии: el profesor → la profesora; el estudiante → la estudiante.</li></ul><p><b>Множественное число:</b> на гласную → <b>+s</b> (libro → libros); на согласную → <b>+es</b> (ciudad → ciudades); -z → <b>-ces</b> (lápiz → lápices).</p><p>Род испанского слова часто <b>не совпадает</b> с русским: <i>la mesa</i> (стол — ж. р.), <i>el coche</i> (машина — м. р.).</p>',
    struct: 'ед. ч. + s / es → мн. ч. · el libro → los libros · la ciudad → las ciudades',
    tbl: { h: ['Окончание', 'Род', 'Примеры', 'Мн. число'], r: [['-o', 'мужской', 'el libro, el vaso', 'los libros'], ['-a', 'женский', 'la casa, la mesa', 'las casas'], ['-ción, -dad', 'женский', 'la canción, la ciudad', 'las canciones, las ciudades'], ['-ma', 'мужской (часто)', 'el problema, el idioma', 'los problemas'], ['-e, согласная', 'нужно запомнить', 'el coche, la noche, el hotel', 'los coches, los hoteles'], ['-z', '—', 'el lápiz', 'los lápices']] },
    ex: [['el chico → los chicos', 'парень → парни'], ['la canción → las canciones', 'песня → песни'], ['el problema → los problemas', 'проблема → проблемы'], ['la ciudad → las ciudades', 'город → города'], ['el día → los días', 'день → дни'], ['la mano → las manos', 'рука → руки'], ['el lápiz → los lápices', 'карандаш → карандаши']],
    err: [['la problema', 'el problema', 'problema — мужской род, хотя оканчивается на -a.'], ['el mano', 'la mano', 'mano — исключение, женский род.'], ['los ciudads', 'las ciudades', 'После согласной добавляем -es; ciudad — ж. р.'], ['la coche (как «машина»)', 'el coche', 'Род не копируется с русского.']],
    drill: [
      M('Род слова «problema»:', ['мужской', 'женский'], 0, 'Слова на -ma греческого происхождения — мужского рода.'),
      M('Род слова «ciudad»:', ['мужской', 'женский'], 1, '-dad → женский.'),
      F('ciudad → мн. ч.: ___', 'ciudades', 'После согласной +es.'),
      F('lápiz → мн. ч.: ___', ['lápices', 'lapices'], '-z → -ces.'),
      M('Какое слово женского рода?', ['día', 'mano', 'mapa'], 1, 'la mano — исключение.'),
      F('canción → мн. ч.: ___', ['canciones'], '+es, знак ударения исчезает.')
    ]
  }, {
    id: 'g-articles', title: 'Артикли el, la, los, las, un, una',
    rule: '<p>Перед существительным почти всегда стоит <b>артикль</b>. Их два типа:</p><ul><li><b>Определённый</b> (el, la, los, las) — конкретный, известный предмет: <i>el libro de Ana</i> — (та самая) книга Аны.</li><li><b>Неопределённый</b> (un, una, unos, unas) — какой-то, один из многих, упоминается впервые: <i>Tengo un libro</i> — у меня есть (какая-то) книга.</li></ul><p>Правило: <b>впервые называем — un/una, дальше — el/la</b>. <i>Hay un perro en la calle. El perro es negro.</i></p><p>Слияния: <b>a + el = al</b> (voy al cine), <b>de + el = del</b> (el libro del profesor).</p><p>Перед женскими словами на ударную <b>a-</b> в ед. ч. ставится el: <i>el agua, el aula</i> — но они остаются женского рода: <i>el agua fría</i>.</p>',
    struct: 'артикль + существительное (+ прилагательное) → una ciudad bonita · los libros nuevos',
    tbl: { h: ['', 'Мужской ед.', 'Женский ед.', 'Мужской мн.', 'Женский мн.'], r: [['Определённый', 'el', 'la', 'los', 'las'], ['Неопределённый', 'un', 'una', 'unos', 'unas']] },
    ex: [['Tengo un coche. El coche es rojo.', 'У меня есть машина. Машина красная.'], ['La casa de Ana es grande.', 'Дом Аны большой.'], ['Voy al supermercado.', 'Я иду в супермаркет.'], ['Es el móvil del profesor.', 'Это телефон учителя.'], ['Quiero unas manzanas.', 'Я хочу несколько яблок.'], ['El agua está fría.', 'Вода холодная.']],
    err: [['Tengo coche nuevo.', 'Tengo un coche nuevo.', 'В испанском артикль почти всегда нужен.'], ['Voy a el cine.', 'Voy al cine.', 'a + el = al.'], ['la agua', 'el agua', 'Перед ударной a- в ед. ч. пишется el.'], ['Es un libro de el profesor.', 'Es un libro del profesor.', 'de + el = del.']],
    drill: [
      F('___ libro (определённый)', 'el', '', ['el', 'la', 'los']),
      F('___ casas (определённый)', 'las', '', ['los', 'las', 'la']),
      F('___ problema (неопределённый)', 'un', 'problema — м. р.', ['un', 'una']),
      F('Voy ___ cine.', 'al', 'a + el = al.', ['a el', 'al', 'a la']),
      F('Es el coche ___ jefe.', 'del', 'de + el = del.', ['de el', 'del', 'de la']),
      F('Hay ___ chica en la puerta. ___ chica es alta. (2 артикля через пробел)', ['una la'], 'Впервые — una, потом — la.'),
      M('Вода холодная:', ['La agua está fría.', 'El agua está fría.', 'El agua está frío.'], 1, 'el agua, но прилагательное — женского рода.')
    ]
  }],
  read: {
    title: 'Мой рабочий стол', img: '🖥️📚',
    text: 'Soy Pilar y soy profesora de idiomas. En mi mesa hay un ordenador, unos libros y una foto. La foto es de mi familia. Los libros son de español y de inglés. Mi trabajo es en una escuela grande, en el centro de la ciudad. Las clases son por la mañana y por la tarde. Los estudiantes son de muchos países: de China, de Brasil, de Rusia y de Francia.',
    tr: 'Я Пилар, преподаватель языков. На моём столе есть компьютер, несколько книг и фотография. Фото — моей семьи. Книги — по испанскому и английскому. Моя работа — в большой школе в центре города. Уроки утром и днём. Студенты из многих стран: из Китая, Бразилии, России и Франции.',
    expr: [['hay', 'есть, имеется'], ['el ordenador', 'компьютер (в Испании; в Лат. Америке — la computadora)'], ['por la mañana', 'утром'], ['por la tarde', 'днём/вечером'], ['muchos países', 'много стран']],
    q: [M('Кем работает Пилар?', ['Врачом', 'Преподавателем языков', 'Официанткой'], 1), M('Что на фото?', ['Её семья', 'Её студенты', 'Её город'], 0), M('Где школа?', ['В центре города', 'За городом', 'У моря'], 0), M('Когда уроки?', ['Только утром', 'Утром и днём', 'Вечером'], 1)],
    find: [F('Как в тексте «компьютер» (Испания)? el ___', 'ordenador'), F('Слово «страны» в тексте: ___', ['países', 'paises'])]
  },
  listen: {
    title: 'Что в сумке?', scene: '👜🔍',
    lines: [['Rosa', 'Juan, ¿qué hay en tu mochila?', 'Хуан, что у тебя в рюкзаке?'], ['Juan', 'Hay un libro, dos bolígrafos y el móvil.', 'Книга, две ручки и телефон.'], ['Rosa', '¿Y las llaves de casa?', 'А ключи от дома?'], ['Juan', 'Las llaves están en la mesa, creo.', 'Ключи на столе, кажется.'], ['Rosa', '¡No! En la mesa hay una foto y unas revistas. ¡No hay llaves!', 'Нет! На столе фото и журналы. Ключей нет!'], ['Juan', 'Uy… Un problema.', 'Ой… Проблема.']],
    q: [M('Что есть в рюкзаке Хуана?', ['Книга, ручки, телефон', 'Ключи и фото', 'Журналы'], 0), M('Что на столе?', ['Ключи', 'Фото и журналы', 'Телефон'], 1), M('В чём проблема?', ['Нет телефона', 'Нет ключей', 'Нет книги'], 1)]
  },
  speak: [
    S('describe', '¿Qué hay en tu mesa?', 'Опишите, что лежит на вашем столе (используйте hay + un/una).', 'En mi mesa hay un ordenador, un móvil y unos libros.', 'hay;un|una|unos|unas'),
    S('answer', '¿Cuál es tu profesión?', 'Назовите профессию (без артикля после soy).', 'Soy ingeniero.', 'soy'),
    S('build', 'libros / los / son / nuevos', 'Составьте «Книги новые».', 'Los libros son nuevos.', 'los libros;son;nuevos'),
    S('answer', '¿Qué idiomas hablas?', 'Скажите, на каких языках говорите.', 'Hablo ruso, kazajo e inglés.', 'hablo')
  ],
  ex: [
    T('Я иду в кино.', ['voy al cine'], 'a + el = al.'),
    T('У меня есть книга.', ['tengo un libro'], 'Неопределённый артикль: un libro.'),
    X('La problema es grande.', 'El problema es grande.', 'problema — мужской род.'),
    X('Los ciudades son bonitas.', 'Las ciudades son bonitas.', 'ciudad — женский род.')
  ]
});

LS({
  id: 'a1-3', lv: 1, mod: 'Семья и друзья', icon: '👨‍👩‍👧', title: 'Mi familia — Моя семья',
  goal: 'Рассказать о своей семье, возрасте и о том, что у вас есть.',
  vocab: [
    ['el padre / la madre', 'отец / мать', 'пАдре / мАдре', 'Mi madre es enfermera.', 'Моя мама — медсестра.', '👨‍👩'],
    ['los padres', 'родители', 'лос пАдрес', 'Mis padres viven en Almaty.', 'Мои родители живут в Алматы.', '👪'],
    ['el hermano / la hermana', 'брат / сестра', 'эрмАно / эрмАна', 'Tengo dos hermanas.', 'У меня две сестры.', '👧'],
    ['el hijo / la hija', 'сын / дочь', 'Ихо / Иха', 'Su hija tiene cinco años.', 'Его дочери пять лет.', '👶'],
    ['el abuelo / la abuela', 'дедушка / бабушка', 'абуЭло / абуЭла', 'Mi abuela cocina muy bien.', 'Моя бабушка отлично готовит.', '👵'],
    ['el marido / la mujer', 'муж / жена', 'марИдо / мухЕр', 'Mi mujer es de Granada.', 'Моя жена из Гранады.', '💍'],
    ['el novio / la novia', 'парень / девушка (пара)', 'нОбьо / нОбья', '¿Tienes novia?', 'У тебя есть девушка?', '💑'],
    ['el tío / la tía', 'дядя / тётя', 'тИо / тИа', 'Mi tío vive en Rusia.', 'Мой дядя живёт в России.', '🧔'],
    ['el primo / la prima', 'двоюродный брат / сестра', 'прИмо / прИма', 'Mis primos son muy divertidos.', 'Мои двоюродные братья очень весёлые.', '🧑‍🤝‍🧑'],
    ['tener', 'иметь', 'тенЕр', 'Tengo un hermano.', 'У меня есть брат.', '🤲'],
    ['tener … años', 'быть … лет', 'тенЕр … Аньос', 'Tengo treinta años.', 'Мне тридцать лет.', '🎂'],
    ['casado / soltero', 'женат / холост', 'касАдо / сольтЕро', 'Mi hermano está casado.', 'Мой брат женат.', '💒'],
    ['mayor / menor', 'старший / младший', 'майОр / менОр', 'Mi hermana mayor se llama Aliya.', 'Мою старшую сестру зовут Алия.', '↕️'],
    ['hay', 'есть, имеется (существует)', 'Ай', 'En mi familia hay cinco personas.', 'В моей семье пять человек.', '📦']
  ],
  gr: [{
    id: 'g-tener-haber', title: 'Tener и haber (hay)',
    rule: '<p><b>Tener</b> — «иметь», «у меня есть». Русское «У меня есть брат» = <i>Tengo un hermano</i> (дословно «Я имею брата»).</p><p>Tener также используется для <b>возраста</b> (<i>Tengo 30 años</i> — не «soy 30»!) и в выражениях: <b>tener hambre</b> (быть голодным), <b>tener sed</b> (хотеть пить), <b>tener frío/calor</b> (мёрзнуть/жарко), <b>tener prisa</b> (спешить), <b>tener razón</b> (быть правым), <b>tener que + инфинитив</b> (быть должным).</p><p><b>Hay</b> (от haber) — «есть, имеется» в безличном смысле: что-то существует где-то. Форма одна для ед. и мн. числа: <i>Hay un banco. Hay dos bancos.</i> После hay — <b>un/una, числа, ничего</b>, но <b>не el/la</b>.</p>',
    struct: 'tener + существительное · tener + N + años · tener que + инфинитив · hay + un/una/число + существительное',
    conj: [C('tener', 'иметь', ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'])],
    ex: [['Tengo dos hermanos y una hermana.', 'У меня два брата и сестра.'], ['¿Cuántos años tiene tu padre?', 'Сколько лет твоему отцу?'], ['Tenemos hambre. ¿Comemos?', 'Мы голодны. Поедим?'], ['Tienes razón.', 'Ты прав.'], ['Tengo que trabajar mañana.', 'Мне нужно работать завтра.'], ['En mi calle hay un supermercado.', 'На моей улице есть супермаркет.'], ['No hay leche en casa.', 'Дома нет молока.']],
    err: [['Soy 25 años.', 'Tengo 25 años.', 'Возраст — с tener.'], ['Hay el banco en la calle.', 'Hay un banco en la calle.', 'После hay не ставят el/la.'], ['Estoy hambre.', 'Tengo hambre.', 'Голод, жажда, холод — tener.'], ['Hay mi hermano en casa.', 'Mi hermano está en casa.', 'Конкретный известный человек — está (урок 8).']],
    drill: [
      F('Yo ___ treinta años.', 'tengo', 'Возраст — tener.', ['soy', 'tengo', 'hay']),
      F('Mi hermana ___ dos hijos.', 'tiene', 'ella → tiene.'),
      F('¿Vosotros ___ hambre?', 'tenéis', 'vosotros → tenéis.'),
      F('En la ciudad ___ un museo muy bonito.', 'hay', 'Существование чего-то — hay.', ['hay', 'tiene', 'es']),
      F('Mis abuelos ___ una casa en el campo.', 'tienen', 'ellos → tienen.'),
      F('Mañana ___ que trabajar. (я)', 'tengo', 'tener que + инфинитив.'),
      M('«Мне холодно»:', ['Estoy frío.', 'Tengo frío.', 'Hay frío.'], 1, 'tener frío.')
    ]
  }, {
    id: 'g-possessives', title: 'Притяжательные: mi, tu, su, nuestro…',
    rule: '<p>Короткие притяжательные стоят <b>перед</b> существительным и согласуются с <b>предметом</b> (а не с владельцем!) по числу:</p><ul><li><b>mi / mis</b> — мой: mi hermano, mis hermanos</li><li><b>tu / tus</b> — твой</li><li><b>su / sus</b> — его, её, Ваш, их</li><li><b>nuestro/a/os/as</b> — наш (меняется и по роду!)</li><li><b>vuestro/a/os/as</b> — ваш</li></ul><p>Перед притяжательным артикль <b>не ставится</b>: <i>mi casa</i>, а не «la mi casa».</p><p>Полные формы стоят после существительного или отдельно: <b>mío, tuyo, suyo, nuestro</b>: <i>Es un amigo mío</i> — Это мой друг. <i>—¿De quién es? —Es mío.</i></p><p>Поскольку <b>su</b> многозначно, иногда уточняют: <i>la casa de él / de ella / de usted</i>.</p>',
    struct: 'mi / tu / su + ед. ч. · mis / tus / sus + мн. ч. · nuestro coche, nuestra casa, nuestros hijos',
    tbl: { h: ['Владелец', 'Ед. ч.', 'Мн. ч.', 'Полная форма'], r: [['yo', 'mi', 'mis', 'mío/a/os/as'], ['tú', 'tu', 'tus', 'tuyo/a/os/as'], ['él, ella, usted', 'su', 'sus', 'suyo/a/os/as'], ['nosotros', 'nuestro / nuestra', 'nuestros / nuestras', 'nuestro/a/os/as'], ['vosotros', 'vuestro / vuestra', 'vuestros / vuestras', 'vuestro/a/os/as'], ['ellos, ustedes', 'su', 'sus', 'suyo/a/os/as']] },
    ex: [['Mi madre se llama Gulnara.', 'Мою маму зовут Гульнара.'], ['¿Cómo se llaman tus padres?', 'Как зовут твоих родителей?'], ['Ana y su marido viven en Málaga.', 'Ана и её муж живут в Малаге.'], ['Nuestra casa es pequeña.', 'Наш дом маленький.'], ['¿Vuestros hijos hablan español?', 'Ваши дети говорят по-испански?'], ['Este móvil no es mío, es tuyo.', 'Этот телефон не мой, он твой.']],
    err: [['la mi casa', 'mi casa', 'Артикль перед притяжательным не нужен.'], ['mi padres', 'mis padres', 'Предмет во мн. ч. → mis.'], ['nuestro familia', 'nuestra familia', 'nuestro согласуется с родом: familia — ж. р.'], ['Su (его) свой брат', 'su hermano', 'В испанском нет «свой» — используется mi, tu, su по лицу.']],
    drill: [
      F('___ padres viven en Rusia. (мои)', 'mis', 'padres — мн. ч.'),
      F('¿Cómo se llama ___ hermana? (твоя)', 'tu', 'tu — без ударения (твой).'),
      F('___ casa es grande. (наш)', 'nuestra', 'casa — ж. р.'),
      F('Pedro vive con ___ abuelos. (свои)', 'sus', 'Его — su/sus.'),
      M('Выберите правильно:', ['la mi familia', 'mi familia', 'mía familia'], 1),
      F('—¿Es tu libro? —Sí, es ___. (мой)', ['mío', 'mio'], 'Отдельно используется полная форма mío.')
    ]
  }],
  read: {
    title: 'Семья Ромеро', img: '👨‍👩‍👧‍👦🏡',
    text: 'Me llamo Lucas y tengo veintiocho años. En mi familia hay seis personas. Mi padre se llama Antonio y tiene cincuenta y cinco años. Es taxista. Mi madre, Carmen, es enfermera. Tengo una hermana mayor, Elena, y un hermano menor, Pablo. Elena está casada y tiene una hija, mi sobrina Sofía. ¡Sofía tiene solo dos años! Mi abuela vive con nosotros. Nuestra casa es grande y siempre hay mucha gente.',
    tr: 'Меня зовут Лукас, мне двадцать восемь лет. В моей семье шесть человек. Моего отца зовут Антонио, ему пятьдесят пять. Он таксист. Моя мама, Кармен, медсестра. У меня есть старшая сестра Елена и младший брат Пабло. Елена замужем и у неё есть дочь, моя племянница София. Софии всего два года! Моя бабушка живёт с нами. Наш дом большой, и там всегда много людей.',
    expr: [['la sobrina', 'племянница'], ['está casada', 'замужем'], ['solo', 'только, всего'], ['siempre', 'всегда'], ['mucha gente', 'много людей']],
    q: [M('Сколько лет Лукасу?', ['18', '28', '55'], 1), M('Кем работает отец?', ['Таксистом', 'Врачом', 'Инженером'], 0), M('Кто такая София?', ['Сестра', 'Племянница', 'Бабушка'], 1), M('Кто живёт с семьёй?', ['Дедушка', 'Бабушка', 'Тётя'], 1)],
    find: [F('Как в тексте «медсестра»? ___', 'enfermera'), F('Сколько человек в семье? (число по-испански) ___', 'seis')]
  },
  listen: {
    title: 'Фото семьи', scene: '📸👪',
    lines: [['Nuria', '¿Quién es este chico en la foto?', 'Кто этот парень на фото?'], ['Aibek', 'Es mi hermano Daniyar. Tiene diecinueve años y es estudiante.', 'Это мой брат Данияр. Ему девятнадцать, он студент.'], ['Nuria', '¿Y esta señora?', 'А эта сеньора?'], ['Aibek', 'Es mi madre. Es profesora de matemáticas.', 'Это моя мама. Она учитель математики.'], ['Nuria', '¿Tienes hermanas?', 'У тебя есть сёстры?'], ['Aibek', 'No, no tengo hermanas, pero tengo muchos primos.', 'Нет, сестёр нет, но у меня много двоюродных братьев.']],
    q: [M('Сколько лет Данияру?', ['17', '19', '21'], 1), M('Кем работает мама?', ['Учителем математики', 'Врачом', 'Медсестрой'], 0), M('Есть ли у Айбека сёстры?', ['Одна', 'Две', 'Нет'], 2)]
  },
  speak: [
    S('about', 'Háblame de tu familia.', 'Расскажите о семье: сколько человек, кто они, сколько им лет (4 предложения).', 'En mi familia hay cuatro personas. Mi padre se llama Bolat y tiene sesenta años. Mi madre es médica. Tengo una hermana menor.', 'hay|somos;mi|mis;tiene|tengo'),
    S('answer', '¿Cuántos años tienes?', 'Скажите свой возраст с tener.', 'Tengo treinta y dos años.', 'tengo;años|anos'),
    S('answer', '¿Tienes hermanos?', 'Ответьте, есть ли у вас братья или сёстры.', ['Sí, tengo un hermano y una hermana.', 'No, no tengo hermanos.'], 'tengo'),
    S('build', 'casa / es / nuestra / grande', 'Составьте «Наш дом большой».', 'Nuestra casa es grande.', 'nuestra casa;es grande')
  ],
  ex: [
    T('Мне двадцать лет.', ['tengo veinte años'], 'Возраст — tener.'),
    T('Мои родители живут в Алматы.', ['mis padres viven en almaty'], 'mis + мн. ч.'),
    X('Mi hermana es veinte años.', 'Mi hermana tiene veinte años.', 'Возраст выражается через tener.'),
    X('En la calle hay el hospital.', 'En la calle hay un hospital.', 'После hay — un/una.')
  ]
});

LS({
  id: 'a1-4', lv: 1, mod: 'Семья и друзья', icon: '🧑‍🎨', title: '¿Cómo es? — Описание людей',
  goal: 'Описывать внешность и характер, правильно согласуя прилагательные.',
  vocab: [
    ['alto / bajo', 'высокий / низкий', 'Альто / бАхо', 'Mi hermano es muy alto.', 'Мой брат очень высокий.', '📏'],
    ['joven / mayor', 'молодой / пожилой', 'хОбен / майОр', 'Mi jefa es joven.', 'Моя начальница молодая.', '🧑'],
    ['guapo / guapa', 'красивый / красивая', 'гуАпо / гуАпа', 'Tu novia es muy guapa.', 'Твоя девушка очень красивая.', '😍'],
    ['delgado / gordo', 'худой / полный', 'дельгАдо / гОрдо', 'El gato está un poco gordo.', 'Кот немного толстый.', '⚖️'],
    ['el pelo rubio / moreno', 'светлые / тёмные волосы', 'пЕло рУбьо / морЕно', 'Tiene el pelo rubio.', 'У неё светлые волосы.', '👱'],
    ['los ojos azules / verdes / marrones', 'голубые / зелёные / карие глаза', 'Охос асУлес', 'Tiene los ojos verdes.', 'У него зелёные глаза.', '👀'],
    ['simpático / antipático', 'приятный / неприятный', 'симпАтико', 'Es una persona muy simpática.', 'Это очень приятный человек.', '😊'],
    ['inteligente', 'умный', 'интелихЕнте', 'Tus hijos son inteligentes.', 'Твои дети умные.', '🧠'],
    ['trabajador / trabajadora', 'трудолюбивый', 'трабахадОр', 'Lucía es muy trabajadora.', 'Лусия очень трудолюбивая.', '💪'],
    ['divertido / aburrido', 'весёлый / скучный', 'дибертИдо / абуррИдо', 'La película es aburrida.', 'Фильм скучный.', '🎭'],
    ['tímido / abierto', 'застенчивый / открытый', 'тИмидо / абьЕрто', 'Soy un poco tímido.', 'Я немного застенчивый.', '🙈'],
    ['amable', 'любезный, добрый', 'амАбле', 'Los vecinos son muy amables.', 'Соседи очень любезные.', '🤗'],
    ['bastante', 'довольно', 'бастАнте', 'Es bastante alto.', 'Он довольно высокий.', '📶'],
    ['llevar gafas / barba', 'носить очки / бороду', 'йебАр гАфас', 'Mi padre lleva gafas.', 'Мой отец носит очки.', '👓']
  ],
  gr: [{
    id: 'g-adjectives', title: 'Прилагательные и согласование',
    rule: '<p>Прилагательное <b>согласуется</b> с существительным в роде и числе и обычно стоит <b>после</b> него: <i>un chico alto, una chica alta, unos chicos altos, unas chicas altas</i>.</p><ul><li>На <b>-o</b>: 4 формы (alto, alta, altos, altas).</li><li>На <b>-e</b> или согласную: только число (inteligente → inteligentes; azul → azules; joven → jóvenes).</li><li>Национальности и слова на <b>-or</b> имеют женский род: español → española, trabajador → trabajadora.</li></ul><p>Если описываем группу, где есть мужчины и женщины, — используем мужской род мн. ч.: <i>Mis padres son simpáticos.</i></p><p>Некоторые прилагательные стоят перед существительным: <b>bueno → buen</b>, <b>malo → mal</b>, <b>grande → gran</b> (= великий): <i>un buen amigo, un gran día</i>. Количество — тоже перед: <i>mucho, poco, otro</i>.</p><p>Внешность: <b>ser</b> + прилагательное (es alto), <b>tener</b> + части тела (tiene el pelo largo), <b>llevar</b> + аксессуары (lleva gafas).</p>',
    struct: 'существительное + прилагательное (род + число) → la casa blanca · los coches rojos',
    tbl: { h: ['Тип', 'м. р. ед.', 'ж. р. ед.', 'м. р. мн.', 'ж. р. мн.'], r: [['-o', 'alto', 'alta', 'altos', 'altas'], ['-e', 'amable', 'amable', 'amables', 'amables'], ['согласная', 'azul', 'azul', 'azules', 'azules'], ['-or', 'trabajador', 'trabajadora', 'trabajadores', 'trabajadoras'], ['национальность', 'español', 'española', 'españoles', 'españolas']] },
    ex: [['Mi hermana es alta y delgada.', 'Моя сестра высокая и стройная.'], ['Tengo dos gatos negros.', 'У меня два чёрных кота.'], ['Las chicas son muy simpáticas.', 'Девушки очень приятные.'], ['Mi madre tiene los ojos azules.', 'У моей мамы голубые глаза.'], ['Es un buen profesor.', 'Он хороший учитель.'], ['Mis abuelos son mayores pero muy activos.', 'Мои бабушка и дедушка пожилые, но очень активные.']],
    err: [['una chica alto', 'una chica alta', 'Прилагательное согласуется с родом.'], ['los ojos azul', 'los ojos azules', 'Согласование по числу: azules.'], ['Ella es muy trabajador.', 'Ella es muy trabajadora.', 'Слова на -or имеют женскую форму.'], ['Tiene gafas (= носит очки).', 'Lleva gafas.', 'Носить (одежду, очки) — llevar.'], ['un bueno amigo', 'un buen amigo', 'Перед м. р. ед. ч. bueno → buen.']],
    drill: [
      F('Mi madre es muy ___. (simpático)', ['simpática', 'simpatica'], 'madre — ж. р.'),
      F('Los chicos son ___. (alto)', 'altos', 'м. р. мн. ч.'),
      F('Tengo los ojos ___. (verde)', 'verdes', 'Прилагательное на -e: +s.'),
      F('Mi hermana es muy ___. (trabajador)', 'trabajadora', '-or → -ora.'),
      F('Es un ___ amigo. (bueno)', 'buen', 'bueno → buen перед м. р. ед. ч.'),
      M('Выберите правильно:', ['unas casas blanco', 'unas casas blancas', 'unas casa blancas'], 1),
      M('«Он носит бороду»:', ['Tiene barba.', 'Lleva barba.', 'Ambas son posibles.'], 2, 'С бородой допустимо и tener, и llevar.')
    ]
  }],
  read: {
    title: 'Мой лучший друг', img: '🧔😄',
    text: 'Mi mejor amigo se llama Javier. Es alto, delgado y tiene el pelo moreno y corto. Tiene los ojos marrones y lleva gafas. Javier es muy inteligente y divertido, pero a veces es un poco tímido con gente nueva. Es médico y es muy trabajador. Su novia, Marta, es baja y rubia. Ella es abierta y muy habladora. Son una pareja muy simpática.',
    tr: 'Моего лучшего друга зовут Хавьер. Он высокий, худой, у него тёмные короткие волосы. У него карие глаза, и он носит очки. Хавьер очень умный и весёлый, но иногда немного застенчив с новыми людьми. Он врач и очень трудолюбивый. Его девушка Марта — невысокая блондинка. Она открытая и очень разговорчивая. Они очень приятная пара.',
    expr: [['mi mejor amigo', 'мой лучший друг'], ['a veces', 'иногда'], ['corto / largo', 'короткий / длинный'], ['hablador(a)', 'разговорчивый'], ['la pareja', 'пара']],
    q: [M('Какие волосы у Хавьера?', ['Светлые длинные', 'Тёмные короткие', 'Рыжие'], 1), M('Какой Хавьер с новыми людьми?', ['Застенчивый', 'Грубый', 'Разговорчивый'], 0), M('Какая Марта?', ['Высокая брюнетка', 'Невысокая блондинка', 'Высокая блондинка'], 1), M('Кем работает Хавьер?', ['Врачом', 'Учителем', 'Программистом'], 0)],
    find: [F('Как в тексте «иногда»? a ___', 'veces'), F('Как в тексте «носит очки»? ___ gafas', 'lleva')]
  },
  listen: {
    title: 'Кто это?', scene: '🕵️👥',
    lines: [['Clara', 'Oye, ¿quién es tu nuevo jefe?', 'Слушай, кто твой новый начальник?'], ['Andrés', 'Se llama Ramón. Es bastante mayor, tiene unos sesenta años.', 'Его зовут Рамон. Он довольно пожилой, ему около шестидесяти.'], ['Clara', '¿Y cómo es?', 'А какой он?'], ['Andrés', 'Es bajo, tiene barba blanca y lleva gafas. Es muy amable y paciente.', 'Невысокий, с белой бородой, в очках. Очень любезный и терпеливый.'], ['Clara', '¡Qué suerte! Mi jefa es muy antipática.', 'Как повезло! Моя начальница очень неприятная.']],
    q: [M('Сколько примерно лет Рамону?', ['40', '50', '60'], 2), M('Как выглядит Рамон?', ['Высокий, без очков', 'Невысокий, с белой бородой, в очках', 'Молодой и худой'], 1), M('Какая начальница у Клары?', ['Добрая', 'Неприятная', 'Молодая'], 1)]
  },
  speak: [
    S('describe', 'Describe a tu mejor amigo o amiga.', 'Опишите друга: внешность (ser/tener/llevar) и характер (4 предложения).', 'Mi mejor amiga se llama Dana. Es alta y tiene el pelo largo. Lleva gafas. Es muy simpática y divertida.', 'es;tiene|lleva'),
    S('answer', '¿Cómo eres?', 'Опишите себя: 2–3 черты характера.', 'Soy tranquilo, trabajador y un poco tímido.', 'soy'),
    S('build', 'ojos / tiene / verdes / los', 'Составьте «У неё зелёные глаза».', 'Tiene los ojos verdes.', 'tiene;ojos verdes'),
    S('reply', 'Mi hermana es muy simpática. ¿Y tu hermana?', 'Опишите свою сестру или брата.', 'Mi hermana es inteligente y divertida.', 'es')
  ],
  ex: [
    T('Мои друзья очень весёлые.', ['mis amigos son muy divertidos'], ''),
    T('У него голубые глаза.', ['tiene los ojos azules'], 'Части тела — tener + el/los.'),
    X('Mis padres son simpático.', 'Mis padres son simpáticos.', 'Согласование по числу.'),
    X('Ella es española y muy trabajador.', 'Ella es española y muy trabajadora.', '-or → -ora для женщины.')
  ]
});

LS({
  id: 'a1-5', lv: 1, mod: 'Повседневная жизнь', icon: '⏰', title: 'Mi día — Мой день',
  goal: 'Рассказывать о привычных действиях в настоящем времени (правильные глаголы).',
  vocab: [
    ['trabajar', 'работать', 'трабахАр', 'Trabajo en una oficina.', 'Я работаю в офисе.', '💼'],
    ['estudiar', 'учиться, изучать', 'эстудьЯр', 'Estudio español por las tardes.', 'Я учу испанский по вечерам.', '📚'],
    ['hablar', 'говорить', 'аблАр', 'Hablamos por teléfono.', 'Мы говорим по телефону.', '🗣️'],
    ['desayunar', 'завтракать', 'десайунАр', 'Desayuno café con tostadas.', 'Я завтракаю кофе с тостами.', '🥐'],
    ['comer', 'есть; обедать', 'комЕр', 'Comemos a las dos.', 'Мы обедаем в два.', '🍽️'],
    ['cenar', 'ужинать', 'θенАр', 'En España cenan muy tarde.', 'В Испании ужинают очень поздно.', '🌙'],
    ['beber', 'пить', 'бебЕр', 'Bebo mucha agua.', 'Я пью много воды.', '🥤'],
    ['leer', 'читать', 'леЭр', 'Leo un libro antes de dormir.', 'Я читаю книгу перед сном.', '📖'],
    ['vivir', 'жить', 'бибИр', '¿Dónde vives?', 'Где ты живёшь?', '🏠'],
    ['escribir', 'писать', 'эскрибИр', 'Escribo correos todo el día.', 'Я весь день пишу письма.', '✍️'],
    ['siempre / normalmente', 'всегда / обычно', 'сьЕмпре / нормальмЕнте', 'Normalmente trabajo de nueve a cinco.', 'Обычно я работаю с девяти до пяти.', '🔁'],
    ['a veces / nunca', 'иногда / никогда', 'а бЕθес / нУнка', 'Nunca como carne.', 'Я никогда не ем мясо.', '🚫'],
    ['por la mañana / tarde / noche', 'утром / днём / вечером', 'пор ла маньЯна', 'Por la noche veo series.', 'Вечером я смотрю сериалы.', '🕘'],
    ['todos los días', 'каждый день', 'тОдос лос дИас', 'Camino todos los días.', 'Я гуляю каждый день.', '📆'],
    ['luego / después', 'потом / после', 'луЭго / деспуЭс', 'Primero desayuno y luego trabajo.', 'Сначала завтракаю, потом работаю.', '➡️']
  ],
  gr: [{
    id: 'g-presente', title: 'Presente de Indicativo — правильные глаголы',
    rule: '<p>Все испанские глаголы в инфинитиве кончаются на <b>-ar, -er, -ir</b>. Чтобы образовать настоящее время, отбрасываем окончание и добавляем новое по лицу.</p><p>Presente используем для:</p><ul><li>привычных, регулярных действий: <i>Trabajo todos los días.</i></li><li>того, что происходит сейчас: <i>¿Qué haces? — Leo.</i></li><li>фактов: <i>El agua hierve a 100 grados.</i></li><li>ближайшего будущего (с указанием времени): <i>Mañana trabajo.</i></li></ul><p>Подсказка: у <b>-er</b> и <b>-ir</b> формы совпадают, кроме nosotros и vosotros (comemos / vivimos).</p>',
    struct: 'основа + окончание: habl-ar → habl-o · com-er → com-es · viv-ir → viv-imos',
    conj: [C('hablar', 'говорить', ['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan']), C('comer', 'есть', ['como', 'comes', 'come', 'comemos', 'coméis', 'comen']), C('vivir', 'жить', ['vivo', 'vives', 'vive', 'vivimos', 'vivís', 'viven'])],
    ex: [['Trabajo de lunes a viernes.', 'Я работаю с понедельника по пятницу.'], ['¿Comes en casa o en el trabajo?', 'Ты обедаешь дома или на работе?'], ['Mi hermano vive en Londres.', 'Мой брат живёт в Лондоне.'], ['Leemos el periódico por la mañana.', 'Утром мы читаем газету.'], ['¿Dónde vivís?', 'Где вы живёте?'], ['Ellos cenan a las nueve.', 'Они ужинают в девять.'], ['Normalmente escribo correos por la mañana.', 'Обычно я пишу письма утром.']],
    err: [['Yo trabaja.', 'Yo trabajo.', 'Окончание yo — всегда -o.'], ['Nosotros comimos (в значении «едим»)', 'Nosotros comemos.', '-er: comemos; -ir: vivimos.'], ['Ellos vive en Madrid.', 'Ellos viven en Madrid.', '3-е лицо мн. ч. добавляет -n.'], ['Estoy trabajo en una oficina.', 'Trabajo en una oficina.', 'Для привычки достаточно простого presente.']],
    drill: [
      F('Yo ___ en un banco. (trabajar)', 'trabajo', 'yo → -o.'),
      F('¿Tú ___ café? (beber)', 'bebes', '-er: tú → -es.'),
      F('Nosotros ___ en Madrid. (vivir)', 'vivimos', '-ir: nosotros → -imos.'),
      F('Ella ___ muchos libros. (leer)', 'lee', '-er: él/ella → -e.'),
      F('Vosotros ___ muy bien. (hablar)', ['habláis', 'hablais'], '-ar: vosotros → -áis.'),
      F('Mis padres ___ a las diez. (cenar)', 'cenan', 'ellos → -an.'),
      F('¿Qué ___ ustedes? (estudiar)', 'estudian', 'ustedes → 3-е лицо мн. ч.')
    ]
  }],
  read: {
    title: 'Обычный день Марии', img: '👩‍💻☕',
    text: 'María vive en Barcelona y trabaja en una agencia de viajes. Todos los días desayuna a las siete y media: un café con leche y una tostada. Trabaja de nueve a dos. Luego come con sus compañeros en un bar cerca de la oficina. Por la tarde trabaja otra vez hasta las seis. Después camina por la playa o estudia inglés. María cena a las nueve y media, como muchos españoles. Antes de dormir, lee un libro. Nunca ve la tele.',
    tr: 'Мария живёт в Барселоне и работает в турагентстве. Каждый день она завтракает в половине восьмого: кофе с молоком и тост. Работает с девяти до двух. Потом обедает с коллегами в баре рядом с офисом. Днём снова работает до шести. Потом гуляет по пляжу или учит английский. Мария ужинает в половине десятого, как многие испанцы. Перед сном читает книгу. Телевизор она никогда не смотрит.',
    expr: [['la agencia de viajes', 'турагентство'], ['cerca de', 'рядом с'], ['otra vez', 'снова'], ['hasta', 'до'], ['antes de dormir', 'перед сном'], ['como muchos españoles', 'как многие испанцы']],
    q: [M('Где работает Мария?', ['В банке', 'В турагентстве', 'В баре'], 1), M('Где она обедает?', ['Дома', 'В баре рядом с офисом', 'В офисе'], 1), M('Во сколько она ужинает?', ['В 19:30', 'В 21:30', 'В 18:00'], 1), M('Что она делает перед сном?', ['Смотрит телевизор', 'Читает книгу', 'Гуляет'], 1)],
    find: [F('Как в тексте «снова»? otra ___', 'vez'), F('Что Мария никогда не делает? Nunca ___ la tele.', 've')]
  },
  listen: {
    title: 'Разговор о распорядке', scene: '🗓️☕',
    lines: [['Sergio', 'Oye, Ana, ¿a qué hora desayunas?', 'Слушай, Ана, во сколько ты завтракаешь?'], ['Ana', 'Muy temprano, a las seis. Trabajo en un hospital.', 'Очень рано, в шесть. Я работаю в больнице.'], ['Sergio', '¿Y comes en el hospital?', 'И обедаешь в больнице?'], ['Ana', 'Sí, normalmente como allí. ¿Y tú?', 'Да, обычно там. А ты?'], ['Sergio', 'Yo trabajo en casa, así que como con mi familia.', 'Я работаю из дома, поэтому обедаю с семьёй.'], ['Ana', '¡Qué bien!', 'Как здорово!']],
    q: [M('Во сколько завтракает Ана?', ['В 6', 'В 7', 'В 8'], 0), M('Где работает Ана?', ['В школе', 'В больнице', 'Дома'], 1), M('С кем обедает Серхио?', ['С коллегами', 'С семьёй', 'Один'], 1)]
  },
  speak: [
    S('about', '¿Cómo es un día normal para ti?', 'Опишите свой обычный день: 4–5 действий с временем.', 'Desayuno a las ocho. Trabajo de nueve a seis. Como a la una. Por la noche ceno y leo.', 'desayuno|trabajo|como|ceno|estudio'),
    S('answer', '¿Dónde vives?', 'Скажите, где вы живёте.', 'Vivo en Almaty.', 'vivo'),
    S('answer', '¿Qué haces por la noche?', 'Расскажите, что вы делаете вечером.', 'Por la noche ceno con mi familia y leo.', 'ceno|leo|estudio|veo|hablo|escribo'),
    S('build', 'nunca / carne / como', 'Составьте «Я никогда не ем мясо».', 'Nunca como carne.', 'nunca;como;carne'),
    R('Новый коллега', 'Коллега расспрашивает вас о вашем распорядке.', [['¿A qué hora empiezas a trabajar?', 'a las|trabajo', 'Trabajo a las nueve.'], ['¿Comes en la oficina?', 'como|no', 'Sí, como en la oficina.'], ['¿Y qué haces después del trabajo?', 'estudio|leo|ceno|camino|hablo', 'Estudio español y ceno con mi familia.']])
  ],
  ex: [
    T('Мы живём в Испании.', ['vivimos en españa', 'nosotros vivimos en españa'], ''),
    T('Ты говоришь по-испански?', ['¿hablas español?', 'hablas español'], ''),
    X('Mi hermana trabajo en un banco.', 'Mi hermana trabaja en un banco.', 'ella → trabaja.'),
    X('Nosotros vivemos en Madrid.', 'Nosotros vivimos en Madrid.', '-ir: vivimos.')
  ]
});

LS({
  id: 'a1-6', lv: 1, mod: 'Повседневная жизнь', icon: '🎒', title: '¿Qué haces? — Что ты делаешь?',
  goal: 'Использовать самые частые неправильные глаголы: ir, hacer, querer, poder, salir, venir…',
  vocab: [
    ['ir', 'идти, ехать', 'ир', 'Voy al gimnasio los lunes.', 'По понедельникам я хожу в спортзал.', '🚶'],
    ['hacer', 'делать', 'аθЕр', '¿Qué haces el fin de semana?', 'Что ты делаешь на выходных?', '🛠️'],
    ['querer', 'хотеть; любить', 'керЕр', 'Quiero un café.', 'Я хочу кофе.', '🙏'],
    ['poder', 'мочь', 'подЕр', '¿Puedes ayudarme?', 'Можешь мне помочь?', '💪'],
    ['salir', 'выходить; гулять, тусоваться', 'салИр', 'Salgo con mis amigos.', 'Я гуляю с друзьями.', '🚪'],
    ['venir', 'приходить, приезжать', 'бенИр', '¿Vienes a la fiesta?', 'Ты придёшь на вечеринку?', '🏃'],
    ['dormir', 'спать', 'дормИр', 'Duermo ocho horas.', 'Я сплю восемь часов.', '😴'],
    ['empezar', 'начинать', 'эмпеθАр', 'La clase empieza a las diez.', 'Урок начинается в десять.', '▶️'],
    ['volver', 'возвращаться', 'больбЕр', 'Vuelvo a casa a las siete.', 'Я возвращаюсь домой в семь.', '🔙'],
    ['decir', 'говорить, сказать', 'деθИр', '¿Qué dices?', 'Что ты говоришь?', '💬'],
    ['ver', 'видеть, смотреть', 'бер', 'Veo una película.', 'Я смотрю фильм.', '📺'],
    ['saber', 'знать (факт); уметь', 'сабЕр', 'No sé nadar.', 'Я не умею плавать.', '🤔'],
    ['conocer', 'знать (человека, место)', 'коноθЕр', 'Conozco Madrid muy bien.', 'Я хорошо знаю Мадрид.', '🗺️'],
    ['el fin de semana', 'выходные', 'эль фин де семАна', 'El fin de semana descanso.', 'На выходных я отдыхаю.', '🏖️'],
    ['con / sin', 'с / без', 'кон / син', 'Café con leche, sin azúcar.', 'Кофе с молоком, без сахара.', '☕']
  ],
  gr: [{
    id: 'g-irregular', title: 'Основные неправильные глаголы',
    rule: '<p>Неправильные глаголы — самые частые в речи, поэтому их нужно знать наизусть. Есть несколько групп:</p><ul><li><b>Полностью неправильные:</b> ser, ir, estar…</li><li><b>Неправильная форма yo:</b> hacer → <b>hago</b>, salir → <b>salgo</b>, poner → <b>pongo</b>, saber → <b>sé</b>, ver → <b>veo</b>, conocer → <b>conozco</b>, dar → <b>doy</b>.</li><li><b>Смена гласной в корне</b> (кроме nosotros и vosotros!): <b>e → ie</b> (querer → quiero, empezar → empiezo), <b>o → ue</b> (poder → puedo, dormir → duermo, volver → vuelvo), <b>e → i</b> (pedir → pido, repetir → repito).</li><li><b>Смешанные:</b> tener (tengo, tienes), venir (vengo, vienes), decir (digo, dices).</li></ul><p><b>Saber vs conocer:</b> saber — знать факт или уметь (<i>Sé nadar</i>), conocer — быть знакомым с человеком или местом (<i>Conozco a Ana</i>). Перед человеком ставится <b>a</b>.</p><p><b>Ir a + место</b>: <i>Voy a la playa.</i> <b>Ir en + транспорт</b>: <i>Voy en metro</i> (но <i>a pie</i> — пешком).</p>',
    struct: 'nosotros и vosotros не меняют гласную корня: quiero — queremos, puedo — podemos',
    conj: [C('ir', 'идти', ['voy', 'vas', 'va', 'vamos', 'vais', 'van']), C('hacer', 'делать', ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen']), C('querer (e→ie)', 'хотеть', ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren']), C('poder (o→ue)', 'мочь', ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden']), C('venir', 'приходить', ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen']), C('decir', 'говорить', ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'])],
    ex: [['Voy al trabajo en autobús.', 'Я езжу на работу на автобусе.'], ['¿Qué haces esta noche?', 'Что ты делаешь сегодня вечером?'], ['Quiero aprender español.', 'Я хочу выучить испанский.'], ['No puedo, tengo que trabajar.', 'Я не могу, мне нужно работать.'], ['Los viernes salgo con mis compañeros.', 'По пятницам я хожу гулять с коллегами.'], ['¿Conoces a mi hermano?', 'Ты знаком с моим братом?'], ['Duermo poco entre semana.', 'В будни я мало сплю.']],
    err: [['Yo hace deporte.', 'Yo hago deporte.', 'hacer: yo hago.'], ['Nosotros podemos → «puedemos»', 'podemos', 'У nosotros гласная корня не меняется.'], ['Sé a Ana.', 'Conozco a Ana.', 'Знать человека — conocer.'], ['Voy en pie.', 'Voy a pie.', 'Пешком — a pie.'], ['Conozco Ana.', 'Conozco a Ana.', 'Перед одушевлённым дополнением — a.']],
    drill: [
      F('Yo ___ deporte los sábados. (hacer)', 'hago', 'hacer → hago.'),
      F('¿Adónde ___ tú? (ir)', 'vas', 'ir → vas.'),
      F('Nosotros no ___ venir. (poder)', 'podemos', 'nosotros — без смены гласной.'),
      F('Ella ___ un té. (querer)', 'quiere', 'e → ie.'),
      F('Yo ___ con amigos los viernes. (salir)', 'salgo', 'salir → salgo.'),
      F('¿A qué hora ___ (tú) a casa? (volver)', 'vuelves', 'o → ue.'),
      F('Yo no ___ nadar. (saber)', ['sé', 'se'], 'saber → sé.'),
      M('«Я знаю этот город»:', ['Sé esta ciudad.', 'Conozco esta ciudad.'], 1, 'Знакомство с местом — conocer.')
    ]
  }],
  read: {
    title: 'Выходные Карлоса', img: '⚽🎬',
    text: 'Carlos tiene un trabajo muy estresante, por eso el fin de semana es sagrado para él. Los sábados duerme hasta las diez. Luego va al mercado y hace la compra. Por la tarde juega al fútbol con sus amigos. Los domingos come con su familia: su madre hace una paella fantástica. Por la noche, Carlos quiere descansar, pero sus amigos siempre dicen: «¡Vienes al cine con nosotros!». Y él no puede decir que no.',
    tr: 'У Карлоса очень напряжённая работа, поэтому выходные для него — святое. По субботам он спит до десяти. Потом идёт на рынок и покупает продукты. Днём играет в футбол с друзьями. По воскресеньям обедает с семьёй: его мама готовит потрясающую паэлью. Вечером Карлос хочет отдохнуть, но друзья всегда говорят: «Ты идёшь с нами в кино!». И он не может отказать.',
    expr: [['por eso', 'поэтому'], ['sagrado', 'святое'], ['hacer la compra', 'закупаться продуктами'], ['jugar al fútbol', 'играть в футбол'], ['decir que no', 'отказать, сказать «нет»']],
    q: [M('До скольки Карлос спит в субботу?', ['До 8', 'До 10', 'До 12'], 1), M('Что он делает днём в субботу?', ['Играет в футбол', 'Работает', 'Ходит в кино'], 0), M('Кто готовит паэлью?', ['Карлос', 'Его мама', 'Его друзья'], 1), M('Чего хочет Карлос в воскресенье вечером?', ['Пойти в кино', 'Отдохнуть', 'Работать'], 1)],
    find: [F('Как в тексте «поэтому»? por ___', 'eso'), F('Как в тексте «он не может»? no ___', 'puede')]
  },
  listen: {
    title: 'Планы на вечер', scene: '📞🎶',
    lines: [['Laura', '¿Qué haces esta noche, Dani?', 'Что делаешь сегодня вечером, Дани?'], ['Dani', 'Nada especial. ¿Por qué?', 'Ничего особенного. А что?'], ['Laura', 'Voy a un concierto de flamenco. ¿Quieres venir?', 'Я иду на концерт фламенко. Хочешь пойти?'], ['Dani', '¡Sí, quiero! ¿A qué hora empieza?', 'Да, хочу! Во сколько начинается?'], ['Laura', 'A las nueve. Podemos ir en metro.', 'В девять. Можем поехать на метро.'], ['Dani', 'Perfecto. Salgo de casa a las ocho.', 'Отлично. Выхожу из дома в восемь.']],
    q: [M('Куда идёт Лаура?', ['В кино', 'На концерт фламенко', 'В ресторан'], 1), M('Во сколько начало?', ['В 8', 'В 9', 'В 10'], 1), M('Как они поедут?', ['На такси', 'На метро', 'Пешком'], 1)]
  },
  speak: [
    S('answer', '¿Qué haces el fin de semana?', 'Расскажите, что вы делаете на выходных (3 действия).', 'El fin de semana duermo mucho, voy al parque y salgo con mis amigos.', 'voy|hago|salgo|duermo|veo|juego'),
    S('reply', '¿Quieres venir al cine esta noche?', 'Откажитесь вежливо и объясните почему (no puedo + tengo que…).', 'Lo siento, no puedo. Tengo que trabajar.', 'no puedo;tengo que'),
    S('answer', '¿Cómo vas al trabajo?', 'Скажите, как вы добираетесь до работы.', 'Voy al trabajo en autobús.', 'voy'),
    S('build', 'puedo / no / hoy / salir', 'Составьте «Сегодня я не могу выйти».', 'Hoy no puedo salir.', 'no puedo;salir'),
    R('Приглашение', 'Друг приглашает вас на ужин.', [['¡Hola! ¿Qué haces el sábado?', 'nada|voy|trabajo|no sé|no se', 'Nada especial. ¿Por qué?'], ['Hago una cena en casa. ¿Vienes?', 'sí|si|vengo|claro|no puedo', '¡Sí, claro! ¿A qué hora?'], ['A las nueve. ¿Puedes traer el postre?', 'sí|si|claro|vale|puedo', 'Vale, puedo traer un pastel.']])
  ],
  ex: [
    T('Я хочу пить кофе.', ['quiero beber café', 'quiero tomar café', 'quiero beber cafe', 'quiero tomar un café'], ''),
    T('Что ты делаешь?', ['¿qué haces?', 'qué haces', 'que haces'], ''),
    X('Yo sabo nadar.', 'Yo sé nadar.', 'saber → sé.'),
    X('Nosotros queremos ir y puedemos ir.', 'Nosotros queremos ir y podemos ir.', 'nosotros → podemos (без o→ue).')
  ]
});
