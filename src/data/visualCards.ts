import type { VisualCard } from '../types/game';

/**
 * 40 hand-illustrated watercolor visual cards mapped to Minna no Nihongo I (Ch. 1–25).
 * Every card pairs directly with a 480×480 square illustration in `public/art/cards/*.jpg`
 * for Visual Match (Learn & Associate, Image → Japanese, Japanese → Image).
 */
export const VISUAL_CARDS: VisualCard[] = [
  // ===================== CH. 2 · Everyday Objects =====================
  {
    id: 'vis-book',
    chapter: 2,
    category: 'object',
    imageUrl: '/art/cards/book.jpg',
    jp: {
      ruby: '本[ほん]',
      kana: 'ほん',
      romaji: 'hon',
    },
    meaning: {
      en: 'Book',
      es: 'Libro',
    },
    example: {
      ruby: 'これは 日本語[にほんご]の 本[ほん]です。',
      kana: 'これは にほんごの ほんです。',
      romaji: 'Kore wa Nihongo no hon desu.',
      tts: 'これは にほんごの ほんです。',
    },
    exampleTranslation: {
      en: 'This is a Japanese book.',
      es: 'Este es un libro de japonés.',
    },
    note: {
      en: 'Ch. 2 core noun: use これ / それ / あれ to point at nearby or distant objects.',
      es: 'Sustantivo clave del Cap. 2: usa これ / それ / あれ para señalar objetos según la distancia.',
    },
  },
  {
    id: 'vis-umbrella',
    chapter: 2,
    category: 'object',
    imageUrl: '/art/cards/umbrella.jpg',
    jp: {
      ruby: '傘[かさ]',
      kana: 'かさ',
      romaji: 'kasa',
      tts: 'かさ',
    },
    meaning: {
      en: 'Umbrella',
      es: 'Paraguas',
    },
    example: {
      ruby: 'それは だれの 傘[かさ]ですか。',
      kana: 'それは だれの かさですか。',
      romaji: 'Sore wa dare no kasa desu ka.',
      tts: 'それは だれの かさですか。',
    },
    exampleTranslation: {
      en: 'Whose umbrella is that?',
      es: '¿De quién es ese paraguas?',
    },
    note: {
      en: 'Clear vinyl umbrellas (ビニール傘) are an everyday staple across Japan.',
      es: 'Los paraguas transparentes (ビニール傘) son un clásico de todos los días en Japón.',
    },
  },
  {
    id: 'vis-bag-key',
    chapter: 2,
    category: 'object',
    imageUrl: '/art/cards/bag_key.jpg',
    jp: {
      ruby: 'かばんと かぎ',
      kana: 'かばんと かぎ',
      romaji: 'kaban to kagi',
    },
    meaning: {
      en: 'Bag & Key',
      es: 'Bolso y llave',
    },
    example: {
      ruby: 'この かばんと かぎは わたしのです。',
      kana: 'この かばんと かぎは わたしのです。',
      romaji: 'Kono kaban to kagi wa watashi no desu.',
    },
    exampleTranslation: {
      en: 'This bag and key are mine.',
      es: 'Este bolso y esta llave son míos.',
    },
    note: {
      en: 'かばん (bag) and かぎ (key) are both Ch. 2 essentials; particle と links nouns ("and").',
      es: 'かばん (bolso) y かぎ (llave) son básicos del Cap. 2; la partícula と une sustantivos ("y").',
    },
  },

  // ===================== CH. 4 · Time & Daily Rhythm =====================
  {
    id: 'vis-clock',
    chapter: 4,
    category: 'object',
    imageUrl: '/art/cards/clock.jpg',
    jp: {
      ruby: '時計[とけい]',
      kana: 'とけい',
      romaji: 'tokei',
    },
    meaning: {
      en: 'Clock / Watch',
      es: 'Reloj',
    },
    example: {
      ruby: '今[いま] 午前[ごぜん] 7時[しちじ]です。',
      kana: 'いま ごぜん しちじです。',
      romaji: 'Ima gozen shichi-ji desu.',
      tts: 'いま ごぜん しちじです。',
    },
    exampleTranslation: {
      en: 'It is 7:00 AM right now.',
      es: 'Ahora son las siete de la mañana.',
    },
    note: {
      en: '時計 means both a wall/alarm clock and a wristwatch. Note 7時 is read しちじ!',
      es: '時計 sirve tanto para reloj de mesa/pared como de pulsera. ¡Recuerda que 7時 se lee しちじ!',
    },
  },
  {
    id: 'vis-act-sleep',
    chapter: 4,
    category: 'action',
    imageUrl: '/art/cards/act_sleep.jpg',
    jp: {
      ruby: '寝[ね]ます',
      kana: 'ねます',
      romaji: 'nemasu',
    },
    meaning: {
      en: 'To sleep / go to bed',
      es: 'Dormir / acostarse',
    },
    example: {
      ruby: '毎晩[まいばん] 11時[じゅういちじ]に 寝[ね]ます。',
      kana: 'まいばん じゅういちじに ねます。',
      romaji: 'Maiban juuichi-ji ni nemasu.',
      tts: 'まいばん じゅういちじに ねます。',
    },
    exampleTranslation: {
      en: 'I go to sleep at 11:00 every night.',
      es: 'Me acuesto a las once todas las noches.',
    },
    verbGroup: 'II',
    note: {
      en: 'Group II verb (寝ます → 寝て / 寝たい). Use に with specific clock times.',
      es: 'Verbo del Grupo II (寝ます → 寝て / 寝たい). Usa に con horas exactas.',
    },
  },

  // ===================== CH. 5 · Going Places & Transport =====================
  {
    id: 'vis-train',
    chapter: 5,
    category: 'place',
    imageUrl: '/art/cards/train.jpg',
    jp: {
      ruby: '電車[でんしゃ]',
      kana: 'でんしゃ',
      romaji: 'densha',
    },
    meaning: {
      en: 'Train (commuter rail)',
      es: 'Tren',
    },
    example: {
      ruby: '毎日[まいにち] 電車[でんしゃ]で 学校[がっこう]へ 行[い]きます。',
      kana: 'まいにち でんしゃで がっこうへ いきます。',
      romaji: 'Mainichi densha de gakkou e ikimasu.',
    },
    exampleTranslation: {
      en: 'I go to school by train every day.',
      es: 'Voy a la escuela en tren todos los días.',
    },
    note: {
      en: 'Ch. 5 pattern: [Vehicle] で [Place] へ 行きます marks your mode of transport with で.',
      es: 'Patrón del Cap. 5: [Transporte] で [Lugar] へ 行きます usa で para indicar el medio de transporte.',
    },
  },
  {
    id: 'vis-bicycle',
    chapter: 5,
    category: 'object',
    imageUrl: '/art/cards/bicycle.jpg',
    jp: {
      ruby: '自転車[じてんしゃ]',
      kana: 'じてんしゃ',
      romaji: 'jitensha',
    },
    meaning: {
      en: 'Bicycle',
      es: 'Bicicleta',
    },
    example: {
      ruby: '日曜日[にちようび]に 自転車[じてんしゃ]で 公園[こうえん]へ 行[い]きました。',
      kana: 'にちようびに じてんしゃで こうえんへ いきました。',
      romaji: 'Nichiyoubi ni jitensha de kouen e ikimashita.',
    },
    exampleTranslation: {
      en: 'On Sunday, I went to the park by bicycle.',
      es: 'El domingo fui al parque en bicicleta.',
    },
    note: {
      en: 'Literally "self-turning vehicle" (自・転・車). Super common around Japanese neighborhoods!',
      es: 'Literalmente "vehículo que gira solo" (自・転・車). ¡Muy común en los barrios de Japón!',
    },
  },

  // ===================== CH. 6 · Everyday Verbs with を =====================
  {
    id: 'vis-act-eat',
    chapter: 6,
    category: 'action',
    imageUrl: '/art/cards/act_eat.jpg',
    jp: {
      ruby: '食[た]べます',
      kana: 'たべます',
      romaji: 'tabemasu',
    },
    meaning: {
      en: 'To eat',
      es: 'Comer',
    },
    example: {
      ruby: '昼[ひる]ごはんに ラーメンを 食[た]べます。',
      kana: 'ひるごはんに ラーメンを たべます。',
      romaji: 'Hirugohan ni raamen o tabemasu.',
    },
    exampleTranslation: {
      en: 'I eat ramen for lunch.',
      es: 'Como ramen en el almuerzo.',
    },
    verbGroup: 'II',
    note: {
      en: 'Group II verb (食べます → 食べて / 食べたい). Direct object takes particle を.',
      es: 'Verbo del Grupo II (食べます → 食べて / 食べたい). El objeto directo lleva la partícula を.',
    },
  },
  {
    id: 'vis-act-drink',
    chapter: 6,
    category: 'action',
    imageUrl: '/art/cards/act_drink.jpg',
    jp: {
      ruby: '飲[の]みます',
      kana: 'のみます',
      romaji: 'nomimasu',
    },
    meaning: {
      en: 'To drink',
      es: 'Tomar / beber',
    },
    example: {
      ruby: 'あたたかい お茶[ちゃ]を 飲[の]みます。',
      kana: 'あたたかい おちゃを のみます。',
      romaji: 'Atatakai ocha o nomimasu.',
    },
    exampleTranslation: {
      en: 'I drink warm green tea.',
      es: 'Tomo té verde calentito.',
    },
    verbGroup: 'I',
    note: {
      en: 'Group I verb (飲みます → 飲んで / 飲みたい). Watch the み → んで sound change!',
      es: 'Verbo del Grupo I (飲みます → 飲んで / 飲みたい). ¡Fíjate en el cambio み → んで!',
    },
  },
  {
    id: 'vis-act-read',
    chapter: 6,
    category: 'action',
    imageUrl: '/art/cards/act_read.jpg',
    jp: {
      ruby: '読[よ]みます',
      kana: 'よみます',
      romaji: 'yomimasu',
    },
    meaning: {
      en: 'To read',
      es: 'Leer',
    },
    example: {
      ruby: '部屋[へや]で ゆっくり 本[ほん]を 読[よ]みます。',
      kana: 'へやで ゆっくり ほんを よみます。',
      romaji: 'Heya de yukkuri hon o yomimasu.',
    },
    exampleTranslation: {
      en: 'I read a book leisurely in my room.',
      es: 'Leo un libro con calma en mi habitación.',
    },
    verbGroup: 'I',
    note: {
      en: 'Group I verb (読みます → 読んで). Notice で marks the place where the action happens.',
      es: 'Verbo del Grupo I (読みます → 読んで). Recuerda que で marca el lugar donde ocurre la acción.',
    },
  },
  {
    id: 'vis-act-buy',
    chapter: 6,
    category: 'action',
    imageUrl: '/art/cards/act_buy.jpg',
    jp: {
      ruby: '買[か]います',
      kana: 'かいます',
      romaji: 'kaimasu',
    },
    meaning: {
      en: 'To buy',
      es: 'Comprar',
    },
    example: {
      ruby: 'パン屋[や]で おいしい パンを 買[か]いました。',
      kana: 'パンやで おいしい パンを かいました。',
      romaji: 'Pan-ya de oishii pan o kaimashita.',
    },
    exampleTranslation: {
      en: 'I bought delicious bread at the bakery.',
      es: 'Compré un pan riquísimo en la panadería.',
    },
    verbGroup: 'I',
    note: {
      en: 'Group I verb (買います → 買って). Adding 屋 (や) makes shop names like パン屋.',
      es: 'Verbo del Grupo I (買います → 買って). Agregar 屋 (や) forma nombres de tiendas como パン屋.',
    },
  },

  // ===================== CH. 7 · Tools & Giving =====================
  {
    id: 'vis-gift',
    chapter: 7,
    category: 'object',
    imageUrl: '/art/cards/gift.jpg',
    jp: {
      ruby: 'プレゼント',
      kana: 'プレゼント',
      romaji: 'purezento',
    },
    meaning: {
      en: 'Present / Gift',
      es: 'Regalo',
    },
    example: {
      ruby: '友達[ともだち]の 誕生日[たんじょうび]に プレゼントを 買[か]いました。',
      kana: 'ともだちの たんじょうびに プレゼントを かいました。',
      romaji: 'Tomodachi no tanjoubi ni purezento o kaimashita.',
    },
    exampleTranslation: {
      en: 'I bought a gift for my friend’s birthday.',
      es: 'Compré un regalo para el cumpleaños de mi amiga.',
    },
    note: {
      en: 'Katakana loanword from English "present"; pair it with あげます (give) or もらいます (receive).',
      es: 'Préstamo en katakana; combínalo con あげます (dar) o もらいます (recibir).',
    },
  },
  {
    id: 'vis-act-give',
    chapter: 7,
    category: 'action',
    imageUrl: '/art/cards/act_give.jpg',
    jp: {
      ruby: 'あげます',
      kana: 'あげます',
      romaji: 'agemasu',
    },
    meaning: {
      en: 'To give (to someone)',
      es: 'Dar / regalar',
    },
    example: {
      ruby: 'わたしは はるかさんに プレゼントを あげました。',
      kana: 'わたしは はるかさんに プレゼントを あげました。',
      romaji: 'Watashi wa Haruka-san ni purezento o agemashita.',
    },
    exampleTranslation: {
      en: 'I gave a present to Haruka.',
      es: 'Le di un regalo a Haruka.',
    },
    verbGroup: 'II',
    note: {
      en: 'Ch. 7 core: [Recipient] に [Gift] を あげます. Use に for the person receiving the gift.',
      es: 'Base del Cap. 7: [Persona] に [Regalo] を あげます. Usa に para quien recibe el regalo.',
    },
  },
  {
    id: 'vis-sushi-chopsticks',
    chapter: 7,
    category: 'object',
    imageUrl: '/art/cards/sushi_chopsticks.jpg',
    jp: {
      ruby: 'おすしと はし',
      kana: 'おすしと はし',
      romaji: 'osushi to hashi',
    },
    meaning: {
      en: 'Sushi & Chopsticks',
      es: 'Sushi y palillos',
    },
    example: {
      ruby: 'はしで おすしを 食[た]べます。',
      kana: 'はしで おすしを たべます。',
      romaji: 'Hashi de osushi o tabemasu.',
    },
    exampleTranslation: {
      en: 'I eat sushi with chopsticks.',
      es: 'Como sushi con palillos.',
    },
    note: {
      en: 'Ch. 7 tool particle で: はしで means "using chopsticks".',
      es: 'Partícula で de herramienta (Cap. 7): はしで significa "con palillos".',
    },
  },

  // ===================== CH. 8 · Adjectives & Seasons =====================
  {
    id: 'vis-sakura',
    chapter: 8,
    category: 'place',
    imageUrl: '/art/cards/sakura.jpg',
    jp: {
      ruby: '桜[さくら]',
      kana: 'さくら',
      romaji: 'sakura',
    },
    meaning: {
      en: 'Cherry Blossoms (Sakura)',
      es: 'Flores de cerezo (sakura)',
    },
    example: {
      ruby: '日本[にほん]の 桜[さくら]は とても きれいです。',
      kana: 'にほんの さくらは とても きれいです。',
      romaji: 'Nihon no sakura wa totemo kirei desu.',
      tts: 'にほんの さくらは とても きれいです。',
    },
    exampleTranslation: {
      en: 'Japan’s cherry blossoms are very beautiful.',
      es: 'Las flores de cerezo de Japón son hermosas.',
    },
    note: {
      en: 'Remember: きれい (beautiful) looks like an い-adjective, but it is a な-adjective!',
      es: 'Ojo: aunque きれい (lindo / hermoso) termina en い, ¡es un adjetivo な!',
    },
  },

  // ===================== CH. 9 · Likes & Music =====================
  {
    id: 'vis-act-music',
    chapter: 9,
    category: 'action',
    imageUrl: '/art/cards/act_music.jpg',
    jp: {
      ruby: '音楽[おんがく]を 聞[き]きます',
      kana: 'おんがくを ききます',
      romaji: 'ongaku o kikimasu',
    },
    meaning: {
      en: 'To listen to music',
      es: 'Escuchar música',
    },
    example: {
      ruby: 'わたしは 音楽[おんがく]が 好[す]きですから、よく 聞[き]きます。',
      kana: 'わたしは おんがくが すきですから、よく ききます。',
      romaji: 'Watashi wa ongaku ga suki desu kara, yoku kikimasu.',
    },
    exampleTranslation: {
      en: 'Because I like music, I listen to it often.',
      es: 'Como me gusta la música, la escucho seguido.',
    },
    verbGroup: 'I',
    note: {
      en: 'Ch. 9 pairs 好きです (takes が!) with 〜から ("because"). 聞きます → 聞いて.',
      es: 'El Cap. 9 combina 好きです (¡lleva が!) con 〜から ("porque / como"). 聞きます → 聞いて.',
    },
  },

  // ===================== CH. 10 · Existence & Positions =====================
  {
    id: 'vis-cat',
    chapter: 10,
    category: 'object',
    imageUrl: '/art/cards/cat.jpg',
    jp: {
      ruby: '猫[ねこ]',
      kana: 'ねこ',
      romaji: 'neko',
    },
    meaning: {
      en: 'Cat',
      es: 'Gato',
    },
    example: {
      ruby: 'クッションの 上[うえ]に 猫[ねこ]が います。',
      kana: 'クッションの うえに ねこが います。',
      romaji: 'Kusshon no ue ni neko ga imasu.',
      tts: 'クッションの うえに ねこが います。',
    },
    exampleTranslation: {
      en: 'There is a cat on top of the cushion.',
      es: 'Hay un gato sobre el almohadón.',
    },
    note: {
      en: 'Ch. 10 rule: animals and people use います (not あります!) to say they are somewhere.',
      es: 'Regla del Cap. 10: con personas y animales se usa います (¡no あります!) para decir dónde están.',
    },
  },
  {
    id: 'vis-map-ticket',
    chapter: 10,
    category: 'place',
    imageUrl: '/art/cards/map_ticket.jpg',
    jp: {
      ruby: '地図[ちず]と 切符[きっぷ]',
      kana: 'ちずと きっぷ',
      romaji: 'chizu to kippu',
      tts: 'ちずと きっぷ',
    },
    meaning: {
      en: 'Map & Train Ticket',
      es: 'Mapa y boleto de tren',
    },
    example: {
      ruby: '駅[えき]の 隣[となり]で 地図[ちず]を 見[み]ました。',
      kana: 'えきの となりで ちずを みました。',
      romaji: 'Eki no tonari de chizu o mimashita.',
      tts: 'えきの となりで ちずを みました。',
    },
    exampleTranslation: {
      en: 'I checked the map right next to the station.',
      es: 'Miré el mapa justo al lado de la estación.',
    },
    note: {
      en: '地図 (map) and 切符 (ticket) are essential for finding locations and riding local lines.',
      es: '地図 (mapa) y 切符 (boleto) son clave para ubicarse y viajar en tren.',
    },
  },

  // ===================== CH. 11 · Counters =====================
  {
    id: 'vis-apples',
    chapter: 11,
    category: 'object',
    imageUrl: '/art/cards/apples.jpg',
    jp: {
      ruby: 'りんご',
      kana: 'りんご',
      romaji: 'ringo',
    },
    meaning: {
      en: 'Apples',
      es: 'Manzanas',
    },
    example: {
      ruby: 'かごの 中[なか]に りんごが 3つ[みっつ] あります。',
      kana: 'かごの なかに りんごが みっつ あります。',
      romaji: 'Kago no naka ni ringo ga mittsu arimasu.',
      tts: 'かごの なかに りんごが みっつ あります。',
    },
    exampleTranslation: {
      en: 'There are three apples inside the basket.',
      es: 'Hay tres manzanas dentro de la canasta.',
    },
    note: {
      en: 'Ch. 11 native counters for small objects: ひとつ (1), ふたつ (2), みっつ (3)!',
      es: 'Contadores del Cap. 11 para objetos: ひとつ (1), ふたつ (2), みっつ (3).',
    },
  },

  // ===================== CH. 12 · Comparisons & Travel =====================
  {
    id: 'vis-ramen',
    chapter: 12,
    category: 'object',
    imageUrl: '/art/cards/ramen.jpg',
    jp: {
      ruby: 'ラーメン',
      kana: 'ラーメン',
      romaji: 'raamen',
    },
    meaning: {
      en: 'Ramen',
      es: 'Ramen',
    },
    example: {
      ruby: 'この 店[みせ]の ラーメンは とても おいしかったです。',
      kana: 'この みせの ラーメンは とても おいしかったです。',
      romaji: 'Kono mise no raamen wa totemo oishikatta desu.',
    },
    exampleTranslation: {
      en: 'The ramen at this shop was very delicious.',
      es: 'El ramen de este restaurante estuvo riquísimo.',
    },
    note: {
      en: 'Ch. 12 past い-adjective: drop い and add かったです (おいしい → おいしかったです).',
      es: 'Pasado de adjetivos い (Cap. 12): quita い y agrega かったです (おいしい → おいしかったです).',
    },
  },
  {
    id: 'vis-coffee-bread',
    chapter: 12,
    category: 'object',
    imageUrl: '/art/cards/coffee_bread.jpg',
    jp: {
      ruby: 'コーヒーと パン',
      kana: 'コーヒーと パン',
      romaji: 'koohii to pan',
    },
    meaning: {
      en: 'Coffee & Bread',
      es: 'Café y pan',
    },
    example: {
      ruby: 'コーヒーと お茶[ちゃ]と どちらが 好[す]きですか。',
      kana: 'コーヒーと おちゃと どちらが すきですか。',
      romaji: 'Koohii to ocha to dochira ga suki desu ka.',
    },
    exampleTranslation: {
      en: 'Which do you like better, coffee or tea?',
      es: '¿Qué te gusta más, el café o el té?',
    },
    note: {
      en: 'Ch. 12 choice question: A と B と どちらが〜 compares two options.',
      es: 'Pregunta comparativa del Cap. 12: A と B と どちらが〜 sirve para elegir entre dos opciones.',
    },
  },
  {
    id: 'vis-shinkansen',
    chapter: 12,
    category: 'place',
    imageUrl: '/art/cards/shinkansen.jpg',
    jp: {
      ruby: '新幹線[しんかんせん]',
      kana: 'しんかんせん',
      romaji: 'shinkansen',
    },
    meaning: {
      en: 'Shinkansen (Bullet Train)',
      es: 'Tren bala (Shinkansen)',
    },
    example: {
      ruby: '新幹線[しんかんせん]は 電車[でんしゃ]より ずっと 速[はや]いです。',
      kana: 'しんかんせんは でんしゃより ずっと はやいです。',
      romaji: 'Shinkansen wa densha yori zutto hayai desu.',
      tts: 'しんかんせんは でんしゃより ずっと はやいです。',
    },
    exampleTranslation: {
      en: 'The Shinkansen is much faster than a regular train.',
      es: 'El Shinkansen es mucho más rápido que un tren común.',
    },
    note: {
      en: 'Ch. 12 comparison: A は B より [Adj] です ("A is more [Adj] than B"). Iconic view past Mt. Fuji!',
      es: 'Comparación del Cap. 12: A は B より [Adj.] です ("A es más [Adj.] que B"). ¡Clásica vista del monte Fuji!',
    },
  },

  // ===================== CH. 13 · Desires & Purpose =====================
  {
    id: 'vis-camera',
    chapter: 13,
    category: 'object',
    imageUrl: '/art/cards/camera.jpg',
    jp: {
      ruby: 'カメラ',
      kana: 'カメラ',
      romaji: 'kamera',
    },
    meaning: {
      en: 'Camera',
      es: 'Cámara',
    },
    example: {
      ruby: 'わたしは 新[あたら]しい カメラが ほしいです。',
      kana: 'わたしは あたらしい カメラが ほしいです。',
      romaji: 'Watashi wa atarashii kamera ga hoshii desu.',
    },
    exampleTranslation: {
      en: 'I want a new camera.',
      es: 'Quiero una cámara nueva.',
    },
    note: {
      en: 'Ch. 13 core: use [Thing] が ほしいです to say you want an object!',
      es: 'Base del Cap. 13: usa [Objeto] が ほしいです para decir que quieres tener algo.',
    },
  },
  {
    id: 'vis-act-walk',
    chapter: 13,
    category: 'action',
    imageUrl: '/art/cards/act_walk.jpg',
    jp: {
      ruby: '散歩[さんぽ]します',
      kana: 'さんぽします',
      romaji: 'sanpo shimasu',
    },
    meaning: {
      en: 'To take a walk / stroll',
      es: 'Dar un paseo / caminar',
    },
    example: {
      ruby: '公園[こうえん]へ 散歩[さんぽ]に 行[い]きたいです。',
      kana: 'こうえんへ さんぽに いきたいです。',
      romaji: 'Kouen e sanpo ni ikitai desu.',
    },
    exampleTranslation: {
      en: 'I want to go to the park for a walk.',
      es: 'Quiero ir al parque a dar un paseo.',
    },
    verbGroup: 'III',
    note: {
      en: 'Ch. 13 movement with purpose: 公園へ 散歩に 行きます ("go to the park to stroll").',
      es: 'Ir con un propósito (Cap. 13): 公園へ 散歩に 行きます ("ir al parque a pasear").',
    },
  },
  {
    id: 'vis-act-swim',
    chapter: 13,
    category: 'action',
    imageUrl: '/art/cards/act_swim.jpg',
    jp: {
      ruby: '泳[およ]ぎます',
      kana: 'およぎます',
      romaji: 'oyogimasu',
    },
    meaning: {
      en: 'To swim',
      es: 'Nadar',
    },
    example: {
      ruby: '夏[なつ]に 海[うみ]へ 泳[およ]ぎに 行[い]きたいです。',
      kana: 'なつに うみへ およぎに いきたいです。',
      romaji: 'Natsu ni umi e oyogi ni ikitai desu.',
    },
    exampleTranslation: {
      en: 'In summer, I want to go to the beach to swim.',
      es: 'En verano quiero ir a la playa a nadar.',
    },
    verbGroup: 'I',
    note: {
      en: 'Group I verb: drop ます to get the stem 泳ぎ → 泳ぎたい ("want to swim") / 泳ぎに行きます.',
      es: 'Verbo del Grupo I: quita ます para obtener la raíz 泳ぎ → 泳ぎたい ("querer nadar") / 泳ぎに行きます.',
    },
  },
  {
    id: 'vis-act-photo',
    chapter: 13,
    category: 'action',
    imageUrl: '/art/cards/act_photo.jpg',
    jp: {
      ruby: '写真[しゃしん]を とります',
      kana: 'しゃしんを とります',
      romaji: 'shashin o torimasu',
    },
    meaning: {
      en: 'To take a photo',
      es: 'Sacar una foto',
    },
    example: {
      ruby: 'ここで 桜[さくら]の 写真[しゃしん]を とりたいです。',
      kana: 'ここで さくらの しゃしんを とりたいです。',
      romaji: 'Koko de sakura no shashin o toritai desu.',
    },
    exampleTranslation: {
      en: 'I want to take photos of the cherry blossoms here.',
      es: 'Quiero sacar fotos de las flores de cerezo aquí.',
    },
    verbGroup: 'I',
    note: {
      en: 'Group I verb (とります → とって / とりたい). Always paired with 写真を.',
      es: 'Verbo del Grupo I (とります → とって / とりたい). Siempre va acompañado de 写真を.',
    },
  },

  // ===================== CH. 14 · て-Form Requests & Ongoing Actions =====================
  {
    id: 'vis-act-write',
    chapter: 14,
    category: 'action',
    imageUrl: '/art/cards/act_write.jpg',
    jp: {
      ruby: '書[か]きます',
      kana: 'かきます',
      romaji: 'kakimasu',
    },
    meaning: {
      en: 'To write',
      es: 'Escribir',
    },
    example: {
      ruby: 'ここに 名前[なまえ]を 書[か]いて ください。',
      kana: 'ここに なまえを かいて ください。',
      romaji: 'Koko ni namae o kaite kudasai.',
    },
    exampleTranslation: {
      en: 'Please write your name here.',
      es: 'Por favor, escribe tu nombre aquí.',
    },
    verbGroup: 'I',
    note: {
      en: 'Ch. 14 Group I て-form rule: き → いて (書きます → 書いてください).',
      es: 'Regla de la forma -te del Grupo I (Cap. 14): き → いて (書きます → 書いてください).',
    },
  },
  {
    id: 'vis-act-open-window',
    chapter: 14,
    category: 'action',
    imageUrl: '/art/cards/act_open_window.jpg',
    jp: {
      ruby: '窓[まど]を 開[あ]けます',
      kana: 'まどを あけます',
      romaji: 'mado o akemasu',
      tts: 'まどを あけます',
    },
    meaning: {
      en: 'To open the window',
      es: 'Abrir la ventana',
    },
    example: {
      ruby: '暑[あつ]いですから、窓[まど]を 開[あ]けて ください。',
      kana: 'あついですから、まどを あけて ください。',
      romaji: 'Atsui desu kara, mado o akete kudasai.',
      tts: 'あついですから、まどを あけて ください。',
    },
    exampleTranslation: {
      en: 'Because it is hot, please open the window.',
      es: 'Como hace calor, por favor abre la ventana.',
    },
    verbGroup: 'II',
    note: {
      en: 'Group II て-form is easy: just swap ます for て (開けます → 開けて)!',
      es: 'La forma -te del Grupo II es directa: solo cambia ます por て (開けます → 開けて).',
    },
  },
  {
    id: 'vis-act-wait',
    chapter: 14,
    category: 'action',
    imageUrl: '/art/cards/act_wait.jpg',
    jp: {
      ruby: '待[ま]ちます',
      kana: 'まちます',
      romaji: 'machimasu',
    },
    meaning: {
      en: 'To wait',
      es: 'Esperar',
    },
    example: {
      ruby: 'バス停[てい]で バスを 待[ま]って います。',
      kana: 'バスていで バスを まって います。',
      romaji: 'Basutei de basu o matte imasu.',
    },
    exampleTranslation: {
      en: 'I am waiting for the bus at the bus stop.',
      es: 'Estoy esperando el bus en la parada.',
    },
    verbGroup: 'I',
    note: {
      en: 'Group I ち → って (待ちます → 待って). 〜ています shows an action happening right now!',
      es: 'Grupo I ち → って (待ちます → 待って). 〜ています expresa una acción en curso.',
    },
  },
  {
    id: 'vis-act-phone',
    chapter: 14,
    category: 'action',
    imageUrl: '/art/cards/act_phone.jpg',
    jp: {
      ruby: '電話[でんわ]を かけます',
      kana: 'でんわを かけます',
      romaji: 'denwa o kakemasu',
    },
    meaning: {
      en: 'To make a phone call',
      es: 'Llamar por teléfono',
    },
    example: {
      ruby: 'みかさんは 今[いま] 友達[ともだち]に 電話[でんわ]を かけて います。',
      kana: 'みかさんは いま ともだちに でんわを かけて います。',
      romaji: 'Mika-san wa ima tomodachi ni denwa o kakete imasu.',
    },
    exampleTranslation: {
      en: 'Mika is calling a friend right now.',
      es: 'Mika está llamando a una amiga ahora mismo.',
    },
    verbGroup: 'II',
    note: {
      en: 'In Japanese you "hang/place" a call (電話をかけます), a Group II verb → かけて.',
      es: 'En japonés se dice 電話をかけます (verbo del Grupo II → かけて) para hacer una llamada.',
    },
  },
  {
    id: 'vis-act-rain',
    chapter: 14,
    category: 'place',
    imageUrl: '/art/cards/act_rain.jpg',
    jp: {
      ruby: '雨[あめ]が 降[ふ]ります',
      kana: 'あめが ふります',
      romaji: 'ame ga furimasu',
      tts: 'あめが ふります',
    },
    meaning: {
      en: 'It rains / Rain falls',
      es: 'Llover',
    },
    example: {
      ruby: '外[そと]は 今[いま] 雨[あめ]が 降[ふ]って います。',
      kana: 'そとは いま あめが ふって います。',
      romaji: 'Soto wa ima ame ga futte imasu.',
      tts: 'そとは いま あめが ふって います。',
    },
    exampleTranslation: {
      en: 'It is raining outside right now.',
      es: 'Ahora está lloviendo afuera.',
    },
    verbGroup: 'I',
    note: {
      en: 'Ch. 14 signature weather phrase: 雨が 降っています ("It is raining"). Group I り → って.',
      es: 'Frase clásica del clima del Cap. 14: 雨が 降っています ("Está lloviendo"). Grupo I り → って.',
    },
  },

  // ===================== CH. 15 · Permissions & Travel =====================
  {
    id: 'vis-passport-plane',
    chapter: 15,
    category: 'place',
    imageUrl: '/art/cards/passport_plane.jpg',
    jp: {
      ruby: 'パスポートと 飛行機[ひこうき]',
      kana: 'パスポートと ひこうき',
      romaji: 'pasupooto to hikouki',
      tts: 'パスポートと ひこうき',
    },
    meaning: {
      en: 'Passport & Airplane',
      es: 'Pasaporte y avión',
    },
    example: {
      ruby: 'ここで パスポートを 見[み]せても いいですか。',
      kana: 'ここで パスポートを みせても いいですか。',
      romaji: 'Koko de pasupooto o misete mo ii desu ka.',
    },
    exampleTranslation: {
      en: 'May I show my passport here?',
      es: '¿Puedo mostrar mi pasaporte aquí?',
    },
    note: {
      en: 'Ch. 15 permission pattern: [て-form] も いいですか asks politely "May I...?"',
      es: 'Patrón de permiso del Cap. 15: [forma -te] も いいですか pregunta con cortesía "¿Puedo...?".',
    },
  },

  // ===================== CH. 17 · Obligations & Study =====================
  {
    id: 'vis-act-study',
    chapter: 17,
    category: 'action',
    imageUrl: '/art/cards/act_study.jpg',
    jp: {
      ruby: '勉強[べんきょう]します',
      kana: 'べんきょうします',
      romaji: 'benkyou shimasu',
    },
    meaning: {
      en: 'To study',
      es: 'Estudiar',
    },
    example: {
      ruby: 'テストが ありますから、漢字[かんじ]を 勉強[べんきょう]しなければ なりません。',
      kana: 'テストが ありますから、かんじを べんきょうしなければ なりません。',
      romaji: 'Tesuto ga arimasu kara, kanji o benkyou shinakereba narimasen.',
    },
    exampleTranslation: {
      en: 'Because there is a test, I have to study kanji.',
      es: 'Como hay examen, tengo que estudiar kanji.',
    },
    verbGroup: 'III',
    note: {
      en: 'Ch. 17 obligation: drop い from ない-form + ければ なりません ("must / have to").',
      es: 'Obligación del Cap. 17: forma -nai sin い + ければ なりません ("tener que / deber").',
    },
  },

  // ===================== CH. 18 · Abilities & Hobbies =====================
  {
    id: 'vis-act-guitar',
    chapter: 18,
    category: 'action',
    imageUrl: '/art/cards/act_guitar.jpg',
    jp: {
      ruby: 'ギターを 弾[ひ]きます',
      kana: 'ギターを ひきます',
      romaji: 'gitaa o hikimasu',
      tts: 'ギターを ひきます',
    },
    meaning: {
      en: 'To play the guitar',
      es: 'Tocar la guitarra',
    },
    example: {
      ruby: 'けんじさんは ギターを 弾[ひ]くことが できます。',
      kana: 'けんじさんは ギターを ひくことが できます。',
      romaji: 'Kenji-san wa gitaa o hiku koto ga dekimasu.',
      tts: 'けんじさんは ギターを ひくことが できます。',
    },
    exampleTranslation: {
      en: 'Kenji can play the guitar.',
      es: 'Kenji sabe tocar la guitarra.',
    },
    verbGroup: 'I',
    note: {
      en: 'Ch. 18 ability: [Dictionary form] ことが できます ("can do"). 弾きます is used for stringed/keyboard instruments.',
      es: 'Habilidad (Cap. 18): [forma diccionario] ことが できます ("poder / saber hacer"). 弾きます se usa con instrumentos de cuerda o teclado.',
    },
  },
  {
    id: 'vis-act-drive',
    chapter: 18,
    category: 'action',
    imageUrl: '/art/cards/act_drive.jpg',
    jp: {
      ruby: '運転[うんてん]します',
      kana: 'うんてんします',
      romaji: 'unten shimasu',
    },
    meaning: {
      en: 'To drive (a car)',
      es: 'Manejar / conducir',
    },
    example: {
      ruby: '海[うみ]の 道[みち]で 車[くるま]を 運転[うんてん]する ことが できます。',
      kana: 'うみの みちで くるまを うんてんする ことが できます。',
      romaji: 'Umi no michi de kuruma o unten suru koto ga dekimasu.',
      tts: 'うみの みちで くるまを うんてんする ことが できます。',
    },
    exampleTranslation: {
      en: 'I can drive a car along the coastal road.',
      es: 'Puedo manejar un auto por la ruta junto al mar.',
    },
    verbGroup: 'III',
    note: {
      en: 'Group III verb: dictionary form is 運転する (します → する) before ことができます.',
      es: 'Verbo del Grupo III: la forma diccionario es 運転する (します → する) antes de ことができます.',
    },
  },

  // ===================== CH. 19 · Experiences (た-Form) & Weekends =====================
  {
    id: 'vis-act-climb',
    chapter: 19,
    category: 'action',
    imageUrl: '/art/cards/act_climb.jpg',
    jp: {
      ruby: '山[やま]に 登[のぼ]ります',
      kana: 'やまに のぼります',
      romaji: 'yama ni noborimasu',
      tts: 'やまに のぼります',
    },
    meaning: {
      en: 'To climb a mountain',
      es: 'Subir una montaña / hacer senderismo',
    },
    example: {
      ruby: '富士山[ふじさん]に 登[のぼ]ったことが あります。',
      kana: 'ふじさんに のぼったことが あります。',
      romaji: 'Fujisan ni nobotta koto ga arimasu.',
      tts: 'ふじさんに のぼったことが あります。',
    },
    exampleTranslation: {
      en: 'I have climbed Mt. Fuji before.',
      es: 'Alguna vez subí al monte Fuji.',
    },
    verbGroup: 'I',
    note: {
      en: 'Ch. 19 experience pattern: [た-form] ことが あります ("have done before"). Note 山に (particle に)!',
      es: 'Experiencias (Cap. 19): [forma -ta] ことが あります ("haber hecho alguna vez"). ¡Recuerda 山に con に!',
    },
  },
  {
    id: 'vis-onsen',
    chapter: 19,
    category: 'place',
    imageUrl: '/art/cards/onsen.jpg',
    jp: {
      ruby: '温泉[おんせん]',
      kana: 'おんせん',
      romaji: 'onsen',
    },
    meaning: {
      en: 'Hot Spring (Onsen)',
      es: 'Aguas termales (onsen)',
    },
    example: {
      ruby: '秋[あき]に 日本[にほん]の 温泉[おんせん]に 入[はい]ったことが あります。',
      kana: 'あきに にほんの おんせんに はいったことが あります。',
      romaji: 'Aki ni Nihon no onsen ni haitta koto ga arimasu.',
      tts: 'あきに にほんの おんせんに はいったことが あります。',
    },
    exampleTranslation: {
      en: 'I have soaked in a Japanese hot spring in autumn.',
      es: 'Alguna vez fui a unas aguas termales en Japón en otoño.',
    },
    note: {
      en: 'Ch. 19 favorite: 温泉に 入ります (enter a hot spring) → 入ったことがあります.',
      es: 'Clásico del Cap. 19: 温泉に 入ります (meterse en aguas termales) → 入ったことがあります.',
    },
  },
  {
    id: 'vis-act-clean',
    chapter: 19,
    category: 'action',
    imageUrl: '/art/cards/act_clean.jpg',
    jp: {
      ruby: '掃除[そうじ]します',
      kana: 'そうじします',
      romaji: 'souji shimasu',
    },
    meaning: {
      en: 'To clean / sweep',
      es: 'Limpiar / barrer',
    },
    example: {
      ruby: '週末[しゅうまつ]は 部屋[へや]を 掃除[そうじ]したり、本[ほん]を 読[よ]んだり します。',
      kana: 'しゅうまつは へやを そうじしたり、ほんを よんだり します。',
      romaji: 'Shuumatsu wa heya o souji shitari, hon o yondari shimasu.',
    },
    exampleTranslation: {
      en: 'On weekends, I do things like clean my room and read books.',
      es: 'Los fines de semana hago cosas como limpiar mi habitación y leer.',
    },
    verbGroup: 'III',
    note: {
      en: 'Ch. 19 〜たり〜たりします lists representative activities (掃除します → 掃除したり).',
      es: 'En el Cap. 19, 〜たり〜たりします enumera actividades de ejemplo (掃除します → 掃除したり).',
    },
  },

  // ===================== CH. 20 · Plain Form & Home Cooking =====================
  {
    id: 'vis-act-cook',
    chapter: 20,
    category: 'action',
    imageUrl: '/art/cards/act_cook.jpg',
    jp: {
      ruby: '料理[りょうり]します',
      kana: 'りょうりします',
      romaji: 'ryouri shimasu',
    },
    meaning: {
      en: 'To cook',
      es: 'Cocinar',
    },
    example: {
      ruby: 'うちで よく 料理[りょうり]するよ。',
      kana: 'うちで よく りょうりするよ。',
      romaji: 'Uchi de yoku ryouri suru yo.',
    },
    exampleTranslation: {
      en: 'I cook at home pretty often!',
      es: '¡Cocino seguido en casa!',
    },
    verbGroup: 'III',
    note: {
      en: 'Ch. 20 plain/casual style with friends: 料理します becomes 料理する. You can also say 料理を作ります!',
      es: 'Estilo informal con amigos (Cap. 20): 料理します pasa a 料理する. ¡También se dice 料理を作ります!',
    },
  },

  // ===================== CH. 22 · Noun-Modifying Clauses & Everyday Gear =====================
  {
    id: 'vis-glasses-phone',
    chapter: 22,
    category: 'object',
    imageUrl: '/art/cards/glasses_phone.jpg',
    jp: {
      ruby: 'めがねと スマホ',
      kana: 'めがねと スマホ',
      romaji: 'megane to sumaho',
    },
    meaning: {
      en: 'Glasses & Smartphone',
      es: 'Lentes y celular',
    },
    example: {
      ruby: 'テーブルの 上[うえ]に ある めがねは わたしのです。',
      kana: 'テーブルの うえに ある めがねは わたしのです。',
      romaji: 'Teeburu no ue ni aru megane wa watashi no desu.',
      tts: 'テーブルの うえに ある めがねは わたしのです。',
    },
    exampleTranslation: {
      en: 'The glasses on the table are mine.',
      es: 'Los lentes que están sobre la mesa son míos.',
    },
    note: {
      en: 'Ch. 22 noun modification: plain-form verbs describe nouns right before them (ある めがね). In formal textbook style, smartphones are also 携帯電話 (けいたいでんわ).',
      es: 'Modificación de sustantivos (Cap. 22): el estilo informal describe al sustantivo y va justo antes (ある めがね). Para celular también verás 携帯電話 (けいたいでんわ).',
    },
  },
];

export function getVisualCardById(id: string): VisualCard | undefined {
  return VISUAL_CARDS.find((card) => card.id === id);
}
